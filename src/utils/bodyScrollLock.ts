import { useEffect } from "react";

/**
 * FATIMA GLOBAL ATTESTATION — Single-Source-of-Truth Mobile & Desktop Scroll Lock
 *
 * Guarantees that:
 * 1. Whenever ANY visible popup / modal (`[aria-modal="true"]`) is open, the
 *    background page is completely frozen on Android Chrome, iOS Safari, and Desktop.
 * 2. Scrollable content inside the modal scrolls smoothly (`overscroll-behavior: contain`).
 * 3. Closing ANY popup ALWAYS cleanly releases every scroll-lock style and restores
 *    the exact prior scroll position without ever leaving `overflow: hidden` or
 *    `position: fixed` stuck on `html` or `body`.
 * 4. Normal page scrolling stays 100% jitter-free: the observer ignores routine
 *    `class`/`style` changes and includes a passive self-healing guard on touch/wheel.
 */

let manualLockCount = 0;
let isDomModalActive = false;
let isLocked = false;
let savedScrollY = 0;
let lockedPathname = "";
let suppressNextRestoreUntil = 0;
let observerInstalled = false;

export function isBodyScrollLocked(): boolean {
  return isLocked;
}

export function getLockedBodyScrollY(): number {
  return isLocked ? savedScrollY : 0;
}

export function suppressNextBodyScrollRestore(durationMs = 700): void {
  suppressNextRestoreUntil = Math.max(
    suppressNextRestoreUntil,
    Date.now() + durationMs
  );
}

function isElementVisiblyModal(el: HTMLElement): boolean {
  if (!el.isConnected) return false;
  if (el.hasAttribute("hidden") || el.getAttribute("aria-hidden") === "true") {
    return false;
  }
  const style = window.getComputedStyle(el);
  if (
    style.display === "none" ||
    style.visibility === "hidden" ||
    style.pointerEvents === "none"
  ) {
    return false;
  }
  const opacity = parseFloat(style.opacity || "1");
  if (Number.isFinite(opacity) && opacity < 0.05) {
    return false;
  }
  const rect = el.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) {
    return false;
  }
  return true;
}

function hasVisibleModalInDom(): boolean {
  if (typeof document === "undefined") return false;
  const modals = document.querySelectorAll<HTMLElement>(
    '[aria-modal="true"], [data-fga-scroll-lock="true"]'
  );
  for (let i = 0; i < modals.length; i += 1) {
    if (isElementVisiblyModal(modals[i])) {
      return true;
    }
  }
  return false;
}

function isScrollableAncestorInsideModal(target: EventTarget | null): boolean {
  const startEl =
    target instanceof Element
      ? target
      : target instanceof Node
        ? target.parentElement
        : null;
  if (!startEl) return false;

  const modalRoot = startEl.closest(
    '[aria-modal="true"], [data-fga-scroll-lock="true"]'
  );
  if (!modalRoot) return false;

  let node: Element | null = startEl;
  while (node && node !== modalRoot) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const overflowX = style.overflowX;
    const canScrollY =
      (overflowY === "auto" || overflowY === "scroll") &&
      node.scrollHeight > node.clientHeight + 1;
    const canScrollX =
      (overflowX === "auto" || overflowX === "scroll") &&
      node.scrollWidth > node.clientWidth + 1;

    if (canScrollY || canScrollX) {
      return true;
    }
    node = node.parentElement;
  }

  const rootStyle = window.getComputedStyle(modalRoot);
  if (
    (rootStyle.overflowY === "auto" || rootStyle.overflowY === "scroll") &&
    modalRoot.scrollHeight > modalRoot.clientHeight + 1
  ) {
    return true;
  }

  return false;
}

function clearAllBodyLockStyles(): void {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  const body = document.body;

  html.classList.remove("fga-scroll-locked");
  body.classList.remove("fga-scroll-locked");

  body.style.position = "";
  body.style.top = "";
  body.style.left = "";
  body.style.right = "";
  body.style.width = "";
  body.style.overflow = "";
  body.style.paddingRight = "";
  html.style.overflow = "";
}

function restoreWindowScroll(y: number): void {
  if (typeof window === "undefined" || y <= 0) return;
  if (Date.now() < suppressNextRestoreUntil) return;
  if (lockedPathname && window.location.pathname !== lockedPathname) return;

  try {
    window.scrollTo({ top: y, left: 0, behavior: "instant" as ScrollBehavior });
  } catch {
    window.scrollTo(0, y);
  }
}

function releaseBodyScrollLockInternal(shouldRestorePosition = true): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  document.removeEventListener("touchmove", handleLockedTouchMove);
  clearAllBodyLockStyles();

  const wasLocked = isLocked;
  const restoreY = savedScrollY;
  isLocked = false;
  savedScrollY = 0;

  if (wasLocked && shouldRestorePosition && restoreY > 0) {
    restoreWindowScroll(restoreY);
  }
}

function handleLockedTouchMove(event: TouchEvent): void {
  if (!isLocked) {
    document.removeEventListener("touchmove", handleLockedTouchMove);
    return;
  }

  // Self-heal immediately if no modal is actually open anymore
  if (manualLockCount === 0 && !hasVisibleModalInDom()) {
    isDomModalActive = false;
    releaseBodyScrollLockInternal(true);
    return;
  }

  // Allow pinch-zoom gestures
  if (event.touches.length > 1) return;

  if (!isScrollableAncestorInsideModal(event.target) && event.cancelable) {
    event.preventDefault();
  }
}

function applyBodyScrollLock(): void {
  if (
    isLocked ||
    typeof window === "undefined" ||
    typeof document === "undefined"
  ) {
    return;
  }

  const html = document.documentElement;
  const body = document.body;

  savedScrollY = Math.max(
    0,
    window.scrollY ||
      window.pageYOffset ||
      html.scrollTop ||
      body.scrollTop ||
      0
  );
  lockedPathname = window.location.pathname || "/";

  const scrollbarWidth = Math.max(0, window.innerWidth - html.clientWidth);

  html.classList.add("fga-scroll-locked");
  body.classList.add("fga-scroll-locked");

  html.style.overflow = "hidden";
  body.style.position = "fixed";
  body.style.top = `-${savedScrollY}px`;
  body.style.left = "0";
  body.style.right = "0";
  body.style.width = "100%";
  body.style.overflow = "hidden";
  if (scrollbarWidth > 0) {
    body.style.paddingRight = `${scrollbarWidth}px`;
  }

  document.addEventListener("touchmove", handleLockedTouchMove, {
    passive: false,
  });

  isLocked = true;
}

function syncLockState(): void {
  const shouldLock = manualLockCount > 0 || isDomModalActive;
  if (shouldLock && !isLocked) {
    applyBodyScrollLock();
  } else if (!shouldLock && isLocked) {
    releaseBodyScrollLockInternal(true);
  } else if (!shouldLock && !isLocked && typeof document !== "undefined") {
    // Belt-and-suspenders guard: if anything left stale overflow/fixed styles behind, wipe them immediately
    const body = document.body;
    const html = document.documentElement;
    if (
      body.style.overflow === "hidden" ||
      body.style.position === "fixed" ||
      html.style.overflow === "hidden" ||
      body.classList.contains("fga-scroll-locked") ||
      html.classList.contains("fga-scroll-locked")
    ) {
      clearAllBodyLockStyles();
    }
  }
}

/**
 * Safely releases any stale scroll lock if no visible modal exists.
 * Ideal for route transitions, scrollToPageTop, and passive touch/wheel failsafes.
 */
export function forceUnlockBodyScroll(options?: {
  restorePosition?: boolean;
  ignoreManualCount?: boolean;
}): void {
  if (typeof document === "undefined") return;
  const modalVisible = hasVisibleModalInDom();
  if (modalVisible && !options?.ignoreManualCount) {
    return;
  }
  if (options?.ignoreManualCount) {
    manualLockCount = 0;
  }
  isDomModalActive = false;
  if (manualLockCount === 0) {
    releaseBodyScrollLockInternal(options?.restorePosition ?? false);
  }
}

export function acquireBodyScrollLock(): () => void {
  manualLockCount += 1;
  syncLockState();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    manualLockCount = Math.max(0, manualLockCount - 1);
    isDomModalActive = hasVisibleModalInDom();
    syncLockState();
    // Double-check on next animation frame in case React finishes unmounting an exiting modal DOM node after effect cleanup
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        isDomModalActive = hasVisibleModalInDom();
        syncLockState();
      });
    }
  };
}

export function useBodyScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active) return;
    return acquireBodyScrollLock();
  }, [active]);
}

/**
 * Installs a lightweight MutationObserver + passive touch/wheel self-healing guard
 * so EVERY visible modal/popup across the site freezes background scrolling while
 * open, and NEVER leaves page scrolling stuck after closing.
 */
export function installGlobalModalScrollLock(): void {
  if (
    observerInstalled ||
    typeof window === "undefined" ||
    typeof document === "undefined"
  ) {
    return;
  }
  observerInstalled = true;

  let rafId: number | null = null;
  const checkModals = () => {
    rafId = null;
    const active = hasVisibleModalInDom();
    if (active !== isDomModalActive) {
      isDomModalActive = active;
      syncLockState();
    } else if (!active && manualLockCount === 0 && isLocked) {
      releaseBodyScrollLockInternal(true);
    }
  };

  const scheduleCheck = (mutations: MutationRecord[]) => {
    // Ignore attribute mutations directly on html/body to prevent self-triggering loops
    const hasRelevantMutation = mutations.some(
      (m) =>
        m.type === "childList" ||
        (m.target !== document.body && m.target !== document.documentElement)
    );
    if (!hasRelevantMutation) return;
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(checkModals);
  };

  // Watch ONLY childList & modal visibility attributes (NEVER "class"/"style", which spam during normal scroll!)
  const observer = new MutationObserver(scheduleCheck);
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["aria-modal", "aria-hidden", "hidden", "data-fga-scroll-lock"],
  });

  // Passive self-healing failsafe: if the user touches or scrolls the page and NO visible
  // modal is open, instantly clear any lingering lock so scrolling NEVER feels stuck.
  const ensureUnlockedIfNoModal = () => {
    if (manualLockCount > 0) return;
    const body = document.body;
    const html = document.documentElement;
    const hasStaleLock =
      isLocked ||
      body.style.overflow === "hidden" ||
      body.style.position === "fixed" ||
      html.style.overflow === "hidden" ||
      body.classList.contains("fga-scroll-locked");

    if (!hasStaleLock) return;

    if (!hasVisibleModalInDom()) {
      isDomModalActive = false;
      releaseBodyScrollLockInternal(true);
    }
  };

  window.addEventListener("touchstart", ensureUnlockedIfNoModal, {
    passive: true,
  });
  window.addEventListener("wheel", ensureUnlockedIfNoModal, {
    passive: true,
  });

  // Initial pass
  isDomModalActive = hasVisibleModalInDom();
  syncLockState();
}
