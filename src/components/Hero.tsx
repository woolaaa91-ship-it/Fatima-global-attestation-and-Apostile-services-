import React, { useState, useCallback, useRef, useEffect } from "react";
import { getWhatsAppUrl } from "../config/business";
import {
  scrollToSectionById,
  getStickyHeaderHeight,
  suppressNextPopupScrollRestore,
} from "../utils/modalHistory";
import {
  ShieldCheck,
  FileText,
  ZoomIn,
  ArrowRight,
  ChevronRight,
  CalendarClock,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { trackWhatsAppClick } from "../utils/analytics";
import Image from "next/image";
import { LiveActivityBadge } from "./LiveActivityBadge";
import { EVIDENCE_SAMPLES } from "../data/realProofSamples";
import { RealProofLightboxModal } from "./RealProofLightboxModal";
import { SampleImageFallback } from "./SampleImageFallback";
import { HeroApostilleArtwork } from "./HeroApostilleArtwork";
import { BookPriorityCallModal } from "./BookPriorityCallModal";

interface HeroProps {
  onExploreServices: () => void;
  onRequestQuote: () => void;
}

const HERO_MICRO_PROOFS = [
  "Free WhatsApp scan audit before you ever courier originals",
  "CCTV unboxing video recorded at our Mayur Vihar, New Delhi desk",
  "Same-day Delhi NCR pickup · Insured BlueDart / DTDC Pan-India",
  "Stage-by-stage WhatsApp photo proof (HRD → MEA → Embassy)",
  "Official ₹50 MEA govt fee itemized clearly — zero hidden charges",
] as const;

export const Hero: React.FC<HeroProps> = React.memo(({ onRequestQuote }) => {
  const [isSpecimenModalOpen, setIsSpecimenModalOpen] = useState(false);
  const [isPriorityCallOpen, setIsPriorityCallOpen] = useState(false);
  const [hasSpecimenImgError, setHasSpecimenImgError] = useState(false);
  const [activeIndicatorDot, setActiveIndicatorDot] = useState<number>(0);
  const [isMicroProofPaused, setIsMicroProofPaused] = useState<boolean>(false);

  const TOTAL_INDICATOR_DOTS = HERO_MICRO_PROOFS.length;

  const specimenCardRef = useRef<HTMLDivElement | null>(null);
  const specimenCaptionBarRef = useRef<HTMLDivElement | null>(null);
  const isSpecimenModalOpenRef = useRef<boolean>(false);
  const closeScrollTimerRef = useRef<number | null>(null);
  const closeScrollRafRef = useRef<number | null>(null);
  const detachScrollInterruptRef = useRef<(() => void) | null>(null);

  const cancelPendingPostCloseScroll = useCallback(() => {
    if (closeScrollTimerRef.current !== null) {
      window.clearTimeout(closeScrollTimerRef.current);
      closeScrollTimerRef.current = null;
    }
    if (closeScrollRafRef.current !== null) {
      window.cancelAnimationFrame(closeScrollRafRef.current);
      closeScrollRafRef.current = null;
    }
    if (detachScrollInterruptRef.current) {
      detachScrollInterruptRef.current();
      detachScrollInterruptRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cancelPendingPostCloseScroll();
    };
  }, [cancelPendingPostCloseScroll]);

  // Calm auto-cycling risk-reversal micro-proofs below the primary Hero CTA (pauses on hover, focus, or manual tap)
  useEffect(() => {
    if (typeof window === "undefined" || isMicroProofPaused) return;
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndicatorDot((prev) => (prev + 1) % TOTAL_INDICATOR_DOTS);
    }, 3600);

    return () => window.clearInterval(timer);
  }, [isMicroProofPaused, TOTAL_INDICATOR_DOTS]);

  const handleOpenSpecimenModal = useCallback(() => {
    cancelPendingPostCloseScroll();
    isSpecimenModalOpenRef.current = true;
    setIsSpecimenModalOpen(true);
  }, [cancelPendingPostCloseScroll]);

  const handleCloseSpecimenModal = useCallback(() => {
    if (!isSpecimenModalOpenRef.current) {
      setIsSpecimenModalOpen(false);
      return;
    }

    isSpecimenModalOpenRef.current = false;
    cancelPendingPostCloseScroll();

    // Prevent useImagePopupHistory cleanup from snapping back during our calm post-close glide
    suppressNextPopupScrollRestore(1800);
    setIsSpecimenModalOpen(false);

    if (typeof window === "undefined") return;

    const startSilkyGlideTo = (targetY: number) => {
      const startY =
        window.scrollY ??
        window.pageYOffset ??
        document.documentElement.scrollTop ??
        0;
      const maxScrollY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const clampedTargetY = Math.max(0, Math.min(targetY, maxScrollY));
      const delta = clampedTargetY - startY;

      // Skip micro-adjustments so the page stays completely still if already aligned
      if (Math.abs(delta) < 12) return;

      const prefersReducedMotion =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion) {
        window.scrollTo({ top: clampedTargetY, left: 0, behavior: "auto" });
        return;
      }

      // Distance-scaled calm duration (650ms–1000ms) with 0 initial & 0 ending velocity (easeInOutCubic)
      // Eliminates the startling jolt of native browser smooth scrolling right after closing a modal.
      const durationMs = Math.min(
        1000,
        Math.max(650, Math.round(Math.abs(delta) * 1.45))
      );
      const startTime = performance.now();

      const onUserInterrupt = () => {
        cancelPendingPostCloseScroll();
      };
      const onUserKeyInterrupt = (e: KeyboardEvent) => {
        if (
          e.key === "ArrowDown" ||
          e.key === "ArrowUp" ||
          e.key === "PageDown" ||
          e.key === "PageUp" ||
          e.key === "Home" ||
          e.key === "End" ||
          e.key === " "
        ) {
          cancelPendingPostCloseScroll();
        }
      };

      window.addEventListener("touchstart", onUserInterrupt, { passive: true });
      window.addEventListener("wheel", onUserInterrupt, { passive: true });
      window.addEventListener("pointerdown", onUserInterrupt, { passive: true });
      window.addEventListener("keydown", onUserKeyInterrupt, { passive: true });

      detachScrollInterruptRef.current = () => {
        window.removeEventListener("touchstart", onUserInterrupt);
        window.removeEventListener("wheel", onUserInterrupt);
        window.removeEventListener("pointerdown", onUserInterrupt);
        window.removeEventListener("keydown", onUserKeyInterrupt);
      };

      const easeInOutCubic = (t: number): number =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const step = (now: number) => {
        if (isSpecimenModalOpenRef.current) {
          cancelPendingPostCloseScroll();
          return;
        }

        const elapsed = now - startTime;
        const progress = Math.min(1, Math.max(0, elapsed / durationMs));
        const eased = easeInOutCubic(progress);
        const nextY = startY + delta * eased;

        try {
          window.scrollTo({
            top: nextY,
            left: 0,
            behavior: "instant" as ScrollBehavior,
          });
        } catch {
          window.scrollTo(0, nextY);
        }

        if (progress < 1) {
          closeScrollRafRef.current = window.requestAnimationFrame(step);
        } else {
          closeScrollRafRef.current = null;
          if (detachScrollInterruptRef.current) {
            detachScrollInterruptRef.current();
            detachScrollInterruptRef.current = null;
          }
        }
      };

      closeScrollRafRef.current = window.requestAnimationFrame(step);
    };

    const performPostCloseGlide = (retriesLeft: number) => {
      if (isSpecimenModalOpenRef.current) return;

      if (
        typeof document !== "undefined" &&
        document.body.style.overflow === "hidden" &&
        retriesLeft > 0
      ) {
        closeScrollRafRef.current = window.requestAnimationFrame(() =>
          performPostCloseGlide(retriesLeft - 1)
        );
        return;
      }

      const headerHeight = getStickyHeaderHeight();
      const isStackedViewport = window.innerWidth < 1024;

      const captionEl = specimenCaptionBarRef.current;
      const cardEl = specimenCardRef.current;

      let targetY: number | null = null;

      if (isStackedViewport && captionEl) {
        // Mobile/Tablet: keep ~48px of the bottom specimen seal peeking above the dark caption bar
        // so Verification Scope & Route, Authenticity Markers, and both CTAs sit cleanly on screen.
        const captionRect = captionEl.getBoundingClientRect();
        targetY = Math.max(
          0,
          Math.round(window.scrollY + captionRect.top - (headerHeight + 48))
        );
      } else if (cardEl) {
        // Desktop side-by-side layout: smoothly center the specimen card below the sticky header.
        const cardRect = cardEl.getBoundingClientRect();
        const availableHeight = Math.max(0, window.innerHeight - headerHeight);
        const centeredTop =
          cardRect.height < availableHeight
            ? headerHeight + (availableHeight - cardRect.height) / 2
            : headerHeight + 16;
        targetY = Math.max(
          0,
          Math.round(window.scrollY + cardRect.top - centeredTop)
        );
      }

      if (targetY !== null) {
        startSilkyGlideTo(targetY);
      }
    };

    // Give the eye a natural 180ms breath to re-orient after the lightbox closes,
    // then begin the soft zero-velocity cubic glide.
    closeScrollTimerRef.current = window.setTimeout(() => {
      closeScrollTimerRef.current = null;
      closeScrollRafRef.current = window.requestAnimationFrame(() => {
        closeScrollRafRef.current = null;
        performPostCloseGlide(6);
      });
    }, 180);
  }, [cancelPendingPostCloseScroll]);

  const handleOpenPriorityCallModal = useCallback(() => {
    setIsPriorityCallOpen(true);
  }, []);

  const handleClosePriorityCallModal = useCallback(() => {
    setIsPriorityCallOpen(false);
  }, []);

  const handleFindRouteClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!scrollToSectionById("route-finder", "smooth")) {
      onRequestQuote();
    }
  };

  const handleCheckSafetyClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSectionById("document-safety-protocol", "smooth", { pushHash: true });
  };

  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-200/80">
      {/* UPPER HERO SHOWCASE ZONE — Clean Luminous Sky-to-White Gradient Stage (Always Daylight Light Mode) */}
      <div className="fga-hero-light-zone relative overflow-hidden bg-gradient-to-b from-[#DCECFB] via-[#EEF6FD] to-[#FFFFFF]">
        <div className="relative z-10 max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-3 sm:pb-5 box-border">
          {/* Responsive Editorial Grid matching exact screenshot proportions:
              - Mobile: Top Pill -> H1 -> Full-Width Gold Tagline Pill -> Side-by-Side Paragraph (Left) & Seamless Vertical Illustration (Right)
              - Desktop: Left 7 cols (Pill + H1 + Tagline + Paragraph), Right 5 cols (Seamless Vertical Illustration) */}
          <div className="grid grid-cols-12 gap-x-2 gap-y-2.5 sm:gap-x-6 lg:gap-x-8 sm:gap-y-3 items-center">
            {/* 1. Top White Service Category Pill — Compact box & refined smaller text, exact sequence */}
            <div className="col-span-12 sm:col-span-7 sm:col-start-1 sm:row-start-1 min-w-0">
              <div className="fga-hero-pill w-full sm:w-fit flex flex-wrap items-center justify-center sm:justify-start gap-x-1.5 gap-y-0.5 px-3 sm:px-4 py-1.5 rounded-full bg-white/95 border border-[#D8E5F2] shadow-[0_2px_10px_-4px_rgba(11,37,69,0.08)] text-[9.4px] min-[375px]:text-[10px] min-[405px]:text-[10.4px] sm:text-[10.8px] font-extrabold tracking-[0.025em] sm:tracking-[0.05em] text-[#0B2545] uppercase leading-[1.35] text-center sm:text-left">
                <span className="whitespace-nowrap">Apostille</span>
                <span className="fga-hero-dot text-[#D49B27]" aria-hidden="true">•</span>
                <span className="whitespace-nowrap">Attestation</span>
                <span className="fga-hero-dot text-[#D49B27]" aria-hidden="true">•</span>
                <span className="whitespace-nowrap">Embassy Legalisation</span>
                <span className="fga-hero-dot text-[#D49B27]" aria-hidden="true">•</span>
                <span className="whitespace-nowrap">Document Translation</span>
              </div>
            </div>

            {/* 2. Headline (H1) — Exact screenshot bold serif hierarchy */}
            <div className="col-span-12 sm:col-span-7 sm:col-start-1 sm:row-start-2 min-w-0">
              <h1 className="text-[clamp(1.62rem,1.15rem+2.5vw,2.95rem)] font-extrabold text-[#0B2545] tracking-[-0.02em] leading-[1.1] font-serif [text-wrap:balance] break-normal hyphens-none">
                Attestation &amp; Apostille Services in India
              </h1>
            </div>

            {/* 3. Signature Gold-Accented Tagline Pill — Exact screenshot pill box & bold text size */}
            <div className="col-span-12 sm:col-span-7 sm:col-start-1 sm:row-start-3 min-w-0">
              <div className="fga-hero-tagline w-full sm:w-fit flex sm:inline-flex items-center gap-2.5 sm:gap-3 px-4 sm:px-5 py-2.5 sm:py-2.5 rounded-full bg-[#FAFBFD]/95 border-[1.5px] border-[#DFB04B] shadow-[0_2px_10px_-4px_rgba(223,176,75,0.28)] max-w-full box-border">
                <svg
                  className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#D89B22] shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
                </svg>
                <span className="text-[13.5px] min-[375px]:text-[14.5px] min-[405px]:text-[15.2px] sm:text-[16px] font-extrabold tracking-[0.045em] sm:tracking-[0.07em] text-[#0B2545] uppercase font-sans leading-[1.3] text-left break-normal">
                  YOUR DOCUMENTS, READY FOR THE WORLD
                </span>
              </div>
            </div>

            {/* 4. Subtext Paragraph — Side-by-side LEFT on mobile matching screenshot */}
            <div className="col-span-7 sm:col-span-7 sm:col-start-1 sm:row-start-4 min-w-0 pr-0.5 sm:pr-2">
              <p className="fga-hero-desc text-[13.2px] min-[375px]:text-[14px] min-[405px]:text-[14.5px] sm:text-[16.5px] text-[#2B3B4E] leading-[1.46] sm:leading-[1.6] font-normal min-w-0 break-normal hyphens-none max-w-xl m-0">
                Professional assistance with apostille, document attestation, translation and embassy legalization for personal, educational and business documents.
              </p>
            </div>

            {/* 5. Original Seamless Side Illustration (Globe, Aeroplane, Big Ben, Passport & Apostille) */}
            <div className="col-span-5 sm:col-span-5 sm:col-start-8 sm:row-start-1 sm:row-span-4 flex justify-end items-center min-w-0 -mr-2 sm:mr-0">
              <div className="w-full max-w-[162px] min-[375px]:max-w-[172px] min-[405px]:max-w-[186px] sm:max-w-[330px] lg:max-w-[370px] select-none pointer-events-none">
                <HeroApostilleArtwork
                  alt="Fatima Global MEA Apostille & Attestation - Globe, Aeroplane, Landmarks, Passport, and Ministry of External Affairs Apostille Certificate"
                />
              </div>
            </div>
          </div>

          {/* 6. Focused Conversion Action Row: Primary Route Checker + Auto-Sliding Dots + Document Safety Pill + Green WhatsApp */}
          <div className="mt-2.5 sm:mt-5 relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-3 items-start lg:items-center">
            {/* Primary Focal CTA: Check Document Route Now (Full text visible on all mobile screens + 5 auto-sliding indicator dots directly beneath) */}
            <div className="lg:col-span-5 w-full flex flex-col">
              <a
                href="#route-finder"
                onClick={handleFindRouteClick}
                className="fga-cta-subtle-glow w-full min-h-[54px] sm:min-h-[60px] flex items-center justify-between gap-2 sm:gap-3 px-3.5 sm:px-5 py-3 rounded-2xl bg-gradient-to-r from-[#061E3E] via-[#0B2F57] to-[#085A6C] hover:from-[#04152D] hover:to-[#064857] active:scale-[0.995] text-white border border-teal-300/50 transition-colors duration-300 motion-reduce:transition-none cursor-pointer select-none group box-border shadow-md"
              >
                <div className="relative z-10 flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                  <span className="w-8 h-8 min-[390px]:w-9 min-[390px]:h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 border border-white/30 flex items-center justify-center shrink-0" aria-hidden="true">
                    <FileText className="w-4 h-4 min-[390px]:w-4.5 min-[390px]:h-4.5 sm:w-5 sm:h-5 text-amber-300" aria-hidden="true" />
                  </span>
                  <span className="text-[14.2px] min-[360px]:text-[15px] min-[390px]:text-[16.2px] min-[415px]:text-[17.2px] sm:text-[18.5px] font-bold text-white font-serif tracking-tight leading-snug whitespace-nowrap antialiased">
                    Check Document Route Now
                  </span>
                </div>
                <ArrowRight className="fga-cta-arrow-nudge w-5 h-5 sm:w-5.5 sm:h-5.5 text-amber-300 motion-safe:group-hover:translate-x-1 transition-transform duration-200 motion-reduce:transition-none shrink-0" aria-hidden="true" />
              </a>

              {/* Interactive 5-Point Risk-Reversal Micro-Proof Strip directly beneath Check Document Route Now */}
              <div
                className="pt-2 pb-0.5 flex flex-col items-center gap-1.5"
                onMouseEnter={() => setIsMicroProofPaused(true)}
                onMouseLeave={() => setIsMicroProofPaused(false)}
                onFocus={() => setIsMicroProofPaused(true)}
                onBlur={() => setIsMicroProofPaused(false)}
              >
                <p
                  id={`hero-micro-proof-${activeIndicatorDot}`}
                  role="tabpanel"
                  aria-live="off"
                  className="text-[11px] sm:text-[11.5px] font-semibold text-[#0B2545]/85 text-center leading-snug min-h-[18px] px-1 transition-opacity duration-300"
                >
                  <ShieldCheck
                    className="w-3.5 h-3.5 text-[#0F766E] inline-block align-[-2px] mr-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{HERO_MICRO_PROOFS[activeIndicatorDot]}</span>
                </p>

                <div
                  className="fga-hero-slide-dots flex items-center justify-center gap-2"
                  role="tablist"
                  aria-label="Document safety and process assurances"
                >
                  {HERO_MICRO_PROOFS.map((proofText, idx) => {
                    const isActive = idx === activeIndicatorDot;
                    return (
                      <button
                        key={proofText}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`hero-micro-proof-${idx}`}
                        aria-label={`Assurance ${idx + 1} of ${TOTAL_INDICATOR_DOTS}: ${proofText}`}
                        onClick={() => {
                          setActiveIndicatorDot(idx);
                          setIsMicroProofPaused(true);
                        }}
                        className={`h-2 rounded-full transition-all duration-500 ease-out cursor-pointer border-0 p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                          isActive
                            ? "fga-hero-dot-active w-6 bg-[#0F766E]"
                            : "fga-hero-dot-idle w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Secondary Row: Document Safety Pill (Exact Talk-to-Expert size & style) + Green WhatsApp Button */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-2.5 sm:gap-3 items-start">
              {/* Left: Compact Pill matching exact Talk-to-Expert box, icon circle, text size & caption below */}
              <div className="flex flex-col items-center w-full">
                <a
                  href="#document-safety-protocol"
                  onClick={handleCheckSafetyClick}
                  className="fga-hero-safety-btn w-full min-h-[46px] sm:min-h-[50px] flex items-center justify-between gap-1 sm:gap-2 px-2 min-[390px]:px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white hover:bg-[#F3FBF9] active:scale-[0.99] border-[1.5px] border-[#0F766E] hover:border-[#0B2545] text-[#0B2545] shadow-[0_4px_12px_-5px_rgba(15,118,110,0.22)] transition-all duration-200 cursor-pointer select-none group box-border"
                >
                  <span className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <span
                      className="fga-hero-safety-badge w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-8 sm:h-8 rounded-full bg-[#0F766E] text-white flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 min-[390px]:w-4 min-[390px]:h-4 sm:w-4.5 sm:h-4.5" aria-hidden="true" />
                    </span>
                    <span className="fga-hero-safety-title text-[11.2px] min-[375px]:text-[12.2px] min-[395px]:text-[12.8px] min-[410px]:text-[13.5px] sm:text-[15px] font-extrabold text-[#0B2545] tracking-[-0.015em] sm:tracking-normal whitespace-nowrap">
                      Document Safety
                    </span>
                  </span>
                  <ChevronRight className="fga-hero-safety-arrow w-4 h-4 text-[#0F766E] motion-safe:group-hover:translate-x-0.5 transition-transform shrink-0" aria-hidden="true" />
                </a>
                <span className="fga-hero-safety-caption block text-center text-[10.8px] min-[375px]:text-[11.5px] sm:text-[12.5px] font-semibold text-[#0B2545]/90 mt-1.5 leading-tight">
                  Zero-Risk Protocol
                </span>
              </div>

              {/* Right: High-Intent Green Chat on WhatsApp (Exact screenshot rounded-2xl height & text size) */}
              <a
                href={getWhatsAppUrl(
                  "Hello Fatima Global Attestation, I would like free guidance on my document attestation / apostille process."
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick(undefined, "Hero Chat on WhatsApp")}
                className="w-full min-h-[58px] sm:min-h-[60px] flex items-center justify-between gap-2 sm:gap-2.5 px-3 sm:px-5 py-2.5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] active:scale-[0.99] text-white shadow-[0_8px_20px_-6px_rgba(37,211,102,0.45)] transition-all duration-200 cursor-pointer select-none group box-border"
              >
                <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0" aria-hidden="true" />
                <span className="text-[13.2px] min-[375px]:text-[14px] min-[405px]:text-[14.8px] sm:text-[15.5px] font-extrabold leading-[1.2] text-center flex-1 sm:whitespace-nowrap">
                  Chat on WhatsApp
                </span>
                <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white/95 motion-safe:group-hover:translate-x-0.5 transition-transform shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* LOWER HERO TRUST BAR & SPECIMEN ZONE — Supports both Light Mode and Dark Mode seamlessly */}
      <div className="fga-hero-lower-zone relative bg-white">
        <div className="relative max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-2 sm:pt-3 pb-4 sm:pb-7 box-border">
          {/* Verified New Delhi Desk Bar — Cleanly visible above the Specimen card */}
          <div className="flex justify-center relative z-20 w-full">
            <LiveActivityBadge
              variant="light"
              className="!px-3 sm:!px-4 !py-1.5 !text-[10.2px] min-[375px]:!text-[11px] sm:!text-[13px] max-w-full"
            />
          </div>

        {/* Official MEA Hague Apostille • Authentic Document Specimen Section (Before Our Services) */}
        <div className="mt-2.5 sm:mt-4 relative z-20">
          <div
            ref={specimenCardRef}
            className="bg-white rounded-2xl border border-slate-200/95 shadow-sm overflow-hidden"
          >
            {/* Specimen Top Header */}
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 flex items-start justify-between gap-3 bg-slate-50/90">
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-teal-700 block">
                  Official MEA Hague Apostille • Authentic Document Specimen
                </span>
                <h2 className="text-sm sm:text-lg font-bold text-[#0B2545] font-display leading-snug mt-0.5 break-words">
                  Government of India MEA Hague Apostille on Degree Certificate
                </h2>
              </div>
              <button
                type="button"
                onClick={handleOpenSpecimenModal}
                className="px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-bold text-[#0B2545] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-2xs"
              >
                <ZoomIn className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
                <span>Zoom 2x</span>
              </button>
            </div>

            {/* Specimen Content Body */}
            <div className="p-3.5 sm:p-6">
              <div className="flex flex-col lg:grid lg:grid-cols-12 gap-4 sm:gap-6 items-start">
                {/* 1. Specimen Image Preview (tapping opens full specimen popup with 2x zoom & Back-button support) */}
                <div
                  onClick={handleOpenSpecimenModal}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOpenSpecimenModal();
                    }
                  }}
                  aria-label="Open Government of India MEA Hague Apostille on Degree Certificate specimen popup"
                  className="w-full lg:col-span-7 bg-slate-100 rounded-xl border border-slate-200/90 overflow-hidden cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                >
                  <div className="relative w-full p-2.5 sm:p-3 flex items-center justify-center bg-slate-100/80 overflow-hidden">
                    {hasSpecimenImgError ? (
                      <SampleImageFallback
                        variant="modal"
                        sampleTitle="Government of India MEA Hague Apostille on Degree Certificate"
                        className="!aspect-[720/520] !max-h-[340px] sm:!max-h-[420px] !min-h-[260px] !px-6"
                      />
                    ) : (
                      <Image
                        src="/assets/media/apostille_specimen_clean.webp"
                        alt="Fatima Global MEA Apostille Specimen - Government of India Hague Apostille Sticker Preview on Degree Certificate"
                        width={720}
                        height={520}
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        onError={() => setHasSpecimenImgError(true)}
                        className="block rounded-lg border border-slate-200 bg-white shadow-2xs w-full h-auto max-h-[340px] sm:max-h-[420px] object-contain motion-safe:group-hover:scale-[1.01] transition-all duration-200"
                      />
                    )}
                  </div>

                  {/* Bottom Caption Bar */}
                  <div
                    ref={specimenCaptionBarRef}
                    className="px-3 sm:px-4 py-2.5 bg-slate-900 text-white text-[11px] sm:text-xs flex items-center justify-between gap-2"
                  >
                    <span className="font-medium text-slate-200 min-w-0 break-words">
                      Tap to zoom &amp; slide through all {EVIDENCE_SAMPLES.length} real proofs
                    </span>
                    <span className="text-teal-300 font-bold shrink-0 underline underline-offset-2 whitespace-nowrap">
                      View Proofs →
                    </span>
                  </div>
                </div>

                {/* 2. Verification Scope & Route Details */}
                <div className="w-full lg:col-span-5 space-y-3.5 text-xs sm:text-sm text-slate-700">
                  <div className="space-y-1">
                    <h3 className="font-bold text-[#0B2545] font-display text-sm sm:text-base">
                      Verification Scope &amp; Route
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-xs sm:text-[13px]">
                      Original degree certificate authenticated with the Government of India MEA Hague Apostille sticker, official state administration authentication, red embossed seal, and MEA CPV Division Section Officer signature, valid across 120+ Hague member nations worldwide.
                    </p>
                  </div>

                  <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-1.5">
                    <span className="font-bold text-[#0B2545] text-[11px] uppercase tracking-wide block">
                      Authenticity Markers on this Specimen:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {[
                        "Government of India Ministry of External Affairs (MEA) Apostille Sticker",
                        "Red Notarial / Authentication Embossed Rosette Seal",
                        "Additional Secretary to Govt General Administration Dept Verification",
                        "MEA Section Officer (Attestation & CPV Division) Official Signature & Serial No.",
                      ].map((elem, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <ShieldCheck className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{elem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={getWhatsAppUrl("Hello Fatima Global Attestation, I want to send a scan of my document for a pre-submission audit.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-xl shadow-xs transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                      <span>Send Scan for Pre-Check</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleOpenPriorityCallModal}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold text-white bg-[#0B2545] hover:bg-[#061830] border border-[#D49B27]/80 rounded-xl shadow-xs transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B27]"
                    >
                      <CalendarClock className="w-4 h-4 text-[#F2C96B] shrink-0" aria-hidden="true" />
                      <span>Book a Priority Call</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Swipeable Full-Screen Real Proof Lightbox (Starts on Degree Apostille, slides across all real proofs) */}
      <RealProofLightboxModal
        isOpen={isSpecimenModalOpen}
        samples={EVIDENCE_SAMPLES}
        initialIndex={0}
        historyKey="hero-specimen-popup"
        onClose={handleCloseSpecimenModal}
      />

      {/* High-Intent Priority Callback Scheduler Modal */}
      <BookPriorityCallModal
        isOpen={isPriorityCallOpen}
        onClose={handleClosePriorityCallModal}
      />
    </section>
  );
});

Hero.displayName = "Hero";
export default Hero;
