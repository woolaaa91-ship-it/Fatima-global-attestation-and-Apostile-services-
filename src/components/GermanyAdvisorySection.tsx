import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Briefcase,
  Users,
  Scale,
  AlertTriangle,
  CheckCircle2,
  Languages,
  ArrowRight,
  ShieldCheck,
  FileSearch,
} from "lucide-react";
import { getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { usePersistedPageState } from "../utils/smartBackNavigation";

interface GermanyAdvisorySectionProps {
  onNavigate: (path: string) => void;
}

type GermanyPathwayKey = "students" | "work" | "family" | "legal";

interface GermanyPathwayDetail {
  key: GermanyPathwayKey;
  tabLabel: string;
  headline: string;
  honestAdviceLead: string;
  whatYouActuallyNeed: string[];
  whereWeHelp: string[];
  sequenceTip: string;
  whatsappTopic: string;
}

const GERMANY_PATHWAYS: GermanyPathwayDetail[] = [
  {
    key: "students",
    tabLabel: "Students & APS India",
    headline: "Studying in Germany: Why You Should Check APS Before Paying for Apostille",
    honestAdviceLead:
      "We always tell Indian students honestly before taking a single rupee: for a regular German Student Visa, your mandatory APS India certificate does NOT require an MEA Apostille sticker or State HRD stamp.",
    whatYouActuallyNeed: [
      "APS India Verification (aps-india.de): Uses your DigiLocker / university verification and self-attested color copies — never let anyone sell you an Apostille as a shortcut for APS.",
      "University Enrollment & Uni-Assist: Some German universities explicitly request certified copies (Beglaubigung) or pre-authenticated final degrees after admission.",
      "Financial Proof (Sperrkonto): Standard student blocked account requirement is €11,904 for 12 months (€992/month).",
      "Civil Documents Upon Arrival: Birth Certificate verification & German translation for local Anmeldung or health insurance family coverage.",
    ],
    whereWeHelp: [
      "Honest pre-check on WhatsApp confirming whether your university letter actually asks for State HRD, SDM, MEA Apostille, or Beglaubigung.",
      "Certified & Sworn German Translation (Beeidigter Übersetzer) of marksheets, transcripts, school certificates, or birth records.",
      "Safe thermal lamination removal & spelling mismatch affidavits before you dispatch originals.",
    ],
    sequenceTip:
      "Only apostille or attest an Indian academic document for student admission if your university or German Amt explicitly asks for it in writing. Complete any requested Indian authentication before ordering German translation.",
    whatsappTopic: "Germany Student Visa (APS vs. University Enrollment / Translation)",
  },
  {
    key: "work",
    tabLabel: "Work, Blue Card & Chancenkarte",
    headline: "EU Blue Card, Opportunity Card (Chancenkarte) & Regulated Licensing",
    honestAdviceLead:
      "For skilled work visas, German employers and licensing authorities focus on degree recognition (Anabin or ZAB) — and that is often where State HRD, MEA authentication, and Sworn German Translation become critical.",
    whatYouActuallyNeed: [
      "Anabin (H+ Status) Check: Verify both your Indian university and exact degree title in Germany's Anabin database first.",
      "ZAB Statement of Comparability: Needed when your university or degree is not clearly matched in Anabin, or requested by Ausländerbehörde.",
      "Regulated Professions (Approbation): Doctors, nurses, pharmacists, and engineers frequently need State HRD + MEA authentication + Sworn German Translation.",
      "Chancenkarte Blocked Account: Job-seekers without a sponsor contract typically show €13,092 for 12 months (€1,091/month).",
    ],
    whereWeHelp: [
      "State HRD or Delhi SDM verification + MEA authentication/Apostille when requested by ZAB, Approbation boards, or German HR.",
      "Sworn / Certified German Translation of degrees, experience letters, and Police Clearance Certificates (PCC).",
      "PCC authentication & fresh validity alignment (German authorities typically require PCCs issued within 3 to 6 months).",
    ],
    sequenceTip:
      "Always verify whether your Anabin printout suffices before spending on HRD. If your ZAB / Approbation / employer checklist asks for authenticated papers, finish Indian stamping first, then translate the stamped set into German.",
    whatsappTopic: "Germany Work Visa / EU Blue Card / Chancenkarte / ZAB Documents",
  },
  {
    key: "family",
    tabLabel: "Marriage, Birth & Standesamt",
    headline: "Family Reunion, Marriage Registration & Urkundenüberprüfung",
    honestAdviceLead:
      "If you are getting married in Germany or applying for a Spouse / Child Family Reunion Visa, patience and clean paperwork matter most — because Germany treats Indian civil documents differently under treaty law.",
    whatYouActuallyNeed: [
      "Article 12 Treaty Reality: Because Germany lodged an objection to India's 1961 Hague accession, a standard MEA Apostille does not stop a German Standesamt or Ausländerbehörde from ordering formal consular verification (Urkundenüberprüfung).",
      "Core Civil Dossier: Original Birth Certificate, Marriage Certificate, Divorce Decree (if applicable), and Single Status / Unmarried Certificate.",
      "100% Name Consistency: Every letter of your name, father's/mother's name, and date/place of birth must match your Passport.",
      "Sworn German Translation: Required for German Bürgeramt, Standesamt, and Ausländerbehörde submissions.",
    ],
    whereWeHelp: [
      "WhatsApp Scan Audit before filing — catching municipality seal omissions or parent spelling mismatches early so Urkundenüberprüfung doesn't drag on for months.",
      "Notary + Delhi SDM / State Home Department + MEA authentication (whenever requested alongside consular dossiers) plus Certified/Sworn German Translation.",
      "One-and-the-Same Person Affidavits when minor spelling differences exist between old Indian records and your Passport.",
    ],
    sequenceTip:
      "Ask your local Standesamt or Ausländerbehörde in writing whether they are initiating Urkundenüberprüfung through the German Mission or also want SDM/MEA pre-authentication. Complete all Indian verification before your Sworn German Translation.",
    whatsappTopic: "Germany Family Reunion / Standesamt Civil Documents & Translation",
  },
  {
    key: "legal",
    tabLabel: "PCC, Vollmacht & Commercial",
    headline: "Powers of Attorney (Vollmacht), Handelsregister & Business Documents",
    honestAdviceLead:
      "Corporate filings and property/inheritance Powers of Attorney (Vollmacht) for Germany have strict legal rules — getting the wrong stamp in India can cause a German Notary (Notar) to reject the paper outright.",
    whatYouActuallyNeed: [
      "Power of Attorney (Vollmacht) / Inheritance Disclaimer (Erbausschlagung): German Notare and courts usually require in-person signature certification (Unterschriftsbeglaubigung) at the German Embassy or Consulate in India.",
      "Commercial Export & Company Setup Papers: Certificate of Incorporation, Board Resolutions, Contracts, and Certificates of Origin.",
      "Indian Police Clearance Certificate (PCC): Passport Seva RPO PCC paired with required verification and German translation (valid 3–6 months).",
      "Certified German Legal Translation: Accurate terminology aligned with German registry expectations.",
    ],
    whereWeHelp: [
      "Pre-submission review with your German Notar's checklist before notarizing or apostilling a Vollmacht unnecessarily.",
      "Chamber of Commerce (PHDCCI / FICCI) endorsement + MEA authentication + German Translation for commercial trade & corporate records.",
      "Doorstep BlueDart/DTDC pickup across India and CCTV-logged handling at our Mayur Vihar Phase 1, New Delhi desk.",
    ],
    sequenceTip:
      "Never notarize and apostille a German land-registry or Handelsregister Vollmacht before confirming with your German Notar whether direct Consular Signature Certification (Unterschriftsbeglaubigung) at the German Mission is mandatory.",
    whatsappTopic: "Germany Vollmacht / PCC / Commercial Document Legalization",
  },
];

const COMMON_GERMANY_MISTAKES = [
  {
    title: "1. Paying for MEA Apostille to 'replace' APS India",
    detail:
      "Many students are misled into buying Apostilles or State HRD stamps expecting they replace APS. They do not — APS verifies self-attested copies digitally. We advise you honestly upfront so you never spend on stamps you don't need.",
  },
  {
    title: "2. Translating into German BEFORE Indian Attestation",
    detail:
      "If your German authority asks for stamped/authenticated Indian certificates, translating first means your translation will miss the Indian SDM/HRD/MEA seals. Always complete authentication first, then Sworn German Translation.",
  },
  {
    title: "3. Peeling a Laminated Degree or Marriage Certificate at Home",
    detail:
      "Never pull plastic film off by hand or use a hot iron — it can rip university seals or ink. Our Delhi desk safely lifts lamination using controlled micro-thermal care (or guides you on safe preparation).",
  },
  {
    title: "4. Ignoring Minor Spelling Mismatches Before Standesamt Review",
    detail:
      "A single missing middle name or initial difference between a Birth Certificate, Degree, and Passport can stall a German visa or Urkundenüberprüfung for weeks. Send photos on WhatsApp for a pre-submission audit first.",
  },
];

export const GermanyAdvisorySection: React.FC<GermanyAdvisorySectionProps> = ({
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = usePersistedPageState<GermanyPathwayKey>(
    "germany_advisory_active_tab",
    "students"
  );

  const currentPathway =
    GERMANY_PATHWAYS.find((item) => item.key === activeTab) ||
    GERMANY_PATHWAYS[0];

  const getTabIcon = (key: GermanyPathwayKey) => {
    switch (key) {
      case "students":
        return <GraduationCap className="w-4 h-4 shrink-0" />;
      case "work":
        return <Briefcase className="w-4 h-4 shrink-0" />;
      case "family":
        return <Users className="w-4 h-4 shrink-0" />;
      case "legal":
        return <Scale className="w-4 h-4 shrink-0" />;
    }
  };

  return (
    <section
      aria-label="Honest Germany Document Advisory: APS, HRD, Apostille, Standesamt & Sworn Translation"
      className="space-y-5"
    >
      {/* 1. Interactive Situation-Based Germany Clarifier */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-2xs">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#0F766E]">
            Senior Consultant Guide · Honest Rules Before You Spend
          </p>
          <h2 className="text-lg sm:text-2xl font-extrabold text-[#0A192F] font-serif tracking-tight text-balance">
            Not Every Germany Applicant Needs an Apostille — Find Your Exact Path
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
            Germany follows strict, purpose-specific rules under its{" "}
            <strong className="text-slate-900">
              HCCH Article 12 treaty exception
            </strong>{" "}
            with India. Select your exact purpose below so you know clearly when you
            need <strong className="text-slate-900">APS India</strong>,{" "}
            <strong className="text-slate-900">State HRD / SDM + MEA</strong>,{" "}
            <strong className="text-slate-900">
              Consular Verification (Urkundenüberprüfung)
            </strong>
            , or <strong className="text-slate-900">Sworn German Translation</strong>.
          </p>
        </div>

        {/* Clean Segmented Tabs (Interactive Controls Only) */}
        <div
          role="tablist"
          aria-label="Germany document purposes"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-100 rounded-xl border border-slate-200"
        >
          {GERMANY_PATHWAYS.map((pathway) => {
            const isSelected = pathway.key === activeTab;
            return (
              <button
                key={pathway.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(pathway.key)}
                className={`px-3.5 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer text-left min-h-[44px] ${
                  isSelected
                    ? "bg-[#0A192F] text-white shadow-xs"
                    : "text-slate-700 hover:bg-white hover:text-[#0A192F]"
                }`}
              >
                <span
                  className={isSelected ? "text-[#F3C969]" : "text-[#0F766E]"}
                >
                  {getTabIcon(pathway.key)}
                </span>
                <span className="leading-snug">{pathway.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Pathway Panel */}
        <div
          role="tabpanel"
          className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-4"
        >
          <div className="space-y-2">
            <h3 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-serif">
              {currentPathway.headline}
            </h3>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              {currentPathway.honestAdviceLead}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            {/* Official Rules & Requirements */}
            <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2.5">
              <h4 className="text-xs sm:text-sm font-bold text-[#0A192F] flex items-center gap-2">
                <FileSearch className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span>What German Authorities Check</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                {currentPathway.whatYouActuallyNeed.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How Fatima Global Assists */}
            <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2.5">
              <h4 className="text-xs sm:text-sm font-bold text-[#0A192F] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span>How Our Delhi Desk Helps Honestly</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                {currentPathway.whereWeHelp.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Critical Sequence Tip */}
          <div className="rounded-xl bg-amber-50/90 border border-amber-200 p-3.5 flex items-start gap-2.5 text-xs text-amber-950 leading-relaxed">
            <Languages className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold">Critical Order of Steps: </strong>
              <span>{currentPathway.sequenceTip}</span>
            </div>
          </div>

          {/* Single Focused Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <a
              href={getWhatsAppUrl(
                `Hello Fatima Global Attestation, I need honest guidance for ${currentPathway.whatsappTopic}. I can share my document scan or German authority checklist.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
              <span>WhatsApp Route Verification</span>
            </a>

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <Link
                href="/translation/german-translation"
                onClick={() => onNavigate("/translation/german-translation")}
                className="text-[#0F766E] hover:text-[#0A192F] inline-flex items-center gap-1 underline underline-offset-2"
              >
                <span>Sworn German Translation Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/guides/remove-lamination"
                onClick={() => onNavigate("/guides/remove-lamination")}
                className="text-slate-700 hover:text-[#0A192F] inline-flex items-center gap-1 underline underline-offset-2"
              >
                <span>Laminated Degree Safety</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 4 Expensive Mistakes We Save Germany Applicants From */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-2xs">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800">
            Real Case Insights · Avoid Delays &amp; Rejections
          </p>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-serif">
            4 Common Germany Document Mistakes We Help You Avoid
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Every week, nervous students, engineers, healthcare workers, and spouses
            reach out to us after getting conflicting advice online. Here is what we
            check upfront before you send any original to Delhi:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {COMMON_GERMANY_MISTAKES.map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5"
            >
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <h3 className="text-xs sm:text-sm font-bold text-[#0A192F]">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-6">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GermanyAdvisorySection;
