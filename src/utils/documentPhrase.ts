/**
 * Context-aware document phrasing utilities.
 *
 * Ensures WhatsApp prefilled messages, Priority Call notes, and UI guidance
 * never attach awkward or insensitive possessive pronouns ("My" / "my" / "Your" / "your")
 * to bereavement/deceased records (e.g., Death Certificate, Postmortem Report,
 * Legal Heir Certificate), corporate/commercial papers, pet certificates,
 * or generic/multi-document labels.
 */

const NON_POSSESSIVE_DOCUMENT_PATTERN =
  /\b(death|deceased|post[-\s]?mortem|autopsy|embalm(?:ing)?|cremation|burial|funeral|mortal\s+remains|dead\s+body|corpse|repatriation|legal\s+heir|heirship|heir\s+bank|warisana|succession|probate|next\s+of\s+kin|nok|walayatnama|guardianship|adoption|diyyah|blood\s+money|pet|pedigree|veterinary|vet\s+cert|company|incorporation|coi|memorandum\s+of\s+association|moa|articles\s+of\s+association|aoa|board\s+resolution|commercial|invoice|packing\s+list|certificate\s+of\s+origin|coo|agency\s+agreement|distribution\s+agreement|memorandum\s+of\s+understanding|mou|free\s+sale|fsc|gmp|copp|phytosanitary|trademark|patent|gst|tax\s+doc(?:ument)?s?|trade\s+license|import\s+export|iec|corporate|chamber\s+of\s+commerce|wakala)\b/i;

const GENERIC_OR_BUNDLE_LABEL_PATTERN =
  /^(?:other(?:\s+document)?|this\s+document|multiple\b|complete\b|combined\b|all\s+|check\s+eligibility\b|already\s+|degree\s*\/\s*personal\s+certificate)/i;

const LEADING_DETERMINER_PATTERN = /^(?:my|our|the|a|an|this|these|your)\s+/i;

const PLURAL_DOCUMENT_PATTERN =
  /(?:\s\+\s|\b(?:documents|certificates|records|details|papers|marksheets|transcripts|heirs|docs)\b)/i;

function normalizeLabel(raw?: string | null): string {
  return String(raw || "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Returns true when a document name should NOT be prefixed with "My" / "my" / "Your" / "your"
 * (e.g., Death Certificate, Saudi Death Certificate, Legal Heir Certificate,
 * Commercial Invoice, Board Resolution, Pedigree Certificate for Pets, Adoption Deed, etc.).
 */
export function isNonPossessiveDocument(docLabel?: string | null): boolean {
  const clean = normalizeLabel(docLabel);
  if (!clean) return false;
  return (
    NON_POSSESSIVE_DOCUMENT_PATTERN.test(clean) ||
    GENERIC_OR_BUNDLE_LABEL_PATTERN.test(clean)
  );
}

/**
 * Returns true when the document phrase reads as plural (so sentences use "are" instead of "is").
 */
export function isPluralDocumentLabel(docLabel?: string | null): boolean {
  const clean = normalizeLabel(docLabel);
  if (!clean) return false;
  // "Certificate" singular inside "... (For Pets)" shouldn't trigger plural;
  // only match explicit plural head nouns or bundled "+" sets.
  return PLURAL_DOCUMENT_PATTERN.test(clean);
}

export interface FormatDocPhraseOptions {
  /** Capitalize the leading determiner ("My" / "The" / "Your"). Default: false. */
  capitalize?: boolean;
  /** "first" => "my" / "the" (user-sent messages); "second" => "your" / "the" (UI copy). Default: "first". */
  person?: "first" | "second";
  /** Fallback noun when docLabel is empty. Default: "document". */
  fallback?: string;
}

/**
 * Formats a document reference with natural, common-sense grammar:
 * - "Degree Certificate" -> "my Degree Certificate" / "My Degree Certificate"
 * - "Death Certificate"  -> "the Death Certificate" / "The Death Certificate"
 * - "Saudi Death Certificate" -> "the Saudi Death Certificate" / "The Saudi Death Certificate"
 * - "Commercial Invoice" -> "the Commercial Invoice" / "The Commercial Invoice"
 * - "Pedigree Certificate (For Pets)" -> "the Pedigree Certificate (For Pets)"
 */
export function formatDocumentRef(
  docLabel?: string | null,
  options?: FormatDocPhraseOptions
): string {
  const { capitalize = false, person = "first", fallback = "document" } =
    options || {};
  const clean = normalizeLabel(docLabel) || fallback;

  if (LEADING_DETERMINER_PATTERN.test(clean)) {
    return capitalize
      ? clean.charAt(0).toUpperCase() + clean.slice(1)
      : clean.charAt(0).toLowerCase() + clean.slice(1);
  }

  if (isNonPossessiveDocument(clean)) {
    if (GENERIC_OR_BUNDLE_LABEL_PATTERN.test(clean)) {
      if (/^other\b/i.test(clean)) {
        return capitalize ? "This document" : "this document";
      }
      return capitalize ? `The ${clean}` : `the ${clean}`;
    }
    return capitalize ? `The ${clean}` : `the ${clean}`;
  }

  const pronoun = person === "second" ? "your" : "my";
  const prefix = capitalize
    ? pronoun.charAt(0).toUpperCase() + pronoun.slice(1)
    : pronoun;
  return `${prefix} ${clean}`;
}

/**
 * Formats a generic fallback phrase ("my document" vs "this document") based on
 * whether the active document or page subject is non-possessive (e.g., Death Certificate).
 */
export function formatGenericDocumentNoun(
  contextText?: string | null,
  options?: { capitalize?: boolean; person?: "first" | "second" }
): string {
  const { capitalize = false, person = "first" } = options || {};
  if (isNonPossessiveDocument(contextText)) {
    return capitalize ? "This document" : "this document";
  }
  const pronoun = person === "second" ? "your" : "my";
  const prefix = capitalize
    ? pronoun.charAt(0).toUpperCase() + pronoun.slice(1)
    : pronoun;
  return `${prefix} document`;
}

/**
 * Formats a concise, natural Priority Call auto-note when no custom note is supplied.
 * - "Death Certificate"  -> "Need guidance for the Death Certificate."
 * - "Other Document"     -> "Need attestation / apostille guidance for a document."
 * - "Degree Certificate" -> "My document is Degree Certificate."
 */
export function formatPriorityCallAutoNote(docLabel?: string | null): string {
  const clean = normalizeLabel(docLabel);
  if (
    !clean ||
    /^other\s+document$/i.test(clean) ||
    /^degree\s*\/\s*personal\s+certificate$/i.test(clean)
  ) {
    return "I need attestation / apostille guidance. Please guide me.";
  }
  if (isNonPossessiveDocument(clean)) {
    return `Document: ${clean}. Please guide me.`;
  }
  return `My document is ${clean}.`;
}

/**
 * Formats a natural route note for Priority Call modals:
 * - ("Death Certificate", "State of Israel", "Legal / Estate")
 *     -> "The Death Certificate is for State of Israel (Legal / Estate). Please guide me."
 * - ("Degree Certificate", "State of Israel", "Higher Education")
 *     -> "My Degree Certificate is for State of Israel (Higher Education). Please guide me."
 */
export function formatPriorityCallCountryNote(
  docLabel: string | null | undefined,
  destinationCountry: string,
  purpose?: string | null
): string {
  const subject = formatDocumentRef(docLabel, {
    capitalize: true,
    fallback: "document",
  });
  const verb = isPluralDocumentLabel(docLabel) ? "are" : "is";
  const purposePart = purpose && purpose.trim() ? ` (${purpose.trim()})` : "";
  return `${subject} ${verb} for ${destinationCountry}${purposePart}. Please guide me.`;
}

/**
 * Formats a natural state/issuing-authority note for Priority Call modals:
 * - ("Death Certificate", "Uttar Pradesh")
 *     -> "The Death Certificate is from Uttar Pradesh. Need HRD vs. SDM guidance."
 * - ("Degree Certificate", "Maharashtra")
 *     -> "My Degree Certificate is from Maharashtra. Need HRD vs. SDM guidance."
 */
export function formatPriorityCallStateNote(
  docLabel: string | null | undefined,
  issuingState: string
): string {
  const subject = formatDocumentRef(docLabel, {
    capitalize: true,
    fallback: "document",
  });
  const verb = isPluralDocumentLabel(docLabel) ? "are" : "is";
  return `${subject} ${verb} from ${issuingState}. Need HRD vs. SDM guidance.`;
}
