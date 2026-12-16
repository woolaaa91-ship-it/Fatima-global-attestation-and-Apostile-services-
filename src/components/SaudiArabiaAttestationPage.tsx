import React, { useEffect, useState } from "react";
import {
  ChevronRight,
  Phone,
  GraduationCap,
  FileText,
  Briefcase,
  Check,
  ArrowRight,
  AlertTriangle,
  ExternalLink,
} from "lucide-react";
import { ContentCard } from "./PageLayout";
import { DisclaimerBox } from "./DisclaimerBox";
import { FAQAccordion, FAQItem } from "./FAQAccordion";
import { RequiredDocumentsAndHolidayNotice } from "./RequiredDocumentsAndHolidayNotice";
import { ResponsiveComparisonTable } from "./ResponsiveComparisonTable";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { DirectWhatsAppConsultationBox } from "./DirectWhatsAppConsultationBox";
import { LiveActivityBadge } from "./LiveActivityBadge";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { applyRouteSEO } from "../utils/seo";
import { TECHNICAL_SERVICE_COUNTRY_FAQS } from "../data/consultantFaqs";
import { getCountryBySlug } from "../data/countryDirectory";
import { getCountryMasterProfile } from "../data/countryMasterProfiles";
import {
  CountryQuickFactTable,
  CountryVisaPurposeLinks,
  CountryRecentActivityCard,
  CountryAuthorityGrid,
  CountryFeesTimelineCard,
  CountryOnlineVerificationBox,
  CountryStoryAndGlobalCta,
} from "./CountryMasterSections";

interface SaudiArabiaAttestationPageProps {
  onNavigate?: (path: string) => void;
}

const SAUDI_PROCESS_STEPS = [
  {
    step: 1,
    title: "State HRD Verification",
    authority: "Issuing State HRD / State Home / Chamber",
    description:
      "Mandatory for educational degrees from your university's state (Delhi SDM is NOT accepted for Saudi degrees). Personal documents require State Home Department verification; commercial documents require Chamber of Commerce.",
  },
  {
    step: 2,
    title: "MEA Attestation",
    authority: "Ministry of External Affairs, New Delhi",
    description:
      "Official MEA Normal Attestation stamp from the Ministry of External Affairs, New Delhi (statutory government fee: ₹0 / Gratis; authorized MEA outsourcing center fee ~₹84–₹90/doc applies — Normal Attestation is required, NOT a Hague Apostille sticker).",
  },
  {
    step: 3,
    title: "Saudi Cultural Attaché & Mosadaqa",
    authority: "Saudi Cultural Attaché / mosadaqa.sa",
    description:
      "Mandatory for educational documents via the Saudi Cultural Attaché / Mosadaqa (mosadaqa.sa) verification workflow. Confirms university accreditation and verifies your degree is a regular, full-time on-campus course (distance/online degrees are generally rejected).",
  },
  {
    step: 4,
    title: "Saudi Embassy Legalization",
    authority: "Royal Embassy of Saudi Arabia, New Delhi",
    description:
      "Consular legalization by the Royal Embassy of Saudi Arabia in New Delhi. The complete Indian-side process (State HRD through Embassy) typically takes 3–5 weeks.",
  },
  {
    step: 5,
    title: "Saudi MOFA Ratification",
    authority: "Ministry of Foreign Affairs, Saudi Arabia",
    description:
      "Final stamping by the Ministry of Foreign Affairs in Saudi Arabia (official fee: SAR 30 per attestation, approx. ₹650–700; typically 5–10 working days inside Saudi Arabia).",
  },
];

const SAUDI_DOCUMENT_CATEGORIES = [
  {
    badge: "ACADEMIC",
    title: "Educational Documents",
    route: "State HRD → MEA → Cultural Attaché → Saudi Embassy → MOFA",
    description:
      "Regular full-time Degrees, Diplomas, and Marksheets for Saudi Employment Visas, Qiwa, Saudi Council of Engineers (SCE), and SCFHS.",
    coveredDocuments: [
      "Degrees, Certificates and Diplomas (Regular Mode)",
      "Academic Transcripts and Mark Sheets",
      "School Leaving Certificates (SSC / HSC)",
      "Professional Qualification Certificates",
      "University Bonafide / Verification Letters",
      "Other Saudi Educational Certificates",
    ],
    icon: GraduationCap,
  },
  {
    badge: "PERSONAL",
    title: "Personal & Family Documents",
    route: "Notary + State Home Dept → MEA → Saudi Embassy → MOFA",
    description:
      "Marriage Certificates, Birth Certificates, PCC, and Affidavits for Family Residence (Iqama / Istiqdam) and Dependent Visas.",
    coveredDocuments: [
      "Birth and Marriage Certificates",
      "Death Certificates",
      "Affidavits and Statutory Declarations",
      "Experience Letters and Salary Certificates",
      "Police Clearance Certificates (PCC)",
      "No Objection Certificates (NOC)",
      "Other Saudi Personal / Family Documents",
    ],
    icon: FileText,
  },
  {
    badge: "COMMERCIAL & LEGAL",
    title: "Commercial & Legal Documents",
    route: "Chamber / Home Dept → MEA → Arabic Translation → Saudi Embassy → MOFA",
    description:
      "Power of Attorney (Wakala), Legal Heir & Death Claim Files, Commercial Invoices, Certificates of Origin, and Agency Agreements.",
    coveredDocuments: [
      "Power of Attorney (PoA / Wakala)",
      "Legal Heir Certificate (Warisana) & Death Claim Files",
      "Certificate of Origin and Commercial Invoices",
      "Company Incorporation Documents",
      "Export and Trade Certificates",
      "Other Saudi Commercial / Legal Documents",
    ],
    icon: Briefcase,
  },
];

export const SAUDI_ATTESTATION_FAQS: FAQItem[] = [
  {
    question: "Does Saudi Arabia accept Indian MEA Apostille?",
    answer:
      "Although Saudi Arabia joined the 1961 Hague Apostille Convention on December 7, 2022 (with no HCCH Article 12 objection from India), in practice Saudi work/family visa filings in India—including Royal Saudi Embassy New Delhi, Saudi Cultural Attaché (Mosadaqa / QVP), Tasheer, and most Saudi employers/ministries—still strictly mandate full traditional Embassy Legalization (State HRD/Home Dept → MEA Normal Attestation → Cultural Attaché for degrees → Royal Saudi Embassy → Saudi MOFA). Never assume a standalone MEA Apostille will be accepted for a Saudi visa without written confirmation from your Saudi sponsor.",
  },
  {
    question: "What is Saudi Mosadaqa (mosadaqa.sa) and how is it connected to the Saudi Cultural Attaché?",
    answer:
      "Mosadaqa (مصادقة — meaning 'authentication') is the official electronic verification platform (mosadaqa.sa) used by the Saudi Ministry of Education and the Saudi Cultural Attaché (SACM) to authenticate foreign educational degrees. After State HRD and MEA Normal Attestation in India, Mosadaqa / Cultural Attaché verification confirms with your Indian university that your degree is genuine and completed in regular, full-time on-campus mode before final Royal Saudi Embassy stamping.",
  },
  {
    question: "What is the difference between Saudi Mosadaqa and QVP (Qualification Verification Program)?",
    answer:
      "Mosadaqa (managed under the Saudi Ministry of Education / Saudi Cultural Attaché) authenticates your physical academic degree and university legitimacy as part of the consular attestation chain (State HRD → MEA → Cultural Attaché/Mosadaqa → Saudi Embassy). QVP (Qualification Verification Program, overseen by Saudi MHRSD) is a separate employment-visa compliance check verifying that your education and work history match your Saudi work-visa job title (Qiwa/SCE/SCFHS). Many Saudi work-visa applicants need both depending on their profession.",
  },
  {
    question: "What is the Saudi Cultural Attaché, and why is it required?",
    answer:
      "The Cultural Attaché verifies the authenticity of your educational degree in Saudi Arabia (working alongside the Mosadaqa digital verification workflow). They strictly check that your degree is a regular, full-time course. Online or distance learning degrees are generally rejected by the Attaché, and State HRD verification (not SDM) is mandatory beforehand.",
  },
  {
    question: "What is the official Saudi MOFA fee?",
    answer:
      "The official Saudi MOFA fee is SAR 30 per attestation (approx. ₹650–700). MEA Normal Attestation carries ₹0 statutory government fee (authorized MEA center fee ~₹84–₹90/doc applies), plus Indian state (HRD/Home), Cultural Attaché (for degrees), and Royal Saudi Embassy fees.",
  },
  {
    question: "How long does the Saudi document attestation take?",
    answer:
      "The complete Indian-side process (HRD to Embassy) usually takes 3–5 weeks depending on your university and state HRD turnaround. After the document reaches Saudi Arabia, MOFA ratification takes another 5–10 working days.",
  },
  {
    question: "Do documents for Saudi Arabia require Arabic translation?",
    answer:
      "Legal documents like Powers of Attorney (Wakala), Legal Heir Certificates (Warisana), Death Claim dossiers, and court papers strictly require certified Arabic translation. Certain Saudi ministries and family sponsorship offices also request Arabic translations alongside attested certificates.",
  },
  ...TECHNICAL_SERVICE_COUNTRY_FAQS,
];

export const SAUDI_ATTESTATION_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SAUDI_ATTESTATION_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const SAUDI_WHATSAPP_URL = getWhatsAppUrl(
  "Hi, I need help with Saudi Arabia Document Attestation"
);

export const SaudiArabiaAttestationPage: React.FC<
  SaudiArabiaAttestationPageProps
> = ({ onNavigate }) => {
  const [saudiSelection, setSaudiSelection] = useState<{
    ids: string[];
    lastId: string | null;
  }>({ ids: [], lastId: null });
  const selectedSaudiDocs = saudiSelection.ids;
  const lastSelectedDocId = saudiSelection.lastId;

  const handleToggleSaudiDoc = (docId: string) => {
    setSaudiSelection((prev) => {
      const exists = prev.ids.includes(docId);
      const nextIds = exists
        ? prev.ids.filter((id) => id !== docId)
        : [...prev.ids, docId];
      const nextLastId = !exists
        ? docId
        : nextIds.length === 0
        ? null
        : prev.lastId === docId
        ? nextIds[nextIds.length - 1]
        : prev.lastId;
      return { ids: nextIds, lastId: nextLastId };
    });
  };

  const handleClearAllSaudiDocs = () => {
    setSaudiSelection({ ids: [], lastId: null });
  };

  const buildCombinedSaudiWhatsAppUrl = () => {
    const groupedSections = SAUDI_DOCUMENT_CATEGORIES.map((cat) => {
      const items = cat.coveredDocuments.filter((docItem) =>
        selectedSaudiDocs.includes(`${cat.badge}::${docItem}`)
      );
      return items.length > 0
        ? { title: cat.title, route: cat.route, items }
        : null;
    }).filter(
      (group): group is { title: string; route: string; items: string[] } =>
        group !== null
    );

    if (groupedSections.length === 0) {
      return SAUDI_WHATSAPP_URL;
    }

    if (groupedSections.length === 1) {
      const only = groupedSections[0];
      return getWhatsAppUrl(
        `Hello ${BUSINESS_CONFIG.shortName}, I need Saudi Arabia Document Attestation (${only.title} — ${only.route}) for:\n• ${only.items.join(
          "\n• "
        )}\n\nPlease share the required route, timeline, and fee breakdown.`
      );
    }

    const multiCategoryBody = groupedSections
      .map((g) => `${g.title} (${g.route}):\n• ${g.items.join("\n• ")}`)
      .join("\n\n");

    return getWhatsAppUrl(
      `Hello ${BUSINESS_CONFIG.shortName}, I need Saudi Arabia Document Attestation for:\n\n${multiCategoryBody}\n\nPlease share the required route, timeline, and fee breakdown.`
    );
  };

  const selectedSaudiDocLabels = selectedSaudiDocs.map((id) =>
    id.includes("::") ? id.split("::").slice(1).join("::") : id
  );
  const saudiCountry = getCountryBySlug("saudi-arabia")!;
  const masterProfile = getCountryMasterProfile(saudiCountry);

  useEffect(() => {
    applyRouteSEO("/countries/saudi-arabia-attestation");
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <div className="bg-[#F3F4F6] min-h-screen w-full max-w-full overflow-x-hidden pb-20 sm:pb-14 text-left">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
            aria-label="Breadcrumb"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, "/")}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <a
              href="/countries"
              onClick={(e) => handleLinkClick(e, "/countries")}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Countries
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              aria-current="page"
              className="text-[#0A192F] font-semibold shrink-0"
            >
              Saudi Arabia Attestation
            </span>
          </nav>
        </div>
      </div>

      {/* 1. Hero Section */}
      <header className="bg-[#0A192F] text-white py-8 sm:py-12 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-left">
          {/* Small Badge near H1 */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-amber-500/20 border border-amber-400/50 text-amber-200 text-xs font-bold uppercase tracking-wider">
              NO MEA Apostille • Full Embassy &amp; MOFA Route
            </span>
            <span className="text-xs font-semibold text-teal-300 uppercase tracking-wider">
              Kingdom of Saudi Arabia (KSA)
            </span>
          </div>

          {/* H1 (28-32px mobile-first) */}
          <h1 className="text-[28px] sm:text-[32px] lg:text-4xl font-extrabold text-white font-display tracking-tight leading-tight text-left">
            Saudi Arabia Document Attestation Services from India
          </h1>

          {/* Subtitle Paragraph (16px Body) */}
          <p className="text-base text-slate-200 leading-relaxed max-w-3xl text-left">
            End-to-end assistance for authenticating Indian educational, personal, legal, and commercial documents for the Kingdom of Saudi Arabia (KSA)—covering mandatory State HRD verification, MEA Normal Attestation, Saudi Cultural Attaché &amp; Mosadaqa (mosadaqa.sa) degree verification, Royal Saudi Embassy legalization in New Delhi, and Saudi MOFA ratification.
          </p>

          <div>
            <LiveActivityBadge
              variant="dark"
              serviceType="country"
              countryName="Saudi Arabia (KSA)"
              isApostilleMember={false}
            />
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={SAUDI_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-teal-600 text-white text-sm font-bold shadow-xs transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
              <span>Request Document Pre-Check for Saudi Arabia Visa</span>
            </a>

            <a
              href={`tel:${BUSINESS_CONFIG.telPhone}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-bold transition-colors"
            >
              <Phone className="w-4 h-4 text-teal-300 shrink-0" />
              <span>Call {BUSINESS_CONFIG.displayPhone}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 space-y-6 sm:space-y-8 text-left">
        {/* Important Legal Notice Warning Card (Directly Below Hero Section) */}
        <section
          aria-label="Important Notice: MEA Apostille is NOT Accepted for Saudi Arabia"
          className="bg-amber-50 border-2 border-amber-300 text-amber-950 rounded-2xl p-5 sm:p-6 shadow-sm space-y-3"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-amber-100 border border-amber-300 text-amber-800 shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 min-w-0 flex-1">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-900">
                Official Consular Compliance Notice • Kingdom of Saudi Arabia
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-amber-950 font-display leading-snug">
                Important Notice: Full Saudi Embassy + MOFA Route Required for Visa Filings
              </h2>
              <p className="text-sm sm:text-base text-amber-950/90 leading-relaxed">
                Although Saudi Arabia joined the 1961 Hague Apostille Convention in December 2022 (with no HCCH Article 12 objection from India), Saudi work visas, Saudi Cultural Attaché (Mosadaqa/QVP), Tasheer, and Royal Saudi Embassy New Delhi consular filings still require <strong>full traditional Embassy Legalization &amp; Saudi MOFA ratification</strong> rather than a standalone Indian MEA Apostille.
              </p>
            </div>
          </div>
          <div className="bg-amber-100/80 border border-amber-300 rounded-xl px-4 py-3 text-xs sm:text-sm text-amber-950/95 leading-relaxed">
            <strong>Protect your time &amp; money:</strong> Never pay for an MEA Apostille sticker or Delhi SDM shortcut for a Saudi degree. Share a clear scan on WhatsApp first—we confirm your regular-degree eligibility, State HRD requirement, and full 5-step timeline upfront.
          </div>
        </section>

        {/* Verified Quick Fact Table for Saudi Arabia */}
        <CountryQuickFactTable
          countryName="Kingdom of Saudi Arabia"
          countryShortName="Saudi Arabia"
          profile={masterProfile}
        />

        {/* Visa-Specific Quick Links for Saudi Arabia */}
        <CountryVisaPurposeLinks
          countryShortName="Saudi Arabia"
          profile={masterProfile}
          onNavigate={onNavigate}
        />

        {/* Recent Activity from New Delhi Desk */}
        <CountryRecentActivityCard profile={masterProfile} />

        {/* Disclaimer Box */}
        <DisclaimerBox text="Fatima Global Attestation is a private assistance agency. We are not a government department, the Royal Embassy of Saudi Arabia, or Saudi MOFA. We assist with document coordination, submission, and logistics. Final attestation is subject to the respective authorities' approval." />

        {/* Key Saudi Rules, Fees & Timeline Info Card */}
        <ContentCard title="Key Saudi Compliance Facts: Regular Degrees, MOFA Fee & Timelines">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            <div className="p-4 rounded-xl bg-[#F3F4F6] border border-slate-200 space-y-1">
              <h3 className="text-sm font-extrabold text-[#0A192F]">
                State HRD Mandatory (No SDM for Degrees)
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Educational degrees must be authenticated by the State HRD of your university&apos;s state. Delhi SDM is not accepted for Saudi educational attestation.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F3F4F6] border border-slate-200 space-y-1">
              <h3 className="text-sm font-extrabold text-[#0A192F]">
                Regular Full-Time Degrees Only
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                The Saudi Cultural Attaché strictly checks that your degree was earned through a regular, full-time course. Distance or online degrees are generally rejected.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F3F4F6] border border-slate-200 space-y-1">
              <h3 className="text-sm font-extrabold text-[#0A192F]">
                Official Saudi MOFA Fee: SAR 30
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                The official Saudi MOFA ratification fee is SAR 30 per attestation (approx. ₹650–700). Indian state, MEA, Cultural Attaché, and Saudi Embassy fees apply separately.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F3F4F6] border border-slate-200 space-y-1">
              <h3 className="text-sm font-extrabold text-[#0A192F]">
                Realistic Processing Time
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Indian-side legalization (State HRD through Royal Saudi Embassy New Delhi) takes <strong>3–5 weeks</strong>, plus <strong>5–10 working days</strong> for Saudi MOFA ratification in KSA.
              </p>
            </div>
          </div>
        </ContentCard>

        {/* Interactive Pre-filled WhatsApp Consultation Box for Saudi Arabia */}
        <DirectWhatsAppConsultationBox
          subjectName="Kingdom of Saudi Arabia (KSA)"
          shortName="Saudi Arabia"
          countryIsoCode="SA"
          routeBadge="NO MEA Apostille • State HRD → MEA → Cultural Attaché → Saudi Embassy → MOFA"
          kickerText="Direct Saudi Desk Consultation"
        />

        {/* 5-Step Process Section */}
        <ContentCard title="Complete Attestation Route for Indian Documents">
          <div className="space-y-3.5 pt-1">
            {SAUDI_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-xl bg-[#F3F4F6] border border-slate-200 text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0A192F] text-white text-sm font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  {item.step}
                </div>
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0A192F] font-display leading-snug">
                      Step {item.step}: {item.title}
                    </h3>
                    <span className="text-[11px] font-bold text-[#0F766E] bg-teal-50 px-2.5 py-0.5 rounded-md border border-teal-200">
                      {item.authority}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ContentCard>

        {/* Saudi Mosadaqa (mosadaqa.sa), Cultural Attaché & QVP Clarity Guide */}
        <section
          id="saudi-mosadaqa-guide"
          aria-labelledby="saudi-mosadaqa-heading"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-5 text-left"
        >
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Saudi Degree Verification Clarity • Mosadaqa vs. QVP vs. MOFA
            </span>
            <h2
              id="saudi-mosadaqa-heading"
              className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-display tracking-tight"
            >
              What Is Saudi Mosadaqa (mosadaqa.sa) &amp; How Does It Fit Your Attestation?
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              When a Saudi employer, recruiter, or visa office asks you to complete{" "}
              <strong className="text-[#0A192F]">Saudi Mosadaqa</strong> (<em>مصادقة</em> — Arabic for &ldquo;authentication&rdquo;), they are referring to the official electronic verification system (<strong>mosadaqa.sa</strong>) operated under the{" "}
              <strong className="text-[#0A192F]">Saudi Ministry of Education &amp; Saudi Cultural Attaché (SACM)</strong>. For Indian degrees, Mosadaqa sits at <strong>Step 3</strong> of your legalization chain—confirming directly with your Indian university that your degree is genuine and earned through a regular full-time course before Royal Saudi Embassy stamping.
            </p>
          </div>

          {/* 10-Second Comparison Table: Mosadaqa vs QVP vs Saudi MOFA (Zero-Slide Mobile Accordion + Desktop Table) */}
          <ResponsiveComparisonTable
            caption="Comparison of Saudi Mosadaqa, Qualification Verification Program (QVP), and Saudi MOFA Ratification"
            columns={[
              { header: "Verification Term" },
              { header: "Governing Authority" },
              { header: "What It Checks" },
              { header: "Where It Fits" },
            ]}
            rows={[
              {
                id: "mosadaqa",
                title: "Mosadaqa / Cultural Attaché",
                mobileSummary: "Step 3 • Degree authenticity via mosadaqa.sa",
                cells: [
                  { content: "Saudi Ministry of Education / SACM (mosadaqa.sa)" },
                  {
                    content:
                      "Confirms Indian degree authenticity, university accreditation, and regular full-time study mode.",
                  },
                  {
                    content:
                      "Step 3 after State HRD & MEA Normal Attestation, before Royal Saudi Embassy stamping.",
                  },
                ],
              },
              {
                id: "qvp",
                title: "QVP (Qualification Verification Program)",
                mobileSummary: "MHRSD • Employment-visa profession match",
                cells: [
                  { content: "Saudi MHRSD (Employment Compliance)" },
                  {
                    content:
                      "Verifies your academic & work history match the exact profession on your Saudi work visa / Qiwa contract.",
                  },
                  {
                    content:
                      "Separate digital screening often required alongside degree attestation for engineers, IT, nurses & professionals.",
                  },
                ],
              },
              {
                id: "mofa",
                title: "Saudi MOFA Ratification",
                mobileSummary: "Step 5 • Final KSA ratification (SAR 30)",
                cells: [
                  { content: "Ministry of Foreign Affairs, KSA (mofa.gov.sa)" },
                  {
                    content:
                      "Validates the Royal Saudi Embassy (New Delhi) seal for official domestic use inside Saudi Arabia.",
                  },
                  {
                    content:
                      "Final Step 5 inside Saudi Arabia (statutory fee: SAR 30 per document).",
                  },
                ],
              },
            ]}
          />

          {/* 3 Practical Approval Checks Before Paying */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-1.5">
              <h3 className="text-xs sm:text-sm font-bold text-[#0A192F]">
                1. Regular On-Campus Mode Only
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mosadaqa &amp; Cultural Attaché desks verify regular full-time attendance. Open-university, correspondence, or online degrees are routinely rejected—check eligibility before paying State HRD fees.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-1.5">
              <h3 className="text-xs sm:text-sm font-bold text-[#0A192F]">
                2. Complete Supporting File
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Keep your original HRD-verified degree, all semester or consolidated marksheets, passport copy, and Saudi Chamber/MOFA-attested job offer or contract ready where applicable.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-1.5">
              <h3 className="text-xs sm:text-sm font-bold text-[#0A192F]">
                3. University Registrar Follow-Up
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The most common Mosadaqa delay happens when an Indian university Registrar takes weeks to reply to the verification email. Verify your issuing-state HRD route early using our{" "}
                <a
                  href="/guides/state-rac-hrd-directory"
                  onClick={(e) =>
                    handleLinkClick(e, "/guides/state-rac-hrd-directory")
                  }
                  className="text-[#0F766E] font-semibold underline underline-offset-2 hover:text-[#0A192F]"
                >
                  India State HRD &amp; RAC Directory
                </a>
                .
              </p>
            </div>
          </div>

          {/* Official Reference + Pre-Check Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <a
              href="https://mosadaqa.sa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F766E] transition-colors"
            >
              <span>Official Saudi Reference: mosadaqa.sa (Saudi Ministry of Education)</span>
              <ExternalLink aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            </a>
            <a
              href={getWhatsAppUrl(
                `Hello ${BUSINESS_CONFIG.shortName}, I need a Saudi Mosadaqa / Cultural Attaché & Degree Attestation eligibility pre-check (State HRD, MEA, Mosadaqa, Saudi Embassy & MOFA). Please guide me on my university and timeline.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A192F] hover:bg-slate-800 text-white text-xs font-bold transition-colors shrink-0"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
              <span>Check Mosadaqa &amp; Degree Eligibility on WhatsApp</span>
            </a>
          </div>
        </section>

        {/* Why Documents Get Rejected + Royal Embassy of Saudi Arabia Details */}
        <CountryAuthorityGrid
          countryShortName="Saudi Arabia"
          profile={masterProfile}
        />

        {/* Official Saudi Government Fees (SAR 30 MOFA) & Realistic Timelines */}
        <CountryFeesTimelineCard
          countryShortName="Saudi Arabia"
          profile={masterProfile}
        />

        {/* Interactive Document Categories & Covered Documents (3 Cards Grid) */}
        <ContentCard title="Document Categories & Covered Documents (Tap to Select)">
          <p className="text-xs sm:text-sm text-slate-600 mb-3">
            {selectedSaudiDocs.length === 0 ? (
              <>
                <strong className="text-[#0A192F]">Tap the documents you have</strong>{" "}
                across Educational, Personal, or Commercial categories to activate{" "}
                <strong className="text-[#0A192F]">Ask now</strong> right below your selection.
              </>
            ) : (
              <>
                <strong className="text-[#0F766E] tabular-nums">
                  {selectedSaudiDocs.length}{" "}
                  {selectedSaudiDocs.length === 1 ? "document" : "documents"}{" "}
                  selected
                </strong>{" "}
                — tap more documents across any category or click{" "}
                <strong className="text-[#0A192F]">Ask now</strong> below your active selection.
              </>
            )}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-1 items-start">
            {SAUDI_DOCUMENT_CATEGORIES.map((category, idx) => {
              const IconComponent = category.icon;

              return (
                <div
                  key={idx}
                  className="relative p-4 sm:p-5 pt-7 rounded-2xl bg-[#F3F4F6] border border-slate-200 flex flex-col justify-between space-y-3 text-left"
                >
                  <div className="absolute -top-3 left-4">
                    <span className="inline-block px-3 py-0.5 rounded-full bg-white border border-[#0F766E] text-[#0F766E] text-[10px] font-extrabold uppercase tracking-wider shadow-2xs">
                      {category.badge}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2.5">
                      <div>
                        <h3 className="text-base font-extrabold text-[#0A192F] font-display leading-snug">
                          {category.title}
                        </h3>
                        <p className="text-[11px] font-bold text-[#0F766E] mt-0.5">
                          {category.route}
                        </p>
                      </div>
                      <div className="w-9 h-9 rounded-lg bg-[#0A192F] text-teal-300 flex items-center justify-center shrink-0">
                        <IconComponent className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200/80 space-y-2">
                      <span className="text-[11px] font-extrabold text-[#0A192F] flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-[#0F766E] text-white flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span>Covered Documents:</span>
                      </span>

                      <ul className="space-y-1.5">
                        {category.coveredDocuments.map((docItem, docIdx) => {
                          const docId = `${category.badge}::${docItem}`;
                          const isDocSelected =
                            selectedSaudiDocs.includes(docId);
                          const isDefaultUnselectedAnchor =
                            selectedSaudiDocs.length === 0 && docIdx === 0;
                          const isActiveCtaAnchor =
                            isDocSelected && lastSelectedDocId === docId;
                          const showAskNowBar =
                            isDefaultUnselectedAnchor || isActiveCtaAnchor;

                          return (
                            <li key={docId} className="flex flex-col">
                              <div
                                role="checkbox"
                                aria-checked={isDocSelected}
                                tabIndex={0}
                                onClick={() => handleToggleSaudiDoc(docId)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    handleToggleSaudiDoc(docId);
                                  }
                                }}
                                className={`rounded-xl px-3 py-2 border transition-all duration-150 cursor-pointer select-none flex items-center justify-between gap-2 text-xs ${
                                  isDocSelected
                                    ? "bg-white border-[#0F766E] ring-1 ring-[#0F766E]/25 text-[#0A192F] font-bold shadow-2xs"
                                    : "bg-white/90 hover:bg-white border-slate-200/90 text-slate-700 font-medium"
                                }`}
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <span
                                    className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                                      isDocSelected
                                        ? "bg-[#0F766E] text-white border border-[#0F766E]"
                                        : "bg-slate-50 border border-slate-300 text-transparent"
                                    }`}
                                  >
                                    <Check className="w-3 h-3 stroke-[3]" />
                                  </span>
                                  <span className="leading-snug">{docItem}</span>
                                </div>
                                <ArrowRight className="w-3 h-3 text-[#0F766E] shrink-0" />
                              </div>

                              {showAskNowBar && (
                                <div
                                  className={`mt-2 rounded-xl bg-[#0A192F] text-white px-3 py-2.5 flex items-center justify-between gap-2 shadow-md border transition-all duration-200 ${
                                    selectedSaudiDocs.length > 0
                                      ? "border-teal-400/45"
                                      : "border-white/15"
                                  }`}
                                >
                                  <div className="flex items-center gap-2 min-w-0 flex-1">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (selectedSaudiDocs.length > 0) {
                                          handleClearAllSaudiDocs();
                                        } else {
                                          handleToggleSaudiDoc(docId);
                                        }
                                      }}
                                      aria-label={
                                        selectedSaudiDocs.length > 0
                                          ? "Clear all selected documents"
                                          : `Select ${docItem}`
                                      }
                                      className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 cursor-pointer"
                                    >
                                      <span
                                        className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                                          selectedSaudiDocs.length > 0
                                            ? "bg-white text-[#0A192F]"
                                            : "bg-white/15 border border-white/40 text-transparent"
                                        }`}
                                      >
                                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                                      </span>
                                    </button>
                                    <div className="min-w-0">
                                      <span className="text-[11px] sm:text-xs font-extrabold text-white block leading-tight tabular-nums">
                                        {selectedSaudiDocs.length === 0
                                          ? "Tap the documents you have"
                                          : `${selectedSaudiDocs.length} ${
                                              selectedSaudiDocs.length === 1
                                                ? "document"
                                                : "documents"
                                            } selected`}
                                      </span>
                                      {selectedSaudiDocs.length > 0 && (
                                        <span className="text-[10px] text-teal-300 block truncate mt-0.5">
                                          {selectedSaudiDocLabels.join(", ")}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  {selectedSaudiDocs.length > 0 ? (
                                    <a
                                      href={buildCombinedSaudiWhatsAppUrl()}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      aria-label={`${selectedSaudiDocs.length} ${
                                        selectedSaudiDocs.length === 1
                                          ? "document"
                                          : "documents"
                                      } selected - Ask now`}
                                      className="inline-flex items-center justify-center min-h-[36px] gap-1.5 px-3.5 py-1.5 rounded-full bg-[#12A652] hover:bg-[#0f9147] text-white text-xs font-extrabold shrink-0 transition-colors whitespace-nowrap"
                                    >
                                      <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" />
                                      <span>Ask now</span>
                                    </a>
                                  ) : (
                                    <button
                                      type="button"
                                      disabled
                                      aria-disabled="true"
                                      title="Select a document first to ask on WhatsApp"
                                      onClick={(e) => e.stopPropagation()}
                                      className="inline-flex items-center justify-center min-h-[36px] gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-slate-400 text-xs font-extrabold shrink-0 cursor-not-allowed select-none whitespace-nowrap opacity-75"
                                    >
                                      <WhatsAppIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                      <span>Ask now</span>
                                    </button>
                                  )}
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ContentCard>

        {/* 5. Official Online Verification Box (Saudi MOFA + e-Sanad + MEA) */}
        <CountryOnlineVerificationBox
          countryShortName="Saudi Arabia"
          profile={masterProfile}
          onNavigate={onNavigate}
        />

        {/* Standard Required Documents & Saudi Embassy Working-Days Holiday Notice */}
        <RequiredDocumentsAndHolidayNotice
          variant="country"
          contextLabel="Saudi Arabia Embassy & Cultural Attaché Attestation"
          onNavigate={onNavigate}
        />

        {/* 7. FAQs Section (Using Reusable FAQAccordion) */}
        <FAQAccordion
          title="Frequently Asked Questions — Saudi Arabia Attestation"
          items={SAUDI_ATTESTATION_FAQS}
        />

        {/* 8. Human-Touching Story Quote + Peace of Mind Promise + Global Sales CTA */}
        <CountryStoryAndGlobalCta
          countryName="Saudi Arabia"
          countryShortName="Saudi Arabia"
          profile={masterProfile}
        />
      </main>
    </div>
  );
};
