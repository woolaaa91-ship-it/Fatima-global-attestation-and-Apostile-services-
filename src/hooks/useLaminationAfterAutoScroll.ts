import { useEffect, useRef } from "react";

const LAMINATION_AFTER_AUTOSCROLL_KEY = "fga_lamination_after_autoscroll_v1";
let memoryFallbackDone = false;

function hasLaminationAfterAutoScrolled(): boolean {
  if (memoryFallbackDone) return true;
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(LAMINATION_AFTER_AUTOSCROLL_KEY) === "1";
  } catch {
    return memoryFallbackDone;
  }
}

function markLaminationAfterAutoScrolled(): void {
  memoryFallbackDone = true;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LAMINATION_AFTER_AUTOSCROLL_KEY, "1");
  } catch {
    // Ignore storage quota/privacy mode errors; in-memory flag remains active
  }
}

/**
 * Triggers a gentle, silky one-time smooth vertical scroll inside the Lamination
 * Proof popup after the user lands on the "After: Back Plastic Opened + SDM & Notary Stamps"
 * slide and remains on it for `delayMs` (default: 2000ms).
 *
 * - Runs AT MOST ONCE per user across the entire website (persisted via localStorage).
 * - Immediately cancels if the user manually scrolls/touches/wheels, changes slides,
 *   or closes the popup before or during the scroll.
 * - Respects OS `prefers-reduced-motion`.
 */
export function useLaminationAfterAutoScroll(
  isPopupOpen: boolean,
  isAfterSlideActive: boolean,
  scrollContainerRef: React.RefObject<HTMLDivElement | null>,
  delayMs = 2000
): void {
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!isPopupOpen || !isAfterSlideActive) return;
    if (hasLaminationAfterAutoScrolled()) return;

    const container = scrollContainerRef.current;
    if (!container) return;

    let cancelled = false;

    const cancelAll = () => {
      cancelled = true;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    // If user manually scrolls or interacts vertically inside the popup, respect their control
    const handleUserInterrupt = () => {
      cancelAll();
    };

    const handleManualScroll = () => {
      // Only cancel during the waiting period if user already scrolled down manually
      if (timerRef.current !== null && container.scrollTop > 12) {
        cancelAll();
      }
    };

    container.addEventListener("touchstart", handleUserInterrupt, { passive: true });
    container.addEventListener("wheel", handleUserInterrupt, { passive: true });
    container.addEventListener("pointerdown", handleUserInterrupt, { passive: true });
    container.addEventListener("scroll", handleManualScroll, { passive: true });

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      if (cancelled || hasLaminationAfterAutoScrolled()) return;

      const el = scrollContainerRef.current;
      if (!el) return;

      const maxScrollTop = Math.max(0, el.scrollHeight - el.clientHeight);
      if (maxScrollTop <= 8) {
        // Entire popup content is already visible without vertical overflow — mark done silently
        markLaminationAfterAutoScrolled();
        return;
      }

      const startTop = el.scrollTop;
      const targetTop = maxScrollTop;
      if (targetTop - startTop <= 8) {
        markLaminationAfterAutoScrolled();
        return;
      }

      // Mark globally consumed right as the smooth scroll begins so it never repeats for this user
      markLaminationAfterAutoScrolled();

      const prefersReducedMotion =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion) {
        el.scrollTop = targetTop;
        return;
      }

      const durationMs = 850;
      const startTime = performance.now();

      const easeInOutCubic = (t: number) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const step = (now: number) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        el.scrollTop = startTop + (targetTop - startTop) * easeInOutCubic(progress);
        if (progress < 1) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          rafRef.current = null;
        }
      };

      rafRef.current = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      cancelAll();
      container.removeEventListener("touchstart", handleUserInterrupt);
      container.removeEventListener("wheel", handleUserInterrupt);
      container.removeEventListener("pointerdown", handleUserInterrupt);
      container.removeEventListener("scroll", handleManualScroll);
    };
  }, [isPopupOpen, isAfterSlideActive, scrollContainerRef, delayMs]);
}
