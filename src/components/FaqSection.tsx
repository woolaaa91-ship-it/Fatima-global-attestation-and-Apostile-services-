import React, { useMemo } from "react";
import { GENERAL_FAQS, FAQItem } from "../data/faqs";
import { getWhatsAppUrl } from "../config/business";
import { ChevronDown } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { usePersistedPageState } from "../utils/smartBackNavigation";
import { useFaqJsonLd } from "../hooks/useFaqJsonLd";

interface FaqSectionProps {
  initialCategory?: string;
  isStandalonePage?: boolean;
}

/**
 * Bidirectional keyword-synonym clusters for FAQ search.
 * Typing any trigger term expands search to match all closely related
 * attestation, consular, fee, and document terminology.
 */
const FAQ_SYNONYM_GROUPS: readonly string[][] = [
  [
    "fee",
    "fees",
    "charge",
    "charges",
    "cost",
    "costs",
    "price",
    "pricing",
    "₹50",
    "rs 50",
    "payment",
    "billing",
    "statutory",
    "quote",
    "quotation",
  ],
  [
    "degree",
    "degrees",
    "educational",
    "education",
    "university",
    "marksheet",
    "marksheets",
    "diploma",
    "transcript",
    "transcripts",
    "academic",
    "college",
    "btech",
    "mbbs",
    "mba",
  ],
  [
    "apostille",
    "apostilled",
    "hague",
    "sticker",
    "mea",
    "e-apostille",
  ],
  [
    "hrd",
    "sdm",
    "home department",
    "state hrd",
    "delhi sdm",
    "mantralaya",
    "sub-divisional magistrate",
  ],
  [
    "uae",
    "dubai",
    "abu dhabi",
    "sharjah",
    "united arab emirates",
    "mofa",
    "gulf",
    "gcc",
  ],
  [
    "saudi",
    "ksa",
    "riyadh",
    "jeddah",
    "saudi arabia",
    "sacm",
    "cultural attache",
    "cultural attaché",
    "qvp",
  ],
  [
    "death",
    "claim",
    "claims",
    "heir",
    "legal heir",
    "warisa",
    "warisana",
    "wakala",
    "gosi",
    "diyah",
    "wilayah",
    "poa",
    "power of attorney",
  ],
  [
    "commercial",
    "company",
    "corporate",
    "business",
    "chamber",
    "phdcci",
    "ficci",
    "assocham",
    "invoice",
    "coo",
    "certificate of origin",
    "export",
    "incorporation",
    "board resolution",
  ],
  [
    "translation",
    "translate",
    "translator",
    "sworn",
    "certified",
    "arabic",
    "hindi",
    "urdu",
    "punjabi",
    "marathi",
    "tamil",
    "regional",
    "german",
    "french",
    "italian",
    "spanish",
  ],
  [
    "track",
    "tracking",
    "status",
    "verify",
    "verification",
    "genuine",
    "fake",
    "qr",
    "e-sanad",
    "esanad",
    "eregister",
    "fga",
  ],
  [
    "courier",
    "pickup",
    "delivery",
    "dispatch",
    "safe",
    "safety",
    "original",
    "originals",
    "scan",
    "blue dart",
    "dhl",
    "unboxing",
    "outside delhi",
  ],
  [
    "time",
    "timeline",
    "timelines",
    "days",
    "urgent",
    "fast",
    "express",
    "how long",
    "duration",
    "vfs",
    "appointment",
    "turnaround",
  ],
  [
    "pcc",
    "police",
    "police clearance",
    "clearance",
    "psk",
    "passport seva",
  ],
  [
    "marriage",
    "birth",
    "personal",
    "spouse",
    "family",
    "dependent",
    "single status",
    "bachelorhood",
    "unmarried",
    "civil",
  ],
  [
    "reject",
    "rejected",
    "rejection",
    "lamination",
    "laminated",
    "peel",
    "spelling",
    "mistake",
    "mismatch",
    "affidavit",
    "error",
  ],
  [
    "notary",
    "notarization",
    "advocate",
    "stamp paper",
  ],
  [
    "expiry",
    "expire",
    "valid",
    "validity",
    "permanent",
  ],
  [
    "germany",
    "aps",
    "italy",
    "dov",
    "cimea",
    "france",
    "spain",
    "europe",
    "student",
    "visa",
  ],
];

const FAQ_SYNONYM_MAP: Record<string, string[]> = (() => {
  const map: Record<string, string[]> = {};
  for (const group of FAQ_SYNONYM_GROUPS) {
    for (const term of group) {
      const key = term.toLowerCase();
      const existing = map[key] ? new Set(map[key]) : new Set<string>();
      for (const peer of group) {
        existing.add(peer.toLowerCase());
      }
      map[key] = Array.from(existing);
    }
  }
  return map;
})();

const FAQ_STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "be",
  "to",
  "of",
  "in",
  "on",
  "at",
  "for",
  "from",
  "by",
  "with",
  "and",
  "or",
  "my",
  "me",
  "i",
  "do",
  "does",
  "did",
  "can",
  "how",
  "what",
  "when",
  "where",
  "which",
  "much",
  "get",
  "need",
  "about",
]);

function expandTokenWithSynonyms(token: string): string[] {
  const clean = token.toLowerCase().trim();
  if (!clean) return [];

  const expanded = new Set<string>([clean]);

  // Direct lookup
  if (FAQ_SYNONYM_MAP[clean]) {
    for (const syn of FAQ_SYNONYM_MAP[clean]) expanded.add(syn);
  }

  // Handle simple plural / singular stems (e.g., "charges" <-> "charge", "fees" <-> "fee")
  if (clean.length > 3 && clean.endsWith("s")) {
    const singular = clean.slice(0, -1);
    expanded.add(singular);
    if (FAQ_SYNONYM_MAP[singular]) {
      for (const syn of FAQ_SYNONYM_MAP[singular]) expanded.add(syn);
    }
  }

  // Partial prefix match against synonym keys for 3+ char tokens (e.g., "charg" -> "charges" cluster)
  if (clean.length >= 3) {
    for (const key of Object.keys(FAQ_SYNONYM_MAP)) {
      if (key.startsWith(clean)) {
        for (const syn of FAQ_SYNONYM_MAP[key]) expanded.add(syn);
      }
    }
  }

  return Array.from(expanded);
}

/**
 * Case-insensitive, partial-match, synonym-aware FAQ search across
 * question, answer, category, and serviceTag fields.
 */
export function searchAndFilterFaqs(
  faqs: FAQItem[],
  rawQuery: string,
  selectedCategory: string
): FAQItem[] {
  const categoryFiltered = faqs.filter(
    (faq) => selectedCategory === "All" || faq.category === selectedCategory
  );

  const normalizedQuery = rawQuery.trim().toLowerCase();
  if (!normalizedQuery) {
    return categoryFiltered;
  }

  const rawTokens = normalizedQuery
    .replace(/[^\p{L}\p{N}₹-]+/gu, " ")
    .split(/\s+/)
    .filter(Boolean);

  const meaningfulTokens = rawTokens.filter((t) => !FAQ_STOP_WORDS.has(t));
  const activeTokens = meaningfulTokens.length > 0 ? meaningfulTokens : rawTokens;
  const expandedTokenSets = activeTokens.map((t) => expandTokenWithSynonyms(t));

  // Also expand full multi-word query if it directly matches a synonym key (e.g., "how long", "legal heir")
  const phraseSynonyms = FAQ_SYNONYM_MAP[normalizedQuery] || [];

  const scored = categoryFiltered.map((faq) => {
    const qLower = faq.question.toLowerCase();
    const aLower = faq.answer.toLowerCase();
    const cLower = faq.category.toLowerCase();
    const tLower = (faq.serviceTag || "").toLowerCase();
    const combined = `${qLower} ${tLower} ${cLower} ${aLower}`;

    let score = 0;
    let matchedTokenCount = 0;

    // 1. Direct full-phrase match bonus (question & serviceTag weighted well above answer)
    if (qLower.includes(normalizedQuery)) {
      score += 140;
    } else if (tLower.includes(normalizedQuery)) {
      score += 110;
    } else if (cLower.includes(normalizedQuery)) {
      score += 80;
    } else if (activeTokens.length > 1 && aLower.includes(normalizedQuery)) {
      score += 55;
    }

    // 2. Full-phrase synonym match bonus
    if (
      phraseSynonyms.length > 0 &&
      phraseSynonyms.some((syn) => qLower.includes(syn) || tLower.includes(syn))
    ) {
      score += 75;
    } else if (
      phraseSynonyms.length > 0 &&
      phraseSynonyms.some((syn) => combined.includes(syn))
    ) {
      score += 20;
    }

    // 3. Token-by-token partial + synonym matching across all fields
    for (let i = 0; i < activeTokens.length; i++) {
      const primaryToken = activeTokens[i];
      const candidates = expandedTokenSets[i];

      const directInQuestion = qLower.includes(primaryToken);
      const directInTag = tLower.includes(primaryToken);
      const directInCategory = cLower.includes(primaryToken);
      const directInAnswer = aLower.includes(primaryToken);

      if (directInQuestion) {
        matchedTokenCount += 1;
        score += 90;
      } else if (directInTag) {
        matchedTokenCount += 1;
        score += 75;
      } else if (directInCategory) {
        matchedTokenCount += 1;
        score += 45;
      } else {
        // Synonym match in question/tag ranks higher than incidental single mention in answer
        const synInQuestion = candidates.some((s) => qLower.includes(s));
        const synInTag = candidates.some((s) => tLower.includes(s));
        const synInCategory = candidates.some((s) => cLower.includes(s));
        const synInAnswer = candidates.some((s) => aLower.includes(s));

        if (synInQuestion) {
          matchedTokenCount += 1;
          score += 70;
        } else if (synInTag) {
          matchedTokenCount += 1;
          score += 60;
        } else if (directInAnswer) {
          matchedTokenCount += 1;
          score += 24;
        } else if (synInCategory) {
          matchedTokenCount += 1;
          score += 32;
        } else if (synInAnswer) {
          matchedTokenCount += 1;
          score += 14;
        }
      }
    }

    return { faq, score, matchedTokenCount };
  });

  // Prefer FAQs matching ALL meaningful tokens (via direct match or synonyms)
  const fullMatches = scored
    .filter((entry) => entry.matchedTokenCount === activeTokens.length && entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (fullMatches.length > 0) {
    return fullMatches.map((entry) => entry.faq);
  }

  // For multi-word queries where no single FAQ contains every word, return
  // ranked partial matches so helpful answers are still surfaced instead of a dead end.
  if (activeTokens.length > 1) {
    const partialMatches = scored
      .filter((entry) => entry.matchedTokenCount > 0 && entry.score > 0)
      .sort((a, b) => {
        if (b.matchedTokenCount !== a.matchedTokenCount) {
          return b.matchedTokenCount - a.matchedTokenCount;
        }
        return b.score - a.score;
      });
    if (partialMatches.length > 0) {
      return partialMatches.map((entry) => entry.faq);
    }
  }

  return [];
}

export const FaqSection: React.FC<FaqSectionProps> = React.memo(
  ({ initialCategory, isStandalonePage = false }) => {
    useFaqJsonLd(GENERAL_FAQS, {
      title: isStandalonePage
        ? "Frequently Asked Questions — All Attestation, Apostille & Translation Services"
        : "Frequently Asked Questions — Complete Service Guide",
    });

    const [openId, setOpenId] = usePersistedPageState<string | null>(
      "faq_section_open_id",
      "faq-1"
    );
    const [selectedCategory, setSelectedCategory] =
      usePersistedPageState<string>(
        "faq_section_selected_category",
        initialCategory || "All"
      );

    const categories: { id: string; label: string }[] = useMemo(
      () => [
        { id: "All", label: `All Services (${GENERAL_FAQS.length})` },
        { id: "Apostille & SDM", label: "Apostille, Degree & SDM" },
        { id: "Embassy & Translation", label: "UAE/Saudi Embassy & Translation" },
        { id: "Saudi Death Claim", label: "Saudi Death Claim & Wakala" },
        { id: "Commercial", label: "Commercial & Chamber" },
        { id: "General", label: "e-Sanad, Notary & Visa Checklists" },
        { id: "Process & Quotes", label: "Courier, Tracking & Fees" },
      ],
      []
    );

    const filteredFaqs = useMemo(
      () => searchAndFilterFaqs(GENERAL_FAQS, "", selectedCategory),
      [selectedCategory]
    );

    const handleCategorySelect = (catId: string) => {
      setSelectedCategory(catId);
    };

    const toggleFaq = (id: string) => {
      setOpenId(openId === id ? null : id);
    };

    return (
      <section
        id="faqs"
        className={`py-8 sm:py-14 overflow-x-hidden scroll-mt-24 ${
          isStandalonePage ? "bg-white" : "bg-white border-b border-slate-200"
        }`}
      >
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center space-y-1.5 sm:space-y-2.5 mb-5 sm:mb-7">
            <div className="text-xs font-semibold tracking-wider text-teal-800 uppercase">
              Service-by-Service Answers &amp; Official Rules
            </div>
            {isStandalonePage ? (
              <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 font-serif tracking-tight">
                Frequently Asked Questions — All Attestation, Apostille &amp; Translation Services
              </h1>
            ) : (
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 font-serif tracking-tight">
                Frequently Asked Questions — Complete Service Guide
              </h2>
            )}
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-snug sm:leading-relaxed">
              Clear, detailed answers covering MEA Hague Apostille, Degree HRD/SDM, UAE &amp; Saudi Embassy Legalization, Saudi Death Claims (Warisa/Wakala), Commercial Chamber Attestation, Sworn &amp; Regional Translations, Fees, and Live Tracking.
            </p>
          </div>

          {/* Category Filter Pills — ALWAYS Visible */}
          <div className="space-y-3 mb-5 sm:mb-6">
            <div
              role="group"
              aria-label="Filter FAQs by service category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl border border-slate-200/80"
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selectedCategory === cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer select-none ${
                    selectedCategory === cat.id
                      ? "bg-[#0A192F] text-white font-semibold shadow-2xs"
                      : "text-slate-600 hover:text-slate-950 hover:bg-white/70"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              Showing {filteredFaqs.length} frequently asked{" "}
              {filteredFaqs.length === 1 ? "question" : "questions"}
              {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}.
            </p>
          </div>

          {/* FAQ Accordion List */}
          <div className="scroll-mt-24">
            {filteredFaqs.length > 0 && (
              <ul className="space-y-3 list-none m-0 p-0">
                {filteredFaqs.map((faq: FAQItem) => {
                  const isOpen = openId === faq.id;
                  const questionId = `faq-section-q-${faq.id}`;
                  const answerId = `faq-section-a-${faq.id}`;
                  return (
                    <li
                      key={faq.id}
                      className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                        isOpen
                          ? "border-teal-500/60 bg-white shadow-sm ring-1 ring-teal-500/20"
                          : "border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50/50"
                      }`}
                    >
                      <h3 className="m-0">
                        <button
                          id={questionId}
                          type="button"
                          onClick={() => toggleFaq(faq.id)}
                          className="w-full text-left px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 cursor-pointer select-none group"
                          aria-expanded={isOpen}
                          aria-controls={answerId}
                        >
                          <span className="flex flex-col gap-1 min-w-0 pr-2">
                            <span className="text-[11px] font-bold text-[#0F766E]">
                              {faq.serviceTag || faq.category}
                            </span>
                            <span
                              className={`text-xs sm:text-sm font-bold leading-snug break-words ${
                                isOpen
                                  ? "text-teal-950"
                                  : "text-slate-900 group-hover:text-teal-900"
                              }`}
                            >
                              {faq.question}
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                              isOpen
                                ? "bg-teal-100 text-teal-800"
                                : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                            }`}
                          >
                            <ChevronDown
                              aria-hidden="true"
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </span>
                        </button>
                      </h3>

                      <div
                        id={answerId}
                        role="region"
                        aria-labelledby={questionId}
                        aria-hidden={!isOpen}
                        className={`grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out motion-reduce:transition-none ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100 visible"
                            : "grid-rows-[0fr] opacity-0 invisible pointer-events-none"
                        }`}
                      >
                        <div className="overflow-hidden min-h-0">
                          <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100 bg-slate-50/40 pt-3">
                            <p className="whitespace-pre-line leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Unanswered Query WhatsApp Prompt — Always Placed BELOW Categories & Results */}
          <div className="mt-5 sm:mt-8 p-4 sm:p-6 rounded-xl bg-teal-50/80 border border-teal-200/90 text-center space-y-2.5">
            <h3 className="text-sm font-bold text-teal-950 font-serif">
              Have a Specific Question About Your Document or Country?
            </h3>
            <p className="text-xs text-teal-800/90 max-w-md mx-auto leading-relaxed">
              Share a clear scan of your document on WhatsApp for a pre-submission scan audit and exact turnaround quote.
            </p>
            <a
              href={getWhatsAppUrl(
                "Hello Fatima Global Attestation, I have a specific question regarding my document attestation/apostille/translation process. Please assist."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-lg shadow-xs transition-colors select-none"
            >
              <WhatsAppIcon aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
              <span>Ask Our New Delhi Desk on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    );
  }
);

FaqSection.displayName = "FaqSection";
export default FaqSection;
