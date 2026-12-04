import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  FileCheck2,
  CheckCircle2,
  AlertTriangle,
  Info,
  ZoomIn,
  X,
  ArrowRight,
  Search,
  Stamp,
  Globe,
  HelpCircle,
} from "lucide-react";
import { applyRouteSEO } from "../utils/seo";
import { useImagePopupHistory } from "../utils/modalHistory";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { FAQAccordion, type FAQItem } from "./FAQAccordion";

interface ApostilleVerificationGuidePageProps {
  onNavigate: (path: string) => void;
}

export const APOSTILLE_VERIFICATION_FAQS: FAQItem[] = [
  {
    question:
      "What is the difference between e-Sanad e-Register and Check Status?",
    answer:
      "Both are official Government of India portals on esanad.nic.in. e-Register (esanad.nic.in/eregister) verifies an Apostille / Attestation Number and displays complete certificate details including Apostille Issuing Authority (MEA), Applicant Name, Certificate Type, Service, Status (Verified), Apostille Date, and Pre-Verified Authority. Check Status (esanad.nic.in/checkStatus) checks status using an e-Sanad Application ID or the 'no.' Document ID printed on the sticker.",
  },
  {
    question: "How do I verify an Indian MEA Apostille certificate online?",
    answer:
      "Follow our guide steps first, then scroll to the bottom buttons: use e-Register (esanad.nic.in/eregister) with your Apostille / Attestation Number + Captcha to view full issued Apostille details, or use Check Status (esanad.nic.in/checkStatus) with your 'no.' Document ID or Application ID.",
  },
  {
    question:
      "Which number should I enter on Check Status vs e-Register?",
    answer:
      "On Check Status (esanad.nic.in/checkStatus), enter your e-Sanad Application ID or the Document ID printed next to 'no.' inside the sticker block (do not enter the 7- or 8-digit serial number at the bottom edge of the sticker). On e-Register (esanad.nic.in/eregister), enter the Apostille / Attestation Number and Captcha.",
  },
  {
    question:
      "Can every older or physical paper Apostille sticker be verified identically online?",
    answer:
      "Not always. Modern centralized MEA Apostilles and e-Sanad e-Apostilles appear on esanad.nic.in/eregister and esanad.nic.in/checkStatus. However, older historical physical Apostilles or certain state-routed filings may not display identical online lookup results—if no online record appears, verify you are using the right lookup portal or consult MEA.",
  },
  {
    question:
      "What is the difference between my FGA Tracking ID and an MEA Apostille Document ID?",
    answer:
      "Your FGA Tracking ID (e.g., FGA-2026-1234) is an internal order reference used on Track My Document (/track-document) to follow courier receipt, pre-authentication, MEA submission, and dispatch. The MEA Apostille Number and 'no.' Document ID are issued by the Government of India for official verification on e-Sanad.",
  },
  {
    question:
      "Does Fatima Global Attestation verify or store government Apostille certificates directly?",
    answer:
      "No. Fatima Global Attestation is an independent private documentation consultancy. Official Apostille certificate verification is performed solely on the Government of India e-Sanad portals (esanad.nic.in/eregister and esanad.nic.in/checkStatus), not on our website.",
  },
];

export const ApostilleVerificationGuidePage: React.FC<ApostilleVerificationGuidePageProps> =
  React.memo(({ onNavigate }) => {
    const [zoomModal, setZoomModal] = useState<{
      title: string;
      image: string;
      alt: string;
      caption: string;
    } | null>(null);

    const closeZoomModal = useCallback(() => {
      setZoomModal(null);
    }, []);

    useImagePopupHistory(
      Boolean(zoomModal),
      closeZoomModal,
      "apostille-verify-zoom"
    );

    useEffect(() => {
      applyRouteSEO("/verify/apostille-certificate");
    }, []);

    const handleLinkClick = (
      e: React.MouseEvent<HTMLAnchorElement>,
      path: string
    ) => {
      e.preventDefault();
      onNavigate(path);
    };

    return (
      <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-slate-50 text-slate-800 pb-16">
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
                Apostille Certificate Verification
              </span>
            </nav>
          </div>
        </div>

        {/* Hero / Header Section */}
        <header className="bg-[#0B2545] text-white border-b border-slate-800 py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-teal-500/15 border border-teal-400/35 text-teal-200 text-xs font-bold uppercase tracking-wider">
              <FileCheck2 className="w-4 h-4 text-amber-300 shrink-0" />
              <span>Indian MEA &amp; e-Sanad Verification Guide</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-white max-w-3xl">
              Apostille Certificate Verification Online – India
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
              Understand how Indian MEA Apostille verification works, learn how
              to read your Apostille sticker details, and verify e-Sanad
              Apostille certificates online through the official Government of
              India portal.
            </p>

            {/* Informational Reference Pills (Non-clickable at top so users follow the steps first) */}
            <div className="pt-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-slate-100 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
                <span>
                  Official Portals:{" "}
                  <span className="font-mono text-teal-200">
                    esanad.nic.in/eregister
                  </span>{" "}
                  &amp;{" "}
                  <span className="font-mono text-teal-200">
                    esanad.nic.in/checkStatus
                  </span>
                </span>
              </div>

              <a
                href="/track-document"
                onClick={(e) => handleLinkClick(e, "/track-document")}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-colors"
              >
                <Search className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                <span>Tracking an FGA Order? Track My Document</span>
              </a>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-6 sm:pt-10 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* LEFT 8 COLUMNS: CORE GUIDE */}
            <div className="lg:col-span-8 space-y-6">
              {/* Section 1: What is an Apostille & Physical vs e-Sanad */}
              <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-4">
                <div className="flex items-center gap-2.5">
                  <Stamp className="w-5 h-5 text-[#0F766E] shrink-0" />
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0B2545] font-display">
                    What Is an Indian MEA Apostille &amp; How Verification Works
                  </h2>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  Under the 1961 Hague Convention, the{" "}
                  <strong>Ministry of External Affairs (MEA)</strong>,
                  Government of India issues an{" "}
                  <strong>Apostille sticker</strong> (or digital e-Apostille
                  via e-Sanad) to authenticate Indian educational, personal, and
                  commercial documents for use across 120+ Hague member nations
                  including the UK, USA, Italy, France, Spain, Netherlands,
                  Australia, Saudi Arabia, and Oman.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="rounded-xl bg-teal-50/70 border border-teal-200 p-4 space-y-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E] block">
                      Option A • Complete Record Verification
                    </span>
                    <h3 className="text-sm font-bold text-[#0B2545]">
                      e-Sanad e-Register (Apostille Number)
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Verify using your{" "}
                      <strong>Apostille / Attestation Number</strong> on{" "}
                      <span className="font-mono font-semibold text-[#0B2545]">
                        esanad.nic.in/eregister
                      </span>
                      . Shows complete official details: Issuing Authority,
                      Applicant Name, Passport Number, Status (Verified),
                      Apostille Date, and Pre-Verified Authority.
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B2545] block">
                      Option B • Application / Document ID Lookup
                    </span>
                    <h3 className="text-sm font-bold text-[#0B2545]">
                      e-Sanad Check Status (&ldquo;no.&rdquo; Document ID)
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Check live status on{" "}
                      <span className="font-mono font-semibold text-[#0B2545]">
                        esanad.nic.in/checkStatus
                      </span>{" "}
                      using your <strong>Application ID</strong> or the{" "}
                      <strong>&ldquo;no.&rdquo; Document ID</strong> printed on
                      the Apostille sticker (not the bottom serial number).
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 2: How to Check & Identify Sticker Details */}
              <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-5">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                    Step-by-Step Guide • e-Sanad Portal
                  </span>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-[#0B2545] font-display">
                    How to Check Your Apostille Certificate on e-Sanad
                  </h2>
                </div>

                {/* Step 1 */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#0F766E] text-white text-sm font-extrabold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-[#0B2545]">
                        Find the Document ID Next to &ldquo;no.&rdquo; on Your
                        Sticker
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        Inspect the back of your certificate where the MEA
                        Apostille sticker is affixed. Locate the{" "}
                        <strong className="text-[#0F766E]">Document ID</strong>{" "}
                        printed next to <strong>&ldquo;no.&rdquo;</strong>. Do{" "}
                        <strong className="text-red-600">NOT</strong> enter the
                        7- or 8-digit serial number printed along the very
                        bottom edge of the sticker.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setZoomModal({
                        title:
                          "Step 1 — Identifying the 'no.' Document ID on an MEA Apostille Sticker",
                        image: "/assets/aistudio/esanad_step1_doc_id.png",
                        alt: "Fatima Global Apostille Verification Guide - Enlarged Step 1 annotated MEA Apostille sticker highlighting the Document ID next to no.",
                        caption:
                          "Use the alphanumeric Document ID next to 'no.' when checking status on esanad.nic.in.",
                      })
                    }
                    className="w-full rounded-xl overflow-hidden border border-slate-200 hover:border-[#0F766E] bg-white transition-colors group cursor-pointer text-left"
                  >
                    <img
                      src="/assets/aistudio/esanad_step1_doc_id.png"
                      alt="Fatima Global Apostille Verification Guide - Step 1 finding the alphanumeric Document ID next to no. on an Indian MEA Apostille sticker"
                      width={960}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block"
                    />
                    <div className="px-3.5 py-2 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-600 group-hover:text-[#0F766E]">
                      <span>
                        Annotated Apostille Sticker — Document ID vs Serial
                        Number
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#0F766E]">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Zoom</span>
                      </span>
                    </div>
                  </button>
                </div>

                {/* Step 2 */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#0F766E] text-white text-sm font-extrabold flex items-center justify-center shrink-0">
                      2
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-[#0B2545]">
                        Check Application / Document Status on e-Sanad
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        Using the official Check Status page (
                        <span className="font-mono font-bold text-[#0F766E]">
                          https://esanad.nic.in/checkStatus
                        </span>
                        ), enter either your <strong>Application ID</strong> (if
                        applied via e-Sanad) OR your{" "}
                        <strong>Document ID</strong> (next to &ldquo;no.&rdquo;),
                        type the Captcha code displayed, and click{" "}
                        <strong>Submit</strong>. (Portal buttons are placed at
                        the bottom of this guide so you don&apos;t miss a step.)
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setZoomModal({
                        title:
                          "Step 2 — Entering Document ID or Application ID on esanad.nic.in",
                        image: "/assets/aistudio/esanad_step2_portal.png",
                        alt: "Fatima Global Apostille Verification Guide - Enlarged Step 2 official e-Sanad Application Status lookup form with Captcha field",
                        caption:
                          "Enter Application ID or Document ID + Captcha on esanad.nic.in/checkStatus.",
                      })
                    }
                    className="w-full rounded-xl overflow-hidden border border-slate-200 hover:border-[#0F766E] bg-white transition-colors group cursor-pointer text-left"
                  >
                    <img
                      src="/assets/aistudio/esanad_step2_portal.png"
                      alt="Fatima Global Apostille Verification Guide - Step 2 entering Application ID or Document ID and Captcha on the e-Sanad portal"
                      width={880}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block"
                    />
                    <div className="px-3.5 py-2 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-600 group-hover:text-[#0F766E]">
                      <span>Official e-Sanad Check Status Screen</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#0F766E]">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Zoom</span>
                      </span>
                    </div>
                  </button>
                </div>

                {/* Step 3 */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#0F766E] text-white text-sm font-extrabold flex items-center justify-center shrink-0">
                      3
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-[#0B2545]">
                        Review the Official Portal Status &amp; Record Details
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        The Government of India portal displays your{" "}
                        <strong>Application ID</strong>,{" "}
                        <strong>Document ID</strong>, and current verification
                        status so you or a foreign employer/university can
                        confirm authenticity.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setZoomModal({
                        title:
                          "Step 3 — Viewing Live Apostille Verification Result on e-Sanad",
                        image: "/assets/aistudio/esanad_step3_result.png",
                        alt: "Fatima Global Apostille Verification Guide - Enlarged Step 3 e-Sanad portal result confirming verified Application ID and Document ID",
                        caption:
                          "Verified record table displayed by esanad.nic.in.",
                      })
                    }
                    className="w-full rounded-xl overflow-hidden border border-slate-200 hover:border-[#0F766E] bg-white transition-colors group cursor-pointer text-left"
                  >
                    <img
                      src="/assets/aistudio/esanad_step3_result.png"
                      alt="Fatima Global Apostille Verification Guide - Step 3 reviewing official Application ID, Document ID, and verification status on e-Sanad"
                      width={720}
                      height={215}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block"
                    />
                    <div className="px-3.5 py-2 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-600 group-hover:text-[#0F766E]">
                      <span>e-Sanad Result Verification Display</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#0F766E]">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Zoom</span>
                      </span>
                    </div>
                  </button>
                </div>

                {/* Step 4: Verify Full Apostille Certificate on e-Register */}
                <div className="rounded-2xl border border-teal-200 bg-teal-50/40 p-4 sm:p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#0B2545] text-white text-sm font-extrabold flex items-center justify-center shrink-0">
                      4
                    </span>
                    <div className="space-y-2 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-extrabold text-[#0B2545]">
                          Verify Complete MEA Record on e-Sanad e-Register
                        </h3>
                        <span className="px-2 py-0.5 rounded bg-amber-100 border border-amber-300 text-[10.5px] font-extrabold text-amber-900 uppercase tracking-wide">
                          Shows Full Details
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        To view full official Apostille certificate details, use
                        the official Government of India{" "}
                        <strong>e-Register</strong> portal (
                        <span className="font-mono font-bold text-[#0F766E]">
                          https://esanad.nic.in/eregister
                        </span>
                        ). Enter your{" "}
                        <strong>Apostille / Attestation Number</strong>, solve
                        the Captcha, and click <strong>Submit</strong>.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 pt-0.5">
                        {[
                          "Apostille Issuing Authority (MEA)",
                          "Apostille Number & Service",
                          "Certificate Type & Applicant Name",
                          "Passport Number & Nationality",
                          "Verification Status (Verified)",
                          "Apostille Date & Pre-Verified Authority",
                        ].map((item) => (
                          <div key={item} className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setZoomModal({
                        title:
                          "Step 4 — Official e-Sanad e-Register Full Verification Screen",
                        image: "/assets/aistudio/esanad_eregister_crop.jpg",
                        alt: "Fatima Global Apostille Verification Guide - Enlarged Step 4 official e-Sanad e-Register record showing verified MEA Apostille details",
                        caption:
                          "e-Register displays complete MEA Apostille details and official Hague Convention verification notes.",
                      })
                    }
                    className="w-full rounded-xl overflow-hidden border border-slate-200 hover:border-[#0F766E] bg-white transition-colors group cursor-pointer text-left"
                  >
                    <img
                      src="/assets/aistudio/esanad_eregister_crop.jpg"
                      alt="Fatima Global Apostille Verification Guide - Step 4 e-Sanad e-Register screen displaying Apostille Number, Verified Status, and Pre-Verified Authority"
                      width={1080}
                      height={1100}
                      loading="lazy"
                      decoding="async"
                      className="w-full max-h-[420px] object-contain mx-auto block bg-slate-50"
                    />
                    <div className="px-3.5 py-2 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-600 group-hover:text-[#0F766E]">
                      <span>
                        e-Sanad e-Register Full Apostille Verification Output
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#0F766E]">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Zoom</span>
                      </span>
                    </div>
                  </button>
                </div>

                {/* Bottom Official Portal Action Buttons ONLY (Clickable after reading the guide) */}
                <div className="rounded-2xl bg-[#0B2545] text-white p-4 sm:p-5 space-y-3 border border-slate-800">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 block">
                      Official Government Verification Portals
                    </span>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      Choose the official e-Sanad portal matching the number on
                      your document:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href="https://esanad.nic.in/eregister"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#0F766E] hover:bg-teal-600 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors text-center"
                    >
                      <span>Open e-Register (Full Apostille)</span>
                      <ExternalLink className="w-4 h-4 text-amber-300 shrink-0" />
                    </a>

                    <a
                      href="https://esanad.nic.in/checkStatus"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors text-center"
                    >
                      <span>Open Check Status (Document ID)</span>
                      <ExternalLink className="w-4 h-4 text-amber-300 shrink-0" />
                    </a>
                  </div>
                </div>
              </section>
            </div>

            {/* RIGHT 4 COLUMNS: SPECIMEN, DISTINCTION NOTICE & INTERNAL LINKS */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              {/* Genuine MEA Sticker Specimen Card */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded inline-block">
                  Official Specimen (Personal Details Masked)
                </span>
                <h2 className="text-base font-extrabold text-[#0B2545] font-display">
                  What an Indian MEA Apostille Sticker Looks Like
                </h2>

                <button
                  type="button"
                  onClick={() =>
                    setZoomModal({
                      title:
                        "Official Indian MEA Hague Apostille Specimen (Masked)",
                      image: "/assets/aistudio/apostille_specimen_clean.jpg",
                      alt: "Fatima Global Apostille Verification Guide - Enlarged official MEA Hague Convention Apostille sticker specimen with privacy masking",
                      caption:
                        "Standard square Hague Convention Apostille sticker affixed by MEA New Delhi.",
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 hover:border-[#0F766E] overflow-hidden bg-slate-50 cursor-pointer group text-left"
                >
                  <img
                    src="/assets/aistudio/apostille_specimen_clean.jpg"
                    alt="Fatima Global Apostille Verification Guide - Authentic MEA Hague Apostille sticker specimen affixed on an Indian certificate"
                    width={825}
                    height={1100}
                    loading="lazy"
                    decoding="async"
                    className="w-full max-h-60 object-contain p-2 bg-white"
                  />
                  <div className="px-3 py-1.5 bg-[#0B2545] text-white text-[11px] font-bold flex items-center justify-between">
                    <span className="text-amber-300">MEA Hague Sticker</span>
                    <span className="inline-flex items-center gap-1 text-teal-300">
                      <ZoomIn className="w-3 h-3" />
                      <span>Tap to Zoom</span>
                    </span>
                  </div>
                </button>
              </div>

              {/* Critical Distinction Card */}
              <div className="rounded-2xl bg-[#FDF9EE] border border-[#D49B27]/50 p-4 sm:p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#0B2545]">
                  <AlertTriangle className="w-4 h-4 text-[#B4821E] shrink-0" />
                  <span>Important Verification Notice</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Official verification</strong> is performed exclusively
                  on the Government of India portal (
                  <strong>esanad.nic.in</strong>), not on Fatima Global
                  Attestation&apos;s website.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Looking to check your pending order with our Delhi desk? Use
                  your <strong>FGA Tracking ID</strong> on{" "}
                  <a
                    href="/track-document"
                    onClick={(e) => handleLinkClick(e, "/track-document")}
                    className="font-bold text-[#0F766E] underline"
                  >
                    Track My Document
                  </a>
                  .
                </p>
              </div>

              {/* Relevant Internal Service & Verification Links */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#0F766E] shrink-0" />
                  <h2 className="text-sm sm:text-base font-extrabold text-[#0B2545] font-display">
                    Related Services &amp; Guides
                  </h2>
                </div>
                <ul className="space-y-2 text-xs font-bold">
                  {[
                    {
                      label: "MEA Apostille Services in India",
                      path: "/services/apostille",
                    },
                    {
                      label: "Degree Certificate Apostille",
                      path: "/services/degree-certificate-apostille",
                    },
                    {
                      label: "Personal Document Apostille",
                      path: "/personal-document-attestation",
                    },
                    {
                      label: "e-Sanad Portal Guide (Application & Status)",
                      path: "/guides/e-sanad",
                    },
                    {
                      label: "UAE MOFA Verification Guide",
                      path: "/mofa-verification",
                    },
                    {
                      label: "Track My Document Order (FGA ID)",
                      path: "/track-document",
                    },
                  ].map((link) => (
                    <li key={link.path}>
                      <a
                        href={link.path}
                        onClick={(e) => handleLinkClick(e, link.path)}
                        className="inline-flex items-center gap-1.5 text-[#0F766E] hover:text-[#0B2545] transition-colors"
                      >
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        <span>{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* WhatsApp Help CTA */}
              <div className="rounded-2xl bg-[#0B2545] text-white p-5 space-y-3 border border-slate-800">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
                  <HelpCircle className="w-4 h-4 shrink-0" />
                  <span>Need Help Reading Your Sticker?</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Share a photo of your Apostille sticker or need new MEA
                  Apostille processing in India? Send a scan to our Delhi desk
                  for specialist guidance.
                </p>
                <a
                  href={getWhatsAppUrl(
                    `Hello ${BUSINESS_CONFIG.shortName}, I need assistance verifying or applying for an Indian MEA Apostille.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-extrabold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </aside>
          </div>

          <FAQAccordion
            title="Apostille Certificate Verification FAQs"
            subtitle="Common questions about verifying Indian MEA Apostilles, locating the 'no.' Document ID, and using e-Sanad."
            items={APOSTILLE_VERIFICATION_FAQS}
          />
        </main>

        {/* Image Zoom Portal Modal */}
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
                <div className="flex-1 min-h-0 overflow-auto p-4 sm:p-6 bg-slate-100 space-y-3">
                  <img
                    src={zoomModal.image}
                    alt={zoomModal.alt}
                    width={1080}
                    height={1100}
                    loading="lazy"
                    decoding="async"
                    className="max-w-full max-h-[68vh] w-auto h-auto mx-auto rounded-lg bg-white border border-slate-200"
                  />
                  <p className="text-xs text-center text-slate-600 font-medium">
                    {zoomModal.caption}
                  </p>
                </div>
              </div>
            </div>,
            document.body
          )}
      </div>
    );
  });

ApostilleVerificationGuidePage.displayName = "ApostilleVerificationGuidePage";
export default ApostilleVerificationGuidePage;
