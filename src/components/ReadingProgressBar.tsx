import React, { useEffect, useRef } from "react";

interface ReadingProgressBarProps {
  currentPath: string;
}

/**
 * Razor-thin, compositor-only (transform: scaleX) reading progress indicator
 * for long inner guides, country routes, and service pages.
 * Zero React re-renders during scroll; respects prefers-reduced-motion and print mode.
 */
export const ReadingProgressBar: React.FC<ReadingProgressBarProps> = React.memo(
  ({ currentPath }) => {
    const barRef = useRef<HTMLDivElement | null>(null);
    const trackRef = useRef<HTMLDivElement | null>(null);

    const isEligibleRoute = currentPath !== "/" && currentPath !== "/thank-you";

    useEffect(() => {
      if (!isEligibleRoute || typeof window === "undefined") {
        if (trackRef.current) trackRef.current.style.opacity = "0";
        if (barRef.current) barRef.current.style.transform = "scaleX(0)";
        return;
      }

      const prefersReducedMotion =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) {
        if (trackRef.current) trackRef.current.style.opacity = "0";
        return;
      }

      let rafId: number | null = null;

      const updateProgress = () => {
        const docEl = document.documentElement;
        const scrollTop =
          window.scrollY || window.pageYOffset || docEl.scrollTop || 0;
        const scrollableHeight = docEl.scrollHeight - window.innerHeight;

        // Only show on meaningfully long pages (> 1.6x viewport height) once scrolled past top
        if (scrollableHeight < window.innerHeight * 0.6 || scrollTop < 80) {
          if (trackRef.current) trackRef.current.style.opacity = "0";
          if (barRef.current) barRef.current.style.transform = "scaleX(0)";
          return;
        }

        const ratio = Math.min(1, Math.max(0, scrollTop / scrollableHeight));
        if (trackRef.current) trackRef.current.style.opacity = "1";
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }
      };

      const onScrollOrResize = () => {
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          updateProgress();
        });
      };

      updateProgress();
      window.addEventListener("scroll", onScrollOrResize, { passive: true });
      window.addEventListener("resize", onScrollOrResize, { passive: true });

      return () => {
        window.removeEventListener("scroll", onScrollOrResize);
        window.removeEventListener("resize", onScrollOrResize);
        if (rafId !== null) window.cancelAnimationFrame(rafId);
      };
    }, [isEligibleRoute, currentPath]);

    if (!isEligibleRoute) return null;

    return (
      <div
        ref={trackRef}
        aria-hidden="true"
        className="print:hidden fixed top-0 left-0 right-0 z-[190] h-[2.5px] bg-slate-900/5 pointer-events-none select-none opacity-0 transition-opacity duration-200"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#0F766E] via-[#14B8A6] to-[#D49B27] will-change-transform"
        />
      </div>
    );
  }
);

ReadingProgressBar.displayName = "ReadingProgressBar";
export default ReadingProgressBar;
