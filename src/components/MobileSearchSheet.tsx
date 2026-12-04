import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Search, X } from "lucide-react";
import { useOverlayBackHandler } from "../utils/overlayBackStack";

const MOBILE_BREAKPOINT_PX = 1024;

let lastMobileSheetCloseTimestamp = 0;

/**
 * Records that a MobileSearchSheet just closed (either via Close button, backdrop,
 * Escape, Android Back, or selecting an option) so delayed mobile touch/focus events
 * on the underlying `<input>` never immediately re-open the sheet.
 */
export function markMobileSheetJustClosed(): void {
  lastMobileSheetCloseTimestamp = Date.now();
}

export function wasMobileSheetJustClosed(withinMs = 380): boolean {
  return Date.now() - lastMobileSheetCloseTimestamp < withinMs;
}

/**
 * Tracks whether the current viewport is mobile/tablet (< 1024px).
 * Used so searchable pickers render a full-viewport, keyboard-safe MobileSearchSheet
 * on phones/tablets while keeping crisp inline popovers on desktop.
 */
export function useIsMobileViewport(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < MOBILE_BREAKPOINT_PX : false
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleResize = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT_PX);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile;
}

export interface MobileSearchSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  currentSelectionLabel?: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  onClearSearch?: () => void;
  placeholder: string;
  searchAriaLabel?: string;
  theme?: "dark" | "light";
  autoFocus?: boolean;
  /** Optional extra action when user presses Search/Enter on mobile keyboard (after keyboard dismisses). */
  onSearchSubmit?: () => void;
  children: React.ReactNode;
}

/**
 * Native-feeling, visualViewport-locked mobile search sheet (z-[140]).
 * Registered in the global overlayBackStack so Android / mobile browser Back
 * closes ONLY this sheet — identical to tapping the visible Close button.
 */
export const MobileSearchSheet: React.FC<MobileSearchSheetProps> = ({
  isOpen,
  onClose,
  title,
  currentSelectionLabel,
  searchValue,
  onSearchChange,
  onClearSearch,
  placeholder,
  searchAriaLabel,
  theme = "light",
  autoFocus = true,
  onSearchSubmit,
  children,
}) => {
  const sheetId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const blurTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const [isInputFocused, setIsInputFocused] = useState(false);
  const [viewportBox, setViewportBox] = useState<{
    top: number;
    left: number;
    width: number | null;
    height: number | null;
  }>({ top: 0, left: 0, width: null, height: null });

  const dismissKeyboard = useCallback(() => {
    if (blurTimerRef.current) {
      clearTimeout(blurTimerRef.current);
      blurTimerRef.current = null;
    }
    inputRef.current?.blur();
    if (
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== document.body
    ) {
      document.activeElement.blur();
    }
    setIsInputFocused(false);
  }, []);

  const handleCloseFromOverlayStack = useCallback(() => {
    markMobileSheetJustClosed();
    dismissKeyboard();
    onCloseRef.current();
  }, [dismissKeyboard]);

  // Global Android Back & Escape integration (priority: nested-panel)
  useOverlayBackHandler(isOpen, handleCloseFromOverlayStack, {
    id: `mobile-search-sheet-${sheetId}`,
    level: "nested-panel",
  });

  // Lock background page scroll and track visualViewport live while open.
  // Uses `onCloseRef` so typing in the search bar never re-runs this effect!
  useEffect(() => {
    if (!isOpen || typeof window === "undefined") return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const syncViewport = () => {
      const vv = window.visualViewport;
      const docWidth =
        document.documentElement?.clientWidth || window.innerWidth || 0;
      if (vv && vv.height > 120 && vv.width > 120) {
        const clampedWidth =
          docWidth > 0
            ? Math.min(Math.round(vv.width), docWidth)
            : Math.round(vv.width);
        setViewportBox({
          top: Math.max(0, Math.round(vv.offsetTop)),
          left: Math.max(0, Math.round(vv.offsetLeft)),
          width: clampedWidth,
          height: Math.round(vv.height),
        });
      } else {
        setViewportBox({
          top: 0,
          left: 0,
          width: docWidth || null,
          height: window.innerHeight || null,
        });
      }
    };

    syncViewport();

    const vv = window.visualViewport;
    vv?.addEventListener("resize", syncViewport);
    vv?.addEventListener("scroll", syncViewport);
    window.addEventListener("resize", syncViewport);

    let focusTimer: ReturnType<typeof setTimeout> | null = null;
    if (autoFocus) {
      focusTimer = setTimeout(() => {
        inputRef.current?.focus({ preventScroll: true });
      }, 60);
    }

    return () => {
      if (focusTimer) clearTimeout(focusTimer);
      if (blurTimerRef.current) {
        clearTimeout(blurTimerRef.current);
        blurTimerRef.current = null;
      }
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      vv?.removeEventListener("resize", syncViewport);
      vv?.removeEventListener("scroll", syncViewport);
      window.removeEventListener("resize", syncViewport);
    };
  }, [isOpen, autoFocus]);

  // Reset scroll to top of results whenever user types a new query
  useEffect(() => {
    if (isOpen && resultsRef.current) {
      resultsRef.current.scrollTop = 0;
    }
  }, [isOpen, searchValue]);

  if (!isOpen || typeof document === "undefined") return null;

  const isDark = theme === "dark";

  const handleCloseClick = (e?: React.MouseEvent | React.TouchEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    handleCloseFromOverlayStack();
  };

  const handleClearSearchOnly = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (blurTimerRef.current) {
      clearTimeout(blurTimerRef.current);
      blurTimerRef.current = null;
    }
    if (onClearSearch) {
      onClearSearch();
    } else {
      onSearchChange("");
    }
    if (resultsRef.current) {
      resultsRef.current.scrollTop = 0;
    }
    setIsInputFocused(true);
    // Keep focus inside the search input so user can type a fresh query immediately
    inputRef.current?.focus({ preventScroll: true });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dismissKeyboard();
    onSearchSubmit?.();
  };

  const handleResultsTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleResultsTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartYRef.current === null) return;
    const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
    if (Math.abs(currentY - touchStartYRef.current) > 10 && isInputFocused) {
      dismissKeyboard();
      touchStartYRef.current = null;
    }
  };

  const sheetNode = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        e.stopPropagation();
        if (e.target === e.currentTarget) {
          handleCloseClick(e);
        }
      }}
      style={
        viewportBox.height
          ? {
              top: `${viewportBox.top}px`,
              left: `${viewportBox.left}px`,
              width: viewportBox.width ? `${viewportBox.width}px` : "100%",
              maxWidth: "100vw",
              height: `${viewportBox.height}px`,
              boxSizing: "border-box",
            }
          : {
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: "100%",
              maxWidth: "100vw",
              boxSizing: "border-box",
            }
      }
      className="fga-sheet-backdrop-in fixed z-[140] bg-[#0A192F]/60 flex flex-col overflow-hidden box-border"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`fga-sheet-panel-in w-full max-w-full min-w-0 h-full flex flex-col overflow-hidden box-border ${
          isDark
            ? "bg-slate-950 text-white"
            : "bg-white text-[#0A192F]"
        }`}
      >
        {/* Compact Sticky Header (46px) */}
        <div
          className={`w-full max-w-full min-w-0 box-border shrink-0 flex items-center justify-between gap-2 px-3 sm:px-3.5 py-2.5 border-b ${
            isDark
              ? "bg-slate-900 border-slate-800"
              : "bg-[#0A192F] text-white border-slate-800"
          }`}
        >
          <div className="min-w-0 flex-1 overflow-hidden">
            <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-teal-300 truncate">
              {title}
            </p>
            {currentSelectionLabel && (
              <p className="text-[11px] font-medium text-slate-300 truncate mt-0.5">
                Selected:{" "}
                <span className="text-white font-semibold">
                  {currentSelectionLabel}
                </span>
              </p>
            )}
          </div>
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onClick={handleCloseClick}
            aria-label="Close panel"
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold text-white shrink-0 whitespace-nowrap cursor-pointer transition-colors touch-manipulation"
          >
            <X className="w-4 h-4 shrink-0" />
            <span>Close</span>
          </button>
        </div>

        {/* Compact Sticky Search Bar with Native Keyboard Search/Submit -> Dismiss */}
        <form
          onSubmit={handleFormSubmit}
          className={`w-full max-w-full min-w-0 box-border shrink-0 px-3 py-2 border-b ${
            isDark
              ? "bg-slate-950 border-slate-800"
              : "bg-slate-50 border-slate-200"
          }`}
        >
          <div className="w-full max-w-full min-w-0 flex items-center gap-2">
            <div
              className={`flex-1 min-w-0 max-w-full flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-xl border-2 transition-colors box-border ${
                isDark
                  ? "bg-slate-900 border-teal-400/80 focus-within:border-teal-300"
                  : "bg-white border-[#0F766E] focus-within:ring-2 focus-within:ring-teal-500/20"
              }`}
            >
              <Search
                className={`w-4 h-4 shrink-0 ${
                  isDark ? "text-teal-400" : "text-[#0F766E]"
                }`}
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="search"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                data-keyboard-scroll-handled="true"
                value={searchValue}
                onFocus={() => {
                  if (blurTimerRef.current) {
                    clearTimeout(blurTimerRef.current);
                    blurTimerRef.current = null;
                  }
                  setIsInputFocused(true);
                }}
                onBlur={() => {
                  // Delay hiding Done button so tapping the X button never causes layout shift before click fires
                  if (blurTimerRef.current) clearTimeout(blurTimerRef.current);
                  blurTimerRef.current = setTimeout(() => {
                    setIsInputFocused(false);
                    blurTimerRef.current = null;
                  }, 200);
                }}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    dismissKeyboard();
                    onSearchSubmit?.();
                  } else if (e.key === "Escape") {
                    e.preventDefault();
                    e.stopPropagation();
                    handleCloseClick();
                  }
                }}
                placeholder={placeholder}
                aria-label={searchAriaLabel || title}
                className={`w-full min-w-0 min-h-[38px] py-1 bg-transparent text-base font-semibold focus:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden ${
                  isDark
                    ? "text-white placeholder:text-slate-400"
                    : "text-[#0A192F] placeholder:text-slate-400"
                }`}
              />
              {searchValue.length > 0 && (
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onClick={handleClearSearchOnly}
                  aria-label="Clear search text"
                  title="Clear search text"
                  className={`min-w-[36px] min-h-[36px] -mr-1 inline-flex items-center justify-center rounded-lg shrink-0 cursor-pointer transition-colors touch-manipulation ${
                    isDark
                      ? "text-slate-300 hover:text-white hover:bg-slate-800 active:bg-slate-700"
                      : "text-slate-500 hover:text-[#0A192F] hover:bg-slate-100 active:bg-slate-200"
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* One-Tap Keyboard Dismiss Button while typing */}
            {isInputFocused && (
              <button
                type="button"
                onPointerDown={(e) => e.preventDefault()}
                onMouseDown={(e) => e.preventDefault()}
                onClick={dismissKeyboard}
                aria-label="Hide keyboard to view full results"
                className={`shrink-0 inline-flex items-center gap-1 px-2.5 min-h-[44px] rounded-xl text-xs font-extrabold cursor-pointer transition-colors border touch-manipulation ${
                  isDark
                    ? "bg-teal-600 hover:bg-teal-500 text-white border-teal-400/50"
                    : "bg-[#0F766E] hover:bg-teal-700 text-white border-teal-700"
                }`}
              >
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Done</span>
              </button>
            )}
          </div>
        </form>

        {/* Full-Height Scrollable Results Container (Always Visible Above Keyboard) */}
        <div
          ref={resultsRef}
          role="listbox"
          aria-label={title}
          onTouchStart={handleResultsTouchStart}
          onTouchMove={handleResultsTouchMove}
          className={`w-full max-w-full min-w-0 flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain box-border ${
            isDark
              ? "bg-slate-900 divide-y divide-slate-800/80"
              : "bg-white divide-y divide-slate-100"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );

  return createPortal(sheetNode, document.body);
};
