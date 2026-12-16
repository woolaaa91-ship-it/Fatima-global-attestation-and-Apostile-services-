import React, { useState, useEffect } from "react";
import { getWhatsAppUrl } from "../config/business";
import { isAnyImagePopupOpen } from "../utils/modalHistory";
import { isBodyScrollLocked } from "../utils/bodyScrollLock";
import { trackWhatsAppClick } from "../utils/analytics";
import { useClickThrottle } from "../utils/botProtection";

interface QuickEnquiryTabProps {
  currentPath?: string;
}

const SCROLL_REVEAL_THRESHOLD_PX = 300;
const TAB_HALF_HEIGHT_WITH_BUFFER_PX = 66;

const SUPPRESSED_SECTION_SELECTOR = [
  '[data-fga-hide-quick-enquiry="true"]',
  '[id*="route-finder"]',
  '[id*="route-preview"]',
  '[id*="specimen"]',
  '[id*="proof-gallery"]',
  '[id*="quote"]',
  '[id*="enquiry"]',
  '[id*="whatsapp-cta"]',
  '[id*="whatsapp-enquiry"]',
  '[id*="lamination"]',
  "footer",
].join(", ");

function isTabOverlappingSuppressedSection(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  const viewportH = window.innerHeight || 720;
  const tabCenterY = viewportH * 0.52;
  const tabTopY = tabCenterY - TAB_HALF_HEIGHT_WITH_BUFFER_PX;
  const tabBottomY = tabCenterY + TAB_HALF_HEIGHT_WITH_BUFFER_PX;

  // Hide permanently from Popular Visa Checklists downward through the end of the page
  const bottomCutoffSections = document.querySelectorAll<HTMLElement>(
    '[data-fga-hide-quick-enquiry-below="true"]'
  );
  for (let i = 0; i < bottomCutoffSections.length; i += 1) {
    const rect = bottomCutoffSections[i].getBoundingClientRect();
    if (rect.height > 0 && rect.top < tabBottomY) {
      return true;
    }
  }

  const suppressedSections = document.querySelectorAll<HTMLElement>(
    SUPPRESSED_SECTION_SELECTOR
  );
  if (suppressedSections.length === 0) return false;

  for (let i = 0; i < suppressedSections.length; i += 1) {
    const rect = suppressedSections[i].getBoundingClientRect();
    if (rect.height <= 0 || rect.width <= 0) continue;
    if (rect.top < tabBottomY && rect.bottom > tabTopY) {
      return true;
    }
  }
  return false;
}

export const QuickEnquiryTab: React.FC<QuickEnquiryTabProps> = ({
  currentPath = "/",
}) => {
  const [isScrolledEnough, setIsScrolledEnough] = useState(false);
  const [isOverSuppressedSection, setIsOverSuppressedSection] = useState(false);
  const [isOtherPopupOpen, setIsOtherPopupOpen] = useState(false);
  const { allowClick } = useClickThrottle(1500);

  // Show Quick Enquiry strictly on the Homepage only
  const cleanPath =
    currentPath === "/" ? "/" : currentPath.replace(/\/+$/, "") || "/";
  const isHomePage = cleanPath === "/";

  useEffect(() => {
    if (!isHomePage || typeof window === "undefined") {
      setIsScrolledEnough(false);
      setIsOverSuppressedSection(false);
      return;
    }

    let rafId: number | null = null;

    const evaluateState = () => {
      setIsOtherPopupOpen(isAnyImagePopupOpen());

      if (isBodyScrollLocked()) return;

      const scrollY =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        0;
      const scrolledEnough = scrollY > SCROLL_REVEAL_THRESHOLD_PX;
      setIsScrolledEnough(scrolledEnough);
      setIsOverSuppressedSection(
        scrolledEnough ? isTabOverlappingSuppressedSection() : false
      );
    };

    const scheduleEvaluate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        evaluateState();
      });
    };

    evaluateState();
    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    window.addEventListener("resize", scheduleEvaluate, { passive: true });
    window.addEventListener("fga-modal-change", evaluateState);

    let observer: MutationObserver | null = null;
    if (typeof MutationObserver !== "undefined" && document.body) {
      observer = new MutationObserver(scheduleEvaluate);
      observer.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      window.removeEventListener("scroll", scheduleEvaluate);
      window.removeEventListener("resize", scheduleEvaluate);
      window.removeEventListener("fga-modal-change", evaluateState);
      observer?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isHomePage]);

  if (!isHomePage) return null;

  const isVisible =
    isScrolledEnough && !isOverSuppressedSection && !isOtherPopupOpen;

  const whatsappUrl = getWhatsAppUrl(
    "Hello Fatima Global Attestation, I have a quick enquiry regarding document attestation / apostille services. Please guide me on the process, timeline, and fees."
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        if (!allowClick(e)) return;
        trackWhatsAppClick(undefined, "Quick Enquiry Side Tab");
      }}
      aria-label="Quick Enquiry on WhatsApp"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      title="Quick Enquiry on WhatsApp"
      className={`print:hidden fixed right-0 top-[52%] sm:top-1/2 -translate-y-1/2 z-40 flex items-center justify-center w-[22px] sm:w-[25px] px-0 py-2.5 sm:py-3 rounded-l-xl border border-r-0 border-white/80 bg-gradient-to-b from-white/58 via-sky-50/28 to-white/46 hover:from-white/68 hover:via-sky-50/38 hover:to-white/56 backdrop-blur-2xl backdrop-saturate-[200%] shadow-[inset_1px_1px_1.5px_rgba(255,255,255,0.92),inset_-1px_-1px_2.5px_rgba(14,116,144,0.16),0_8px_22px_-4px_rgba(8,43,92,0.20),0_2px_6px_rgba(8,43,92,0.10)] text-[#DC2626] will-change-transform transition-[transform,translate,opacity,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.96] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] before:content-[''] before:absolute before:-inset-y-2 before:-left-2.5 before:right-0 ${
        isVisible
          ? "translate-x-0 opacity-100 pointer-events-auto"
          : "translate-x-full opacity-0 pointer-events-none"
      }`}
    >
      {/* Clipped liquid-glass water-meniscus highlights */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-l-xl overflow-hidden"
      >
        <span className="absolute inset-y-1.5 left-[1.5px] w-[2px] rounded-full bg-gradient-to-b from-white/95 via-white/45 to-white/80 blur-[0.3px]" />
        <span className="absolute inset-x-0.5 top-0.5 h-4 rounded-t-lg bg-gradient-to-b from-white/70 to-transparent" />
      </span>
      <span className="relative z-10 [writing-mode:vertical-rl] rotate-180 text-[9.5px] sm:text-[10.5px] font-bold tracking-[0.04em] leading-none whitespace-nowrap select-none text-[#DC2626] [text-shadow:0_1px_1.5px_rgba(255,255,255,0.92)]">
        Quick Enquiry
      </span>
    </a>
  );
};
