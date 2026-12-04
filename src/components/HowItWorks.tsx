import React, { useEffect, useRef, useState } from "react";
import {
  FileCheck2,
  Building2,
  Award,
  Globe2,
  ArrowRight,
} from "lucide-react";

interface HowItWorksProps {
  onRequestQuote: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onRequestQuote }) => {
  const listRef = useRef<HTMLOListElement | null>(null);
  // Default true on SSR/crawlers so content is always indexable & visible;
  // on client mount, arm staggered entrance only if cards sit below the initial viewport.
  const [stageState, setStageState] = useState<"visible" | "pending">("visible");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setStageState("visible");
      return;
    }
    const el = listRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setStageState("visible");
      return;
    }

    const rect = el.getBoundingClientRect();
    // Already visible or passed — keep immediately visible without flashing
    if (rect.top < window.innerHeight * 0.92) {
      setStageState("visible");
      return;
    }

    setStageState("pending");

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStageState("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      step: 1,
      title: "1. Primary Registrar / Notary Check",
      description:
        "Verification of the issuing university registrar, birth/marriage municipal authority, or Chamber of Commerce (for commercial exports).",
      icon: <FileCheck2 className="w-5 h-5 text-teal-700" />,
      detail:
        "Ensures signatures, seals, and name spellings match your passport before government submission.",
    },
    {
      step: 2,
      title: "2. State HRD, Home Dept or Delhi SDM",
      description:
        "Authentication by the State Education Department (HRD), State Home Department / GAD, or Sub-Divisional Magistrate (SDM) in New Delhi.",
      icon: <Building2 className="w-5 h-5 text-teal-700" />,
      detail:
        "Mandatory pre-authentication required before the Ministry of External Affairs (MEA) accepts any document.",
    },
    {
      step: 3,
      title: "3. Ministry of External Affairs (MEA)",
      description:
        "The MEA in New Delhi affixes the computer-generated QR Hague Apostille sticker (for 120+ Hague nations) or Normal Attestation stamp.",
      icon: <Award className="w-5 h-5 text-teal-700" />,
      detail:
        "Final step for Hague Convention countries (USA, UK, Italy, France, Netherlands, Austria, Australia, Oman).",
    },
    {
      step: 4,
      title: "4. Foreign Embassy Consular Stamp",
      description:
        "For Non-Hague & Embassy-Required countries (UAE, Saudi Arabia, Qatar, Kuwait, Mainland China, Egypt, Taiwan), the document is legalized by the respective Embassy in New Delhi.",
      icon: <Globe2 className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700" />,
      detail:
        "Completes the New Delhi legalization chain prior to destination MOFA stamping (note: Germany follows APS / bilateral rules).",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-6 sm:py-12 bg-white border-b border-slate-200 overflow-x-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-1.5 mb-4 sm:mb-8">
          <div className="text-[11px] font-bold tracking-wider text-[#008DA8] uppercase">
            Official Government Chain of Authentication
          </div>
          <h2 className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-[#0B2545] font-display tracking-tight">
            The 4 Official Stages of Document Legalization
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-snug sm:leading-relaxed">
            How your certificate moves through Indian state departments, the
            Ministry of External Affairs (MEA), and foreign diplomatic missions
            in New Delhi.
          </p>
        </div>

        {/* 4 Stages Grid: Compact 2x2 on mobile, 4 across on desktop */}
        <ol
          ref={listRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 list-none m-0 p-0"
        >
          {steps.map((item, idx) => (
            <li
              key={item.step}
              style={
                {
                  "--stage-delay": `${idx * 80}ms`,
                } as React.CSSProperties
              }
              className={`fga-stage-card ${
                stageState === "pending"
                  ? "fga-stage-card-pending"
                  : "fga-stage-card-visible"
              } relative bg-slate-50 rounded-xl border border-slate-200 hover:border-teal-300/80 hover:shadow-xs p-3 sm:p-5 flex flex-col justify-between min-w-0`}
            >
              <div className="space-y-2 sm:space-y-3 min-w-0">
                <div className="flex items-center justify-between gap-1.5">
                  <div
                    aria-hidden="true"
                    className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-2xs shrink-0"
                  >
                    {item.icon}
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-100 shrink-0">
                    Stage {item.step}
                  </span>
                </div>

                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-[#0B2545] font-display leading-snug break-words">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-600 mt-1 leading-snug sm:leading-relaxed break-words">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="hidden sm:block mt-3.5 pt-2.5 border-t border-slate-200/80 text-[11px] text-slate-500 leading-normal">
                {item.detail}
              </div>
            </li>
          ))}
        </ol>

        {/* Call to action */}
        <div className="mt-5 sm:mt-7 text-center">
          <button
            type="button"
            onClick={onRequestQuote}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white bg-[#0B2545] hover:bg-slate-900 rounded-xl shadow-2xs transition-colors cursor-pointer select-none"
          >
            <span>Request Transparent Quote</span>
            <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 text-teal-400 shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
};
