import { useState, useEffect, useRef, useCallback } from "react";

/**
 * Scroll-triggered sequential one-by-one inner box shine hook.
 * Triggers ONCE when the user scrolls into view (`containerRef`), progressing
 * 1 -> 2 -> ... -> totalSteps one time cleanly without repeating.
 * When the user changes a dropdown, calling `guideToStep(nextStep)` immediately highlights the next box once.
 */
export function useSequentialBoxShine(totalSteps: number = 4) {
  const containerRef = useRef<HTMLElement | null>(null);
  const hasCompletedOnceRef = useRef<boolean>(false);
  const [hasEnteredView, setHasEnteredView] = useState<boolean>(false);
  const [userInteracted, setUserInteracted] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHasEnteredView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEnteredView || userInteracted || hasCompletedOnceRef.current) {
      return;
    }

    const stepDurationMs = 1300;
    const timers: Array<ReturnType<typeof setTimeout>> = [];

    timers.push(
      setTimeout(() => {
        for (let step = 1; step <= totalSteps; step++) {
          timers.push(
            setTimeout(() => {
              setActiveStep(step);
            }, (step - 1) * stepDurationMs)
          );
        }

        timers.push(
          setTimeout(() => {
            setActiveStep(0);
            hasCompletedOnceRef.current = true;
          }, totalSteps * stepDurationMs)
        );
      }, 180)
    );

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [hasEnteredView, userInteracted, totalSteps]);

  const guideToStep = useCallback((nextStep: number, durationMs: number = 1550) => {
    hasCompletedOnceRef.current = true;
    setUserInteracted(true);
    setActiveStep(nextStep);
    if (nextStep > 0 && durationMs > 0) {
      setTimeout(() => {
        setActiveStep((prev) => (prev === nextStep ? 0 : prev));
      }, durationMs);
    }
  }, []);

  const markInteracted = useCallback(() => {
    hasCompletedOnceRef.current = true;
    setUserInteracted(true);
    setActiveStep(0);
  }, []);

  return {
    containerRef,
    activeStep,
    guideToStep,
    markInteracted,
  };
}
