import React, { useState } from "react";
import {
  ArrowRight,
  Building2,
  Calendar,
  ChevronRight,
  Compass,
  FileCheck2,
  Globe2,
  Landmark,
  ReceiptText,
  ShieldCheck,
  Truck,
} from "lucide-react";
import {
  CALCULATOR_FAQS,
  CALCULATOR_PAGE_META,
  CALCULATOR_QUICK_REFERENCE_ROWS,
} from "../data/costTimelineCalculator";
import { AttestationCostCalculator } from "./AttestationCostCalculator";
import { CountryFlag } from "./CountryFlag";
import { FAQAccordion } from "./FAQAccordion";
import { OfficialVerificationNotice } from "./OfficialVerificationNotice";
import { DisclaimerBox } from "./DisclaimerBox";

interface CostCalculatorPageProps {
  onNavigate: (path: string) => void;
}

export const CostCalculatorPage: React.FC<CostCalculatorPageProps> = ({
  onNavigate,
}) => {
  const [selectedQuickCountry, setSelectedQuickCountry] = useState<{
    countryId: string;
    nonce: number;
  } | null>(null);

  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    onNavigate(href);
  };

  const handleLoadCountryInCalculator = (countryId: string) => {
    setSelectedQuickCountry((prev) => ({
      countryId,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
    const el = document.getElementById("cost-timeline-calculator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="min-h-screen w-full max-w-full overflow-x-clip bg-slate-50 text-slate-800 pb-16">
      {/* Breadcrumb Bar */}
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
              href="/pricing"
              onClick={(e) => handleInternalLink(e, "/pricing")}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Pricing &amp; Fee Breakdown
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              aria-current="page"
              className="text-[#0A192F] font-semibold shrink-0"
            >
              {CALCULATOR_PAGE_META.breadcrumbLabel}
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <header className="bg-[#0A192F] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12">
          <div className="max-w-4xl space-y-3.5">
            <p className="text-xs sm:text-sm font-medium text-teal-300 tracking-wide">
              Official Statutory Fee &amp; Working-Day Estimator · Updated
              December 2026 · New Delhi Desk
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold font-display tracking-tight leading-[1.15] text-white text-balance">
              {CALCULATOR_PAGE_META.h1}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
              {CALCULATOR_PAGE_META.subtitle}
            </p>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Verified against MEA India (mea.gov.in), e-Sanad, UAE MOFA,
              Saudi MOFA, Qatar MOFA, and CVASC New Delhi schedules · Reviewed
              by <strong className="text-white font-semibold">Azad K</strong>
            </p>
          </div>
        </div>
      </header>

      {/* Interactive Calculator Workspace */}
      <AttestationCostCalculator
        variant="standalone"
        onNavigate={onNavigate}
        externalCountrySelection={selectedQuickCountry}
      />

      {/* 2026 Quick Reference Table (Popular Destinations: Official Fees & Working Days — High SEO + Scannability) */}
      <section
        aria-labelledby="quick-fee-reference-heading"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6"
      >
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1 max-w-3xl">
              <p className="text-xs font-semibold text-[#0F766E]">
                2026 Side-by-Side Statutory Fee &amp; Working-Day Reference
              </p>
              <h2
                id="quick-fee-reference-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight"
              >
                Popular Countries: Official Government Fees, Route &amp; Timelines
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Compare exact MEA, Embassy, and MOFA statutory fee schedules at a glance. Click any country to load it straight into the interactive calculator above.
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
              Excl. Gazetted Holidays
            </span>
          </div>

          <p className="sm:hidden text-[11px] font-semibold text-teal-700">
            Swipe table left or right to compare official fees &amp; timelines →
          </p>

          <div className="overflow-x-auto -mx-5 sm:mx-0 px-5 sm:px-0">
            <table className="w-full min-w-[760px] text-left border-collapse text-xs sm:text-[13px]">
              <thead>
                <tr className="border-y border-slate-200 bg-slate-50 text-[#0A192F]">
                  <th scope="col" className="py-3 px-3 font-extrabold">
                    Destination Country
                  </th>
                  <th scope="col" className="py-3 px-3 font-extrabold">
                    Official Legalization Sequence
                  </th>
                  <th scope="col" className="py-3 px-3 font-extrabold">
                    Official Statutory Fee
                  </th>
                  <th scope="col" className="py-3 px-3 font-extrabold">
                    Realistic Timeline
                  </th>
                  <th scope="col" className="py-3 px-3 font-extrabold text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CALCULATOR_QUICK_REFERENCE_ROWS.map((row) => (
                  <tr
                    key={row.countryId}
                    className="hover:bg-teal-50/30 transition-colors align-top"
                  >
                    <td className="py-3.5 px-3 font-bold text-[#0A192F]">
                      <div className="flex items-center gap-2">
                        <CountryFlag
                          isoCode={row.isoCode}
                          countryName={row.country}
                          size="sm"
                          className="!w-5 !h-3.5 rounded-xs shrink-0"
                        />
                        <span>{row.country}</span>
                      </div>
                      <p className="text-[11px] font-normal text-slate-500 mt-1 leading-snug">
                        {row.criticalNote}
                      </p>
                    </td>
                    <td className="py-3.5 px-3 text-slate-700 leading-snug">
                      {row.route}
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-[#0F766E] tabular-nums leading-snug">
                      {row.officialGovtFee}
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-[#0A192F] tabular-nums whitespace-nowrap">
                      {row.realisticTimeline}
                    </td>
                    <td className="py-3.5 px-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          handleLoadCountryInCalculator(row.countryId)
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-[#0F766E] bg-white hover:bg-teal-50 text-[#0A192F] hover:text-[#0F766E] text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        <span>Calculate</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4 Official Statutory Cost Layers Reference Strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1 max-w-2xl">
              <p className="text-xs font-semibold text-[#0F766E]">
                How Total Attestation Cost Is Built in India
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
                The 4 Official Layers Behind Every Legitimate Quote
              </h2>
            </div>

            <a
              href="/pricing"
              onClick={(e) => handleInternalLink(e, "/pricing")}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors whitespace-nowrap"
            >
              <span>View Full 8-Route Comparison Table</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <Landmark className="w-4.5 h-4.5 text-[#0A192F]" aria-hidden="true" />
              <h3 className="text-sm font-extrabold text-[#0A192F]">
                1. MEA Statutory Fee
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                ₹50/doc for Hague Apostille or ₹0 for Normal Attestation, plus
                ~₹84–90 authorized MEA outsourcing center fee.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <Building2 className="w-4.5 h-4.5 text-[#0A192F]" aria-hidden="true" />
              <h3 className="text-sm font-extrabold text-[#0A192F]">
                2. State HRD / Chamber
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                University HRD fees (₹500–₹3,500+) paid strictly at actuals with
                receipt; bypassed whenever Delhi SDM is accepted.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <ReceiptText className="w-4.5 h-4.5 text-[#0A192F]" aria-hidden="true" />
              <h3 className="text-sm font-extrabold text-[#0A192F]">
                3. Embassy &amp; MOFA Levy
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                ₹0 for 125+ Hague nations. Non-Hague Gulf &amp; China missions
                charge official consular currencies (AED, QAR, KWD, SAR, INR).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200/80 space-y-1.5">
              <ShieldCheck className="w-4.5 h-4.5 text-[#0F766E]" aria-hidden="true" />
              <h3 className="text-sm font-extrabold text-[#0A192F]">
                4. Flat Desk Coordination
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Written upfront before pickup — covers scan audit, Mayur Vihar
                Delhi filing, CCTV unboxing &amp; insured return tracking.
              </p>
            </div>
          </div>

          {/* Strategic Next-Step Tools Strip (SEO Internal Linking + User Flow) */}
          <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
            <a
              href="/visa-checklist"
              onClick={(e) => handleInternalLink(e, "/visa-checklist")}
              className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 hover:bg-teal-50/60 border border-slate-200 hover:border-[#0F766E] font-bold text-[#0A192F] hover:text-[#0F766E] transition-colors"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Globe2 className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                <span className="truncate">100-Country Visa Checklists</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="/book-pickup"
              onClick={(e) => handleInternalLink(e, "/book-pickup")}
              className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 hover:bg-teal-50/60 border border-slate-200 hover:border-[#0F766E] font-bold text-[#0A192F] hover:text-[#0F766E] transition-colors"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Truck className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                <span className="truncate">Schedule Doorstep Pickup</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="/mea-embassy-holidays"
              onClick={(e) => handleInternalLink(e, "/mea-embassy-holidays")}
              className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 hover:bg-teal-50/60 border border-slate-200 hover:border-[#0F766E] font-bold text-[#0A192F] hover:text-[#0F766E] transition-colors"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Calendar className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                <span className="truncate">2026 MEA &amp; Embassy Holidays</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="/document-route-finder"
              onClick={(e) => handleInternalLink(e, "/document-route-finder")}
              className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 hover:bg-teal-50/60 border border-slate-200 hover:border-[#0F766E] font-bold text-[#0A192F] hover:text-[#0F766E] transition-colors"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Compass className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                <span className="truncate">36-State × 125-Country Finder</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-1">
            <span>
              Managing bulk employee certificates (5+ staff) or checking India&rsquo;s online e-Sanad timeline?
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/guides/e-sanad"
                onClick={(e) => handleInternalLink(e, "/guides/e-sanad")}
                className="inline-flex items-center gap-1 font-bold text-[#0F766E] hover:text-[#0A192F]"
              >
                <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>e-Sanad vs. Physical MEA (15–20 Days)</span>
              </a>
              <a
                href="/corporate-hr-services"
                onClick={(e) => handleInternalLink(e, "/corporate-hr-services")}
                className="inline-flex items-center gap-1 font-bold text-[#0F766E] hover:text-[#0A192F]"
              >
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Corporate HR Bulk Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator FAQs */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <FAQAccordion
          title="Cost & Processing Time Calculator — Frequently Asked Questions"
          subtitle="Clear, official answers on statutory MEA fees, Delhi SDM vs. State HRD timelines, and courier transit savings."
          items={CALCULATOR_FAQS}
          defaultOpenIndex={0}
        />
      </section>

      {/* Official Contact Verification & Disclaimer */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 space-y-4">
        <OfficialVerificationNotice />
        <DisclaimerBox />
      </div>
    </main>
  );
};
