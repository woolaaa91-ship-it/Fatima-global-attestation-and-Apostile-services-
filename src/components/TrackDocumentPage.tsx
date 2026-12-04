import React from "react";
import {
  ChevronRight,
  FileCheck2,
  ShieldCheck,
  ArrowRight,
  Info,
  MapPin,
  PackageCheck,
  Stamp,
  Truck,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import { FgaOrderTrackerCard } from "./FgaOrderTrackerCard";
import { FAQAccordion } from "./FAQAccordion";
import { TRACKING_VERIFICATION_FAQS } from "./ApostilleTrackingPage";
import { applyRouteSEO } from "../utils/seo";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface TrackDocumentPageProps {
  onNavigate: (path: string) => void;
}

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Receive",
    description: "We receive your document at our Delhi desk.",
    detail:
      "Your original document is logged under CCTV, inspected for completeness, and assigned a unique FGA Tracking ID.",
    icon: PackageCheck,
    accent: "bg-[#0B2545] text-[#F3C969]",
  },
  {
    step: "02",
    title: "Process",
    description:
      "We update the status as it moves through HRD, MEA, and Embassy.",
    detail:
      "Every milestone—State HRD / SDM, MEA Apostille or Attestation, Translation, Embassy, and MOFA—is updated in real time.",
    icon: Stamp,
    accent: "bg-[#0F766E] text-white",
  },
  {
    step: "03",
    title: "Deliver",
    description:
      "You get live tracking until the document is dispatched back to you.",
    detail:
      "Once stamping is complete, we share scan proof on WhatsApp and dispatch your original file via tracked, insured courier.",
    icon: Truck,
    accent: "bg-amber-600 text-white",
  },
];

export const TrackDocumentPage: React.FC<TrackDocumentPageProps> = React.memo(
  ({ onNavigate }) => {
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
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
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
              <span
                aria-current="page"
                className="text-[#0B2545] font-semibold shrink-0"
              >
                Fatima Global Order Tracking
              </span>
            </nav>
          </div>
        </div>

        {/* Compact Above-the-Fold Hero Banner so Input Box is immediately visible without scrolling */}
        <header className="bg-[#0B2545] text-white border-b border-slate-800 pt-5 pb-12 sm:pt-7 sm:pb-14">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-2">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-amber-300">
              <span>FATIMA GLOBAL ATTESTATION • ORDER TRACKING &amp; VERIFICATION</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-white">
              Fatima Global Document Tracking &amp; Verification
            </h1>

            <p className="text-xs sm:text-sm text-slate-200 max-w-3xl leading-relaxed">
              Check real-time attestation milestones for MEA Apostille, State
              HRD, Delhi SDM, Embassy Legalization, and MOFA processing across
              our 5 stages:{" "}
              <strong className="text-white">
                Received → Pre-Auth → MEA → Post-MEA → Dispatched
              </strong>
              .
            </p>
          </div>
        </header>

        {/* Main Content — Tracker elevated into hero edge so input sits immediately above the fold */}
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 -mt-8 sm:-mt-9 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Primary Above-the-Fold Order Tracker Card */}
            <FgaOrderTrackerCard
              containerClassName="lg:col-span-7"
              eyebrow="Live Order Status Lookup"
              heading="Enter Your FGA Tracking ID to Check Live Status"
              onInitialLookup={(hasQueryId) => {
                if (!hasQueryId) {
                  applyRouteSEO("/track-document");
                }
              }}
            />

            {/* Right Column: Official Government Portals & Delhi Desk Support */}
            <aside className="lg:col-span-5 space-y-5">
              {/* Brand Trust Signal & Official Verification Disclaimer */}
              <section
                aria-label="Private Agency Disclaimer and Official Verification Portals"
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4"
              >
                <div className="rounded-xl bg-amber-50/90 border border-amber-200/90 p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900 block">
                      Independent Agency Notice
                    </span>
                    <p className="text-xs sm:text-sm text-amber-950 leading-relaxed font-medium">
                      Fatima Global Attestation is a private assistance agency.
                      This tracker is for our internal orders only. For official
                      government verification (e-Sanad/MEA), please use the
                      official portals.
                    </p>
                    <div className="pt-1 flex flex-wrap gap-2">
                      <a
                        href="https://esanad.nic.in/eregister"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F766E] hover:text-[#0B2545] underline underline-offset-2"
                      >
                        <span>e-Sanad e-Register (MEA)</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                      <span className="text-amber-400">•</span>
                      <a
                        href="https://esanad.nic.in/checkStatus"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F766E] hover:text-[#0B2545] underline underline-offset-2"
                      >
                        <span>e-Sanad Check Status</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                      <span className="text-amber-400">•</span>
                      <a
                        href="https://verify.mofa.gov.ae"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F766E] hover:text-[#0B2545] underline underline-offset-2"
                      >
                        <span>UAE MOFA Verify</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-1">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0F766E] shrink-0 mt-0.5">
                    <Info className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-base font-extrabold text-[#0B2545] font-display">
                      Official Certificate Verification Guides
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Already received your stamped document? Follow our
                      step-by-step guides to verify authenticity on official
                      government portals:
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <a
                    href="/verify/apostille-certificate"
                    onClick={(e) =>
                      handleLinkClick(e, "/verify/apostille-certificate")
                    }
                    className="block rounded-xl border border-slate-200 hover:border-[#0F766E] bg-slate-50 hover:bg-teal-50/60 p-3.5 transition-colors group"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-teal-100 text-[#0F766E] flex items-center justify-center shrink-0">
                          <FileCheck2 className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-sm font-extrabold text-[#0B2545] group-hover:text-[#0F766E] block">
                            Apostille Certificate Verification Guide
                          </span>
                          <span className="text-xs text-slate-600 block mt-0.5">
                            Verify an Indian MEA Apostille sticker via e-Sanad.
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0" />
                    </div>
                  </a>

                  <a
                    href="/mofa-verification"
                    onClick={(e) =>
                      handleLinkClick(e, "/mofa-verification")
                    }
                    className="block rounded-xl border border-slate-200 hover:border-[#D49B27] bg-slate-50 hover:bg-[#FDF9EE] p-3.5 transition-colors group"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-amber-100 text-[#B4821E] flex items-center justify-center shrink-0">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-sm font-extrabold text-[#0B2545] group-hover:text-[#B4821E] block">
                            UAE MOFA Verification Guide
                          </span>
                          <span className="text-xs text-slate-600 block mt-0.5">
                            Verify AEDA attestation status on verify.mofa.gov.ae.
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#B4821E] shrink-0" />
                    </div>
                  </a>
                </div>
              </section>

              {/* New Delhi Processing Desk Info */}
              <div className="bg-[#0B2545] text-white rounded-2xl border border-slate-800 p-5 sm:p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>New Delhi Processing Desk</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {BUSINESS_CONFIG.address} • {BUSINESS_CONFIG.businessHours}
                </p>
                <div className="pt-1 flex flex-wrap gap-2.5">
                  <a
                    href={getWhatsAppUrl(
                      "Hello Fatima Global Attestation, I need an update on my tracking ID / document status."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-extrabold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                    <span>WhatsApp Delhi Desk</span>
                  </a>
                  <a
                    href="/track-and-verify"
                    onClick={(e) => handleLinkClick(e, "/track-and-verify")}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-colors"
                  >
                    <span>All Track &amp; Verify Tools</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* 3-Step "How It Works" Tracking Timeline Section */}
          <section
            aria-labelledby="how-tracking-works-heading"
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                  End-to-End Visibility
                </span>
                <h2
                  id="how-tracking-works-heading"
                  className="text-lg sm:text-2xl font-extrabold text-[#0B2545] font-display mt-0.5"
                >
                  How Order Tracking Works
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md">
                Every document handled by Fatima Global Attestation is tracked
                from arrival at our Delhi desk to insured return delivery.
              </p>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {HOW_IT_WORKS_STEPS.map((item) => {
                const StepIcon = item.icon;
                return (
                  <li
                    key={item.step}
                    className="rounded-2xl bg-slate-50 border border-slate-200/90 p-5 flex flex-col justify-between space-y-3 hover:border-[#0F766E]/50 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-2xs ${item.accent}`}
                        >
                          <StepIcon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-mono font-extrabold text-slate-400 bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
                          Step {item.step}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#0B2545] font-display">
                          {item.title}
                        </h3>
                        <p className="text-sm font-semibold text-slate-800 mt-1 leading-snug">
                          {item.description}
                        </p>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <FAQAccordion
            title="Fatima Global Order Tracking FAQs"
            subtitle="Answers on FGA Tracking IDs, receipt numbers, the 5 authentication stages, and courier dispatch."
            items={TRACKING_VERIFICATION_FAQS}
          />
        </main>
      </div>
    );
  }
);

TrackDocumentPage.displayName = "TrackDocumentPage";
export default TrackDocumentPage;
