/**
 * Central destination policy & search restriction helper.
 *
 * 1. Strictly blocks unsupported destinations (including spelling variations,
 *    elongations, phonetic typos, punctuation tricks, ISO codes, and major cities).
 * 2. Hides operationally restricted countries (Syria, Libya, Myanmar)
 *    from active destination dropdown lists.
 */

export const BLOCKED_DESTINATION_MESSAGE =
  "We currently do not provide services for this destination.";

export const HIDDEN_DROPDOWN_COUNTRY_SLUGS = new Set<string>([
  "syria",
  "syrian-arab-republic",
  "libya",
  "myanmar",
  "burma",
]);

export const HIDDEN_DROPDOWN_COUNTRY_ISOS = new Set<string>(["SY", "LY", "MM"]);

const BLOCKED_CITY_AND_ALIAS_TOKENS = new Set<string>([
  "pk",
  "islamabad",
  "karachi",
  "lahore",
  "rawalpindi",
  "peshawar",
  "faisalabad",
  "multan",
  "quetta",
  "sialkot",
  "gujranwala",
]);

function normalizeLeetspeak(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/@/g, "a")
    .replace(/4/g, "a")
    .replace(/[1!|]/g, "i")
    .replace(/0/g, "o")
    .replace(/[$5]/g, "s")
    .replace(/3/g, "e");
}

function collapseRepeats(value: string): string {
  return value.replace(/(.)\1+/g, "$1");
}

/**
 * Returns true if a search query or custom destination input matches
 * the strictly blocked destination or any of its spelling variations / misspellings
 * (e.g., "pak", "phakistan", "paakistan", "pakiiiistan", "pakistn", "pk", etc.).
 */
export function isBlockedDestinationQuery(raw: string): boolean {
  if (!raw || !raw.trim()) return false;

  const leet = normalizeLeetspeak(raw.trim());
  const words = leet
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);

  const compact = leet.replace(/[^a-z]/g, "");
  const dedupedCompact = collapseRepeats(compact);

  if (!dedupedCompact) return false;

  // 1. Direct compact / deduplicated match (catches "p.a.k", "p a k i s t a n", "pakiiiistan", "paakistan", "phakistan", "pakistn")
  if (
    dedupedCompact === "pk" ||
    dedupedCompact === "pak" ||
    dedupedCompact === "paq" ||
    dedupedCompact === "phak" ||
    dedupedCompact === "paki" ||
    dedupedCompact === "pakis" ||
    /^ph?a[kq](?:i?s+t*h?a*n*i*|it+h?a*n|i)$/.test(dedupedCompact) ||
    /ph?a[kq]i?s+t+h?a*n/.test(dedupedCompact) ||
    /p[kq]i?s+t+h?a*n/.test(dedupedCompact)
  ) {
    return true;
  }

  // 2. Per-word inspection (catches multi-word phrases like "visa for pak", "republic of ...")
  for (const word of words) {
    const dedupedWord = collapseRepeats(word);
    if (
      BLOCKED_CITY_AND_ALIAS_TOKENS.has(dedupedWord) ||
      dedupedWord === "pak" ||
      dedupedWord === "paq" ||
      dedupedWord === "phak" ||
      dedupedWord === "paki" ||
      dedupedWord === "pakis"
    ) {
      return true;
    }
    if (
      /^ph?a[kq](?:i?s+t*h?a*n*i*|it+h?a*n|i)$/.test(dedupedWord) ||
      /ph?a[kq]i?s+t+h?a*n/.test(dedupedWord) ||
      /p[kq]i?s+t+h?a*n/.test(dedupedWord)
    ) {
      return true;
    }
  }

  // 3. Major city substrings inside compact form
  for (const token of BLOCKED_CITY_AND_ALIAS_TOKENS) {
    if (token.length >= 5 && dedupedCompact.includes(collapseRepeats(token))) {
      return true;
    }
  }

  return false;
}

/**
 * Returns true if a country should be hidden from active dropdown lists
 * (strictly blocked destinations plus operationally restricted regions:
 * Syria, Libya, and Myanmar).
 */
export function isHiddenDropdownCountry(params: {
  slug?: string;
  canonicalSlug?: string;
  name?: string;
  shortName?: string;
  isoCode?: string;
}): boolean {
  const iso = (params.isoCode || "").trim().toUpperCase();
  if (iso === "PK" || HIDDEN_DROPDOWN_COUNTRY_ISOS.has(iso)) {
    return true;
  }

  const slug = (params.slug || "").trim().toLowerCase();
  const canonical = (params.canonicalSlug || "").trim().toLowerCase();
  if (
    HIDDEN_DROPDOWN_COUNTRY_SLUGS.has(slug) ||
    HIDDEN_DROPDOWN_COUNTRY_SLUGS.has(canonical)
  ) {
    return true;
  }

  const nameNorm = (params.name || "").trim().toLowerCase();
  const shortNorm = (params.shortName || "").trim().toLowerCase();
  if (
    nameNorm === "syria" ||
    shortNorm === "syria" ||
    nameNorm.includes("syrian arab republic") ||
    nameNorm === "libya" ||
    shortNorm === "libya" ||
    nameNorm === "myanmar" ||
    shortNorm === "myanmar" ||
    nameNorm.includes("myanmar") ||
    nameNorm === "burma"
  ) {
    return true;
  }

  if (
    (params.name && isBlockedDestinationQuery(params.name)) ||
    (params.shortName && isBlockedDestinationQuery(params.shortName))
  ) {
    return true;
  }

  return false;
}
