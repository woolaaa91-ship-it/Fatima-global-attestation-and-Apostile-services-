import React, { useState, useRef, useEffect } from "react";
import {
  Video,
  Activity,
  PackageCheck,
  MapPin,
  ExternalLink,
  PlayCircle,
  ArrowRight,
  Lock,
  ShieldCheck,
  X,
  CheckCircle2,
  Camera,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useImagePopupHistory } from "../utils/modalHistory";
import { getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { ZeroRiskSendSection } from "./ZeroRiskSendSection";
import {
  LAMINATION_BEFORE_IMAGE,
  LAMINATION_AFTER_IMAGE,
  LAMINATION_WHATSAPP_PREFILL,
} from "./LaminationRemovalGuidePage";
import { useLaminationAfterAutoScroll } from "../hooks/useLaminationAfterAutoScroll";
import {
  LuxuryTrustIconEasterEgg,
  SafetyPadlockEasterEgg,
  SafetyShieldShineEasterEgg,
  useViewportThreePlayAnimation,
} from "./MicroEasterEggs";

interface DocumentSafetyTrustSectionProps {
  className?: string;
  onNavigate?: (path: string) => void;
  /** When true, renders without outer section padding and border for embedding inside existing content cards */
  isEmbedded?: boolean;
  /** When true, omits the embedded ZeroRiskSendSection so it can be placed in a custom psychological order on the page */
  hideZeroRiskSend?: boolean;
  cityName?: string;
  heading?: string;
  subheading?: string;
  badgeText?: string;
}

/**
 * Lightweight, lazy-loaded video proof card preview with LQIP/skeleton shimmer
 * that only activates when scrolled near (within 200px of viewport) to protect slow networks.
 */
const LazyVideoProofBadge: React.FC<{
  onOpenModal: () => void;
  cityName?: string;
  animateDot?: boolean;
}> = ({ onOpenModal, cityName, animateDot = false }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    const currentElem = containerRef.current;
    if (currentElem) {
      observer.observe(currentElem);
    }

    return () => {
      if (currentElem) observer.unobserve(currentElem);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="mt-2.5 sm:mt-3 pt-2 border-t border-slate-100"
    >
      <button
        type="button"
        onClick={onOpenModal}
        aria-label="View sample video proof unboxing protocol log"
        className="w-full text-left rounded-lg bg-teal-50/70 hover:bg-teal-100/90 border border-teal-200/80 p-2 sm:p-2.5 transition-all duration-200 ease-out motion-safe:hover:scale-[1.015] motion-safe:active:scale-[0.98] active:bg-teal-200/70 group/vid flex items-center justify-between gap-2 cursor-pointer shadow-2xs"
      >
        <div className="flex items-center gap-2 min-w-0">
          {/* Skeleton or Loaded Play Indicator */}
          {!isNearViewport ? (
            <div
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-teal-200/60 shrink-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <Camera className="w-3.5 h-3.5 text-teal-800 opacity-60" />
            </div>
          ) : (
            <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-teal-700 text-white shrink-0 flex items-center justify-center shadow-2xs group-hover/vid:bg-teal-800 transition-colors" aria-hidden="true">
              <PlayCircle className="w-4 h-4 text-white" aria-hidden="true" />
              <span
                className={`absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-white ${
                  animateDot ? "fga-trust-dot-3x" : ""
                }`}
                aria-hidden="true"
              />
            </div>
          )}

          <div className="min-w-0">
            <div className="text-[10px] min-[380px]:text-[11px] font-bold text-teal-950 truncate flex items-center gap-1">
              <span>Sample Video Proof</span>
              <span className="text-[9px] font-extrabold uppercase px-1 py-0.2 bg-teal-200/80 text-teal-900 rounded">
                WhatsApp
              </span>
            </div>
            <div className="text-[9px] min-[380px]:text-[10px] text-teal-800/90 truncate">
              {cityName ? `Delhi desk unboxing for ${cityName}` : "See how we record envelope opening"}
            </div>
          </div>
        </div>

        <ArrowRight className="w-3.5 h-3.5 text-teal-700 group-hover/vid:translate-x-0.5 transition-transform shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
};

export const DocumentSafetyTrustSection: React.FC<DocumentSafetyTrustSectionProps> = ({
  className = "",
  onNavigate,
  isEmbedded = false,
  hideZeroRiskSend = false,
  cityName,
  heading,
  subheading,
  badgeText,
}) => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isLaminationPopupOpen, setIsLaminationPopupOpen] = useState(false);
  const [activeLaminationTab, setActiveLaminationTab] = useState<
    "both" | "before" | "after"
  >("before");
  const laminationSliderRef = useRef<HTMLDivElement | null>(null);
  const laminationModalBodyRef = useRef<HTMLDivElement | null>(null);
  const isProgrammaticSlideRef = useRef<boolean>(false);
  const safetyCardsAnim = useViewportThreePlayAnimation<HTMLOListElement>({
    threshold: 0.15,
    delayMs: 500,
    passDurationMs: 1600,
    playCount: 3,
    maxStaggerMs: 360,
  });

  useImagePopupHistory(
    isVideoModalOpen,
    () => setIsVideoModalOpen(false),
    "video-proof-protocol-popup"
  );

  useImagePopupHistory(
    isLaminationPopupOpen,
    () => setIsLaminationPopupOpen(false),
    "lamination-before-after-popup"
  );

  // One-time gentle smooth scroll inside the lamination popup 2s after landing on the After slide
  useLaminationAfterAutoScroll(
    isLaminationPopupOpen,
    activeLaminationTab === "after",
    laminationModalBodyRef,
    2000
  );

  const scrollSliderToSlide = (target: "before" | "after", behavior: ScrollBehavior = "smooth") => {
    const slider = laminationSliderRef.current;
    if (!slider) return;
    const slideWidth = slider.clientWidth;
    if (slideWidth <= 0) return;
    isProgrammaticSlideRef.current = true;
    slider.scrollTo({
      left: target === "after" ? slideWidth : 0,
      behavior,
    });
    window.setTimeout(() => {
      isProgrammaticSlideRef.current = false;
    }, 350);
  };

  const openLaminationPopup = (focusTab: "both" | "before" | "after" = "before") => {
    setActiveLaminationTab(focusTab);
    setIsLaminationPopupOpen(true);
    window.setTimeout(() => {
      if (laminationModalBodyRef.current) {
        laminationModalBodyRef.current.scrollTop = 0;
      }
      if (focusTab === "before" || focusTab === "after") {
        scrollSliderToSlide(focusTab, "instant" as ScrollBehavior);
      }
    }, 30);
  };

  const selectSlideTab = (target: "both" | "before" | "after") => {
    const wasBoth = activeLaminationTab === "both";
    setActiveLaminationTab(target);
    if (target === "before" || target === "after") {
      window.setTimeout(
        () => {
          scrollSliderToSlide(target, wasBoth ? ("instant" as ScrollBehavior) : "smooth");
        },
        wasBoth ? 25 : 0
      );
    }
  };

  const handleSliderScroll = () => {
    if (isProgrammaticSlideRef.current) return;
    const slider = laminationSliderRef.current;
    if (!slider || slider.clientWidth <= 0) return;
    const slideIndex = Math.round(slider.scrollLeft / slider.clientWidth);
    const nextTab = slideIndex >= 1 ? "after" : "before";
    if (activeLaminationTab !== "both" && activeLaminationTab !== nextTab) {
      setActiveLaminationTab(nextTab);
    }
  };

  const handleOpenTracking = () => {
    if (onNavigate) {
      onNavigate("/track-document");
    } else {
      window.location.href = "/track-document";
    }
  };

  const cards = [
    {
      id: "scan-verify-first",
      step: "Safety Step 1",
      title: "1. Hard Plastic Cover (No Staple or Fold)",
      text: cityName
        ? `Every original certificate arriving from ${cityName} is kept inside a hard protective cover. We never staple, pin, or fold your original documents during HRD, SDM, or MEA stamping.`
        : "Every original certificate is kept inside a hard protective plastic cover. We never staple, pin, or fold your original documents during HRD, SDM, or MEA stamping.",
      icon: <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700 group-hover:text-white transition-colors" />,
      isInteractive: false,
    },
    {
      id: "video-proof-unboxing",
      step: "Safety Step 2",
      title: "2. CCTV Unboxing Video on WhatsApp",
      text: cityName
        ? `When your courier from ${cityName} reaches our Mayur Vihar Phase 1, New Delhi office, we open the envelope under an HD camera and send the video to your WhatsApp.`
        : "When your courier reaches our Mayur Vihar Phase 1, New Delhi office, we open the envelope under an HD camera and send the video proof directly to your WhatsApp.",
      icon: <Video className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700 group-hover:text-white transition-colors" />,
      isInteractive: false,
      hasVideoBadge: true,
    },
    {
      id: "live-fga-tracking",
      step: "Safety Step 3",
      title: "3. Barcode Number & Safe Locker",
      text: "Every file gets a unique FGA tracking number linked to our live tracking page and is kept inside our locked New Delhi safe locker between government and embassy submissions.",
      icon: <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700 group-hover:text-white transition-colors" />,
      isInteractive: true,
    },
    {
      id: "tamper-proof-return",
      step: "Safety Step 4",
      title: "4. Waterproof Hard-Board Return Cover",
      text: cityName
        ? `After stamping, your original documents are sealed in a waterproof, hard-board envelope so they reach ${cityName} completely flat and safe from rain or bending.`
        : "After stamping, your original documents are sealed inside a waterproof, hard-board envelope so they reach your home completely flat and safe from rain or bending.",
      icon: <PackageCheck className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700 group-hover:text-white transition-colors" />,
      isInteractive: false,
    },
  ];

  const content = (
    <div className={`max-w-7xl mx-auto ${isEmbedded ? "" : "px-3.5 sm:px-6 lg:px-8"}`}>
      {/* Section Header */}
      <div className="max-w-3xl mx-auto text-center space-y-2 mb-5 sm:mb-9">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
          <Lock className="w-3.5 h-3.5 text-teal-700" />
          <span>{badgeText || "100% Safe Original Document Guarantee"}</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0B2545] font-display tracking-tight leading-snug break-normal hyphens-none">
          {heading || "Your Documents Are Irreplaceable. Here Is How We Protect Them."}
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto break-normal hyphens-none">
          {subheading || (cityName
            ? `Sending original certificates by courier can feel stressful. For ${cityName} applicants, here are the 4 simple ways our New Delhi office keeps your original documents 100% safe from arrival to return delivery.`
            : "Sending original certificates can feel stressful. Here are the 4 simple ways our Mayur Vihar Phase 1, New Delhi office keeps your original documents 100% safe from arrival to return delivery.")}
        </p>
      </div>

      {/* 4 Trust Cards Grid: 2x2 on mobile, 4x1 on desktop
          CLS Prevention: fixed min-heights (min-h-[250px] min-[380px]:min-h-[270px] sm:min-h-[290px] lg:min-h-[310px])
          ensure layout never jumps when fonts or late assets hydrate. */}
      <ol
        ref={safetyCardsAnim.ref}
        className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5 list-none m-0 p-0"
      >
        {cards.map((card, idx) => {
          const isTrackingCard = card.id === "live-fga-tracking";
          const isVideoCard = card.id === "video-proof-unboxing";

          return (
            <li key={card.id} className="flex min-w-0">
              <div
                onClick={isTrackingCard ? handleOpenTracking : undefined}
                role={isTrackingCard ? "button" : undefined}
                tabIndex={isTrackingCard ? 0 : undefined}
                onKeyDown={
                  isTrackingCard
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleOpenTracking();
                        }
                      }
                    : undefined
                }
                aria-label={
                  isTrackingCard
                    ? "Click to open Live FGA Document Tracking Portal and check live status updates"
                    : undefined
                }
                className={`w-full bg-white rounded-xl border p-3 min-[380px]:p-3.5 sm:p-5 lg:p-6 shadow-xs flex flex-col justify-between group min-h-[250px] min-[380px]:min-h-[270px] sm:min-h-[290px] lg:min-h-[310px] ${
                  isTrackingCard
                    ? "border-teal-400/90 hover:border-teal-600 hover:shadow-md cursor-pointer ring-1 ring-teal-500/20 hover:ring-teal-500/40 motion-safe:hover:scale-[1.015] motion-safe:active:scale-[0.985] active:bg-teal-50/70 transition-all duration-200 ease-out relative bg-gradient-to-b from-white to-teal-50/20"
                    : "border-slate-200 hover:border-teal-500/50 hover:shadow-xs transition-colors duration-200"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5 sm:mb-3.5 h-8 sm:h-10">
                    {card.id === "scan-verify-first" ? (
                      <SafetyPadlockEasterEgg />
                    ) : isVideoCard ? (
                      <SafetyShieldShineEasterEgg />
                    ) : (
                      <LuxuryTrustIconEasterEgg
                        icon={card.icon}
                        isPlaying={safetyCardsAnim.isPlaying}
                        playKey={safetyCardsAnim.playKey}
                        staggerMs={idx * 110}
                        tone={isTrackingCard ? "interactive" : "emerald"}
                      />
                    )}
                    <div className="flex items-center gap-1">
                      {isTrackingCard && (
                        <span className="hidden min-[400px]:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-100/90 text-emerald-800 text-[8.5px] sm:text-[9.5px] font-extrabold uppercase tracking-wide border border-emerald-300/60">
                          <span
                            className={`w-1.5 h-1.5 rounded-full bg-emerald-500 ${
                              safetyCardsAnim.isPlaying ? "fga-trust-dot-3x" : ""
                            }`}
                            aria-hidden="true"
                          />
                          Live
                        </span>
                      )}
                      <span className="text-[9.5px] sm:text-[11px] font-bold text-teal-800 bg-teal-50/80 px-1.5 sm:px-2 py-0.5 rounded-full border border-teal-200/60 tabular-nums">
                        {card.step}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xs min-[380px]:text-[13px] sm:text-base font-bold text-slate-900 font-display group-hover:text-teal-900 transition-colors mb-1.5 sm:mb-2 leading-snug break-normal hyphens-none min-h-[2rem] sm:min-h-[2.5rem] flex items-center">
                    {card.title}
                  </h3>
                  <p className="text-[10px] min-[380px]:text-[11px] sm:text-xs md:text-sm text-slate-600 leading-relaxed break-normal hyphens-none">
                    {card.text}
                  </p>
                </div>

                {/* Dynamic Bottom Elements: Lazy Video Proof badge on Card 2 / Live Tracking on Card 3 */}
                {isVideoCard && (
                  <LazyVideoProofBadge
                    onOpenModal={() => setIsVideoModalOpen(true)}
                    cityName={cityName}
                    animateDot={safetyCardsAnim.isPlaying}
                  />
                )}

                {isTrackingCard && (
                  <div className="mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-teal-100 flex items-center justify-between text-[10.5px] sm:text-xs font-bold text-teal-800 group-hover:text-teal-950 transition-colors">
                    <span className="inline-flex items-center gap-1">
                      <span>Open Tracker</span>
                    </span>
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-teal-100/80 group-hover:bg-teal-700 group-hover:text-white flex items-center justify-center text-teal-800 group-hover:translate-x-0.5 transition-all" aria-hidden="true">
                      <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                    </div>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {/* 2.5 Lamination Removal & Document Preparation Proof Bar (Zero-Scroll Compact Card + Instant Popup Modal) */}
      <div className="mt-5 sm:mt-7 rounded-2xl bg-gradient-to-r from-[#0B2545] via-[#0F2D52] to-[#0F766E] p-5 sm:p-7 text-white shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5 min-w-0">
            {/* Dual Clickable Before/After Preview Thumbnails (Opens Zero-Scroll Popup Modal) */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openLaminationPopup("before")}
                aria-label="Open Before Lamination Removal photo proof in popup"
                className="relative group/thumb rounded-xl overflow-hidden border-2 border-amber-300 shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 active:scale-95 transition-transform"
              >
                <img
                  src={LAMINATION_BEFORE_IMAGE}
                  alt="Fatima Global Safe Lamination Removal - Thumbnail preview of original heat-laminated Indian degree certificate before reverse preparation"
                  width={72}
                  height={72}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 sm:w-18 sm:h-18 object-cover group-hover/thumb:scale-105 transition-transform"
                />
                <span className="absolute inset-x-0 bottom-0 bg-amber-950/90 text-amber-200 text-[9px] font-extrabold uppercase tracking-wider text-center py-0.5">
                  Before
                </span>
              </button>

              <button
                type="button"
                onClick={() => openLaminationPopup("after")}
                aria-label="Open After Safe Lamination Removal and SDM Stamp photo proof in popup"
                className="relative group/thumb rounded-xl overflow-hidden border-2 border-emerald-400 shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-95 transition-transform"
              >
                <img
                  src={LAMINATION_AFTER_IMAGE}
                  alt="Fatima Global Safe Lamination Removal - Thumbnail preview of clean reverse paper with official Delhi SDM and Notary stamps applied"
                  width={72}
                  height={72}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 sm:w-18 sm:h-18 object-cover object-top group-hover/thumb:scale-105 transition-transform"
                />
                <span className="absolute inset-x-0 bottom-0 bg-emerald-950/90 text-emerald-200 text-[9px] font-extrabold uppercase tracking-wider text-center py-0.5">
                  After ✓
                </span>
              </button>

              <button
                type="button"
                onClick={() => openLaminationPopup("both")}
                className="sm:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-[11px] font-bold text-amber-200 cursor-pointer"
              >
                <span>Tap Photos</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-2.5 min-w-0">
              {/* 1. Primary Focal Heading & Distinct Subtitle Badge Below */}
              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-amber-300 font-display leading-tight tracking-tight">
                  Laminated Original Degree or Certificate?
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openLaminationPopup("both")}
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-300 text-[10.5px] sm:text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    <span>Before &amp; After Proof Available · 0% Tear</span>
                  </button>
                </div>
              </div>

              {/* 2. Short, Easy-to-Understand SEO Bullet Lines (Zero Clutter, Instant Reading) */}
              <div className="space-y-1.5 text-xs sm:text-sm text-slate-100 leading-snug max-w-2xl">
                <p className="font-extrabold text-white text-sm sm:text-base">
                  MEA &amp; Embassies reject stamps on plastic. Never peel lamination at home.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2 pt-0.5 text-xs sm:text-[13.5px] text-teal-100 font-medium list-none m-0 p-0">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>Safe back-window opening (0% ink/seal damage)</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>Ready for SDM, HRD, MEA &amp; Embassy stamps</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 3. Compact Action Buttons: Popup Proof + WhatsApp Check + Sub-Page */}
          <div className="flex flex-col gap-2.5 w-full lg:w-64 shrink-0 pt-1 lg:pt-0">
            <button
              type="button"
              onClick={() => openLaminationPopup("both")}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white text-[#0B2545] hover:bg-teal-50 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer shadow-xs"
            >
              <span>See Before &amp; After Proof</span>
              <ArrowRight className="w-4 h-4 text-teal-700 shrink-0" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              <a
                href={getWhatsAppUrl(LAMINATION_WHATSAPP_PREFILL)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-extrabold transition-colors shadow-xs"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>Lamination Safety Check</span>
              </a>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate("/guides/remove-lamination")}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Open Full Sub-Page</span>
                  <ArrowRight className="w-3.5 h-3.5 text-teal-200 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Trust Footer (Physical Office & Courier Recommendation) */}
      <div className="mt-4 sm:mt-6 rounded-xl bg-white border border-slate-200/90 p-3.5 sm:p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-2.5 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center shrink-0 text-emerald-700">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-bold text-[#0B2545] leading-snug break-normal hyphens-none">
                Office Location: 147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi.
              </p>
              <p className="text-xs sm:text-sm font-medium text-slate-700 leading-snug break-normal hyphens-none">
                Courier submissions accepted. Fast daily coordination with Ministry of External Affairs &amp; Embassies in New Delhi.
              </p>
            </div>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=147+Ground+Floor+Pocket+5+DDA+Flats+Mayur+Vihar+Phase+1+New+Delhi+110091"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all duration-200 ease-out motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98] active:bg-slate-300 shrink-0 self-start md:self-auto border border-slate-200"
          >
            <MapPin className="w-3.5 h-3.5 text-red-600" />
            <span>View Location on Google Maps</span>
            <ExternalLink className="w-3 h-3 text-slate-500" />
          </a>
        </div>
      </div>

      {/* 4. Action-Oriented "How to Send Your Documents (Zero Risk)" Section Directly Below Safety Protocol (unless rendered separately on Homepage) */}
      {!hideZeroRiskSend && (
        <ZeroRiskSendSection
          onNavigate={onNavigate}
          isEmbedded={isEmbedded}
          cityName={cityName}
        />
      )}

      {/* Video Proof Protocol Modal (Lazy loaded imagery, back-button history supported) */}
      {isVideoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Video Proof of Unboxing Protocol"
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
          onClick={() => setIsVideoModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center text-teal-800 shrink-0" aria-hidden="true">
                  <Video className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 block">
                    Zero-Risk Custody Standard
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#0B2545] font-display leading-snug">
                    Video Proof of Unboxing Protocol
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                aria-label="Close video protocol view"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 space-y-4">
              {/* Lazy Loaded Visual Proof Simulation Card */}
              <div className="relative rounded-xl border border-teal-200 bg-gradient-to-br from-slate-900 to-teal-950 text-white p-4 overflow-hidden shadow-xs">
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-400/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 fga-trust-dot-3x" aria-hidden="true" />
                      Recorded Under High-Definition Camera
                    </span>
                    <span className="text-[10px] font-mono text-teal-200/80">
                      DELHI-DESK-CAM-01
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed pt-1">
                    Every incoming courier envelope received at our Mayur Vihar Phase 1, New Delhi office is logged with a 360° unboxing recording before any stamps are processed.
                  </p>
                </div>
              </div>

              {/* 3 Step Protocol Breakdown */}
              <div className="space-y-2.5">
                <h4 className="text-xs sm:text-sm font-bold text-[#0B2545] uppercase tracking-wide">
                  What We Record &amp; Send to Your WhatsApp:
                </h4>
                <ol className="space-y-2 text-xs text-slate-700 list-none m-0 p-0">
                  <li className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-slate-900 block">1. Courier Seal Integrity Check:</strong>
                      Recording starts with the courier label, barcode, and unbroken exterior tamper tape shown in clear focus.
                    </div>
                  </li>

                  <li className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-slate-900 block">2. Envelope Opening &amp; Page Count:</strong>
                      The envelope is unsealed live on desk camera, and each certificate (degree, marksheets, transcript) is counted and shown.
                    </div>
                  </li>

                  <li className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-slate-900 block">3. Immediate WhatsApp Dispatch:</strong>
                      The video clip is compressed and sent to your WhatsApp number within 15 minutes of courier receipt along with your FGA Tracking ID.
                    </div>
                  </li>
                </ol>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hello Fatima Global Attestation, I would like to confirm the document safety and video proof of unboxing protocol for my documents."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.97] active:bg-[#1a9d4b] rounded-xl shadow-xs transition-all duration-200 ease-out"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                <span>Confirm Safety Protocol on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Zero-Scroll & Touch-Swipeable Lamination Removal Before & After Proof Popup Modal */}
      {isLaminationPopupOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Before and After Lamination Removal Visual Proof"
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 overflow-hidden"
          onClick={() => setIsLaminationPopupOpen(false)}
        >
          <div
            className="bg-white rounded-2xl w-[calc(100vw-20px)] max-w-xl max-h-[92dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden box-border"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Compact Popup Header */}
            <div className="px-3.5 sm:px-5 py-2.5 sm:py-3 bg-[#0A192F] text-white flex items-center justify-between gap-2 shrink-0 min-w-0">
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300 block truncate">
                  Real Delhi Desk Proof · 0% Ink or Paper Tear
                </span>
                <h3 className="text-xs sm:text-base font-extrabold text-white font-display truncate">
                  Safe Lamination Removal (Swipe Before &amp; After)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsLaminationPopupOpen(false)}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer shrink-0"
                aria-label="Close Before and After Lamination Proof popup"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Instant View Switcher Tabs (Swipeable 1. Before <-> 2. After, or Side-by-Side Both) */}
            <div className="px-3 sm:px-5 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-1.5 shrink-0 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap min-w-0" role="group" aria-label="Lamination proof view mode">
                <button
                  type="button"
                  onClick={() => selectSlideTab("before")}
                  aria-pressed={activeLaminationTab === "before"}
                  className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer ${
                    activeLaminationTab === "before"
                      ? "bg-amber-600 text-white shadow-2xs"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  1. Before (Laminated)
                </button>
                <button
                  type="button"
                  onClick={() => selectSlideTab("after")}
                  aria-pressed={activeLaminationTab === "after"}
                  className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer ${
                    activeLaminationTab === "after"
                      ? "bg-emerald-700 text-white shadow-2xs"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  2. After (Stamped ✓)
                </button>
                <button
                  type="button"
                  onClick={() => selectSlideTab("both")}
                  aria-pressed={activeLaminationTab === "both"}
                  className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer ${
                    activeLaminationTab === "both"
                      ? "bg-[#0A192F] text-white shadow-2xs"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  Side-by-Side
                </button>
              </div>
            </div>

            {/* Zero-Scroll Body with Touch-Swipeable Photo Slider */}
            <div
              ref={laminationModalBodyRef}
              className="p-3 sm:p-4 space-y-2.5 overflow-y-auto overflow-x-hidden min-w-0"
            >
              {activeLaminationTab === "both" ? (
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 min-w-0">
                  {/* Left: Before */}
                  <div
                    onClick={() => selectSlideTab("before")}
                    role="button"
                    tabIndex={0}
                    aria-label="View enlarged Before Lamination photo"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        selectSlideTab("before");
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
                        alt="Fatima Global Lamination Removal Comparison - Before-state laminated Indian postgraduate diploma prior to safe delamination in New Delhi"
                        title="Before Lamination Removal — Original Laminated Degree Certificate"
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

                  {/* Right: After */}
                  <div
                    onClick={() => selectSlideTab("after")}
                    role="button"
                    tabIndex={0}
                    aria-label="View enlarged After Safe Lamination Removal and Stamped photo"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        selectSlideTab("after");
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
                        alt="Fatima Global Lamination Removal Comparison - After-state reverse paper displaying crisp Delhi SDM and Notary Public seals without tearing"
                        title="After Safe Lamination Removal — Official Delhi SDM & Notary Stamps Applied"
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
                  {/* Top Slide Bar with Swipe Hint & Left/Right Controls */}
                  <div className="px-2.5 sm:px-3.5 py-2 bg-slate-900 text-white flex items-center justify-between gap-2 min-w-0">
                    <span className="text-[11px] sm:text-xs font-bold leading-snug min-w-0 flex-1">
                      {activeLaminationTab === "before"
                        ? "1/2 · Before: Original Laminated Certificate"
                        : "2/2 · After: Back Plastic Opened + SDM & Notary Stamps"}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => selectSlideTab("before")}
                        aria-label="Slide to Before Laminated photo"
                        className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${
                          activeLaminationTab === "before"
                            ? "bg-white/10 text-slate-400 border-white/10"
                            : "bg-white/20 text-white border-white/30 hover:bg-white/30"
                        }`}
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => selectSlideTab("after")}
                        aria-label="Slide to After Safely Stamped photo"
                        className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${
                          activeLaminationTab === "after"
                            ? "bg-white/10 text-slate-400 border-white/10"
                            : "bg-emerald-600 text-white border-emerald-400 hover:bg-emerald-500"
                        }`}
                      >
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Native Horizontal Touch-Swipe Carousel (Swipe Left <-> Right with Finger) */}
                  <div
                    ref={laminationSliderRef}
                    onScroll={handleSliderScroll}
                    style={{
                      WebkitOverflowScrolling: "touch",
                      scrollbarWidth: "none",
                      msOverflowStyle: "none",
                    }}
                    className="flex w-full overflow-x-auto snap-x snap-mandatory scroll-smooth select-none [&::-webkit-scrollbar]:hidden"
                  >
                    {/* Slide 1: BEFORE (Laminated) */}
                    <figure className="w-full shrink-0 snap-center flex flex-col items-center justify-center p-2 sm:p-3 box-border">
                      <img
                        src={LAMINATION_BEFORE_IMAGE}
                        alt="Fatima Global Lamination Removal Lightbox - Enlarged Slide 1 showing original laminated Indian degree certificate before safe film peeling"
                        title="Slide 1: Before Lamination Removal (Original Laminated Certificate)"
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

                    {/* Slide 2: AFTER (Safely Stamped) */}
                    <figure className="w-full shrink-0 snap-center flex flex-col items-center justify-center p-2 sm:p-3 box-border">
                      <img
                        src={LAMINATION_AFTER_IMAGE}
                        alt="Fatima Global Lamination Removal Lightbox - Enlarged Slide 2 showing safely delaminated certificate reverse with Delhi SDM and Notary stamps"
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

                  {/* Interactive Slide Dots Indicator */}
                  <div className="pb-2.5 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => selectSlideTab("before")}
                      aria-label="Go to Slide 1 Before"
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeLaminationTab === "before"
                          ? "w-6 bg-amber-400"
                          : "w-2 bg-slate-600"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => selectSlideTab("after")}
                      aria-label="Go to Slide 2 After"
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeLaminationTab === "after"
                          ? "w-6 bg-emerald-400"
                          : "w-2 bg-slate-600"
                      }`}
                    />
                  </div>
                </div>
              )}

              {/* 3 Short, Easy-to-Read SEO Reassurance Lines (Guaranteed Zero Horizontal Clipping) */}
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

                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsLaminationPopupOpen(false);
                      onNavigate("/guides/remove-lamination");
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A192F] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Open Full Sub-Page Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (isEmbedded) {
    return (
      <div
        id="document-safety-protocol"
        className={`w-full scroll-mt-24 ${className}`}
      >
        {content}
      </div>
    );
  }

  return (
    <section
      id="document-safety-protocol"
      className={`py-7 sm:py-12 bg-slate-50 border-b border-slate-200 overflow-x-hidden scroll-mt-20 ${className}`}
    >
      {content}
    </section>
  );
};
