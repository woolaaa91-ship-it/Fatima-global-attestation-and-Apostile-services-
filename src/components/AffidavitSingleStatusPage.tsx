import React from "react";
import {
  Scale,
  Stamp,
  FileSignature,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  FileText,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { FAQAccordion } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";

interface AffidavitSingleStatusPageProps {
  onNavigate: (path: string) => void;
}

const AFFIDAVIT_SERVICES = [
  {
    icon: FileSignature,
    title: "Single Status / Bachelorhood / Unmarried Certificate",
    route: "Drafting on Stamp Paper → First-Class Magistrate / SDM → MEA Apostille / Embassy",
    detail:
      "Required by foreign civil registrars (Europe, UK, UAE, Thailand, Philippines, Australia) when an Indian citizen plans to marry abroad. Also known as Certificate of No Impediment (CNI) or CENOMAR equivalent.",
  },
  {
    icon: Scale,
    title: "Name & DOB Mismatch ('One & Same Person') Affidavit",
    route: "Notary / First-Class Magistrate → SDM Verification → MEA Apostille / Embassy",
    detail:
      "Resolves initials, middle-name omissions, or father's name spelling differences between your University Degree, Birth Certificate, and Indian Passport before visa filing.",
  },
  {
    icon: Stamp,
    title: "Gazetted Officer & First-Class Magistrate Attestation",
    route: "Document Verification → Gazetted / Judicial Magistrate Counter-Sign → SDM / MEA",
    detail:
      "Structured pre-authentication support for sworn affidavits, sponsorship declarations, child travel consent letters, and certified personal statements required by overseas authorities.",
  },
];

const AFFIDAVIT_FAQS = [
  {
    question: "Does India issue a central government 'Single Status Certificate'?",
    answer:
      "India does not have a single national unmarried registry. Instead, foreign embassies and registrars accept a sworn Single Status / Bachelorhood Affidavit executed on non-judicial stamp paper, attested by a Sub-Divisional Magistrate (SDM) or First-Class Judicial Magistrate, and authenticated with an MEA Apostille (for Hague countries) or Embassy stamp (for Non-Hague countries).",
  },
  {
    question: "How long is an apostilled Single Status Certificate valid abroad?",
    answer:
      "While an MEA Apostille itself does not carry an expiry date, most European and international marriage registrars require the underlying Single Status Affidavit to be issued within the last 3 to 6 months prior to your wedding date.",
  },
  {
    question: "What documents are needed for a Single Status / Unmarried Affidavit?",
    answer:
      "Typically you need a clear copy of your Indian Passport, Aadhaar/Address proof, Birth Certificate, parents' names, and (if previously married) a certified Family Court Divorce Decree or Spouse Death Certificate.",
  },
];

export const AffidavitSingleStatusPage: React.FC<
  AffidavitSingleStatusPageProps
> = ({ onNavigate }) => {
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
              href="/services/notary-public"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services/notary-public");
              }}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Notary &amp; SDM Services
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span aria-current="page" className="text-[#0A192F] font-semibold shrink-0">
              Single Status, Affidavits &amp; Magistrate Attestation
            </span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-[#0A192F] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
              Foreign Marriage, Name Mismatch &amp; Sworn Legal Declarations
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-tight text-balance">
              Single Status Certificate, Affidavit Drafting, Gazetted Officer &amp; Magistrate Attestation
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Complete New Delhi coordination for Single Status / Bachelorhood Affidavits, One-and-Same-Person name mismatch affidavits, Gazetted Officer verification, First-Class Magistrate / SDM authentication, and final MEA Apostille or Embassy Legalization.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={getWhatsAppUrl(
                  "Hi Fatima Global Attestation, I need help with a Single Status / Name-Mismatch Affidavit and SDM / First-Class Magistrate + MEA Apostille. Please share exact requirements."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-extrabold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Discuss Affidavit Format on WhatsApp</span>
              </a>
              <a
                href="/downloads"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/downloads");
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm transition-colors"
              >
                <FileText className="w-4 h-4 text-teal-300 shrink-0" aria-hidden="true" />
                <span>View Printable Single Status Specimen</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* 3 Core Services */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {AFFIDAVIT_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0A192F] text-teal-300 flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-extrabold font-display text-[#0A192F]">
                    {item.title}
                  </h2>
                  <p className="text-xs font-bold text-[#0F766E]">{item.route}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </section>

        {/* Checklist Strip */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              Pre-Execution Checklist
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display text-[#0A192F]">
              Documents Usually Required Before Swearing an Affidavit
            </h2>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none m-0 p-0 text-sm text-slate-700">
            {[
              "Clear Front & Back Copy of Indian Passport (valid)",
              "Aadhaar Card or Indian Address Proof matching Affidavit wording",
              "Birth Certificate or 10th Marksheet (for exact DOB & Parent Names)",
              "Certified Divorce Decree / Death Certificate (only if previously married)",
              "Foreign Civil Registrar / Embassy email confirming exact required wording",
              "Recent Passport-Size Photographs (where requested by Magistrate / SDM)",
            ].map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-200 p-3.5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm">
            <a
              href="/downloads"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/downloads");
              }}
              className="inline-flex items-center gap-1.5 font-bold text-[#0F766E] hover:text-[#0A192F]"
            >
              <span>Open Printable Single Status Specimen</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="/book-pickup"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/book-pickup");
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-[#0A192F]"
            >
              <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
              <span>Schedule Doorstep Pickup for Completed Affidavit</span>
            </a>
          </div>
        </section>

        <section className="space-y-6">
          <FAQAccordion
            title="Single Status, Affidavit &amp; Magistrate Attestation FAQs"
            subtitle="Practical rules for executing sworn affidavits and getting MEA Apostille or Embassy Legalization accepted abroad."
            items={AFFIDAVIT_FAQS}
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

export default AffidavitSingleStatusPage;
