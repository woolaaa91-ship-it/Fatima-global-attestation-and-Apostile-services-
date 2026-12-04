import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  FileSearch,
  Globe2,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import type { ProblemGuideData } from "../data/problemGuides";
import { getWhatsAppUrl } from "../config/business";
import { scrollToSectionById } from "../utils/modalHistory";
import { FAQAccordion } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";
import { QuoteForm } from "./QuoteForm";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface ProblemGuidePageProps {
  guide: ProblemGuideData;
  onNavigate: (path: string) => void;
}

const GuideHeroVisual: React.FC<{
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
}> = ({ src, alt, width, height, label }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full aspect-[600/326] rounded-2xl bg-slate-800/70 border border-slate-700 flex flex-col items-center justify-center p-6 text-center gap-2"
      >
        <FileSearch className="w-8 h-8 text-[#F3C969]" />
        <span className="text-sm font-semibold text-slate-200">{label}</span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden border border-white/15 bg-white shadow-md">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-auto object-cover block"
      />
    </div>
  );
};

export const ProblemGuidePage: React.FC<ProblemGuidePageProps> = ({
  guide,
  onNavigate,
}) => {
  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    onNavigate(href);
  };

  const sectionAnchors = [
    { id: "the-problem", label: "1. The Problem" },
    { id: "official-rule", label: "2. Official Rules" },
    { id: "how-we-help", label: "3. How We Help" },
    { id: "document-checklist", label: "4. Checklist" },
    { id: "problem-faqs", label: "5. FAQs" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-14">
      {/* Breadcrumb Navigation */}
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
            <a
              href="/guides/documentation-problems-solutions"
              onClick={(e) =>
                handleInternalLink(e, "/guides/documentation-problems-solutions")
              }
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Common Attestation Problems &amp; Solutions
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              aria-current="page"
              className="text-[#0A192F] font-semibold shrink-0"
            >
              {guide.shortLabel}
            </span>
          </nav>
        </div>
      </div>

      {/* Compact Authoritative Hero (Navy / Teal / Gold) */}
      <header className="bg-[#0A192F] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
          {/* Back to Hub link */}
          <div>
            <a
              href="/guides/documentation-problems-solutions"
              onClick={(e) =>
                handleInternalLink(e, "/guides/documentation-problems-solutions")
              }
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-teal-300 hover:text-[#F3C969] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>All Common Documentation Problems &amp; Solutions</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-[#F3C969]">
                {guide.eyebrow}
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight text-balance">
                {guide.h1}
              </h1>
              {/* Direct Featured-Snippet Answer Box */}
              <div className="rounded-xl bg-white/10 border border-teal-400/30 p-4 text-sm sm:text-base text-slate-100 leading-relaxed">
                <strong className="text-[#F3C969]">Direct Answer: </strong>
                {guide.quickAnswer}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={getWhatsAppUrl(guide.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#0F766E] hover:bg-[#0d655e] text-white text-sm sm:text-base font-bold shadow-xs transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>{guide.whatsappCtaLabel}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <GuideHeroVisual
                src={guide.imageSrc}
                alt={guide.imageAlt}
                width={guide.imageWidth}
                height={guide.imageHeight}
                label={guide.h1}
              />
            </div>
          </div>

          {/* Low-Scroll Jump Bar */}
          <nav
            aria-label="Jump to guide section"
            className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
          >
            {sectionAnchors.map((anchor) => (
              <button
                key={anchor.id}
                type="button"
                onClick={() => scrollToSectionById(anchor.id, "smooth")}
                className="inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-teal-600/30 border border-white/15 hover:border-teal-400/60 text-xs sm:text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {anchor.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6 sm:space-y-8">
        <DisclaimerBox text={guide.howWeHelp.complianceNote} />

        {/* H2 #1: The Problem */}
        <article className="space-y-6 sm:space-y-8">
          <section
            id="the-problem"
            aria-labelledby="the-problem-heading"
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 scroll-mt-24 shadow-2xs"
          >
            <h2
              id="the-problem-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight"
            >
              {guide.theProblem.heading}
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#0F766E] bg-slate-50 border border-slate-200/80 rounded-xl p-4 leading-relaxed">
              &ldquo;{guide.theProblem.leadQuote}&rdquo;
            </p>
            <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              {guide.theProblem.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* H2 #2: Official Rule & Verified Facts */}
          <section
            id="official-rule"
            aria-labelledby="official-rule-heading"
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 scroll-mt-24 shadow-2xs"
          >
            <div className="space-y-2">
              <h2
                id="official-rule-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight"
              >
                {guide.officialRule.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {guide.officialRule.intro}
              </p>
            </div>

            {/* Scannable Country Status Table (when provided) */}
            {guide.officialRule.statusMatrix &&
              guide.officialRule.statusMatrix.length > 0 && (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#0A192F] text-white">
                        <th className="py-3 px-4 font-bold">Destination</th>
                        <th className="py-3 px-4 font-bold">
                          Indian Apostille Valid?
                        </th>
                        <th className="py-3 px-4 font-bold">
                          Official HCCH Status
                        </th>
                        <th className="py-3 px-4 font-bold">
                          Correct Verification Route
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {guide.officialRule.statusMatrix.map((row) => (
                        <tr key={row.country} className="align-top">
                          <td className="py-3.5 px-4 font-bold text-[#0A192F] whitespace-nowrap">
                            {row.country}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            {row.indianApostilleValid === "Yes" ? (
                              <span className="inline-flex items-center gap-1.5 font-extrabold text-[#0F766E]">
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                                <span>Yes (Valid)</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 font-extrabold text-rose-700">
                                <XCircle className="w-4 h-4 shrink-0" />
                                <span>No (Not Valid)</span>
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">
                            {row.treatyStatus}
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">
                            {row.requiredProcess}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

            {/* Scannable Reference Table with Official University / Portal Links (when provided) */}
            {guide.officialRule.comparisonTable && (
              <div className="space-y-2.5">
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#0A192F] text-white">
                        {guide.officialRule.comparisonTable.headers.map(
                          (header) => (
                            <th key={header} className="py-3 px-4 font-bold">
                              {header}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {guide.officialRule.comparisonTable.rows.map(
                        (row, rowIdx) => (
                          <tr key={rowIdx} className="align-top">
                            {row.cells.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`py-3.5 px-4 ${
                                  cellIdx === 0
                                    ? "font-bold text-[#0A192F]"
                                    : "text-slate-700"
                                }`}
                              >
                                <span className="block">{cell}</span>
                                {cellIdx === row.cells.length - 1 &&
                                  row.officialUrl && (
                                    <a
                                      href={row.officialUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 mt-1.5 min-h-[36px] text-xs font-bold text-[#0F766E] hover:text-[#0A192F] underline underline-offset-2 transition-colors"
                                    >
                                      <span>
                                        {row.officialLinkLabel ||
                                          "Visit Official Page"}
                                      </span>
                                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                                    </a>
                                  )}
                              </td>
                            ))}
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>
                {guide.officialRule.comparisonTable.footnote && (
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {guide.officialRule.comparisonTable.footnote}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-3">
              {guide.officialRule.keyFacts.map((fact) => (
                <div
                  key={fact.title}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1"
                >
                  <h3 className="text-base font-bold text-[#0A192F]">
                    {fact.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {fact.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* H2 #3: How We Help */}
          <section
            id="how-we-help"
            aria-labelledby="how-we-help-heading"
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 scroll-mt-24 shadow-2xs"
          >
            <div className="space-y-2">
              <h2
                id="how-we-help-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight"
              >
                {guide.howWeHelp.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {guide.howWeHelp.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {guide.howWeHelp.steps.map((step, idx) => (
                <div
                  key={step.title}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2"
                >
                  <p className="text-xs font-extrabold text-[#0F766E] tabular-nums">
                    Step 0{idx + 1}
                  </p>
                  <h3 className="text-base font-bold text-[#0A192F]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <a
                href={getWhatsAppUrl(guide.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#0A192F] hover:bg-[#0F2A4D] text-white text-sm sm:text-base font-bold shadow-xs transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>{guide.whatsappCtaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </section>

          {/* H2 #4: Document Checklist */}
          <section
            id="document-checklist"
            aria-labelledby="document-checklist-heading"
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 scroll-mt-24 shadow-2xs"
          >
            <div className="flex items-start gap-3">
              <ClipboardList className="w-6 h-6 text-[#0F766E] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2
                  id="document-checklist-heading"
                  className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight"
                >
                  {guide.documentChecklist.heading}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {guide.documentChecklist.intro}
                </p>
              </div>
            </div>

            <ul className="space-y-2.5">
              {guide.documentChecklist.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-sm sm:text-base text-slate-700 leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Official Government & Treaty Reference Sources */}
          <section
            aria-labelledby="official-sources-heading"
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs"
          >
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-[#0F766E] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2
                  id="official-sources-heading"
                  className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-display"
                >
                  Official Government &amp; Treaty Sources (Verify Yourself)
                </h2>
                <p className="text-sm text-slate-600">
                  Last verified against official portals on{" "}
                  <span className="font-semibold text-[#0A192F] tabular-nums">
                    {guide.lastVerified}
                  </span>
                  . Always cross-check directly with official sources:
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {guide.officialSources.map((source) => (
                <a
                  key={source.url}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3.5 min-h-[48px] rounded-xl bg-slate-50 hover:bg-teal-50/70 border border-slate-200 hover:border-[#0F766E] transition-colors"
                >
                  <div className="min-w-0">
                    <span className="block text-sm font-bold text-[#0A192F]">
                      {source.label}
                    </span>
                    <span className="block text-xs text-slate-500 truncate">
                      {source.authority}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#0F766E] shrink-0" />
                </a>
              ))}
            </div>
          </section>

          {/* H2 #5: FAQs + Dynamic FAQPage JSON-LD */}
          <section
            id="problem-faqs"
            aria-labelledby="problem-faqs-heading"
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 scroll-mt-24 shadow-2xs"
          >
            <h2
              id="problem-faqs-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight"
            >
              5. Frequently Asked Questions
            </h2>
            <FAQAccordion
              title={`${guide.shortLabel} — Verified FAQs`}
              subtitle="Fact-checked answers sourced from HCCH, MEA India, and official diplomatic missions."
              items={guide.faqs}
              defaultOpenIndex={0}
              emitJsonLd={true}
            />
          </section>

          {/* Internal SEO Cross-Links */}
          <section
            aria-labelledby="related-guides-heading"
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs"
          >
            <div className="flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-[#0F766E]" />
              <h2
                id="related-guides-heading"
                className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-display"
              >
                Related Attestation &amp; Country Guides
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {guide.relatedInternalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleInternalLink(e, link.href)}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-[#0F766E] text-sm font-bold text-[#0A192F] hover:text-[#0F766E] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0" />
                </a>
              ))}
            </div>
          </section>
        </article>

        {/* Direct Enquiry / Pre-Check Form */}
        <section id="problem-quote-form" className="scroll-mt-20">
          <QuoteForm
            title="Confirm Your Destination Country Route Before Sending Originals"
            subtitle="Share your destination country, document type, and purpose (study, work, family, or business) for an honest pre-submission route review."
          />
        </section>
      </main>
    </div>
  );
};

export default ProblemGuidePage;
