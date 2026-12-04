import React, { useState, useRef, useEffect, useCallback } from "react";
import { getWhatsAppUrl } from "../config/business";
import { useImagePopupHistory } from "../utils/modalHistory";
import type { EvidenceSample } from "../data/realProofSamples";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SampleImageFallback } from "./SampleImageFallback";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  X,
  ZoomIn,
} from "lucide-react";

const FilmstripThumbImage: React.FC<{
  src: string;
  alt: string;
}> = ({ src, alt }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return <SampleImageFallback variant="thumbnail" sampleTitle={alt} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      width={120}
      height={160}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="w-full h-full object-cover"
    />
  );
};

interface RealProofLightboxModalProps {
  isOpen: boolean;
  samples: EvidenceSample[];
  initialIndex: number;
  initialPageIndex?: number;
  historyKey: string;
  onClose: () => void;
}

export const RealProofLightboxModal: React.FC<RealProofLightboxModalProps> = ({
  isOpen,
  samples,
  initialIndex,
  initialPageIndex = 0,
  historyKey,
  onClose,
}) => {
  const safeInitialIndex =
    samples.length > 0
      ? Math.max(0, Math.min(initialIndex, samples.length - 1))
      : 0;

  const [activeIndex, setActiveIndex] = useState<number>(safeInitialIndex);
  const [activePageIndex, setActivePageIndex] =
    useState<number>(initialPageIndex);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [retryNonce, setRetryNonce] = useState<number>(0);
  const [dragOffsetX, setDragOffsetX] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const viewerScrollRef = useRef<HTMLDivElement | null>(null);
  const modalBodyScrollRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStartRef = useRef<{
    x: number;
    y: number;
    lockedAxis: "x" | "y" | null;
  } | null>(null);
  const suppressClickRef = useRef<boolean>(false);

  const total = samples.length;
  const activeSample = samples[activeIndex] ?? samples[0];

  // Sync starting slide whenever modal opens or initialIndex changes
  useEffect(() => {
    if (isOpen) {
      setActiveIndex(safeInitialIndex);
      setActivePageIndex(initialPageIndex);
      setIsZoomed(false);
      setHasError(false);
      setRetryNonce(0);
      setDragOffsetX(0);
      setIsDragging(false);
      if (viewerScrollRef.current) viewerScrollRef.current.scrollTo(0, 0);
      if (modalBodyScrollRef.current) modalBodyScrollRef.current.scrollTo(0, 0);
    }
  }, [isOpen, safeInitialIndex, initialPageIndex]);

  const handleClose = useCallback(() => {
    setIsZoomed(false);
    setDragOffsetX(0);
    setIsDragging(false);
    onClose();
  }, [onClose]);

  useImagePopupHistory(isOpen, handleClose, historyKey);

  const goToIndex = useCallback(
    (nextIdx: number) => {
      if (total === 0) return;
      const wrapped = ((nextIdx % total) + total) % total;
      setActiveIndex(wrapped);
      setActivePageIndex(0);
      setIsZoomed(false);
      setDragOffsetX(0);
      setIsDragging(false);
      if (viewerScrollRef.current) viewerScrollRef.current.scrollTo(0, 0);
    },
    [total]
  );

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    goToIndex(activeIndex - 1);
  }, [activeIndex, goToIndex, total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    goToIndex(activeIndex + 1);
  }, [activeIndex, goToIndex, total]);

  // Keyboard slide navigation (ArrowLeft / ArrowRight); Escape & body scroll lock are managed by useImagePopupHistory
  useEffect(() => {
    if (!isOpen || total <= 1) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, total, goNext, goPrev]);

  // Preload adjacent proof images for zero-latency swiping
  useEffect(() => {
    if (!isOpen || total <= 1 || typeof window === "undefined") return;
    const prevSample = samples[(activeIndex - 1 + total) % total];
    const nextSample = samples[(activeIndex + 1) % total];
    [prevSample?.image, nextSample?.image].forEach((src) => {
      if (src) {
        const img = new window.Image();
        img.src = src;
      }
    });
  }, [isOpen, activeIndex, samples, total]);

  // Keep the active thumbnail centered in the filmstrip
  useEffect(() => {
    if (!isOpen) return;
    const thumb = thumbRefs.current[activeIndex];
    if (thumb && typeof thumb.scrollIntoView === "function") {
      thumb.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [isOpen, activeIndex]);

  const handleToggleZoom = useCallback(() => {
    if (suppressClickRef.current || hasError) return;
    setIsZoomed((prev) => {
      const next = !prev;
      if (!next && viewerScrollRef.current) {
        viewerScrollRef.current.scrollTo(0, 0);
      }
      return next;
    });
  }, [hasError]);

  const activeImageSrc =
    activeSample?.additionalPages &&
    activeSample.additionalPages[activePageIndex]?.image
      ? activeSample.additionalPages[activePageIndex].image
      : activeSample?.image ?? "";

  // Reset image error state whenever user switches proof slides or pages
  useEffect(() => {
    setHasError(false);
    setRetryNonce(0);
  }, [activeSample?.id, activeImageSrc]);

  const handleRetryImage = useCallback(() => {
    setHasError(false);
    setRetryNonce((prev) => prev + 1);
  }, []);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isZoomed || total <= 1 || e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const touch = e.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      lockedAxis: null,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    if (!start || isZoomed || total <= 1 || e.touches.length !== 1) return;

    const touch = e.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (!start.lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      start.lockedAxis = Math.abs(dx) > Math.abs(dy) * 1.15 ? "x" : "y";
    }

    if (start.lockedAxis === "x") {
      setIsDragging(true);
      const clamped = Math.max(-110, Math.min(110, dx * 0.65));
      setDragOffsetX(clamped);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.lockedAxis !== "x" || isZoomed || total <= 1) {
      setIsDragging(false);
      setDragOffsetX(0);
      return;
    }

    const touch = e.changedTouches[0];
    const dx = touch ? touch.clientX - start.x : 0;

    setIsDragging(false);
    setDragOffsetX(0);

    if (Math.abs(dx) >= 44) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 260);
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  if (!isOpen || !activeSample) return null;

  const effectiveImageSrc =
    retryNonce > 0
      ? `${activeImageSrc}${activeImageSrc.includes("?") ? "&" : "?"}retry=${retryNonce}`
      : activeImageSrc;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${activeSample.title} (${activeIndex + 1} of ${total})`}
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-2xl max-w-5xl w-full max-h-[93vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-4 sm:px-6 py-3 sm:py-3.5 border-b border-slate-200 flex items-start justify-between gap-3 bg-slate-50 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold">
              {total > 1 && (
                <span className="text-[#0F766E] tabular-nums">
                  Real Proof {activeIndex + 1} of {total}
                </span>
              )}
              {total > 1 && (
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
              )}
              <span className="text-amber-800">{activeSample.badge}</span>
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-[#0B2545] font-display leading-snug mt-0.5">
              {activeSample.title}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleZoom}
              disabled={hasError}
              className={`min-h-[38px] px-2.5 py-1.5 text-[11px] sm:text-xs font-bold border rounded-lg inline-flex items-center gap-1 transition-colors ${
                hasError
                  ? "text-slate-400 bg-slate-100 border-slate-200 cursor-not-allowed"
                  : "text-[#0B2545] bg-white hover:bg-slate-100 border-slate-300 cursor-pointer"
              }`}
            >
              <ZoomIn
                className={`w-3.5 h-3.5 shrink-0 ${
                  hasError ? "text-slate-400" : "text-teal-700"
                }`}
              />
              <span className="whitespace-nowrap">
                {isZoomed ? "Fit Screen" : "Zoom 2x"}
              </span>
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              aria-label="Close specimen view"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Multi-Page Toggle Bar (for multi-page chains like UAE MOFA + Indian Chain) */}
        {activeSample.additionalPages &&
          activeSample.additionalPages.length > 1 && (
            <div className="px-4 sm:px-6 py-2 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center gap-2 shrink-0">
              <span className="text-[11px] font-bold text-slate-700 mr-1 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-teal-700" />
                <span>Select Page:</span>
              </span>
              {activeSample.additionalPages.map((page, idx) => (
                <button
                  key={page.label}
                  type="button"
                  onClick={() => {
                    setActivePageIndex(idx);
                    setIsZoomed(false);
                    if (viewerScrollRef.current) {
                      viewerScrollRef.current.scrollTo(0, 0);
                    }
                  }}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all cursor-pointer ${
                    activePageIndex === idx
                      ? "bg-[#0B2545] text-white shadow-2xs"
                      : "bg-white text-slate-700 hover:bg-slate-200 border border-slate-300"
                  }`}
                >
                  {page.label}
                </button>
              ))}
            </div>
          )}

        {/* Scrollable Modal Body */}
        <div
          ref={modalBodyScrollRef}
          className="flex-1 min-h-0 overflow-y-auto p-3.5 sm:p-5"
        >
          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-4 sm:gap-6 items-start">
            {/* Left / Top: Swipeable High-Res Proof Stage + Thumbnail Filmstrip */}
            <div className="w-full lg:col-span-7 space-y-2.5 min-w-0">
              <div className="bg-slate-100 rounded-xl border border-slate-200/90 overflow-hidden">
                <div
                  className="relative"
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  <div
                    ref={viewerScrollRef}
                    onClick={handleToggleZoom}
                    className={`w-full p-2 sm:p-3 flex items-center justify-center select-none ${
                      hasError
                        ? "overflow-hidden cursor-default"
                        : isZoomed
                        ? "overflow-auto max-h-[60vh] items-start justify-start cursor-zoom-out"
                        : "overflow-hidden cursor-zoom-in"
                    }`}
                  >
                    <div
                      style={
                        !isZoomed && dragOffsetX !== 0
                          ? { transform: `translateX(${dragOffsetX}px)` }
                          : undefined
                      }
                      className={`${
                        isZoomed && !hasError
                          ? "w-[200%] max-w-none"
                          : "w-full flex items-center justify-center"
                      } ${
                        isDragging
                          ? "transition-none"
                          : "transition-transform duration-200 ease-out"
                      }`}
                    >
                      {hasError ? (
                        <SampleImageFallback
                          variant="modal"
                          sampleTitle={activeSample.title}
                          onRetry={handleRetryImage}
                        />
                      ) : (
                        <img
                          key={`${activeSample.id}-${effectiveImageSrc}`}
                          src={effectiveImageSrc}
                          alt={`Fatima Global Verified Attestation Proof - Full-resolution inspection of ${activeSample.title} (${activeSample.privacyLabel})`}
                          width={800}
                          height={1067}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          draggable={false}
                          onError={() => {
                            setIsZoomed(false);
                            setHasError(true);
                          }}
                          className={`block rounded-lg border border-slate-200 bg-white shadow-2xs ${
                            isZoomed
                              ? "w-full h-auto"
                              : "w-full h-auto max-h-[44vh] sm:max-h-[56vh] object-contain"
                          }`}
                        />
                      )}
                    </div>
                  </div>

                  {/* Floating Prev / Next Controls (hidden while zoomed in 2x so reading is unobstructed) */}
                  {total > 1 && !isZoomed && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          goPrev();
                        }}
                        aria-label="Previous real proof"
                        className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0A192F]/80 hover:bg-[#0F766E] active:scale-95 text-white border border-white/20 shadow-md inline-flex items-center justify-center transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          goNext();
                        }}
                        aria-label="Next real proof"
                        className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0A192F]/80 hover:bg-[#0F766E] active:scale-95 text-white border border-white/20 shadow-md inline-flex items-center justify-center transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Dark Caption & Swipe Guidance Bar */}
                <div className="px-3 py-2 bg-slate-900 text-white text-[11px] flex items-center justify-between gap-2">
                  <span className="font-medium text-slate-200 truncate">
                    {isZoomed
                      ? "Drag to inspect seals • Tap to fit screen"
                      : total > 1
                      ? `Swipe left/right to view all ${total} real proofs`
                      : activeSample.privacyLabel}
                  </span>
                  {hasError ? (
                    <button
                      type="button"
                      onClick={handleRetryImage}
                      className="text-teal-300 font-bold shrink-0 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                    >
                      Retry Image
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleToggleZoom}
                      className="text-teal-300 font-bold shrink-0 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                    >
                      {isZoomed ? "Reset Zoom" : "Zoom In +"}
                    </button>
                  )}
                </div>
              </div>

              {/* Interactive Thumbnail Filmstrip for One-Tap Switching Across All Real Proofs */}
              {total > 1 && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 px-0.5">
                    <span className="font-semibold text-slate-700">
                      All Real Proofs ({activeIndex + 1}/{total})
                    </span>
                    <span className="text-slate-500">
                      Slide image or tap any proof below
                    </span>
                  </div>
                  <div
                    role="tablist"
                    aria-label="Select real proof specimen"
                    className="flex items-stretch gap-2 overflow-x-auto pb-1.5 pt-0.5 px-0.5 snap-x"
                  >
                    {samples.map((item, idx) => {
                      const isCurrent = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          ref={(el) => {
                            thumbRefs.current[idx] = el;
                          }}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          aria-label={`View proof ${idx + 1}: ${item.shortLabel}`}
                          onClick={() => goToIndex(idx)}
                          className={`group shrink-0 w-[86px] sm:w-[96px] rounded-lg border p-1 text-left transition-all cursor-pointer snap-center focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                            isCurrent
                              ? "border-[#0F766E] bg-teal-50/70 ring-2 ring-teal-500/25 shadow-2xs"
                              : "border-slate-200 bg-white hover:border-slate-300 opacity-80 hover:opacity-100"
                          }`}
                        >
                          <div className="w-full h-11 sm:h-12 rounded bg-slate-100 overflow-hidden flex items-center justify-center">
                            <FilmstripThumbImage
                              src={item.image}
                              alt={item.shortLabel}
                            />
                          </div>
                          <span
                            className={`mt-1 block text-[10px] font-bold leading-tight truncate ${
                              isCurrent ? "text-[#0F766E]" : "text-slate-700"
                            }`}
                          >
                            {item.shortLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right / Bottom: Synchronized Details for Currently Active Proof */}
            <div className="w-full lg:col-span-5 space-y-3.5 text-xs sm:text-sm text-slate-700 min-w-0">
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#0B2545] font-display text-sm sm:text-base">
                  Verification Scope &amp; Route
                </h4>
                <p className="text-slate-600 leading-relaxed text-xs">
                  {activeSample.description}
                </p>
                <p className="text-[11.5px] font-semibold text-[#0F766E] pt-0.5">
                  Valid for: {activeSample.destinationOrUse}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2">
                <span className="font-bold text-[#0B2545] text-[11.5px] block">
                  Authenticity &amp; Privacy Markers Shown
                </span>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {activeSample.elementsVerified.map((elem, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                      <span>{elem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(activeSample.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-xl shadow-xs transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>Send Scan for Pre-Check</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
