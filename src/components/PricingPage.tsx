import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileCheck2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { getWhatsAppUrl } from "../config/business";
import {
  INCLUDED_FREE_PILLARS,
  PRICING_FAQS,
  PRICING_PAGE_META,
} from "../data/pricingTransparency";
import { FeeTransparencyMatrix } from "./FeeTransparencyMatrix";
import { AttestationCostCalculator } from "./AttestationCostCalculator";
import { FAQAccordion } from "./FAQAccordion";
import { QuoteForm } from "./QuoteForm";
import { DisclaimerBox } from "./DisclaimerBox";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { OfficialVerificationNotice } from "./OfficialVerificationNotice";

interface PricingPageProps {
  onNavigate: (path: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onNavigate }) => {
  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    onNavigate(href);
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
            <span
              aria-current="page"
              className="text-[#0A192F] font-semibold shrink-0"
            >
              {PRICING_PAGE_META.breadcrumbLabel}
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <header className="bg-[#0A192F] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="max-w-4xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-teal-300 tracking-wide">
              Fee Transparency Standard · Official MEA, HRD &amp; Embassy Cost Breakdown · New Delhi
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold font-display tracking-tight leading-[1.15] text-white text-balance">
              {PRICING_PAGE_META.h1}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
              {PRICING_PAGE_META.subtitle}
            </p>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              Verified against official Ministry of External Affairs (mea.gov.in), UAE MOFA, Saudi MOFA, and CVASC New Delhi fee schedules. Every written quote is personally audited by{" "}
              <strong className="text-white font-semibold">Azad K</strong> before your documents leave your hands.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href={getWhatsAppUrl(
                  "Hello Fatima Global Attestation, I would like an itemized written fee quote (Government + HRD/Embassy + Service fee) for my document."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon
                  aria-hidden="true"
                  className="w-4 h-4 text-white shrink-0"
                />
                <span>Request Free Itemized Quote</span>
              </a>

              <a
                href="/document-route-finder"
                onClick={(e) =>
                  handleInternalLink(e, "/document-route-finder")
                }
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Compass className="w-4 h-4 text-teal-300 shrink-0" />
                <span>Check Exact Document Route</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Personal Cost & Processing Time Estimator */}
      <AttestationCostCalculator variant="embedded" onNavigate={onNavigate} />

      {/* Main 4-Layer Fee Transparency Matrix */}
      <FeeTransparencyMatrix variant="full" onNavigate={onNavigate} />

      {/* What's Included at Zero Extra Cost */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              Built Into Every Order — Never Billed Separately
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display">
              What Your Fatima Global Coordination Fee Covers
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We do not charge surprise fees for WhatsApp verification, protective packaging, or order tracking. Every standard quotation includes:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INCLUDED_FREE_PILLARS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-[#0A192F]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A192F]">
                <Lock className="w-3.5 h-3.5 text-[#0F766E]" />
                100% Refund of Unspent Govt Fees on Pre-Submission Cancellation
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A192F]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E]" />
                Official Receipts Shared Where Issued
              </span>
            </div>

            <a
              href="/about-us#advisory-vs-counters"
              onClick={(e) =>
                handleInternalLink(e, "/about-us#advisory-vs-counters")
              }
              className="inline-flex items-center gap-1 font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors"
            >
              <span>Compare Us vs. Submission Counters</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Helpful Related Guides Strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <a
            href="/guides/ignou-distance-degree-attestation"
            onClick={(e) =>
              handleInternalLink(e, "/guides/ignou-distance-degree-attestation")
            }
            className="group bg-white rounded-xl border border-slate-200 hover:border-[#0F766E] p-4 transition-colors flex items-start gap-3"
          >
            <FileCheck2 className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-extrabold text-[#0A192F] group-hover:text-[#0F766E] transition-colors">
                IGNOU &amp; Distance Degree Attestation Rules
              </p>
              <p className="text-[11.5px] text-slate-600 mt-0.5 leading-snug">
                Check which countries accept UGC-DEB open university degrees before paying HRD fees.
              </p>
            </div>
          </a>

          <a
            href="/guides/canada-pr-wes-iqas-vs-apostille"
            onClick={(e) =>
              handleInternalLink(e, "/guides/canada-pr-wes-iqas-vs-apostille")
            }
            className="group bg-white rounded-xl border border-slate-200 hover:border-[#0F766E] p-4 transition-colors flex items-start gap-3"
          >
            <FileCheck2 className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-extrabold text-[#0A192F] group-hover:text-[#0F766E] transition-colors">
                Canada PR: WES / IQAS vs. MEA Apostille
              </p>
              <p className="text-[11.5px] text-slate-600 mt-0.5 leading-snug">
                Avoid wasting money apostilling degrees when WES only requires university-sealed envelopes.
              </p>
            </div>
          </a>

          <a
            href="/guides/nursing-dataflow-scfhs-attestation"
            onClick={(e) =>
              handleInternalLink(e, "/guides/nursing-dataflow-scfhs-attestation")
            }
            className="group bg-white rounded-xl border border-slate-200 hover:border-[#0F766E] p-4 transition-colors flex items-start gap-3"
          >
            <FileCheck2 className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-extrabold text-[#0A192F] group-hover:text-[#0F766E] transition-colors">
                Nursing DataFlow PSV vs. Embassy Attestation
              </p>
              <p className="text-[11.5px] text-slate-600 mt-0.5 leading-snug">
                Exact cost &amp; step sequence for SCFHS, DHA, DOH, QCHP &amp; OMSB healthcare visas.
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <FAQAccordion
          title="Frequently Asked Questions About Attestation & Apostille Fees"
          subtitle="Clear answers on official MEA fees, university verification charges, foreign embassy rates, and refund protection."
          items={PRICING_FAQS}
          defaultOpenIndex={0}
        />
      </section>

      {/* Official Contact & Payment Verification (Anti-Fraud) Notice */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <OfficialVerificationNotice />
      </div>

      {/* Quote Form */}
      <section
        id="pricing-quote"
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <QuoteForm
          title="Get Your Exact Written Fee Breakdown"
          subtitle="Tell us your document type, issuing state, and destination country. We will reply with a line-by-line quote separating Government, HRD/Embassy, and service fees."
        />
      </section>

      {/* Disclaimer */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <DisclaimerBox />
      </div>
    </main>
  );
};
