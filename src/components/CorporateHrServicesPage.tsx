import React, { useState } from "react";
import {
  Building2,
  Users,
  Stethoscope,
  Cpu,
  CheckCircle2,
  ClipboardList,
  MessageCircle,
  Phone,
  Mail,
  ShieldCheck,
  FileCheck2,
  ArrowRight,
  ChevronRight,
  Copy,
  Check,
  Clock,
  Lock,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
} from "../utils/countryRestrictions";
import { DisclaimerBox } from "./DisclaimerBox";
import { FAQAccordion } from "./FAQAccordion";

interface CorporateHrServicesPageProps {
  onNavigate: (path: string) => void;
}

const CORRIDOR_OPTIONS = [
  "Germany APS / ZAB & Visa",
  "Saudi QVP / Embassy / MOFA",
  "UAE MOFA & MOHRE",
  "Qatar / Kuwait Embassy & MOFA",
  "Hague MEA Apostille (120+ Countries, incl. Oman & Bahrain)",
  "Commercial / Chamber of Commerce",
] as const;

const INDUSTRY_DESKS = [
  {
    icon: Users,
    title: "Corporate HR & Global Mobility Teams",
    summary:
      "End-to-end degree, marriage, birth, and employment document legalization for relocating employees and dependent families—managed under one dedicated account coordinator.",
    deliverables: [
      "Pre-submission scan audit across entire employee batches",
      "Consolidated Excel & live FGA tracking dashboard links",
      "GST-compliant corporate invoicing and milestone receipts",
    ],
  },
  {
    icon: Cpu,
    title: "IT Companies & Engineering Consultancies",
    summary:
      "High-volume on-site deployment documentation for Europe (Germany, Netherlands, France, Spain, Italy), UK, USA, and Middle East client projects with tight project start dates.",
    deliverables: [
      "Germany APS, ZAB & Schengen Hague Apostille batch filing",
      "Fast-track Delhi SDM + MEA (2–3 working days) when accepted",
      "Direct return dispatch to corporate campuses or employee homes",
    ],
  },
  {
    icon: Stethoscope,
    title: "Healthcare & Nursing Recruiters",
    summary:
      "Specialized processing for doctors, nurses, pharmacists, and allied health professionals heading to Saudi Arabia, UAE, Qatar, Germany, UK, and Ireland.",
    deliverables: [
      "Saudi QVP (Qiwa / Mosadaqa) & Cultural Attaché coordination",
      "State HRD, Nursing Council & university verification tracking",
      "Photo & video proof at HRD, MEA, and Embassy stages on WhatsApp",
    ],
  },
];

const BATCH_CORRIDORS = [
  {
    title: "Germany APS / Consular & Schengen Apostille",
    detail:
      "Germany APS / ZAB verification guidance and certified German translations (Germany does not accept Indian MEA Apostille under HCCH Art. 12), plus batch MEA QR Apostille for other Schengen destinations (Italy, France, Netherlands, Spain, Poland).",
  },
  {
    title: "Saudi QVP & Royal Embassy Attestation",
    detail:
      "Structured batch coordination for Saudi Qualification Verification Program (QVP), Cultural Attaché, Chamber of Commerce, and Embassy stamping.",
  },
  {
    title: "UAE MOFA & Gulf Embassy Chains",
    detail:
      "Complete HRD/SDM → MEA → UAE Embassy (New Delhi) → UAE MOFA (Dubai/Abu Dhabi) pipeline for corporate employee onboarding across the GCC.",
  },
  {
    title: "Commercial & Corporate Expansion Docs",
    detail:
      "Chamber of Commerce, MEA, and Embassy legalization for Board Resolutions, Power of Attorney, Certificates of Incorporation, and Export Invoices.",
  },
];

const CORPORATE_HR_FAQS = [
  {
    question: "How does consolidated tracking work for bulk employee batches?",
    answer:
      "Every employee file in your batch receives an individual FGA Tracking ID alongside a single master batch sheet shared with your HR SPOC. Your team also receives real-time WhatsApp photo and video proof at every major milestone (HRD, MEA, and Embassy).",
  },
  {
    question: "Can you process Germany APS, Saudi QVP, and UAE MOFA together for different employees?",
    answer:
      "Yes. Our New Delhi desk separates each batch by destination treaty and pre-authentication requirement—routing Hague destinations through MEA Apostille and Gulf/non-Hague destinations through the exact Embassy and MOFA chain.",
  },
  {
    question: "Do we get one dedicated point of contact instead of calling multiple agents?",
    answer:
      "Yes. Every corporate HR and recruitment account is assigned one dedicated coordinator at our Mayur Vihar Phase 1, New Delhi desk for pre-audit checks, courier intake, status escalation, and billing.",
  },
  {
    question: "How are original employee certificates kept safe during bulk handling?",
    answer:
      "Each employee's certificates are placed inside an individual barcoded waterproof sleeve upon CCTV-logged intake, stored overnight inside our locked steel vault in New Delhi, and returned via insured BlueDart, DTDC, or DHL courier.",
  },
];

export const CorporateHrServicesPage: React.FC<CorporateHrServicesPageProps> = ({
  onNavigate,
}) => {
  const [companyName, setCompanyName] = useState("");
  const [hrName, setHrName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [batchSize, setBatchSize] = useState("5–15 Employees");
  const [selectedCorridors, setSelectedCorridors] = useState<string[]>([
    "UAE MOFA & MOHRE",
  ]);
  const [targetTimeline, setTargetTimeline] = useState("Standard (1–2 Weeks)");
  const [notes, setNotes] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const toggleCorridor = (corridor: string) => {
    setSelectedCorridors((prev) =>
      prev.includes(corridor)
        ? prev.filter((item) => item !== corridor)
        : [...prev, corridor]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedCompany = companyName.trim();
    const trimmedName = hrName.trim();
    const trimmedEmail = workEmail.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedCompany || !trimmedName) {
      setErrorMessage("Please enter your company name and HR contact name.");
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid work email address.");
      return;
    }
    if (!trimmedPhone || trimmedPhone.replace(/\D/g, "").length < 8) {
      setErrorMessage("Please enter a valid phone or WhatsApp number.");
      return;
    }
    if (selectedCorridors.length === 0) {
      setErrorMessage("Please select at least one destination corridor.");
      return;
    }
    if (
      isBlockedDestinationQuery(trimmedCompany) ||
      isBlockedDestinationQuery(notes)
    ) {
      setErrorMessage(BLOCKED_DESTINATION_MESSAGE);
      return;
    }

    setErrorMessage(null);
    const brief = [
      "Corporate / B2B HR Batch Attestation Enquiry",
      `Company: ${trimmedCompany}`,
      `HR Contact: ${trimmedName}`,
      `Work Email: ${trimmedEmail}`,
      `Phone / WhatsApp: ${trimmedPhone}`,
      `Estimated Batch Size: ${batchSize}`,
      `Target Corridors: ${selectedCorridors.join(", ")}`,
      `Timeline: ${targetTimeline}`,
      notes.trim() ? `Notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    setSubmittedBrief(brief);
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief || typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  };

  const corporateWhatsAppUrl = getWhatsAppUrl(
    submittedBrief ||
      "Hi Fatima Global Attestation, I am reaching out from our HR / Recruitment team regarding bulk employee document attestation (Germany APS / Saudi QVP / UAE MOFA). Please share corporate batch terms."
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Breadcrumb Bar */}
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
            <span aria-current="page" className="text-[#0A192F] font-semibold shrink-0">
              Corporate &amp; B2B HR Services
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-[#0A192F] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
                Corporate Mobility &amp; Bulk Recruitment Desk · New Delhi
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-tight text-balance">
                Corporate &amp; B2B HR Document Attestation Services
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Bulk employee attestation for HR teams, IT companies, and healthcare recruiters. We handle batch processing for{" "}
                <strong className="text-white">Germany APS, Saudi QVP, UAE MOFA</strong>, and more—with{" "}
                <strong className="text-white">one point of contact</strong> and{" "}
                <strong className="text-white">consolidated tracking</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#hr-batch-enquiry"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#0F766E] hover:bg-teal-600 text-white font-bold text-sm transition-colors"
                >
                  <ClipboardList className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Request HR Batch Proposal</span>
                </a>
                <a
                  href={corporateWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-extrabold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Corporate HR Desk</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-slate-900/90 border border-slate-700/80 p-6 space-y-4">
                <h2 className="text-base font-extrabold font-display text-white">
                  Built for High-Volume HR &amp; Mobility Operations
                </h2>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-white">Single Point of Contact (SPOC):</strong>{" "}
                      One dedicated Delhi coordinator for intake audits, escalations, and batch dispatch.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-white">Consolidated Batch Tracking:</strong>{" "}
                      Individual employee FGA IDs rolled into one master milestone sheet for HR visibility.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-white">Photo &amp; Video Proof at Every Stage:</strong>{" "}
                      Real-time WhatsApp visual confirmation at HRD, MEA, and Embassy completion.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Lock className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-white">Strict Data &amp; Document Confidentiality:</strong>{" "}
                      CCTV-logged unboxing, individual rigid sleeves, and locked Delhi vault storage.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* Industry Desks */}
        <section aria-labelledby="hr-industries-heading" className="space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              Dedicated Sector Workflows
            </p>
            <h2
              id="hr-industries-heading"
              className="text-2xl sm:text-3xl font-extrabold font-display text-[#0A192F] tracking-tight"
            >
              Who Uses Our Corporate &amp; B2B HR Desk
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {INDUSTRY_DESKS.map((desk) => {
              const Icon = desk.icon;
              return (
                <article
                  key={desk.title}
                  className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0A192F] text-teal-300 flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-extrabold font-display text-[#0A192F]">
                      {desk.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {desk.summary}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-3 border-t border-slate-100 text-xs text-slate-700">
                    {desk.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* Key Corridors */}
        <section
          aria-labelledby="batch-corridors-heading"
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
        >
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              Multi-Country Batch Processing
            </p>
            <h2
              id="batch-corridors-heading"
              className="text-2xl sm:text-3xl font-extrabold font-display text-[#0A192F] tracking-tight"
            >
              Corridors We Handle at Scale
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BATCH_CORRIDORS.map((corridor) => (
              <div
                key={corridor.title}
                className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-extrabold font-display text-[#0A192F]">
                    {corridor.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {corridor.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive HR Batch Enquiry Form */}
        <section
          id="hr-batch-enquiry"
          aria-labelledby="hr-batch-form-heading"
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 lg:p-10 scroll-mt-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                Direct Corporate Onboarding
              </p>
              <h2
                id="hr-batch-form-heading"
                className="text-2xl sm:text-3xl font-extrabold font-display text-[#0A192F] tracking-tight"
              >
                Request a Consolidated HR Batch Quote &amp; SLA
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Share your employee headcount, target destination countries, and joining timelines. Our Mayur Vihar Phase 1, New Delhi corporate coordinator will respond with itemized government + service fee slabs and a batch processing schedule.
              </p>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 text-xs sm:text-sm text-slate-700">
                <div className="flex items-center gap-2 font-bold text-[#0A192F]">
                  <Clock className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                  <span>Same-Day Corporate Response (Mon–Sat, 9:30 AM – 6:30 PM IST)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${BUSINESS_CONFIG.telPhone}`}
                    className="font-semibold text-[#0A192F] hover:text-[#0F766E]"
                  >
                    {BUSINESS_CONFIG.displayPhone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}?subject=Corporate%20HR%20Batch%20Attestation%20Enquiry`}
                    className="font-semibold text-[#0A192F] hover:text-[#0F766E] break-all"
                  >
                    {BUSINESS_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                <a
                  href="/b2b-partners"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/b2b-partners");
                  }}
                  className="inline-flex items-center gap-1 font-bold text-[#0F766E] hover:text-[#0A192F]"
                >
                  <span>Are you a Visa / Travel Agency? View White-Label B2B Desk</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="/about-us#what-we-do-not-do"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/about-us#what-we-do-not-do");
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-[#0A192F]"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
                  <span>Read our Compliance Boundaries</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl bg-slate-50 border border-slate-200 p-5 sm:p-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="hr-company"
                      className="block text-xs font-bold text-[#0A192F] mb-1.5"
                    >
                      Company / Organization Name *
                    </label>
                    <input
                      id="hr-company"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g., Infosys / Apollo Recruitment"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="hr-name"
                      className="block text-xs font-bold text-[#0A192F] mb-1.5"
                    >
                      HR / Mobility Contact Name *
                    </label>
                    <input
                      id="hr-name"
                      type="text"
                      required
                      value={hrName}
                      onChange={(e) => setHrName(e.target.value)}
                      placeholder="Full Name & Designation"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="hr-email"
                      className="block text-xs font-bold text-[#0A192F] mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="hr-email"
                      type="email"
                      required
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="hr@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="hr-phone"
                      className="block text-xs font-bold text-[#0A192F] mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="hr-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="hr-batch-size"
                      className="block text-xs font-bold text-[#0A192F] mb-1.5"
                    >
                      Estimated Monthly / Batch Volume
                    </label>
                    <select
                      id="hr-batch-size"
                      value={batchSize}
                      onChange={(e) => setBatchSize(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E]"
                    >
                      <option value="2–5 Employees">2–5 Employees</option>
                      <option value="5–15 Employees">5–15 Employees</option>
                      <option value="15–50 Employees">15–50 Employees</option>
                      <option value="50+ Employees / Ongoing Retainer">
                        50+ Employees / Ongoing Retainer
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="hr-timeline"
                      className="block text-xs font-bold text-[#0A192F] mb-1.5"
                    >
                      Target Turnaround
                    </label>
                    <select
                      id="hr-timeline"
                      value={targetTimeline}
                      onChange={(e) => setTargetTimeline(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E]"
                    >
                      <option value="Urgent / Fast-Track (Deadline Within 7 Days)">
                        Urgent / Fast-Track (Deadline Within 7 Days)
                      </option>
                      <option value="Standard (1–2 Weeks)">Standard (1–2 Weeks)</option>
                      <option value="Ongoing Monthly Pipeline">
                        Ongoing Monthly Pipeline
                      </option>
                    </select>
                  </div>
                </div>

                <fieldset className="space-y-2">
                  <legend className="text-xs font-bold text-[#0A192F]">
                    Required Attestation Corridors *
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {CORRIDOR_OPTIONS.map((corridor) => {
                      const checked = selectedCorridors.includes(corridor);
                      return (
                        <label
                          key={corridor}
                          className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                            checked
                              ? "bg-teal-50 border-[#0F766E] text-[#0A192F]"
                              : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCorridor(corridor)}
                            className="w-4 h-4 rounded border-slate-300 text-[#0F766E] focus:ring-[#0F766E]"
                          />
                          <span>{corridor}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="hr-notes"
                    className="block text-xs font-bold text-[#0A192F] mb-1.5"
                  >
                    Batch Notes (Optional)
                  </label>
                  <textarea
                    id="hr-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mention document types (Degrees, PCC, Marriage, Commercial), issuing states, or joining dates..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E]"
                  />
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
                  >
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#0A192F] hover:bg-slate-800 text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  <Building2 className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                  <span>Prepare HR Batch Brief &amp; Connect with Delhi Desk</span>
                </button>

                {submittedBrief && (
                  <div
                    role="status"
                    className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-extrabold text-emerald-950">
                          HR Batch Brief Ready — Dispatch Directly to Our Delhi Desk
                        </p>
                        <p className="text-xs text-emerald-900 mt-0.5">
                          Send via WhatsApp for immediate coordinator assignment, or email/copy the structured brief for internal procurement approval.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={getWhatsAppUrl(submittedBrief)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-xs font-extrabold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Send Brief on WhatsApp</span>
                      </a>
                      <a
                        href={`mailto:${BUSINESS_CONFIG.email}?subject=${encodeURIComponent(
                          `Corporate HR Batch Enquiry — ${companyName.trim()}`
                        )}&body=${encodeURIComponent(submittedBrief)}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-[#0A192F] text-xs font-bold transition-colors"
                      >
                        <Mail className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                        <span>Open in Email</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                      >
                        {copiedBrief ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy Brief</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* FAQs + Independent Consultancy Disclaimer */}
        <section className="space-y-6" aria-label="Corporate HR Attestation FAQs">
          <FAQAccordion
            title="Corporate &amp; B2B HR Batch Attestation FAQs"
            subtitle="Answers on consolidated tracking, Germany APS / Saudi QVP / UAE MOFA batches, single point of contact, and original document security."
            items={CORPORATE_HR_FAQS}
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

export default CorporateHrServicesPage;
