import React, { useState, useEffect } from "react";
import { getWhatsAppUrl } from "../config/business";
import { isAnyImagePopupOpen, scrollToPageTop } from "../utils/modalHistory";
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
  "/guides/documentation-problems-solutions#avoid-fake-agents";

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  currentPath = "/",
  onNavigate,
}) => {
  const [showFloating, setShowFloating] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const { allowClick } = useClickThrottle(2000);

  const isHomePage = currentPath === "/";

  useEffect(() => {
    const handleScrollAndState = () => {
      if (typeof window !== "undefined") {
        const scrollY =
          window.scrollY ||
          window.pageYOffset ||
          document.documentElement.scrollTop ||
          0;
        setShowFloating(true);
        setShowBackToTop(scrollY > 300);
        setIsPopupOpen(isAnyImagePopupOpen());
      }
    };

    handleScrollAndState();
    window.addEventListener("scroll", handleScrollAndState, { passive: true });
    window.addEventListener("resize", handleScrollAndState);
    window.addEventListener("fga-modal-change", handleScrollAndState);
    return () => {
      window.removeEventListener("scroll", handleScrollAndState);
      window.removeEventListener("resize", handleScrollAndState);
      window.removeEventListener("fga-modal-change", handleScrollAndState);
    };
  }, []);

  if (isPopupOpen || (!showFloating && !showBackToTop)) return null;

  const handleOpenAvoidFakeAgents = () => {
    if (onNavigate) {
      onNavigate(AVOID_FAKE_AGENTS_PATH);
    } else if (typeof window !== "undefined") {
      window.location.href = AVOID_FAKE_AGENTS_PATH;
    }
  };

  return (
    <div className="print:hidden fixed bottom-4 right-3.5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-center sm:items-end gap-2.5">
      {showBackToTop ? (
        <button
          key="fga-back-to-top-btn"
          type="button"
          onClick={() => scrollToPageTop("smooth")}
          className="fga-float-btn-enter flex items-center justify-center w-10 h-10 bg-[#0A192F]/95 hover:bg-[#0A192F] active:scale-95 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 border border-white/20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2"
          aria-label="Scroll back to top"
          title="Back to top"
        >
          <ArrowUp
            aria-hidden="true"
            className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-teal-300"
          />
        </button>
      ) : (
        isHomePage && (
          <button
            key="fga-spy-helper-btn"
            type="button"
            onClick={handleOpenAvoidFakeAgents}
            className="fga-float-btn-enter group relative flex items-center justify-center w-10 h-10 bg-[#0A192F]/95 hover:bg-[#0F2A4D] active:scale-95 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 border border-[#F3C969]/55 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2"
            aria-label="How to Avoid Fake Agents and Verify Genuine Attestation"
            title="Avoid Fake Agents & Verify Genuine Attestation"
          >
            <FloatingSpyIcon className="w-5 h-5 transition-transform duration-200 group-hover:scale-105" />
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 translate-x-1 group-hover:translate-x-0 group-focus-visible:translate-x-0 transition-all duration-150 absolute right-full mr-2.5 px-3 py-1.5 rounded-lg bg-[#0A192F] text-white text-xs font-semibold whitespace-nowrap shadow-lg border border-white/15"
            >
              Avoid Fake Agents &amp; Verify
            </span>
          </button>
        )
      )}

      {showFloating && (
        <a
          href={getWhatsAppUrl(
            "Hello Fatima Global Attestation, I would like to send a scan of my document for a pre-submission audit."
          )}
          onClick={(e) => {
            if (!allowClick(e)) return;
            trackWhatsAppClick(undefined, "Send Scan for Pre-Check (Floating)");
          }}
          target="_blank"
          rel="noopener noreferrer"
          className="fga-whatsapp-float flex items-center justify-center w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 bg-[#25D366] hover:bg-[#20bd5a] active:scale-95 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 group border-2 border-white/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
          aria-label="Chat with us on WhatsApp to send a document scan for a pre-submission audit"
          title="Send Scan for Pre-Check"
        >
          <WhatsAppIcon
            aria-hidden="true"
            className="w-6 h-6 sm:w-5 sm:h-5 text-white"
          />
          <span className="hidden sm:inline ml-2 text-xs font-bold tracking-wide whitespace-nowrap">
            Send Scan for Pre-Check
          </span>
        </a>
      )}
    </div>
  );
};


