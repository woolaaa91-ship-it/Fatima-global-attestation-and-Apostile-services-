/**
 * Typo-tolerant country search & scoring utility.
 * Understands minor spelling mistakes, transpositions, dropped/extra vowels,
 * phonetic swaps (e.g., "dubia", "kuwat", "suadi", "jermany", "qater", "caneda",
 * "austrelia", "singapur", "netherland", "newzeland", "malaysha", "itly"),
 * while ALWAYS enforcing blocked destination restrictions first.
 */

import { isBlockedDestinationQuery } from "./countryRestrictions";

export interface FuzzyCountryCandidate {
  name: string;
  shortName?: string;
  isoCode?: string;
  continent?: string;
  routeBadge?: string;
  aliases?: string[];
}

export interface FuzzyMatchResult {
  matched: boolean;
  score: number;
  isFuzzyOnly: boolean;
}

function normalizeText(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Collapses repeated characters and normalizes common phonetic pairs
 * (e.g. "ooman" -> "oman", "jermany" -> "germany", "katar" -> "qatar",
 * "philipines" -> "filipines", "malaysha" -> "malaysia").
 */
function phoneticNormalize(raw: string): string {
  return normalizeText(raw)
    .replace(/\s+/g, "")
    .replace(/(.)\1+/g, "$1")
    .replace(/ph/g, "f")
    .replace(/ck/g, "k")
    .replace(/sh/g, "s")
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/y/g, "i")
    .replace(/z/g, "s")
    .replace(/q/g, "k")
    .replace(/c(?=[aouklr]|$)/g, "k")
    .replace(/c(?=[ei])/g, "s")
    .replace(/j/g, "g");
}

/**
 * Optimal String Alignment (Damerau-Levenshtein) distance with early exit.
 * Counts adjacent character swaps (e.g. "dubia" <-> "dubai", "suadi" <-> "saudi")
 * as a single edit of distance 1.
 */
function damerauLevenshtein(a: string, b: string, maxDist: number): number {
  const lenA = a.length;
  const lenB = b.length;
  if (Math.abs(lenA - lenB) > maxDist) return maxDist + 1;
  if (lenA === 0) return lenB;
  if (lenB === 0) return lenA;

  const dp: number[][] = Array.from({ length: lenA + 1 }, () =>
    new Array<number>(lenB + 1).fill(0)
  );

  for (let i = 0; i <= lenA; i++) dp[i][0] = i;
  for (let j = 0; j <= lenB; j++) dp[0][j] = j;

  for (let i = 1; i <= lenA; i++) {
    let rowMin = maxDist + 1;
    for (let j = 1; j <= lenB; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (
        i > 1 &&
        j > 1 &&
        a[i - 1] === b[j - 2] &&
        a[i - 2] === b[j - 1]
      ) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
  }

  return dp[lenA][lenB];
}

function getAllowedDistance(qLen: number, targetLen: number): number {
  const minLen = Math.min(qLen, targetLen);
  if (minLen <= 2) return 0;
  if (minLen <= 4) return 1;
  if (minLen <= 8) return 2;
  return 3;
}

/**
 * Scores a destination country candidate against a raw user search query.
 * Higher score = closer match.
 * - 1000: Exact match
 * - 860: Prefix match
 * - 720: Substring match
 * - 420–620: Typo-tolerant / phonetic fuzzy match
 * - 0: No match (or blocked destination)
 */
export function scoreCountryFuzzyMatch(
  rawQuery: string,
  candidate: FuzzyCountryCandidate
): FuzzyMatchResult {
  if (!rawQuery || isBlockedDestinationQuery(rawQuery)) {
    return { matched: false, score: 0, isFuzzyOnly: false };
  }

  const q = normalizeText(rawQuery);
  if (!q) {
    return { matched: false, score: 0, isFuzzyOnly: false };
  }

  const primaryTerms: string[] = [];
  if (candidate.shortName) primaryTerms.push(normalizeText(candidate.shortName));
  if (candidate.name) primaryTerms.push(normalizeText(candidate.name));
  if (candidate.isoCode) primaryTerms.push(normalizeText(candidate.isoCode));
  if (candidate.aliases) {
    for (const alias of candidate.aliases) {
      const norm = normalizeText(alias);
      if (norm) primaryTerms.push(norm);
    }
  }

  const secondaryTerms: string[] = [];
  if (candidate.continent) secondaryTerms.push(normalizeText(candidate.continent));
  if (candidate.routeBadge) secondaryTerms.push(normalizeText(candidate.routeBadge));

  // 1. Exact match on primary terms
  for (const term of primaryTerms) {
    if (term === q) {
      return { matched: true, score: 1000, isFuzzyOnly: false };
    }
  }

  // 2. Prefix match on primary terms or individual words
  for (const term of primaryTerms) {
    if (term.startsWith(q)) {
      return { matched: true, score: 880, isFuzzyOnly: false };
    }
    const words = term.split(" ");
    if (words.some((w) => w.startsWith(q))) {
      return { matched: true, score: 840, isFuzzyOnly: false };
    }
  }

  // 3. Direct substring match on primary or secondary terms
  for (const term of primaryTerms) {
    if (term.includes(q)) {
      return { matched: true, score: 740, isFuzzyOnly: false };
    }
  }
  const qCompact = q.replace(/\s+/g, "");
  if (qCompact.length >= 3) {
    for (const term of primaryTerms) {
      const termCompact = term.replace(/\s+/g, "");
      if (termCompact === qCompact) {
        return { matched: true, score: 940, isFuzzyOnly: false };
      }
      if (termCompact.startsWith(qCompact) || termCompact.includes(qCompact)) {
        return { matched: true, score: 710, isFuzzyOnly: false };
      }
    }
  }
  for (const term of secondaryTerms) {
    if (term.includes(q)) {
      return { matched: true, score: 660, isFuzzyOnly: false };
    }
  }

  // 4. Fuzzy / spelling-mistake tolerant matching (only for queries >= 3 chars)
  if (qCompact.length < 3) {
    return { matched: false, score: 0, isFuzzyOnly: false };
  }

  const qPhonetic = phoneticNormalize(q);
  const queryWords = q.split(" ").filter((w) => w.length >= 3);
  let bestFuzzyScore = 0;

  // Build deduplicated comparison targets (full primary terms + individual words >= 3 chars)
  const fuzzyTargets = new Set<string>();
  for (const term of primaryTerms) {
    if (term.length >= 3) {
      fuzzyTargets.add(term);
      fuzzyTargets.add(term.replace(/\s+/g, ""));
    }
    for (const word of term.split(" ")) {
      if (word.length >= 3) {
        fuzzyTargets.add(word);
      }
    }
  }

  for (const target of fuzzyTargets) {
    const targetCompact = target.replace(/\s+/g, "");
    const targetPhonetic = phoneticNormalize(target);

    // 4a. Exact phonetic match (e.g., "katar" -> "qatar", "jermany" -> "germany", "ooman" -> "oman")
    if (qPhonetic.length >= 3 && targetPhonetic === qPhonetic) {
      bestFuzzyScore = Math.max(bestFuzzyScore, 620);
      continue;
    }

    // 4b. Phonetic prefix match for partial misspelled typing (e.g. "jerman" -> "germany")
    if (
      qPhonetic.length >= 4 &&
      targetPhonetic.startsWith(qPhonetic)
    ) {
      bestFuzzyScore = Math.max(bestFuzzyScore, 575);
      continue;
    }

    // 4c. Damerau-Levenshtein on compact text
    const maxDist = getAllowedDistance(qCompact.length, targetCompact.length);
    if (maxDist > 0) {
      const dist = damerauLevenshtein(qCompact, targetCompact, maxDist);
      if (dist <= maxDist) {
        // Guard against noisy 2-edit matches on short words with totally different starting sounds
        const sameStartOrPhonetic =
          qCompact[0] === targetCompact[0] ||
          qPhonetic[0] === targetPhonetic[0] ||
          (qCompact.length >= 2 &&
            targetCompact.length >= 2 &&
            qCompact[0] === targetCompact[1] &&
            qCompact[1] === targetCompact[0]);

        if (dist === 1 || sameStartOrPhonetic || Math.min(qCompact.length, targetCompact.length) >= 7) {
          const similarity = 1 - dist / Math.max(qCompact.length, targetCompact.length);
          if (similarity >= 0.6) {
            const score = Math.round(430 + similarity * 160 - dist * 25);
            bestFuzzyScore = Math.max(bestFuzzyScore, score);
          }
        }
      }

      // 4d. Damerau-Levenshtein on phonetic forms (handles combined phonetic + typo like "filipines" / "malaysha")
      if (qPhonetic.length >= 4 && targetPhonetic.length >= 4) {
        const pMaxDist = qPhonetic.length >= 7 ? 2 : 1;
        const pDist = damerauLevenshtein(qPhonetic, targetPhonetic, pMaxDist);
        if (pDist <= pMaxDist) {
          const pSim = 1 - pDist / Math.max(qPhonetic.length, targetPhonetic.length);
          if (pSim >= 0.65) {
            const score = Math.round(420 + pSim * 150 - pDist * 22);
            bestFuzzyScore = Math.max(bestFuzzyScore, score);
          }
        }
      }
    }
  }

  // 4e. Multi-word query fallback (e.g. "saudi arbia", "united arap emirats")
  if (bestFuzzyScore === 0 && queryWords.length >= 2) {
    let matchedWords = 0;
    for (const qw of queryWords) {
      const qwPhonetic = phoneticNormalize(qw);
      let wordMatched = false;
      for (const target of fuzzyTargets) {
        if (target.includes(qw)) {
          wordMatched = true;
          break;
        }
        const md = getAllowedDistance(qw.length, target.length);
        if (
          md > 0 &&
          (damerauLevenshtein(qw, target, md) <= md ||
            damerauLevenshtein(qwPhonetic, phoneticNormalize(target), 1) <= 1)
        ) {
          wordMatched = true;
          break;
        }
      }
      if (wordMatched) matchedWords += 1;
    }
    if (matchedWords === queryWords.length) {
      bestFuzzyScore = 470;
    }
  }

  if (bestFuzzyScore > 0) {
    return { matched: true, score: bestFuzzyScore, isFuzzyOnly: true };
  }

  return { matched: false, score: 0, isFuzzyOnly: false };
}
