import React, { useEffect, useRef, useState } from "react";

/**
 * Shared reduced-motion media query hook.
 */
function usePrefersReducedMotion(): boolean {
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  return reducedMotion;
}

/**
 * Shared continuous IntersectionObserver visibility hook.
 * - Sets `isVisible = true` ONLY when scrolled into view.
 * - Sets `isVisible = false` when scrolled out of view so animations cleanly reset.
 * - Respects `prefers-reduced-motion: reduce`.
 */
export function useElementVisibility<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.2
) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setIsVisible(false);
      return;
    }
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, threshold]);

  return { ref, isVisible: isVisible && !reducedMotion, reducedMotion };
}

/* ============================================================================
   1. ROUTE FINDER: The Flying Paper Plane + Subtle Glowing Dot (Step 1 -> Step 3)
   - Trigger: IntersectionObserver (`isVisible` true on scroll into view)
   - Timing: Continuous 5s CSS infinite loop (2s flight + 3s pause)
   - Reset: Stops off-screen and restarts cleanly when user leaves & comes back
   - Pointer Events: Strictly `pointer-events-none` | Zero CLS fixed height
   ============================================================================ */
export const RoutePaperPlaneEasterEgg: React.FC = () => {
  const { ref, isVisible, reducedMotion } =
    useElementVisibility<HTMLDivElement>(0.2);
  const [loopKey, setLoopKey] = useState<number>(0);

  useEffect(() => {
    if (isVisible && !reducedMotion) {
      setLoopKey((k) => k + 1);
    }
  }, [isVisible, reducedMotion]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none relative w-full h-7 sm:h-8 -mb-1 overflow-hidden select-none"
    >
      {!reducedMotion && isVisible && (
        <React.Fragment key={loopKey}>
          {/* Subtle dotted flight line connecting Step 1 -> Step 2 -> Step 3 */}
          <svg
            viewBox="0 0 600 32"
            preserveAspectRatio="none"
            className="fga-plane-trail absolute inset-x-4 sm:inset-x-8 bottom-1.5 w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)] h-6 origin-left pointer-events-none"
            fill="none"
          >
            <path
              d="M6 25 Q 150 4, 300 18 T 594 12"
              stroke="#5EEAD4"
              strokeWidth="1.8"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
          </svg>

          {/* GPU-composited left-to-right 5s infinite loop (2s active + 3s pause) */}
          <div className="fga-plane-flight absolute inset-x-3 sm:inset-x-6 bottom-0.5 flex items-center pointer-events-none">
            <div className="fga-plane-arc inline-flex items-center -ml-2 pointer-events-none">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(94,234,212,0.9)] mr-1 shrink-0" />
              <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" fill="none">
                <path
                  d="M2.5 13.4L24.8 4.4L19.4 23.6L12.7 17.5L20.8 8.7L10.3 15.8L2.5 13.4Z"
                  fill="#5EEAD4"
                />
                <path
                  d="M24.8 4.4L10.3 15.8L12.7 17.5L24.8 4.4Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M10.3 15.8L11.7 22.8L14.9 19.5L12.7 17.5L10.3 15.8Z"
                  fill="#14B8A6"
                />
              </svg>
            </div>
          </div>
        </React.Fragment>
      )}
    </div>
  );
};

/* ============================================================================
   Shared Viewport 3-Play Animation Hook (No 30s Loop, Replays on Return)
   - Trigger: IntersectionObserver when section enters viewport.
   - Sequence: Wait brief delay -> Play EXACTLY 3 times -> STOP completely.
   - NO 30-second repeating loop while user remains on the section.
   - Reset: When user scrolls away / leaves and comes back, resets cleanly
     and plays 3 times again on arrival, then stops.
   - Respects `prefers-reduced-motion: reduce`.
   ============================================================================ */
export interface ViewportThreePlayOptions {
  threshold?: number;
  delayMs?: number;
  passDurationMs?: number;
  playCount?: number;
  maxStaggerMs?: number;
}

export function useViewportThreePlayAnimation<
  T extends HTMLElement = HTMLDivElement
>(options: ViewportThreePlayOptions = {}) {
  const {
    threshold = 0.18,
    delayMs = 450,
    passDurationMs = 1600,
    playCount = 3,
    maxStaggerMs = 0,
  } = options;

  const { ref, isVisible, reducedMotion } = useElementVisibility<T>(threshold);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playKey, setPlayKey] = useState<number>(0);

  useEffect(() => {
    if (!isVisible || reducedMotion) {
      setIsPlaying(false);
      return;
    }

    let delayTimer: number | null = null;
    let stopTimer: number | null = null;
    let cancelled = false;

    delayTimer = window.setTimeout(() => {
      if (cancelled) return;
      setPlayKey((k) => k + 1);
      setIsPlaying(true);

      // Play exactly 3 times then STOP completely (no 30s repeat loop)
      stopTimer = window.setTimeout(() => {
        if (cancelled) return;
        setIsPlaying(false);
      }, passDurationMs * playCount + maxStaggerMs + 160);
    }, delayMs);

    return () => {
      cancelled = true;
      if (delayTimer !== null) window.clearTimeout(delayTimer);
      if (stopTimer !== null) window.clearTimeout(stopTimer);
    };
  }, [isVisible, reducedMotion, delayMs, passDurationMs, playCount, maxStaggerMs]);

  return { ref, isPlaying: isPlaying && !reducedMotion, playKey, reducedMotion };
}

/* ============================================================================
   Reusable Luxury Trust Icon Easter Egg (Exact Safety Padlock / Shield Quality)
   - Diagonal glass sheen sweep + tactile icon pop + warm gold star glint
   - Plays 3 times when scrolled into view, then STOPS (no 30s repeat)
   - Replays 3 times cleanly if the user scrolls away and returns
   - Strictly `pointer-events-none` | Zero CLS fixed box
   ============================================================================ */
export const LuxuryTrustIconEasterEgg: React.FC<{
  icon: React.ReactNode;
  isPlaying: boolean;
  playKey: number;
  staggerMs?: number;
  tone?: "teal" | "emerald" | "interactive" | "dark";
  className?: string;
}> = ({
  icon,
  isPlaying,
  playKey,
  staggerMs = 0,
  tone = "teal",
  className = "",
}) => {
  const staggerStyle = isPlaying
    ? ({ "--trust-stagger": `${staggerMs}ms` } as React.CSSProperties)
    : undefined;

  const boxToneClass =
    tone === "dark"
      ? "w-8 h-8 rounded-xl bg-gradient-to-br from-teal-500/25 via-teal-400/15 to-amber-400/15 border border-teal-400/35 text-teal-300 shadow-[0_2px_8px_rgba(0,0,0,0.2)]"
      : tone === "interactive"
      ? "w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-teal-100 via-white to-emerald-50 border border-teal-300/90 text-teal-800 group-hover:from-teal-700 group-hover:via-teal-700 group-hover:to-teal-800 group-hover:text-white group-hover:border-teal-700 shadow-[0_2px_6px_rgba(15,118,110,0.12)]"
      : tone === "emerald"
      ? "w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-50 via-white to-teal-50/90 border border-emerald-200/90 text-teal-700 group-hover:from-teal-700 group-hover:via-teal-700 group-hover:to-teal-800 group-hover:text-white group-hover:border-teal-700 shadow-[0_2px_6px_rgba(15,118,110,0.09)]"
      : "w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-teal-50 via-white to-amber-50/80 border border-teal-200/90 text-teal-700 group-hover:from-teal-700 group-hover:via-teal-700 group-hover:to-teal-800 group-hover:text-white group-hover:border-teal-700 shadow-[0_2px_6px_rgba(11,37,69,0.08)]";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative inline-flex items-center justify-center shrink-0 select-none transition-colors duration-200 ${boxToneClass} ${className}`}
    >
      {/* Expanding outer teal halo ring (plays 3x then stops) */}
      {isPlaying && (
        <span
          key={`ring-${playKey}`}
          style={staggerStyle}
          className={`fga-trust-badge-ring-3x pointer-events-none absolute inset-0 rounded-xl border ${
            tone === "dark" ? "border-teal-300/60" : "border-teal-500/45"
          }`}
        />
      )}

      {/* Clipped inner sheen layer so glass glint sweeps cleanly across the icon badge */}
      <span className="pointer-events-none absolute inset-0 rounded-xl overflow-hidden">
        {isPlaying && (
          <span
            key={`shine-${playKey}`}
            style={staggerStyle}
            className={`fga-trust-badge-shine-3x pointer-events-none absolute inset-y-0 -left-full z-20 w-full bg-gradient-to-r from-transparent ${
              tone === "dark" ? "via-white/50" : "via-white/90"
            } to-transparent`}
          />
        )}
      </span>

      {/* Tactile 3x pop icon wrapper */}
      <span
        key={isPlaying ? `icon-${playKey}` : "icon-rest"}
        style={staggerStyle}
        className={`relative z-10 inline-flex items-center justify-center pointer-events-none ${
          isPlaying ? "fga-trust-badge-pop-3x" : ""
        }`}
      >
        {icon}
      </span>

      {/* Warm gold 4-point corner sparkle glint (identical to Safety Shield) */}
      {isPlaying && (
        <svg
          key={`glint-${playKey}`}
          style={staggerStyle}
          viewBox="0 0 12 12"
          className="fga-trust-badge-glint-3x pointer-events-none absolute -top-0.5 -right-0.5 z-30 w-2.5 h-2.5"
          fill="none"
        >
          <path
            d="M6 0.5L7.1 4.9L11.5 6L7.1 7.1L6 11.5L4.9 7.1L0.5 6L4.9 4.9L6 0.5Z"
            fill="#F59E0B"
          />
        </svg>
      )}
    </div>
  );
};

/* ============================================================================
   2A. DOCUMENT SAFETY (Hard Plastic Cover): Elevated Luxury Locking Padlock
   - Trigger: IntersectionObserver -> Wait 0.5s -> Play 3x -> STOP (No 30s repeat)
   - Replays 3x cleanly if the user scrolls away and comes back.
   - Pointer Events: Strictly `pointer-events-none` | Zero CLS fixed box
   ============================================================================ */
export const SafetyPadlockEasterEgg: React.FC = () => {
  const { ref, isPlaying, playKey, reducedMotion } =
    useViewportThreePlayAnimation<HTMLDivElement>({
      threshold: 0.2,
      delayMs: 500,
      passDurationMs: 1600,
      playCount: 3,
    });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none relative inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-teal-50 via-white to-amber-50/90 border border-teal-200/90 shadow-[0_2px_6px_rgba(11,37,69,0.08)] shrink-0 select-none"
    >
      {!reducedMotion && isPlaying && (
        <React.Fragment key={playKey}>
          <span className="fga-lock-ring-3x pointer-events-none absolute inset-0 rounded-xl border border-teal-500/45" />
          <svg
            viewBox="0 0 14 14"
            className="fga-lock-sparks-3x absolute -top-1.5 -right-1.5 w-3.5 h-3.5 pointer-events-none"
            fill="none"
          >
            <path
              d="M3.5 10.5L5.8 6.2M8.8 9.2L12.2 8M7 3.2L8 0.8"
              stroke="#D97706"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </React.Fragment>
      )}

      <svg
        key={isPlaying ? `padlock-${playKey}` : "padlock-rest"}
        viewBox="0 0 28 28"
        className={`w-6 h-6 sm:w-7 sm:h-7 pointer-events-none ${
          isPlaying ? "fga-padlock-click-3x" : ""
        }`}
        fill="none"
      >
        <defs>
          <linearGradient
            id="fgaPadlockBodyGrad"
            x1="6"
            y1="12"
            x2="22"
            y2="25"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0F766E" />
            <stop offset="100%" stopColor="#0B2545" />
          </linearGradient>
          <linearGradient
            id="fgaPadlockShackleGrad"
            x1="9"
            y1="4"
            x2="19"
            y2="13"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#0B2545" />
          </linearGradient>
        </defs>

        <path
          d="M9.5 13.2V9.4C9.5 6.9 11.5 4.9 14 4.9C16.5 4.9 18.5 6.9 18.5 9.4V13.2"
          stroke="url(#fgaPadlockShackleGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          className={isPlaying ? "fga-padlock-shackle-3x" : ""}
        />
        <rect
          x="6.2"
          y="12.2"
          width="15.6"
          height="12"
          rx="3.2"
          fill="url(#fgaPadlockBodyGrad)"
        />
        <rect
          x="7"
          y="13"
          width="14"
          height="10.4"
          rx="2.4"
          stroke="#5EEAD4"
          strokeOpacity="0.4"
          strokeWidth="0.85"
        />
        <circle cx="14" cy="17.2" r="1.55" fill="#FDE68A" />
        <path
          d="M14 18.5V21.1"
          stroke="#FDE68A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

/* ============================================================================
   2B. DOCUMENT SAFETY (CCTV Unboxing): Elevated Luxury Shining Shield
   - Trigger: IntersectionObserver -> Wait 0.5s -> Play 3x -> STOP (No 30s repeat)
   - Replays 3x cleanly if the user scrolls away and comes back.
   - Pointer Events: Strictly `pointer-events-none` | Zero CLS fixed box
   ============================================================================ */
export const SafetyShieldShineEasterEgg: React.FC = () => {
  const { ref, isPlaying, playKey, reducedMotion } =
    useViewportThreePlayAnimation<HTMLDivElement>({
      threshold: 0.2,
      delayMs: 500,
      passDurationMs: 1600,
      playCount: 3,
    });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none relative inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-50 via-white to-teal-50/90 border border-emerald-200/90 shadow-[0_2px_6px_rgba(15,118,110,0.1)] shrink-0 overflow-hidden select-none"
    >
      <svg
        key={isPlaying ? `shield-${playKey}` : "shield-rest"}
        viewBox="0 0 28 28"
        className={`w-6 h-6 sm:w-7 sm:h-7 relative z-10 pointer-events-none ${
          isPlaying ? "fga-shield-pop-3x" : ""
        }`}
        fill="none"
      >
        <defs>
          <linearGradient
            id="fgaShieldGrad"
            x1="5"
            y1="3"
            x2="23"
            y2="25"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="55%" stopColor="#0F766E" />
            <stop offset="100%" stopColor="#0B2545" />
          </linearGradient>
        </defs>
        <path
          d="M14 3.2L22.6 6.6V13.4C22.6 18.8 19 23.1 14 24.8C9 23.1 5.4 18.8 5.4 13.4V6.6L14 3.2Z"
          fill="url(#fgaShieldGrad)"
        />
        <path
          d="M14 4.8L21.1 7.6V13.3C21.1 17.8 18.1 21.5 14 23C9.9 21.5 6.9 17.8 6.9 13.3V7.6L14 4.8Z"
          stroke="#99F6E4"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        <path
          d="M10.2 14.3L12.8 16.9L18 11.4"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {!reducedMotion && isPlaying && (
        <React.Fragment key={playKey}>
          <span className="fga-shield-shine-3x pointer-events-none absolute inset-y-0 -left-full z-20 w-full bg-gradient-to-r from-transparent via-white/90 to-transparent" />
          <svg
            viewBox="0 0 12 12"
            className="fga-shield-glint-3x pointer-events-none absolute top-0.5 right-0.5 z-30 w-2.5 h-2.5"
            fill="none"
          >
            <path
              d="M6 0.5L7.1 4.9L11.5 6L7.1 7.1L6 11.5L4.9 7.1L0.5 6L4.9 4.9L6 0.5Z"
              fill="#F59E0B"
            />
          </svg>
        </React.Fragment>
      )}
    </div>
  );
};

/* ============================================================================
   3. LIVE COUNTER: The Continuous Floating Processing Document
   - Trigger: IntersectionObserver (starts when visible, loops continuously)
   - Logic: Smooth continuous vertical float (2.5px up/down) without stopping
   - Pointer Events: Strictly `pointer-events-none` | Zero CLS fixed box
   ============================================================================ */
export const LiveProcessingDocEasterEgg: React.FC<{ isDark?: boolean }> = ({
  isDark = false,
}) => {
  const { ref, isVisible } = useElementVisibility<HTMLSpanElement>(0.15);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none relative inline-flex items-center justify-center w-[26px] h-[26px] shrink-0 select-none"
    >
      <svg
        viewBox="0 0 28 28"
        className={`w-[26px] h-[26px] pointer-events-none ${
          isVisible ? "fga-live-doc-float" : ""
        }`}
        fill="none"
      >
        <path
          d="M7 4.5C7 3.67 7.67 3 8.5 3H16.6L21.5 7.9V22.5C21.5 23.33 20.83 24 20 24H8.5C7.67 24 7 23.33 7 22.5V4.5Z"
          fill={isDark ? "#ECFDF5" : "#FFFFFF"}
          stroke={isDark ? "#34D399" : "#059669"}
          strokeWidth="1.5"
        />
        <path
          d="M16.5 3V8H21.5"
          stroke={isDark ? "#10B981" : "#059669"}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <line
          x1="10"
          y1="11.2"
          x2="18.2"
          y2="11.2"
          stroke="#0F766E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="14.7"
          x2="17"
          y2="14.7"
          stroke="#0F766E"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="18.2"
          x2="14.4"
          y2="18.2"
          stroke="#0F766E"
          strokeOpacity="0.5"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="17.6" cy="19.2" r="2.2" fill="#F59E0B" />
        <path
          d="M16.7 19.2L17.35 19.85L18.6 18.6"
          stroke="#FFFFFF"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
};

/* ============================================================================
   4. REAL SAMPLES: The Scanning Magnifier
   - Trigger: IntersectionObserver -> Wait 0.5s -> Play 3x -> STOP (No 30s repeat)
   - Replays 3x cleanly if the user scrolls away and returns to the gallery.
   - Opacity: Low ambient 16%-20% | Pointer Events: Strictly `pointer-events-none`
   ============================================================================ */
const MAGNIFIER_INITIAL_DELAY_MS = 500;
const MAGNIFIER_PASS_DURATION_MS = 2200;
const MAGNIFIER_ITERATIONS = 3;

export const StampScanMagnifierEasterEgg: React.FC<{
  /** Continuous visibility flag from parent IntersectionObserver */
  isGalleryVisible: boolean;
  /** Subtle column stagger (0..3) so adjacent stamps scan in a calm wave */
  staggerIndex?: number;
}> = ({ isGalleryVisible, staggerIndex = 0 }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [isBurstPlaying, setIsBurstPlaying] = useState<boolean>(false);
  const [burstCycle, setBurstCycle] = useState<number>(0);

  const staggerMs = (staggerIndex % 4) * 350;

  useEffect(() => {
    if (!isGalleryVisible || reducedMotion) {
      setIsBurstPlaying(false);
      return;
    }

    let initialDelayTimer: number | null = null;
    let activeTimer: number | null = null;
    let cancelled = false;

    const totalBurstDurationMs =
      staggerMs + MAGNIFIER_PASS_DURATION_MS * MAGNIFIER_ITERATIONS + 140;

    initialDelayTimer = window.setTimeout(() => {
      if (cancelled) return;
      setBurstCycle((c) => c + 1);
      setIsBurstPlaying(true);

      // Play 3 times and STOP completely (no 30s repeat loop)
      activeTimer = window.setTimeout(() => {
        if (cancelled) return;
        setIsBurstPlaying(false);
      }, totalBurstDurationMs);
    }, MAGNIFIER_INITIAL_DELAY_MS);

    return () => {
      cancelled = true;
      if (initialDelayTimer !== null) window.clearTimeout(initialDelayTimer);
      if (activeTimer !== null) window.clearTimeout(activeTimer);
    };
  }, [isGalleryVisible, reducedMotion, staggerMs]);

  const delayClass =
    staggerIndex % 4 === 1
      ? "fga-scan-delay-1"
      : staggerIndex % 4 === 2
      ? "fga-scan-delay-2"
      : staggerIndex % 4 === 3
      ? "fga-scan-delay-3"
      : "fga-scan-delay-0";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-2 top-1/2 -translate-y-1/2 h-10 overflow-hidden z-20 select-none"
    >
      {!reducedMotion && isBurstPlaying && (
        <React.Fragment key={burstCycle}>
          <div
            className={`fga-magnifier-beam-burst-2x ${delayClass} absolute inset-x-2 top-1/2 -translate-y-1/2 h-0 border-b-2 border-dashed border-[#0B2545] origin-left pointer-events-none`}
          />
          <div
            className={`fga-magnifier-burst-2x ${delayClass} absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center pointer-events-none`}
          >
            <svg viewBox="0 0 30 30" className="w-7 h-7 shrink-0" fill="none">
              <circle
                cx="12.5"
                cy="12.5"
                r="7.5"
                fill="#0F766E"
                fillOpacity="0.28"
                stroke="#0B2545"
                strokeWidth="2.4"
              />
              <path
                d="M8.8 10.2C9.6 8.6 11.2 7.8 13 8"
                stroke="#FFFFFF"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M18.2 18.2L25.4 25.4"
                stroke="#0B2545"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </React.Fragment>
      )}
    </div>
  );
};
