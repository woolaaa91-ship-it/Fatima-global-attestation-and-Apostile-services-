import React from "react";
import {
  FileCheck2,
  Briefcase,
  Users,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  MessageCircle,
  ArrowRight,
  ChevronRight,
  Landmark,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { FAQAccordion } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";

interface SaudiVisaWakalaPageProps {
  onNavigate: (path: string) => void;
}

const SAUDI_VISA_TRACKS = [
  {
    icon: Briefcase,
    title: "Saudi Employment / Work Visa Documentation & Wakala",
    steps: [
      "Electronic Wakala (Power of Attorney) verification from Saudi employer via Enjaz/MOFA",
      "Degree / Diploma attestation via Issuing-State HRD → MEA → Saudi Cultural Attaché / QVP (Mosadaqa)",
      "Wafid (GAMCA) Medical fitness report + Regional Passport Office (RPO) PCC alignment",
      "Complete file readiness for Tasheer / VFS & Royal Saudi Embassy submission",
    ],
  },
  {
    icon: Users,
    title: "Saudi Family Residence & Family Visit Visa Documents",
    steps: [
      "Marriage Certificate & Birth Certificate attestation (Notary → State Home/SDM → MEA → Saudi Embassy)",
      "Certified Arabic translation where mandated by Saudi receiving authorities",
      "Alignment of spouse & children passport names with Saudi MOFA Invitation / Yellow Slip",
      "Safe Delhi desk coordination with stage-by-stage WhatsApp photo & video proof",
    ],
  },
];

const SAUDI_WAKALA_FAQS = [
  {
    question: "What is a Saudi Electronic Wakala?",
    answer:
      "A Wakala is an official electronic Power of Attorney issued by your Saudi sponsor/employer through the Saudi Ministry of Foreign Affairs (Enjaz / Visa portal) authorizing an approved Indian recruitment agency to process your employment visa stamping against a specific Visa Block Number.",
  },
  {
    question: "Can I use Delhi SDM instead of State HRD for a Saudi Work Visa degree?",
    answer:
      "No. For Saudi Arabia educational degree attestation (especially when required for Saudi Cultural Attaché / QVP / Embassy legalization), Issuing-State HRD verification on regular full-time university degrees is strictly required—Delhi SDM is not accepted for Saudi educational attestation.",
  },
  {
    question: "Does Fatima Global Attestation guarantee Saudi visa approval?",
    answer:
      "No. We are an independent private documentation consultancy—not the Royal Saudi Embassy, Tasheer, or a government body. We prepare, pre-audit, and coordinate accurate attestation and supporting documentation, while final visa issuance decisions rest exclusively with the Royal Embassy of Saudi Arabia.",
  },
];

export const SaudiVisaWakalaPage: React.FC<SaudiVisaWakalaPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200 py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <a
              href="/countries/saudi-arabia-attestation"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/countries/saudi-arabia-attestation");
              }}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Saudi Arabia Attestation
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span aria-current="page" className="text-[#0A192F] font-semibold shrink-0">
              Saudi Visa Stamping &amp; Wakala Support
            </span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-[#0A192F] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
              Royal Saudi Embassy New Delhi · Work &amp; Family Documentation
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-tight text-balance">
              Saudi Work Visa Stamping, Wakala Verification &amp; GCC Documentation Support
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              End-to-end New Delhi documentation coordination for Saudi Arabia employment and family visas—aligning Electronic Wakala verification, QVP (Mosadaqa), State HRD, MEA Attestation, RPO PCC, Wafid medical readiness, and Royal Saudi Embassy attestation.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={getWhatsAppUrl(
                  "Hi Fatima Global Attestation, I need assistance with Saudi Work / Family Visa documentation, Wakala / QVP, and Saudi Embassy Attestation. Please review my checklist."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-extrabold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Share Saudi Visa / Wakala Details on WhatsApp</span>
              </a>
              <a
                href="/countries/saudi-arabia-attestation"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/countries/saudi-arabia-attestation");
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm transition-colors"
              >
                <Landmark className="w-4 h-4 text-teal-300 shrink-0" aria-hidden="true" />
                <span>Full Saudi Attestation Rules</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        {/* Compliance & Biometrics Notice */}
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Important Compliance Notice:</strong> Mandatory Tasheer/VFS biometrics must always be given in person by the applicant where required, and final visa approval rests solely with the Royal Embassy of Saudi Arabia. Fatima Global Attestation coordinates accurate document pre-audits, State HRD/MEA/Embassy attestation, and file readiness.
          </p>
        </div>

        {/* 2 Core Tracks */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SAUDI_VISA_TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <article
                key={track.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0A192F] text-teal-300 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold font-display text-[#0A192F] leading-snug">
                    {track.title}
                  </h2>
                </div>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                  {track.steps.map((step) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>

        {/* Related Saudi & Gulf Pathways */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold font-display text-[#0A192F]">
            Related Saudi &amp; GCC Documentation Desks
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href="/guides/gulf-pcc-and-kuwait-visa-stamping-india"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/guides/gulf-pcc-and-kuwait-visa-stamping-india");
              }}
              className="rounded-xl bg-slate-50 hover:bg-teal-50/50 border border-slate-200 hover:border-[#0F766E] p-4 space-y-1.5 transition-colors"
            >
              <div className="flex items-center justify-between">
                <FileCheck2 className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-extrabold text-[#0A192F]">
                Gulf PCC &amp; Kuwait Visa Stamping
              </h3>
              <p className="text-xs text-slate-600">
                Ten-print Gulf PCC, RPO PCC &amp; Kuwait work/family visa stamping workflow.
              </p>
            </a>

            <a
              href="/services/saudi-arabia-death-claim"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services/saudi-arabia-death-claim");
              }}
              className="rounded-xl bg-slate-50 hover:bg-teal-50/50 border border-slate-200 hover:border-[#0F766E] p-4 space-y-1.5 transition-colors"
            >
              <div className="flex items-center justify-between">
                <ShieldCheck className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-extrabold text-[#0A192F]">
                Saudi Death Claim (Warisana &amp; Wakala)
              </h3>
              <p className="text-xs text-slate-600">
                Compassionate Shariah Wakala, Legal Heir &amp; GOSI compensation paperwork.
              </p>
            </a>

            <a
              href="/corporate-hr-services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/corporate-hr-services");
              }}
              className="rounded-xl bg-slate-50 hover:bg-teal-50/50 border border-slate-200 hover:border-[#0F766E] p-4 space-y-1.5 transition-colors"
            >
              <div className="flex items-center justify-between">
                <Briefcase className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-extrabold text-[#0A192F]">
                Corporate &amp; Recruiter Saudi QVP Batches
              </h3>
              <p className="text-xs text-slate-600">
                Consolidated tracking and bulk handling for Saudi healthcare &amp; IT recruiters.
              </p>
            </a>
          </div>
        </section>

        <section className="space-y-6">
          <FAQAccordion
            title="Saudi Visa Stamping &amp; Wakala FAQs"
            subtitle="Factual rules on Electronic Wakala, QVP, State HRD requirements, and Royal Saudi Embassy documentation."
            items={SAUDI_WAKALA_FAQS}
          />
          <p className="text-xs text-slate-500 text-center">
            Reviewed by <strong className="text-slate-700">{BUSINESS_CONFIG.founderName}</strong> ({BUSINESS_CONFIG.founderTitle}, Mayur Vihar Phase 1, New Delhi) · Last Verified: Dec 2026
          </p>
          <DisclaimerBox />
        </section>
      </main>
    </div>
  );
};

export default SaudiVisaWakalaPage;
