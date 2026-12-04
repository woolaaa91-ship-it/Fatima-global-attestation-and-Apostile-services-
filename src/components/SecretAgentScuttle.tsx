import React, { useEffect, useRef, useState } from "react";

interface SecretAgentScuttleProps {
  /** Only observe & trigger when the parent accordion is expanded and visible */
  active: boolean;
}

/**
 * Crisp miniature running detective/spy vector (28px x 28px — strictly within 24px–32px max).
 * Purely decorative visual metaphor for spotting fake agents; hidden from screen readers.
 */
const TinyRunningSpySvg: React.FC<{ className?: string }> = ({
  className = "w-7 h-7",
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Ground contact shadow */}
    <ellipse cx="18" cy="33" rx="9" ry="1.8" fill="#0A192F" fillOpacity="0.22" />
    {/* Fedora hat brim & crown */}
    <path
      d="M11 10.2C14.5 9.2 22.8 9.2 26.8 10.6C25.2 11.4 13.8 11.4 11 10.2Z"
      fill="#0A192F"
    />
    <path
      d="M14.2 9.8L15.6 5.2C16 4.3 17.2 4 18.8 4.4L21.8 5C23 5.3 23.6 6.2 23.8 9.8H14.2Z"
      fill="#1E293B"
    />
    <rect x="14.7" y="8.2" width="8.7" height="1.4" rx="0.7" fill="#D49B27" />
    {/* Face & dark sunglasses */}
    <circle cx="19.6" cy="13.2" r="3.4" fill="#F1C29B" />
    <path
      d="M18.2 12.1H23.1V13.9C23.1 14.3 22.6 14.6 21.8 14.6H19.4C18.6 14.6 18.2 14.3 18.2 13.9V12.1Z"
      fill="#0A192F"
    />
    {/* Turned-up trench coat collar & flowing spy coat */}
    <path
      d="M14 16.2L22.5 16.4L24.5 23.2L11.2 24.4L14 16.2Z"
      fill="#1E293B"
    />
    <path
      d="M15.4 15.8L19.4 17.6L21.5 16L22.6 18.2L17.4 19.6L14.8 17.5L15.4 15.8Z"
      fill="#334155"
    />
    {/* Forward swinging arm */}
    <path
      d="M21.2 18.4L25.4 20.4"
      stroke="#0F172A"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    {/* Scurrying running legs */}
    <path
      d="M16.2 23.6L12.6 28.4L8.8 27.6"
      stroke="#0A192F"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20.2 23.4L24 27.2L22.2 31.2"
      stroke="#0A192F"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Refined monochrome-gold Spy badge icon used ONLY in the Homepage floating button slot
 * when the Back-to-Top arrow is hidden (scrollY <= 300).
 */
export const FloatingSpyIcon: React.FC<{ className?: string }> = ({
  className = "w-5 h-5",
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Fedora crown */}
    <path
      d="M8.5 11.2L10.1 6.4C10.5 5.4 11.5 5 12.6 5.3L14 5.8L15.4 5.3C16.5 5 17.5 5.4 17.9 6.4L19.5 11.2H8.5Z"
      fill="#F3C969"
    />
    {/* Fedora brim */}
    <path
      d="M4.5 11.6C8.5 10.4 19.5 10.4 23.5 11.6C21.5 12.9 6.5 12.9 4.5 11.6Z"
      fill="#F3C969"
    />
    {/* Sunglasses lenses */}
    <rect x="7.4" y="13.8" width="5.4" height="3.3" rx="1.4" fill="#5EEAD4" />
    <rect x="15.2" y="13.8" width="5.4" height="3.3" rx="1.4" fill="#5EEAD4" />
    <path
      d="M12.8 15.1H15.2"
      stroke="#5EEAD4"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Trench coat collar silhouette */}
    <path
      d="M6.5 23.2C7.4 19.8 10.2 18.4 14 18.4C17.8 18.4 20.6 19.8 21.5 23.2"
      stroke="#E2E8F0"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M10.4 19L14 22.4L17.6 19"
      stroke="#F3C969"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Subtle "Secret Agent" surprise animation for the
 * "How to identify and avoid fake agents?" accordion illustration.
 *
 * Rules enforced:
 * - Size: 28px wide (within 24px–32px max)
 * - Triggered via continuous IntersectionObserver ONLY when visible
 * - Wait 5 seconds -> Play 1 time (2.5s GPU translateX 0 -> 100%) -> STOP
 * - Resets cleanly if user scrolls away and comes back
 * - Completely disabled if `prefers-reduced-motion: reduce` is enabled
 * - Strictly `pointer-events-none` and zero CLS
 */
export const SecretAgentScuttle: React.FC<SecretAgentScuttleProps> = ({
  active,
}) => {
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [runKey, setRunKey] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  // Continuous IntersectionObserver: toggles isVisible true/false so leaving resets the cycle
  useEffect(() => {
    if (!active || reducedMotion) {
      setIsVisible(false);
      return;
    }
    const node = triggerRef.current;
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
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [active, reducedMotion]);

  // State machine: Wait 5s -> Play 1x -> STOP; clear all timers & reset when scrolled away
  useEffect(() => {
    if (!active || !isVisible || reducedMotion) {
      setPhase("idle");
      return;
    }

    let delayTimer: number | null = null;
    let stopTimer: number | null = null;

    delayTimer = window.setTimeout(() => {
      setRunKey((k) => k + 1);
      setPhase("running");

      stopTimer = window.setTimeout(() => {
        setPhase("done");
      }, 2650);
    }, 5000);

    return () => {
      if (delayTimer !== null) window.clearTimeout(delayTimer);
      if (stopTimer !== null) window.clearTimeout(stopTimer);
    };
  }, [active, isVisible, reducedMotion]);

  return (
    <div
      ref={triggerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-1.5 h-9 overflow-hidden z-10 select-none"
    >
      {!reducedMotion && phase === "running" && (
        <React.Fragment key={runKey}>
          {/* Faint low-opacity grey dashed trail across the bottom edge */}
          <div className="fga-spy-trail absolute left-2 right-2 bottom-1.5 h-0 border-b-2 border-dashed border-slate-500/35 origin-left pointer-events-none" />

          {/* Full-width hardware-accelerated translateX(0 -> 100%) sprint track (2.5s) */}
          <div
            className="fga-spy-runner absolute inset-x-0 bottom-0 flex items-end pointer-events-none"
            onAnimationEnd={() => setPhase("done")}
          >
            {/* Subtle dust clouds trailing immediately behind the scurrying spy */}
            <div className="relative flex items-end -ml-4 pointer-events-none">
              <span className="fga-spy-dust-a w-1.5 h-1.5 rounded-full bg-slate-400/40 mb-1 mr-0.5" />
              <span className="fga-spy-dust-b w-2 h-2 rounded-full bg-slate-400/35 mb-1.5 mr-0.5" />
              <span className="fga-spy-dust-c w-1.5 h-1.5 rounded-full bg-slate-400/30 mb-1 mr-1" />
              <span className="fga-spy-stride inline-block w-7 h-7 shrink-0">
                <TinyRunningSpySvg className="w-7 h-7" />
              </span>
            </div>
          </div>
        </React.Fragment>
      )}
    </div>
  );
};
