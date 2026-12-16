import React, { useState } from "react";
import { AlertCircle, FileWarning, RefreshCw } from "lucide-react";

export type SampleImageFallbackVariant = "card" | "modal" | "thumbnail";

interface SampleImageFallbackProps {
  variant?: SampleImageFallbackVariant;
  className?: string;
  onRetry?: () => void;
  sampleTitle?: string;
}

/**
 * Network-resilient Fatima Global Attestation logo for fallback states.
 * Displays the official cached PNG lockup and gracefully falls back to an
 * inline Navy/Teal/Gold SVG emblem + wordmark if the user is completely offline.
 */
const ResilientBrandMark: React.FC<{ size: "sm" | "md" }> = ({ size }) => {
  const [logoImgFailed, setLogoImgFailed] = useState(false);

  if (!logoImgFailed) {
    return (
      <img
        src="/assets/media/logo_transparent.webp"
        alt="Fatima Global Attestation"
        width={size === "md" ? 176 : 112}
        height={size === "md" ? 32 : 20}
        loading="lazy"
        decoding="async"
        onError={() => setLogoImgFailed(true)}
        className={`w-auto object-contain select-none opacity-90 ${
          size === "md" ? "h-6 sm:h-8 max-w-[190px]" : "h-3.5 sm:h-4.5 max-w-[116px] sm:max-w-[144px]"
        }`}
      />
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-1.5 select-none ${
        size === "md" ? "px-2 py-0.5" : ""
      }`}
      aria-label="Fatima Global Attestation"
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className={size === "md" ? "w-6 h-6 shrink-0" : "w-4 h-4 shrink-0"}
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="7"
          fill="#0B2545"
          stroke="#C89D4B"
          strokeWidth="1.5"
        />
        <path
          d="M10 9h12v3h-8.5v4h7v3h-7v5.5H10V9z"
          fill="#FFFFFF"
        />
        <path
          d="M18.5 20.5c2.2-1.2 4.2-1.2 6.2 0"
          stroke="#008DA8"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <div className="flex flex-col text-left leading-none">
        <span
          className={`font-display font-extrabold tracking-tight text-[#0B2545] ${
            size === "md" ? "text-xs sm:text-sm" : "text-[9px] sm:text-[10px]"
          }`}
        >
          FATIMA
        </span>
        <span
          className={`font-bold tracking-wider uppercase text-[#008DA8] ${
            size === "md" ? "text-[7px] sm:text-[8px]" : "text-[5.5px] sm:text-[6.5px]"
          }`}
        >
          Global Attestation
        </span>
      </div>
    </div>
  );
};

/**
 * Branded fallback placeholder displayed whenever a Real Sample proof image
 * fails to load (slow/offline network or unavailable file).
 * Preserves exact container dimensions to maintain zero Cumulative Layout Shift (CLS).
 */
export const SampleImageFallback: React.FC<SampleImageFallbackProps> = ({
  variant = "card",
  className = "",
  onRetry,
  sampleTitle,
}) => {
  // Compact filmstrip thumbnail fallback (inside RealProofLightboxModal)
  if (variant === "thumbnail") {
    return (
      <div
        role="img"
        aria-label={
          sampleTitle
            ? `${sampleTitle} — Sample image unavailable`
            : "Sample image unavailable"
        }
        className={`w-full h-full bg-gradient-to-b from-slate-50 to-slate-100 border border-slate-200/80 rounded flex items-center justify-center ${className}`}
      >
        <div className="relative inline-flex items-center justify-center">
          <FileWarning
            aria-hidden="true"
            className="w-5 h-5 text-[#0B2545]/55 stroke-[1.75]"
          />
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#C89D4B] ring-2 ring-slate-50 flex items-center justify-center"
          />
        </div>
      </div>
    );
  }

  // Full-stage modal lightbox fallback
  if (variant === "modal") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`w-full aspect-[3/4] max-h-[44vh] sm:max-h-[56vh] min-h-[290px] sm:min-h-[360px] rounded-xl bg-gradient-to-b from-slate-50 via-slate-50 to-slate-100/95 border border-slate-200/90 shadow-inner flex flex-col items-center justify-center text-center px-14 sm:px-16 py-6 select-none ${className}`}
      >
        {/* Subtle Top Gold & Teal Brand Hairline Accent */}
        <div className="flex flex-col items-center justify-center gap-3.5 sm:gap-4 max-w-xs">
          {/* 1. Fatima Global Attestation Brand Logo */}
          <div className="pb-2 border-b border-slate-200/80 w-full flex justify-center">
            <ResilientBrandMark size="md" />
          </div>

          {/* 2. Large Document Icon with Corner Alert/Exclamation Badge */}
          <div className="relative inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
            <FileWarning
              aria-hidden="true"
              className="w-7 h-7 sm:w-8 sm:h-8 text-[#0B2545]/80 stroke-[1.6]"
            />
            <span
              aria-hidden="true"
              className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-amber-50 border border-[#C89D4B]/70 shadow-2xs flex items-center justify-center"
            >
              <AlertCircle className="w-3.5 h-3.5 text-[#B4832C] stroke-[2.25]" />
            </span>
          </div>

          {/* 3 & 4. Heading & Calm Reassuring Subtext */}
          <div className="space-y-1">
            <p className="text-sm sm:text-base font-extrabold text-[#0B2545] font-display tracking-tight">
              Sample Image Unavailable
            </p>
            <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">
              Please check your internet connection or try again later.
            </p>
          </div>

          {/* Optional Non-Intrusive Retry Control */}
          {onRetry && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRetry();
              }}
              className="mt-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-teal-50/70 text-[#0B2545] hover:text-[#0F766E] border border-slate-200 hover:border-teal-300 text-xs font-bold shadow-2xs transition-colors cursor-pointer"
            >
              <RefreshCw aria-hidden="true" className="w-3.5 h-3.5 text-[#008DA8]" />
              <span>Try Reloading</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // Default Gallery Card Fallback (2-col mobile & 4-col desktop, safe vertical padding for overlay badges)
  return (
    <div
      role="status"
      aria-live="polite"
      className={`w-full h-full rounded-lg bg-gradient-to-b from-slate-50 to-slate-100/95 border border-slate-200/90 flex flex-col items-center justify-center text-center pt-7 pb-8 px-2.5 sm:pt-8 sm:pb-9 sm:px-4 select-none overflow-hidden ${className}`}
    >
      <div className="flex flex-col items-center justify-center gap-2 sm:gap-2.5 w-full max-w-[200px]">
        {/* 1. Compact Fatima Global Attestation Logo */}
        <div className="pb-1.5 border-b border-slate-200/80 w-full flex justify-center">
          <ResilientBrandMark size="sm" />
        </div>

        {/* 2. Professional Document Icon with Corner Alert/Exclamation Badge */}
        <div className="relative inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
          <FileWarning
            aria-hidden="true"
            className="w-5 h-5 sm:w-6 sm:h-6 text-[#0B2545]/80 stroke-[1.7]"
          />
          <span
            aria-hidden="true"
            className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-amber-50 border border-[#C89D4B]/70 shadow-2xs flex items-center justify-center"
          >
            <AlertCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#B4832C] stroke-[2.3]" />
          </span>
        </div>

        {/* 3 & 4. Clear Dark Navy Title & Muted Subtext */}
        <div className="space-y-0.5 sm:space-y-1">
          <p className="text-[11px] sm:text-xs font-extrabold text-[#0B2545] font-display leading-tight">
            Sample Image Unavailable
          </p>
          <p className="text-[9.5px] sm:text-[11px] text-slate-500 leading-snug">
            Please check your internet connection or try again later.
          </p>
        </div>
      </div>
    </div>
  );
};
