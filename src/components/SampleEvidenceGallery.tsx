import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  ZoomIn,
  ShieldCheck,
  FileCheck2,
  Building2,
  Landmark,
  Stamp,
  Briefcase,
  Layers,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import {
  EVIDENCE_SAMPLES,
  type EvidenceSample,
} from "../data/realProofSamples";
import { RealProofLightboxModal } from "./RealProofLightboxModal";
import {
  StampScanMagnifierEasterEgg,
  useElementVisibility,
} from "./MicroEasterEggs";
import { SampleImageFallback } from "./SampleImageFallback";

export { EVIDENCE_SAMPLES };
export type { EvidenceSample };

interface BlurUpEvidenceImageProps {
  src: string;
  alt: string;
  sampleTitle?: string;
  className?: string;
  wrapperClassName?: string;
  width?: number;
  height?: number;
  eager?: boolean;
  onErrorStateChange?: (hasError: boolean) => void;
}

// Developer Note (public/assets/media/): Compress the 48 large PNGs (>1MB) in public/assets/media/ to WebP using an external tool (e.g., Squoosh/cwebp) and update paths for optimal LCP/Core Web Vitals.

/**
 * Non-blocking lazy-loaded specimen image with a smooth blur-up placeholder transition
 * and a branded fallback card when an image fails to load.
 * Preserves exact container width and height to guarantee zero Cumulative Layout Shift (CLS).
 */
const BlurUpEvidenceImage: React.FC<BlurUpEvidenceImageProps> = ({
  src,
  alt,
  sampleTitle,
  className = "",
  wrapperClassName = "",
  width,
  height,
  eager = false,
  onErrorStateChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const onErrorStateChangeRef = useRef(onErrorStateChange);
  onErrorStateChangeRef.current = onErrorStateChange;
  const [isInView, setIsInView] = useState<boolean>(eager);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    setIsLoaded(false);
    setHasError(false);
    onErrorStateChangeRef.current?.(false);
    if (eager) {
      setIsInView(true);
      return;
    }

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsInView(true);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "220px 0px", threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [src, eager]);

  useEffect(() => {
    if (!isInView) return;
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    } else if (img.complete && img.naturalWidth === 0 && Boolean(img.currentSrc)) {
      setHasError(true);
      setIsLoaded(true);
      onErrorStateChangeRef.current?.(true);
    }
  }, [isInView, src]);

  const handleImageError = () => {
    setHasError(true);
    setIsLoaded(true);
    onErrorStateChangeRef.current?.(true);
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${wrapperClassName}`}
    >
      {hasError ? (
        <SampleImageFallback variant="card" sampleTitle={sampleTitle} />
      ) : (
        <>
          {/* Blur-Up Document Shimmer Placeholder (fades out cleanly once image is decoded) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded bg-gradient-to-br from-slate-200 via-slate-100 to-teal-50/80 transition-opacity duration-500 ease-out motion-reduce:transition-none ${
              isLoaded ? "opacity-0" : "opacity-100 animate-pulse"
            }`}
          >
            <div className="absolute inset-3 flex flex-col justify-between opacity-50 blur-[1px]">
              <div className="space-y-1.5">
                <div className="h-2 w-2/3 rounded bg-slate-300/80" />
                <div className="h-1.5 w-1/2 rounded bg-slate-300/60" />
              </div>
              <div className="mx-auto h-12 w-12 rounded-full border-2 border-teal-600/20 bg-teal-100/40" />
              <div className="space-y-1">
                <div className="h-1.5 w-3/4 rounded bg-slate-300/70" />
                <div className="h-1.5 w-1/2 rounded bg-slate-300/50" />
              </div>
            </div>
          </div>

          <img
            ref={imgRef}
            src={isInView ? src : undefined}
            data-src={src}
            alt={alt || "Original MEA Apostille Stamp Sample — Fatima Global Attestation"}
            width={width || 800}
            height={height || 1067}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={eager ? "high" : "low"}
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoaded(true)}
            onError={handleImageError}
            className={`${className} transition-[opacity,filter,transform] duration-500 ease-out motion-reduce:transition-none ${
              isLoaded
                ? "opacity-100 blur-0 scale-100"
                : "opacity-0 blur-md scale-105"
            }`}
          />
          <noscript>
            <img
              src={src}
              alt={alt || "Original MEA Apostille Stamp Sample — Fatima Global Attestation"}
              width={width || 800}
              height={height || 1067}
              loading="lazy"
              decoding="async"
              className={className}
            />
          </noscript>
        </>
      )}
    </div>
  );
};

interface ProofCategoryTab {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PROOF_CATEGORY_TABS: ProofCategoryTab[] = [
  { id: "all", label: "All Samples", shortLabel: "All Proofs", icon: Layers },
  { id: "apostille", label: "MEA Apostille", shortLabel: "MEA Apostille", icon: FileCheck2 },
  { id: "mofa", label: "UAE MOFA & Embassy", shortLabel: "UAE MOFA", icon: Landmark },
  { id: "hrd", label: "State HRD", shortLabel: "State HRD", icon: Building2 },
  { id: "sdm", label: "SDM & Notary", shortLabel: "SDM & Notary", icon: Stamp },
  { id: "chamber", label: "Chamber (Commercial)", shortLabel: "Commercial", icon: Briefcase },
];

export const SampleEvidenceGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedSampleIndex, setSelectedSampleIndex] = useState<number | null>(
    null
  );
  const [modalInitialPageIndex, setModalInitialPageIndex] = useState<number>(0);
  const [failedSampleIds, setFailedSampleIds] = useState<Record<string, boolean>>({});
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
  const [canScrollRight, setCanScrollRight] = useState<boolean>(false);

  const tabStripRef = useRef<HTMLDivElement | null>(null);
  const cardsShelfRef = useRef<HTMLUListElement | null>(null);
  const tabButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const { ref: sectionObserveRef, isVisible: isGalleryVisible } =
    useElementVisibility<HTMLDivElement>(0.15);

  const handleSampleErrorChange = useCallback((sampleId: string, failed: boolean) => {
    setFailedSampleIds((prev) => {
      if (Boolean(prev[sampleId]) === failed) return prev;
      return { ...prev, [sampleId]: failed };
    });
  }, []);

  const filteredSamples =
    activeCategory === "all"
      ? EVIDENCE_SAMPLES
      : EVIDENCE_SAMPLES.filter((s) => s.category === activeCategory);

  const updateShelfScrollArrows = useCallback(() => {
    const shelf = cardsShelfRef.current;
    if (!shelf) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }
    const maxScroll = shelf.scrollWidth - shelf.clientWidth;
    setCanScrollLeft(shelf.scrollLeft > 12);
    setCanScrollRight(maxScroll - shelf.scrollLeft > 12);
  }, []);

  useEffect(() => {
    const shelf = cardsShelfRef.current;
    if (!shelf) return;
    shelf.scrollTo({ left: 0, behavior: "smooth" });
    const timer = window.setTimeout(updateShelfScrollArrows, 80);
    window.addEventListener("resize", updateShelfScrollArrows, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", updateShelfScrollArrows);
    };
  }, [activeCategory, updateShelfScrollArrows]);

  const handleSelectCategory = useCallback((categoryId: string) => {
    setActiveCategory(categoryId);
    // Smoothly auto-center the clicked tab inside the horizontal tab bar (without shifting vertical page scroll)
    window.requestAnimationFrame(() => {
      const strip = tabStripRef.current;
      const btn = tabButtonRefs.current[categoryId];
      if (!strip || !btn) return;
      const targetLeft =
        btn.offsetLeft - (strip.clientWidth - btn.clientWidth) / 2;
      strip.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    });
  }, []);

  const handleShelfStep = useCallback((direction: "prev" | "next") => {
    const shelf = cardsShelfRef.current;
    if (!shelf) return;
    const delta = Math.max(240, Math.round(shelf.clientWidth * 0.72));
    shelf.scrollBy({
      left: direction === "next" ? delta : -delta,
      behavior: "smooth",
    });
  }, []);

  const handleOpenModal = (sample: EvidenceSample, pageIndex = 0) => {
    const idx = filteredSamples.findIndex((item) => item.id === sample.id);
    setModalInitialPageIndex(pageIndex);
    setSelectedSampleIndex(idx >= 0 ? idx : 0);
  };

  const handleCloseModal = useCallback(() => {
    setSelectedSampleIndex(null);
  }, []);

  const previewThumbSamples = EVIDENCE_SAMPLES.slice(0, 3);
  const isSingleSampleView = filteredSamples.length === 1;

  return (
    <section
      id="proof-gallery"
      data-fga-hide-quick-enquiry="true"
      className="py-8 sm:py-12 bg-white border-b border-slate-200 overflow-x-clip scroll-mt-20"
    >
      <div
        ref={sectionObserveRef}
        className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8"
      >
        {/* Executive Branded Showcase Frame: Connected Click-to-Center Tabs + Swipeable Proof Shelf */}
        <div
          className="rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#081A33] via-[#0B2545] to-[#0D2E3F] border border-[#1E3A5F] shadow-xl overflow-hidden"
        >
          {/* 1. Compact Executive Header Band */}
          <div
            data-a11y-surface="dark"
            className="px-4 sm:px-7 pt-5 sm:pt-7 pb-4 text-center"
          >
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold tracking-[0.12em] text-[#5EEAD4] uppercase">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F5B82E] shrink-0" aria-hidden="true" />
              <span>Real Stamp &amp; Sticker Proof · Personal Details Protected</span>
            </div>
            <h2 className="mt-1.5 text-lg sm:text-2xl lg:text-[28px] font-extrabold text-white font-display tracking-tight leading-snug">
              Attestation &amp; Apostille Reference Samples
            </h2>
            <p className="mt-1.5 text-[11.5px] sm:text-[13px] text-slate-200/90 leading-relaxed max-w-2xl mx-auto">
              Select a stamp category below and slide through authentic government specimens—names, QR codes, serial numbers, and signatures are permanently masked for privacy.
            </p>
          </div>

          {/* 2. Connected Click-to-Center Category Tab Strip (Active Folder-Arch Connects Seamlessly Into Shelf Below) */}
          <div className="relative" data-a11y-surface="dark">
            <div
              ref={tabStripRef}
              role="tablist"
              aria-label="Filter verified document specimens by category"
              className="fga-horizontal-scroll flex items-end sm:justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 pt-1"
            >
              {PROOF_CATEGORY_TABS.map((tab) => {
                const IconComp = tab.icon;
                const isActive = activeCategory === tab.id;
                const count =
                  tab.id === "all"
                    ? EVIDENCE_SAMPLES.length
                    : EVIDENCE_SAMPLES.filter((s) => s.category === tab.id).length;

                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabButtonRefs.current[tab.id] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="proof-gallery-shelf-panel"
                    onClick={() => handleSelectCategory(tab.id)}
                    className={`group relative shrink-0 flex items-center gap-2 px-3 sm:px-3.5 transition-all duration-200 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] ${
                      isActive
                        ? "bg-[#10384A] text-white border-t-2 border-x-2 border-[#D49B27]/90 rounded-t-2xl pt-2.5 pb-3.5 -mb-[2px] z-20 shadow-[0_-8px_20px_-8px_rgba(212,155,39,0.35)]"
                        : "bg-white/[0.06] hover:bg-white/[0.12] text-slate-200/90 border border-white/10 rounded-xl py-2 mb-2 z-10"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#F5B82E]/20 text-[#F5B82E] border border-[#F5B82E]/40"
                          : "bg-white/10 text-teal-200 group-hover:text-white"
                      }`}
                    >
                      <IconComp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>

                    <span className="text-left leading-tight">
                      <span
                        className={`block text-[11px] sm:text-xs font-extrabold whitespace-nowrap ${
                          isActive ? "text-white" : "text-slate-100/90"
                        }`}
                      >
                        {tab.shortLabel}
                      </span>
                      <span
                        className={`block text-[9.5px] font-semibold mt-0.5 ${
                          isActive ? "text-[#5EEAD4]" : "text-slate-300/75"
                        }`}
                      >
                        {count} {count === 1 ? "sample" : "samples"}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            Showing {filteredSamples.length} verified specimen{" "}
            {filteredSamples.length === 1 ? "sample" : "samples"}.
          </p>

          {/* 3. Connected Specimen Tray & Horizontal Swipe Shelf */}
          <div
            id="proof-gallery-shelf-panel"
            role="tabpanel"
            className="relative z-10 bg-gradient-to-b from-[#10384A] via-[#0E3142] to-[#0A2237] border-t-2 border-[#D49B27]/65 pt-4 sm:pt-5 pb-4 sm:pb-6"
          >
            {/* Desktop Left / Right Glide Arrows (only shown when shelf overflows) */}
            {!isSingleSampleView && canScrollLeft && (
              <button
                type="button"
                onClick={() => handleShelfStep("prev")}
                aria-label="Slide previous document samples"
                className="hidden md:flex absolute left-2.5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#081A33]/92 hover:bg-[#081A33] text-white border border-[#D49B27]/60 shadow-lg items-center justify-center transition-all hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            {!isSingleSampleView && canScrollRight && (
              <button
                type="button"
                onClick={() => handleShelfStep("next")}
                aria-label="Slide next document samples"
                className="hidden md:flex absolute right-2.5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#081A33]/92 hover:bg-[#081A33] text-white border border-[#D49B27]/60 shadow-lg items-center justify-center transition-all hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {isSingleSampleView ? (
              /* Featured 1-Sample Executive Split Card (Zero awkward empty gap when a category has 1 flagship proof) */
              <div className="px-3.5 sm:px-6 max-w-4xl mx-auto">
                {filteredSamples.map((sample) => (
                  <article
                    key={sample.id}
                    className="bg-white rounded-2xl border border-white/25 shadow-lg overflow-hidden grid grid-cols-1 sm:grid-cols-[240px_1fr] md:grid-cols-[270px_1fr]"
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${sample.title} verified specimen`}
                      onClick={() => handleOpenModal(sample, 0)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleOpenModal(sample, 0);
                        }
                      }}
                      className="relative bg-slate-50 cursor-pointer overflow-hidden aspect-[4/4.3] sm:aspect-auto sm:min-h-[280px] border-b sm:border-b-0 sm:border-r border-slate-200 flex items-center justify-center p-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-inset"
                    >
                      <BlurUpEvidenceImage
                        src={sample.image}
                        alt={`Fatima Global Verified Attestation Proof - ${sample.title}`}
                        sampleTitle={sample.title}
                        width={600}
                        height={720}
                        eager={true}
                        wrapperClassName="w-full h-full rounded-lg border border-slate-200/80 bg-white"
                        className="w-full h-full object-contain group-hover:scale-[1.02]"
                        onErrorStateChange={(failed) =>
                          handleSampleErrorChange(sample.id, failed)
                        }
                      />
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#0B2545]/92 text-[9.5px] font-bold text-[#5EEAD4] shadow-xs pointer-events-none">
                        {sample.badge}
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 text-[10px] font-bold text-white bg-[#0B2545]/92 px-2 py-1 rounded-md shadow-xs pointer-events-none">
                        <ZoomIn className="w-3 h-3 text-[#5EEAD4]" aria-hidden="true" />
                        <span>Tap to Zoom</span>
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 flex flex-col justify-between gap-3 text-left bg-white text-[#0B2545]">
                      <div className="space-y-2">
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                          {sample.privacyLabel}
                        </span>
                        <h3
                          onClick={() => handleOpenModal(sample, 0)}
                          className="text-sm sm:text-base font-extrabold text-[#0B2545] hover:text-[#0F766E] font-display leading-snug cursor-pointer"
                        >
                          {sample.title}
                        </h3>
                        <p className="text-[11.5px] sm:text-xs font-semibold text-[#0F766E]">
                          {sample.destinationOrUse}
                        </p>
                        <ul className="space-y-1.5 pt-1 list-none m-0 p-0">
                          {sample.elementsVerified.slice(0, 3).map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-[11px] sm:text-xs text-slate-600 leading-snug"
                            >
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenModal(sample, 0)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2545] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors cursor-pointer"
                          data-a11y-surface="dark"
                        >
                          <ZoomIn className="w-3.5 h-3.5 text-[#5EEAD4]" aria-hidden="true" />
                          <span>
                            {sample.additionalPages && sample.additionalPages.length > 1
                              ? `Inspect All ${sample.additionalPages.length} Pages in HD`
                              : "Inspect Full-Screen Stamp"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              /* Horizontal Swipeable Document Specimen Shelf (Mobile: 1.5–1.7 cards visible for clear swipe cue; Desktop: 3–4 cards) */
              <ul
                ref={cardsShelfRef}
                onScroll={updateShelfScrollArrows}
                className="fga-horizontal-scroll flex items-stretch gap-3 sm:gap-4 snap-x snap-mandatory px-3.5 sm:px-6 pb-1 scroll-pl-3.5 sm:scroll-pl-6 list-none m-0"
              >
                {filteredSamples.map((sample, sampleIdx) => (
                  <li
                    key={sample.id}
                    className="w-[66vw] max-w-[232px] sm:w-[248px] sm:max-w-none lg:w-[268px] shrink-0 snap-start flex"
                  >
                    <article className="w-full bg-white rounded-2xl border border-white/25 hover:border-[#F5B82E]/80 shadow-md hover:shadow-xl transition-all duration-200 flex flex-col justify-between overflow-hidden group min-w-0">
                      {/* Sharp Document Thumbnail (PII permanently masked inside the image file itself) */}
                      <div
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${sample.title} verified specimen`}
                        className="relative bg-slate-50 cursor-pointer overflow-hidden aspect-[3/3.45] border-b border-slate-100 flex items-center justify-center p-1.5 sm:p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-inset"
                        onClick={() => handleOpenModal(sample, 0)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleOpenModal(sample, 0);
                          }
                        }}
                      >
                        <BlurUpEvidenceImage
                          src={sample.image}
                          alt={`Fatima Global Verified Attestation Proof - ${sample.title} (${sample.privacyLabel} gallery preview)`}
                          sampleTitle={sample.title}
                          width={600}
                          height={720}
                          eager={sampleIdx < 3}
                          wrapperClassName="w-full h-full rounded-lg border border-slate-200/70 bg-white"
                          className="w-full h-full object-contain group-hover:scale-[1.03]"
                          onErrorStateChange={(failed) =>
                            handleSampleErrorChange(sample.id, failed)
                          }
                        />

                        {/* Scroll-triggered Scanning Magnifier */}
                        {!failedSampleIds[sample.id] && (
                          <StampScanMagnifierEasterEgg
                            isGalleryVisible={isGalleryVisible}
                            staggerIndex={sampleIdx}
                          />
                        )}

                        {/* Top-Left Authority Stamp Badge */}
                        <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-[#0B2545]/92 text-[9px] sm:text-[10px] font-bold text-[#5EEAD4] shadow-xs truncate max-w-[86%] pointer-events-none">
                          {sample.badge}
                        </span>

                        {/* Bottom Privacy Pill + Zoom Indicator */}
                        <div className="absolute bottom-2 inset-x-2 flex items-center justify-between gap-1 pointer-events-none">
                          <span className="px-1.5 py-0.5 rounded bg-amber-950/88 text-[8px] sm:text-[9px] font-semibold text-amber-200 truncate">
                            Details Masked
                          </span>
                          <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-white bg-[#0B2545]/92 px-1.5 py-0.5 rounded shrink-0">
                            <ZoomIn aria-hidden="true" className="w-2.5 h-2.5 text-[#5EEAD4]" />
                            <span>Zoom</span>
                          </span>
                        </div>
                      </div>

                      {/* Crisp Document Details Card Body */}
                      <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between space-y-2 min-w-0 bg-white text-left">
                        <div className="space-y-1 min-w-0">
                          <h3
                            onClick={() => handleOpenModal(sample, 0)}
                            className="text-[12px] sm:text-[13px] font-extrabold text-[#0B2545] group-hover:text-[#0F766E] font-display leading-snug line-clamp-2 cursor-pointer break-words"
                          >
                            {sample.title}
                          </h3>
                          <p className="text-[10px] sm:text-[11px] font-semibold text-[#0F766E] line-clamp-1">
                            {sample.destinationOrUse}
                          </p>
                        </div>

                        {/* Clean Executive Action Footer */}
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenModal(sample, 0)}
                            aria-label={`View ${sample.title} sample in zoom lightbox`}
                            className="w-full py-1.5 px-2.5 rounded-lg bg-slate-50 hover:bg-[#0B2545] text-[#0B2545] hover:text-white border border-slate-200 hover:border-[#0B2545] text-[11px] font-bold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer select-none"
                          >
                            <ZoomIn aria-hidden="true" className="w-3 h-3 shrink-0" />
                            <span>Inspect Specimen</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            )}

            {/* 4. Bottom Unified Action Pill Bar (Stacked Mini Specimen Thumbnails + Direct CTA) */}
            <div className="mt-4 sm:mt-5 px-3.5 sm:px-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (activeCategory !== "all") {
                    handleSelectCategory("all");
                  } else {
                    setModalInitialPageIndex(0);
                    setSelectedSampleIndex(0);
                  }
                }}
                className="inline-flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full bg-white hover:bg-slate-50 text-[#0B2545] border border-white/80 shadow-md hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer"
              >
                <span className="flex items-center -space-x-2" aria-hidden="true">
                  {previewThumbSamples.map((thumb) => (
                    <img
                      key={thumb.id}
                      src={thumb.image}
                      alt=""
                      width={26}
                      height={26}
                      loading="lazy"
                      decoding="async"
                      className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-2xs bg-slate-100"
                    />
                  ))}
                </span>
                <span className="text-[11.5px] sm:text-xs font-extrabold tracking-tight">
                  {activeCategory !== "all"
                    ? `See all ${EVIDENCE_SAMPLES.length} verified samples`
                    : `Inspect all ${EVIDENCE_SAMPLES.length} samples in HD`}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
              </button>

              {!isSingleSampleView && (
                <span className="text-[10.5px] font-semibold text-slate-300/85 tracking-wide">
                  Swipe cards left or right · Tap any specimen to zoom
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Swipeable Modal Inspector Across Real Proof Specimens */}
        <RealProofLightboxModal
          isOpen={selectedSampleIndex !== null}
          samples={filteredSamples}
          initialIndex={selectedSampleIndex ?? 0}
          initialPageIndex={modalInitialPageIndex}
          historyKey="sample-evidence-popup"
          onClose={handleCloseModal}
        />
      </div>
    </section>
  );
};
