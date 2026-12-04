export interface ContextWhatsAppCtaParams {
  country?: string;
  purpose?: string;
  isVisaContext?: boolean;
  fallback?: string;
}

function cleanCountryDisplayName(raw?: string): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";

  const lower = trimmed.toLowerCase();
  if (
    lower === "other" ||
    lower === "other country" ||
    lower === "__other_country__" ||
    lower.startsWith("domestic use in india") ||
    lower.startsWith("other (")
  ) {
    return "";
  }

  // Strip verbose parenthetical notes like "(Hague Apostille)" or "(UAE)" only when redundant
  const withoutParen = trimmed
    .replace(/\s*\((?:hague|non-hague|apostille|embassy|mofa|article\s*12)[^)]*\)/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  return withoutParen;
}

export function isVisaRelatedPurpose(purpose?: string): boolean {
  if (!purpose) return false;
  return /\bvisa\b/i.test(purpose);
}

/**
 * Generates clear, customer-friendly, context-aware WhatsApp CTA copy:
 * - Country selected + visa-related purpose -> "Enquire on WhatsApp about [Country] Visa Document Attestation"
 * - Country selected + non-visa purpose -> "Enquire on WhatsApp about [Country] Attestation"
 * - Never outputs blank country names, empty brackets, or unrelated "Visa" wording.
 */
export function buildContextWhatsAppCtaLabel({
  country,
  purpose,
  isVisaContext = false,
  fallback = "Enquire on WhatsApp for Attestation Guidance",
}: ContextWhatsAppCtaParams): string {
  const cleanCountry = cleanCountryDisplayName(country);
  if (!cleanCountry) {
    return fallback;
  }

  const visaRelated = isVisaContext || isVisaRelatedPurpose(purpose);
  if (visaRelated) {
    return `Enquire on WhatsApp about ${cleanCountry} Visa Document Attestation`;
  }

  return `Enquire on WhatsApp about ${cleanCountry} Attestation`;
}
