import React, { useState, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  ZoomIn,
  X,
  Layers,
  Thermometer,
  Stamp,
  FileCheck2,
  Lock,
  HelpCircle,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useImagePopupHistory } from "../utils/modalHistory";
import { useLaminationAfterAutoScroll } from "../hooks/useLaminationAfterAutoScroll";
import { FAQAccordion } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";
import { LAMINATION_GUIDE_FAQS } from "../data/consultantFaqs";

export const LAMINATION_BEFORE_IMAGE =
  "/assets/media/laminated-certificate-before-preparation.webp?v=2";
export const LAMINATION_AFTER_IMAGE =
  "/assets/media/laminated-certificate-after-back-window-preparation.webp?v=2";

export const LAMINATION_WHATSAPP_PREFILL =
  "Hello Fatima Global Attestation, my original certificate/degree is laminated. I am sending a photo for a pre-submission assessment on safe lamination removal and attestation.";

interface LaminationBeforeAfterCardProps {
  onNavigate?: (path: string) => void;
  /** Compact mode for embedding inside DocumentSafetyTrustSection or DegreeCertificateApostillePage */
  variant?: "compact" | "full";
  className?: string;
}

export const LaminationBeforeAfterCard: React.FC<
  LaminationBeforeAfterCardProps
> = ({ onNavigate, variant = "compact", className = "" }) => {
  const [zoomedTab, setZoomedTab] = useState<"before" | "after" | "both" | null>(
    null
  );
  const lightboxSliderRef = useRef<HTMLDivElement | null>(null);
  const lightboxBodyRef = useRef<HTMLDivElement | null>(null);
  const isProgrammaticLightboxRef = useRef<boolean>(false);

  const isLightboxOpen = zoomedTab !== null;

  useImagePopupHistory(
    isLightboxOpen,
    () => setZoomedTab(null),
    "lamination-proof-lightbox"
  );

  // One-time gentle smooth scroll inside the lamination popup 2s after landing on the After slide
  useLaminationAfterAutoScroll(
    isLightboxOpen,
    zoomedTab === "after",
    lightboxBodyRef,
    2000
  );

  const scrollLightboxTo = (
    target: "before" | "after",
    behavior: ScrollBehavior = "smooth"
  ) => {
    const slider = lightboxSliderRef.current;
    if (!slider || slider.clientWidth <= 0) return;
    isProgrammaticLightboxRef.current = true;
    slider.scrollTo({
      left: target === "after" ? slider.clientWidth : 0,
      behavior,
    });
    window.setTimeout(() => {
      isProgrammaticLightboxRef.current = false;
    }, 350);
  };

  const openLightboxTab = (target: "before" | "after" | "both") => {
    const wasClosedOrBoth = zoomedTab === null || zoomedTab === "both";
    setZoomedTab(target);
    window.setTimeout(() => {
      if (zoomedTab === null && lightboxBodyRef.current) {
        lightboxBodyRef.current.scrollTop = 0;
      }
      if (target === "before" || target === "after") {
        scrollLightboxTo(
          target,
          wasClosedOrBoth ? ("instant" as ScrollBehavior) : "smooth"
        );
      }
    }, wasClosedOrBoth ? 30 : 0);
  };

  const handleLightboxScroll = () => {
    if (isProgrammaticLightboxRef.current) return;
    const slider = lightboxSliderRef.current;
    if (!slider || slider.clientWidth <= 0) return;
    const idx = Math.round(slider.scrollLeft / slider.clientWidth);
    const nextSide = idx >= 1 ? "after" : "before";
    if (zoomedTab && zoomedTab !== "both" && zoomedTab !== nextSide) {
      setZoomedTab(nextSide);
    }
  };

  return (
    <section
      data-fga-hide-quick-enquiry="true"
      aria-label="Safe Lamination Removal Before and After Proof"
      className={`rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden ${className}`}
    >
      {/* Top Executive Banner Strip */}
      <div className="bg-gradient-to-r from-[#0A192F] via-[#0F2942] to-[#0F766E] px-4 sm:px-6 py-4 sm:py-5 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-400/15 border border-amber-300/35 flex items-center justify-center text-amber-300 shrink-0 mt-0.5">
              <Layers className="w-4.5 h-4.5" aria-hidden="true" />
            </span>
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Real Delhi Desk Specimen · 0% Ink or Paper Tear</span>
              </div>
              <h3 className="text-base sm:text-xl font-extrabold text-white font-display leading-snug tracking-tight">
                Safe Lamination Removal{" "}
                <span className="text-amber-300">(Before &amp; After Proof)</span>
              </h3>
            </div>
          </div>

          {variant === "compact" && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate("/guides/remove-lamination")}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-xs font-bold text-white shrink-0 cursor-pointer transition-colors"
            >
              <span>Open Full Guide</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Main Body */}
      <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
        {/* Crisp Zero-Clutter Reassurance Callout */}
        <div className="rounded-xl bg-slate-50 border border-slate-200/90 px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-start gap-2.5">
          <AlertTriangle
            className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1 min-w-0">
            <p className="text-xs sm:text-sm font-extrabold text-[#0A192F] leading-snug">
              MEA &amp; Embassies reject stamps on plastic lamination — never peel it at home.
            </p>
            <p className="text-[11.5px] sm:text-[13px] text-slate-600 leading-relaxed">
              Our New Delhi specialists safely open the <strong>back stamping window</strong> so your front university text, photo, and gold seal stay <strong>100% untouched</strong>.
            </p>
          </div>
        </div>

        {/* Side-by-Side Before & After Visual Proof Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* LEFT CARD: BEFORE (LAMINATED) */}
          <div className="rounded-xl border border-amber-200/90 bg-white overflow-hidden flex flex-col justify-between shadow-2xs group">
            <div>
              {/* Mobile-Clean 2-Row Card Header (Zero Truncation on 360px Screens) */}
              <div className="px-3.5 py-2.5 bg-amber-50/90 border-b border-amber-200/80 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded bg-amber-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
                    1. Before · Laminated
                  </span>
                  <span className="text-[10.5px] font-bold text-amber-900">
                    Step 1: Intake
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] font-extrabold text-[#0A192F] leading-snug">
                  Original Laminated Degree / Diploma
                </p>
              </div>

              <div
                onClick={() => openLightboxTab("before")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightboxTab("before");
                  }
                }}
                aria-label="Zoom in on Before Laminated original degree certificate"
                className="relative aspect-[4/3] w-full bg-slate-900 overflow-hidden cursor-pointer"
              >
                <img
                  src={LAMINATION_BEFORE_IMAGE}
                  alt="Fatima Global Lamination Removal Guide - Before photo of original Indian postgraduate diploma sealed in glossy plastic lamination with privacy redaction"
                  title="Before Lamination Removal — Original Laminated Degree Certificate"
                  width={600}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-200"
                />
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/75 backdrop-blur-xs border border-white/20 text-white text-[10.5px] font-bold shadow-xs">
                  <ZoomIn className="w-3 h-3 text-amber-300" aria-hidden="true" />
                  <span>Tap to Zoom</span>
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-white border-t border-slate-100 space-y-1">
              <p className="text-xs sm:text-[13px] font-bold text-[#0A192F]">
                Front Calligraphy, Gold Seal &amp; Ink 100% Untouched
              </p>
              <p className="text-[11.5px] text-slate-600 leading-relaxed">
                Glossy plastic film causes official ink to smudge and blocks MEA QR adhesive. Personal details are blurred for student privacy.
              </p>
            </div>
          </div>

          {/* RIGHT CARD: AFTER (SDM / MEA STAMPS APPLIED SAFELY) */}
          <div className="rounded-xl border border-emerald-300/90 bg-white overflow-hidden flex flex-col justify-between shadow-2xs group">
            <div>
              {/* Mobile-Clean 2-Row Card Header (Zero Truncation on 360px Screens) */}
              <div className="px-3.5 py-2.5 bg-emerald-50/90 border-b border-emerald-200/80 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-extrabold uppercase tracking-wider">
                    2. After · Safely Stamped ✓
                  </span>
                  <span className="text-[10.5px] font-bold text-emerald-900">
                    Step 2: Verified
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] font-extrabold text-[#0A192F] leading-snug">
                  Back Plastic Opened + SDM &amp; Notary Stamps
                </p>
              </div>

              <div
                onClick={() => openLightboxTab("after")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightboxTab("after");
                  }
                }}
                aria-label="Zoom in on After safe lamination removal and official Delhi SDM and Notary stamps"
                className="relative aspect-[4/3] w-full bg-slate-900 overflow-hidden cursor-pointer"
              >
                <img
                  src={LAMINATION_AFTER_IMAGE}
                  alt="Fatima Global Lamination Removal Guide - After photo of certificate reverse side safely delaminated and stamped by Delhi SDM and Notary Public"
                  title="After Safe Lamination Removal — Official Delhi SDM & Notary Stamps Applied"
                  width={600}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-200"
                />
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/75 backdrop-blur-xs border border-emerald-400/35 text-white text-[10.5px] font-bold shadow-xs">
                  <ZoomIn className="w-3 h-3 text-emerald-300" aria-hidden="true" />
                  <span>Tap to Zoom</span>
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-white border-t border-emerald-100 space-y-1">
              <p className="text-xs sm:text-[13px] font-bold text-emerald-950">
                Zero Paper Tear · Ready for MEA Apostille &amp; Embassy Sticker
              </p>
              <p className="text-[11.5px] text-slate-600 leading-relaxed">
                Reverse plastic layer gently opened under controlled heat so <strong>Delhi SDM (HQ)</strong> and <strong>Notary Public</strong> seals bond permanently to original paper fibers.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Smart CTA Bar */}
        <div className="rounded-xl bg-[#0A192F] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-white">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>2-Minute Lamination Safety Check</span>
            </div>
            <p className="text-sm sm:text-base font-extrabold text-white leading-snug">
              Is your degree laminated? Send a photo before booking courier.
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Our senior technician confirms whether your certificate needs a reverse window or full delamination before dispatch.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0 w-full lg:w-64">
            <a
              href={getWhatsAppUrl(LAMINATION_WHATSAPP_PREFILL)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
              <span>Send Laminated Photo</span>
            </a>

            {variant === "compact" && onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate("/guides/remove-lamination")}
                className="sm:hidden w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span>Open Full Removal Guide</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Unified Touch-Swipeable Zoom Lightbox Modal (Back-Button Close + One-Time 2s After Auto-Scroll) */}
      {isLightboxOpen && zoomedTab && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Before and After Lamination Removal Visual Proof"
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 overflow-hidden"
          onClick={() => setZoomedTab(null)}
        >
          <div
            className="bg-white rounded-2xl w-[calc(100vw-20px)] max-w-xl max-h-[92dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden box-border"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Compact Navy Header */}
            <div className="px-3.5 sm:px-5 py-2.5 sm:py-3 bg-[#0A192F] text-white flex items-center justify-between gap-2 shrink-0 min-w-0">
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300 block leading-snug">
                  Real Delhi Desk Proof · 0% Ink or Paper Tear
                </span>
                <h4 className="text-xs sm:text-base font-extrabold text-white font-display leading-snug">
                  Safe Lamination Removal (Swipe Before &amp; After)
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setZoomedTab(null)}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer shrink-0"
                aria-label="Close Before and After Lamination Proof popup"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Instant View Switcher Tabs */}
            <div className="px-3 sm:px-5 py-2 bg-slate-100 border-b border-slate-200 flex items-center gap-1.5 flex-wrap shrink-0">
              <button
                type="button"
                onClick={() => openLightboxTab("before")}
                aria-pressed={zoomedTab === "before"}
                className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer ${
                  zoomedTab === "before"
                    ? "bg-amber-600 text-white shadow-2xs"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                1. Before (Laminated)
              </button>
              <button
                type="button"
                onClick={() => openLightboxTab("after")}
                aria-pressed={zoomedTab === "after"}
                className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer ${
                  zoomedTab === "after"
                    ? "bg-emerald-700 text-white shadow-2xs"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                2. After (Stamped ✓)
              </button>
              <button
                type="button"
                onClick={() => openLightboxTab("both")}
                aria-pressed={zoomedTab === "both"}
                className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer ${
                  zoomedTab === "both"
                    ? "bg-[#0A192F] text-white shadow-2xs"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                Side-by-Side
              </button>
            </div>

            {/* Scrollable Body with Touch-Swipeable Photo Slider */}
            <div
              ref={lightboxBodyRef}
              className="p-3 sm:p-4 space-y-2.5 overflow-y-auto overflow-x-hidden min-w-0"
            >
              {zoomedTab === "both" ? (
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 min-w-0">
                  <div
                    onClick={() => openLightboxTab("before")}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openLightboxTab("before");
                      }
                    }}
                    className="rounded-xl border border-amber-300 bg-amber-50/40 overflow-hidden cursor-pointer group min-w-0"
                  >
                    <div className="px-2 py-1.5 bg-amber-100/90 border-b border-amber-200 flex items-center justify-between gap-1">
                      <span className="text-[10px] sm:text-xs font-extrabold text-amber-950 uppercase truncate">
                        1. Before (Plastic)
                      </span>
                      <span className="text-[9px] font-bold text-amber-800 shrink-0">
                        Tap
                      </span>
                    </div>
                    <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                      <img
                        src={LAMINATION_BEFORE_IMAGE}
                        alt="Before lamination removal — original laminated degree certificate"
                        width={600}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="p-2 bg-white text-[10.5px] sm:text-xs text-slate-700 leading-tight">
                      <strong className="text-slate-900 block">
                        Front 100% Untouched:
                      </strong>
                      Plastic blocks MEA ink &amp; QR sticker.
                    </div>
                  </div>

                  <div
                    onClick={() => openLightboxTab("after")}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openLightboxTab("after");
                      }
                    }}
                    className="rounded-xl border border-emerald-400 bg-emerald-50/40 overflow-hidden cursor-pointer group min-w-0"
                  >
                    <div className="px-2 py-1.5 bg-emerald-100/90 border-b border-emerald-200 flex items-center justify-between gap-1">
                      <span className="text-[10px] sm:text-xs font-extrabold text-emerald-950 uppercase truncate">
                        2. After (Stamped ✓)
                      </span>
                      <span className="text-[9px] font-bold text-emerald-800 shrink-0">
                        Tap
                      </span>
                    </div>
                    <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                      <img
                        src={LAMINATION_AFTER_IMAGE}
                        alt="After safe lamination removal — official Delhi SDM and Notary stamps applied"
                        width={600}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="p-2 bg-white text-[10.5px] sm:text-xs text-slate-700 leading-tight">
                      <strong className="text-emerald-950 block">
                        0% Paper Tear:
                      </strong>
                      Back window opened &amp; SDM/Notary stamped safely.
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-950 overflow-hidden w-full min-w-0">
                  <div className="px-2.5 sm:px-3.5 py-2 bg-slate-900 text-white flex items-center justify-between gap-2 min-w-0">
                    <span className="text-[11px] sm:text-xs font-bold leading-snug min-w-0 flex-1">
                      {zoomedTab === "before"
                        ? "1/2 · Before: Original Laminated Certificate"
                        : "2/2 · After: Back Plastic Opened + SDM & Notary Stamps"}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => openLightboxTab("before")}
                        aria-label="Slide to Before Laminated photo"
                        className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${
                          zoomedTab === "before"
                            ? "bg-white/10 text-slate-400 border-white/10"
                            : "bg-white/20 text-white border-white/30 hover:bg-white/30"
                        }`}
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openLightboxTab("after")}
                        aria-label="Slide to After Safely Stamped photo"
                        className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${
                          zoomedTab === "after"
                            ? "bg-white/10 text-slate-400 border-white/10"
                            : "bg-emerald-600 text-white border-emerald-400 hover:bg-emerald-500"
                        }`}
                      >
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Horizontal Touch-Swipeable Carousel */}
                  <div
                    ref={lightboxSliderRef}
                    onScroll={handleLightboxScroll}
                    style={{
                      WebkitOverflowScrolling: "touch",
                      scrollbarWidth: "none",
                      msOverflowStyle: "none",
                    }}
                    className="flex w-full overflow-x-auto snap-x snap-mandatory scroll-smooth select-none [&::-webkit-scrollbar]:hidden"
                  >
                    {/* Slide 1: BEFORE */}
                    <figure className="w-full shrink-0 snap-center flex flex-col items-center justify-center p-2 sm:p-3 box-border">
                      <img
                        src={LAMINATION_BEFORE_IMAGE}
                        alt="Fatima Global Lamination Removal Guide - Zoomed lightbox Before inspection of laminated Indian postgraduate diploma in sealed plastic film"
                        title="Slide 1: Before Lamination Removal"
                        width={700}
                        height={525}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="max-h-[38dvh] w-full max-w-full object-contain rounded-lg"
                      />
                      <figcaption className="mt-1.5 text-[11px] font-bold text-amber-300 text-center">
                        Slide Left → to see After (Safely Stamped)
                      </figcaption>
                    </figure>

                    {/* Slide 2: AFTER */}
                    <figure className="w-full shrink-0 snap-center flex flex-col items-center justify-center p-2 sm:p-3 box-border">
                      <img
                        src={LAMINATION_AFTER_IMAGE}
                        alt="Fatima Global Lamination Removal Guide - Zoomed lightbox After inspection of safely delaminated reverse paper with official Delhi SDM and Notary stamps"
                        title="Slide 2: After Safe Lamination Removal & Official SDM/Notary Stamping"
                        width={700}
                        height={525}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="max-h-[38dvh] w-full max-w-full object-contain rounded-lg"
                      />
                      <figcaption className="mt-1.5 text-[11px] font-bold text-emerald-300 text-center">
                        ← Slide Right to see Before (Laminated)
                      </figcaption>
                    </figure>
                  </div>

                  {/* Slide Indicator Dots */}
                  <div className="pb-2.5 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => openLightboxTab("before")}
                      aria-label="Go to Slide 1 Before"
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        zoomedTab === "before"
                          ? "w-6 bg-amber-400"
                          : "w-2 bg-slate-600"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => openLightboxTab("after")}
                      aria-label="Go to Slide 2 After"
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        zoomedTab === "after"
                          ? "w-6 bg-emerald-400"
                          : "w-2 bg-slate-600"
                      }`}
                    />
                  </div>
                </div>
              )}

              {/* 3 Short Reassurance Checkpoints */}
              <div className="rounded-xl bg-teal-50/90 border border-teal-200/80 p-2.5 sm:p-3 space-y-1.5 text-[11.5px] sm:text-xs text-slate-800 w-full box-border">
                <div className="flex items-start gap-2 min-w-0">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="min-w-0 flex-1 break-words leading-snug">
                    <strong>Front Stays Safe:</strong> University text, photo &amp; gold seal are never touched.
                  </span>
                </div>
                <div className="flex items-start gap-2 min-w-0">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="min-w-0 flex-1 break-words leading-snug">
                    <strong>Official Stamping Window:</strong> Back plastic is gently opened for SDM, HRD, MEA &amp; Embassy stamps.
                  </span>
                </div>
                <div className="flex items-start gap-2 min-w-0">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span className="min-w-0 flex-1 break-words leading-snug">
                    <strong>Important:</strong> Never peel lamination at home with an iron or hairdryer.
                  </span>
                </div>
              </div>

              {/* Dual Action Footer inside Popup */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                <a
                  href={getWhatsAppUrl(LAMINATION_WHATSAPP_PREFILL)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                  <span>Send Photo (Safety Check)</span>
                </a>

                {variant === "compact" && onNavigate ? (
                  <button
                    type="button"
                    onClick={() => {
                      setZoomedTab(null);
                      onNavigate("/guides/remove-lamination");
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A192F] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Open Full Sub-Page Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setZoomedTab(null)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Close Proof View</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

const LAMINATION_FAQS = LAMINATION_GUIDE_FAQS;

interface LaminationRemovalGuidePageProps {
  onNavigate: (path: string) => void;
}

export const LaminationRemovalGuidePage: React.FC<
  LaminationRemovalGuidePageProps
> = ({ onNavigate }) => {
  return (
    <div className="bg-slate-50 min-h-screen w-full max-w-full overflow-x-hidden">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <nav
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
            aria-label="Breadcrumb"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              className="hover:text-slate-900 transition-colors shrink-0"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <a
              href="/services/degree-certificate-apostille"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services/degree-certificate-apostille");
              }}
              className="hover:text-slate-900 transition-colors shrink-0"
            >
              Degree Certificate Apostille
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              aria-current="page"
              className="text-slate-900 font-semibold shrink-0"
            >
              Safe Lamination Removal Guide
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <header className="bg-white border-b border-slate-200 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-teal-800">
              <Lock className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span>
                Zero-Tear Document Conservation · Mayur Vihar Phase 1, New Delhi
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight leading-tight text-balance">
              Safe Lamination Removal for Degree &amp; Personal Certificate Attestation (With Real Before &amp; After Proof)
            </h1>

            <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
              Don&apos;t risk tearing your original degree. If your document is laminated, the Ministry of External Affairs (MEA) and foreign embassies will reject stamps placed on plastic. See how our New Delhi specialists safely prepare laminated certificates without damaging the ink or university seal.
            </p>

            <div className="pt-1 flex flex-col sm:flex-row gap-3">
              <a
                href={getWhatsAppUrl(LAMINATION_WHATSAPP_PREFILL)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>Is Your Degree Laminated? Send a Photo for a Safety Audit</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate("/services/degree-certificate-apostille")}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A192F] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                <span>Explore Degree Certificate Apostille</span>
                <ArrowRight className="w-3.5 h-3.5 text-teal-400" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        {/* 1. Primary Side-by-Side Before & After Proof Card */}
        <LaminationBeforeAfterCard onNavigate={onNavigate} variant="full" />

        {/* 2. Critical Warning: Why You Should Never Peel Lamination at Home */}
        <section className="rounded-2xl bg-amber-50/90 border border-amber-300/90 p-5 sm:p-8 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900 block">
                Important Warning for Students &amp; Parents
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 font-display">
                Please Never Peel Lamination at Home With a Hairdryer, Iron, or Blade
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Every month, applicants bring us certificates that were accidentally damaged at local stationary shops or at home. University degrees use security paper with water-soluble ink and micro-embossed gold seals. Pulling lamination cold rips the surface paper fibers, while household irons overheat the EVA glue above 130°C. <strong>Send your laminated certificate untouched to our New Delhi desk—we handle the preparation safely under camera.</strong>
              </p>
            </div>
          </div>
        </section>

        {/* 3. The 3-Step Physics & Conservation Method We Use in New Delhi */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-800 block">
              How Our Technicians Protect Your Original Paper
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 font-display">
              How We Safely Prepare Laminated Certificates for SDM, HRD, MEA &amp; Embassy Stamps
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every certificate uses a different paper weight (GSM) and adhesive type. Before touching your document, we inspect the lamination margin and choose the safest conservation method:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between gap-3">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#0A192F] text-amber-300 flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-bold text-teal-800 block tabular-nums">
                  METHOD 01 · SAFEST FOR DEGREES
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-950 font-display">
                  Reverse-Side Stamping Window (Front Remains Protected)
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Because MEA Apostille stickers, SDM seals, and Embassy stamps are applied on the <strong>back (reverse side)</strong> of your certificate, we often only release the reverse plastic layer—keeping your front calligraphy, photo, and gold university seal 100% untouched!
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between gap-3">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#0A192F] text-amber-300 flex items-center justify-center">
                  <Thermometer className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-bold text-teal-800 block tabular-nums">
                  METHOD 02 · CONTROLLED THERMAL RELEASE
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-950 font-display">
                  65°C–75°C Uniform Micro-Thermal Softening
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Lamination film is bonded with Ethylene-Vinyl Acetate (EVA) copolymer adhesive that softens cleanly between 65°C and 75°C. Controlled warming transitions the glue from brittle solid to soft gel so the film lifts at a 180° low-peel angle with zero paper tear.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between gap-3">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#0A192F] text-amber-300 flex items-center justify-center">
                  <Stamp className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-bold text-teal-800 block tabular-nums">
                  METHOD 03 · PERMANENT INK &amp; QR BONDING
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-950 font-display">
                  Clean Paper Surface for SDM, MEA &amp; Embassy Seals
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Once the reverse paper fibers are exposed, Notary Public, Sub-Divisional Magistrate (SDM) / State HRD, MEA Apostille stickers, and UAE/Saudi/Qatar/Kuwait Embassy stamps bond permanently—and we place your certificate inside a non-stick rigid plastic sleeve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Which Laminated Documents We Handle Daily */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-800 block">
                Supported Document Types
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 font-display mt-0.5">
                Laminated Certificates We Safely Prepare &amp; Attest Every Week
              </h2>
            </div>
            <a
              href={getWhatsAppUrl(LAMINATION_WHATSAPP_PREFILL)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 hover:text-teal-950"
            >
              <FileCheck2 className="w-4 h-4" />
              <span>Ask About Your Certificate on WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "B.Tech, MBA, MBBS, Nursing & University Degrees",
                desc: "Safe reverse window or full delamination for Anna Univ, VTU, Mumbai, Pune, DU, KTU, JNTU, Osmania & all Indian universities.",
                link: "/services/degree-certificate-apostille",
                linkLabel: "Degree Apostille Guide",
              },
              {
                title: "10th & 12th Marksheets (CBSE, ICSE & State Boards)",
                desc: "Careful handling of thin marksheet paper and old board certificates required for UAE, Saudi, Italy & Germany study visas.",
                link: "/services/apostille",
                linkLabel: "MEA Apostille Services",
              },
              {
                title: "Original Marriage & Birth Certificates",
                desc: "Delicate municipal, Panchayat, and registrar certificates prepared safely for spouse & child Family Residence Visas.",
                link: "/personal-document-attestation",
                linkLabel: "Personal Documents Guide",
              },
              {
                title: "Engineering Diplomas, Pharmacy & Trade Certificates",
                desc: "State Technical Board diplomas and nursing council registrations prepared for GCC MOFA & European work permits.",
                link: "/services/embassy-legalization",
                linkLabel: "Embassy Legalization",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-teal-700">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <h3 className="text-xs sm:text-sm font-bold text-slate-950 font-display leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.link)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. FAQs on Lamination Removal */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-5">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-teal-700 shrink-0" />
            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-950 font-display">
              Frequently Asked Questions About Laminated Certificates
            </h2>
          </div>
          <FAQAccordion items={LAMINATION_FAQS} />
        </section>

        <DisclaimerBox />
      </main>
    </div>
  );
};

export default LaminationRemovalGuidePage;
