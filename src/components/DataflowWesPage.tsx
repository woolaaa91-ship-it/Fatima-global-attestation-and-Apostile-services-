import React from "react";
import {
  Stethoscope,
  GraduationCap,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  ChevronRight,
  Building2,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { FAQAccordion } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";

interface DataflowWesPageProps {
  onNavigate: (path: string) => void;
}

const GCC_REGULATORS = [
  {
    code: "DHA",
    name: "Dubai Health Authority (Dubai, UAE)",
    scope: "Doctors, Nurses, Pharmacists & Allied Health Professionals",
  },
  {
    code: "DOH / HAAD",
    name: "Department of Health (Abu Dhabi, UAE)",
    scope: "Primary Source Verification (PSV) for Abu Dhabi medical licensing",
  },
  {
    code: "MOHAP",
    name: "Ministry of Health & Prevention (UAE)",
    scope: "Sharjah, Ajman, Fujairah, RAK & Umm Al Quwain medical staff",
  },
  {
    code: "SCFHS",
    name: "Saudi Commission for Health Specialties",
    scope: "MumarisPlus & DataFlow PSV for Saudi Arabia healthcare jobs",
  },
  {
    code: "QCHP / DHP",
    name: "Department of Healthcare Professions (Qatar)",
    scope: "Qatar medical licensing & DataFlow credential verification",
  },
  {
    code: "OMSB / NHRA",
    name: "Oman Medical Specialty Board & NHRA Bahrain",
    scope: "Oman and Bahrain healthcare license PSV & HRD alignment",
  },
];

const UNIVERSITIES_COVERED = [
  "VTU (Visvesvaraya Technological University)",
  "Anna University (Chennai)",
  "JNTU Hyderabad / Kakinada / Anantapur",
  "University of Mumbai & SPPU (Pune University)",
  "University of Delhi (DU) & GGSIPU",
  "AKTU / UPTU & Lucknow University",
  "Osmania University & Andhra University",
  "Gujarat Technological University (GTU)",
  "Kerala, Calicut, MG & KUHS Health Universities",
  "RGUHS (Rajiv Gandhi University of Health Sciences)",
  "Panjab University & PTU",
  "West Bengal (MAKAUT / Calcutta University)",
];

const DATAFLOW_WES_FAQS = [
  {
    question: "Is DataFlow Primary Source Verification (PSV) the same as MEA / Embassy Attestation?",
    answer:
      "No—they are two separate requirements. DataFlow PSV verifies your degree, registration, and experience directly with your Indian university, nursing/medical council, and hospital for healthcare licensing (DHA, DOH, SCFHS, QCHP). Embassy/MOFA Attestation legalizes your physical certificate for employment visa stamping. Most GCC healthcare professionals need BOTH.",
  },
  {
    question: "How do university transcripts work for WES, IQAS, or ECE?",
    answer:
      "Credential evaluators like WES (Canada/USA) require official university transcripts issued directly by the university registrar—either digitally via an approved university portal or inside a university-sealed and registrar-stamped envelope sent directly to WES.",
  },
  {
    question: "Do I still need State HRD & MEA Attestation after completing DataFlow?",
    answer:
      "Yes, in most GCC countries. DataFlow clears your medical license eligibility, while UAE MOFA or Saudi Embassy + QVP attestation is separately required by labor/immigration authorities for issuing your work visa.",
  },
];

export const DataflowWesPage: React.FC<DataflowWesPageProps> = ({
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
              href="/services/degree-certificate-apostille"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services/degree-certificate-apostille");
              }}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Educational Services
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span aria-current="page" className="text-[#0A192F] font-semibold shrink-0">
              DataFlow PSV &amp; WES Transcripts
            </span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-[#0A192F] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
              Healthcare Licensing &amp; Academic Evaluation Documentation
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-tight text-balance">
              DataFlow PSV, WES &amp; Indian University Transcripts Assistance
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Structured documentation coordination for GCC healthcare professionals (DHA, DOH/HAAD, MOHAP, SCFHS, QCHP) and global immigrants needing WES / IQAS university transcripts alongside State HRD, MEA Apostille, and Embassy legalization.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={getWhatsAppUrl(
                  "Hi Fatima Global Attestation, I need guidance for DataFlow PSV / WES University Transcripts along with HRD & MEA Attestation. Please share the required checklist."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-extrabold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Check DataFlow / WES Document Readiness</span>
              </a>
              <a
                href="/corporate-hr-services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/corporate-hr-services");
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm transition-colors"
              >
                <Building2 className="w-4 h-4 text-teal-300 shrink-0" aria-hidden="true" />
                <span>Healthcare Recruiter Batch Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* GCC DataFlow Regulators */}
        <section className="space-y-5" aria-labelledby="dataflow-regulators-heading">
          <div className="max-w-3xl space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              <Stethoscope className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>GCC Healthcare Primary Source Verification</span>
            </div>
            <h2
              id="dataflow-regulators-heading"
              className="text-2xl sm:text-3xl font-extrabold font-display text-[#0A192F]"
            >
              Regulators &amp; Licensing Boards Supported
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GCC_REGULATORS.map((reg) => (
              <div
                key={reg.code}
                className="bg-white rounded-xl border border-slate-200 p-5 space-y-2"
              >
                <span className="text-xs font-mono font-extrabold text-[#0F766E]">
                  {reg.code}
                </span>
                <h3 className="text-base font-extrabold font-display text-[#0A192F]">
                  {reg.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {reg.scope}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* WES & University Transcripts */}
        <section
          aria-labelledby="wes-universities-heading"
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
        >
          <div className="max-w-3xl space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WES, IQAS, CES, ECE &amp; University Verification</span>
            </div>
            <h2
              id="wes-universities-heading"
              className="text-2xl sm:text-3xl font-extrabold font-display text-[#0A192F]"
            >
              Major Indian Universities Coordinated
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We guide applicants on document bundling—checking semester marksheets, degree certificates, registrar seals, and State HRD requirements so DataFlow, WES, and Embassy attestation run in the right sequence without delays.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 list-none m-0 p-0">
            {UNIVERSITIES_COVERED.map((uni) => (
              <li
                key={uni}
                className="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#0A192F]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                <span>{uni}</span>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs sm:text-sm">
            <a
              href="/guides/state-rac-hrd-directory"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/guides/state-rac-hrd-directory");
              }}
              className="inline-flex items-center gap-1.5 font-bold text-[#0F766E] hover:text-[#0A192F]"
            >
              <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View State-Wise HRD &amp; University Directory</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="/services/degree-certificate-apostille"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services/degree-certificate-apostille");
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-[#0A192F]"
            >
              <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
              <span>Need Degree Apostille or Gulf Embassy Attestation?</span>
            </a>
          </div>
        </section>

        <section className="space-y-6">
          <FAQAccordion
            title="DataFlow PSV &amp; WES Transcript FAQs"
            subtitle="Clear distinction between licensing verification (DataFlow/WES) and diplomatic legalization (HRD/MEA/Embassy)."
            items={DATAFLOW_WES_FAQS}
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

export default DataflowWesPage;
