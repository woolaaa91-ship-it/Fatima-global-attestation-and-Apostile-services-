import React from "react";
import {
  ScanLine,
  PackageCheck,
  Radar,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Camera,
  Lock,
  Truck,
  Stamp,
  MapPinCheck,
  FileCheck2,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { getWhatsAppUrl } from "../config/business";

export interface ZeroRiskSendSectionProps {
  onNavigate?: (path: string) => void;
  isEmbedded?: boolean;
  standaloneSection?: boolean;
  cityName?: string;
}

const DIRECT_PRECHECK_SCAN_WHATSAPP_URL =
  "https://wa.me/919310862661?text=Hi,%20I%20want%20to%20send%20a%20scan%20for%20pre-submission%20audit.";

export const ZeroRiskSendSection: React.FC<ZeroRiskSendSectionProps> = ({
  onNavigate,
  isEmbedded = false,
  standaloneSection = false,
  cityName,
}) => {
  const handleOpenTracking = () => {
    if (onNavigate) {
      onNavigate("/track-document");
    } else {
      window.location.href = "/track-document";
    }
  };

  const sendingSteps = [
    {
      id: "step-1-free-scan",
      step: "Step 1",
      badge: "30-Min Quote",
      title: "1. Send Photo on WhatsApp First",
      text: "Do NOT send your originals immediately. First, send a clear photo on WhatsApp. We check your document, tell you if it needs State HRD or Delhi SDM, and share the exact process and fee within 30 minutes.",
      icon: (
        <ScanLine className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700 group-hover:text-white transition-colors" />
      ),
      footerTag: "Pre-Check • Zero Obligation",
      isTrackingCard: false,
    },
    {
      id: "step-2-insured-courier",
      step: "Step 2",
      badge: "Digital Receipt",
      title: "2. Send by Courier & Get Video Proof",
      text: cityName
        ? `Once confirmed, send it from ${cityName} via BlueDart or Speed Post. As soon as it reaches our New Delhi office, we send you a digital receipt and CCTV unboxing video on WhatsApp.`
        : "Once confirmed, send it via BlueDart, DTDC, or Speed Post. As soon as it reaches our New Delhi office, we send you a digital receipt and CCTV unboxing video on WhatsApp.",
      icon: (
        <PackageCheck className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700 group-hover:text-white transition-colors" />
      ),
      footerTag: "WhatsApp Arrival Video",
      isTrackingCard: false,
    },
    {
      id: "step-3-live-tracking",
      step: "Step 3",
      badge: "Live Portal",
      title: "3. Check Live Status on Phone",
      text: "No need to call daily. You get a unique FGA Tracking Number so you can check every step (Notary, SDM/HRD, MEA Apostille, and Embassy) live on your mobile.",
      icon: (
        <Radar className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700 group-hover:text-white transition-colors" />
      ),
      footerTag: "Open Live Tracker",
      isTrackingCard: true,
    },
    {
      id: "step-4-mea-embassy-stamping",
      step: "Step 4",
      badge: "Official Seal",
      title: "4. Stamping & Photo Confirmation",
      text: "Our Mayur Vihar Phase 1, New Delhi team completes your State HRD/SDM, MEA Apostille, or Embassy stamp and sends a clear photo of the final stamped certificate on WhatsApp.",
      icon: (
        <Stamp className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700 group-hover:text-white transition-colors" />
      ),
      footerTag: "100% Genuine Govt Seals",
      isTrackingCard: false,
    },
  ];

  const returnSteps = [
    {
      id: "return-1-quality-check",
      step: "Return 1",
      title: "1. Final Stamp Photo on WhatsApp",
      text: "Before packing, we double-check all government and embassy stamps and send a clear photo of your completed certificate to your WhatsApp.",
      icon: (
        <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700 group-hover:text-white transition-colors" />
      ),
      footerTag: "Photo Shared Before Dispatch",
    },
    {
      id: "return-2-tamper-proof",
      step: "Return 2",
      title: "2. Hard-Board Waterproof Packing",
      text: "Your original certificates are placed in a protective plastic cover and sealed inside a waterproof, hard-board envelope so they never bend.",
      icon: (
        <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700 group-hover:text-white transition-colors" />
      ),
      footerTag: "Hard-Board Security Mailer",
    },
    {
      id: "return-3-insured-courier",
      step: "Return 3",
      title: "3. BlueDart / DTDC / DHL Dispatch",
      text: "We dispatch your originals via trusted couriers (BlueDart, DTDC, or DHL) and share the official tracking number directly on your WhatsApp.",
      icon: (
        <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700 group-hover:text-white transition-colors" />
      ),
      footerTag: "BlueDart / DTDC / DHL",
    },
    {
      id: "return-4-doorstep-delivery",
      step: "Return 4",
      title: "4. Safe Home Delivery",
      text: cityName
        ? `Track your return courier live until your stamped original documents are safely delivered to your home in ${cityName} or abroad.`
        : "Track your return courier live until your stamped original documents are safely delivered to your home anywhere in India or abroad.",
      icon: (
        <MapPinCheck className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700 group-hover:text-white transition-colors" />
      ),
      footerTag: "All-India & International Delivery",
    },
  ];

  const innerContent = (
    <div id="zero-risk-process" className="space-y-8 sm:space-y-10 scroll-mt-24">
      {/* =====================================================================
          PART A: "Not Sure How to Send Your Documents? We Make It Risk-Free."
          Styled in the exact same 2x2 mobile / 4x1 desktop grid as Safety Protocol
          ===================================================================== */}
      <div>
        <div className="max-w-3xl mx-auto text-center space-y-2 mb-5 sm:mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>How to Send Your Documents (4 Easy Steps)</span>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0B2545] font-display tracking-tight leading-snug break-normal hyphens-none">
            Not Sure How to Send Your Documents? We Make It Risk-Free.
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto break-normal hyphens-none">
            First send a photo on WhatsApp for a pre-submission audit. Only send your original document after everything is confirmed.
          </p>
        </div>

        {/* 2x2 Grid on Mobile, 4x1 on Desktop (Matches DocumentSafetyTrustSection) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
          {sendingSteps.map((card) => (
            <div
              key={card.id}
              onClick={card.isTrackingCard ? handleOpenTracking : undefined}
              role={card.isTrackingCard ? "button" : undefined}
              tabIndex={card.isTrackingCard ? 0 : undefined}
              onKeyDown={
                card.isTrackingCard
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleOpenTracking();
                      }
                    }
                  : undefined
              }
              className={`bg-white rounded-xl border p-3 min-[380px]:p-3.5 sm:p-5 lg:p-6 shadow-xs flex flex-col justify-between group min-h-[240px] min-[380px]:min-h-[255px] sm:min-h-[275px] ${
                card.isTrackingCard
                  ? "border-teal-400/90 hover:border-teal-600 hover:shadow-md cursor-pointer ring-1 ring-teal-500/20 hover:ring-teal-500/40 motion-safe:hover:scale-[1.015] motion-safe:active:scale-[0.985] active:bg-teal-50/70 transition-all duration-200 ease-out relative bg-gradient-to-b from-white to-teal-50/20"
                  : "border-slate-200 hover:border-teal-500/50 hover:shadow-xs transition-colors duration-200"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2.5 sm:mb-3.5 h-8 sm:h-10">
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
                      card.isTrackingCard
                        ? "bg-teal-100 text-teal-800 group-hover:bg-teal-700 group-hover:text-white"
                        : "bg-teal-50 border border-teal-100 group-hover:bg-teal-700 group-hover:text-white"
                    }`}
                  >
                    {card.icon}
                  </div>
                  <span className="text-[9.5px] sm:text-[11px] font-bold text-teal-800 bg-teal-50/80 px-1.5 sm:px-2 py-0.5 rounded-full border border-teal-200/60 tabular-nums">
                    {card.step}
                  </span>
                </div>

                <h3 className="text-xs min-[380px]:text-[13px] sm:text-base font-bold text-slate-900 font-display group-hover:text-teal-900 transition-colors mb-1.5 sm:mb-2 leading-snug break-normal hyphens-none min-h-[2rem] sm:min-h-[2.5rem] flex items-center">
                  {card.title}
                </h3>
                <p className="text-[10px] min-[380px]:text-[11px] sm:text-xs md:text-sm text-slate-600 leading-relaxed break-normal hyphens-none">
                  {card.text}
                </p>
              </div>

              <div className="mt-3 sm:mt-4 pt-2 sm:pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-[10px] sm:text-xs font-bold text-teal-800">
                <span className="inline-flex items-center gap-1 truncate">
                  <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">{card.footerTag}</span>
                </span>
                {card.isTrackingCard && (
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-teal-700 shrink-0" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Same-Day Review Open CTA Section */}
        <div
          aria-label="Same-Day Review Open"
          className="mt-5 sm:mt-6 rounded-2xl bg-white border border-slate-200/90 hover:border-teal-600/35 shadow-sm transition-colors duration-200 overflow-hidden"
        >
          <div
            className="h-[3px] w-full bg-gradient-to-r from-[#0B2545] via-[#0F766E] to-[#D49B27]"
            aria-hidden="true"
          />
          <div className="p-4 sm:p-6 lg:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6 lg:gap-8">
            <div className="space-y-2.5 sm:space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0B2545] text-white border border-[#D49B27]/60 shadow-2xs">
                <FileCheck2
                  className="w-3.5 h-3.5 text-[#D49B27] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-[13px] font-bold tracking-wide text-white whitespace-nowrap">
                  Same-Day Review Open
                </span>
              </div>

              <p className="text-sm sm:text-[15px] md:text-base text-slate-700 leading-relaxed break-normal hyphens-none">
                <span className="font-semibold text-[#0B2545]">
                  We process 500+ documents monthly.
                </span>{" "}
                Because every document requires personal care, we accept a limited
                number of new files each day.{" "}
                <span className="font-semibold text-teal-800">
                  Send your photo on WhatsApp today for a pre-submission audit.
                </span>
              </p>
            </div>

            <div className="shrink-0 flex items-center lg:justify-end">
              <a
                href={getWhatsAppUrl(
                  "Hello Fatima Global Attestation, I would like a pre-submission audit of my document. Please guide me through the process."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-3.5 min-h-[46px] rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-[13px] min-[380px]:text-sm sm:text-[15px] font-bold shadow-sm hover:shadow-md transition-all duration-200 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 border border-emerald-950/10"
              >
                <WhatsAppIcon className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-white shrink-0" />
                <span>Request Pre-Submission Check</span>
                <ArrowRight
                  className="w-4 h-4 text-white/90 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PART B: "How We Return Your Documents"
          Styled in the exact same 2x2 mobile / 4x1 desktop grid as Safety Protocol
          ===================================================================== */}
      <div>
        <div className="max-w-3xl mx-auto text-center space-y-2 mb-5 sm:mb-7">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
            <Truck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
            <span>Safe Return Delivery • BlueDart / DTDC / DHL</span>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0B2545] font-display tracking-tight leading-snug break-normal hyphens-none">
            How We Return Your Documents Safely to Your Home
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto break-normal hyphens-none">
            Every stamped certificate is checked, packed in a hard waterproof cover, and sent back by BlueDart, DTDC, or DHL with live tracking.
          </p>
        </div>

        {/* 2x2 Grid on Mobile, 4x1 on Desktop (Matches DocumentSafetyTrustSection) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
          {returnSteps.map((ret) => (
            <div
              key={ret.id}
              className="bg-white rounded-xl border border-slate-200 hover:border-teal-500/50 p-3 min-[380px]:p-3.5 sm:p-5 lg:p-6 shadow-xs hover:shadow-xs transition-colors duration-200 flex flex-col justify-between group min-h-[220px] min-[380px]:min-h-[235px] sm:min-h-[255px]"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5 sm:mb-3.5 h-8 sm:h-10">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-teal-50 border border-teal-100 group-hover:bg-teal-700 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    {ret.icon}
                  </div>
                  <span className="text-[9.5px] sm:text-[11px] font-bold text-teal-800 bg-teal-50/80 px-1.5 sm:px-2 py-0.5 rounded-full border border-teal-200/60 tabular-nums">
                    {ret.step}
                  </span>
                </div>

                <h3 className="text-xs min-[380px]:text-[13px] sm:text-base font-bold text-slate-900 font-display group-hover:text-teal-900 transition-colors mb-1.5 sm:mb-2 leading-snug break-normal hyphens-none min-h-[2rem] sm:min-h-[2.5rem] flex items-center">
                  {ret.title}
                </h3>
                <p className="text-[10px] min-[380px]:text-[11px] sm:text-xs md:text-sm text-slate-600 leading-relaxed break-normal hyphens-none">
                  {ret.text}
                </p>
              </div>

              <div className="mt-3 sm:mt-4 pt-2 sm:pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-[10px] sm:text-xs font-bold text-teal-800">
                <span className="inline-flex items-center gap-1 truncate">
                  <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">{ret.footerTag}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Primary WhatsApp CTA Area */}
      <div className="rounded-2xl bg-white border border-teal-200/90 p-5 sm:p-6 shadow-xs flex flex-col items-center text-center space-y-3.5">
        <a
          href={DIRECT_PRECHECK_SCAN_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-extrabold text-white bg-[#25D366] hover:bg-[#1fb855] rounded-xl shadow-md hover:shadow-lg motion-safe:hover:scale-[1.015] motion-safe:active:scale-[0.985] transition-all duration-200 cursor-pointer ring-2 ring-[#25D366]/20"
        >
          <WhatsAppIcon className="w-5 h-5 text-white shrink-0" />
          <span>Send Document Photo on WhatsApp (Pre-Check)</span>
          <ArrowRight className="w-4 h-4 text-white shrink-0" />
        </a>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>Exact Reply in 30 Mins</span>
          </span>
          <span className="text-slate-300 hidden sm:inline">•</span>
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Route Check: HRD or SDM Needed?</span>
          </span>
          <span className="text-slate-300 hidden sm:inline">•</span>
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Zero-Obligation Assessment</span>
          </span>
        </div>
      </div>
    </div>
  );

  if (standaloneSection) {
    return (
      <section className="py-8 sm:py-12 bg-slate-50 border-b border-slate-200 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          {innerContent}
        </div>
      </section>
    );
  }

  if (isEmbedded) {
    return <div className="mt-6 sm:mt-8">{innerContent}</div>;
  }

  return <div className="mt-7 sm:mt-9">{innerContent}</div>;
};
