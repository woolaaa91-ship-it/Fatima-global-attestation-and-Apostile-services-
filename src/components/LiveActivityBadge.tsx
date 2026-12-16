import React, { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  Briefcase,
  Building2,
  Check,
  ChevronRight,
  Clock,
  GraduationCap,
  HeartHandshake,
  MessageSquare,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  useServiceLiveActivity,
  getCountryVisaLiveAssistanceMessage,
  type LiveActivityServiceType,
} from "../utils/liveHomepageConfig";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { useImagePopupHistory } from "../utils/modalHistory";
import { trackWhatsAppClick } from "../utils/analytics";
import { useDelhiDeskStatus } from "../utils/deskHours";
import { WhatsAppIcon } from "./WhatsAppIcon";

export type { LiveActivityServiceType };

export type StoryPurposeId =
  | "education"
  | "employment"
  | "business"
  | "personal"
  | "other";

export interface StoryPurposeOption {
  id: StoryPurposeId;
  label: string;
  messageLine: string;
}

export const STORY_PURPOSE_OPTIONS: readonly StoryPurposeOption[] = [
  {
    id: "education",
    label: "Education / Student Visa",
    messageLine:
      "I need assistance with my document for education/student visa.",
  },
  {
    id: "employment",
    label: "Job / Employment Abroad",
    messageLine:
      "I need assistance with my document for job/employment abroad.",
  },
  {
    id: "business",
    label: "Business / Commercial Documents",
    messageLine:
      "I need assistance with my business/commercial documents.",
  },
  {
    id: "personal",
    label: "Personal / Family Documents",
    messageLine:
      "I need assistance with my personal/family documents.",
  },
  {
    id: "other",
    label: "Something Else",
    messageLine:
      "I have a document requirement and would like your guidance.",
  },
] as const;

export function buildStoryWhatsAppMessage(
  selectedPurpose: StoryPurposeId | null
): string {
  const matched = STORY_PURPOSE_OPTIONS.find(
    (opt) => opt.id === selectedPurpose
  );
  const intentSentence = matched
    ? matched.messageLine
    : "I need assistance with my document process.";

  return [
    `Hello ${BUSINESS_CONFIG.shortName},`,
    "",
    intentSentence,
    "",
    "Please guide me on the right process and next steps.",
    "",
    "Thank you.",
  ].join("\n");
}

function getPurposeIcon(id: StoryPurposeId): React.ReactNode {
  switch (id) {
    case "education":
      return <GraduationCap className="w-4 h-4 shrink-0" />;
    case "employment":
      return <Briefcase className="w-4 h-4 shrink-0" />;
    case "business":
      return <Building2 className="w-4 h-4 shrink-0" />;
    case "personal":
      return <HeartHandshake className="w-4 h-4 shrink-0" />;
    case "other":
      return <MessageSquare className="w-4 h-4 shrink-0" />;
  }
}

interface LiveActivityBadgeProps {
  variant?: "light" | "dark";
  serviceType?: LiveActivityServiceType;
  countryName?: string;
  countrySlug?: string;
  visaType?: "student-visa" | "work-visa" | string;
  visaSubtypeNote?: string;
  isApostilleMember?: boolean;
  locationName?: string;
  stateLabel?: string;
  isDelhi?: boolean;
  className?: string;
}

/**
 * Static, truthful Verified New Delhi Desk trust banner.
 * Zero simulated live counters, zero fabricated quantities, zero rotating fake cities.
 */
export const LiveActivityBadge: React.FC<LiveActivityBadgeProps> = ({
  variant = "light",
  serviceType = "shared",
  countryName,
  countrySlug,
  visaType,
  visaSubtypeNote,
  isApostilleMember,
  locationName,
  stateLabel,
  isDelhi,
  className = "",
}) => {
  const isDark = variant === "dark";
  const { staticServiceMessages } = useServiceLiveActivity(serviceType);
  const deskStatus = useDelhiDeskStatus();

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedPurpose, setSelectedPurpose] = useState<StoryPurposeId | null>(
    null
  );
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasModalOpenRef = useRef<boolean>(false);

  const handleOpenModal = useCallback(() => {
    setSelectedPurpose(null);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedPurpose(null);
  }, []);

  useImagePopupHistory(isModalOpen, handleCloseModal, "verified-desk-guidance");

  useEffect(() => {
    if (isModalOpen) {
      wasModalOpenRef.current = true;
      const focusTimer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(focusTimer);
    }

    if (wasModalOpenRef.current) {
      wasModalOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [isModalOpen]);

  const handleDialogKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    []
  );

  const whatsappHref = getWhatsAppUrl(buildStoryWhatsAppMessage(selectedPurpose));

  const renderEnquiryModal = () => {
    if (!isModalOpen || typeof document === "undefined") return null;

    return createPortal(
      <div
        className="fga-story-modal-backdrop fixed inset-0 z-[120] flex items-center justify-center p-2.5 sm:p-5 bg-[#0A192F]/60 backdrop-blur-[2px]"
        onClick={handleCloseModal}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="fga-story-modal-title"
          aria-describedby="fga-story-modal-desc"
          onKeyDown={handleDialogKeyDown}
          onClick={(e) => e.stopPropagation()}
          className="fga-story-modal-panel relative w-full max-w-md sm:max-w-lg max-h-[94dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-2xl text-left"
        >
          <div className="h-1 w-full bg-gradient-to-r from-[#0A192F] via-[#0F766E] to-[#14B8A6]" />

          <div className="p-3.5 sm:p-6 space-y-3 sm:space-y-4">
            <div className="flex items-start justify-between gap-2.5">
              <div className="space-y-1 min-w-0">
                <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
                  <span className="truncate">Fatima Global · New Delhi Desk</span>
                </span>
                <h2
                  id="fga-story-modal-title"
                  className="text-[17px] sm:text-xl font-extrabold text-[#0A192F] font-display leading-tight tracking-tight"
                >
                  Every Document Has a Story. What&apos;s Yours?
                </h2>
                <p
                  id="fga-story-modal-desc"
                  className="text-[11.5px] sm:text-xs text-slate-600 leading-snug"
                >
                  Select your purpose &amp; share a quick scan with our Mayur Vihar Phase 1 desk for a free route &amp; pre-submission audit.
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleCloseModal}
                aria-label="Close document guidance modal"
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0A192F] flex items-center justify-center shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              role="group"
              aria-label="Select your document purpose (optional)"
              className="space-y-1.5"
            >
              {STORY_PURPOSE_OPTIONS.map((option) => {
                const isSelected = selectedPurpose === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelectedPurpose((prev) =>
                        prev === option.id ? null : option.id
                      )
                    }
                    className={`w-full flex items-center justify-between gap-2.5 px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl border text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                      isSelected
                        ? "bg-teal-50/75 border-[#0F766E] text-[#0A192F] ring-2 ring-[#0F766E]/15 shadow-2xs"
                        : "bg-white hover:bg-slate-50 border-slate-200 hover:border-teal-300 text-[#0A192F]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? "bg-[#0F766E] text-white"
                            : "bg-teal-50 text-[#0F766E] border border-teal-100"
                        }`}
                      >
                        {getPurposeIcon(option.id)}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A192F] leading-tight truncate">
                        {option.label}
                      </span>
                    </span>

                    <span
                      className={`w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                        isSelected
                          ? "bg-[#0F766E] border-[#0F766E] text-white"
                          : "bg-white border-slate-300 text-transparent"
                      }`}
                      aria-hidden="true"
                    >
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-0.5 space-y-2">
              {deskStatus && (
                <div
                  className={`rounded-xl px-3 py-2 border text-[11px] sm:text-xs flex items-start gap-2 ${
                    deskStatus.isOpen
                      ? "bg-emerald-50/80 border-emerald-200/80 text-emerald-950"
                      : "bg-slate-50 border-slate-200 text-slate-700"
                  }`}
                >
                  <Clock
                    className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                      deskStatus.isOpen ? "text-[#0F766E]" : "text-slate-500"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 leading-snug">
                    <span className="font-bold block">{deskStatus.shortLabel}</span>
                    <span className="text-slate-600">{deskStatus.detailLine}</span>
                  </div>
                </div>
              )}

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackWhatsAppClick(
                    undefined,
                    `Verified Desk Modal CTA (${selectedPurpose || "general"})`,
                    whatsappHref
                  );
                  window.setTimeout(() => {
                    handleCloseModal();
                  }, 150);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>Talk to Our Team on WhatsApp</span>
              </a>

              <p className="text-[10.5px] sm:text-xs text-slate-500 text-center leading-tight">
                No original documents needed yet — review or edit your message in WhatsApp before sending.
              </p>
            </div>
          </div>
        </div>
      </div>,
      document.body
    );
  };

  // 1. STATIC SAUDI CLAIM SUPPORT BANNER
  if (serviceType === "saudi-claim") {
    return (
      <>
        <button
          ref={triggerRef}
          type="button"
          onClick={handleOpenModal}
          aria-haspopup="dialog"
          aria-expanded={isModalOpen}
          className={`w-full max-w-3xl rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 min-h-[104px] flex items-start gap-3 transition-all text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
            isDark
              ? "bg-emerald-950/85 hover:bg-emerald-950 border border-emerald-500/40 hover:border-emerald-400 text-emerald-100 shadow-2xs"
              : "bg-emerald-50/95 hover:bg-emerald-100/70 border border-emerald-200/90 hover:border-emerald-400 text-emerald-950 shadow-2xs"
          } ${className}`}
        >
          <ShieldCheck
            className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
              isDark ? "text-emerald-400" : "text-emerald-700"
            }`}
            aria-hidden="true"
          />

          <div className="space-y-1.5 text-left min-w-0 flex-1">
            <div
              className={`text-[11px] sm:text-xs font-extrabold uppercase tracking-wider ${
                isDark ? "text-emerald-300" : "text-emerald-800"
              }`}
            >
              {staticServiceMessages.saudiClaimTitle}
            </div>
            <p
              className={`text-xs sm:text-[13.5px] font-semibold leading-relaxed ${
                isDark ? "text-white" : "text-[#0B2545]"
              }`}
            >
              {staticServiceMessages.saudiClaimBody}
            </p>
            <div
              className={`text-[11px] sm:text-xs font-bold tracking-wide pt-0.5 ${
                isDark ? "text-emerald-300/95" : "text-emerald-800"
              }`}
            >
              {staticServiceMessages.saudiClaimFooter}
            </div>
          </div>

          <ChevronRight
            className={`w-4 h-4 shrink-0 mt-1 opacity-70 group-hover:translate-x-0.5 transition-transform ${
              isDark ? "text-emerald-300" : "text-emerald-800"
            }`}
            aria-hidden="true"
          />
        </button>
        {renderEnquiryModal()}
      </>
    );
  }

  // 2. STATIC TRANSLATION DESK BANNER
  if (serviceType === "translation") {
    return (
      <>
        <button
          ref={triggerRef}
          type="button"
          onClick={handleOpenModal}
          aria-haspopup="dialog"
          aria-expanded={isModalOpen}
          className={`w-full max-w-3xl rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 min-h-[104px] flex items-start gap-3 transition-all text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
            isDark
              ? "bg-emerald-950/85 hover:bg-emerald-950 border border-emerald-500/40 hover:border-emerald-400 text-emerald-100 shadow-2xs"
              : "bg-emerald-50/95 hover:bg-emerald-100/70 border border-emerald-200/90 hover:border-emerald-400 text-emerald-950 shadow-2xs"
          } ${className}`}
        >
          <ShieldCheck
            className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
              isDark ? "text-emerald-400" : "text-emerald-700"
            }`}
            aria-hidden="true"
          />

          <div className="space-y-1.5 text-left min-w-0 flex-1">
            <div
              className={`text-[11px] sm:text-xs font-extrabold uppercase tracking-wider ${
                isDark ? "text-emerald-300" : "text-emerald-800"
              }`}
            >
              {staticServiceMessages.translationTitle}
            </div>
            <p
              className={`text-xs sm:text-[13.5px] font-semibold leading-relaxed ${
                isDark ? "text-white" : "text-[#0B2545]"
              }`}
            >
              {staticServiceMessages.translationBody}
            </p>
            <div
              className={`text-[11px] sm:text-xs font-bold tracking-wide pt-0.5 ${
                isDark ? "text-emerald-300/95" : "text-emerald-800"
              }`}
            >
              {staticServiceMessages.translationFooter}
            </div>
          </div>

          <ChevronRight
            className={`w-4 h-4 shrink-0 mt-1 opacity-70 group-hover:translate-x-0.5 transition-transform ${
              isDark ? "text-emerald-300" : "text-emerald-800"
            }`}
            aria-hidden="true"
          />
        </button>
        {renderEnquiryModal()}
      </>
    );
  }

  // 2B. COUNTRY-WISE VISA CHECKLIST DESK GUIDANCE
  if (serviceType === "visa-assistance") {
    const visaDeskMsg = getCountryVisaLiveAssistanceMessage({
      countrySlug,
      countryName,
      visaType,
      visaSubtypeNote,
      isApostilleMember,
    });

    return (
      <>
        <button
          ref={triggerRef}
          type="button"
          onClick={handleOpenModal}
          aria-haspopup="dialog"
          aria-expanded={isModalOpen}
          className={`w-full max-w-3xl rounded-2xl px-4 sm:px-5 py-3 sm:py-3.5 flex items-start gap-3 transition-all text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
            isDark
              ? "bg-emerald-950/85 hover:bg-emerald-950 border border-emerald-500/40 hover:border-emerald-400 text-emerald-100 shadow-2xs"
              : "bg-emerald-50/95 hover:bg-emerald-100/70 border border-emerald-200/90 hover:border-emerald-400 text-emerald-950 shadow-2xs"
          } ${className}`}
        >
          <ShieldCheck
            className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
              isDark ? "text-emerald-400" : "text-emerald-700"
            }`}
            aria-hidden="true"
          />

          <div className="space-y-1 text-left min-w-0 flex-1">
            <div
              className={`text-[11px] sm:text-xs font-extrabold uppercase tracking-wider ${
                isDark ? "text-emerald-300" : "text-emerald-800"
              }`}
            >
              {visaDeskMsg.badgeTitle}
            </div>
            <p
              className={`text-xs sm:text-[13.5px] font-semibold leading-relaxed ${
                isDark ? "text-white" : "text-[#0B2545]"
              }`}
            >
              {visaDeskMsg.bodyText}
            </p>
            <div
              className={`text-[11px] sm:text-xs font-bold tracking-wide pt-0.5 ${
                isDark ? "text-emerald-300/95" : "text-emerald-800"
              }`}
            >
              {visaDeskMsg.footerText}
            </div>
          </div>

          <ChevronRight
            className={`w-4 h-4 shrink-0 mt-1 opacity-70 group-hover:translate-x-0.5 transition-transform ${
              isDark ? "text-emerald-300" : "text-emerald-800"
            }`}
            aria-hidden="true"
          />
        </button>
        {renderEnquiryModal()}
      </>
    );
  }

  // 3. COUNTRY-WISE DESK GUIDANCE (Static & Accurate)
  if (serviceType === "country" && countryName) {
    const lowerCountry = countryName.toLowerCase();
    const isGermanyCountry = lowerCountry.includes("germany");
    const isMainlandChinaCountry =
      lowerCountry.includes("china") &&
      !lowerCountry.includes("hong kong") &&
      !lowerCountry.includes("macao") &&
      !lowerCountry.includes("taiwan");

    const routeSummary = isGermanyCountry
      ? "Our New Delhi desk guides Germany-bound applicants on APS India, Anabin H+ / ZAB Statement of Comparability, Standesamt Amtshilfe verification, and Sworn German Translation (NO Indian MEA Apostille or routine Embassy Legalization)."
      : isMainlandChinaCountry
      ? "Our New Delhi desk coordinates State HRD / Delhi SDM / Chamber verification, MEA Normal Attestation, Chinese Embassy / CVASC New Delhi legalization (HCCH Art. 12 — no Indian MEA Apostille), and certified Chinese translation."
      : isApostilleMember
      ? `Our New Delhi desk coordinates State HRD / SDM verification, MEA Hague QR Apostille, and certified translation for Indian documents bound for ${countryName}.`
      : `Our New Delhi desk coordinates State HRD / SDM verification, MEA Normal Attestation, ${countryName} Embassy legalization, and MOFA support for Indian documents.`;

    return (
      <>
        <button
          ref={triggerRef}
          type="button"
          onClick={handleOpenModal}
          aria-haspopup="dialog"
          aria-expanded={isModalOpen}
          className={`w-full max-w-3xl rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 min-h-[96px] flex items-start gap-3 transition-all text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
            isDark
              ? "bg-emerald-950/85 hover:bg-emerald-950 border border-emerald-500/40 hover:border-emerald-400 text-emerald-100 shadow-2xs"
              : "bg-emerald-50/95 hover:bg-emerald-100/70 border border-emerald-200/90 hover:border-emerald-400 text-emerald-950 shadow-2xs"
          } ${className}`}
        >
          <ShieldCheck
            className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
              isDark ? "text-emerald-400" : "text-emerald-700"
            }`}
            aria-hidden="true"
          />

          <div className="space-y-1 text-left min-w-0 flex-1">
            <div
              className={`text-[11px] sm:text-xs font-extrabold uppercase tracking-wider ${
                isDark ? "text-emerald-300" : "text-emerald-800"
              }`}
            >
              {countryName.toUpperCase()} DOCUMENTATION DESK · NEW DELHI
            </div>
            <p
              className={`text-xs sm:text-[13.5px] font-semibold leading-relaxed ${
                isDark ? "text-white" : "text-[#0B2545]"
              }`}
            >
              {routeSummary}
            </p>
            <div
              className={`text-[11px] sm:text-xs font-bold tracking-wide pt-0.5 ${
                isDark ? "text-emerald-300/95" : "text-emerald-800"
              }`}
            >
              WhatsApp Scan Pre-Check · Educational, Personal &amp; Commercial · PAN-India Insured Courier
            </div>
          </div>

          <ChevronRight
            className={`w-4 h-4 shrink-0 mt-1 opacity-70 group-hover:translate-x-0.5 transition-transform ${
              isDark ? "text-emerald-300" : "text-emerald-800"
            }`}
            aria-hidden="true"
          />
        </button>
        {renderEnquiryModal()}
      </>
    );
  }

  // 4. STATE / CITY-WISE DESK GUIDANCE (Static & Truthful — Zero Fake Counters)
  if (serviceType === "location" && locationName) {
    const bodyCopy = isDelhi
      ? "Verified Mayur Vihar Phase 1, New Delhi desk (Mon–Sat, 9:30 AM–6:30 PM) handling State HRD / Delhi SDM, MEA Apostille, and Embassy legalization with WhatsApp Scan Pre-check and tracked PAN-India insured courier."
      : `Our verified New Delhi MEA & Embassy desk coordinates State HRD / SDM verification, MEA Apostille, and Foreign Embassy attestation for applicants in ${locationName}${
          stateLabel && stateLabel !== locationName ? ` (${stateLabel})` : ""
        } without requiring travel to Delhi.`;

    return (
      <>
        <button
          ref={triggerRef}
          type="button"
          onClick={handleOpenModal}
          aria-haspopup="dialog"
          aria-expanded={isModalOpen}
          className={`w-full max-w-3xl rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 min-h-[96px] flex items-start gap-3 transition-all text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
            isDark
              ? "bg-emerald-950/85 hover:bg-emerald-950 border border-emerald-500/40 hover:border-emerald-400 text-emerald-100 shadow-2xs"
              : "bg-emerald-50/95 hover:bg-emerald-100/70 border border-emerald-200/90 hover:border-emerald-400 text-emerald-950 shadow-2xs"
          } ${className}`}
        >
          <ShieldCheck
            className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
              isDark ? "text-emerald-400" : "text-emerald-700"
            }`}
            aria-hidden="true"
          />

          <div className="space-y-1 text-left min-w-0 flex-1">
            <div
              className={`text-[11px] sm:text-xs font-extrabold uppercase tracking-wider ${
                isDark ? "text-emerald-300" : "text-emerald-800"
              }`}
            >
              {isDelhi
                ? "VERIFIED NEW DELHI MEA & EMBASSY DESK"
                : `${locationName.toUpperCase()} TO NEW DELHI DESK`}
            </div>
            <p
              className={`text-xs sm:text-[13.5px] font-semibold leading-relaxed ${
                isDark ? "text-white" : "text-[#0B2545]"
              }`}
            >
              {bodyCopy}
            </p>
            <div
              className={`text-[11px] sm:text-xs font-bold tracking-wide pt-0.5 ${
                isDark ? "text-emerald-300/95" : "text-emerald-800"
              }`}
            >
              WhatsApp Scan Pre-Check · PAN-India Insured Courier Pickup &amp; Return
            </div>
          </div>

          <ChevronRight
            className={`w-4 h-4 shrink-0 mt-1 opacity-70 group-hover:translate-x-0.5 transition-transform ${
              isDark ? "text-emerald-300" : "text-emerald-800"
            }`}
            aria-hidden="true"
          />
        </button>
        {renderEnquiryModal()}
      </>
    );
  }

  // 5. DEFAULT STATIC VERIFIED DESK TRUST BANNER (Zero Simulated Counts)
  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleOpenModal}
        aria-haspopup="dialog"
        aria-expanded={isModalOpen}
        aria-label="Verified New Delhi Desk — WhatsApp Scan Pre-check and PAN-India Insured Courier. Tap for quick guidance."
        className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold leading-snug text-left transition-all cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
          isDark
            ? "bg-emerald-950/80 hover:bg-emerald-900/90 border border-emerald-500/40 hover:border-emerald-400 text-emerald-100 shadow-2xs hover:shadow-sm"
            : "bg-emerald-50/95 hover:bg-emerald-100/80 border border-emerald-200/90 hover:border-emerald-400 text-emerald-950 shadow-2xs hover:shadow-sm"
        } ${className}`}
      >
        <ShieldCheck
          className={`w-4 h-4 shrink-0 ${
            isDark ? "text-emerald-400" : "text-emerald-700"
          }`}
          aria-hidden="true"
        />

        <span role="status" aria-live="polite">
          <strong
            className={
              isDark
                ? "font-extrabold text-emerald-300"
                : "font-extrabold text-emerald-800"
            }
          >
            Verified New Delhi Desk
          </strong>{" "}
          · WhatsApp Scan Pre-check · PAN-India Insured Courier
        </span>

        <ChevronRight
          className={`w-3.5 h-3.5 shrink-0 opacity-75 group-hover:translate-x-0.5 transition-transform ${
            isDark ? "text-emerald-300" : "text-emerald-800"
          }`}
          aria-hidden="true"
        />
      </button>
      {renderEnquiryModal()}
    </>
  );
};
