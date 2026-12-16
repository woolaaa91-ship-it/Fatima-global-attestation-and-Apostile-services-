import React, { useState, useRef } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  CheckCircle2,
  FileSearch,
} from "lucide-react";
import { getWhatsAppUrl } from "../config/business";
import {
  getStickyHeaderHeight,
  scrollToSectionById,
} from "../utils/modalHistory";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface CustomerPainPointsSectionProps {
  onNavigate?: (path: string) => void;
}

interface SmartProblemCard {
  id: string;
  number: string;
  tabLabel: string;
  tabHint: string;
  title: string;
  question: string;
  solutionSummary: string;
  highlights: string[];
  primaryLabel: string;
  primaryActionType: "scroll-route-finder" | "navigate" | "whatsapp";
  primaryTarget: string;
  secondaryLabel: string;
  secondaryActionType: "scroll-route-finder" | "whatsapp";
  secondaryTarget: string;
  quickLinks?: { label: string; href: string }[];
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

const SMART_PROBLEM_CARDS: SmartProblemCard[] = [
  {
    id: "process-confusion",
    number: "01",
    tabLabel: "Which Process Do I Need?",
    tabHint: "Not sure which stamp is required",
    title: "Confused About Which Document Process to Choose?",
    question:
      "Do I need MEA Apostille, Embassy Attestation, State HRD, or Delhi SDM?",
    solutionSummary:
      "From Apostille vs. Attestation confusion to e-Sanad delays and HRD/SDM routing, documentation can feel overwhelming. We verify your destination country's exact treaty and embassy rules first — so you never pay for the wrong stamp.",
    highlights: [
      "Verified country-specific route before submission",
      "Pre-submission WhatsApp audit for lamination & name mismatches",
      "Tracked New Delhi desk coordination & insured return",
    ],
    primaryLabel: "Find My Exact Route",
    primaryActionType: "scroll-route-finder",
    primaryTarget: "route-finder",
    secondaryLabel: "WhatsApp Scan Pre-Check",
    secondaryActionType: "whatsapp",
    secondaryTarget:
      "Hello Fatima Global Attestation, I am confused about which attestation or apostille route applies to my documents. I would like a pre-submission audit.",
    imageSrc: "/assets/illustrations/confused-applicant-guide.webp",
    imageAlt:
      "Fatima Global Document Route Confusion - Indian applicant holding passport and Aadhaar deciding between MEA Apostille, State HRD, and Embassy Legalization",
    imageWidth: 760,
    imageHeight: 760,
  },
  {
    id: "apostille-vs-attestation",
    number: "02",
    tabLabel: "Apostille or Embassy?",
    tabHint: "Right stamp for your country",
    title: "Apostille vs. Embassy Attestation",
    question: "Which process is actually required for my destination country?",
    solutionSummary:
      "It depends purely on your destination country. Choose the right path upfront so you never pay for the wrong stamp:",
    highlights: [
      "MEA Apostille (QR Sticker · 2–5 Days via SDM): Italy, France, Spain, Netherlands, USA, UK, Oman, Bahrain, Australia, Canada, Vietnam (Hague member since Sept 11, 2026) & 120+ Hague nations — No Embassy visit needed.",
      "Embassy + MOFA Stamp (5–10 Days): UAE, Qatar, Kuwait, Mainland China & Saudi Arabia (State HRD → MEA Normal → Saudi Cultural Attaché → Saudi Embassy → MOFA) — Indian Apostille NOT accepted.",
      "Germany Special Rule: Maintains HCCH Article 12 objection to Indian Apostilles — requires APS India / German Consular verification.",
    ],
    primaryLabel: "Check Route in Route Finder",
    primaryActionType: "scroll-route-finder",
    primaryTarget: "route-finder",
    secondaryLabel: "Confirm Country on WhatsApp",
    secondaryActionType: "whatsapp",
    secondaryTarget:
      "Hello Fatima Global Attestation, please help me confirm whether my destination country requires MEA Apostille or full Embassy Attestation.",
    quickLinks: [
      { label: "Open MEA Apostille Page", href: "/services/apostille" },
      {
        label: "Open Embassy Attestation Page",
        href: "/services/embassy-legalization",
      },
    ],
    imageSrc: "/assets/illustrations/apostille-vs-attestation-confusion.webp",
    imageAlt:
      "Fatima Global Apostille vs Embassy Attestation - Indian applicant comparing Hague Convention Apostille sticker with Non-Hague Embassy Legalization",
    imageWidth: 640,
    imageHeight: 640,
  },
  {
    id: "hrd-vs-sdm",
    number: "03",
    tabLabel: "HRD or Delhi SDM?",
    tabHint: "Degree verification step",
    title: "State HRD vs. Delhi SDM — Which One?",
    question: "Which state authority is required to verify my degree?",
    solutionSummary:
      "Know clearly when issuing-state HRD authentication is strictly mandatory (such as Saudi Arabia, Italy DOV, or UAE MOE) versus when the faster 2–3 working day Delhi SDM + MEA pathway is officially accepted.",
    highlights: [
      "Clear state-wise HRD vs. Delhi SDM eligibility",
      "Avoids months of unnecessary waiting when SDM works",
      "Pre-checks university seal & marksheet requirements",
    ],
    primaryLabel: "See Degree HRD vs. SDM Guide",
    primaryActionType: "navigate",
    primaryTarget: "/services/degree-certificate-apostille",
    secondaryLabel: "Check My Degree on WhatsApp",
    secondaryActionType: "whatsapp",
    secondaryTarget:
      "Hello Fatima Global Attestation, I want to know whether my degree certificate needs State HRD or Delhi SDM before MEA.",
    imageSrc: "/assets/illustrations/hrd-vs-sdm-confusion.webp",
    imageAlt:
      "Fatima Global HRD vs Delhi SDM Attestation - Indian graduate deciding between home-state HRD university verification and Delhi SDM fast-track route",
    imageWidth: 640,
    imageHeight: 640,
  },
  {
    id: "esanad-pending",
    number: "04",
    tabLabel: "e-Sanad Stuck?",
    tabHint: "Online status still pending",
    title: "e-Sanad Verification Stuck Pending?",
    question: "My online e-Sanad application is stuck with no update.",
    solutionSummary:
      "Many Indian universities and state boards are not digitally linked to the e-Sanad portal, leaving applications pending for weeks. Switch safely to our tracked physical SDM or State HRD + MEA route without losing more time.",
    highlights: [
      "Immediate check if your issuing board supports e-Sanad",
      "Safe transition to physical tracked MEA processing",
      "Zero portal dead-ends or lost original documents",
    ],
    primaryLabel: "Fix e-Sanad Pending Issue",
    primaryActionType: "navigate",
    primaryTarget: "/guides/e-sanad",
    secondaryLabel: "Get Desk Help on WhatsApp",
    secondaryActionType: "whatsapp",
    secondaryTarget:
      "Hello Fatima Global Attestation, my e-Sanad verification is stuck in pending status. Please advise the fastest physical attestation/apostille alternative.",
    imageSrc: "/assets/illustrations/esanad-verification-pending.webp",
    imageAlt:
      "Fatima Global e-Sanad Pending Delay - Indian applicant inspecting stuck e-Sanad Verification Pending portal status on laptop",
    imageWidth: 640,
    imageHeight: 640,
  },
  {
    id: "deadline-panic",
    number: "05",
    tabLabel: "Urgent Deadline?",
    tabHint: "Visa or admission date near",
    title: "Urgent Visa or Admission Deadline?",
    question: "My submission date is close — will my documents be ready in time?",
    solutionSummary:
      "Share your visa appointment or university deadline along with a quick scan on WhatsApp. Our New Delhi desk maps out an honest, day-by-day processing schedule before you ever courier your original certificates.",
    highlights: [
      "Honest day-by-day processing calendar up front",
      "Priority Delhi SDM, MEA & Embassy desk handling",
      "Live order status tracking from pickup to return",
    ],
    primaryLabel: "Confirm Urgent Timeline",
    primaryActionType: "whatsapp",
    primaryTarget:
      "Hello Fatima Global Attestation, I have an urgent visa or admission deadline and need to confirm the fastest valid attestation or apostille timeline for my documents.",
    secondaryLabel: "Check Route in Route Finder",
    secondaryActionType: "scroll-route-finder",
    secondaryTarget: "route-finder",
    imageSrc: "/assets/illustrations/visa-submission-deadline-panic.webp",
    imageAlt:
      "Fatima Global Urgent Visa Legalization - Indian traveler facing an approaching visa and university submission deadline with passport and certificates",
    imageWidth: 640,
    imageHeight: 640,
  },
];

/**
 * Lightweight, zero-network contextual micro-animation overlay tailored to each
 * of the 5 problem illustrations. Only mounts on the currently active card so
 * GPU usage stays minimal and initial page load stays instantaneous.
 */
const ProblemSceneMicroOverlay: React.FC<{ cardId: string }> = ({ cardId }) => {
  switch (cardId) {
    case "process-confusion":
      return (
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Flowing teal route pulse tracing the map flight arc in top-right */}
          <path
            d="M 60 31 Q 66 23 75 22"
            fill="none"
            stroke="#0F766E"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="6 11"
            strokeOpacity="0.85"
            className="fga-problem-route-flow"
          />
          {/* Subtle laptop screen verification focus glow */}
          <rect
            x="16.5"
            y="36"
            width="23.5"
            height="17"
            rx="2"
            fill="#0F766E"
            className="fga-problem-pending-pulse"
            style={{ opacity: 0.14 }}
          />
        </svg>
      );

    case "apostille-vs-attestation":
      return (
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Calm alternating decision halo weighing Apostille (left) vs Embassy (right) */}
          <ellipse
            cx="20.5"
            cy="23"
            rx="16.5"
            ry="15.5"
            fill="none"
            stroke="#0F766E"
            strokeWidth="1.4"
            className="fga-problem-decision-a"
            style={{ transformOrigin: "20.5px 23px" }}
          />
          <ellipse
            cx="81.5"
            cy="22"
            rx="15.5"
            ry="16.5"
            fill="none"
            stroke="#D97706"
            strokeWidth="1.4"
            className="fga-problem-decision-b"
            style={{ transformOrigin: "81.5px 22px" }}
          />
          {/* Subtle flight arc dash flow on lower-right */}
          <path
            d="M 70 53 Q 78 49 87 48"
            fill="none"
            stroke="#0F766E"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeDasharray="5 12"
            strokeOpacity="0.8"
            className="fga-problem-route-flow"
          />
        </svg>
      );

    case "hrd-vs-sdm":
      return (
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Sequential Step 1 (State HRD/SDM) -> Step 2 (MEA Attestation) focus pulse */}
          <rect
            x="2.5"
            y="10"
            width="34"
            height="33"
            rx="4"
            fill="none"
            stroke="#0F766E"
            strokeWidth="1.3"
            className="fga-problem-decision-a"
            style={{ transformOrigin: "19.5px 26.5px" }}
          />
          <rect
            x="64"
            y="10"
            width="34"
            height="33"
            rx="4"
            fill="none"
            stroke="#D97706"
            strokeWidth="1.3"
            className="fga-problem-decision-b"
            style={{ transformOrigin: "81px 26.5px" }}
          />
        </svg>
      );

    case "esanad-pending":
      return (
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Live rotating cobalt spinner aligned directly over the laptop's stuck loader (40.7%, 46.0%) */}
          <g transform="translate(40.7, 46.0) rotate(-4)">
            <g className="fga-problem-spinner-rotate">
              <circle
                cx="0"
                cy="0"
                r="6.2"
                fill="none"
                stroke="#1D649E"
                strokeWidth="1.45"
                strokeLinecap="round"
                strokeDasharray="11 28"
              />
              <circle cx="0" cy="-6.2" r="1.1" fill="#0F4C81" />
            </g>
          </g>
          {/* Soft amber pulse over the "Verification Pending" status bar */}
          <rect
            x="16.5"
            y="64.5"
            width="37"
            height="9.2"
            rx="3.2"
            fill="#F59E0B"
            className="fga-problem-pending-pulse"
            transform="rotate(-4 35 69)"
          />
        </svg>
      );

    case "deadline-panic":
      return (
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Crisp ticking red second-hand anchored precisely on the wall clock pivot (81.8%, 11.8%) */}
          <g transform="translate(81.8, 11.8)">
            <g className="fga-problem-clock-second">
              <line
                x1="0"
                y1="1.8"
                x2="0"
                y2="-7.6"
                stroke="#DC2626"
                strokeWidth="0.85"
                strokeLinecap="round"
              />
            </g>
            <circle cx="0" cy="0" r="1.05" fill="#DC2626" />
          </g>
          {/* Gentle red urgency ripple pulsing from the circled calendar submission date (26.0%, 29.5%) */}
          <circle
            cx="26"
            cy="29.5"
            r="3.4"
            fill="none"
            stroke="#DC2626"
            strokeWidth="1.1"
            className="fga-problem-deadline-ring"
            style={{ transformOrigin: "26px 29.5px" }}
          />
        </svg>
      );

    default:
      return null;
  }
};

const IllustrationWithFallback: React.FC<{
  cardId: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  eager?: boolean;
  isActive: boolean;
  fallbackLabel: string;
}> = ({ cardId, src, alt, width, height, eager = false, isActive, fallbackLabel }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[210px] bg-gradient-to-br from-slate-100 via-teal-50/50 to-slate-100 flex flex-col items-center justify-center p-6 text-center gap-2.5"
      >
        <FileSearch aria-hidden="true" className="w-8 h-8 text-[#0F766E]" />
        <span className="text-sm font-semibold text-slate-700">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${
        isActive ? "fga-problem-stage-enter" : ""
      }`}
    >
      {/* Unified artwork + precision micro-overlay group so subtle breathing motion stays 100% locked */}
      <div
        className={`relative w-full h-full ${
          isActive ? "fga-problem-art-breathe" : ""
        }`}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain block select-none"
        />
        {isActive && <ProblemSceneMicroOverlay cardId={cardId} />}
      </div>

      {/* Whisper-soft executive glass sheen gliding gracefully across the active card */}
      {isActive && (
        <span
          aria-hidden="true"
          className="fga-problem-glass-sheen pointer-events-none absolute inset-y-0 left-0 w-[44%] bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />
      )}
    </div>
  );
};

export const CustomerPainPointsSection: React.FC<
  CustomerPainPointsSectionProps
> = React.memo(({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(4);
  const cardStageRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const totalCards = SMART_PROBLEM_CARDS.length;

  /**
   * Computes the total fixed/sticky top chrome height (global Header + StickyPageTabs bar)
   * so scrolling to the card top leaves clean breathing room below the sticky pills bar.
   */
  const getCombinedStickyOffset = (): number => {
    const headerHeight = getStickyHeaderHeight();
    if (typeof document === "undefined") return headerHeight + 12;

    const stickyNavInner = document.querySelector(
      '[aria-label="On-page section navigation"]'
    );
    const stickyBar = stickyNavInner?.closest(".sticky") as HTMLElement | null;
    const stickyBarHeight = stickyBar
      ? stickyBar.getBoundingClientRect().height
      : 0;

    const effectiveBarHeight =
      stickyBarHeight > 0 && stickyBarHeight < 120 ? stickyBarHeight : 0;

    return headerHeight + effectiveBarHeight + 12;
  };

  /**
   * Aligns the viewport cleanly to the top of the problem card (just below the sticky header & tabs)
   * after the new problem card renders, so tapping "Next: ..." from the bottom of a card
   * immediately frames the illustration, Problem badge, and heading from the top.
   */
  const scrollToCardTop = (options?: { onlyIfScrolledPast?: boolean }) => {
    if (typeof window === "undefined") return;
    requestAnimationFrame(() => {
      const cardEl = cardStageRef.current;
      if (!cardEl) return;

      const topOffset = getCombinedStickyOffset();
      const rect = cardEl.getBoundingClientRect();

      if (options?.onlyIfScrolledPast && rect.top >= topOffset - 4) {
        return;
      }

      if (Math.abs(rect.top - topOffset) <= 8) {
        return;
      }

      const currentScrollY =
        window.scrollY ??
        window.pageYOffset ??
        document.documentElement.scrollTop ??
        0;
      const targetY = Math.max(0, rect.top + currentScrollY - topOffset);

      const prefersReduced =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      try {
        window.scrollTo({
          top: targetY,
          left: 0,
          behavior: prefersReduced ? "instant" : "smooth",
        });
      } catch {
        window.scrollTo(0, targetY);
      }
    });
  };

  const selectCard = (
    nextIndex: number,
    scrollMode: "always" | "if-past-top" | "none" = "none"
  ) => {
    setActiveIndex(nextIndex);
    if (scrollMode === "always") {
      scrollToCardTop();
    } else if (scrollMode === "if-past-top") {
      scrollToCardTop({ onlyIfScrolledPast: true });
    }
  };

  const goPrev = (scrollMode: "always" | "if-past-top" | "none" = "if-past-top") => {
    setActiveIndex((prev) => (prev - 1 + totalCards) % totalCards);
    if (scrollMode === "always") {
      scrollToCardTop();
    } else if (scrollMode === "if-past-top") {
      scrollToCardTop({ onlyIfScrolledPast: true });
    }
  };

  const goNext = (scrollMode: "always" | "if-past-top" | "none" = "if-past-top") => {
    setActiveIndex((prev) => (prev + 1) % totalCards);
    if (scrollMode === "always") {
      scrollToCardTop();
    } else if (scrollMode === "if-past-top") {
      scrollToCardTop({ onlyIfScrolledPast: true });
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    // Preserve native mobile edge-back swipe gestures (ignore touches near screen edges)
    if (!touch || touch.clientX < 36 || touch.clientX > window.innerWidth - 36) {
      touchStartRef.current = null;
      return;
    }
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0) {
        goNext("if-past-top");
      } else {
        goPrev("if-past-top");
      }
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  const triggerAction = (
    type: "scroll-route-finder" | "navigate" | "whatsapp",
    target: string
  ) => {
    if (type === "scroll-route-finder") {
      scrollToSectionById(target, "smooth");
      return;
    }
    if (type === "navigate" && onNavigate) {
      onNavigate(target);
    }
  };

  return (
    <section
      id="common-problems"
      aria-labelledby="pain-points-heading"
      className="bg-white border-b border-slate-200 py-7 sm:py-10 lg:py-12 scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        {/* Compact, Full-Size Readable Header with Instant Counter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#0F766E]">
              5 Common Documentation Roadblocks — Solved in One Place
            </p>
            <h2
              id="pain-points-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight leading-tight text-balance"
            >
              Tap Your Problem to See the Exact Solution
            </h2>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
            <span className="text-sm font-semibold text-slate-600 tabular-nums" aria-live="polite" aria-atomic="true">
              Problem <strong className="text-[#0A192F]">{activeIndex + 1}</strong> of{" "}
              {totalCards}
              <span className="sr-only">: {SMART_PROBLEM_CARDS[activeIndex].title}</span>
            </span>
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => goPrev("if-past-top")}
                aria-label="Previous customer problem"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-300 bg-white text-[#0A192F] hover:border-[#0F766E] hover:bg-teal-50/50 transition-colors cursor-pointer"
              >
                <ChevronLeft aria-hidden="true" className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => goNext("if-past-top")}
                aria-label="Next customer problem"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-300 bg-white text-[#0A192F] hover:border-[#0F766E] hover:bg-teal-50/50 transition-colors cursor-pointer"
              >
                <ChevronRight aria-hidden="true" className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* All 5 Problems Visible At Once — Zero Vertical Scrolling Required */}
        <div
          role="tablist"
          aria-label="Select a common document attestation problem"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2"
        >
          {SMART_PROBLEM_CARDS.map((card, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={card.id}
                id={`problem-tab-${card.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`problem-panel-${card.id}`}
                onClick={() => setActiveIndex(index)}
                onKeyDown={handleTabKeyDown}
                className={`flex items-start gap-2 px-2.5 sm:px-3.5 py-2.5 min-h-[54px] rounded-xl border text-left transition-colors cursor-pointer ${
                  index === 0 ? "col-span-2 sm:col-span-1" : ""
                } ${
                  isSelected
                    ? "bg-[#0A192F] border-[#0A192F] text-white shadow-xs"
                    : "bg-slate-50 border-slate-200 text-[#0A192F] hover:bg-white hover:border-[#0F766E]/60"
                }`}
              >
                <span
                  className={`text-xs sm:text-sm font-extrabold tabular-nums shrink-0 leading-snug pt-0.5 ${
                    isSelected ? "text-teal-300" : "text-[#0F766E]"
                  }`}
                >
                  {card.number}
                </span>
                <span className="min-w-0 flex flex-col gap-0.5">
                  <span className="text-[13px] sm:text-sm font-bold leading-snug whitespace-normal">
                    {card.tabLabel}
                  </span>
                  <span
                    className={`text-[11px] font-medium leading-tight whitespace-normal ${
                      isSelected ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {card.tabHint}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Unified Single-Viewport Smart Stage (All 5 Panels Preserved in DOM for Full SEO Crawlability) */}
        <div
          ref={cardStageRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
        >
          {SMART_PROBLEM_CARDS.map((card, index) => {
            const isActive = index === activeIndex;
            return (
              <article
                key={card.id}
                id={`problem-panel-${card.id}`}
                role="tabpanel"
                aria-labelledby={`problem-tab-${card.id}`}
                hidden={!isActive}
                className={
                  isActive
                    ? "grid grid-cols-1 lg:grid-cols-12 items-stretch"
                    : "hidden"
                }
              >
                {/* Illustration Stage — Clean Aspect Ratio, Zero Cropping, Fits Comfortably in One Screen */}
                <div className="lg:col-span-5 bg-slate-50/90 border-b lg:border-b-0 lg:border-r border-slate-200 p-4 sm:p-5 flex items-center justify-center">
                  <div className="w-full max-w-[240px] sm:max-w-[300px] lg:max-w-[360px] aspect-square rounded-xl overflow-hidden bg-white border border-slate-200/80 shadow-2xs">
                    <IllustrationWithFallback
                      cardId={card.id}
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      width={card.imageWidth}
                      height={card.imageHeight}
                      eager={index === 4}
                      isActive={isActive}
                      fallbackLabel={card.title}
                    />
                  </div>
                </div>

                {/* Human-Touching Explanation & Direct Action Stage (Full Readable Text Sizes) */}
                <div className="lg:col-span-7 p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0F766E]">
                      <span className="tabular-nums">Problem {card.number}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        •
                      </span>
                      <span>Verified Solution</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight leading-snug text-balance">
                      {card.title}
                    </h3>

                    <p className="text-base sm:text-lg font-semibold text-slate-800 leading-snug">
                      &ldquo;{card.question}&rdquo;
                    </p>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {card.solutionSummary}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {card.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 leading-snug"
                        >
                          <CheckCircle2 aria-hidden="true" className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {card.quickLinks && card.quickLinks.length > 0 && onNavigate && (
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {card.quickLinks.map((qLink) => (
                          <a
                            key={qLink.href}
                            href={qLink.href}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(qLink.href);
                            }}
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F766E] hover:underline min-h-[36px]"
                          >
                            <span>{qLink.label}</span>
                            <ArrowRight className="w-4 h-4 shrink-0" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons (Full-Size 44px+ Tap Targets) */}
                  <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                    {card.primaryActionType === "whatsapp" ? (
                      <a
                        href={getWhatsAppUrl(card.primaryTarget)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl text-white text-sm sm:text-base font-bold shadow-xs transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap ${
                          card.id === "deadline-panic"
                            ? "bg-[#B91C1C] hover:bg-[#991B1B] border border-[#991B1B]/40"
                            : "bg-[#0A192F] hover:bg-[#0F2A4D]"
                        }`}
                      >
                        <WhatsAppIcon
                          className={`w-4 h-4 shrink-0 ${
                            card.id === "deadline-panic"
                              ? "text-white"
                              : "text-[#25D366]"
                          }`}
                        />
                        <span>{card.primaryLabel}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </a>
                    ) : card.primaryActionType === "navigate" ? (
                      <a
                        href={card.primaryTarget}
                        onClick={(e) => {
                          if (onNavigate) {
                            e.preventDefault();
                            triggerAction("navigate", card.primaryTarget);
                          }
                        }}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#0A192F] hover:bg-[#0F2A4D] text-white text-sm sm:text-base font-bold shadow-xs transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap"
                      >
                        <span>{card.primaryLabel}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          triggerAction(
                            "scroll-route-finder",
                            card.primaryTarget
                          )
                        }
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#0A192F] hover:bg-[#0F2A4D] text-white text-sm sm:text-base font-bold shadow-xs transition-colors cursor-pointer max-w-full text-center whitespace-normal sm:whitespace-nowrap"
                      >
                        <Compass className="w-4 h-4 text-teal-300 shrink-0" />
                        <span>{card.primaryLabel}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    )}

                    {card.secondaryActionType === "whatsapp" ? (
                      <a
                        href={getWhatsAppUrl(card.secondaryTarget)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-white hover:bg-emerald-50/70 text-[#0A192F] border border-slate-300 hover:border-[#25D366] text-sm sm:text-base font-bold transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                        <span>{card.secondaryLabel}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          triggerAction(
                            "scroll-route-finder",
                            card.secondaryTarget
                          )
                        }
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-white hover:bg-slate-50 text-[#0A192F] border border-slate-300 hover:border-[#0F766E] text-sm sm:text-base font-bold transition-colors cursor-pointer max-w-full text-center whitespace-normal sm:whitespace-nowrap"
                      >
                        <Compass className="w-4 h-4 text-[#0F766E] shrink-0" />
                        <span>{card.secondaryLabel}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {/* Direct 1-Tap Access to High-Search Deep Guides (Replaces redundant Next: ... footer) */}
          {onNavigate && (
            <div className="border-t border-slate-200 bg-slate-50/70 px-4 sm:px-6 py-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 mb-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Popular Deep-Dive Guides (Fact-Checked)
                </p>
                <a
                  href="/guides/documentation-problems-solutions"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/guides/documentation-problems-solutions");
                  }}
                  className="group w-full sm:w-auto sm:min-w-[260px] inline-flex items-center justify-between gap-3 px-4 sm:px-5 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-teal-50/90 border border-[#0F766E]/35 hover:border-[#0F766E] text-xs sm:text-sm font-extrabold text-[#0F766E] shadow-2xs active:scale-[0.99] transition-all"
                >
                  <span>View all 27+ guides</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform"
                  />
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {[
                  {
                    label: "Does Indian MEA Apostille Expire?",
                    href: "/guides/does-indian-apostille-expire-validity",
                  },
                  {
                    label: "UAE School TC Attestation (KHDA / ADEK)",
                    href: "/guides/school-transfer-certificate-attestation-uae-khda-adek",
                  },
                  {
                    label: "Provisional vs. Original Degree Rules",
                    href: "/guides/provisional-degree-attestation-apostille-india",
                  },
                  {
                    label: "Duplicate or Damaged Degree Attestation",
                    href: "/guides/duplicate-damaged-degree-attestation-apostille",
                  },
                  {
                    label: "NRI Power of Attorney (Abroad → India)",
                    href: "/guides/nri-power-of-attorney-abroad-to-india-attestation",
                  },
                  {
                    label: "Minor Child Travel NOC & Adoption Apostille",
                    href: "/guides/minor-child-travel-consent-single-parent-noc-apostille",
                  },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.href);
                    }}
                    className="group flex items-center justify-between gap-2 px-3 py-2.5 min-h-[42px] rounded-lg bg-white hover:bg-teal-50/70 border border-slate-200/90 hover:border-[#0F766E]/40 text-xs font-bold text-[#0A192F] hover:text-[#0F766E] transition-colors"
                  >
                    <span className="leading-snug">{item.label}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0F766E] shrink-0 transition-colors"
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
});

CustomerPainPointsSection.displayName = "CustomerPainPointsSection";
export default CustomerPainPointsSection;
