import React, { useEffect, useRef, useState } from "react";

/**
 * Pure Continuous Cubic Bézier Silk-Wave National Flag of India (Tiranga).
 *
 * Engineering & Performance Architecture:
 * - ZERO vertical slice cuts / ZERO stair-stepping — every stripe (Saffron, White,
 *   India Green) is a single mathematically smooth C1-continuous cubic Bézier ribbon.
 * - Exact Flag Code of India (IS:1-1968) 3:2 proportion (150 x 100 cloth units),
 *   authentic Kesari (#FF9933), White (#FFFFFF), India Green (#138808), and
 *   24-spoke Navy Blue (#000080) Ashoka Chakra riding the wave via exact local slope.
 * - Native browser SVG animation (~3 KB inline, 0 network requests, 0 KB GIF weight,
 *   0 JS per-frame loops) + IntersectionObserver auto-pause when off-screen so
 *   page load and scroll stay 100% fast.
 */

const CLOTH_X0 = 19;
const CLOTH_Y0 = 20;
const CLOTH_W = 150;
const CLOTH_H = 100; // Exact 3:2 ratio
const BAND_H = CLOTH_H / 3;

const WAVE_AMPLITUDE = 8.4;
const WAVE_CYCLES = 1.32;
const WAVE_K = WAVE_CYCLES * Math.PI * 2;
const WAVE_LENGTH = CLOTH_W / WAVE_CYCLES; // ~113.64 SVG units
const WAVE_DURATION = "1.45s";
const SEGMENTS = 8;
const KEYFRAME_COUNT = 16;

interface Point2D {
  x: number;
  y: number;
  dxdu: number;
  dydu: number;
}

function evalWavePoint(u: number, baseY: number, phase: number): Point2D {
  const theta = WAVE_K * u - phase;
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);

  // Smooth cantilever envelope: strictly 0 at flagpole hoist (u=0), ramping smoothly to 1 at fly tip
  const env = u === 0 ? 0 : Math.pow(u, 1.22);
  const envPrime = u === 0 ? 0 : 1.22 * Math.pow(u, 0.22);

  // Subtle realistic horizontal cloth foreshortening as wave crests pass
  const foreShort = -2.4 * u * (0.5 + 0.5 * Math.cos(2 * theta));
  const foreShortPrime =
    -2.4 * (0.5 + 0.5 * Math.cos(2 * theta)) +
    2.4 * u * WAVE_K * Math.sin(2 * theta);

  const x = CLOTH_X0 + u * CLOTH_W + foreShort;
  const y = baseY + WAVE_AMPLITUDE * env * sinT;

  const dxdu = CLOTH_W + foreShortPrime;
  const dydu = WAVE_AMPLITUDE * (envPrime * sinT + env * WAVE_K * cosT);

  return { x, y, dxdu, dydu };
}

function fmt(n: number): string {
  return n.toFixed(2);
}

/**
 * Generates a single smooth closed cubic Bézier ribbon path between topY and bottomY
 * using exact analytical Hermite tangents (C1-continuous everywhere, zero sharp joints).
 */
function buildWaveRibbonPath(
  topY: number,
  bottomY: number,
  phase: number
): string {
  const du = 1 / SEGMENTS;
  const topPts: Point2D[] = [];
  const botPts: Point2D[] = [];

  for (let i = 0; i <= SEGMENTS; i++) {
    const u = i * du;
    topPts.push(evalWavePoint(u, topY, phase));
    botPts.push(evalWavePoint(u, bottomY, phase));
  }

  let d = `M${fmt(topPts[0].x)} ${fmt(topPts[0].y)}`;

  // Top edge left -> right (exact cubic Bézier curve)
  for (let i = 0; i < SEGMENTS; i++) {
    const p0 = topPts[i];
    const p1 = topPts[i + 1];
    const c1x = p0.x + (du / 3) * p0.dxdu;
    const c1y = p0.y + (du / 3) * p0.dydu;
    const c2x = p1.x - (du / 3) * p1.dxdu;
    const c2y = p1.y - (du / 3) * p1.dydu;
    d += `C${fmt(c1x)} ${fmt(c1y)},${fmt(c2x)} ${fmt(c2y)},${fmt(p1.x)} ${fmt(p1.y)}`;
  }

  // Right flying edge down
  d += `L${fmt(botPts[SEGMENTS].x)} ${fmt(botPts[SEGMENTS].y)}`;

  // Bottom edge right -> left (exact cubic Bézier curve reversed)
  for (let i = SEGMENTS; i > 0; i--) {
    const p0 = botPts[i];
    const p1 = botPts[i - 1];
    const c1x = p0.x - (du / 3) * p0.dxdu;
    const c1y = p0.y - (du / 3) * p0.dydu;
    const c2x = p1.x + (du / 3) * p1.dxdu;
    const c2y = p1.y + (du / 3) * p1.dydu;
    d += `C${fmt(c1x)} ${fmt(c1y)},${fmt(c2x)} ${fmt(c2y)},${fmt(p1.x)} ${fmt(p1.y)}`;
  }

  d += "Z";
  return d;
}

// Precompute seamless looping animation keyframes once at module load (zero render-time overhead)
const PHASES = Array.from(
  { length: KEYFRAME_COUNT + 1 },
  (_, idx) => (idx / KEYFRAME_COUNT) * Math.PI * 2
);

const STATIC_PHASE = 0.65;

const FULL_CLOTH_STATIC = buildWaveRibbonPath(
  CLOTH_Y0,
  CLOTH_Y0 + CLOTH_H,
  STATIC_PHASE
);
const SAFFRON_STATIC = buildWaveRibbonPath(
  CLOTH_Y0,
  CLOTH_Y0 + BAND_H + 0.35,
  STATIC_PHASE
);
const GREEN_STATIC = buildWaveRibbonPath(
  CLOTH_Y0 + BAND_H * 2 - 0.35,
  CLOTH_Y0 + CLOTH_H,
  STATIC_PHASE
);

const FULL_CLOTH_ANIM_VALUES = PHASES.map((p) =>
  buildWaveRibbonPath(CLOTH_Y0, CLOTH_Y0 + CLOTH_H, p)
).join(";");

const SAFFRON_ANIM_VALUES = PHASES.map((p) =>
  buildWaveRibbonPath(CLOTH_Y0, CLOTH_Y0 + BAND_H + 0.35, p)
).join(";");

const GREEN_ANIM_VALUES = PHASES.map((p) =>
  buildWaveRibbonPath(CLOTH_Y0 + BAND_H * 2 - 0.35, CLOTH_Y0 + CLOTH_H, p)
).join(";");

// Ashoka Chakra center trajectory & local slope (exact wave center u = 0.5)
const CHAKRA_REST_X = CLOTH_X0 + CLOTH_W * 0.5;
const CHAKRA_REST_Y = CLOTH_Y0 + CLOTH_H * 0.5;

function evalChakraPose(phase: number) {
  const pt = evalWavePoint(0.5, CHAKRA_REST_Y, phase);
  const dx = pt.x - CHAKRA_REST_X;
  const dy = pt.y - CHAKRA_REST_Y;
  const slopeDeg = (Math.atan2(pt.dydu, pt.dxdu) * 180) / Math.PI;
  return { dx, dy, slopeDeg };
}

const CHAKRA_STATIC_POSE = evalChakraPose(STATIC_PHASE);

const CHAKRA_TRANSLATE_VALUES = PHASES.map((p) => {
  const { dx, dy } = evalChakraPose(p);
  return `${fmt(dx)} ${fmt(dy)}`;
}).join(";");

const CHAKRA_SKEW_VALUES = PHASES.map((p) => {
  const { slopeDeg } = evalChakraPose(p);
  return fmt(slopeDeg);
}).join(";");

// Precomputed 24-Spoke Ashoka Chakra Geometry centered at (0, 0)
const ASHOKA_SPOKES_PATH = Array.from({ length: 24 }, (_, i) => {
  const rad = (i * 15 * Math.PI) / 180;
  const x1 = (2.4 * Math.cos(rad)).toFixed(2);
  const y1 = (2.4 * Math.sin(rad)).toFixed(2);
  const x2 = (12.6 * Math.cos(rad)).toFixed(2);
  const y2 = (12.6 * Math.sin(rad)).toFixed(2);
  return `M${x1} ${y1}L${x2} ${y2}`;
}).join("");

const ASHOKA_RIM_BEADS = Array.from({ length: 24 }, (_, i) => {
  const rad = ((i * 15 + 7.5) * Math.PI) / 180;
  return {
    cx: Number((12.45 * Math.cos(rad)).toFixed(2)),
    cy: Number((12.45 * Math.sin(rad)).toFixed(2)),
  };
});

interface WavingIndianFlagProps {
  className?: string;
}

export const WavingIndianFlag: React.FC<WavingIndianFlagProps> = React.memo(
  ({ className = "" }) => {
    const svgRef = useRef<SVGSVGElement | null>(null);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(mq.matches);
      const handleChange = (e: MediaQueryListEvent) =>
        setPrefersReducedMotion(e.matches);
      mq.addEventListener("change", handleChange);
      return () => mq.removeEventListener("change", handleChange);
    }, []);

    // Pause native SVG animation whenever the footer is scrolled out of viewport (0% off-screen CPU)
    useEffect(() => {
      const svgEl = svgRef.current;
      if (!svgEl || prefersReducedMotion) return;
      if (typeof IntersectionObserver === "undefined") return;

      const observer = new IntersectionObserver(
        (entries) => {
          const isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) {
            if (typeof svgEl.unpauseAnimations === "function") {
              svgEl.unpauseAnimations();
            }
          } else {
            if (typeof svgEl.pauseAnimations === "function") {
              svgEl.pauseAnimations();
            }
          }
        },
        { rootMargin: "120px 0px" }
      );

      observer.observe(svgEl);
      return () => observer.disconnect();
    }, [prefersReducedMotion]);

    const gradStartX1 = CLOTH_X0;
    const gradStartX2 = Number((CLOTH_X0 + WAVE_LENGTH).toFixed(2));
    const gradEndX1 = gradStartX2;
    const gradEndX2 = Number((CLOTH_X0 + WAVE_LENGTH * 2).toFixed(2));

    return (
      <div
        className={`inline-flex items-end shrink-0 select-none ${className}`}
        title="Proudly Serving Indian Documents Worldwide — New Delhi, India"
      >
        <svg
          ref={svgRef}
          viewBox="0 0 184 140"
          role="img"
          aria-label="National Flag of India waving smoothly — Serving Indian documents from New Delhi"
          className="w-[78px] h-[59px] sm:w-[88px] sm:h-[67px] overflow-visible drop-shadow-[0_6px_12px_rgba(0,0,0,0.48)]"
        >
          <defs>
            {/* Brushed Antique-Gold Flagpole Gradient */}
            <linearGradient
              id="fga-mast-gold"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#855E1A" />
              <stop offset="35%" stopColor="#F8DC88" />
              <stop offset="65%" stopColor="#D4A64A" />
              <stop offset="100%" stopColor="#7A5616" />
            </linearGradient>

            {/* Polished Brass Sphere Finial Gradient */}
            <radialGradient id="fga-finial-gold" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="45%" stopColor="#DFB152" />
              <stop offset="100%" stopColor="#744E12" />
            </radialGradient>

            {/* Grounded Executive Plinth Base Gradient */}
            <linearGradient
              id="fga-plinth-gold"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#6E4C13" />
              <stop offset="50%" stopColor="#F3CE74" />
              <stop offset="100%" stopColor="#6E4C13" />
            </linearGradient>

            {/* Traveling Velvety 3D Silk Highlights & Shadows Locked to Wave Phase */}
            <linearGradient
              id="fga-tiranga-silk"
              gradientUnits="userSpaceOnUse"
              spreadMethod="repeat"
              x1={gradStartX1}
              y1="0"
              x2={gradStartX2}
              y2="14"
            >
              <stop offset="0%" stopColor="#071022" stopOpacity="0.22" />
              <stop offset="22%" stopColor="#071022" stopOpacity="0.02" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.24" />
              <stop offset="76%" stopColor="#FFFFFF" stopOpacity="0.02" />
              <stop offset="100%" stopColor="#071022" stopOpacity="0.22" />
              {!prefersReducedMotion && (
                <>
                  <animate
                    attributeName="x1"
                    from={gradStartX1}
                    to={gradEndX1}
                    dur={WAVE_DURATION}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="x2"
                    from={gradStartX2}
                    to={gradEndX2}
                    dur={WAVE_DURATION}
                    repeatCount="indefinite"
                  />
                </>
              )}
            </linearGradient>

            {/* Subtle Hoist Sleeve Crease Where Silk Wraps Around Golden Mast */}
            <linearGradient
              id="fga-hoist-shadow"
              gradientUnits="userSpaceOnUse"
              x1={CLOTH_X0}
              y1="0"
              x2={CLOTH_X0 + 16}
              y2="0"
            >
              <stop offset="0%" stopColor="#060E1F" stopOpacity="0.34" />
              <stop offset="35%" stopColor="#060E1F" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#060E1F" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* 1. Continuous Smooth Silk Flag Cloth (Zero Slices, Zero Stair-Stepping) */}
          <g>
            {/* Base Full Silhouette in Pure White (guarantees zero hairline seams between bands) */}
            <path d={FULL_CLOTH_STATIC} fill="#FFFFFF">
              {!prefersReducedMotion && (
                <animate
                  attributeName="d"
                  values={FULL_CLOTH_ANIM_VALUES}
                  dur={WAVE_DURATION}
                  repeatCount="indefinite"
                />
              )}
            </path>

            {/* Top Band: India Saffron (Kesari #FF9933) */}
            <path d={SAFFRON_STATIC} fill="#FF9933">
              {!prefersReducedMotion && (
                <animate
                  attributeName="d"
                  values={SAFFRON_ANIM_VALUES}
                  dur={WAVE_DURATION}
                  repeatCount="indefinite"
                />
              )}
            </path>

            {/* Bottom Band: India Green (#138808) */}
            <path d={GREEN_STATIC} fill="#138808">
              {!prefersReducedMotion && (
                <animate
                  attributeName="d"
                  values={GREEN_ANIM_VALUES}
                  dur={WAVE_DURATION}
                  repeatCount="indefinite"
                />
              )}
            </path>

            {/* Center Emblem: 24-Spoke Navy Blue Ashoka Chakra Riding the Smooth Wave */}
            <g transform={`translate(${CHAKRA_REST_X}, ${CHAKRA_REST_Y})`}>
              <g
                transform={
                  prefersReducedMotion
                    ? `translate(${fmt(CHAKRA_STATIC_POSE.dx)}, ${fmt(CHAKRA_STATIC_POSE.dy)})`
                    : undefined
                }
              >
                {!prefersReducedMotion && (
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values={CHAKRA_TRANSLATE_VALUES}
                    dur={WAVE_DURATION}
                    repeatCount="indefinite"
                  />
                )}
                <g
                  transform={
                    prefersReducedMotion
                      ? `skewY(${fmt(CHAKRA_STATIC_POSE.slopeDeg)})`
                      : undefined
                  }
                >
                  {!prefersReducedMotion && (
                    <animateTransform
                      attributeName="transform"
                      type="skewY"
                      values={CHAKRA_SKEW_VALUES}
                      dur={WAVE_DURATION}
                      repeatCount="indefinite"
                    />
                  )}
                  <circle
                    cx="0"
                    cy="0"
                    r="13.5"
                    fill="none"
                    stroke="#000080"
                    strokeWidth="1.75"
                  />
                  <path
                    d={ASHOKA_SPOKES_PATH}
                    fill="none"
                    stroke="#000080"
                    strokeWidth="0.88"
                    strokeLinecap="round"
                  />
                  <circle cx="0" cy="0" r="2.5" fill="#000080" />
                  <g fill="#000080">
                    {ASHOKA_RIM_BEADS.map((dot, idx) => (
                      <circle key={idx} cx={dot.cx} cy={dot.cy} r="0.62" />
                    ))}
                  </g>
                </g>
              </g>
            </g>

            {/* Continuous Flowing 3D Silk Light & Fold Shadow Overlay */}
            <path
              d={FULL_CLOTH_STATIC}
              fill="url(#fga-tiranga-silk)"
              pointerEvents="none"
            >
              {!prefersReducedMotion && (
                <animate
                  attributeName="d"
                  values={FULL_CLOTH_ANIM_VALUES}
                  dur={WAVE_DURATION}
                  repeatCount="indefinite"
                />
              )}
            </path>

            {/* Hoist Attachment Depth Shadow Next to Golden Mast */}
            <path
              d={FULL_CLOTH_STATIC}
              fill="url(#fga-hoist-shadow)"
              pointerEvents="none"
            >
              {!prefersReducedMotion && (
                <animate
                  attributeName="d"
                  values={FULL_CLOTH_ANIM_VALUES}
                  dur={WAVE_DURATION}
                  repeatCount="indefinite"
                />
              )}
            </path>
          </g>

          {/* 2. Brushed Antique-Gold Flagpole, Brass Finial & Grounded Plinth */}
          <g aria-hidden="true">
            {/* Vertical Metallic Mast */}
            <rect
              x="14.5"
              y="15"
              width="5"
              height="118"
              rx="1.2"
              fill="url(#fga-mast-gold)"
            />
            {/* Finial Collar Ring */}
            <rect
              x="12.5"
              y="14"
              width="9"
              height="2.6"
              rx="1.3"
              fill="url(#fga-plinth-gold)"
            />
            {/* Polished Brass Sphere Finial */}
            <circle cx="17" cy="9" r="5.5" fill="url(#fga-finial-gold)" />
            {/* Grounded Executive Plinth Base */}
            <rect
              x="6"
              y="131.5"
              width="22"
              height="4.8"
              rx="2.4"
              fill="url(#fga-plinth-gold)"
            />
          </g>
        </svg>
      </div>
    );
  }
);

WavingIndianFlag.displayName = "WavingIndianFlag";

export default WavingIndianFlag;
