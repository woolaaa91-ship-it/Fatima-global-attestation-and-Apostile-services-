import React, { useEffect, useRef, useState } from "react";
import {
  Search,
  X,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  MessageSquareHeart,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Compass,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { sendGAEvent } from "../utils/analytics";
import { validateCustomTextInput } from "../utils/routeInputValidation";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
} from "../utils/countryRestrictions";

const ANIMATED_NEED_EXAMPLES = [
  "Degree apostille for Italy...",
  "Marriage certificate attestation for UAE...",
  "State HRD vs Delhi SDM for my degree...",
  "e-Sanad verification stuck pending...",
  "Birth certificate name mismatch fix...",
  "Urgent Saudi embassy attestation...",
];

interface TellUsYourNeedAndFeedbackProps {
  onNavigate?: (path: string) => void;
}

export const TellUsYourNeedAndFeedback: React.FC<TellUsYourNeedAndFeedbackProps> =
  React.memo(() => {
    const [needQuery, setNeedQuery] = useState("");
    const [needError, setNeedError] = useState("");
    const [isNeedFocused, setIsNeedFocused] = useState(false);
    const [exampleIdx, setExampleIdx] = useState(0);
    const [typedChars, setTypedChars] = useState(0);
    const [isErasing, setIsErasing] = useState(false);
    const needInputRef = useRef<HTMLTextAreaElement | null>(null);
    const feedbackInputRef = useRef<HTMLTextAreaElement | null>(null);
    const [feedbackMode, setFeedbackMode] = useState<"idle" | "desk">("idle");
    const [feedbackOrderId, setFeedbackOrderId] = useState("");
    const [feedbackMessage, setFeedbackMessage] = useState("");
    const [feedbackError, setFeedbackError] = useState("");

    useEffect(() => {
      const el = feedbackInputRef.current;
      if (!el) return;
      el.style.height = "auto";
      el.style.height = `${Math.max(el.scrollHeight, 60)}px`;
    }, [feedbackMessage, feedbackMode]);

    useEffect(() => {
      const el = needInputRef.current;
      if (!el) return;
      el.style.height = "auto";
      if (!needQuery) {
        el.style.height = "";
        return;
      }
      el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
    }, [needQuery]);

    // Continuous smooth typewriter example loop when search bar is empty & unfocused
    useEffect(() => {
      if (needQuery || isNeedFocused) return;
      if (
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      ) {
        setTypedChars(ANIMATED_NEED_EXAMPLES[0].length);
        return;
      }

      const currentFull = ANIMATED_NEED_EXAMPLES[exampleIdx];
      let delay = isErasing ? 24 : 52;

      if (!isErasing && typedChars >= currentFull.length) {
        delay = 1900;
      } else if (isErasing && typedChars <= 0) {
        delay = 280;
      }

      const timer = window.setTimeout(() => {
        if (!isErasing) {
          if (typedChars < currentFull.length) {
            setTypedChars((c) => c + 1);
          } else {
            setIsErasing(true);
          }
        } else {
          if (typedChars > 0) {
            setTypedChars((c) => c - 1);
          } else {
            setIsErasing(false);
            setExampleIdx((i) => (i + 1) % ANIMATED_NEED_EXAMPLES.length);
          }
        }
      }, delay);

      return () => window.clearTimeout(timer);
    }, [needQuery, isNeedFocused, exampleIdx, typedChars, isErasing]);

    const animatedPromptText = ANIMATED_NEED_EXAMPLES[exampleIdx].slice(
      0,
      typedChars
    );

    const handleAskNowSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = needQuery.trim();
      if (!trimmed) {
        setNeedError(
          "Please write your document, country, or question first (for example: Degree attestation for UAE)."
        );
        return;
      }

      if (isBlockedDestinationQuery(trimmed)) {
        setNeedError(BLOCKED_DESTINATION_MESSAGE);
        return;
      }

      const validation = validateCustomTextInput(trimmed, "details");
      if (validation.status === "invalid") {
        setNeedError(
          validation.errorMessage ||
            "Please describe your document requirement clearly so our desk can guide you accurately."
        );
        return;
      }

      setNeedError("");
      sendGAEvent("tell_us_your_need_ask", {
        page: "/",
        query_length: trimmed.length,
      });

      const whatsappMessage = `Hello ${BUSINESS_CONFIG.shortName}, I need guidance regarding my requirement:\n\n"${trimmed}"\n\nPlease advise the exact attestation / apostille / translation route and steps before I send my document.`;
      const href = getWhatsAppUrl(whatsappMessage);

      // Open cleanly via anchor click (safe inside iframes and respects popup policies)
      const anchor = document.createElement("a");
      anchor.href = href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    };

    const handleSeniorDeskFeedbackSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = feedbackMessage.trim();
      if (trimmed.length < 6) {
        setFeedbackError(
          "Please share a short note about your experience or concern so our senior desk can assist."
        );
        return;
      }
      setFeedbackError("");
      sendGAEvent("client_feedback_action", {
        page: "/",
        action: "senior_desk_feedback",
      });

      const refLine = feedbackOrderId.trim()
        ? `Order / FGA Reference: ${feedbackOrderId.trim()}\n`
        : "";
      const msg = `Hello ${BUSINESS_CONFIG.founderName} (${BUSINESS_CONFIG.shortName} Senior Desk),\n\nI would like to share direct feedback / request senior review:\n${refLine}Feedback: "${trimmed}"`;
      const href = getWhatsAppUrl(msg);

      const anchor = document.createElement("a");
      anchor.href = href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    };

    return (
      <section
        id="tell-us-your-need"
        aria-labelledby="tell-us-need-heading"
        className="py-8 sm:py-12 bg-[#F8FAFC] border-b border-slate-200 overflow-x-clip scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          {/* 1. TELL US ABOUT YOUR NEED — Clean, Spacious Search Box + Direct Ask Now */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0A192F] via-[#0B2545] to-[#0D3B4C] text-white border border-teal-500/30 shadow-md p-5 sm:p-8 space-y-5">
            <div className="max-w-2xl mx-auto text-center space-y-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-teal-300">
                <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Direct New Delhi Desk Assistance</span>
              </span>
              <h2
                id="tell-us-need-heading"
                className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white leading-tight"
              >
                Tell Us About Your Need
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Not sure whether you need MEA Apostille, State HRD, Delhi SDM, Embassy Attestation, or Sworn Translation? Write your document &amp; country in plain English or Hinglish — our Mayur Vihar Phase 1 desk replies with the exact lawful route.
              </p>
            </div>

            <form
              onSubmit={handleAskNowSubmit}
              className="max-w-2xl mx-auto space-y-3.5"
              noValidate
            >
              {/* Continuously Animated Search Box — Luminous Border + Looping Typewriter Prompt (Zero Scroll) */}
              <div className="fga-need-search-shell relative rounded-[14px] p-[2px]">
                <div className="relative rounded-[12px] bg-white overflow-hidden">
                  <label htmlFor="fga-tell-us-need-input" className="sr-only">
                    Describe your document attestation, apostille, embassy, or translation requirement
                  </label>
                  <Search
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-[#0F766E] absolute left-3.5 sm:left-4 top-3.5 sm:top-4 pointer-events-none z-10 ${
                      !isNeedFocused && !needQuery ? "fga-need-search-icon-pulse" : ""
                    }`}
                    aria-hidden="true"
                  />

                  {/* Subtle continuous glass light sweep while waiting for input */}
                  {!isNeedFocused && !needQuery && (
                    <span
                      aria-hidden="true"
                      className="fga-need-search-sheen pointer-events-none absolute inset-y-0 left-0 w-[38%] bg-gradient-to-r from-transparent via-teal-100/55 to-transparent z-[1]"
                    />
                  )}

                  {/* Continuously animated typewriter example overlay (disappears cleanly on focus/input) */}
                  {!needQuery && !isNeedFocused && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 pl-10 sm:pl-12 pr-3.5 sm:pr-4 py-3 sm:py-3.5 text-sm sm:text-base font-medium leading-snug sm:leading-relaxed text-slate-400 select-none z-[2] overflow-hidden"
                    >
                      <span className="text-slate-400">e.g., </span>
                      <span className="text-slate-500">{animatedPromptText}</span>
                      <span className="fga-need-caret inline-block w-[2px] h-[1.05em] bg-[#0F766E] align-middle ml-0.5 rounded-full" />
                    </div>
                  )}

                  <textarea
                    ref={needInputRef}
                    id="fga-tell-us-need-input"
                    rows={3}
                    maxLength={320}
                    value={needQuery}
                    onFocus={() => setIsNeedFocused(true)}
                    onBlur={() => setIsNeedFocused(false)}
                    onChange={(e) => {
                      setNeedQuery(e.target.value);
                      if (needError) setNeedError("");
                    }}
                    placeholder={
                      isNeedFocused
                        ? "Write your document & destination country..."
                        : ""
                    }
                    aria-invalid={Boolean(needError)}
                    className={`relative z-[3] block w-full min-h-[92px] sm:min-h-[100px] max-h-[180px] pl-10 sm:pl-12 ${
                      needQuery ? "pr-10 sm:pr-11 overflow-y-auto" : "pr-3.5 sm:pr-4 overflow-hidden"
                    } py-3 sm:py-3.5 rounded-[12px] bg-transparent text-[#0A192F] placeholder:text-slate-400 text-sm sm:text-base font-medium leading-snug sm:leading-relaxed outline-none resize-none`}
                  />

                  {needQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setNeedQuery("");
                        setNeedError("");
                      }}
                      aria-label="Clear requirement text"
                      className="absolute right-2.5 sm:right-3 top-3 sm:top-3.5 z-10 w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {needError && (
                <p
                  role="alert"
                  className="flex items-start gap-1.5 text-xs font-semibold text-amber-200 bg-amber-950/50 border border-amber-400/40 rounded-lg px-3 py-2"
                >
                  <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{needError}</span>
                </p>
              )}

              {/* Primary "Ask Now" Button Directly Below Search Box */}
              <button
                type="submit"
                className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm sm:text-base font-extrabold shadow-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2545]"
              >
                <WhatsAppIcon className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
                <span>Ask Now</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <p className="text-[11px] text-center text-slate-300 pt-0.5 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-300 shrink-0" aria-hidden="true" />
                <span>
                  Human response from {BUSINESS_CONFIG.founderName}&apos;s Mayur Vihar Phase 1 desk · Official Desk:{" "}
                  <span className="whitespace-nowrap font-semibold text-white">{BUSINESS_CONFIG.displayPhone}</span>
                </span>
              </p>
            </form>
          </div>

          {/* 2. CLIENT FEEDBACK & GOOGLE REVIEWS (Calm, Positive Trust Framing — Zero Fake Stars, Zero Review Gating) */}
          <div
            id="client-feedback"
            className="rounded-2xl bg-white border border-slate-200 shadow-2xs p-5 sm:p-7 space-y-5"
          >
            <div className="space-y-1.5 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                <MessageSquareHeart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Verified Google Business Profile · New Delhi Desk</span>
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold font-display text-[#0A192F] leading-snug">
                Client Feedback &amp; Google Reviews
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Read independent reviews from applicants across India and abroad directly on our Google Business Profile, or message our Mayur Vihar Phase 1 desk with suggestions or order feedback.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left Card: Open Google Business Profile Reviews (Read & Write Openly) */}
              <div className="rounded-xl bg-gradient-to-br from-slate-50 to-teal-50/45 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-9 h-9 rounded-lg bg-white border border-slate-200 shadow-2xs flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" className="w-5 h-5" focusable="false">
                        <path
                          fill="#4285F4"
                          d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.28 14.29A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.38-2.29V6.61H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.39l4.01-3.1z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.61l4.01 3.1C6.23 6.87 8.88 4.76 12 4.76z"
                        />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-extrabold text-[#0A192F] leading-tight">
                        Google Business Profile
                      </p>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#0F766E] shrink-0" aria-hidden="true" />
                        <span>Mayur Vihar Phase 1, New Delhi</span>
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Every client is welcome to read public reviews or share an honest Google review of their experience with Fatima Global Attestation.
                  </p>
                </div>

                <a
                  href={BUSINESS_CONFIG.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    sendGAEvent("client_feedback_action", {
                      page: "/",
                      action: "google_review_click",
                    })
                  }
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A192F] hover:bg-[#102d54] text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Read &amp; Write Reviews on Google</span>
                  <ExternalLink className="w-3.5 h-3.5 text-teal-300 shrink-0" aria-hidden="true" />
                </a>
              </div>

              {/* Right Card: Direct New Delhi Desk Support & Order Feedback */}
              <div className="rounded-xl bg-slate-50/90 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0A192F]">
                    <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                    <span>Direct Order Feedback &amp; Suggestions</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Want to follow up on an active document file, share a suggestion, or request senior desk review? Send a direct note to {BUSINESS_CONFIG.founderName}&apos;s team in New Delhi.
                  </p>
                </div>

                {feedbackMode === "idle" ? (
                  <button
                    type="button"
                    onClick={() => setFeedbackMode("desk")}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-[#0A192F] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Message New Delhi Senior Desk</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
                  </button>
                ) : (
                  <form onSubmit={handleSeniorDeskFeedbackSubmit} className="space-y-2.5" noValidate>
                    <input
                      type="text"
                      maxLength={40}
                      value={feedbackOrderId}
                      onChange={(e) => setFeedbackOrderId(e.target.value)}
                      placeholder="Optional: FGA Tracking ID (e.g., FGA-2026-...)"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 focus:border-[#0F766E] text-xs text-[#0A192F] outline-none"
                    />
                    <textarea
                      ref={feedbackInputRef}
                      rows={2}
                      maxLength={240}
                      value={feedbackMessage}
                      onChange={(e) => {
                        setFeedbackMessage(e.target.value);
                        if (feedbackError) setFeedbackError("");
                      }}
                      placeholder="Write your feedback or order update note..."
                      className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 focus:border-[#0F766E] text-xs text-[#0A192F] outline-none resize-none overflow-hidden leading-relaxed"
                    />
                    {feedbackError && (
                      <p role="alert" className="text-[11px] font-semibold text-red-700">
                        {feedbackError}
                      </p>
                    )}
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold cursor-pointer transition-colors"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" aria-hidden="true" />
                        <span>Send to Senior Desk</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFeedbackMode("idle");
                          setFeedbackError("");
                        }}
                        className="px-3 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-xs font-semibold text-slate-600 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  });

TellUsYourNeedAndFeedback.displayName = "TellUsYourNeedAndFeedback";
