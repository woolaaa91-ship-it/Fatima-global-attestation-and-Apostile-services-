import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  FileCheck2,
  Globe,
  Headphones,
  Home,
  PackageSearch,
  ShieldCheck,
  Users,
} from "lucide-react";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { getWhatsAppUrl } from "../config/business";

export interface NotFoundPageProps {
  onNavigate?: (path: string) => void;
}

const WHATSAPP_404_SUPPORT_URL = getWhatsAppUrl(
  "Hi, I landed on a 404 page. I need help."
);

const QUICK_LINK_CARDS: Array<{
  title: string;
  description: string;
  href: string;
  icon: "track" | "apostille" | "countries";
}> = [
  {
    title: "Track Your Order",
    description: "Check the status of your document.",
    href: "/track-document",
    icon: "track",
  },
  {
    title: "Apostille Services",
    description: "Explore our document apostille services.",
    href: "/services/apostille",
    icon: "apostille",
  },
  {
    title: "Country Directory",
    description: "Find document requirements by destination country.",
    href: "/countries",
    icon: "countries",
  },
];

const TRUST_BAR_ITEMS = [
  {
    label: "Trusted & Reliable Services",
    icon: ShieldCheck,
  },
  {
    label: "Document Security & Confidentiality",
    icon: BadgeCheck,
  },
  {
    label: "Expert Guidance & Support",
    icon: Users,
  },
  {
    label: "Quick Response on WhatsApp",
    icon: Headphones,
  },
];

/**
 * Clean, static SVG illustration of a Document with a Magnifying Glass
 * in Fatima Global Attestation's Navy (#0A192F), Teal (#0F766E), and Gold (#D49B27) palette.
 * Intentionally static and calm — zero funny animations or mascots.
 */
const NotFoundDocumentIllustration: React.FC = () => (
  <svg
    viewBox="0 0 320 205"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-56 sm:w-64 md:w-72 h-auto mx-auto select-none"
    role="img"
    aria-label="Illustration of a 404 document being inspected with a magnifying glass"
  >
    {/* Soft ambient floor shadow */}
    <ellipse cx="160" cy="188" rx="108" ry="8" fill="#DCE8F2" />

    {/* Soft teal botanical accent leaves on left */}
    <path
      d="M95 162C68 158 49 138 45 111C69 112 89 125 99 147L95 162Z"
      fill="#B8EBE4"
    />
    <path
      d="M95 154C68 142 54 114 60 81C83 89 98 112 101 142L95 154Z"
      fill="#8EDBD2"
      fillOpacity="0.82"
    />
    <path
      d="M95 156C79 138 69 114 67 93"
      stroke="#FFFFFF"
      strokeOpacity="0.65"
      strokeWidth="1.6"
      strokeLinecap="round"
    />

    {/* Soft teal botanical accent leaf on right */}
    <path
      d="M225 166C247 161 264 143 269 119C247 121 229 133 221 153L225 166Z"
      fill="#B8EBE4"
    />
    <path
      d="M226 157C241 143 253 130 261 124"
      stroke="#FFFFFF"
      strokeOpacity="0.65"
      strokeWidth="1.5"
      strokeLinecap="round"
    />

    {/* Document Body */}
    <path
      d="M107 20H186L215 49V174C215 178.418 211.418 182 207 182H107C102.582 182 99 178.418 99 174V28C99 23.5817 102.582 20 107 20Z"
      fill="#FFFFFF"
      stroke="#0A192F"
      strokeWidth="4.2"
      strokeLinejoin="round"
    />

    {/* Folded dog-ear corner */}
    <path
      d="M186 20V44C186 46.7614 188.239 49 191 49H215L186 20Z"
      fill="#5B85B3"
      stroke="#0A192F"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />

    {/* Document header line */}
    <rect x="118" y="42" width="44" height="5.5" rx="2.75" fill="#B9CEE3" />

    {/* Bold 404 Document Stamp */}
    <text
      x="154"
      y="99"
      textAnchor="middle"
      fill="#1A3A5C"
      fontFamily="Outfit, Plus Jakarta Sans, system-ui, sans-serif"
      fontWeight="800"
      fontSize="43"
      letterSpacing="-1.5"
    >
      404
    </text>

    {/* Subtle document placeholder lines */}
    <rect x="118" y="114" width="60" height="5.5" rx="2.75" fill="#B9CEE3" />
    <rect x="118" y="128" width="52" height="5.5" rx="2.75" fill="#B9CEE3" />
    <rect x="118" y="142" width="68" height="5.5" rx="2.75" fill="#B9CEE3" />
    <rect x="118" y="156" width="46" height="5.5" rx="2.75" fill="#B9CEE3" />

    {/* Gold attention rays near top-right of lens */}
    <path
      d="M235 61L240 47"
      stroke="#E6A92E"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M248 69L261 60"
      stroke="#E6A92E"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M254 83L268 81"
      stroke="#E6A92E"
      strokeWidth="4"
      strokeLinecap="round"
    />

    {/* Magnifying glass shadow over document */}
    <circle cx="216" cy="117" r="36" fill="#0A192F" fillOpacity="0.08" />

    {/* Magnifying glass handle */}
    <path
      d="M242 141L265 168"
      stroke="#0A192F"
      strokeWidth="12"
      strokeLinecap="round"
    />
    <path
      d="M237 136L244 144"
      stroke="#C98A1A"
      strokeWidth="8"
      strokeLinecap="round"
    />

    {/* Magnifying glass outer gold ring + white lens */}
    <circle
      cx="217"
      cy="112"
      r="33"
      fill="#FBFDFE"
      stroke="#E6A92E"
      strokeWidth="8.5"
    />
    <circle
      cx="217"
      cy="112"
      r="29"
      stroke="#C98A1A"
      strokeWidth="1.5"
      strokeOpacity="0.45"
    />

    {/* Subtle glass glint */}
    <path
      d="M197 99C200 92 206 88 214 87"
      stroke="#0F766E"
      strokeOpacity="0.22"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Question mark inside lens */}
    <text
      x="217"
      y="126"
      textAnchor="middle"
      fill="#1A3A5C"
      fontFamily="Outfit, Plus Jakarta Sans, system-ui, sans-serif"
      fontWeight="800"
      fontSize="40"
    >
      ?
    </text>
  </svg>
);

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  const handleCardKeyDown = (
    e: React.KeyboardEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      if (onNavigate) {
        onNavigate(href);
      } else if (typeof window !== "undefined") {
        window.location.href = href;
      }
    }
  };

  const renderQuickLinkIcon = (icon: "track" | "apostille" | "countries") => {
    switch (icon) {
      case "track":
        return <PackageSearch aria-hidden="true" className="w-6 h-6 text-[#0F766E]" />;
      case "apostille":
        return <FileCheck2 aria-hidden="true" className="w-6 h-6 text-[#0F766E]" />;
      case "countries":
        return <Globe aria-hidden="true" className="w-6 h-6 text-[#0F766E]" />;
    }
  };

  return (
    <main className="w-full bg-gradient-to-b from-[#F4F9FC] via-white to-white">
      {/* 1. HERO SECTION (Center Aligned) + 2. RECOVERY CTAs */}
      <section
        aria-labelledby="not-found-heading"
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12 text-center"
      >
        <div className="max-w-2xl mx-auto space-y-5">
          <NotFoundDocumentIllustration />

          <div className="space-y-3">
            <h1
              id="not-found-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0A192F] font-display tracking-tight leading-tight text-balance"
            >
              404 - Page Not Found
            </h1>
            <div
              aria-hidden="true"
              className="w-16 h-1 rounded-full bg-[#D49B27] mx-auto"
            />
            <p className="text-sm sm:text-base lg:text-[17px] text-slate-600 max-w-xl mx-auto leading-relaxed pt-1">
              Oops! The page you are looking for has been moved, deleted, or
              never existed. Don&apos;t worry, let&apos;s get you back on track.
            </p>
          </div>

          {/* 2. RECOVERY CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/"
              onClick={(e) => handleInternalLink(e, "/")}
              onKeyDown={(e) => handleCardKeyDown(e, "/")}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-xl bg-[#0A192F] hover:bg-[#0F2A4D] text-white text-sm sm:text-[15px] font-bold shadow-sm transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
            >
              <Home aria-hidden="true" className="w-4.5 h-4.5 shrink-0" />
              <span>Go to Homepage</span>
            </Link>

            <a
              href={WHATSAPP_404_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-xl bg-[#12A652] hover:bg-[#0E8F45] text-white text-sm sm:text-[15px] font-bold shadow-sm transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
            >
              <WhatsAppIcon aria-hidden="true" className="w-4.5 h-4.5 text-white shrink-0" />
              <span>Chat with Support on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Subtle Hairline Divider with Gold Globe Mark */}
        <div
          aria-hidden="true"
          className="max-w-3xl mx-auto mt-10 sm:mt-12 mb-7 sm:mb-8 flex items-center gap-4"
        >
          <div className="flex-1 h-px bg-slate-200" />
          <Globe className="w-5 h-5 text-[#D49B27] shrink-0" />
          <div className="flex-1 h-px bg-slate-200" />
        </div>

        {/* 3. QUICK LINKS SECTION */}
        <div className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
            Looking for something specific?
          </h2>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 text-left list-none m-0 p-0">
            {QUICK_LINK_CARDS.map((card) => (
              <li key={card.href} className="flex">
                <Link
                  href={card.href}
                  onClick={(e) => handleInternalLink(e, card.href)}
                  onKeyDown={(e) => handleCardKeyDown(e, card.href)}
                  className="group w-full flex items-center justify-between gap-3.5 p-4 sm:p-5 rounded-2xl bg-white hover:bg-teal-50/35 border border-slate-200/90 hover:border-[#0F766E] shadow-2xs hover:shadow-md transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100/90 flex items-center justify-center shrink-0 group-hover:bg-teal-100/80 transition-colors">
                      {renderQuickLinkIcon(card.icon)}
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#0A192F] group-hover:text-[#0F766E] transition-colors leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-snug">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-4.5 h-4.5 text-slate-400 group-hover:text-[#0F766E] group-hover:translate-x-0.5 transition-all shrink-0"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. BOTTOM TRUST BAR (Dark Navy Strip) */}
      <section
        aria-label="Service reliability and trust guarantees"
        className="relative overflow-hidden bg-[#0A192F] text-white border-t border-slate-800 mt-4 sm:mt-8"
      >
        {/* Subtle Gold & Teal Decorative Accent Curve on Far Right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 96"
          fill="none"
          className="hidden lg:block pointer-events-none select-none absolute right-0 bottom-0 h-full w-44 opacity-90"
          preserveAspectRatio="none"
        >
          <path
            d="M40 96C88 94 114 48 180 28V96H40Z"
            fill="#0F766E"
            fillOpacity="0.45"
          />
          <path
            d="M48 96C94 92 120 44 180 22"
            stroke="#D49B27"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
            {/* Compact Brand Lockup matching design */}
            <div className="hidden lg:flex items-center shrink-0 pr-6 border-r border-white/15">
              <img
                src="/assets/media/logo_inverted.webp"
                alt="Fatima Global Attestation"
                width={180}
                height={32}
                className="h-8 w-auto object-contain select-none"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* 4 Trust Indicators */}
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 flex-1 list-none m-0 p-0">
              {TRUST_BAR_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className={`flex items-center gap-3 min-w-0 ${
                      idx > 0 ? "lg:border-l lg:border-white/15 lg:pl-5" : ""
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-white/8 border border-white/12 flex items-center justify-center shrink-0">
                      <Icon
                        aria-hidden="true"
                        className="w-4.5 h-4.5 text-[#5EEAD4] shrink-0"
                      />
                    </div>
                    <span className="text-xs sm:text-[13px] font-semibold text-slate-100 leading-snug">
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};

export default function NotFound() {
  return <NotFoundPage />;
}
