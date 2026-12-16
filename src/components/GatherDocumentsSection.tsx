import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, FileCheck2, X } from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { triggerCheckboxHaptic } from "../utils/haptics";

export interface InteractiveDocSelectCard {
  id: string;
  title: string;
  subtitle: string;
  routeBadge: string;
  routeFinderDocLabel: string;
  guideSlug: string;
  bgTintClass: string;
  illustration: React.ReactNode;
}

export const INTERACTIVE_DOCUMENT_CARDS: InteractiveDocSelectCard[] = [
  {
    id: "doc-degree",
    title: "Degree & education",
    subtitle: "Degrees, diplomas and mark sheets.",
    routeBadge: "HRD / SDM → MEA Apostille",
    routeFinderDocLabel: "Degree Certificate (Bachelor's / Master's / PhD)",
    guideSlug: "/services/degree-certificate-apostille",
    bgTintClass: "bg-[#EAF2FD]",
    illustration: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="14"
          y="10"
          width="34"
          height="42"
          rx="4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <line
          x1="20"
          y1="24"
          x2="40"
          y2="24"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="31"
          x2="36"
          y2="31"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="38"
          x2="30"
          y2="38"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M22 10L6 17L22 24L38 17L22 10Z" fill="#0B2545" />
        <path
          d="M12 20V26C12 28.5 16.5 30.5 22 30.5C27.5 30.5 32 28.5 32 26V20"
          fill="#1E3A5F"
        />
        <path
          d="M35 18V27"
          stroke="#D49B27"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect
          x="26"
          y="42"
          width="30"
          height="10"
          rx="5"
          transform="rotate(-12 26 42)"
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="1.6"
        />
        <circle cx="42" cy="44" r="3.5" fill="#DC2626" />
        <path
          d="M41 47L39 54M43 47L46 53"
          stroke="#DC2626"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "doc-marriage",
    title: "Marriage certificate",
    subtitle: "For spouse visas and family moves.",
    routeBadge: "SDM / Home Dept → MEA Apostille",
    routeFinderDocLabel: "Marriage Certificate",
    guideSlug: "/services/marriage-certificate-apostille",
    bgTintClass: "bg-[#FBECE8]",
    illustration: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="12"
          y="10"
          width="34"
          height="42"
          rx="4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <path
          d="M29 18C27.8 16.5 25.5 16.5 24.5 18C23.5 19.5 24.5 21.5 29 24.5C33.5 21.5 34.5 19.5 33.5 18C32.5 16.5 30.2 16.5 29 18Z"
          fill="#E11D48"
        />
        <line
          x1="18"
          y1="29"
          x2="38"
          y2="29"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="18"
          y1="35"
          x2="34"
          y2="35"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="39"
          cy="43"
          r="8"
          stroke="#D97706"
          strokeWidth="2.8"
          fill="none"
        />
        <circle
          cx="48"
          cy="41"
          r="8"
          stroke="#F59E0B"
          strokeWidth="2.8"
          fill="none"
        />
        <polygon points="46,30 48,27 50,30 48,32" fill="#38BDF8" />
      </svg>
    ),
  },
  {
    id: "doc-birth",
    title: "Birth certificate",
    subtitle: "One you already hold, for visas and schools.",
    routeBadge: "SDM / Home Dept → MEA Apostille",
    routeFinderDocLabel: "Birth Certificate",
    guideSlug: "/services/birth-certificate-apostille",
    bgTintClass: "bg-[#E6F6EC]",
    illustration: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="12"
          y="10"
          width="34"
          height="42"
          rx="4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <line
          x1="18"
          y1="20"
          x2="38"
          y2="20"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="18"
          y1="27"
          x2="36"
          y2="27"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="18"
          y1="34"
          x2="30"
          y2="34"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse
          cx="39"
          cy="44"
          rx="4"
          ry="6.5"
          transform="rotate(-14 39 44)"
          fill="#EF4444"
        />
        <circle cx="35" cy="36" r="1.4" fill="#EF4444" />
        <circle cx="38" cy="35" r="1.3" fill="#EF4444" />
        <circle cx="41" cy="35.5" r="1.2" fill="#EF4444" />
        <ellipse
          cx="49"
          cy="41"
          rx="4"
          ry="6.5"
          transform="rotate(12 49 41)"
          fill="#EF4444"
        />
        <circle cx="47" cy="33" r="1.3" fill="#EF4444" />
        <circle cx="50" cy="33" r="1.4" fill="#EF4444" />
        <circle cx="53" cy="34.5" r="1.2" fill="#EF4444" />
      </svg>
    ),
  },
  {
    id: "doc-commercial",
    title: "Commercial documents",
    subtitle: "Company, trade and export papers.",
    routeBadge: "Chamber of Commerce → MEA Apostille",
    routeFinderDocLabel: "Commercial Document (COI / Invoice / COO)",
    guideSlug: "/services/commercial-document-attestation",
    bgTintClass: "bg-[#F6EFE2]",
    illustration: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="22"
          y="10"
          width="32"
          height="40"
          rx="4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <rect x="38" y="21" width="3" height="7" rx="1" fill="#EF4444" />
        <rect x="43" y="18" width="3" height="10" rx="1" fill="#0B2545" />
        <rect x="48" y="15" width="3" height="13" rx="1" fill="#0F766E" />
        <line
          x1="28"
          y1="34"
          x2="48"
          y2="34"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="28"
          y1="40"
          x2="44"
          y2="40"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="8" y="28" width="28" height="22" rx="4" fill="#0B2545" />
        <path
          d="M17 28V25C17 23.9 17.9 23 19 23H25C26.1 23 27 23.9 27 25V28"
          stroke="#0B2545"
          strokeWidth="2.5"
        />
        <rect x="19" y="37" width="6" height="4" rx="1" fill="#FBBF24" />
      </svg>
    ),
  },
  {
    id: "doc-pcc",
    title: "PCC & Single Status",
    subtitle: "Police Clearance & unmarried affidavits.",
    routeBadge: "SDM / RPO → MEA Apostille",
    routeFinderDocLabel: "Police Clearance Certificate (PCC)",
    guideSlug: "/services/pcc-apostille",
    bgTintClass: "bg-[#E0F2FE]",
    illustration: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="12"
          y="10"
          width="34"
          height="42"
          rx="4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <line
          x1="18"
          y1="20"
          x2="38"
          y2="20"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="18"
          y1="27"
          x2="34"
          y2="27"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M44 26L54 30V39C54 46 49.5 51.5 44 54C38.5 51.5 34 46 34 39V30L44 26Z"
          fill="#0F766E"
        />
        <path
          d="M40 40L43 43L49 37"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "doc-other",
    title: "Other documents",
    subtitle: "Experience letters, POA, affidavits and more.",
    routeBadge: "Notary + SDM → MEA Apostille",
    routeFinderDocLabel: "Power of Attorney (POA)",
    guideSlug: "/sdm-apostille-services",
    bgTintClass: "bg-[#EAEFF5]",
    illustration: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="16"
          y="12"
          width="32"
          height="28"
          rx="3"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <line
          x1="22"
          y1="20"
          x2="42"
          y2="20"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="22"
          y1="26"
          x2="38"
          y2="26"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M10 28H54L50 50H14L10 28Z" fill="#0B2545" />
        <rect x="24" y="36" width="16" height="5" rx="2" fill="#FFFFFF" />
        <line
          x1="27"
          y1="38.5"
          x2="37"
          y2="38.5"
          stroke="#EF4444"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

interface GatherDocumentsSectionProps {
  onNavigate?: (path: string) => void;
  onSelectDocForRouteFinder?: (
    e: React.MouseEvent<HTMLButtonElement>,
    docLabel: string
  ) => void;
  sectionId?: string;
}

export const GatherDocumentsSection: React.FC<GatherDocumentsSectionProps> = ({
  onNavigate,
  onSelectDocForRouteFinder,
  sectionId = "gather-documents",
}) => {
  // Nothing selected by default — Ask now bar stays hidden until the user taps a document,
  // and stays right where the user unselects/clears without jumping back to the first card
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>([]);
  const [activeAnchorCardId, setActiveAnchorCardId] = useState<string | null>(
    null
  );

  const handleToggleDocumentCard = (id: string) => {
    const exists = selectedDocIds.includes(id);
    // Subtle silent tactile haptic pulse on supported Android devices (crisp 18ms select, lighter 10ms unselect; zero sound)
    triggerCheckboxHaptic(!exists);

    const next = exists
      ? selectedDocIds.filter((item) => item !== id)
      : [...selectedDocIds, id];
    setSelectedDocIds(next);

    if (!exists) {
      setActiveAnchorCardId(id);
    } else if (next.length > 0) {
      setActiveAnchorCardId(next[next.length - 1]);
    } else {
      // Keep the Ask now bar right where the user unselected their last document
      setActiveAnchorCardId(id);
    }
  };

  const handleClearSelection = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedDocIds([]);
    // Leave activeAnchorCardId right where the user cleared so the unselected bar stays in place
  };

  const selectedDocumentTitles = INTERACTIVE_DOCUMENT_CARDS.filter((c) =>
    selectedDocIds.includes(c.id)
  ).map((c) => c.title);

  const hasSelection = selectedDocIds.length > 0;

  const multiDocWhatsAppMessage =
    selectedDocumentTitles.length > 0
      ? `Hello ${BUSINESS_CONFIG.shortName}, I need document Apostille / Attestation assistance for the following:\n• ${selectedDocumentTitles.join(
          "\n• "
        )}\n\nPlease share the exact process, timeline, and fee estimate.`
      : `Hello ${BUSINESS_CONFIG.shortName}, I need assistance with document Apostille & Attestation in India. Please guide me on the process and fees.`;

  const renderSelectionActionBar = () => (
    <div className="relative mt-3 rounded-2xl bg-gradient-to-r from-[#07182E] via-[#0B2545] to-[#0E3A4A] text-white px-3.5 sm:px-4.5 py-3 shadow-xl shadow-[#0A192F]/18 border border-teal-400/35 flex items-center justify-between gap-2.5 transition-all duration-200 fga-result-reveal">
      {/* Subtle connector pointer docking the bar visually to the active document card */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 left-7 w-3 h-3 rotate-45 bg-[#081C35] border-l border-t border-teal-400/35"
      />

      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
        {/* Status Icon / Selected Counter Badge */}
        <div
          aria-hidden="true"
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${
            hasSelection
              ? "bg-teal-400/20 border border-teal-300/60 text-teal-200 shadow-inner"
              : "bg-white/10 border border-white/20 text-[#F3C969]"
          }`}
        >
          {hasSelection ? (
            <span className="text-sm sm:text-base font-extrabold tabular-nums text-white fga-check-pop">
              {selectedDocIds.length}
            </span>
          ) : (
            <FileCheck2 className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-[13.5px] font-extrabold text-white block leading-tight tracking-tight">
              {selectedDocIds.length === 0
                ? "Tap documents you need"
                : selectedDocIds.length === 1
                ? "1 document selected"
                : `${selectedDocIds.length} documents selected`}
            </span>
            {hasSelection && (
              <button
                type="button"
                onClick={handleClearSelection}
                aria-label="Clear selected documents"
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white/10 hover:bg-white/20 text-[10px] font-bold text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
              >
                <X className="w-2.5 h-2.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>

          <span className="text-[11px] sm:text-xs font-medium text-teal-200/90 truncate block mt-0.5 leading-snug">
            {hasSelection
              ? selectedDocumentTitles.join(" · ")
              : "Select 1 or more to send one enquiry"}
          </span>
        </div>
      </div>

      {hasSelection ? (
        <a
          href={getWhatsAppUrl(multiDocWhatsAppMessage)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="inline-flex items-center justify-center min-h-[42px] gap-1.5 px-3.5 sm:px-4.5 py-2 rounded-xl text-white text-xs sm:text-sm font-extrabold shadow-md transition-all duration-150 shrink-0 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A192F] bg-[#16A34A] hover:bg-[#15803D] ring-1 ring-emerald-300/40 shadow-emerald-950/35"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white shrink-0" />
          <span>Ask now</span>
        </a>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          title="Select a document first to ask on WhatsApp"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center justify-center min-h-[42px] gap-1.5 px-3.5 sm:px-4.5 py-2 rounded-xl bg-white/10 border border-white/15 text-slate-400 text-xs sm:text-sm font-extrabold shrink-0 cursor-not-allowed select-none opacity-75"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 shrink-0" />
          <span>Ask now</span>
        </button>
      )}
    </div>
  );

  return (
    <div
      id={sectionId}
      data-fga-hide-quick-enquiry="true"
      className="space-y-5 sm:space-y-6 scroll-mt-20"
    >
      <div className="max-w-2xl space-y-2">
        <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#0F766E]">
          <span className="w-6 h-0.5 bg-gradient-to-r from-[#0F766E] to-[#D49B27] rounded-full" />
          <span>Documents We Assist With</span>
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A192F] font-display tracking-tight leading-[1.15]">
          Gather your documents. We&apos;ll take it from here.
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Tap every document you need help with, then send one combined enquiry —
          the <strong className="text-[#0A192F]">Ask now</strong> bar stays
          right under your selection.
        </p>
      </div>

      {/* Interactive Document-Wise Cards Grid with Inline "Ask now" Bar Under the Active Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 items-start">
        {INTERACTIVE_DOCUMENT_CARDS.map((card) => {
          const isSelected = selectedDocIds.includes(card.id);
          const isAnchorForBar = activeAnchorCardId === card.id;
          return (
            <div key={card.id} className="flex flex-col">
              <div
                onClick={() => handleToggleDocumentCard(card.id)}
                role="checkbox"
                aria-checked={isSelected}
                aria-label={`${card.title} — ${card.subtitle}`}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.target !== e.currentTarget) return;
                  if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
                    e.preventDefault();
                    handleToggleDocumentCard(card.id);
                  }
                }}
                className={`group relative rounded-2xl p-4 sm:p-5 border transition-all duration-200 cursor-pointer select-none flex flex-col justify-between gap-3.5 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                  isSelected
                    ? "bg-gradient-to-br from-teal-50/75 via-white to-white border-[#0F766E] ring-2 ring-[#0F766E]/18 shadow-md shadow-teal-900/8"
                    : "bg-white border-slate-200/95 hover:border-[#0F766E]/65 hover:-translate-y-0.5 shadow-xs hover:shadow-md"
                }`}
              >
                <div className="flex items-center justify-between gap-3.5">
                  <div
                    className={`w-15 h-15 sm:w-16 sm:h-16 rounded-2xl ${card.bgTintClass} ring-1 ring-inset ring-black/[0.06] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.04]`}
                  >
                    {card.illustration}
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="text-[15.5px] sm:text-lg font-extrabold text-[#0A192F] font-display leading-snug">
                        {card.title}
                      </h3>
                      {isSelected && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-teal-100/90 text-[#0F766E] border border-teal-200/90 text-[10px] font-extrabold uppercase tracking-wide fga-check-pop">
                          Selected
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-[13.5px] text-slate-600 leading-snug">
                      {card.subtitle}
                    </p>
                  </div>

                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center transition-all duration-200 shrink-0 ${
                      isSelected
                        ? "bg-[#0F766E] border-2 border-[#0F766E] text-white shadow-sm shadow-teal-700/25 scale-105"
                        : "bg-slate-50/80 border-2 border-slate-300/90 group-hover:border-[#0F766E]/60 text-transparent"
                    }`}
                  >
                    <Check
                      className={`w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[3] ${
                        isSelected ? "fga-check-pop" : ""
                      }`}
                    />
                  </div>
                </div>

                {/* Card Footer: Route Badge + Direct Guide Link */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onSelectDocForRouteFinder) {
                        onSelectDocForRouteFinder(e, card.routeFinderDocLabel);
                      } else if (onNavigate) {
                        onNavigate("#route-finder");
                      }
                    }}
                    className="inline-flex items-center min-h-[38px] px-2.5 py-1 -ml-1 rounded-lg bg-teal-50/75 hover:bg-teal-100/80 border border-teal-200/60 font-bold text-[11px] sm:text-xs text-[#0F766E] hover:text-[#0A192F] transition-colors truncate cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                  >
                    <span className="truncate">{card.routeBadge}</span>
                  </button>

                  <Link
                    href={card.guideSlug}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate(card.guideSlug);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
                        e.stopPropagation();
                        e.preventDefault();
                        if (onNavigate) {
                          onNavigate(card.guideSlug);
                        } else {
                          window.location.href = card.guideSlug;
                        }
                      }
                    }}
                    className="inline-flex items-center min-h-[38px] py-1.5 pl-2 gap-1 font-extrabold text-[#0A192F] hover:text-[#0F766E] shrink-0 transition-colors rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                  >
                    <span>Open Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Inline Action Bar Directly Underneath the Active / First Document Card */}
              {isAnchorForBar && renderSelectionActionBar()}
            </div>
          );
        })}
      </div>
    </div>
  );
};
