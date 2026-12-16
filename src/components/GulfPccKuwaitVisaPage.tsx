import React, { useState } from "react";
import {
  ShieldCheck,
  FileCheck2,
  Fingerprint,
  Clock,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  GULF_PCC_FROM_INDIA_MATRIX,
  KUWAIT_VISA_STAMPING_STEPS,
  KUWAIT_VISA_CHECKLIST_TABLE,
  GULF_PCC_KUWAIT_VISA_FAQS,
} from "../data/gulfPccKuwaitVisa";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { ResponsiveComparisonTable } from "./ResponsiveComparisonTable";
import { RequiredDocumentsAndHolidayNotice } from "./RequiredDocumentsAndHolidayNotice";
import { FAQAccordion } from "./FAQAccordion";
import { QuoteForm } from "./QuoteForm";
import { DisclaimerBox } from "./DisclaimerBox";

interface GulfPccKuwaitVisaPageProps {
  onNavigate: (path: string) => void;
}

type FocusSection = "all" | "gulf-pcc" | "kuwait-visa";

export const GulfPccKuwaitVisaPage: React.FC<GulfPccKuwaitVisaPageProps> = ({
  onNavigate,
}) => {
  const [activeFocus, setActiveFocus] = useState<FocusSection>("all");

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="bg-[#0A192F] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-teal-300">
              <span>GCC Good Conduct &amp; Kuwait Visa Guide</span>
              <span aria-hidden="true">·</span>
              <span>UAE · Saudi Arabia · Qatar · Kuwait · Oman</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight font-display leading-tight [text-wrap:balance]">
              Gulf PCC from India (UAE, Saudi, Qatar, Kuwait, Oman) &amp; Kuwait
              Visa Stamping Guide
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Step-by-step documentation roadmap for two high-stakes processes:
              (1) obtaining a UAE, Saudi, Qatar, Kuwait, or Oman Police
              Clearance Certificate from India using an MEA &amp; Embassy
              attested Ten-Print Fingerprint Card, and (2) completing Kuwait
              Work or Family Visa Stamping with Wafid medical and RPO PCC.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl(
                  `Hello ${BUSINESS_CONFIG.shortName}, I need assistance with Gulf PCC (fingerprint attestation) or Kuwait Visa Stamping documentation from India.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0F766E] hover:bg-teal-700 text-white text-sm font-bold text-center leading-snug whitespace-normal sm:whitespace-nowrap transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Discuss Gulf PCC / Kuwait Visa on WhatsApp</span>
              </a>
              <a
                href="/countries/kuwait-attestation"
                onClick={(e) => handleLink(e, "/countries/kuwait-attestation")}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg border border-slate-600 hover:border-slate-400 text-slate-200 hover:text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Kuwait Embassy Attestation</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
        {/* Interactive Section Focus Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-white border border-slate-200">
          <p className="text-xs sm:text-sm font-semibold text-slate-600">
            Jump directly to your workflow:
          </p>
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
            role="tablist"
            aria-label="Filter guide section"
          >
            {(
              [
                { id: "all", label: "Show Full Guide" },
                { id: "gulf-pcc", label: "Gulf PCC from India" },
                { id: "kuwait-visa", label: "Kuwait Visa Stamping" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFocus === tab.id}
                onClick={() => setActiveFocus(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  activeFocus === tab.id
                    ? "bg-white text-[#0A192F] shadow-2xs"
                    : "text-slate-600 hover:text-[#0A192F]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* PART A: Gulf PCC from India */}
        {(activeFocus === "all" || activeFocus === "gulf-pcc") && (
          <section className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
                <Fingerprint className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Part 01 · Former Gulf Residents Applying from India</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display">
                How to Get a UAE, Saudi, Qatar, Kuwait, or Oman PCC from India
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                If you previously lived or worked in a GCC nation for 6+ months
                and are now applying from India for Canada PR (IRCC), UK,
                Europe, Australia, or a new Gulf job, you cannot visit a Gulf
                police station in person. Instead, your{" "}
                <strong className="text-[#0A192F]">
                  Ten-Print Fingerprint Card
                </strong>{" "}
                taken in India must be legally attested through MEA New Delhi
                and the respective Gulf Embassy (or MEA Apostille for Oman)
                before portal submission.
              </p>
            </div>

            <ResponsiveComparisonTable
              caption="Gulf PCC from India Country-by-Country Procedure"
              columns={[
                { header: "Gulf Country" },
                { header: "Issuing Authority & Portal" },
                { header: "Fingerprint Card Legalization Chain" },
                { header: "Supporting Documents & Timeline" },
              ]}
              rows={GULF_PCC_FROM_INDIA_MATRIX.map((row, idx) => ({
                id: `gulf-pcc-${idx}`,
                title: row.country,
                mobileSummary: row.typicalTimeline,
                cells: [
                  { content: `${row.authority} — ${row.channel}` },
                  { content: row.fingerprintAttestation },
                  {
                    content: `${row.requiredDocs} (Typical: ${row.typicalTimeline})`,
                  },
                ],
              }))}
            />

            {/* Indian PCC for Travelling TO Gulf */}
            <div className="p-5 sm:p-6 rounded-xl bg-white border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-[#0A192F]">
                <ShieldCheck className="w-5 h-5 text-[#0F766E] shrink-0" aria-hidden="true" />
                <h3 className="text-base sm:text-lg font-extrabold font-display">
                  Travelling TO a Gulf Country? You Need an Indian RPO / PSK PCC
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                For Indian citizens moving to Kuwait, Qatar, Saudi Arabia, or
                UAE, apply online on the official{" "}
                <a
                  href="https://www.passportindia.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0F766E] hover:underline inline-flex items-center gap-1"
                >
                  <span>Passport Seva portal (passportindia.gov.in)</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{" "}
                (official government fee ₹750). Once issued by the Regional
                Passport Office (RPO), get the original RPO PCC attested by MEA
                and the destination Embassy when required for visa stamping.
              </p>
              <div className="flex flex-wrap gap-3 text-xs font-semibold pt-1">
                <a
                  href="/services/pcc-apostille"
                  onClick={(e) => handleLink(e, "/services/pcc-apostille")}
                  className="inline-flex items-center gap-1 text-[#0F766E] hover:underline"
                >
                  <span>PCC Apostille &amp; Attestation Service</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <a
                  href="/documents/fingerprint-card-police-verified-apostille"
                  onClick={(e) =>
                    handleLink(
                      e,
                      "/documents/fingerprint-card-police-verified-apostille"
                    )
                  }
                  className="inline-flex items-center gap-1 text-[#0F766E] hover:underline"
                >
                  <span>Fingerprint Card Attestation &amp; Apostille</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        )}

        {/* PART B: Kuwait Visa Stamping from India */}
        {(activeFocus === "all" || activeFocus === "kuwait-visa") && (
          <section className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
                <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Part 02 · Kuwait Embassy New Delhi &amp; Mumbai Consulate</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display">
                Kuwait Visa Stamping in India: Step-by-Step Procedure &amp;
                Checklist
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                Kuwait work and residence visas require strict sequencing between
                your{" "}
                <strong className="text-[#0A192F]">
                  Wafid (GAMCA) Medical Report
                </strong>
                ,{" "}
                <strong className="text-[#0A192F]">
                  Regional Passport Office (RPO) PCC
                </strong>
                , and{" "}
                <strong className="text-[#0A192F]">
                  MEA + Kuwait Embassy Attestation
                </strong>{" "}
                so nothing expires inside the 60-day medical validity window.
              </p>
            </div>

            {/* 5-Step Sequence */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {KUWAIT_VISA_STAMPING_STEPS.map((item) => (
                <article
                  key={item.step}
                  className="p-5 rounded-xl bg-white border border-slate-200 space-y-2"
                >
                  <h3 className="text-sm font-extrabold text-[#0A192F]">
                    {item.step}
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {item.detail}
                  </p>
                </article>
              ))}
              <article className="p-5 rounded-xl bg-[#0A192F] text-white space-y-2">
                <div className="flex items-center gap-2 text-teal-300 text-xs font-bold">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Typical Embassy Processing Window</span>
                </div>
                <p className="text-xl font-extrabold font-display tabular-nums">
                  4–10 Working Days
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Counted Monday–Friday after complete file submission (Original
                  Visa + FIT Wafid Medical + MEA &amp; Kuwait Embassy attested
                  RPO PCC), excluding Embassy holidays.
                </p>
              </article>
            </div>

            {/* Checklist Table */}
            <ResponsiveComparisonTable
              caption="Kuwait Visa Stamping Mandatory Document Checklist"
              columns={[
                { header: "Document / Requirement" },
                { header: "Official Verification Rule" },
                { header: "Who Needs It" },
              ]}
              rows={KUWAIT_VISA_CHECKLIST_TABLE.map((row, idx) => ({
                id: `kuwait-chk-${idx}`,
                title: row.item,
                mobileSummary: row.appliesTo,
                cells: [
                  { content: row.requirement },
                  { content: row.appliesTo },
                ],
              }))}
            />

            {/* High-Impact Timing Warning */}
            <div className="p-5 rounded-xl bg-amber-50/70 border border-amber-200 flex items-start gap-3">
              <AlertCircle
                className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1 text-xs sm:text-sm text-amber-950">
                <p className="font-bold">
                  Critical Timing Advice: Don't Let Your 60-Day Wafid Medical
                  Expire
                </p>
                <p className="leading-relaxed text-amber-950/90">
                  Apply for your RPO PCC on{" "}
                  <a
                    href="https://www.passportindia.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline"
                  >
                    passportindia.gov.in
                  </a>{" "}
                  and book your{" "}
                  <a
                    href="https://wafid.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline"
                  >
                    Wafid medical
                  </a>{" "}
                  only once your Kuwait visa number is ready—so your FIT medical
                  report stays well inside its 60-day validity window while MEA
                  and Kuwait Embassy PCC attestation is completed.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Helpful Related Pages */}
        <section className="p-5 sm:p-6 rounded-xl bg-white border border-slate-200 space-y-3">
          <h2 className="text-lg font-extrabold text-[#0A192F] font-display">
            Related Gulf &amp; Treaty Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
            <a
              href="/countries/uae-mofa-attestation"
              onClick={(e) => handleLink(e, "/countries/uae-mofa-attestation")}
              className="p-3.5 rounded-lg border border-slate-200 hover:border-[#0F766E] transition-colors flex items-center justify-between gap-2 font-semibold text-[#0A192F]"
            >
              <span>UAE Embassy &amp; MOFA Attestation</span>
              <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0" />
            </a>
            <a
              href="/countries/saudi-arabia-attestation"
              onClick={(e) =>
                handleLink(e, "/countries/saudi-arabia-attestation")
              }
              className="p-3.5 rounded-lg border border-slate-200 hover:border-[#0F766E] transition-colors flex items-center justify-between gap-2 font-semibold text-[#0A192F]"
            >
              <span>Saudi Arabia Mosadaqa &amp; QVP</span>
              <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0" />
            </a>
            <a
              href="/guides/hague-convention-apostille-countries-list"
              onClick={(e) =>
                handleLink(e, "/guides/hague-convention-apostille-countries-list")
              }
              className="p-3.5 rounded-lg border border-slate-200 hover:border-[#0F766E] transition-colors flex items-center justify-between gap-2 font-semibold text-[#0A192F]"
            >
              <span>Hague vs. Non-Hague Countries List</span>
              <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0" />
            </a>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
            <span>
              All PCC &amp; embassy steps are handled transparently with live
              tracking updates from pickup to doorstep return.
            </span>
          </div>
        </section>

        <RequiredDocumentsAndHolidayNotice
          variant="personal"
          onNavigate={onNavigate}
          contextLabel="Gulf PCC Fingerprint Attestation & Kuwait Visa Documentation"
        />

        {/* FAQs */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display">
            Gulf PCC &amp; Kuwait Visa Stamping — FAQs
          </h2>
          <FAQAccordion
            items={GULF_PCC_KUWAIT_VISA_FAQS.map((f) => ({
              question: f.question,
              answer: f.answer,
            }))}
          />
        </section>

        <QuoteForm />
        <DisclaimerBox />
      </div>
    </div>
  );
};
