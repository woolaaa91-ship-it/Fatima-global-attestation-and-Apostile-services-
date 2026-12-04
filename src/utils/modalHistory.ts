import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import {
  hasOpenOverlayInStack,
  isOverlayBackStackHandlingPopState,
  useOverlayBackHandler,
} from "./overlayBackStack";

let activePopupCount = 0;
let ignoreAppPopStateUntil = 0;
let suppressPopupScrollRestoreUntil = 0;
let savedOriginalOverflow: string | null = null;
let savedOriginalPaddingRight: string | null = null;

export function suppressNextPopupScrollRestore(durationMs = 700): void {
  suppressPopupScrollRestoreUntil = Math.max(
    suppressPopupScrollRestoreUntil,
    Date.now() + durationMs
  );
}

export function isAnyImagePopupOpen(): boolean {
  return activePopupCount > 0 || hasOpenOverlayInStack();
}

export function shouldIgnoreAppPopState(): boolean {
  return (
    activePopupCount > 0 ||
    isOverlayBackStackHandlingPopState() ||
    Date.now() < ignoreAppPopStateUntil
  );
}

export function clearIgnoreAppPopState(): void {
  if (activePopupCount === 0 && !hasOpenOverlayInStack()) {
    ignoreAppPopStateUntil = 0;
  }
}

function notifyPopupStateChange(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("fga-modal-change"));
  }
}

function lockBodyScroll(): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  if (activePopupCount === 0) {
    savedOriginalOverflow = document.body.style.overflow;
    savedOriginalPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      const computedPaddingRight =
        parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${computedPaddingRight + scrollbarWidth}px`;
    }
    document.body.style.overflow = "hidden";
  }

  activePopupCount += 1;
  notifyPopupStateChange();
}

function unlockBodyScroll(): void {
  if (typeof document === "undefined") return;

  if (activePopupCount > 0) {
    activePopupCount -= 1;
  }

  if (activePopupCount === 0) {
    const restoredOverflow =
      savedOriginalOverflow && savedOriginalOverflow !== "hidden"
        ? savedOriginalOverflow
        : "";
    document.body.style.overflow = restoredOverflow;
    if (document.documentElement.style.overflow === "hidden") {
      document.documentElement.style.overflow = "";
    }
    savedOriginalOverflow = null;
    if (savedOriginalPaddingRight !== null) {
      document.body.style.paddingRight = savedOriginalPaddingRight;
      savedOriginalPaddingRight = null;
    }
  }

  notifyPopupStateChange();
}

/**
 * Returns the persistent sticky navbar bar height (excluding any open mobile drawer)
 * so section scrolling always lands cleanly below the sticky header.
 */
export function getStickyHeaderHeight(): number {
  if (typeof document === "undefined") return 64;
  const headerEl = document.querySelector("header");
  if (!headerEl) return 64;
  const topBar = headerEl.firstElementChild as HTMLElement | null;
  const rawHeight = topBar
    ? topBar.getBoundingClientRect().height
    : headerEl.getBoundingClientRect().height;
  if (!rawHeight || Number.isNaN(rawHeight)) return 64;
  return Math.min(Math.max(rawHeight, 48), 96);
}

/**
 * Safely scrolls the window and document root back to the top of the page.
 * Defaults to "instant" so SPA page navigation always opens at the very top (y = 0).
 */
export function scrollToPageTop(behavior: ScrollBehavior = "instant"): void {
  if (typeof window === "undefined") return;

  if (activePopupCount === 0 && typeof document !== "undefined") {
    if (savedOriginalOverflow !== null) {
      document.body.style.overflow =
        savedOriginalOverflow !== "hidden" ? savedOriginalOverflow : "";
      savedOriginalOverflow = null;
    } else if (document.body.style.overflow === "hidden") {
      document.body.style.overflow = "";
    }
    if (document.documentElement.style.overflow === "hidden") {
      document.documentElement.style.overflow = "";
    }
    if (savedOriginalPaddingRight !== null) {
      document.body.style.paddingRight = savedOriginalPaddingRight;
      savedOriginalPaddingRight = null;
    }
  }

  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const effectiveBehavior: ScrollBehavior =
    prefersReduced && behavior === "smooth" ? "instant" : behavior;

  if (effectiveBehavior === "instant" || effectiveBehavior === "auto") {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
    if (typeof document !== "undefined") {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
    return;
  }

  try {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  } catch {
    window.scrollTo(0, 0);
  }
}

// Note: Route-level popstate scroll restoration is handled deterministically with "instant" behavior in App.tsx and smartBackNavigation.ts.

/**
 * Returns combined height of the sticky navbar PLUS any sticky on-page tab strip
 * (`StickyPageTabs`) so mobile route-result scrolls always begin cleanly at the
 * very top of the result box and never hide underneath sticky bars.
 */
export function getTotalStickyTopOffset(): number {
  const headerHeight = getStickyHeaderHeight();
  if (typeof document === "undefined") return headerHeight;

  const stickyTabsNav = document.querySelector(
    'nav[aria-label="On-page section navigation"]'
  );
  const stickyTabsBar = stickyTabsNav?.closest(".sticky") as HTMLElement | null;
  if (stickyTabsBar) {
    const barHeight = stickyTabsBar.getBoundingClientRect().height;
    if (barHeight > 0 && barHeight < 120) {
      return Math.round(headerHeight + barHeight);
    }
  }
  return Math.round(headerHeight);
}

/**
 * Smoothly glides a newly revealed route result card so the very start (top edge)
 * of the result box sits cleanly below the sticky navbar and any sticky tab bar on mobile.
 */
export function scrollToRouteResult(
  element: HTMLElement | null,
  extraOffsetPx = 14
): void {
  if (typeof window === "undefined" || !element) return;

  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stickyOffset = getTotalStickyTopOffset() + extraOffsetPx;
  const rect = element.getBoundingClientRect();
  const currentScrollY =
    window.scrollY ??
    window.pageYOffset ??
    document.documentElement.scrollTop ??
    0;

  // Never scroll further down than the exact start of the result card
  const targetY = Math.max(
    0,
    Math.round(currentScrollY + rect.top - stickyOffset)
  );

  try {
    window.scrollTo({
      top: targetY,
      left: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  } catch {
    window.scrollTo(0, targetY);
  }
}

/**
 * Scrolls to a specific target section ID with automatic sticky-header offset compensation,
 * hash history preservation, browser Back button scroll position restoration,
 * and prefers-reduced-motion accessibility compliance.
 */
export function scrollToSectionById(
  rawSectionId: string,
  behavior: ScrollBehavior = "smooth",
  options?: { pushHash?: boolean; recordScrollHistory?: boolean }
): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  const cleanId = rawSectionId.replace(/^\/?#/, "").trim();
  if (!cleanId) return false;

  if (activePopupCount === 0) {
    if (document.body.style.overflow === "hidden") {
      document.body.style.overflow = "";
    }
    if (document.documentElement.style.overflow === "hidden") {
      document.documentElement.style.overflow = "";
    }
  }

  // Ensure any deferred next/dynamic below-the-fold sections hydrate immediately on anchor click
  window.dispatchEvent(
    new CustomEvent("fga-force-load-dynamic", { detail: cleanId })
  );

  const elem =
    document.getElementById(cleanId) ||
    (cleanId === "document-safety-trust" || cleanId === "document-safety-protocol"
      ? document.getElementById("document-safety-protocol") ||
        document.getElementById("document-safety-trust")
      : null);
  if (!elem) return false;

  const headerOffset = getStickyHeaderHeight() + 8;
  const rect = elem.getBoundingClientRect();
  const currentScrollY =
    window.scrollY ??
    window.pageYOffset ??
    document.documentElement.scrollTop ??
    0;
  const targetY = Math.max(0, rect.top + currentScrollY - headerOffset);

  // Push URL hash and preserve exact previous scroll position in History state if requested
  if (options?.pushHash) {
    try {
      const existingState =
        window.history.state && typeof window.history.state === "object"
          ? window.history.state
          : {};

      // 1. Save current scroll position on existing history state
      window.history.replaceState(
        { ...existingState, __fgaScrollY: currentScrollY },
        ""
      );

      // 2. Push new hash state so browser Back button returns to exact previous position
      window.history.pushState(
        { ...existingState, __fgaScrollY: currentScrollY, __fgaTargetSection: cleanId },
        "",
        `#${cleanId}`
      );
    } catch {
      // Browser environment history pushState fallback
    }
  }

  // Accessibility: Check OS prefers-reduced-motion setting
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const effectiveBehavior: ScrollBehavior = prefersReduced ? "instant" : behavior;

  try {
    window.scrollTo({ top: targetY, left: 0, behavior: effectiveBehavior });
  } catch {
    window.scrollTo(0, targetY);
  }
  return true;
}

/**
 * Prevents the classic single-open accordion scroll-jump bug where collapsing a tall
 * panel above yanks the newly clicked item off the top of the screen behind the sticky header.
 *
 * Call `captureBeforeOpen(cardEl)` right before opening a new item. On the exact
 * pre-paint frame (`useLayoutEffect`), this compensates `window.scrollY` instantly so
 * the clicked header never teleports off-screen, then smoothly glides the opened card
 * cleanly below the sticky navbar if it sits too low or extends below the viewport.
 */
export function useAccordionScrollAnchor(
  activeKey: string | number | null,
  options?: { preferTopOnOpen?: boolean }
): (element: HTMLElement | null) => void {
  const preferTopOnOpen = options?.preferTopOnOpen ?? false;
  const pendingRef = useRef<{
    element: HTMLElement;
    prevTop: number;
  } | null>(null);
  const rafRef = useRef<number | null>(null);

  const captureBeforeOpen = useCallback((element: HTMLElement | null) => {
    if (!element || typeof window === "undefined") {
      pendingRef.current = null;
      return;
    }
    pendingRef.current = {
      element,
      prevTop: element.getBoundingClientRect().top,
    };
  }, []);

  useLayoutEffect(() => {
    const pending = pendingRef.current;
    if (!pending || typeof window === "undefined") return;
    pendingRef.current = null;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const { element, prevTop } = pending;
    if (!document.body.contains(element)) return;

    const headerOffset = getStickyHeaderHeight() + 12;
    const viewportHeight = window.innerHeight || 720;
    const currentScrollY =
      window.scrollY ??
      window.pageYOffset ??
      document.documentElement.scrollTop ??
      0;

    // 1. Pre-paint instant scroll compensation:
    // Keep the clicked card right where the user tapped it (never hidden behind sticky header).
    const safeStartTop = Math.max(
      headerOffset,
      Math.min(prevTop, viewportHeight - 96)
    );
    const rectNow = element.getBoundingClientRect();
    const delta = rectNow.top - safeStartTop;

    if (Math.abs(delta) > 2) {
      const anchoredY = Math.max(0, currentScrollY + delta);
      try {
        window.scrollTo({
          top: anchoredY,
          left: 0,
          behavior: "instant" as ScrollBehavior,
        });
      } catch {
        window.scrollTo(0, anchoredY);
      }
    }

    // 2. Post-paint gentle alignment:
    // If the newly opened card is a long guide (preferTopOnOpen) or its answer extends
    // below the viewport, smoothly bring its header cleanly below the sticky navbar.
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      if (!document.body.contains(element)) return;

      const freshRect = element.getBoundingClientRect();
      const isCutOffTop = freshRect.top < headerOffset - 2;
      const isCutOffBottom = freshRect.bottom > viewportHeight - 16;
      const isBelowIdealTop = freshRect.top > headerOffset + 20;

      if (isCutOffTop || (isBelowIdealTop && (preferTopOnOpen || isCutOffBottom))) {
        const freshScrollY =
          window.scrollY ??
          window.pageYOffset ??
          document.documentElement.scrollTop ??
          0;
        const targetY = Math.max(0, freshScrollY + freshRect.top - headerOffset);
        const prefersReduced =
          typeof window.matchMedia === "function" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        try {
          window.scrollTo({
            top: targetY,
            left: 0,
            behavior: prefersReduced ? ("instant" as ScrollBehavior) : "smooth",
          });
        } catch {
          window.scrollTo(0, targetY);
        }
      }
    });
  }, [activeKey, preferTopOnOpen]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return captureBeforeOpen;
}

/**
 * Manages centralized History API Back button interception (via overlayBackStack),
 * Escape key closing, body overflow='hidden' lock while open, and exact scroll
 * position restoration when closed via Close button or Android/browser Back.
 */
export function useImagePopupHistory(
  isOpen: boolean,
  onCloseAndReset: () => void,
  popupId: string
): void {
  const onCloseRef = useRef(onCloseAndReset);
  onCloseRef.current = onCloseAndReset;

  const savedScrollYRef = useRef<number>(0);
  const savedScrollXRef = useRef<number>(0);
  const openedPathnameRef = useRef<string>("");

  // Delegate Back button & Escape handling to the single global overlay stack
  const handleOverlayClose = useCallback(() => {
    onCloseRef.current();
  }, []);

  useOverlayBackHandler(isOpen, handleOverlayClose, {
    id: `popup:${popupId}`,
    level: "modal",
  });

  useEffect(() => {
    if (!isOpen || typeof window === "undefined") {
      return;
    }

    const startY =
      window.scrollY ??
      window.pageYOffset ??
      document.documentElement.scrollTop ??
      0;
    const startX =
      window.scrollX ??
      window.pageXOffset ??
      document.documentElement.scrollLeft ??
      0;

    savedScrollYRef.current = startY;
    savedScrollXRef.current = startX;
    openedPathnameRef.current = window.location.pathname || "/";

    lockBodyScroll();

    return () => {
      unlockBodyScroll();

      const currentPathname = window.location.pathname || "/";
      if (currentPathname !== openedPathnameRef.current) {
        return;
      }

      const restoreY = savedScrollYRef.current;
      const restoreX = savedScrollXRef.current;
      const shouldSuppressScrollRestore = () =>
        Date.now() < suppressPopupScrollRestoreUntil;

      if (!shouldSuppressScrollRestore()) {
        window.scrollTo(restoreX, restoreY);
        requestAnimationFrame(() => {
          if (!shouldSuppressScrollRestore()) {
            window.scrollTo(restoreX, restoreY);
          }
        });
      }
    };
  }, [isOpen, popupId]);
}

