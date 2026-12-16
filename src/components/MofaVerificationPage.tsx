import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  ChevronRight,
  ExternalLink,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  ZoomIn,
  X,
  ArrowRight,
  ArrowUp,
  Info,
  FileText,
  Download,
  RefreshCw,
  BookOpen,
  Lock,
  Moon,
  Link2,
  ListChecks,
} from "lucide-react";
import { FAQAccordion, type FAQItem } from "./FAQAccordion";
import { applyRouteSEO } from "../utils/seo";
import { getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useImagePopupHistory } from "../utils/modalHistory";

export const UAE_MOFA_VERIFY_URL = "https://verify.mofa.gov.ae";

export const MOFA_VERIFICATION_FAQS: FAQItem[] = [
  {
    question: "Where do I find my UAE MOFA Attestation Number (AEDA)?",
    answer:
      "Look under Attestation Details or Document Verification on your UAE Ministry of Foreign Affairs (MOFA) digital certificate. Your Reference Number starts with 'AEDA'. Enter the complete reference number printed on your certificate in the Attestation Number field.",
  },
  {
    question:
      "Why does my certificate say 'Issue Date' while the portal asks for 'Attested Date'?",
    answer:
      "On your UAE MOFA certificate, the date is labelled 'Issue Date' under Attestation Details (for example, 24-Sep-2026). When verifying online at verify.mofa.gov.ae, enter that same Issue Date into the portal's 'Attested Date' field.",
  },
  {
    question:
      "How does the 'Select Image' CAPTCHA work on the official UAE MOFA portal?",
    answer:
      "Read the English word shown next to 'Select Image' (for example, [camel] or [Palm tree]) and click the matching icon picture directly below it before clicking Submit. CAPTCHA words and icon positions change randomly every time, so always match the word currently displayed on your screen.",
  },
  {
    question: "What details appear when I click 'Document Info' after verification?",
    answer:
      "After successful verification showing 'Valid document', clicking 'Document Info' displays available record details including Request Number, Reference Number, Attested On, Status, Requestor Name, Created On, and Document Type.",
  },
  {
    question:
      "What does the downloaded UAE MOFA verified PDF include?",
    answer:
      "Clicking Download saves the complete verified PDF, which may include your original certificate page, previous Indian attestation stamps (Notary/SDM/MEA), and the UAE MOFA attestation certificate. The AEDA reference number may also appear at the bottom of the document pages.",
  },
  {
    question:
      "Is UAE MOFA verification performed on Fatima Global Attestation's website?",
    answer:
      "No. Official verification is performed exclusively on the UAE Ministry of Foreign Affairs portal (https://verify.mofa.gov.ae). This page is an independent step-by-step instructional guide to help you verify your certificate safely.",
  },
];

interface ZoomModalState {
  title: string;
  content: React.ReactNode;
}

const RedactedDigits: React.FC<{ digits?: string }> = ({
  digits = "94543",
}) => (
  <span
    className="inline-block blur-[4.5px] select-none px-0.5 text-slate-700"
    aria-label="last 5 digits hidden for privacy"
  >
    {digits}
  </span>
);

const CamelSvgIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.5 7.5c-.6-.6-1.4-.7-2.1-.4-.5.2-.9.7-1.1 1.3-.3.8-.8 1.3-1.4 1.3-.5 0-.8-.5-1.1-1.3-.4-1.1-1-2.4-2.3-2.4-1.1 0-1.7.9-2.2 1.8-.3.6-.6 1-1 1-.5 0-.8-.5-1.1-1.1-.4-.7-.9-1.4-1.8-1.4-.9 0-1.6.7-1.9 1.6-.2.7-.5 1.1-1.1 1.1-.4 0-.7.3-.7.7v2c0 .4.3.7.7.7h.5v5.1c0 .5.4.9.9.9s.9-.4.9-.9v-4.2h1.3v4.2c0 .5.4.9.9.9s.9-.4.9-.9v-4.2h5.2v4.2c0 .5.4.9.9.9s.9-.4.9-.9v-4.2h1.2v4.2c0 .5.4.9.9.9s.9-.4.9-.9v-5.7c.5-.3.9-.8 1.2-1.4.4-.9.9-1.3 1.4-1.3.4 0 .7-.3.7-.7 0-.5-.2-1-.6-1.4z" />
  </svg>
);

const FingerprintSvgIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 11c0 3.5-1 6-3 8" />
    <path d="M15 11c0 3-.7 5.6-2 7.5" />
    <path d="M9 11a3 3 0 0 1 6 0" />
    <path d="M6.5 12a5.5 5.5 0 0 1 11 0c0 2.5-.5 4.8-1.5 6.5" />
    <path d="M4.5 13a7.5 7.5 0 0 1 15 0" />
  </svg>
);

interface MofaVerificationPageProps {
  onNavigate: (path: string) => void;
}

export const MofaVerificationPage: React.FC<MofaVerificationPageProps> =
  React.memo(({ onNavigate }) => {
    const [zoomModal, setZoomModal] = useState<ZoomModalState | null>(null);
    const [activePdfPage, setActivePdfPage] = useState<1 | 2 | 3>(1);

    useEffect(() => {
      applyRouteSEO("/mofa-verification");
    }, []);

    const closeZoomModal = useCallback(() => {
      setZoomModal(null);
    }, []);

    useImagePopupHistory(
      Boolean(zoomModal),
      closeZoomModal,
      "uae-mofa-verify-zoom"
    );

    const handleLinkClick = (
      e: React.MouseEvent<HTMLAnchorElement>,
      path: string
    ) => {
      e.preventDefault();
      onNavigate(path);
    };

    const scrollToSection = (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const renderSamplePdfPage = (pageNum: 1 | 2 | 3, isLarge = false) => {
      const containerPadding = isLarge ? "p-5 sm:p-8" : "p-3 sm:p-4";
      const footerBar = (
        <div className="mt-auto pt-3 flex flex-col items-center gap-1">
          <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-extrabold text-red-700">
            <ArrowUp className="w-3.5 h-3.5 rotate-180 shrink-0 stroke-[2.5]" />
            <span>AEDA Reference Number shown at bottom of page</span>
          </div>
          <div className="w-full rounded border-2 border-red-500 bg-red-50/90 px-2 py-1 text-center font-mono text-[9px] sm:text-[10.5px] font-bold text-[#0B2545] leading-tight">
            This document is digitally attested. Attestation Ref:
            AEDA04252965657428
            <RedactedDigits digits="94543" />
          </div>
        </div>
      );

      if (pageNum === 1) {
        return (
          <div
            className={`rounded-xl border border-slate-300 bg-[#FDFBF7] ${containerPadding} flex flex-col justify-between min-h-[270px] sm:min-h-[300px] shadow-2xs relative`}
          >
            <div className="flex items-start justify-between gap-2 border-b border-rose-200/80 pb-2">
              <div className="space-y-1">
                <div className="h-2.5 w-24 rounded bg-slate-300/80 blur-[2px]" />
                <div className="h-2 w-16 rounded bg-slate-200 blur-[2px]" />
              </div>
              <span className="text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-100 text-rose-900 border border-rose-200">
                Page 1 · Original Document
              </span>
            </div>

            <div className="my-4 space-y-2.5 text-center px-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Sample Educational / Personal Certificate
              </p>
              <div className="mx-auto max-w-[230px] space-y-1.5 select-none">
                <div className="h-3 w-full rounded bg-slate-300/75 blur-[3px]" />
                <div className="h-2.5 w-4/5 mx-auto rounded bg-slate-300/70 blur-[3px]" />
                <div className="h-2.5 w-3/4 mx-auto rounded bg-slate-200 blur-[3px]" />
              </div>
              <p className="text-[10.5px] text-slate-500 italic">
                Candidate name, registration number &amp; personal details blurred
                for privacy
              </p>
            </div>

            {footerBar}
          </div>
        );
      }

      if (pageNum === 2) {
        return (
          <div
            className={`rounded-xl border border-slate-300 bg-white ${containerPadding} flex flex-col justify-between min-h-[270px] sm:min-h-[300px] shadow-2xs relative`}
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
              <span className="text-[10px] font-bold text-[#0B2545]">
                Authentication Stamps (Reverse Side)
              </span>
              <span className="text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-900 border border-blue-200">
                Page 2 · SDM &amp; MEA
              </span>
            </div>

            <div className="my-4 grid grid-cols-2 gap-2.5 text-center">
              <div className="rounded-lg border border-indigo-200 bg-indigo-50/40 p-2.5 space-y-1">
                <div className="w-9 h-9 mx-auto rounded-full border-2 border-indigo-400/70 flex items-center justify-center text-[9px] font-extrabold text-indigo-800">
                  NOTARY / SDM
                </div>
                <div className="h-2 w-16 mx-auto rounded bg-indigo-200/80 blur-[2px]" />
                <span className="text-[9.5px] font-semibold text-slate-600 block">
                  Pre-Authentication
                </span>
              </div>
              <div className="rounded-lg border border-teal-200 bg-teal-50/40 p-2.5 space-y-1">
                <div className="w-9 h-9 mx-auto rounded-full border-2 border-teal-500/70 flex items-center justify-center text-[9px] font-extrabold text-teal-800">
                  MEA INDIA
                </div>
                <span className="text-[10px] font-mono font-bold text-indigo-800 block">
                  21 SEP 2026
                </span>
                <span className="text-[9.5px] font-semibold text-slate-600 block">
                  Ministry Stamp
                </span>
              </div>
            </div>

            {footerBar}
          </div>
        );
      }

      return (
        <div
          className={`rounded-xl border border-amber-300/80 bg-[#FAF7EF] ${containerPadding} flex flex-col justify-between min-h-[270px] sm:min-h-[300px] shadow-2xs relative`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-amber-300/60 pb-2">
            <span className="text-[10px] font-extrabold text-amber-950 uppercase tracking-wide">
              UAE Ministry of Foreign Affairs
            </span>
            <span className="text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-200">
              Page 3 · UAE MOFA
            </span>
          </div>

          <div className="my-3 rounded-lg bg-white/85 border border-amber-200/80 p-3 space-y-1.5 text-[11px] text-slate-800">
            <p className="font-bold text-[#0B2545]">Attestation Details</p>
            <p>
              • <strong>Issue Date:</strong>{" "}
              <span className="font-semibold">24-Sep-2026</span>
            </p>
            <p className="break-all">
              • <strong>Reference Number:</strong>{" "}
              <span className="font-mono font-bold text-[#0B2545]">
                AEDA04252965657428
                <RedactedDigits digits="94543" />
              </span>
            </p>
            <p className="text-[10px] text-slate-600">
              • UAE mission attestation fee: 150 AED · UAE MOFA fee: 150 AED
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="px-2 py-1 rounded border border-amber-400/70 bg-amber-50 text-[9.5px] font-bold text-amber-950">
              MOFA Digital Seal · AEDA04252965657428
              <RedactedDigits digits="94543" />
            </div>
            <div className="px-2 py-1 rounded-full border border-emerald-500/70 bg-emerald-50 text-[9.5px] font-bold text-emerald-900 shrink-0">
              UAE Embassy · 24-SEP-2026
            </div>
          </div>

          <p className="mt-2 pt-2 border-t border-amber-200/70 text-[9.5px] text-center font-medium text-slate-600">
            This document is digitally signed and issued by Ministry of Foreign
            Affairs, United Arab Emirates.
          </p>
        </div>
      );
    };

    const renderCertificationSnippet = (
      highlight: "reference" | "date"
    ) => (
      <div className="rounded-xl border border-amber-300/80 bg-[#FBF8F1] p-3.5 sm:p-4 text-left space-y-2 shadow-2xs relative overflow-hidden">
        <span className="text-xs sm:text-sm font-extrabold text-[#0B2545] block">
          Attestation Details
        </span>

        <div className="space-y-2 text-xs sm:text-[13px] text-slate-800">
          {/* Issue Date Row */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg transition-all ${
                highlight === "date"
                  ? "border-2 border-red-600 bg-white shadow-xs"
                  : "border border-transparent"
              }`}
            >
              <span className="font-bold text-[#0B2545]">• Issue Date:</span>
              <span className="font-mono font-bold text-[#0B2545]">
                24-Sep-2026
              </span>
            </div>
            {highlight === "date" && (
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-red-600">
                <ArrowRight className="w-3.5 h-3.5 rotate-180 stroke-[2.5]" />
                <span>Enter this as &ldquo;Attested Date&rdquo;</span>
              </span>
            )}
          </div>

          {/* Reference Number Row */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`inline-flex flex-wrap items-center gap-1 px-2 py-1 rounded-lg max-w-full ${
                highlight === "reference"
                  ? "border-2 border-red-600 bg-white shadow-xs"
                  : "border border-transparent"
              }`}
            >
              <span className="font-bold text-[#0B2545]">
                • Reference Number:
              </span>
              <span className="font-mono font-extrabold text-[#0B2545] break-all">
                AEDA04252965657428
                <RedactedDigits digits="94543" />
              </span>
            </div>
            {highlight === "reference" && (
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-red-600">
                <ArrowRight className="w-3.5 h-3.5 rotate-180 stroke-[2.5]" />
                <span>Starts with AEDA</span>
              </span>
            )}
          </div>
        </div>
      </div>
    );

    const renderStepCardWrapper = (
      stepNum: number,
      id: string,
      title: string,
      leftContent: React.ReactNode,
      rightVisual: React.ReactNode
    ) => (
      <article
        id={id}
        className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 lg:p-6 shadow-xs scroll-mt-24"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-center">
          <div className="md:col-span-6 space-y-2.5">
            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-full bg-[#0F766E] text-white text-sm font-extrabold flex items-center justify-center shrink-0 tabular-nums shadow-2xs">
                {stepNum}
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B2545] font-display leading-snug pt-0.5">
                {title}
              </h2>
            </div>
            <div className="pl-11 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2">
              {leftContent}
            </div>
          </div>

          <div className="md:col-span-6 min-w-0">{rightVisual}</div>
        </div>
      </article>
    );

    return (
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-slate-50 text-slate-800 pb-16">
        {/* Breadcrumb Bar */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-3">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 min-w-0"
            >
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, "/")}
                className="hover:text-[#0B2545] transition-colors shrink-0"
              >
                Home
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <a
                href="/track-and-verify"
                onClick={(e) => handleLinkClick(e, "/track-and-verify")}
                className="hover:text-[#0B2545] transition-colors shrink-0"
              >
                Track &amp; Verify
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-[#0B2545] font-semibold truncate">
                UAE MOFA Attestation Verification
              </span>
            </nav>
          </div>
        </div>

        {/* Hero / Header Section */}
        <header className="bg-white border-b border-slate-200 py-7 sm:py-10">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#FDF9EE] border border-[#D49B27]/50 text-[#0B2545] text-xs font-bold">
              <span
                className="inline-flex w-4 h-3 rounded-[2px] overflow-hidden border border-slate-300 shrink-0"
                aria-hidden="true"
              >
                <span className="w-1 bg-red-600 h-full" />
                <span className="flex-1 flex flex-col">
                  <span className="flex-1 bg-emerald-600" />
                  <span className="flex-1 bg-white" />
                  <span className="flex-1 bg-slate-900" />
                </span>
              </span>
              <span>UAE MOFA Verification Guide</span>
            </div>

            <div className="max-w-3xl space-y-2.5">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#0B2545] leading-tight">
                Verify <span className="text-[#0F766E]">UAE MOFA</span>{" "}
                Attestation Online
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Learn how to verify your UAE Ministry of Foreign Affairs (MOFA)
                attested document online using the official MOFA Verify portal.
                Follow our step-by-step guide to check document validity, view
                verification details and download the verified PDF.
              </p>
            </div>

            {/* 4 Clean Quick Highlight Features + Visible Official Portal Link Near Top */}
            <div className="pt-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
              {[
                { label: "Official Process", icon: ShieldCheck },
                { label: "Easy Steps", icon: ListChecks },
                { label: "View Details", icon: FileText },
                { label: "Download PDF", icon: Download },
              ].map((feat) => {
                const FeatIcon = feat.icon;
                return (
                  <div
                    key={feat.label}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold text-[#0B2545]"
                  >
                    <FeatIcon className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                    <span>{feat.label}</span>
                  </div>
                );
              })}

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FDF9EE] border border-[#D49B27]/50 text-xs font-bold text-[#0B2545]">
                <Link2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                <span>
                  Portal:{" "}
                  <span className="font-mono text-[#0F766E]">
                    verify.mofa.gov.ae
                  </span>
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main 2-Column Content: 8-Col Step-by-Step Guide + 4-Col Sticky Sidebar */}
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-6 sm:pt-9 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT 8 COLUMNS: 8 NUMBERED STEP CARDS */}
            <div className="lg:col-span-8 min-w-0 space-y-4 sm:space-y-5">
              {/* STEP 1 */}
              {renderStepCardWrapper(
                1,
                "step-1-portal",
                "Open the Official MOFA Verify Portal",
                <>
                  <p>
                    You will verify your document on the official UAE Ministry
                    of Foreign Affairs verification portal to check UAE MOFA
                    attestation status:
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-[#0B2545] text-xs sm:text-sm font-bold break-all">
                    <Link2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                    <span className="font-mono">
                      https://verify.mofa.gov.ae
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Read Steps 2–8 below carefully before opening the portal,
                    then use the{" "}
                    <strong>&ldquo;Verify on verify.mofa.gov.ae&rdquo;</strong>{" "}
                    button at the bottom of the guide.
                  </p>
                </>,
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center space-y-2.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-amber-300/70 text-[11px] font-bold text-[#0B2545]">
                    <ShieldCheck className="w-4 h-4 text-[#D49B27]" />
                    <span>Official Government Portal</span>
                  </div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                    United Arab Emirates · Ministry of Foreign Affairs
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Always verify the browser address shows{" "}
                    <span className="font-mono font-bold text-[#0F766E]">
                      verify.mofa.gov.ae
                    </span>{" "}
                    before entering your reference number.
                  </p>
                </div>
              )}

              {/* STEP 2 */}
              {renderStepCardWrapper(
                2,
                "step-2-document-status",
                'Click "Document Status"',
                <>
                  <p>
                    Open the official MOFA Verify homepage and click the{" "}
                    <strong className="text-[#0B2545]">
                      &ldquo;Document Status&rdquo;
                    </strong>{" "}
                    button first to launch the verification form.
                  </p>
                  <p className="text-xs text-slate-600">
                    Three options appear on the screen (Document Status, Verify
                    Document, Application Status). Select{" "}
                    <strong className="text-red-700">Document Status</strong> as
                    highlighted.
                  </p>
                </>,
                <button
                  type="button"
                  onClick={() =>
                    setZoomModal({
                      title: 'Step 2 — Click "Document Status" on verify.mofa.gov.ae',
                      content: (
                        <div className="relative inline-block w-full bg-white rounded-lg p-2">
                          <img
                            src="/assets/media/mofa_portal_home_crop.webp"
                            alt="Fatima Global UAE MOFA Verification - Enlarged portal homepage modal highlighting the Document Status option"
                            width={1080}
                            height={690}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto rounded"
                          />
                        </div>
                      ),
                    })
                  }
                  className="group w-full rounded-xl border border-slate-200 bg-white overflow-hidden text-left cursor-pointer hover:border-[#0F766E] transition-colors"
                >
                  <div className="relative p-2 bg-white">
                    <img
                      src="/assets/media/mofa_portal_home_crop.webp"
                      alt="Fatima Global UAE MOFA Verification - Official MOFA Verify portal homepage displaying Document Status, Verify Document, and Application Status"
                      width={1080}
                      height={690}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block rounded"
                    />
                    {/* Red highlight box accurately positioned around "Document Status" (bottom-left of the 3-button strip) */}
                    <div
                      aria-hidden="true"
                      className="absolute left-[1.6%] bottom-[7%] w-[22.8%] h-[13.5%] rounded-md border-2 border-red-600 bg-red-500/10 pointer-events-none"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-[1.8%] bottom-[22%] inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-red-600 text-white text-[9px] font-extrabold shadow-xs pointer-events-none"
                    >
                      Click Here ↓
                    </span>
                  </div>
                  <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] font-semibold text-slate-600 group-hover:text-[#0F766E]">
                    <span>MOFA Verify Homepage — Click &ldquo;Document Status&rdquo;</span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#0F766E] shrink-0">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Zoom</span>
                    </span>
                  </div>
                </button>
              )}

              {/* STEP 3 */}
              {renderStepCardWrapper(
                3,
                "step-3-popup",
                "Document Verification Popup",
                <>
                  <p>
                    Clicking{" "}
                    <strong className="text-[#0B2545]">
                      &ldquo;Document Status&rdquo;
                    </strong>{" "}
                    opens the{" "}
                    <strong className="text-[#0B2545]">
                      Document Verification
                    </strong>{" "}
                    popup form where you enter your certificate details.
                  </p>
                  <p className="text-xs text-slate-600">
                    The popup asks for three required inputs:{" "}
                    <strong>Attestation Number</strong>,{" "}
                    <strong>Attested Date</strong>, and{" "}
                    <strong>Select Image</strong> CAPTCHA.
                  </p>
                </>,
                <button
                  type="button"
                  onClick={() =>
                    setZoomModal({
                      title: "Step 3 — Document Verification Popup Form",
                      content: (
                        <img
                          src="/assets/media/mofa_popup_crop.webp"
                          alt="Fatima Global UAE MOFA Verification - Enlarged Document Verification form modal showing Attestation Number, Attested Date, and CAPTCHA"
                          width={600}
                          height={570}
                          loading="lazy"
                          decoding="async"
                          className="max-w-full max-h-[72vh] w-auto h-auto mx-auto rounded-lg"
                        />
                      ),
                    })
                  }
                  className="group w-full rounded-xl border border-slate-200 bg-white overflow-hidden text-left cursor-pointer hover:border-[#0F766E] transition-colors"
                >
                  <div className="p-2 bg-slate-100 flex items-center justify-center">
                    <img
                      src="/assets/media/mofa_popup_crop.webp"
                      alt="Fatima Global UAE MOFA Verification - Inline Document Verification popup showing Attestation Number, Attested Date, and Select Image CAPTCHA fields"
                      width={600}
                      height={570}
                      loading="lazy"
                      decoding="async"
                      className="w-full max-h-[260px] object-contain rounded"
                    />
                  </div>
                  <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] font-semibold text-slate-600 group-hover:text-[#0F766E]">
                    <span>Document Verification Popup on verify.mofa.gov.ae</span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#0F766E] shrink-0">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Zoom</span>
                    </span>
                  </div>
                </button>
              )}

              {/* STEP 4 */}
              {renderStepCardWrapper(
                4,
                "step-4-attestation-number",
                "Enter Attestation Number",
                <ul className="space-y-1.5 list-disc pl-4">
                  <li>
                    Find the attestation reference number printed under{" "}
                    <strong className="text-[#0B2545]">
                      Attestation Details
                    </strong>{" "}
                    on your UAE MOFA certificate.
                  </li>
                  <li>
                    It begins with{" "}
                    <strong className="font-mono text-[#0B2545]">AEDA</strong>.
                  </li>
                  <li>
                    Enter the complete reference number in the{" "}
                    <strong className="text-[#0B2545]">
                      Attestation Number
                    </strong>{" "}
                    field (last 5 digits shown blurred below for privacy).
                  </li>
                </ul>,
                renderCertificationSnippet("reference")
              )}

              {/* STEP 5 */}
              {renderStepCardWrapper(
                5,
                "step-5-attested-date",
                "Enter Attested Date",
                <ul className="space-y-1.5 list-disc pl-4">
                  <li>
                    Find the{" "}
                    <strong className="text-[#0B2545]">Issue Date</strong> on
                    your UAE MOFA certificate under{" "}
                    <strong className="text-[#0B2545]">
                      &ldquo;Attestation Details&rdquo;
                    </strong>
                    .
                  </li>
                  <li>
                    Enter that exact date into the portal&apos;s{" "}
                    <strong className="text-[#0B2545]">
                      &ldquo;Attested Date&rdquo;
                    </strong>{" "}
                    field.
                  </li>
                  <li>
                    <strong className="text-[#0F766E]">Important Note:</strong>{" "}
                    The certificate labels this date as{" "}
                    <strong>&ldquo;Issue Date&rdquo;</strong>, while the portal
                    field is labelled{" "}
                    <strong>&ldquo;Attested Date&rdquo;</strong>.
                  </li>
                </ul>,
                renderCertificationSnippet("date")
              )}

              {/* STEP 6 */}
              {renderStepCardWrapper(
                6,
                "step-6-captcha",
                "Select the CAPTCHA Image",
                <ul className="space-y-1.5 list-disc pl-4">
                  <li>
                    Read the English image name displayed next to{" "}
                    <strong className="text-[#0B2545]">
                      &ldquo;Select Image&rdquo;
                    </strong>{" "}
                    (for example,{" "}
                    <strong className="text-amber-800">[camel]</strong> or{" "}
                    <strong className="text-amber-800">[Palm tree]</strong>).
                  </li>
                  <li>
                    Select the matching icon from the options shown below (for
                    example, if the displayed word is{" "}
                    <strong>&ldquo;camel&rdquo;</strong>, select the camel
                    image).
                  </li>
                  <li>
                    CAPTCHA images and their order change randomly in every
                    session—always match the live word on your screen.
                  </li>
                  <li>
                    Click <strong className="text-[#0B2545]">Submit</strong>{" "}
                    after selecting the matching image.
                  </li>
                </ul>,
                <div className="space-y-2.5">
                  {/* Interactive-style Illustrative Example Matching Step 6 */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3 shadow-2xs">
                    <div className="text-xs font-bold text-[#0B2545]">
                      Select Image{" "}
                      <span className="text-amber-700 font-extrabold">
                        [camel]
                      </span>{" "}
                      <span className="text-red-600">*</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="w-9 h-9 rounded-lg border border-slate-300 bg-slate-50 flex items-center justify-center text-slate-700">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div className="relative w-9 h-9 rounded-lg border-2 border-[#15803D] bg-[#15803D] text-white flex items-center justify-center shadow-xs ring-2 ring-emerald-500/20">
                        <CamelSvgIcon className="w-5 h-5" />
                      </div>
                      <div className="w-9 h-9 rounded-lg border border-slate-300 bg-slate-50 flex items-center justify-center text-slate-700">
                        <Lock className="w-4 h-4" />
                      </div>
                      <div className="w-9 h-9 rounded-lg border border-slate-300 bg-slate-50 flex items-center justify-center text-slate-700">
                        <Moon className="w-4 h-4" />
                      </div>
                      <div className="w-9 h-9 rounded-lg border border-slate-300 bg-slate-50 flex items-center justify-center text-slate-700">
                        <FingerprintSvgIcon className="w-4 h-4" />
                      </div>
                      <div
                        className="w-8 h-8 rounded-full bg-slate-700 text-white flex items-center justify-center ml-1"
                        title="Refresh CAPTCHA"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </div>
                    </div>
                    <div className="inline-flex items-center justify-center px-6 py-1.5 rounded-lg bg-[#B49746] text-white text-xs font-bold">
                      Submit
                    </div>
                  </div>

                  {/* Real Portal CAPTCHA Crop (Click to Zoom) */}
                  <button
                    type="button"
                    onClick={() =>
                      setZoomModal({
                        title:
                          "Live Portal Example — Select Image [Palm tree] CAPTCHA",
                        content: (
                          <img
                            src="/assets/media/mofa_captcha_crop.webp"
                            alt="Fatima Global UAE MOFA Verification - Actual UAE MOFA Select Image Palm tree security CAPTCHA challenge screen"
                            width={560}
                            height={260}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto rounded-lg"
                          />
                        ),
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 hover:border-[#0F766E] px-3 py-1.5 flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-600 hover:text-[#0F766E] cursor-pointer transition-colors"
                  >
                    <span className="text-left leading-snug">
                      View Real Portal CAPTCHA Screenshot ([Palm tree] example)
                    </span>
                    <ZoomIn className="w-3.5 h-3.5 shrink-0 text-[#0F766E]" />
                  </button>
                </div>
              )}

              {/* STEP 7 */}
              {renderStepCardWrapper(
                7,
                "step-7-result",
                "View Verification Result",
                <>
                  <p>
                    After successful submission, the official UAE MOFA Verify
                    portal displays your document&apos;s verification status.
                  </p>
                  <p className="text-xs text-slate-600">
                    A verified certificate displays{" "}
                    <strong className="text-emerald-700">
                      &ldquo;Valid document&rdquo;
                    </strong>{" "}
                    with confirmation that it is digitally signed by the Ministry
                    of Foreign Affairs. Click{" "}
                    <strong className="text-[#0B2545]">
                      &ldquo;Document Info&rdquo;
                    </strong>{" "}
                    to expand the full details.
                  </p>
                </>,
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="rounded-xl bg-white border border-slate-200 shadow-xs p-4 text-center space-y-2.5 max-w-[300px] mx-auto">
                    <div className="w-10 h-10 mx-auto rounded-full bg-emerald-600 text-white flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-extrabold text-[#0B2545]">
                      Valid document
                    </p>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      This document is valid and digitally signed by Ministry of
                      Foreign Affairs
                    </p>
                    <div className="flex items-center justify-center gap-2 pt-1">
                      <span className="px-3 py-1.5 rounded-lg border-2 border-red-600 bg-amber-50 text-[#0B2545] text-[11px] font-extrabold">
                        Document Info
                      </span>
                      <span className="px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-[11px] font-bold">
                        Done
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 8 */}
              {renderStepCardWrapper(
                8,
                "step-8-details-download",
                "View Document Details and Download PDF",
                <>
                  <p>
                    Click{" "}
                    <strong className="text-[#0B2545]">
                      &ldquo;Document Info&rdquo;
                    </strong>{" "}
                    to inspect the available verification details:
                  </p>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs font-semibold text-[#0B2545]">
                    {[
                      "Request Number",
                      "Requestor Name",
                      "Reference Number",
                      "Created On",
                      "Attested On",
                      "Document Type",
                      "Status",
                    ].map((field) => (
                      <div key={field} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                        <span>{field}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 pt-1">
                    Click <strong className="text-[#0B2545]">Download</strong>{" "}
                    to save the complete verified PDF. The{" "}
                    <span className="font-mono font-bold text-[#0B2545]">
                      AEDA
                    </span>{" "}
                    reference number may also appear at the bottom of the
                    document pages, as shown in the Sample PDF preview.
                  </p>
                </>,
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="rounded-xl bg-white border border-slate-200 shadow-xs p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="text-xs font-extrabold text-[#0B2545]">
                        Document Verification
                      </span>
                      <span className="text-[10.5px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                        Valid document
                      </span>
                    </div>

                    <div className="space-y-1 text-[11px]">
                      <div className="flex justify-between gap-2">
                        <span className="font-bold text-slate-600">
                          Request Number
                        </span>
                        <span className="font-mono font-bold text-[#0B2545] text-right">
                          AEDA04252965657428
                          <RedactedDigits digits="94543" />
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="font-bold text-slate-600">
                          Reference Number
                        </span>
                        <span className="font-mono font-semibold text-[#0B2545] text-right">
                          ATS-202608321624
                          <RedactedDigits digits="06832" />
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="font-bold text-slate-600">
                          Attested On
                        </span>
                        <span className="font-semibold text-[#0B2545]">
                          24-Sep-2026
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="font-bold text-slate-600">Status</span>
                        <span className="font-bold text-emerald-700">
                          Valid
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="font-bold text-slate-600">
                          Requestor Name
                        </span>
                        <span className="blur-[4px] select-none font-semibold text-slate-700">
                          Hasan SWTPL
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="font-bold text-slate-600">
                          Created On
                        </span>
                        <span className="font-semibold text-[#0B2545]">
                          25-Sep-2026
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="font-bold text-slate-600">
                          Document Type
                        </span>
                        <span className="font-semibold text-[#0B2545]">
                          Attestation for Certificate
                        </span>
                      </div>
                    </div>

                    <div className="pt-1 flex justify-center">
                      <span className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-lg bg-[#FDF9EE] border-2 border-red-600 text-[#0B2545] text-xs font-extrabold">
                        <Download className="w-3.5 h-3.5 text-[#0F766E]" />
                        <span>Download</span>
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT 4 COLUMNS: STICKY SIDEBAR (GUIDE TOC, IMPORTANT INFO, SAMPLE VERIFIED PDF, QUICK LINKS, CTA) */}
            <aside className="lg:col-span-4 min-w-0 space-y-5 lg:sticky lg:top-24">
              {/* 1. Guide Quick Navigation */}
              <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3 relative overflow-hidden">
                {/* Subtle UAE Flag Corner Ribbon */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 w-10 h-10 overflow-hidden pointer-events-none"
                >
                  <div className="flex flex-col w-14 h-6 rotate-45 translate-x-2 -translate-y-1 shadow-xs">
                    <span className="flex-1 bg-emerald-600" />
                    <span className="flex-1 bg-white" />
                    <span className="flex-1 bg-slate-900" />
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pr-6">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 border border-[#D49B27]/50 flex items-center justify-center text-[#0B2545] shrink-0">
                    <FileCheck2 className="w-5 h-5 text-[#0F766E]" />
                  </div>
                  <div>
                    <span className="text-sm font-extrabold text-[#0B2545] font-display block leading-tight">
                      UAE MOFA Attestation
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      Verification Guide
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 pt-1 text-xs font-semibold">
                  {[
                    { id: "step-1-portal", label: "Step-by-Step Process" },
                    { id: "important-info", label: "Important Information" },
                    { id: "step-7-result", label: "Check Status & Details" },
                    { id: "sample-verified-pdf", label: "Download Verified PDF" },
                  ].map((navItem) => (
                    <button
                      key={navItem.id}
                      type="button"
                      onClick={() => scrollToSection(navItem.id)}
                      className="w-full text-left px-3 py-2 rounded-lg bg-slate-50 hover:bg-teal-50 text-[#0B2545] hover:text-[#0F766E] border border-slate-200/80 transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>{navItem.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Important Information Card */}
              <section
                id="important-info"
                aria-labelledby="important-info-heading"
                className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3.5 scroll-mt-24"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-amber-50 border border-[#D49B27]/60 flex items-center justify-center text-[#D49B27] shrink-0">
                    <Info className="w-4 h-4" />
                  </div>
                  <h2
                    id="important-info-heading"
                    className="text-base font-extrabold text-[#0B2545] font-display"
                  >
                    Important Information
                  </h2>
                </div>

                <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                  {[
                    "Keep the UAE MOFA certificate available before starting.",
                    "Enter the complete AEDA reference number correctly.",
                    "Use the date printed on the certificate (Issue Date).",
                    "Select the CAPTCHA image matching the displayed English word.",
                    "Download and retain the verified PDF after successful verification.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-xl bg-[#FDF9EE] border border-[#D49B27]/50 p-3 flex items-start gap-2.5 text-xs text-[#0B2545]">
                  <Info className="w-4 h-4 text-[#D49B27] shrink-0 mt-0.5" />
                  <p className="font-semibold leading-relaxed">
                    The verification is performed on the official UAE MOFA
                    portal, not on Fatima Global Attestation&apos;s website.
                  </p>
                </div>
              </section>

              {/* 3. Sample: Downloaded Verified PDF (Interactive 3-Page Preview + Arrow on Bottom AEDA Ref) */}
              <section
                id="sample-verified-pdf"
                aria-labelledby="sample-pdf-heading"
                className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3 scroll-mt-24"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-[#D49B27] shrink-0" />
                    <h2
                      id="sample-pdf-heading"
                      className="text-sm sm:text-base font-extrabold text-[#0B2545] font-display truncate"
                    >
                      Sample: Downloaded Verified PDF
                    </h2>
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-red-600 text-white shrink-0">
                    PDF
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  After verification, you can download a complete PDF, which may
                  include: the original document, previous attestation pages (if
                  any), and the UAE MOFA attestation certificate.
                </p>

                {/* Page Switcher Tabs (Page 1 | Page 2 | Page 3) */}
                <div
                  role="tablist"
                  aria-label="Sample PDF Pages"
                  className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200"
                >
                  {([1, 2, 3] as const).map((page) => (
                    <button
                      key={page}
                      type="button"
                      role="tab"
                      aria-selected={activePdfPage === page}
                      onClick={() => setActivePdfPage(page)}
                      className={`py-1.5 px-2 text-[11px] font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                        activePdfPage === page
                          ? "bg-white text-[#0B2545] shadow-2xs border border-slate-200"
                          : "text-slate-600 hover:text-[#0B2545]"
                      }`}
                    >
                      Page {page}
                    </button>
                  ))}
                </div>

                {/* Selected PDF Page Preview */}
                {renderSamplePdfPage(activePdfPage)}

                <button
                  type="button"
                  onClick={() =>
                    setZoomModal({
                      title: `Sample Downloaded Verified PDF — Page ${activePdfPage} of 3`,
                      content: (
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div>{renderSamplePdfPage(1, true)}</div>
                            <div>{renderSamplePdfPage(2, true)}</div>
                            <div>{renderSamplePdfPage(3, true)}</div>
                          </div>
                        </div>
                      ),
                    })
                  }
                  className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-[#0F766E] text-xs font-bold text-[#0B2545] hover:text-[#0F766E] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>View All 3 Sample PDF Pages Larger</span>
                </button>

                <div className="rounded-xl bg-[#FDF9EE] border border-[#D49B27]/45 p-2.5 flex items-start gap-2 text-[11.5px] text-[#0B2545]">
                  <Info className="w-3.5 h-3.5 text-[#D49B27] shrink-0 mt-0.5" />
                  <span>
                    The <strong>AEDA reference number</strong> is also printed
                    at the bottom of the document pages.
                  </span>
                </div>
              </section>

              {/* 4. Quick Links Card */}
              <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-xs space-y-2.5">
                <h2 className="text-sm sm:text-base font-extrabold text-[#0B2545] font-display">
                  Quick Links
                </h2>
                <ul className="space-y-2 text-xs font-bold">
                  {[
                    {
                      label: "Track & Verify Hub",
                      path: "/track-and-verify",
                    },
                    {
                      label: "Track My Document Order (FGA)",
                      path: "/track-document",
                    },
                    {
                      label: "Apostille Certificate Verification",
                      path: "/verify/apostille-certificate",
                    },
                    {
                      label: "UAE MOFA Attestation Service",
                      path: "/services/mofa-attestation",
                    },
                    {
                      label: "UAE Document Attestation",
                      path: "/countries/uae-mofa-attestation",
                    },
                  ].map((qLink) => (
                    <li key={qLink.path}>
                      <a
                        href={qLink.path}
                        onClick={(e) => handleLinkClick(e, qLink.path)}
                        className="inline-flex items-center gap-1.5 text-[#0F766E] hover:text-[#0B2545] transition-colors"
                      >
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        <span>{qLink.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 5. Bottom CTA Card */}
              <div className="rounded-2xl bg-[#0B2545] text-white p-5 shadow-sm border border-slate-800 space-y-3.5">
                <div className="space-y-1">
                  <h2 className="text-base sm:text-lg font-extrabold font-display text-white leading-snug">
                    Ready to Verify Your UAE MOFA Attestation?
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Open the official UAE MOFA Verify portal now.
                  </p>
                </div>

                <a
                  href={UAE_MOFA_VERIFY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F3C969] hover:bg-amber-300 text-[#0B2545] text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
                >
                  <span>Verify on verify.mofa.gov.ae</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={getWhatsAppUrl(
                    "Hello Fatima Global Attestation, I need help checking my UAE MOFA attestation or starting MOFA attestation from India."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                  <span>Need Help? Ask on WhatsApp</span>
                </a>
              </div>
            </aside>
          </div>

          {/* FAQs Section */}
          <div className="pt-2">
            <FAQAccordion
              title="UAE MOFA Attestation Verification FAQs"
              subtitle="Answers to common questions about checking UAE MOFA attestation status, finding your AEDA reference number, matching the Issue Date, and downloading your verified PDF."
              items={MOFA_VERIFICATION_FAQS}
            />
          </div>
        </main>

        {/* Zoom Lightbox Portal Modal */}
        {zoomModal &&
          typeof document !== "undefined" &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={zoomModal.title}
              onClick={closeZoomModal}
              className="fixed inset-0 z-[120] bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200 shadow-2xl"
              >
                <div className="px-4 sm:px-5 py-3 bg-[#0B2545] text-white flex items-center justify-between gap-3 shrink-0">
                  <span className="text-xs sm:text-sm font-bold truncate">
                    {zoomModal.title}
                  </span>
                  <button
                    type="button"
                    onClick={closeZoomModal}
                    aria-label="Close modal"
                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 min-h-0 overflow-auto p-4 sm:p-6 bg-slate-100">
                  {zoomModal.content}
                </div>
              </div>
            </div>,
            document.body
          )}
      </div>
    );
  });

MofaVerificationPage.displayName = "MofaVerificationPage";
export default MofaVerificationPage;
