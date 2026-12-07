import React, { useState, useEffect } from "react";

interface BrandLogoProps {
  className?: string;
  variant?: "full" | "compact" | "mark";
  inverted?: boolean;
}

/**
 * Official Brand Logo for FATIMA GLOBAL ATTESTATION
 * Uses the exact vector-crisp brand assets provided:
 * - Standalone serif "F" with gold (#C89D4B) and teal (#008DA8) dynamic waves
 * - Horizontal lockup with vertical gold line divider, bold navy "FATIMA" and teal "GLOBAL ATTESTATION"
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = "h-[31px] sm:h-[44px] md:h-[48px]",
  variant = "compact",
  inverted = false,
}) => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof document === "undefined") return false;
    return document.body.classList.contains("dark-mode");
  });

  useEffect(() => {
    const syncTheme = () => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    };
    syncTheme();
    window.addEventListener("fga-a11y-theme-change", syncTheme);
    return () => {
      window.removeEventListener("fga-a11y-theme-change", syncTheme);
    };
  }, []);

  const useInverted = inverted || isDarkMode;

  // Standalone Mark Emblem (Serif F + Gold & Teal Swooshes)
  if (variant === "mark") {
    return (
      <img
        src="/assets/aistudio/emblem_transparent.png"
        alt="Fatima Global Attestation - Official Brand Emblem Mark"
        width={44}
        height={44}
        className={`object-contain select-none ${useInverted ? "brightness-0 invert" : ""} ${className}`}
        loading={inverted ? "lazy" : "eager"}
        decoding={inverted ? "async" : "sync"}
      />
    );
  }

  // Full Corporate Lockup with Subtitle Bar (Used in below-the-fold Footer)
  if (variant === "full") {
    return (
      <div className={`inline-flex flex-col select-none max-w-full ${className}`}>
        <img
          src={useInverted ? "/assets/aistudio/logo_inverted.png" : "/assets/aistudio/logo_transparent.png"}
          alt="Fatima Global Attestation & Apostille Services - New Delhi Navigation Brand Logo"
          width={260}
          height={44}
          className={`h-9 sm:h-10 md:h-11 w-auto max-w-[220px] sm:max-w-[310px] object-contain ${
            useInverted ? "brightness-0 invert" : ""
          }`}
          loading="lazy"
          decoding="async"
        />
        <div className={`mt-2 pt-1 border-t ${useInverted ? "border-slate-800 text-slate-400" : "border-slate-200 text-slate-600"} flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase`}>
          <span>APOSTILLE</span>
          <span className="text-[#C89D4B]" aria-hidden="true">•</span>
          <span>ATTESTATION</span>
          <span className="text-[#C89D4B]" aria-hidden="true">•</span>
          <span>EMBASSY LEGALIZATION</span>
          <span className="text-[#C89D4B]" aria-hidden="true">•</span>
          <span>TRANSLATION</span>
        </div>
      </div>
    );
  }

  // Compact Header / Navbar Lockup (Default Above-the-Fold Priority)
  return (
    <img
      src={useInverted ? "/assets/aistudio/logo_inverted.png" : "/assets/aistudio/logo_transparent.png"}
      alt="Fatima Global Attestation - Compact Header & Footer Wordmark Logo"
      width={240}
      height={44}
      className={`h-[31px] sm:h-[44px] md:h-[48px] w-auto max-w-[190px] sm:max-w-[322px] md:max-w-[356px] object-contain select-none ${
        useInverted ? "brightness-0 invert" : ""
      } ${className}`}
      loading={inverted ? "lazy" : "eager"}
      fetchPriority={inverted ? "auto" : "high"}
      decoding={inverted ? "async" : "sync"}
    />
  );
};
