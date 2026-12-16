/**
 * FATIMA GLOBAL ATTESTATION — Mobile Keyboard-Aware Scroll & Combobox Positioning
 *
 * Prevents mobile soft keyboards (Android Chrome / iOS Safari / WebViews) from covering
 * active search comboboxes, dropdown lists, or text inputs while dynamically accounting
 * for sticky Header + StickyPageTabs height and NEVER fighting manual user scrolling.
 */

import { useEffect, useState, useCallback, type RefObject } from "react";

export interface KeyboardScrollOptions {
  /** Extra breathing space below sticky header / tab chrome (default: 10px) */
  extraTopPadding?: number;
  /** On mobile (<1024px), align element neatly right below sticky chrome even if partially visible */
  alignTopOnMobile?: boolean;
  /** Minimum visible space needed below the element (useful for open dropdown lists, e.g. 300px) */
  minSpaceBelowPx?: number;
}

/**
 * Dynamically measures the bottom edge of sticky top bars (Header + StickyPageTabs / SmartBackBar)
 * currently pinned at the top of the viewport.
 */
export function measureStickyTopChromeHeight(): number {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return 116;
  }

  let maxBottom = 0;

  const header = document.querySelector("header");
  if (header) {
    const r = header.getBoundingClientRect();
    const pos = window.getComputedStyle(header).position;
    if (
      (pos === "fixed" || pos === "sticky") &&
      r.bottom > maxBottom &&
      r.top <= 10
    ) {
      maxBottom = r.bottom;
    }
  }

  // Detect any sticky tab bar / sticky subheader currently pinned under the header
  const stickyCandidates = document.querySelectorAll<HTMLElement>(
    'nav[class*="sticky"], div[class*="sticky"]'
  );
  for (let i = 0; i < stickyCandidates.length; i++) {
    const el = stickyCandidates[i];
    const r = el.getBoundingClientRect();
    if (r.height === 0 || r.height > 120) continue;
    // Only count elements actually pinned near the top chrome (below header)
    if (
      r.top >= 0 &&
      r.top <= maxBottom + 16 &&
      r.bottom > maxBottom &&
      r.bottom <= 200
    ) {
      const pos = window.getComputedStyle(el).position;
      if (pos === "sticky" || pos === "fixed") {
        maxBottom = r.bottom;
      }
    }
  }

  // Sensible fallback if header hasn't painted yet
  return maxBottom > 0 ? Math.ceil(maxBottom) : 112;
}

/**
 * Smoothly scrolls `targetEl` neatly below the sticky header & tab bar so the input
 * (and any open dropdown below it) sits comfortably at the top of the viewport
 * above the mobile soft keyboard.
 *
 * Returns a cleanup function to cancel pending keyboard-settlement listeners.
 */
export function scrollElementAboveKeyboard(
  targetEl: HTMLElement | null,
  options: KeyboardScrollOptions = {}
): () => void {
  if (typeof window === "undefined" || !targetEl) {
    return () => {};
  }

  const {
    extraTopPadding = 10,
    alignTopOnMobile = true,
    minSpaceBelowPx = 280,
  } = options;

  const isMobileAtStart = window.innerWidth < 1024;

  // Desktop (>=1024px): never yank the page to the top edge or run mobile soft-keyboard timers.
  // Only apply a single gentle minimal scroll if the input is obscured by sticky header or
  // lacks basic room below for its inline dropdown.
  if (!isMobileAtStart) {
    const rafId = requestAnimationFrame(() => {
      if (!targetEl.isConnected) return;
      const stickyBottom = measureStickyTopChromeHeight();
      const desiredTop = stickyBottom + extraTopPadding + 8;
      const rect = targetEl.getBoundingClientRect();
      const visibleHeight = window.innerHeight;
      const neededBelow = Math.min(minSpaceBelowPx, 220);

      if (rect.top < desiredTop) {
        const targetY = Math.max(0, window.scrollY + rect.top - desiredTop);
        if (Math.abs(targetY - window.scrollY) > 12) {
          window.scrollTo({ top: targetY, behavior: "smooth" });
        }
        return;
      }

      const overflowBottom = rect.bottom + neededBelow - visibleHeight;
      if (overflowBottom > 0) {
        // Scroll ONLY the minimal delta needed to reveal the dropdown, without pushing the input above desiredTop
        const maxSafeDelta = Math.max(0, rect.top - desiredTop);
        const gentleDelta = Math.min(overflowBottom + 16, maxSafeDelta);
        if (gentleDelta > 12) {
          window.scrollTo({
            top: Math.max(0, window.scrollY + gentleDelta),
            behavior: "smooth",
          });
        }
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
    };
  }

  let cancelled = false;
  let earlySettleTimer: ReturnType<typeof setTimeout> | null = null;
  let lateSettleTimer: ReturnType<typeof setTimeout> | null = null;
  let cleanupTimer: ReturnType<typeof setTimeout> | null = null;
  let touchStartY: number | null = null;

  const cancelOnWheel = (e: WheelEvent) => {
    // Do not cancel if user is scrolling inside a dropdown listbox
    if (e.target instanceof Element && e.target.closest('[role="listbox"]')) {
      return;
    }
    cancelled = true;
    cleanup();
  };

  const handleTouchStart = (e: TouchEvent) => {
    if (e.target instanceof Element && e.target.closest('[role="listbox"]')) {
      touchStartY = null;
      return;
    }
    touchStartY = e.touches[0]?.clientY ?? null;
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (touchStartY === null) return;
    if (e.target instanceof Element && e.target.closest('[role="listbox"]')) {
      return;
    }
    const currentY = e.touches[0]?.clientY ?? touchStartY;
    // Ignore tiny <18px thumb jitter during input tap so Android taps never abort alignment
    if (Math.abs(currentY - touchStartY) > 18) {
      cancelled = true;
      cleanup();
    }
  };

  const performScrollCheck = (behavior: ScrollBehavior) => {
    if (cancelled || !targetEl.isConnected) return;

    const stickyBottom = measureStickyTopChromeHeight();
    const desiredTop = stickyBottom + extraTopPadding;
    const rect = targetEl.getBoundingClientRect();
    const visibleHeight = window.visualViewport?.height || window.innerHeight;

    // On mobile: align element neatly right under the sticky Header + StickyPageTabs
    // so both the search input AND the full scrollable dropdown sit above the keyboard
    const isCoveredByHeader = rect.top < desiredTop - 4;
    const isTooLowForKeyboard = alignTopOnMobile
      ? rect.top > desiredTop + 14
      : rect.bottom > visibleHeight - 28 || rect.top > visibleHeight * 0.45;

    if (!isCoveredByHeader && !isTooLowForKeyboard) {
      return;
    }

    const targetY = Math.max(0, window.scrollY + rect.top - desiredTop);
    if (Math.abs(targetY - window.scrollY) > 6) {
      window.scrollTo({ top: targetY, behavior });
    }
  };

  const handleViewportResize = () => {
    // Soft keyboard just finished opening or resizing visualViewport
    if (cancelled) return;
    requestAnimationFrame(() => performScrollCheck("smooth"));
  };

  const cleanup = () => {
    if (earlySettleTimer) {
      clearTimeout(earlySettleTimer);
      earlySettleTimer = null;
    }
    if (lateSettleTimer) {
      clearTimeout(lateSettleTimer);
      lateSettleTimer = null;
    }
    if (cleanupTimer) {
      clearTimeout(cleanupTimer);
      cleanupTimer = null;
    }
    window.removeEventListener("touchstart", handleTouchStart);
    window.removeEventListener("touchmove", handleTouchMove);
    window.removeEventListener("wheel", cancelOnWheel);
    window.visualViewport?.removeEventListener("resize", handleViewportResize);
  };

  // Never fight a human who deliberately scrolls the page
  window.addEventListener("touchstart", handleTouchStart, { passive: true });
  window.addEventListener("touchmove", handleTouchMove, { passive: true });
  window.addEventListener("wheel", cancelOnWheel, { passive: true });
  window.visualViewport?.addEventListener("resize", handleViewportResize);

  // 1. Immediate smooth scroll right after tap/open
  requestAnimationFrame(() => performScrollCheck("smooth"));

  // 2. Early settlement check (iOS / fast Android keyboard pop-up)
  earlySettleTimer = setTimeout(() => {
    performScrollCheck("smooth");
  }, 150);

  // 3. Late settlement check (Android Chrome / WebView keyboard animation finish)
  lateSettleTimer = setTimeout(() => {
    performScrollCheck("smooth");
  }, 380);

  // 4. Auto-cleanup listeners once keyboard animation window ends
  cleanupTimer = setTimeout(cleanup, 950);

  return cleanup;
}

/**
 * Shared hook for ALL searchable comboboxes across the website:
 * 1. On mobile (<1024px), smoothly aligns the combobox right below sticky chrome and
 *    calculates safe `dropdownMaxHeight` above the soft keyboard.
 * 2. On desktop (>=1024px), keeps the page calm (minimal nudge only if clipped at bottom)
 *    and leaves `dropdownMaxHeight` undefined so the inline dropdown never jitters on scroll.
 */
export function useMobileComboboxPositioning(
  isOpen: boolean,
  containerRef: RefObject<HTMLElement | null>,
  triggerRef: RefObject<HTMLElement | null>
): {
  dropdownMaxHeight: number | undefined;
  realignToTop: () => void;
} {
  const [dropdownMaxHeight, setDropdownMaxHeight] = useState<
    number | undefined
  >(undefined);

  const computeAvailableDropdownHeight = useCallback(() => {
    if (typeof window === "undefined" || !triggerRef.current) return;
    if (window.innerWidth >= 1024) {
      setDropdownMaxHeight(undefined);
      return;
    }
    const rect = triggerRef.current.getBoundingClientRect();
    const visibleHeight = window.visualViewport?.height || window.innerHeight;
    const spaceBelow = visibleHeight - rect.bottom - 14;
    // Keep dropdown clearly scrollable above mobile soft keyboard (min 170px, max 280px)
    const safeHeight = Math.max(170, Math.min(280, Math.floor(spaceBelow)));
    setDropdownMaxHeight(safeHeight);
  }, [triggerRef]);

  const realignToTop = useCallback(() => {
    if (typeof window === "undefined" || !containerRef.current) return;
    // On desktop, clicking an already-open search box should behave like a normal input (no scroll)
    if (window.innerWidth >= 1024) return;
    scrollElementAboveKeyboard(containerRef.current, {
      extraTopPadding: 10,
      alignTopOnMobile: true,
      minSpaceBelowPx: 300,
    });
    requestAnimationFrame(computeAvailableDropdownHeight);
  }, [containerRef, computeAvailableDropdownHeight]);

  useEffect(() => {
    if (!isOpen) {
      setDropdownMaxHeight(undefined);
      return;
    }

    const cancelScroll = scrollElementAboveKeyboard(containerRef.current, {
      extraTopPadding: 10,
      alignTopOnMobile: true,
      minSpaceBelowPx: 260,
    });

    // On desktop, skip scroll/resize dynamic height recalculation so inline dropdowns stay rock-solid
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      setDropdownMaxHeight(undefined);
      return () => {
        cancelScroll();
      };
    }

    const updateHeight = () => {
      requestAnimationFrame(computeAvailableDropdownHeight);
    };

    updateHeight();
    const t1 = setTimeout(updateHeight, 180);
    const t2 = setTimeout(updateHeight, 420);

    window.addEventListener("scroll", updateHeight, { passive: true });
    window.addEventListener("resize", updateHeight, { passive: true });
    window.visualViewport?.addEventListener("resize", updateHeight);
    window.visualViewport?.addEventListener("scroll", updateHeight);

    return () => {
      cancelScroll();
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("scroll", updateHeight);
      window.removeEventListener("resize", updateHeight);
      window.visualViewport?.removeEventListener("resize", updateHeight);
      window.visualViewport?.removeEventListener("scroll", updateHeight);
    };
  }, [isOpen, containerRef, computeAvailableDropdownHeight]);

  return { dropdownMaxHeight, realignToTop };
}

/**
 * Global mobile keyboard-safety hook: mounted once in App.tsx.
 * Automatically ensures ANY text/search/tel/email input or textarea across the website
 * never gets hidden behind the mobile soft keyboard when tapped on phones/tablets.
 *
 * Elements with `data-keyboard-scroll-handled="true"` manage their own container scroll
 * (e.g. SmartDocumentSelector, SmartDestinationSelector, RouteFinder combobox) and are
 * skipped here to prevent double-scrolling.
 */
export function useMobileKeyboardFocusAssist(): void {
  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return;
    }

    let activeCleanup: (() => void) | null = null;

    const handleFocusIn = (event: FocusEvent) => {
      if (window.innerWidth >= 1024) return;

      const target = event.target;
      if (!(target instanceof HTMLElement)) return;

      const isTextLikeInput =
        target instanceof HTMLTextAreaElement ||
        (target instanceof HTMLInputElement &&
          ![
            "checkbox",
            "radio",
            "button",
            "submit",
            "reset",
            "file",
            "range",
            "color",
            "hidden",
          ].includes((target.type || "text").toLowerCase()));

      if (!isTextLikeInput) return;

      // Skip inputs inside open modals/dialogs (modals handle their own internal scroll)
      // and inputs whose parent component explicitly handles scrolling
      if (
        target.closest('[aria-modal="true"], [data-fga-scroll-lock="true"]') ||
        target.dataset.keyboardScrollHandled === "true" ||
        target.closest('[data-keyboard-scroll-handled="true"]')
      ) {
        return;
      }

      if (activeCleanup) {
        activeCleanup();
        activeCleanup = null;
      }

      const isCombobox = target.getAttribute("role") === "combobox";

      // Prefer scrolling the labeled field container (label + input) when available
      const fieldWrapper =
        (target.closest("[data-keyboard-scroll-target]") as HTMLElement | null) ||
        target;

      activeCleanup = scrollElementAboveKeyboard(fieldWrapper, {
        extraTopPadding: isCombobox ? 10 : 14,
        alignTopOnMobile: isCombobox, // Comboboxes always glide cleanly to top so dropdown fits above keyboard
        minSpaceBelowPx: isCombobox ? 300 : 160,
      });
    };

    document.addEventListener("focusin", handleFocusIn, { passive: true });
    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      if (activeCleanup) {
        activeCleanup();
      }
    };
  }, []);
}
