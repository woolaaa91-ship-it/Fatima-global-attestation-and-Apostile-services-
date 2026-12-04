import React from "react";

/**
 * Global ambient background watermark: "Floating Paper Plane"
 * - Mounted once in App.tsx root layout so it persists uninterrupted across all routes and scrolling.
 * - Strictly non-interactive (`pointer-events-none`, `select-none`, `aria-hidden="true"`, `print:hidden`).
 * - Fixed viewport layer with `overflow-hidden` so off-screen flight never triggers mobile horizontal scroll.
 * - Sits at `z-[15]`: visible as a whisper-faint watermark (0.13-0.15 opacity) over both light and dark sections,
 *   while remaining strictly underneath Sticky Tabs (z-30), Floating WhatsApp (z-40), Header (z-50), and Modals (z-50+).
 * - Pure GPU-composited CSS `@keyframes` (transform & opacity only, zero CLS, zero JS timers).
 * - Completely hidden under `@media (prefers-reduced-motion: reduce)`.
 */
export const GlobalFloatingPaperPlane: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      role="presentation"
      className="fga-global-plane-layer print:hidden fixed inset-0 z-[15] overflow-hidden pointer-events-none select-none"
    >
      <div className="fga-global-plane-mover absolute top-0 left-0 flex items-center pointer-events-none">
        {/* Delicate trailing slipstream arc aligned with the plane's tail */}
        <svg
          viewBox="0 0 38 14"
          className="w-8 h-3 -mr-1.5 shrink-0"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 10.5C11 11.2 21 8.4 36 5.5"
            stroke="#0F766E"
            strokeWidth="1.25"
            strokeDasharray="3 4.5"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
        </svg>

        {/* Crisp 36px geometric origami Paper Plane pointing horizontally right (0deg)
            so CSS rotate(-24deg..-28deg) aligns nose cleanly along bottom-left -> top-right flight */}
        <svg
          viewBox="0 0 36 36"
          className="w-9 h-9 shrink-0"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Upper wing (Teal) */}
          <path
            d="M3.5 9.5L33 17.8L10.6 20.1L3.5 9.5Z"
            fill="#0F766E"
          />
          {/* Lower wing (Deep Navy) */}
          <path
            d="M33 17.8L7.4 28.4L12.8 21.8L33 17.8Z"
            fill="#0B2545"
          />
          {/* Center fuselage crease highlight */}
          <path
            d="M33 17.8L10.6 20.1L12.8 21.8L33 17.8Z"
            fill="#14B8A6"
          />
          {/* Inner fold depth */}
          <path
            d="M10.6 20.1L12.1 25.8L15.4 21.4L12.8 21.8L10.6 20.1Z"
            fill="#0A192F"
          />
        </svg>
      </div>
    </div>
  );
};
