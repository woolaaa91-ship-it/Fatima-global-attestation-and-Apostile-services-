import React, { useEffect, useId, useState } from "react";
import Image from "next/image";

interface HeroApostilleArtworkProps {
  alt: string;
  width: number;
  height: number;
  sizes: string;
}

// Verified exact spelling: A-P-O-S-T-I-L-L-E (double L)
const APOSTILLE_LABEL = "APOSTILLE";

export const HeroApostilleArtwork: React.FC<HeroApostilleArtworkProps> = ({
  alt,
  width,
  height,
  sizes,
}) => {
  const svgUid = useId().replace(/:/g, "");
  const [prefersReducedMotion, setPrefersReducedMotion] =
    useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  const contrailGrad1 = `fga-contrail-1-${svgUid}`;
  const contrailGrad2 = `fga-contrail-2-${svgUid}`;
  const slipstreamGrad = `fga-slipstream-${svgUid}`;
  const cloudGradSoft = `fga-cloud-soft-${svgUid}`;
  const cloudGradBright = `fga-cloud-bright-${svgUid}`;
  const skyClipId = `fga-sky-clip-${svgUid}`;
  const cloudBlurId = `fga-cloud-blur-${svgUid}`;

  return (
    <div className="fga-apostille-stage relative w-full overflow-visible select-none">
      <Image
        src="/assets/aistudio/hero_reference_illustration_clean.webp"
        alt={alt}
        width={width}
        height={height}
        priority
        sizes={sizes}
        className="w-full h-auto object-contain motion-safe:group-hover:scale-[1.02] transition-transform duration-300 select-none block"
      />

      {/* LAYER 2: Multi-layer parallax white clouds over the Earth globe + jet contrails & slipstream */}
      {!prefersReducedMotion && (
        <svg
          viewBox="0 0 688 908"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[15] h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient
              id={contrailGrad1}
              x1="482"
              y1="292"
              x2="342"
              y2="366"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="48%" stopColor="#E6F4FE" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#DDF1FD" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id={contrailGrad2}
              x1="528"
              y1="314"
              x2="386"
              y2="390"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#E6F4FE" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#DDF1FD" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id={slipstreamGrad}
              x1="100%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.76" />
              <stop offset="100%" stopColor="#E6F4FE" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={cloudGradSoft} cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.86" />
              <stop offset="55%" stopColor="#F2F9FF" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#DDF1FD" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={cloudGradBright} cx="50%" cy="44%" r="52%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
              <stop offset="52%" stopColor="#F5FAFF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0" />
            </radialGradient>
            <filter
              id={cloudBlurId}
              x="-25%"
              y="-25%"
              width="150%"
              height="150%"
            >
              <feGaussianBlur stdDeviation="5.5" />
            </filter>
            {/* Keep drifting white clouds softly confined to the upper Earth & sky corridor */}
            <clipPath id={skyClipId}>
              <rect x="316" y="108" width="368" height="332" rx="48" />
            </clipPath>
          </defs>

          {/* Drifting white high-altitude clouds gliding over the Earth globe behind the jet */}
          <g clipPath={`url(#${skyClipId})`} filter={`url(#${cloudBlurId})`}>
            <g
              className="fga-cloud-parallax-back"
              style={{ animationDelay: "0s" }}
            >
              <ellipse
                cx="518"
                cy="218"
                rx="66"
                ry="19"
                fill={`url(#${cloudGradSoft})`}
              />
              <ellipse
                cx="548"
                cy="208"
                rx="42"
                ry="15"
                fill={`url(#${cloudGradBright})`}
              />
              <ellipse
                cx="484"
                cy="223"
                rx="38"
                ry="13"
                fill={`url(#${cloudGradSoft})`}
              />
            </g>

            <g
              className="fga-cloud-parallax-back"
              style={{ animationDelay: "-5.75s" }}
            >
              <ellipse
                cx="574"
                cy="344"
                rx="62"
                ry="17"
                fill={`url(#${cloudGradSoft})`}
              />
              <ellipse
                cx="542"
                cy="352"
                rx="44"
                ry="14"
                fill={`url(#${cloudGradBright})`}
              />
              <ellipse
                cx="602"
                cy="337"
                rx="34"
                ry="12"
                fill={`url(#${cloudGradSoft})`}
              />
            </g>

            <g
              className="fga-cloud-parallax-mid"
              style={{ animationDelay: "-1.4s" }}
            >
              <ellipse
                cx="526"
                cy="296"
                rx="58"
                ry="16"
                fill={`url(#${cloudGradBright})`}
              />
              <ellipse
                cx="496"
                cy="303"
                rx="38"
                ry="13"
                fill={`url(#${cloudGradSoft})`}
              />
              <ellipse
                cx="556"
                cy="288"
                rx="32"
                ry="11"
                fill={`url(#${cloudGradBright})`}
              />
            </g>

            <g
              className="fga-cloud-parallax-mid"
              style={{ animationDelay: "-5.3s" }}
            >
              <ellipse
                cx="476"
                cy="264"
                rx="52"
                ry="14"
                fill={`url(#${cloudGradBright})`}
              />
              <ellipse
                cx="506"
                cy="257"
                rx="34"
                ry="12"
                fill={`url(#${cloudGradSoft})`}
              />
            </g>
          </g>

          {/* Soft atmospheric vapor mist trailing both wing engines */}
          <g className="fga-contrail-breath">
            <path
              d="M 480 294 Q 422 325 344 366"
              fill="none"
              stroke={`url(#${contrailGrad1})`}
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              d="M 526 316 Q 466 348 388 388"
              fill="none"
              stroke={`url(#${contrailGrad2})`}
              strokeWidth="5.5"
              strokeLinecap="round"
            />
          </g>

          {/* Animated streaming vapor pulses creating unmistakable forward-flight optic flow */}
          <path
            d="M 480 294 Q 422 325 344 366"
            fill="none"
            stroke={`url(#${contrailGrad1})`}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeDasharray="36 28"
            className="fga-contrail-stream"
          />
          <path
            d="M 526 316 Q 466 348 388 388"
            fill="none"
            stroke={`url(#${contrailGrad2})`}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="32 32"
            className="fga-contrail-stream"
            style={{ animationDelay: "-0.85s" }}
          />

          {/* Subtle high-altitude sky air-streams gliding backward past the wings */}
          <line
            x1="564"
            y1="226"
            x2="508"
            y2="254"
            stroke={`url(#${slipstreamGrad})`}
            strokeWidth="2.2"
            strokeLinecap="round"
            className="fga-sky-wind-glide"
            style={{ animationDuration: "2.6s", animationDelay: "0s" }}
          />
          <line
            x1="472"
            y1="258"
            x2="414"
            y2="287"
            stroke={`url(#${slipstreamGrad})`}
            strokeWidth="1.9"
            strokeLinecap="round"
            className="fga-sky-wind-glide"
            style={{ animationDuration: "3.1s", animationDelay: "-1.2s" }}
          />
          <line
            x1="612"
            y1="308"
            x2="554"
            y2="337"
            stroke={`url(#${slipstreamGrad})`}
            strokeWidth="1.8"
            strokeLinecap="round"
            className="fga-sky-wind-glide"
            style={{ animationDuration: "3.5s", animationDelay: "-2.1s" }}
          />
        </svg>
      )}

      {/* LAYER 3: Animated silver jet sprite (8.4 KB WebP) anchored to exact 688x908 canvas coordinates */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute z-20 ${
          prefersReducedMotion ? "" : "fga-aeroplane-flight"
        }`}
        style={{
          left: "54.51%",
          top: "24.23%",
          width: "37.79%",
          height: "15.97%",
        }}
      >
        <img
          src="/assets/aistudio/hero_aeroplane_sprite.webp"
          alt=""
          width={260}
          height={145}
          loading="eager"
          decoding="async"
          className="h-full w-full object-contain select-none block"
        />
      </div>

      {/* LAYER 4: Whisper-thin foreground white cloud wisp brushing past lower wing for true 3D airborne depth */}
      {!prefersReducedMotion && (
        <svg
          viewBox="0 0 688 908"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[22] h-full w-full overflow-visible"
        >
          <defs>
            <radialGradient
              id={`${cloudGradBright}-fg`}
              cx="50%"
              cy="44%"
              r="52%"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
              <stop offset="55%" stopColor="#F5FAFF" stopOpacity="0.56" />
              <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0" />
            </radialGradient>
            <radialGradient
              id={`${cloudGradSoft}-fg`}
              cx="50%"
              cy="46%"
              r="54%"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
              <stop offset="55%" stopColor="#F2F9FF" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#DDF1FD" stopOpacity="0" />
            </radialGradient>
            <filter
              id={`${cloudBlurId}-fg`}
              x="-25%"
              y="-25%"
              width="150%"
              height="150%"
            >
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <clipPath id={`${skyClipId}-fg`}>
              <rect x="316" y="108" width="368" height="332" rx="48" />
            </clipPath>
          </defs>
          <g
            clipPath={`url(#${skyClipId}-fg)`}
            filter={`url(#${cloudBlurId}-fg)`}
          >
            <g
              className="fga-cloud-parallax-front"
              style={{ animationDelay: "-0.9s" }}
            >
              <ellipse
                cx="536"
                cy="322"
                rx="46"
                ry="11"
                fill={`url(#${cloudGradBright}-fg)`}
              />
              <ellipse
                cx="566"
                cy="315"
                rx="28"
                ry="8.5"
                fill={`url(#${cloudGradSoft}-fg)`}
              />
            </g>
          </g>
        </svg>
      )}

      {/* Static "APOSTILLE" header pixel-aligned to the pink MEA sticker's left & right edges, with blinking "|" cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-20 flex items-center justify-start overflow-visible"
        style={{
          left: "74.3%",
          top: "77.1%",
          width: "27.6%",
          height: "6%",
          transform: "translate(-50%, -50%) rotate(14.2deg)",
        }}
      >
        <span
          className="inline-flex items-center justify-start font-sans font-extrabold uppercase text-[#0B2545] leading-none whitespace-nowrap"
          style={{
            fontSize: "4.15cqw",
            letterSpacing: "0.055em",
          }}
        >
          <span>{APOSTILLE_LABEL}</span>
          {!prefersReducedMotion && (
            <span
              className="fga-apostille-caret inline-block rounded-full bg-[#0B2545]/90 shrink-0"
              style={{
                width: "0.42cqw",
                minWidth: "1.2px",
                height: "4.05cqw",
                marginLeft: "0.32cqw",
              }}
            />
          )}
        </span>
      </div>
    </div>
  );
};

export default HeroApostilleArtwork;
