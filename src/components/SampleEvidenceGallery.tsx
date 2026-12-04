import React, { useState, useRef, useCallback, useEffect } from "react";
import { ZoomIn } from "lucide-react";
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

// Developer Note (public/assets/aistudio/): Compress the 48 large PNGs (>1MB) in public/assets/aistudio/ to WebP using an external tool (e.g., Squoosh/cwebp) and update paths for optimal LCP/Core Web Vitals.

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

export const SampleEvidenceGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedSampleIndex, setSelectedSampleIndex] = useState<number | null>(
    null
  );
  const [modalInitialPageIndex, setModalInitialPageIndex] = useState<number>(0);
  const [failedSampleIds, setFailedSampleIds] = useState<Record<string, boolean>>({});
  const { ref: galleryGridRef, isVisible: isGalleryVisible } =
    useElementVisibility<HTMLUListElement>(0.15);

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

  const handleOpenModal = (sample: EvidenceSample, pageIndex = 0) => {
    const idx = filteredSamples.findIndex((item) => item.id === sample.id);
    setModalInitialPageIndex(pageIndex);
    setSelectedSampleIndex(idx >= 0 ? idx : 0);
  };

  const handleCloseModal = useCallback(() => {
    setSelectedSampleIndex(null);
  }, []);

  return (
    <section
      id="proof-gallery"
      className="py-9 sm:py-14 bg-white border-b border-slate-200 overflow-x-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-2 mb-6 sm:mb-9">
          <div className="text-[11px] font-bold tracking-wider text-[#008DA8] uppercase">
            Real Stamp &amp; Sticker Proof (Personal Details Hidden)
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0B2545] font-display tracking-tight">
            Attestation &amp; Apostille Reference Samples
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            See how genuine government stamps, SDM seals, MEA Apostille stickers, and UAE/Embassy stamps look on real certificates. Tap any sample image below to zoom in and check carefully.
          </p>
          <div className="inline-block px-3.5 py-2 rounded-lg bg-amber-50/80 border border-amber-200 text-[10px] sm:text-[11px] text-amber-950 leading-relaxed max-w-2xl mx-auto">
            <strong className="font-bold">
              100% Privacy Protected:
            </strong>{" "}
            All client names, certificate numbers, QR codes, signatures, and addresses are permanently hidden to protect privacy.
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter specimen samples by category"
          className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8"
        >
          {[
            { id: "all", label: "All Samples" },
            { id: "apostille", label: "MEA Apostille" },
            { id: "hrd", label: "State HRD" },
            { id: "mofa", label: "UAE MOFA & Embassy" },
            { id: "sdm", label: "SDM & Notary" },
            { id: "chamber", label: "Chamber (Commercial)" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeCategory === tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg transition-all cursor-pointer select-none ${
                activeCategory === tab.id
                  ? "bg-[#0B2545] text-white shadow-2xs"
                  : "bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          Showing {filteredSamples.length} verified specimen {filteredSamples.length === 1 ? "sample" : "samples"}.
        </p>

        {/* Distinct, Clear Gallery Grid: 2 cols on mobile, 4 cols on desktop */}
        <ul
          ref={galleryGridRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 list-none m-0 p-0"
        >
          {filteredSamples.map((sample, sampleIdx) => (
            <li key={sample.id} className="flex min-w-0">
              <article
                className="w-full bg-white rounded-xl border border-slate-200/90 hover:border-teal-400 focus-within:border-teal-500 shadow-2xs hover:shadow-sm transition-all duration-200 flex flex-col justify-between overflow-hidden group min-w-0"
              >
                {/* Sharp Document Thumbnail (PII permanently masked inside the image file itself) */}
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${sample.title} verified specimen`}
                  className="relative bg-slate-50 cursor-pointer overflow-hidden aspect-[3/3.6] border-b border-slate-100 flex items-center justify-center p-1.5 sm:p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-inset"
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
                    wrapperClassName="w-full h-full rounded border border-slate-200/70 bg-white"
                    className="w-full h-full object-contain group-hover:scale-[1.02]"
                    onErrorStateChange={(failed) =>
                      handleSampleErrorChange(sample.id, failed)
                    }
                  />

                  {/* Scroll-triggered Scanning Magnifier: hidden cleanly if image fell back to unavailable state */}
                  {!failedSampleIds[sample.id] && (
                    <StampScanMagnifierEasterEgg
                      isGalleryVisible={isGalleryVisible}
                      staggerIndex={sampleIdx}
                    />
                  )}

                  {/* Top-Right Badge */}
                  <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-[#0B2545]/90 text-[9px] sm:text-[10px] font-semibold text-teal-300 shadow-2xs truncate max-w-[85%] pointer-events-none">
                    {sample.badge}
                  </span>

                  {/* Bottom Privacy Label + Zoom Indicator */}
                  <div className="absolute bottom-2 inset-x-2 flex items-center justify-between gap-1 pointer-events-none">
                    <span className="px-1.5 py-0.5 rounded bg-amber-950/85 text-[8px] sm:text-[9px] font-semibold text-amber-200 truncate">
                      Personal Details Protected
                    </span>
                    <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-white bg-[#0B2545]/90 px-1.5 py-0.5 rounded shrink-0">
                      <ZoomIn aria-hidden="true" className="w-2.5 h-2.5 text-teal-300" />
                      <span>Inspect</span>
                    </span>
                  </div>
                </div>

                {/* Compact Document Details Card Body */}
                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between space-y-2 min-w-0">
                  <div className="space-y-1 min-w-0">
                    <span className="block text-[9px] sm:text-[10px] font-semibold text-amber-800 truncate">
                      {sample.privacyLabel}
                    </span>
                    <h3
                      onClick={() => handleOpenModal(sample, 0)}
                      className="text-xs sm:text-sm font-bold text-[#0B2545] group-hover:text-teal-800 font-display leading-snug line-clamp-2 cursor-pointer break-words"
                    >
                      {sample.title}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] font-medium text-teal-800 line-clamp-1">
                      {sample.destinationOrUse}
                    </p>
                  </div>

                  {/* Compact Action Footer */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleOpenModal(sample, 0)}
                      aria-label={`View ${sample.title} sample in zoom lightbox`}
                      className="text-[11px] sm:text-xs font-semibold text-[#0B2545] hover:text-teal-700 transition-colors inline-flex items-center gap-1 cursor-pointer select-none min-w-0 truncate"
                    >
                      <ZoomIn aria-hidden="true" className="w-3 h-3 text-teal-700 shrink-0" />
                      <span className="truncate">View Sample</span>
                    </button>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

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
