import React, { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileCheck2,
  FileWarning,
  HeartHandshake,
  Lock,
  Quote,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getWhatsAppUrl } from "../config/business";
import {
  FOUNDER_COMPARISON_QUOTE,
  REAL_APPLICANT_SCENARIOS,
  SELF_CHECK_RISK_FLAGS,
  WHEN_TO_CHOOSE_AUTHORIZED,
  WHEN_TO_CHOOSE_FATIMA_GLOBAL,
  WHY_CHOOSE_US_COMPARISON_ROWS,
  WHY_CHOOSE_US_DIRECT_VERDICT,
  WHY_CHOOSE_US_FAQS,
  WHY_CHOOSE_US_META,
} from "../data/whyChooseUsComparison";
import { FAQAccordion } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface WhyChooseUsComparisonPageProps {
  onNavigate: (path: string) => void;
}

export const WhyChooseUsComparisonPage: React.FC<
  WhyChooseUsComparisonPageProps
> = ({ onNavigate }) => {
  const [selectedRiskIds, setSelectedRiskIds] = useState<string[]>([]);

  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    onNavigate(href);
  };

  const toggleRiskFlag = (id: string) => {
    setSelectedRiskIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedFlags = SELF_CHECK_RISK_FLAGS.filter((f) =>
    selectedRiskIds.includes(f.id)
  );

  const dynamicDiagnosticWhatsAppMessage =
    selectedFlags.length > 0
      ? `Hello Azad K & Fatima Global Attestation team, I completed your 30-second self-check and flagged: ${selectedFlags
          .map((f) => f.whatsappTag)
          .join(", ")}. Please guide me on the safest pre-submission route.`
      : "Hello Fatima Global Attestation, I read your comparison guide and would like a pre-submission document scan audit before dispatching originals.";

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-slate-50 text-slate-800 pb-16">
      {/* Breadcrumb Bar (1-for-1 match with BreadcrumbList JSON-LD) */}
      <div className="bg-white border-b border-slate-200 py-2.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
          >
            <a
              href="/"
              onClick={(e) => handleInternalLink(e, "/")}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              aria-current="page"
              className="text-[#0A192F] font-semibold shrink-0"
            >
              {WHY_CHOOSE_US_META.breadcrumbLabel}
            </span>
          </nav>
        </div>
      </div>

      {/* 1. HERO SECTION — Calm Authority & Radical Honesty */}
      <header className="bg-[#0A192F] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="max-w-4xl space-y-5">
            <p className="text-xs sm:text-sm font-medium text-teal-300 tracking-wide">
              Independent Document Advisory · Authorized Submission Counters vs. Fatima Global Attestation · New Delhi
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold font-display tracking-tight leading-[1.15] text-white text-balance">
              {WHY_CHOOSE_US_META.h1}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
              {WHY_CHOOSE_US_META.subtitle}
            </p>

            {/* Human-centered micro-reassurance */}
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              Because an original degree or birth certificate is never just paper—it is years of sacrifice and a deadline you cannot afford to miss. Personally supervised by{" "}
              <strong className="text-white font-semibold">Azad K</strong> in Mayur Vihar Phase 1, New Delhi.
            </p>

            {/* Focused Action Row: 1 Primary CTA + 1 Quiet Secondary Route Link */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href={getWhatsAppUrl(
                  "Hello Fatima Global Attestation, I read your comparison guide and would like a pre-submission document scan audit before submitting."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon
                  aria-hidden="true"
                  className="w-4 h-4 text-white shrink-0"
                />
                <span>Request WhatsApp Scan Audit</span>
              </a>

              <a
                href="/document-route-finder"
                onClick={(e) => handleInternalLink(e, "/document-route-finder")}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Compass className="w-4 h-4 text-teal-300 shrink-0" />
                <span>Check Exact Document Route</span>
                <ArrowRight className="w-4 h-4 text-slate-300 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12 sm:space-y-16">
        {/* 1B. DIRECT-ANSWER SUMMARY BOX (High-Trust Human Summary + AI Search Citation Block) */}
        <section
          id="ai-direct-verdict"
          aria-labelledby="quick-verdict-heading"
          className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7"
        >
          <div className="flex flex-col md:flex-row md:items-start gap-4 sm:gap-5">
            <div
              aria-hidden="true"
              className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200/80 text-[#0F766E] flex items-center justify-center shrink-0"
            >
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="space-y-2.5 min-w-0">
              <h2
                id="quick-verdict-heading"
                className="text-base sm:text-lg font-extrabold text-[#0A192F] font-display tracking-tight"
              >
                {WHY_CHOOSE_US_DIRECT_VERDICT.heading}
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {WHY_CHOOSE_US_DIRECT_VERDICT.summary}
              </p>
              <p className="text-xs text-slate-500 pt-1">
                {WHY_CHOOSE_US_DIRECT_VERDICT.lastReviewedNote}
              </p>
            </div>
          </div>
        </section>

        {/* 2. COMPARISON MATRIX — Semantic Table on Desktop + Clean Stacked Cards on Mobile */}
        <section aria-labelledby="comparison-table-heading" className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold text-teal-800 tracking-wide">
              01. Side-by-Side Service Breakdown
            </p>
            <h2
              id="comparison-table-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight text-balance"
            >
              Authorized Submission Counters vs. Fatima Global Attestation
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Authorized Submission Counters and specialist consultancies serve very different roles in India&apos;s attestation ecosystem. Here is the exact operational difference across six critical factors.
            </p>
          </div>

          {/* Desktop Semantic Comparison Table (md and up) */}
          <div className="hidden md:block rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">
                Comparison between Authorized Submission Counters and Fatima Global Attestation across Scope, Document Pre-Check, Personalized Routing, Document Safety, Tracking, and Complex Cases.
              </caption>
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90">
                  <th
                    scope="col"
                    className="w-[18%] py-4 px-5 text-xs font-bold text-slate-600"
                  >
                    Evaluation Factor
                  </th>
                  <th
                    scope="col"
                    className="w-[39%] py-4 px-6 text-sm font-bold text-slate-800 border-l border-slate-200"
                  >
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>Authorized Submission Counters</span>
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="w-[43%] py-4 px-6 text-sm font-bold text-[#0A192F] bg-teal-50/60 border-l border-teal-200/80"
                  >
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0" />
                      <span>Fatima Global Attestation (Expert Advisory)</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {WHY_CHOOSE_US_COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.id}
                    className="align-top transition-colors hover:bg-slate-50/50"
                  >
                    <th
                      scope="row"
                      className="py-5 px-5 text-sm font-bold text-[#0A192F] font-display"
                    >
                      <span className="text-xs font-mono text-slate-400 tabular-nums block mb-1">
                        0{idx + 1}
                      </span>
                      {row.criterion}
                    </th>

                    <td className="py-5 px-6 border-l border-slate-200">
                      <p className="text-sm font-semibold text-slate-900">
                        {row.authorizedCenterTitle}
                      </p>
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-1.5">
                        {row.authorizedCenterDetail}
                      </p>
                    </td>

                    <td className="py-5 px-6 bg-teal-50/25 border-l border-teal-200/70">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <div className="space-y-1.5">
                          <p className="text-sm font-bold text-[#0A192F]">
                            {row.fatimaGlobalTitle}
                          </p>
                          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                            {row.fatimaGlobalDetail}
                          </p>
                          {row.relatedLink && (
                            <a
                              href={row.relatedLink.href}
                              onClick={(e) =>
                                handleInternalLink(e, row.relatedLink!.href)
                              }
                              className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors"
                            >
                              <span>{row.relatedLink.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                            </a>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Comparison Cards (below md — zero cramped columns) */}
          <div className="md:hidden space-y-4">
            {WHY_CHOOSE_US_COMPARISON_ROWS.map((row, idx) => (
              <article
                key={row.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden"
              >
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-[#0A192F] font-display">
                    <span className="font-mono text-xs text-slate-400 tabular-nums mr-2">
                      0{idx + 1}.
                    </span>
                    {row.criterion}
                  </h3>
                </div>

                <div className="divide-y divide-slate-200">
                  {/* Column 1: Authorized Submission Counters */}
                  <div className="p-4 space-y-1">
                    <p className="text-[11px] font-bold text-slate-500">
                      Authorized Submission Counters
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {row.authorizedCenterTitle}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {row.authorizedCenterDetail}
                    </p>
                  </div>

                  {/* Column 2: Fatima Global Attestation */}
                  <div className="p-4 bg-teal-50/35 space-y-1.5">
                    <p className="text-[11px] font-bold text-[#0F766E]">
                      Fatima Global Attestation (Expert Advisory)
                    </p>
                    <p className="text-sm font-bold text-[#0A192F]">
                      {row.fatimaGlobalTitle}
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {row.fatimaGlobalDetail}
                    </p>
                    {row.relatedLink && (
                      <a
                        href={row.relatedLink.href}
                        onClick={(e) =>
                          handleInternalLink(e, row.relatedLink!.href)
                        }
                        className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors"
                      >
                        <span>{row.relatedLink.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. HUMAN-TOUCH REAL-WORLD SCENARIOS (Empathy + E-E-A-T Experience) */}
        <section aria-labelledby="real-scenarios-heading" className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold text-teal-800 tracking-wide">
              02. Real-World Cases from Our New Delhi Desk
            </p>
            <h2
              id="real-scenarios-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight text-balance"
            >
              3 Everyday Moments Where a Submission Counter Isn&apos;t Enough
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Behind every certificate is a real career move, university admission, or family reunion. Here is where applicants most commonly get stuck—and how human-led advisory prevents weeks of heartache.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {REAL_APPLICANT_SCENARIOS.map((scenario) => (
              <article
                key={scenario.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <p className="text-[11px] font-bold text-teal-800 tracking-wide">
                    {scenario.tag}
                  </p>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-display leading-snug">
                    {scenario.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {scenario.humanStakes}
                  </p>

                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    <div className="space-y-1">
                      <p className="text-[11px] font-bold text-slate-500">
                        At an Authorized Submission Counter
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {scenario.counterOutcome}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-teal-50/50 border border-teal-200/70 space-y-1">
                      <p className="text-[11px] font-bold text-[#0F766E]">
                        With Fatima Global Attestation
                      </p>
                      <p className="text-xs text-slate-800 leading-relaxed">
                        {scenario.fatimaGlobalSolution}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={scenario.relatedHref}
                  onClick={(e) => handleInternalLink(e, scenario.relatedHref)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors pt-2 border-t border-slate-100"
                >
                  <span>{scenario.relatedLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* 4. "WHEN TO CHOOSE WHOM?" + INTERACTIVE 30-SECOND SELF-CHECK */}
        <section aria-labelledby="when-to-choose-heading" className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold text-teal-800 tracking-wide">
              03. Honest Decision Guide
            </p>
            <h2
              id="when-to-choose-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight text-balance"
            >
              When to Choose Whom?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We never push paid consultancy when you do not need it. Compare both checklists or tap any situation that applies to your documents below.
            </p>
          </div>

          {/* Interactive 30-Second Honest Self-Check (Self-Persuasion UX) */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0A192F] text-amber-300 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#0A192F] font-display">
                    30-Second Honest Self-Check: Does Your File Need Expert Advisory?
                  </h3>
                  <p className="text-xs text-slate-600">
                    Tap any statement that applies to your certificates right now:
                  </p>
                </div>
              </div>
              {selectedRiskIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedRiskIds([])}
                  className="text-xs font-semibold text-slate-500 hover:text-[#0A192F] underline underline-offset-2 self-start sm:self-center cursor-pointer"
                >
                  Reset selection
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {SELF_CHECK_RISK_FLAGS.map((flag) => {
                const isSelected = selectedRiskIds.includes(flag.id);
                return (
                  <button
                    key={flag.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleRiskFlag(flag.id)}
                    className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? "bg-teal-50/70 border-[#0F766E] text-[#0A192F]"
                        : "bg-slate-50/70 border-slate-200 hover:border-slate-300 text-slate-700"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                        isSelected
                          ? "bg-[#0F766E] border-[#0F766E] text-white"
                          : "bg-white border-slate-300"
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-3 h-3" />}
                    </span>
                    <span className="space-y-0.5 min-w-0">
                      <span className="block text-xs sm:text-sm font-bold leading-snug">
                        {flag.label}
                      </span>
                      <span className="block text-[11px] text-slate-600 leading-snug">
                        {flag.shortReason}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Honest Dynamic Verdict Output */}
            <div
              role="status"
              aria-live="polite"
              className={`rounded-xl p-4 sm:p-5 border flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                selectedFlags.length === 0
                  ? "bg-slate-50 border-slate-200"
                  : "bg-[#0A192F] text-white border-slate-800"
              }`}
            >
              {selectedFlags.length === 0 ? (
                <>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#0A192F]">
                      None of the above apply? An Authorized Submission Counter may be enough.
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      If your originals are unlaminated, spelling matches your passport, and you already know the exact required stamp sequence, standard counter submission works well. You can still confirm your stamp order in our Route Finder first.
                    </p>
                  </div>
                  <a
                    href="/document-route-finder"
                    onClick={(e) =>
                      handleInternalLink(e, "/document-route-finder")
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-xs font-bold text-[#0A192F] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#0F766E]" />
                    <span>Open Route Finder</span>
                  </a>
                </>
              ) : (
                <>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-amber-300 text-xs font-bold">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>
                        {selectedFlags.length}{" "}
                        {selectedFlags.length === 1
                          ? "Rejection Risk Flagged"
                          : "Rejection Risks Flagged"}{" "}
                        — Expert Advisory Recommended
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      Because your file involves{" "}
                      <strong className="text-white">
                        {selectedFlags.map((f) => f.whatsappTag).join(" + ")}
                      </strong>
                      , submitting blindly at a standard counter risks delays or document damage. Share a photo with Azad K&apos;s New Delhi desk for a pre-submission scan audit first.
                    </p>
                  </div>
                  <a
                    href={getWhatsAppUrl(dynamicDiagnosticWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon
                      aria-hidden="true"
                      className="w-4 h-4 text-white shrink-0"
                    />
                    <span>Send Scan for Pre-Check</span>
                  </a>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Left Panel: Choose Authorized Submission Counters */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      Standard Counter Option
                    </p>
                    <h3 className="text-lg font-extrabold text-slate-900 font-display">
                      Choose an Authorized Submission Counter if:
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  You have a straightforward visa application, your documents are perfectly ready, and you just need to submit them.
                </p>

                <ul className="space-y-3 pt-1">
                  {WHEN_TO_CHOOSE_AUTHORIZED.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
                Tip: Even if you plan to submit at an official counter yourself, verify your required stamp order first using our{" "}
                <a
                  href="/document-route-finder"
                  onClick={(e) => handleInternalLink(e, "/document-route-finder")}
                  className="font-semibold text-[#0F766E] hover:text-[#0A192F] underline underline-offset-2"
                >
                  Document Route Finder
                </a>
                .
              </div>
            </div>

            {/* Right Panel: Choose Fatima Global Attestation */}
            <div className="rounded-2xl bg-[#0A192F] text-white border border-slate-800 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/35 flex items-center justify-center text-teal-300 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-teal-300">
                      End-to-End Expert Advisory
                    </p>
                    <h3 className="text-lg font-extrabold text-white font-display">
                      Choose Fatima Global Attestation if:
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-200 leading-relaxed">
                  You have a laminated degree, a name mismatch, a complex destination (Germany/Saudi), need sworn translation, or cannot afford a rejection.
                </p>

                <ul className="space-y-3 pt-1">
                  {WHEN_TO_CHOOSE_FATIMA_GLOBAL.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-100 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-4 text-xs">
                <a
                  href="/document-safety"
                  onClick={(e) => handleInternalLink(e, "/document-safety")}
                  className="inline-flex items-center gap-1.5 font-bold text-teal-300 hover:text-white transition-colors"
                >
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>Document Safety Protocol</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href="/guides/remove-lamination"
                  onClick={(e) =>
                    handleInternalLink(e, "/guides/remove-lamination")
                  }
                  className="inline-flex items-center gap-1.5 font-bold text-amber-300 hover:text-white transition-colors"
                >
                  <FileWarning className="w-3.5 h-3.5 shrink-0" />
                  <span>Safe Lamination Removal Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* Essential Proof & Protection Internal Links Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <a
              href="/document-safety"
              onClick={(e) => handleInternalLink(e, "/document-safety")}
              className="group rounded-2xl bg-white border border-slate-200 hover:border-[#0F766E] p-5 flex items-start justify-between gap-4 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F766E]">
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>Document Safety Protocol</span>
                </div>
                <h3 className="text-base font-bold text-[#0A192F] group-hover:text-[#0F766E] transition-colors font-display">
                  How We Protect Your Irreplaceable Originals in New Delhi
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Inspect our CCTV unboxing workflow, acid-free hard sleeves (zero staples or holes), and overnight fire-safe vault handling.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0F766E] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="/guides/remove-lamination"
              onClick={(e) => handleInternalLink(e, "/guides/remove-lamination")}
              className="group rounded-2xl bg-white border border-slate-200 hover:border-[#0F766E] p-5 flex items-start justify-between gap-4 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F766E]">
                  <FileCheck2 className="w-4 h-4 shrink-0" />
                  <span>Lamination Guide</span>
                </div>
                <h3 className="text-base font-bold text-[#0A192F] group-hover:text-[#0F766E] transition-colors font-display">
                  Safe Back-Window Preparation for Laminated Certificates
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  See why MEA and Embassies reject plastic-laminated certificates and how our New Delhi desk prepares them without risking front ink or holograms.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0F766E] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </section>

        {/* 5. EXPERT FOUNDER QUOTE — Human Touch & Direct Accountability */}
        <section id="founder-quote-block" aria-labelledby="founder-quote-heading">
          <div className="rounded-2xl bg-[#FFFDF9] border border-amber-200/90 p-6 sm:p-10">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-xl bg-[#0A192F] text-amber-300 flex items-center justify-center shrink-0"
                >
                  <Quote className="w-5 h-5" />
                </div>
                <p
                  id="founder-quote-heading"
                  className="text-xs font-bold text-teal-800 tracking-wide"
                >
                  A Note from Our Founder · New Delhi Desk
                </p>
              </div>

              <blockquote className="text-xl sm:text-2xl lg:text-[26px] font-serif italic text-[#0A192F] leading-snug text-balance">
                &ldquo;{FOUNDER_COMPARISON_QUOTE.quote}&rdquo;
              </blockquote>

              <div className="pt-4 border-t border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    aria-label="Azad K — Founder, Fatima Global Attestation"
                    className="w-12 h-12 rounded-xl bg-[#0A192F] text-amber-200 border border-amber-300/60 flex items-center justify-center font-serif font-extrabold text-sm shrink-0"
                  >
                    AK
                  </div>
                  <div>
                    <p className="text-base font-bold text-[#0A192F] font-display">
                      {FOUNDER_COMPARISON_QUOTE.author}
                    </p>
                    <p className="text-xs text-slate-600">
                      {FOUNDER_COMPARISON_QUOTE.role}
                    </p>
                  </div>
                </div>

                <a
                  href="/about-us"
                  onClick={(e) => handleInternalLink(e, "/about-us")}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Meet Azad K &amp; Our New Delhi Office</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FAQ SECTION — Syncs automatically with live FAQPage JSON-LD */}
        <section aria-label="Frequently asked questions comparing Fatima Global and Authorized Submission Counters">
          <FAQAccordion
            title="Frequently Asked Questions: Authorized Counters vs. Fatima Global"
            subtitle="Clear, factual answers on MEA submission rules, service fees, biometrics boundaries, document verification, and physical safety."
            items={WHY_CHOOSE_US_FAQS}
          />
        </section>

        {/* 7. BOTTOM ACTION & TRANSPARENCY DISCLAIMER */}
        <section className="space-y-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
                Not Sure Whether Your File Is Straightforward or Complex?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Send a clear photo of your certificate on WhatsApp. Azad K&apos;s New Delhi team will audit lamination, spelling alignment, and State HRD vs. SDM eligibility upfront—with zero obligation.
              </p>
            </div>
            <a
              href={getWhatsAppUrl(
                "Hello Azad K & Fatima Global team, please review my document scan and let me know the safest route."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon
                aria-hidden="true"
                className="w-4 h-4 text-white shrink-0"
              />
              <span>Send Scan for Pre-Check</span>
            </a>
          </div>

          <DisclaimerBox />
        </section>
      </main>
    </div>
  );
};

export default WhyChooseUsComparisonPage;
