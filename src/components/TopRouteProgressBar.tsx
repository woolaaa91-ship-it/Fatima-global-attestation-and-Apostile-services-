import React, { useEffect, useRef, useState } from "react";

type ProgressStage = "idle" | "start" | "mid" | "almost" | "done";
type ProgressListener = () => void;

const progressListeners = new Set<ProgressListener>();

/**
 * Fires the thin top-of-screen teal loading bar immediately on any link click
 * or back/forward navigation for instant native-app feedback without page transitions.
 */
export function triggerTopProgressBar(): void {
  progressListeners.forEach((listener) => {
    try {
      listener();
    } catch {
      // Ignore listener errors
    }
  });
}

const STAGE_SCALE_CLASS: Record<ProgressStage, string> = {
  idle: "scale-x-0 opacity-0",
  start: "scale-x-[0.34] opacity-100",
  mid: "scale-x-[0.68] opacity-100",
  almost: "scale-x-[0.88] opacity-100",
  done: "scale-x-100 opacity-0",
};

const STAGE_VALUE: Record<ProgressStage, number> = {
  idle: 0,
  start: 34,
  mid: 68,
  almost: 88,
  done: 100,
};

export interface TopRouteProgressBarProps {
  /** True while React `useTransition` is loading a lazy route chunk */
  isPending: boolean;
  /** Current committed route path — completes the bar immediately on route commit */
  routeKey: string;
}

/**
 * Lightweight instant-feedback top loading bar (thin 3px teal bar at viewport top).
 * Uses GPU-composited scaleX Tailwind utilities with zero inline styles and zero page-slide animations.
 */
export const TopRouteProgressBar: React.FC<TopRouteProgressBarProps> = React.memo(
  ({ isPending, routeKey }) => {
    const [stage, setStage] = useState<ProgressStage>("idle");

    const midTimerRef = useRef<number | null>(null);
    const almostTimerRef = useRef<number | null>(null);
    const hideTimerRef = useRef<number | null>(null);
    const safetyTimerRef = useRef<number | null>(null);
    const activeRef = useRef(false);
    const committedRouteRef = useRef(routeKey);

    const clearAllTimers = () => {
      if (midTimerRef.current !== null) {
        window.clearTimeout(midTimerRef.current);
        midTimerRef.current = null;
      }
      if (almostTimerRef.current !== null) {
        window.clearTimeout(almostTimerRef.current);
        almostTimerRef.current = null;
      }
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
    };

    const completeBar = () => {
      if (!activeRef.current) return;
      clearAllTimers();
      setStage("done");
      hideTimerRef.current = window.setTimeout(() => {
        activeRef.current = false;
        setStage("idle");
        hideTimerRef.current = null;
      }, 160);
    };

    const startBar = () => {
      clearAllTimers();
      activeRef.current = true;
      setStage("start");

      midTimerRef.current = window.setTimeout(() => {
        if (activeRef.current) setStage("mid");
      }, 90);

      almostTimerRef.current = window.setTimeout(() => {
        if (activeRef.current) setStage("almost");
      }, 260);

      // Safety cap so the bar never stays stuck
      safetyTimerRef.current = window.setTimeout(() => {
        completeBar();
      }, 2000);
    };

    useEffect(() => {
      const handleTrigger = () => startBar();
      progressListeners.add(handleTrigger);
      return () => {
        progressListeners.delete(handleTrigger);
        clearAllTimers();
      };
    }, []);

    useEffect(() => {
      if (committedRouteRef.current !== routeKey) {
        committedRouteRef.current = routeKey;
        if (!isPending) {
          completeBar();
        }
      } else if (!isPending && activeRef.current) {
        const finishSoon = window.setTimeout(() => {
          completeBar();
        }, 80);
        return () => window.clearTimeout(finishSoon);
      }
    }, [routeKey, isPending]);

    if (stage === "idle") return null;

    return (
      <div
        role="progressbar"
        aria-label="Page loading"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={STAGE_VALUE[stage]}
        className="fixed top-0 left-0 right-0 z-[200] h-[3px] bg-transparent pointer-events-none select-none overflow-hidden"
      >
        <span className="sr-only" role="status" aria-live="polite">
          Loading page, {STAGE_VALUE[stage]} percent complete
        </span>
        <div
          aria-hidden="true"
          className={`h-full w-full origin-left bg-gradient-to-r from-[#0F766E] via-[#14B8A6] to-[#2DD4BF] shadow-[0_0_8px_rgba(20,184,166,0.6)] transition-[transform,opacity] duration-150 ease-out ${STAGE_SCALE_CLASS[stage]}`}
        />
      </div>
    );
  }
);

TopRouteProgressBar.displayName = "TopRouteProgressBar";
export default TopRouteProgressBar;
