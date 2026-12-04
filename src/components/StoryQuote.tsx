import React from "react";
import { Quote, ShieldCheck } from "lucide-react";

interface StoryQuoteProps {
  quote: string;
  contextLabel?: string;
  authorNote?: string;
  className?: string;
}

/**
 * Editorial, human-touching quote box ("The Journey of Your Document")
 * Styled with Navy/Teal editorial framing and serif typography.
 */
export const StoryQuote: React.FC<StoryQuoteProps> = ({
  quote,
  contextLabel = "The Journey of Your Document",
  authorNote = "Fatima Global Attestation • New Delhi Documentation Desk",
  className = "",
}) => {
  return (
    <figure
      className={`relative rounded-2xl bg-[#FFFDF9] border border-slate-200/90 border-l-4 border-l-[#0F766E] px-5 py-5 sm:px-7 sm:py-6 shadow-2xs ${className}`}
    >
      <div className="flex items-start gap-3.5">
        <div className="w-9 h-9 rounded-full bg-[#0A192F] text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
          <Quote className="w-4 h-4" />
        </div>
        <div className="space-y-2 min-w-0 flex-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
            {contextLabel}
          </span>
          <blockquote className="text-sm sm:text-base lg:text-[17px] text-[#0A192F] font-serif italic leading-relaxed">
            &ldquo;{quote}&rdquo;
          </blockquote>
          <figcaption className="text-[11.5px] font-semibold text-slate-500 pt-0.5">
            — {authorNote}
          </figcaption>
        </div>
      </div>
    </figure>
  );
};

interface PeaceOfMindPromiseProps {
  dark?: boolean;
  className?: string;
}

/**
 * Psychological "Peace of Mind" Promise rendered directly above WhatsApp CTAs
 * on country and service pages.
 */
export const PeaceOfMindPromise: React.FC<PeaceOfMindPromiseProps> = ({
  dark = false,
  className = "",
}) => {
  return (
    <div
      className={`flex items-center justify-center gap-2 text-center rounded-xl px-3.5 py-2.5 border ${
        dark
          ? "bg-white/5 border-teal-400/25 text-teal-100"
          : "bg-teal-50/70 border-teal-200/80 text-[#0A192F]"
      } ${className}`}
    >
      <ShieldCheck
        className={`w-4 h-4 shrink-0 ${dark ? "text-teal-300" : "text-[#0F766E]"}`}
      />
      <p className="text-xs sm:text-[13px] font-serif italic font-medium leading-snug">
        Your original documents are your life&apos;s hard work. We treat them like our own.{" "}
        <strong className={`not-italic font-sans font-bold ${dark ? "text-white" : "text-[#0F766E]"}`}>
          100% Secure. 100% Tracked.
        </strong>
      </p>
    </div>
  );
};
