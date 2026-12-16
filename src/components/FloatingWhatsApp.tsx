import React, { useState, useEffect, useRef } from "react";
import { getWhatsAppUrl } from "../config/business";
import { isAnyImagePopupOpen, scrollToPageTop } from "../utils/modalHistory";
import { isBodyScrollLocked } from "../utils/bodyScrollLock";
import { trackWhatsAppClick } from "../utils/analytics";
import { useClickThrottle } from "../utils/botProtection";
import { ArrowUp } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { FloatingSpyIcon } from "./SecretAgentScuttle";

interface FloatingWhatsAppProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

const AVOID_FAKE_AGENTS_PATH =
  "/guides/pre-submission-checklists#avoid-fake-agents";

// Scroll thresholds (px) tuned for natural mobile reading psychology & thumb-lift immunity
const TOP_HERO_ZONE_PX = 120;
const ARROW_MIN_SCROLL_PX = 240;
const DOWN_SWIPE_HYSTERESIS_PX = 10; // finger pushes page UP (reading down)
const UP_PULL_HYSTERESIS_PX = 12; // finger pulls page DOWN (returning up)
const IDLE_COMPACT_DELAY_MS = 2500; // calm compact rest when user pauses mid-page reading

interface ContextualWhatsAppConfig {
  label: string;
  message: string;
  ariaLabel: string;
  trackingLabel: string;
}

function humanizeSlug(slug: string): string {
  const UPPER_TOKENS: Record<string, string> = {
    uae: "UAE",
    usa: "USA",
    uk: "UK",
    ksa: "Saudi Arabia",
    mea: "MEA",
    mofa: "MOFA",
    hrd: "HRD",
    sdm: "SDM",
    pcc: "PCC",
    nri: "NRI",
    wes: "WES",
    aps: "APS",
    qvp: "QVP",
  };
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase();
      if (UPPER_TOKENS[lower]) return UPPER_TOKENS[lower];
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

function getContextualWhatsAppConfig(rawPath: string): ContextualWhatsAppConfig {
  const path = (rawPath || "/").toLowerCase().replace(/\/+$/, "") || "/";

  if (path === "/nri-services") {
    return {
      label: "NRI Remote Help",
      message:
        "Hello Fatima Global Attestation, I am an NRI currently living abroad and need remote attestation / apostille for my Indian documents (with international DHL return).",
      ariaLabel: "Chat on WhatsApp for NRI remote document attestation assistance",
      trackingLabel: "NRI Remote Help (Floating)",
    };
  }

  if (path === "/corporate-hr-services" || path === "/b2b-partners") {
    return {
      label: "Corporate HR Quote",
      message:
        "Hello Fatima Global Attestation, I am inquiring on behalf of an HR / recruitment team regarding bulk employee attestation (Germany APS / Saudi QVP / UAE MOFA / Apostille).",
      ariaLabel: "Chat on WhatsApp for Corporate and B2B HR bulk attestation quotes",
      trackingLabel: "Corporate HR Quote (Floating)",
    };
  }

  if (path === "/book-pickup" || path === "/schedule-pickup") {
    return {
      label: "Same-Day Pickup Desk",
      message:
        "Hello Fatima Global Attestation, I want to send a quick scan of my documents and confirm a doorstep pickup slot.",
      ariaLabel: "Chat on WhatsApp to confirm doorstep document pickup",
      trackingLabel: "Same-Day Pickup Desk (Floating)",
    };
  }

  if (path === "/mea-embassy-holidays" || path === "/embassy-holidays") {
    return {
      label: "Check Submission Window",
      message:
        "Hello Fatima Global Attestation, I want to check the fastest MEA / Embassy submission window around upcoming holidays for my documents.",
      ariaLabel: "Chat on WhatsApp to check submission timing around embassy holidays",
      trackingLabel: "Holiday Window Check (Floating)",
    };
  }

  if (path === "/downloads") {
    return {
      label: "Packing & Form Help",
      message:
        "Hello Fatima Global Attestation, I downloaded the checklist / authorization template and want to verify what to include before sending my documents.",
      ariaLabel: "Chat on WhatsApp for help with courier packing slip and templates",
      trackingLabel: "Packing & Form Help (Floating)",
    };
  }

  if (path.includes("dataflow-wes")) {
    return {
      label: "DataFlow / WES Help",
      message:
        "Hello Fatima Global Attestation, I need guidance for DataFlow PSV (DHA/DOH/SCFHS/QCHP) or WES sealed university transcript verification.",
      ariaLabel: "Chat on WhatsApp for DataFlow PSV or WES transcript guidance",
      trackingLabel: "DataFlow / WES Help (Floating)",
    };
  }

  if (path.includes("affidavit-single-status")) {
    return {
      label: "Single Status / Affidavit",
      message:
        "Hello Fatima Global Attestation, I need help with a Single Status / Bachelorhood or Name Mismatch Affidavit (SDM / Magistrate + MEA Apostille).",
      ariaLabel: "Chat on WhatsApp for Single Status or Magistrate Affidavit help",
      trackingLabel: "Single Status / Affidavit (Floating)",
    };
  }

  if (path.includes("saudi-visa-stamping-wakala")) {
    return {
      label: "Saudi Visa & Wakala",
      message:
        "Hello Fatima Global Attestation, I need assistance with Saudi Work / Family Visa stamping, Wakala verification, QVP / Musaned, or Wafid medical readiness.",
      ariaLabel: "Chat on WhatsApp for Saudi Visa stamping and Wakala assistance",
      trackingLabel: "Saudi Visa & Wakala (Floating)",
    };
  }

  if (path.includes("saudi-arabia-death-claim")) {
    return {
      label: "Compassionate Claim Desk",
      message:
        "Hello Fatima Global Attestation, my family needs discreet guidance for Saudi Arabia Death Claim documentation, Warisana, and Shariah Wakala legalization.",
      ariaLabel: "Chat on WhatsApp for Saudi Arabia Death Claim family assistance",
      trackingLabel: "Saudi Death Claim Desk (Floating)",
    };
  }

  if (path.includes("e-sanad")) {
    return {
      label: "Check e-Sanad vs Fast Route",
      message:
        "Hello Fatima Global Attestation, please check if my document is eligible for e-Sanad (15-20 working days) or if Delhi SDM + MEA (2-4 working days) is faster for my deadline.",
      ariaLabel: "Chat on WhatsApp to compare e-Sanad and fast-track SDM routes",
      trackingLabel: "e-Sanad Eligibility Check (Floating)",
    };
  }

  if (path.includes("lamination")) {
    return {
      label: "Check Laminated Doc",
      message:
        "Hello Fatima Global Attestation, my original certificate is laminated. I want to share a quick photo before attempting any removal.",
      ariaLabel: "Chat on WhatsApp to send a photo of your laminated document",
      trackingLabel: "Laminated Doc Check (Floating)",
    };
  }

  if (path.includes("pricing") || path.includes("cost-calculator")) {
    return {
      label: "Get Exact Fee Split",
      message:
        "Hello Fatima Global Attestation, I would like an itemized fee breakdown (official govt fee + service fee + insured courier) for my document.",
      ariaLabel: "Chat on WhatsApp for an itemized attestation fee breakdown",
      trackingLabel: "Exact Fee Split (Floating)",
    };
  }

  if (
    path.includes("track-document") ||
    path.includes("track-and-verify") ||
    path.includes("track-verify") ||
    path.includes("mofa-verification") ||
    path.includes("verify/apostille")
  ) {
    return {
      label: "Track / Verify Help",
      message:
        "Hello Fatima Global Attestation, I need help tracking my order or verifying an MEA Apostille QR / MOFA attestation.",
      ariaLabel: "Chat on WhatsApp for order tracking or MEA QR verification help",
      trackingLabel: "Track / Verify Help (Floating)",
    };
  }

  if (path === "/document-route-finder" || path === "/route-finder") {
    return {
      label: "Check My Route",
      message:
        "Hello Fatima Global Attestation, I want to confirm the exact HRD / SDM / MEA Apostille or Embassy Legalization route for my document.",
      ariaLabel: "Chat on WhatsApp to confirm your exact document attestation route",
      trackingLabel: "Document Route Check (Floating)",
    };
  }

  // Dedicated Country × Visa Checklist routes (e.g., /visa-checklist/germany-student-visa, /visa-checklist/uae-work-visa)
  const visaSlugMatch = path.match(/^\/visa-checklist\/([a-z0-9-]+)-(student|work)-visa$/);
  if (visaSlugMatch?.[1] && visaSlugMatch?.[2]) {
    const visaCountry = humanizeSlug(visaSlugMatch[1]);
    const visaKind = visaSlugMatch[2] === "work" ? "Work Visa" : "Student Visa";
    return {
      label: `${visaCountry} ${visaKind}`,
      message: `Hello Fatima Global Attestation, I am preparing documents for a ${visaCountry} ${visaKind} and want to send scans for a pre-submission checklist check.`,
      ariaLabel: `Chat on WhatsApp for ${visaCountry} ${visaKind} document checklist check`,
      trackingLabel: `${visaCountry} ${visaKind} (Floating)`,
    };
  }

  if (path === "/visa-checklist" || path === "/visa-checklists") {
    return {
      label: "Visa Checklist Check",
      message:
        "Hello Fatima Global Attestation, I want to check the exact pre-visa attestation, apostille, and translation checklist for my destination country.",
      ariaLabel: "Chat on WhatsApp to verify your country visa document checklist",
      trackingLabel: "Visa Checklist Hub (Floating)",
    };
  }

  // Country-specific routes (e.g., /countries/uae-mofa-attestation, /italy-apostille-india, /saudi-arabia-attestation)
  const countryMatch = path.match(/^\/countries\/([a-z0-9-]+)/);
  if (countryMatch?.[1]) {
    const cleanCountry = humanizeSlug(
      countryMatch[1]
        .replace(/-(mofa|embassy|hague|apostille|attestation|legalization|services|india)+/g, "")
    );
    if (cleanCountry) {
      return {
        label: `${cleanCountry} Route Check`,
        message: `Hello Fatima Global Attestation, I want to send a document scan to confirm the right attestation / apostille route and timeline for ${cleanCountry}.`,
        ariaLabel: `Chat on WhatsApp to check the document route for ${cleanCountry}`,
        trackingLabel: `${cleanCountry} Route Check (Floating)`,
      };
    }
  }

  // Individual Language Translation pages (e.g., /translation/greek-translation, /translation/hindi-to-english-translation)
  const translationSlugMatch = path.match(/^\/translation\/([a-z0-9-]+?)-translation$/);
  if (translationSlugMatch?.[1]) {
    const langLabel = humanizeSlug(translationSlugMatch[1]);
    return {
      label: `${langLabel} Translation`,
      message: `Hello Fatima Global Attestation, I want to share a scan of my document for certified ${langLabel} translation (plus MEA Apostille / Embassy attestation order check if needed).`,
      ariaLabel: `Chat on WhatsApp for certified ${langLabel} document translation quote`,
      trackingLabel: `${langLabel} Translation (Floating)`,
    };
  }

  if (path.includes("document-translation") || path.includes("translation")) {
    return {
      label: "Translation Quote",
      message:
        "Hello Fatima Global Attestation, I want to share a scan of my document for a certified embassy-accepted translation quote.",
      ariaLabel: "Chat on WhatsApp for certified document translation quote",
      trackingLabel: "Translation Quote (Floating)",
    };
  }

  return {
    label: "Send Scan for Pre-Check",
    message:
      "Hello Fatima Global Attestation, I would like to send a scan of my document for a pre-submission audit.",
    ariaLabel:
      "Chat with us on WhatsApp to send a document scan for a pre-submission audit",
    trackingLabel: "Send Scan for Pre-Check (Floating)",
  };
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  currentPath = "/",
  onNavigate,
}) => {
  const [hasScrolledForArrow, setHasScrolledForArrow] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const { allowClick } = useClickThrottle(2000);

  const lastScrollYRef = useRef(0);
  const directionDeltaRef = useRef(0);
  const idleTimerRef = useRef<number | null>(null);
  const isPointerOverRef = useRef(false);

  const isHomePage = currentPath === "/";

  useEffect(() => {
    if (typeof window === "undefined") return;

    const clearIdleTimer = () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    };

    // Reset cleanly on page navigation so every new page starts fresh at top
    const initialY =
      window.scrollY ||
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      0;
    lastScrollYRef.current = initialY;
    directionDeltaRef.current = 0;
    clearIdleTimer();

    setHasScrolledForArrow(initialY > ARROW_MIN_SCROLL_PX);
    setIsCompact(initialY > TOP_HERO_ZONE_PX);
    setIsPopupOpen(isAnyImagePopupOpen());

    let rafId: number | null = null;

    const scheduleIdleCompact = () => {
      clearIdleTimer();
      idleTimerRef.current = window.setTimeout(() => {
        idleTimerRef.current = null;
        if (isPointerOverRef.current || isBodyScrollLocked()) return;
        const currentY =
          window.scrollY ||
          window.pageYOffset ||
          document.documentElement.scrollTop ||
          0;
        if (currentY > TOP_HERO_ZONE_PX) {
          setIsCompact(true);
        }
      }, IDLE_COMPACT_DELAY_MS);
    };

    const evaluateScroll = () => {
      setIsPopupOpen(isAnyImagePopupOpen());

      if (isBodyScrollLocked()) return;

      const scrollY = Math.max(
        0,
        window.scrollY ||
          window.pageYOffset ||
          document.documentElement.scrollTop ||
          0
      );
      const delta = scrollY - lastScrollYRef.current;
      lastScrollYRef.current = scrollY;

      setHasScrolledForArrow(scrollY > ARROW_MIN_SCROLL_PX);

      // 1. Top hero zone: full bright green WhatsApp & full-size Spy helper on homepage
      if (scrollY <= TOP_HERO_ZONE_PX) {
        clearIdleTimer();
        directionDeltaRef.current = 0;
        setIsCompact(false);
        return;
      }

      if (delta === 0) return;

      // Accumulate deliberate travel in one direction; reset accumulator on reversal
      if (
        (delta > 0 && directionDeltaRef.current < 0) ||
        (delta < 0 && directionDeltaRef.current > 0)
      ) {
        directionDeltaRef.current = delta;
      } else {
        directionDeltaRef.current += delta;
      }

      // 2. Finger pushes page UP (reading further down the page, scrollY increasing):
      //    Smoothly shrink BOTH WhatsApp & top action button together in lockstep
      if (directionDeltaRef.current >= DOWN_SWIPE_HYSTERESIS_PX) {
        clearIdleTimer();
        setIsCompact(true);
        return;
      }

      // 3. Finger pulls page DOWN (scrolling back up toward top, scrollY decreasing):
      //    Smoothly expand BOTH top action button & WhatsApp back to full size
      if (directionDeltaRef.current <= -UP_PULL_HYSTERESIS_PX) {
        setIsCompact(false);
        scheduleIdleCompact();
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        evaluateScroll();
      });
    };

    const handleModalChange = () => {
      setIsPopupOpen(isAnyImagePopupOpen());
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    window.addEventListener("fga-modal-change", handleModalChange);

    return () => {
      clearIdleTimer();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("fga-modal-change", handleModalChange);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [currentPath]);

  if (isPopupOpen) return null;

  const handleOpenAvoidFakeAgents = () => {
    if (onNavigate) {
      onNavigate(AVOID_FAKE_AGENTS_PATH);
    } else if (typeof window !== "undefined") {
      window.location.href = AVOID_FAKE_AGENTS_PATH;
    }
  };

  // Zero-gap seamless handoff on homepage: Spy icon stays right until Arrow replaces it (and vice versa)
  const showSpyHelper = isHomePage && !hasScrolledForArrow;
  const contextualWa = getContextualWhatsAppConfig(currentPath);

  return (
    <div
      onMouseEnter={() => {
        isPointerOverRef.current = true;
      }}
      onMouseLeave={() => {
        isPointerOverRef.current = false;
      }}
      className="print:hidden fixed bottom-4 right-1.5 sm:bottom-6 sm:right-4 z-40 flex flex-col items-center sm:items-end gap-2 pointer-events-none"
    >
      {/* Shared Top Action Wrapper: moves & scales in 100% lockstep with WhatsApp so Spy ↔ Arrow morph happens in the exact same spot with zero gap */}
      <div
        className={`relative w-9 h-9 origin-center sm:origin-right will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isCompact
            ? "translate-x-1.5 translate-y-2.5 scale-[0.88]"
            : "translate-x-0 translate-y-0 scale-100"
        }`}
      >
        {/* Back-to-Top Arrow — seamlessly crossfades in right where Spy icon exits on homepage, or glides up on inner pages */}
        <button
          type="button"
          onClick={() => scrollToPageTop("smooth")}
          aria-label="Scroll back to top"
          aria-hidden={!hasScrolledForArrow}
          tabIndex={hasScrolledForArrow ? 0 : -1}
          title="Back to top"
          className={`absolute inset-0 flex items-center justify-center w-9 h-9 bg-[#0A192F]/95 hover:bg-[#0A192F] active:scale-95 text-white rounded-full shadow-md hover:shadow-lg border border-white/20 cursor-pointer will-change-transform transition-[transform,translate,scale,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 ${
            hasScrolledForArrow
              ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
              : isHomePage
              ? "opacity-0 translate-y-0 scale-90 pointer-events-none"
              : "opacity-0 translate-y-3 scale-75 pointer-events-none"
          }`}
        >
          <ArrowUp
            aria-hidden="true"
            className="w-4 h-4 text-teal-300"
          />
        </button>

        {/* Homepage Spy Helper ("Avoid Fake Agents") — stays seamlessly until Arrow takes over, and returns the exact moment Arrow leaves */}
        {isHomePage && (
          <button
            type="button"
            onClick={handleOpenAvoidFakeAgents}
            aria-label="How to Avoid Fake Agents and Verify Genuine Attestation"
            aria-hidden={!showSpyHelper}
            tabIndex={showSpyHelper ? 0 : -1}
            title="Avoid Fake Agents & Verify Genuine Attestation"
            className={`group absolute inset-0 flex items-center justify-center w-9 h-9 bg-[#0A192F]/95 hover:bg-[#0F2A4D] active:scale-95 text-white rounded-full shadow-md hover:shadow-lg border border-[#F3C969]/55 cursor-pointer will-change-transform transition-[transform,translate,scale,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 ${
              showSpyHelper
                ? "opacity-100 scale-100 pointer-events-auto"
                : "opacity-0 scale-90 pointer-events-none"
            }`}
          >
            <FloatingSpyIcon className="w-4.5 h-4.5 transition-transform duration-200 group-hover:scale-105" />
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 translate-x-1 group-hover:translate-x-0 group-focus-visible:translate-x-0 transition-all duration-150 absolute right-full mr-2.5 px-3 py-1.5 rounded-lg bg-[#0A192F] text-white text-xs font-semibold whitespace-nowrap shadow-lg border border-white/15"
            >
              Avoid Fake Agents &amp; Verify
            </span>
          </button>
        )}
      </div>

      {/* Floating WhatsApp CTA — route-aware label & pre-filled intent message */}
      <div
        className={`pointer-events-auto origin-center sm:origin-right will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isCompact
            ? "translate-x-1.5 translate-y-2 scale-[0.82]"
            : "translate-x-0 translate-y-0 scale-100"
        }`}
      >
        <a
          href={getWhatsAppUrl(contextualWa.message)}
          onClick={(e) => {
            if (!allowClick(e)) return;
            trackWhatsAppClick(currentPath, contextualWa.trackingLabel);
          }}
          target="_blank"
          rel="noopener noreferrer"
          className={`fga-whatsapp-float group relative flex items-center justify-center min-w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#20bd5a] active:scale-95 text-white border-2 border-white/80 transition-[padding,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
            isCompact
              ? "px-0 sm:px-0 shadow-md"
              : "px-0 sm:px-3.5 shadow-lg hover:shadow-xl"
          }`}
          aria-label={contextualWa.ariaLabel}
          title={contextualWa.label}
        >
          <WhatsAppIcon
            aria-hidden="true"
            className="w-5 h-5 text-white shrink-0"
          />
          <span
            className={`hidden sm:inline-block overflow-hidden text-xs font-bold tracking-wide whitespace-nowrap transition-[max-width,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isCompact
                ? "sm:max-w-0 sm:opacity-0 sm:ml-0"
                : "sm:max-w-[220px] sm:opacity-100 sm:ml-2"
            }`}
          >
            {contextualWa.label}
          </span>
        </a>
      </div>
    </div>
  );
};
