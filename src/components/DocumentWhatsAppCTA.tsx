import React, { useState, useMemo } from "react";
import { AlertCircle, CalendarClock, Check, Phone, Plus } from "lucide-react";
import { getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { BookPriorityCallModal } from "./BookPriorityCallModal";
import type { DocumentCategory } from "../data/knowledgeBase";
import {
  CUSTOM_DOCUMENT_INVALID_ERROR,
  MAX_CUSTOM_DOCUMENT_CHARS,
  validateCustomTextInput,
} from "../utils/routeInputValidation";
import {
  formatDocumentRef,
  isNonPossessiveDocument,
} from "../utils/documentPhrase";

export interface DocumentWhatsAppCTAProps {
  documentName: string;
  documentCategory?: DocumentCategory;
  slug?: string;
  customMessage?: string;
  className?: string;
}

const SLUG_TO_SMART_SUBJECT: Record<string, string> = {
  "/documents/adoption-deed-order-apostille": "Adoption Deed",
  "/documents/degree-certificate-apostille": "Degree Certificate Apostille",
  "/services/degree-certificate-apostille": "Degree Certificate Apostille",
  "/documents/birth-certificate-apostille": "Birth Certificate Attestation",
  "/services/birth-certificate-apostille": "Birth Certificate Attestation",
  "/documents/marriage-certificate-apostille": "Marriage Certificate Attestation",
  "/services/marriage-certificate-apostille": "Marriage Certificate Attestation",
  "/documents/pcc-passport-office-rpo-apostille":
    "Police Clearance Certificate (PCC) Apostille",
  "/documents/pcc-state-police-sp-office-apostille":
    "State Police Clearance Certificate (PCC) Apostille",
  "/services/pcc-apostille": "Police Clearance Certificate (PCC) Apostille",
  "/documents/single-status-unmarried-certificate-apostille":
    "Single Status Certificate Apostille",
  "/services/single-status-certificate-apostille":
    "Single Status Certificate Apostille",
  "/documents/personal-power-of-attorney-poa-apostille":
    "Power of Attorney Attestation",
  "/services/power-of-attorney-apostille": "Power of Attorney Attestation",
  "/documents/death-certificate-apostille": "Death Certificate Attestation",
  "/services/death-certificate-apostille": "Death Certificate Attestation",
  "/documents/medical-fitness-certificate-apostille":
    "Medical Certificate Attestation",
  "/documents/experience-employment-certificate-apostille":
    "Experience Certificate Attestation",
  "/services/experience-medical-certificate-apostille":
    "Experience & Medical Certificate Attestation",
};

const COMPLEMENTARY_DOC_CHIPS = [
  { label: "Degree / Marksheet", matchRegex: /\b(degree|marksheet|diploma|transcript)\b/i },
  { label: "Birth Certificate", matchRegex: /\bbirth\b/i },
  { label: "Marriage Certificate", matchRegex: /\bmarriage\b/i },
  { label: "Police Clearance (PCC)", matchRegex: /\b(pcc|police clearance)\b/i },
  { label: "Single Status / Affidavit", matchRegex: /\b(single status|bachelorhood|unmarried|affidavit)\b/i },
  { label: "Power of Attorney (POA)", matchRegex: /\b(power of attorney|poa|wakala)\b/i },
  { label: "Commercial / Export Doc", matchRegex: /\b(commercial|invoice|export|certificate of origin|moa|aoa)\b/i },
  { label: "Certified Translation", matchRegex: /\btranslation\b/i },
];

const MAX_OTHER_NOTE_CHARS = MAX_CUSTOM_DOCUMENT_CHARS;

function getShortDocumentLabel(documentName: string): string {
  let clean = String(documentName || "This Document")
    .replace(/\s+in\s+India.*$/i, "")
    .replace(/\s+Services.*$/i, "")
    .replace(/\s*&\s*Attestation.*$/i, "")
    .replace(/\s*\/\s*Attestation.*$/i, "")
    .replace(/\s+Apostille$/i, "")
    .replace(/\s+Attestation$/i, "")
    .trim();

  if (clean.includes("/") && clean.length > 30) {
    clean = clean.split("/")[0].trim();
  }
  return clean || "This Document";
}

/**
 * Generates a clean, natural, document-specific pre-filled WhatsApp message
 * for any individual Indian document page.
 */
export function buildSmartDocumentWhatsAppMessage(
  documentName: string,
  options?: {
    documentCategory?: DocumentCategory;
    slug?: string;
    customMessage?: string;
  }
): string {
  if (options?.customMessage && options.customMessage.trim()) {
    return options.customMessage.trim();
  }

  const normalizedSlug = (options?.slug || "").trim().toLowerCase();
  if (normalizedSlug && SLUG_TO_SMART_SUBJECT[normalizedSlug]) {
    return `Hello, I need assistance regarding ${SLUG_TO_SMART_SUBJECT[normalizedSlug]}.`;
  }

  let cleanName = String(documentName || "Document")
    .replace(/\s+in\s+India.*$/i, "")
    .replace(/\s+Services.*$/i, "")
    .replace(/\s*&\s*Attestation.*$/i, "")
    .replace(/\s*\/\s*Attestation.*$/i, "")
    .trim();

  if (/adoption deed/i.test(cleanName)) {
    return "Hello, I need assistance regarding Adoption Deed.";
  }
  if (/^degree certificate\b/i.test(cleanName)) {
    return "Hello, I need assistance regarding Degree Certificate Apostille.";
  }
  if (/^birth certificate\b/i.test(cleanName)) {
    return "Hello, I need assistance regarding Birth Certificate Attestation.";
  }

  if (cleanName.includes("/") && cleanName.length > 34) {
    cleanName = cleanName.split("/")[0].trim();
  }

  const alreadyHasAction =
    /\b(apostille|attestation|legalization|affidavit|deed|agreement|contract|invoice|order|notice|will|certificate\b)/i.test(
      cleanName
    );

  if (/\b(apostille|attestation|legalization)\b/i.test(cleanName)) {
    return `Hello, I need assistance regarding ${cleanName}.`;
  }

  if (options?.documentCategory === "educational") {
    return `Hello, I need assistance regarding ${cleanName} Apostille.`;
  }

  if (
    options?.documentCategory === "commercial" ||
    options?.documentCategory === "personal" ||
    options?.documentCategory === "medical_religious"
  ) {
    return `Hello, I need assistance regarding ${cleanName} Attestation.`;
  }

  return alreadyHasAction
    ? `Hello, I need assistance regarding ${cleanName}.`
    : `Hello, I need assistance regarding ${cleanName} Attestation.`;
}

export const DocumentWhatsAppCTA: React.FC<DocumentWhatsAppCTAProps> = ({
  documentName,
  documentCategory,
  slug,
  customMessage,
  className = "",
}) => {
  // Starts null on initial page load so existing section stays unchanged;
  // selecting either option smoothly reveals the dynamic CTA box above Verified Security.
  const [selectedDocMode, setSelectedDocMode] = useState<"single" | "bundle" | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [otherDocNote, setOtherDocNote] = useState("");
  const [isPriorityCallOpen, setIsPriorityCallOpen] = useState(false);

  const includeOtherDocs = selectedDocMode === "bundle";
  const isDocumentSelected = selectedDocMode !== null;

  const shortDocLabel = useMemo(
    () => getShortDocumentLabel(documentName),
    [documentName]
  );

  const suggestedAddOns = useMemo(
    () =>
      COMPLEMENTARY_DOC_CHIPS.filter(
        (chip) => !chip.matchRegex.test(documentName)
      )
        .map((chip) => chip.label)
        .slice(0, 5),
    [documentName]
  );

  const otherDocNoteValidation = useMemo(() => {
    if (!otherDocNote.trim()) return null;
    return validateCustomTextInput(otherDocNote, "document");
  }, [otherDocNote]);

  const isOtherDocNoteInvalid = Boolean(
    otherDocNoteValidation && otherDocNoteValidation.status === "invalid"
  );

  const toggleAddOn = (label: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const baseMessage = useMemo(
    () =>
      buildSmartDocumentWhatsAppMessage(documentName, {
        documentCategory,
        slug,
        customMessage,
      }),
    [documentName, documentCategory, slug, customMessage]
  );

  const validExtraDocs = useMemo(() => {
    if (!includeOtherDocs) return [];
    const customValid =
      otherDocNoteValidation?.status === "valid" &&
      otherDocNoteValidation.cleanedValue
        ? otherDocNoteValidation.cleanedValue
        : null;
    return [...selectedAddOns, customValid].filter(Boolean) as string[];
  }, [includeOtherDocs, selectedAddOns, otherDocNoteValidation]);

  const finalWhatsAppMessage = useMemo(() => {
    if (!includeOtherDocs) return baseMessage;
    if (validExtraDocs.length > 0) {
      return `${baseMessage} I also have additional documents to process together (${validExtraDocs.join(", ")}). Please share the combined process, timeline and quotation.`;
    }
    return `${baseMessage} I also have other documents to process together with this. Please guide me on the combined route and charges.`;
  }, [baseMessage, includeOtherDocs, validExtraDocs]);

  const selectedDocumentDisplayName = useMemo(() => {
    if (!includeOtherDocs) return shortDocLabel;
    if (validExtraDocs.length > 0) {
      return `${shortDocLabel} + ${validExtraDocs.join(", ")}`;
    }
    return `${shortDocLabel} + Other Documents`;
  }, [shortDocLabel, includeOtherDocs, validExtraDocs]);

  const dynamicScanWhatsAppMessage = useMemo(
    () =>
      `Hello Fatima Global Attestation, I want to send a scan of ${formatDocumentRef(
        selectedDocumentDisplayName
      )} for attestation/apostille pre-check. Please confirm the exact route, timeline, and charges.`,
    [selectedDocumentDisplayName]
  );

  const dynamicPriorityCallMessage = useMemo(
    () =>
      `Need route guidance for ${formatDocumentRef(
        selectedDocumentDisplayName
      )}. Please guide me.`,
    [selectedDocumentDisplayName]
  );

  const handleToggleMode = (mode: "single" | "bundle") => {
    setSelectedDocMode((prev) => {
      const next = prev === mode ? null : mode;
      if (next !== "bundle") {
        setSelectedAddOns([]);
        setOtherDocNote("");
      }
      return next;
    });
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <section
        aria-label="WhatsApp Document Assistance and Priority Call"
        className="rounded-2xl bg-[#0A192F] text-white border border-slate-800 shadow-sm overflow-hidden"
      >
        {/* Subtle Brand Accent Line: Teal -> Gold */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#0F766E] via-teal-400 to-[#F3C969]"
        />

        <div className="p-5 sm:p-7 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-300">
                Direct New Delhi Processing Desk
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold font-display text-white tracking-tight leading-snug">
                {isNonPossessiveDocument(shortDocLabel)
                  ? `Ready to Process the ${shortDocLabel}?`
                  : `Ready to Process Your ${shortDocLabel}?`}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Whether you need only this document or want to bundle other certificates together for a single combined fee, choose below and connect instantly.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 w-full lg:w-auto">
              <a
                href={getWhatsAppUrl(finalWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 min-h-[46px] rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-extrabold shadow-sm transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap w-full sm:flex-1 lg:w-auto"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>Enquire on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setIsPriorityCallOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-white/10 hover:bg-white/15 border border-teal-400/50 hover:border-[#F3C969] text-white text-sm font-bold transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap cursor-pointer w-full sm:flex-1 lg:w-auto"
              >
                <CalendarClock className="w-4 h-4 text-[#F3C969] shrink-0" />
                <span>Book a Priority Call</span>
              </button>
            </div>
          </div>

          {/* Single Document vs Document + Other Documents Interactive Toggle Selector */}
          <div className="pt-4 border-t border-slate-800/90 space-y-3">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose single or bundled documents">
              <button
                type="button"
                onClick={() => handleToggleMode("single")}
                aria-pressed={selectedDocMode === "single"}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  selectedDocMode === "single"
                    ? "bg-[#0F766E] border-teal-400 text-white shadow-xs"
                    : "bg-slate-900/80 border-slate-700 text-slate-200 hover:border-teal-400/70 hover:text-white"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center border transition-colors shrink-0 ${
                    selectedDocMode === "single"
                      ? "bg-white text-[#0F766E] border-white"
                      : "border-slate-500 bg-transparent text-transparent"
                  }`}
                  aria-hidden="true"
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
                <span>Only {shortDocLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => handleToggleMode("bundle")}
                aria-pressed={selectedDocMode === "bundle"}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  selectedDocMode === "bundle"
                    ? "bg-[#F3C969] border-[#F3C969] text-[#0A192F] shadow-xs"
                    : "bg-slate-900/80 border-slate-700 text-slate-200 hover:border-teal-400/70 hover:text-white"
                }`}
              >
                {selectedDocMode === "bundle" ? (
                  <Check className="w-3.5 h-3.5 stroke-[3] shrink-0" />
                ) : (
                  <Plus className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />
                )}
                <span>{shortDocLabel} + Other Documents</span>
              </button>
            </div>

            {includeOtherDocs && (
              <div className="rounded-xl bg-slate-900/90 border border-slate-700/80 p-3.5 space-y-3">
                <p className="text-[11px] font-semibold text-teal-200">
                  Optional: Tap any additional documents you want to include with{" "}
                  {formatDocumentRef(shortDocLabel, { person: "second" })}:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {suggestedAddOns.map((chipLabel) => {
                    const isPicked = selectedAddOns.includes(chipLabel);
                    return (
                      <button
                        key={chipLabel}
                        type="button"
                        onClick={() => toggleAddOn(chipLabel)}
                        aria-pressed={isPicked}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                          isPicked
                            ? "bg-teal-600/90 border-teal-300 text-white"
                            : "bg-slate-800/90 border-slate-700 text-slate-300 hover:border-teal-500/70 hover:text-white"
                        }`}
                      >
                        {isPicked && <Check className="w-3 h-3 stroke-[3] shrink-0" />}
                        <span>{chipLabel}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <input
                      type="text"
                      maxLength={MAX_OTHER_NOTE_CHARS}
                      value={otherDocNote}
                      aria-invalid={isOtherDocNoteInvalid}
                      onChange={(e) =>
                        setOtherDocNote(e.target.value.slice(0, MAX_OTHER_NOTE_CHARS))
                      }
                      placeholder="Type another document (max 30 chars)..."
                      aria-label="Specify other documents"
                      className={`w-full rounded-lg bg-slate-950 border px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        isOtherDocNoteInvalid
                          ? "border-red-500 focus:ring-red-400/60 focus:border-red-500"
                          : "border-slate-700 focus:ring-teal-400/60 focus:border-teal-400"
                      }`}
                    />
                    <span
                      className={`text-[10.5px] tabular-nums shrink-0 self-end sm:self-center ${
                        isOtherDocNoteInvalid ? "text-red-300 font-bold" : "text-slate-400"
                      }`}
                    >
                      {otherDocNote.length}/{MAX_OTHER_NOTE_CHARS}
                    </span>
                  </div>
                  {isOtherDocNoteInvalid && (
                    <p
                      role="alert"
                      className="text-[11px] font-semibold text-red-200 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      <span>
                        {otherDocNoteValidation?.errorMessage ||
                          CUSTOM_DOCUMENT_INVALID_ERROR}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            )}

            <p className="text-[11px] text-teal-300/95 font-medium">
              Free pre-submission scan audit before pickup · Transparent combined quotation for multiple documents.
            </p>
          </div>
        </div>
      </section>

      <BookPriorityCallModal
        isOpen={isPriorityCallOpen}
        onClose={() => setIsPriorityCallOpen(false)}
        defaultDocument={selectedDocumentDisplayName}
        defaultNote={dynamicPriorityCallMessage}
      />

      {/* NEW CONDITIONAL REVEAL-ON-SELECTION CTA BOX (Positioned right ABOVE Verified Security) */}
      <div
        aria-live="polite"
        className={`grid transition-all duration-300 ease-out ${
          isDocumentSelected
            ? "grid-rows-[1fr] opacity-100 translate-y-0"
            : "grid-rows-[0fr] opacity-0 -translate-y-1 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          {isDocumentSelected && (
            <div className="rounded-2xl bg-white border-2 border-[#0F766E]/40 shadow-md p-4 sm:p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0 space-y-0.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                    <Check className="w-3.5 h-3.5 stroke-[3] shrink-0" />
                    <span>Document Option Selected</span>
                  </span>
                  <p className="text-sm sm:text-base font-extrabold text-[#0A192F] font-display leading-snug break-words">
                    {selectedDocumentDisplayName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDocMode(null);
                    setSelectedAddOns([]);
                    setOtherDocNote("");
                  }}
                  className="text-xs font-bold text-slate-500 hover:text-[#0A192F] underline underline-offset-2 cursor-pointer shrink-0"
                >
                  Deselect
                </button>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                {isOtherDocNoteInvalid ? (
                  <button
                    type="button"
                    disabled
                    className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-slate-300 text-slate-500 text-sm font-extrabold cursor-not-allowed text-center"
                  >
                    <WhatsAppIcon className="w-4.5 h-4.5 shrink-0 opacity-60" />
                    <span>Send {shortDocLabel} Scan on WhatsApp</span>
                  </button>
                ) : (
                  <a
                    href={getWhatsAppUrl(dynamicScanWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-green-500 hover:bg-green-600 text-white text-sm font-extrabold shadow-sm transition-colors text-center"
                  >
                    <WhatsAppIcon className="w-4.5 h-4.5 text-white shrink-0" />
                    <span className="leading-snug">
                      Send {selectedDocumentDisplayName} Scan on WhatsApp
                    </span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setIsPriorityCallOpen(true)}
                  className="w-full sm:w-auto sm:min-w-[210px] inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-white border-2 border-[#0A192F] text-[#0A192F] hover:bg-[#0A192F] hover:text-white text-sm font-extrabold transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap cursor-pointer"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Book Priority Call</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Verified Security Trust Badge Row below WhatsApp CTA */}
      <aside
        aria-label="Verified Security and Document Handling Assurances"
        className="relative rounded-2xl bg-white border border-emerald-500/45 px-4 pb-4 pt-3 sm:px-6 sm:pb-5 sm:pt-3.5 shadow-2xs"
      >
        {/* Centered Verified Security Header with Hairline Dividers */}
        <div className="flex items-center gap-3 mb-3.5">
          <div className="h-px flex-1 bg-emerald-200/80" aria-hidden="true" />
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/90 shrink-0">
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 2.5L4.5 5.6V11.4C4.5 16.3 7.7 20.8 12 22C16.3 20.8 19.5 16.3 19.5 11.4V5.6L12 2.5Z"
                fill="#15803D"
              />
              <path
                d="M9 12.2L11 14.2L15.2 9.8"
                stroke="#FFFFFF"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-xs font-extrabold text-[#0A192F] tracking-tight">
              Verified Security
            </span>
          </div>
          <div className="h-px flex-1 bg-emerald-200/80" aria-hidden="true" />
        </div>

        {/* 4 Trust Indicators */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-3.5 gap-x-2 sm:gap-x-0 sm:divide-x sm:divide-slate-200">
          {/* 1. Secure Document Handling */}
          <div className="flex items-center gap-2.5 px-1.5 sm:px-3 sm:justify-center">
            <svg
              className="w-7 h-7 shrink-0"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 3.2L5.5 6.8V13.4C5.5 18.8 9.1 23.8 14 25.1C18.9 23.8 22.5 18.8 22.5 13.4V6.8L14 3.2Z"
                stroke="#0A192F"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <rect
                x="10.2"
                y="12.5"
                width="7.6"
                height="5.8"
                rx="1.3"
                fill="#16A34A"
              />
              <path
                d="M11.6 12.5V10.9C11.6 9.57 12.67 8.5 14 8.5C15.33 8.5 16.4 9.57 16.4 10.9V12.5"
                stroke="#0A192F"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <circle cx="14" cy="15.3" r="0.85" fill="#FFFFFF" />
            </svg>
            <span className="text-xs font-bold text-[#0A192F] leading-tight">
              Secure
              <br />
              Document
              <br />
              Handling
            </span>
          </div>

          {/* 2. Fast Processing */}
          <div className="flex items-center gap-2.5 px-1.5 sm:px-3 sm:justify-center">
            <svg
              className="w-7 h-7 shrink-0"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M15.4 3.5L7.4 15.2H13.4L12.1 24.5L20.6 12.4H14.4L15.4 3.5Z"
                fill="#F59E0B"
              />
            </svg>
            <span className="text-xs font-bold text-[#0A192F] leading-tight">
              Fast
              <br />
              Processing
            </span>
          </div>

          {/* 3. Verified & Reliable */}
          <div className="flex items-center gap-2.5 px-1.5 sm:px-3 sm:justify-center">
            <svg
              className="w-7 h-7 shrink-0"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 3L16.7 5L20 4.6L21.3 7.7L24.2 9.4L23.6 12.7L25 15.7L22.6 18L22.4 21.3L19.2 22L17 24.6L14 23.4L11 24.6L8.8 22L5.6 21.3L5.4 18L3 15.7L4.4 12.7L3.8 9.4L6.7 7.7L8 4.6L11.3 5L14 3Z"
                stroke="#0A192F"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <path
                d="M10.2 14.2L12.8 16.8L18 11.4"
                stroke="#16A34A"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-xs font-bold text-[#0A192F] leading-tight">
              Verified
              <br />
              &amp; Reliable
            </span>
          </div>

          {/* 4. 100% Confidential */}
          <div className="flex items-center gap-2.5 px-1.5 sm:px-3 sm:justify-center">
            <svg
              className="w-7 h-7 shrink-0"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M9.6 12V9.3C9.6 6.87 11.57 4.9 14 4.9C16.43 4.9 18.4 6.87 18.4 9.3V12"
                stroke="#0A192F"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <rect
                x="6.5"
                y="12"
                width="15"
                height="11.5"
                rx="2.6"
                stroke="#0A192F"
                strokeWidth="2"
              />
              <rect
                x="9"
                y="14.3"
                width="10"
                height="6.9"
                rx="1.2"
                fill="#16A34A"
              />
              <circle cx="14" cy="17.2" r="1.2" fill="#FFFFFF" />
              <path
                d="M12.4 20.1C12.4 19.35 13.12 18.8 14 18.8C14.88 18.8 15.6 19.35 15.6 20.1"
                stroke="#FFFFFF"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-xs font-bold text-[#0A192F] leading-tight">
              100%
              <br />
              Confidential
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
};
