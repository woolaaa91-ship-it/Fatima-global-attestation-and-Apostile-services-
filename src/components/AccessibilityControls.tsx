import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { Contrast, Eye, Moon, RotateCcw, Sun, Type, X } from "lucide-react";
import { isAnyImagePopupOpen } from "../utils/modalHistory";
import { useOverlayBackHandler } from "../utils/overlayBackStack";

const FONT_STEP_STORAGE_KEY = "fga_a11y_font_step";
const HIGH_CONTRAST_STORAGE_KEY = "fga_a11y_high_contrast";
const DARK_MODE_STORAGE_KEY = "fga_a11y_dark_mode";

// Step 0 = 100% (default), -1 = 90%, +1 = 110%, +2 = 120%, +3 = 130% (up to 3 steps bigger)
const MIN_FONT_STEP = -1;
const MAX_FONT_STEP = 3;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function clampFontStep(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(MAX_FONT_STEP, Math.max(MIN_FONT_STEP, Math.round(value)));
}

function readStoredFontStep(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(FONT_STEP_STORAGE_KEY);
    if (raw === null) return 0;
    return clampFontStep(parseInt(raw, 10));
  } catch {
    return 0;
  }
}

function readStoredBoolean(key: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}

function applyDocumentAccessibility(
  step: number,
  highContrast: boolean,
  darkMode: boolean
): void {
  if (typeof document === "undefined") return;
  const scale = Number((1 + step * 0.1).toFixed(2));
  document.documentElement.style.setProperty("--font-scale", String(scale));
  document.documentElement.classList.toggle("dark-mode", darkMode);
  document.body.classList.toggle("dark-mode", darkMode);
  document.body.classList.toggle("high-contrast", highContrast);
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("fga-a11y-theme-change", {
        detail: { darkMode, highContrast, scale },
      })
    );
  }
}

interface AccessibilityControlsProps {
  /**
   * "header": Compact rounded-square trigger embedded in the top Header beside Track & Verify (opens downward).
   * "floating": Legacy bottom-left floating circular button (opens upward).
   */
  variant?: "header" | "floating";
  compact?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * Low-Vision Display & Accessibility Controls:
 * 1. Font Size Adjuster (A- / A+) via root CSS variable `--font-scale` (+/- 10%, up to +30%)
 * 2. Dark Mode toggle (applies `.dark-mode` on `<html>` & `<body>`)
 * 3. High Contrast Mode toggle (applies `.high-contrast` on `<body>`)
 * 4. Persistent via `localStorage`
 * 5. Dedicated `aria-live="polite"` screen-reader announcer
 */
export const AccessibilityControls: React.FC<AccessibilityControlsProps> = ({
  variant = "floating",
  compact = false,
  onOpenChange,
}) => {
  const isHeaderVariant = variant === "header";
  const [fontStep, setFontStep] = useState<number>(() => readStoredFontStep());
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    readStoredBoolean(DARK_MODE_STORAGE_KEY)
  );
  const [highContrast, setHighContrast] = useState<boolean>(() =>
    readStoredBoolean(HIGH_CONTRAST_STORAGE_KEY)
  );
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isOtherPopupOpen, setIsOtherPopupOpen] = useState<boolean>(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>("");

  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const announcementTimerRef = useRef<number | null>(null);
  const onOpenChangeRef = useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;

  useEffect(() => {
    onOpenChangeRef.current?.(isOpen);
  }, [isOpen]);

  const announce = useCallback((message: string) => {
    if (announcementTimerRef.current !== null) {
      window.clearTimeout(announcementTimerRef.current);
      announcementTimerRef.current = null;
    }
    // Clear briefly first so repeated identical announcements are still spoken by screen readers
    setLiveAnnouncement("");
    announcementTimerRef.current = window.setTimeout(() => {
      setLiveAnnouncement(message);
      announcementTimerRef.current = null;
    }, 30);
  }, []);

  useEffect(() => {
    return () => {
      if (announcementTimerRef.current !== null) {
        window.clearTimeout(announcementTimerRef.current);
      }
    };
  }, []);

  // Apply CSS variable & body classes immediately before paint
  useIsomorphicLayoutEffect(() => {
    applyDocumentAccessibility(fontStep, highContrast, darkMode);
    try {
      window.localStorage.setItem(FONT_STEP_STORAGE_KEY, String(fontStep));
      window.localStorage.setItem(
        DARK_MODE_STORAGE_KEY,
        darkMode ? "true" : "false"
      );
      window.localStorage.setItem(
        HIGH_CONTRAST_STORAGE_KEY,
        highContrast ? "true" : "false"
      );
    } catch {
      // Ignore storage quota or private-mode restriction
    }
  }, [fontStep, highContrast, darkMode]);

  // Hide floating trigger cleanly when a full-screen image proof lightbox is open (unless this panel itself is open)
  useEffect(() => {
    const syncPopupState = () => {
      setIsOtherPopupOpen(isAnyImagePopupOpen());
    };
    syncPopupState();
    window.addEventListener("fga-modal-change", syncPopupState);
    return () => {
      window.removeEventListener("fga-modal-change", syncPopupState);
    };
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    window.setTimeout(() => {
      triggerBtnRef.current?.focus();
    }, 20);
  }, []);

  // Mobile/Browser Back button closes the accessibility popover cleanly
  useOverlayBackHandler(isOpen, handleClose, {
    id: "a11y-controls",
    level: "dropdown",
  });

  // Close on Escape key or click outside
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (containerRef.current && target && !containerRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (isOpen) {
      const focusTimer = window.setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(focusTimer);
    }
  }, [isOpen]);

  const handleDecreaseFont = () => {
    setFontStep((prev) => {
      const next = clampFontStep(prev - 1);
      const pct = Math.round((1 + next * 0.1) * 100);
      if (next !== prev) {
        announce(`Text size decreased to ${pct} percent.`);
      } else {
        announce(`Minimum text size ${pct} percent reached.`);
      }
      return next;
    });
  };

  const handleIncreaseFont = () => {
    setFontStep((prev) => {
      const next = clampFontStep(prev + 1);
      const pct = Math.round((1 + next * 0.1) * 100);
      if (next !== prev) {
        announce(`Text size increased to ${pct} percent.`);
      } else {
        announce(`Maximum text size ${pct} percent reached.`);
      }
      return next;
    });
  };

  const handleToggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      announce(next ? "Dark mode enabled." : "Dark mode disabled.");
      return next;
    });
  };

  const handleToggleHighContrast = () => {
    setHighContrast((prev) => {
      const next = !prev;
      announce(
        next ? "High contrast mode enabled." : "High contrast mode disabled."
      );
      return next;
    });
  };

  const handleReset = () => {
    setFontStep(0);
    setDarkMode(false);
    setHighContrast(false);
    announce("Display accessibility settings reset to default.");
  };

  const scalePercent = Math.round((1 + fontStep * 0.1) * 100);
  const hasActiveCustomization = fontStep !== 0 || highContrast || darkMode;
  const canDecrease = fontStep > MIN_FONT_STEP;
  const canIncrease = fontStep < MAX_FONT_STEP;

  // Only hide floating trigger when a separate modal/lightbox is active (never hide header trigger to prevent layout shift)
  if (!isHeaderVariant && isOtherPopupOpen && !isOpen) {
    return (
      <div
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {liveAnnouncement}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-a11y-widget="true"
      className={
        isHeaderVariant
          ? "print:hidden relative shrink-0"
          : "print:hidden fixed bottom-4 left-3.5 sm:bottom-6 sm:left-6 z-40"
      }
    >
      {/* Screen-reader live status announcer */}
      <div
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {liveAnnouncement}
      </div>

      {/* Expandable Low-Vision Controls Panel */}
      {isOpen && (
        <div
          id="fga-accessibility-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="fga-a11y-panel-title"
          className={
            isHeaderVariant
              ? "fga-a11y-panel fixed top-[56px] right-3 sm:absolute sm:top-full sm:right-0 sm:mt-2.5 w-[296px] sm:w-[316px] max-w-[calc(100vw-24px)] max-h-[calc(100dvh-72px)] overflow-y-auto rounded-2xl bg-white border-2 border-[#0B2545] shadow-2xl text-left z-[60]"
              : "fga-a11y-panel absolute bottom-[54px] left-0 w-[292px] sm:w-[316px] max-w-[calc(100vw-28px)] rounded-2xl bg-white border-2 border-[#0B2545] shadow-2xl overflow-hidden text-left"
          }
          style={{ fontSize: "14px" }}
        >
          {/* Top Navy Header */}
          <div
            data-a11y-surface="dark"
            className="flex items-center justify-between gap-2 px-4 py-3 bg-[#0B2545] text-white border-b border-white/15"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Eye className="w-[18px] h-[18px] text-[#F5B82E] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <h2
                  id="fga-a11y-panel-title"
                  className="text-[14px] font-extrabold text-white leading-tight font-display"
                >
                  Display &amp; Vision
                </h2>
                <p className="text-[11px] text-slate-200 leading-tight mt-0.5">
                  Low-vision reading comfort
                </p>
              </div>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label="Close accessibility controls"
              className="w-[32px] h-[32px] rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <X className="w-[16px] h-[16px]" aria-hidden="true" />
            </button>
          </div>

          {/* Controls Body */}
          <div className="p-4 space-y-4 bg-white text-[#0B2545]">
            {/* 1. Font Size Adjuster (A- / A+) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#0B2545]">
                  <Type className="w-[15px] h-[15px] text-[#0F766E] shrink-0" aria-hidden="true" />
                  <span>Text Size</span>
                </span>
                <span
                  aria-live="polite"
                  className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-300 text-[12px] font-extrabold font-mono text-[#0B2545]"
                >
                  {scalePercent}%
                </span>
              </div>

              <div
                role="group"
                aria-label="Adjust website text size"
                className="grid grid-cols-2 gap-2.5"
              >
                <button
                  type="button"
                  onClick={handleDecreaseFont}
                  disabled={!canDecrease}
                  aria-label="Decrease text size by 10 percent"
                  className={`min-h-[44px] px-3 py-2 rounded-xl border-2 font-extrabold text-[15px] flex items-center justify-center gap-1.5 transition-all ${
                    canDecrease
                      ? "bg-slate-50 hover:bg-slate-100 border-[#0B2545] text-[#0B2545] cursor-pointer active:scale-95"
                      : "bg-slate-100 border-slate-300 text-slate-400 cursor-not-allowed opacity-60"
                  }`}
                >
                  <span aria-hidden="true">A&minus;</span>
                  <span className="text-[11px] font-bold">Smaller</span>
                </button>

                <button
                  type="button"
                  onClick={handleIncreaseFont}
                  disabled={!canIncrease}
                  aria-label="Increase text size by 10 percent"
                  className={`min-h-[44px] px-3 py-2 rounded-xl border-2 font-extrabold text-[15px] flex items-center justify-center gap-1.5 transition-all ${
                    canIncrease
                      ? "bg-[#0B2545] hover:bg-[#0F766E] border-[#0B2545] text-white cursor-pointer active:scale-95"
                      : "bg-slate-100 border-slate-300 text-slate-400 cursor-not-allowed opacity-60"
                  }`}
                  data-a11y-surface={canIncrease ? "dark" : undefined}
                >
                  <span aria-hidden="true">A+</span>
                  <span className="text-[11px] font-bold">Larger</span>
                </button>
              </div>

              {/* Visual scale progress ticks: 90%, 100%, 110%, 120%, 130% */}
              <div
                className="grid grid-cols-5 gap-1 pt-0.5"
                aria-hidden="true"
              >
                {[-1, 0, 1, 2, 3].map((step) => {
                  const isFilled = step <= fontStep;
                  const isCurrent = step === fontStep;
                  return (
                    <div key={step} className="flex flex-col items-center gap-1">
                      <span
                        className={`block w-full h-[5px] rounded-full transition-colors ${
                          isCurrent
                            ? "bg-[#F5B82E] border border-[#0B2545]"
                            : isFilled
                            ? "bg-[#0F766E]"
                            : "bg-slate-200"
                        }`}
                      />
                      <span className="text-[10px] font-bold text-slate-600 leading-none">
                        {Math.round((1 + step * 0.1) * 100)}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <hr className="border-slate-200" />

            <div className="space-y-2.5">
              {/* 2. Dark Mode Toggle */}
              <button
                type="button"
                role="switch"
                aria-checked={darkMode}
                onClick={handleToggleDarkMode}
                className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-xl border-2 flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
                  darkMode
                    ? "bg-[#0B2545] border-[#F5B82E] text-white"
                    : "bg-slate-50 hover:bg-slate-100 border-slate-300 text-[#0B2545]"
                }`}
                data-a11y-surface={darkMode ? "dark" : undefined}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {darkMode ? (
                    <Sun
                      className="w-[18px] h-[18px] shrink-0 text-[#F5B82E]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Moon
                      className="w-[18px] h-[18px] shrink-0 text-[#0F766E]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="min-w-0">
                    <span
                      className={`block text-[13px] font-extrabold leading-tight ${
                        darkMode ? "text-white" : "text-[#0B2545]"
                      }`}
                    >
                      Dark Mode
                    </span>
                    <span
                      className={`block text-[11px] leading-snug mt-0.5 ${
                        darkMode ? "text-slate-200" : "text-slate-600"
                      }`}
                    >
                      Low-glare dark reading theme
                    </span>
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-extrabold tracking-wide border ${
                    darkMode
                      ? "bg-[#F5B82E] text-[#0B2545] border-[#F5B82E]"
                      : "bg-white text-slate-700 border-slate-400"
                  }`}
                >
                  {darkMode ? "ON" : "OFF"}
                </span>
              </button>

              {/* 3. High Contrast Mode Toggle */}
              <button
                type="button"
                role="switch"
                aria-checked={highContrast}
                onClick={handleToggleHighContrast}
                className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-xl border-2 flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
                  highContrast
                    ? "bg-[#0B2545] border-[#F5B82E] text-white"
                    : "bg-slate-50 hover:bg-slate-100 border-slate-300 text-[#0B2545]"
                }`}
                data-a11y-surface={highContrast ? "dark" : undefined}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Contrast
                    className={`w-[18px] h-[18px] shrink-0 ${
                      highContrast ? "text-[#F5B82E]" : "text-[#0F766E]"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span
                      className={`block text-[13px] font-extrabold leading-tight ${
                        highContrast ? "text-white" : "text-[#0B2545]"
                      }`}
                    >
                      High Contrast
                    </span>
                    <span
                      className={`block text-[11px] leading-snug mt-0.5 ${
                        highContrast ? "text-slate-200" : "text-slate-600"
                      }`}
                    >
                      {darkMode
                        ? "Pure white text & bold borders"
                        : "Pure black text & bold borders"}
                    </span>
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-extrabold tracking-wide border ${
                    highContrast
                      ? "bg-[#F5B82E] text-[#0B2545] border-[#F5B82E]"
                      : "bg-white text-slate-700 border-slate-400"
                  }`}
                >
                  {highContrast ? "ON" : "OFF"}
                </span>
              </button>
            </div>

            {/* 4. Reset Button (shown when customized) */}
            {hasActiveCustomization && (
              <button
                type="button"
                onClick={handleReset}
                className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-[#0B2545] text-[12px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-[14px] h-[14px] shrink-0" aria-hidden="true" />
                <span>Reset to Default</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Trigger Button (Compact Header Icon beside Track & Verify OR Legacy Floating Circle) */}
      <button
        ref={triggerBtnRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="fga-accessibility-panel"
        aria-haspopup="dialog"
        aria-label={`Display and vision accessibility options. Current text size ${scalePercent} percent${
          darkMode ? ", Dark Mode enabled" : ""
        }${highContrast ? ", High Contrast enabled" : ""}.`}
        title="Display & Vision (Text Size, Dark Mode, High Contrast)"
        data-a11y-surface={
          !isHeaderVariant || isOpen || hasActiveCustomization
            ? "dark"
            : undefined
        }
        className={
          isHeaderVariant
            ? `group relative flex items-center justify-center w-[30px] h-[30px] sm:w-[34px] sm:h-[34px] xl:w-[32px] xl:h-[32px] 2xl:w-[34px] 2xl:h-[34px] rounded-lg transition-colors duration-150 origin-center will-change-transform cursor-pointer border shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                isOpen || hasActiveCustomization
                  ? "bg-[#0B2545] text-[#F5B82E] border-[#F5B82E] shadow-xs"
                  : "bg-slate-50 hover:bg-slate-100 text-[#0B2545] border-slate-300/90 hover:border-[#0B2545]/40"
              }`
            : `group relative flex items-center justify-center w-[44px] h-[44px] rounded-full shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer border-2 ${
                isOpen || hasActiveCustomization
                  ? "bg-[#0B2545] text-[#F5B82E] border-[#F5B82E]"
                  : "bg-[#0B2545]/95 hover:bg-[#0B2545] text-white border-white/85"
              }`
        }
        style={
          isHeaderVariant
            ? {
                fontSize: "12.5px",
                transform: compact
                  ? "scale(0.92)"
                  : "scale(calc(1 - var(--hp, 0) * 0.08))",
              }
            : { fontSize: "15px" }
        }
      >
        <span
          className="font-extrabold tracking-tight leading-none select-none"
          aria-hidden="true"
        >
          Aa
        </span>

        {/* Active indicator dot when customized */}
        {hasActiveCustomization && (
          <span
            aria-hidden="true"
            className={
              isHeaderVariant
                ? "absolute -top-1 -right-1 w-[9px] h-[9px] rounded-full bg-[#F5B82E] border-[1.5px] border-[#0B2545]"
                : "absolute -top-0.5 -right-0.5 w-[11px] h-[11px] rounded-full bg-[#F5B82E] border-2 border-[#0B2545]"
            }
          />
        )}

        {/* Desktop hover/focus label tooltip */}
        {!isOpen && (
          <span
            aria-hidden="true"
            className={
              isHeaderVariant
                ? "hidden xl:block pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 translate-y-1 group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-all duration-150 absolute top-full right-0 mt-2 px-2.5 py-1 rounded-lg bg-[#0B2545] text-white text-[11px] font-semibold whitespace-nowrap shadow-lg border border-white/20 z-[60]"
                : "hidden sm:block pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 -translate-x-1 group-hover:translate-x-0 group-focus-visible:translate-x-0 transition-all duration-150 absolute left-full ml-2.5 px-3 py-1.5 rounded-lg bg-[#0B2545] text-white text-[12px] font-semibold whitespace-nowrap shadow-lg border border-white/20"
            }
          >
            Display &amp; Vision
          </span>
        )}
      </button>
    </div>
  );
};
