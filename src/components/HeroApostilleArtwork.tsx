import React, { useState } from "react";
import { Globe, ShieldCheck } from "lucide-react";

interface HeroApostilleArtworkProps {
  alt: string;
}

// Original seamless side-blend Hero illustration (688x908) + animated aeroplane sprite (260x145)
const HERO_SIDE_ILLUSTRATION_SRC =
  "/assets/aistudio/hero_reference_illustration_clean.webp";
const HERO_AEROPLANE_SPRITE_SRC =
  "/assets/aistudio/hero_aeroplane_sprite.webp";

export const HeroApostilleArtwork: React.FC<HeroApostilleArtworkProps> = ({
  alt,
}) => {
  const [hasBaseError, setHasBaseError] = useState(false);
  const [hasPlaneError, setHasPlaneError] = useState(false);

  if (hasBaseError) {
    return (
      <div className="relative w-full aspect-[688/908] overflow-hidden rounded-2xl border border-sky-200/80 bg-gradient-to-br from-[#D7E9FA] via-[#EDF5FC] to-[#FDF4DC] flex flex-col items-center justify-center p-4 text-center select-none">
        <div className="w-11 h-11 rounded-full bg-white/90 border border-[#DFB04B]/70 flex items-center justify-center shadow-xs mb-2">
          <Globe className="w-6 h-6 text-[#0B2545]" aria-hidden="true" />
        </div>
        <span className="text-xs font-extrabold text-[#0B2545] leading-snug">
          MEA Apostille &amp; Embassy Legalisation
        </span>
        <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-teal-800">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          120+ Global Destinations
        </span>
      </div>
    );
  }

  return (
    <div className="fga-hero-side-art relative w-full aspect-[688/908] overflow-visible select-none pointer-events-none">
      {/* Seamless feathered base artwork (Globe, Big Ben, Skyscraper, Passport & MEA Apostille) */}
      <img
        src={HERO_SIDE_ILLUSTRATION_SRC}
        alt={alt}
        width={688}
        height={908}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        referrerPolicy="no-referrer"
        onError={() => setHasBaseError(true)}
        className="fga-hero-artwork-img fga-hero-side-feather w-full h-full object-contain block select-none"
      />

      {/* Static crisp "APOSTILLE" header printed right above the MEA Apostille sticker inside the cream folder (zero animation) */}
      <svg
        viewBox="0 0 688 908"
        aria-hidden="true"
        className="fga-hero-apostille-label absolute inset-0 w-full h-full pointer-events-none select-none"
      >
        <text
          x="516"
          y="716"
          textAnchor="middle"
          transform="rotate(16.7 516 716)"
          fill="#0B2545"
          fontSize="36"
          fontWeight="800"
          letterSpacing="2.4"
          fontFamily="Merriweather, Georgia, 'Times New Roman', serif"
        >
          APOSTILLE
        </text>
      </svg>

      {/* Smoothly gliding aeroplane sprite positioned over the blue globe sky arc */}
      {!hasPlaneError && (
        <img
          src={HERO_AEROPLANE_SPRITE_SRC}
          alt=""
          aria-hidden="true"
          width={260}
          height={145}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasPlaneError(true)}
          className="fga-aeroplane-flight fga-hero-artwork-img absolute top-[22.5%] left-[51%] w-[43%] h-auto object-contain select-none pointer-events-none"
        />
      )}
    </div>
  );
};

export default HeroApostilleArtwork;
