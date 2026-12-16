import React, { useState } from "react";
import {
  FileText,
  Printer,
  Copy,
  Check,
  CheckCircle2,
  ShieldAlert,
  ChevronRight,
  MessageCircle,
  PackageCheck,
  FileCheck2,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { DOWNLOADS_TEMPLATES_FAQS } from "../data/newPagesFaqData";
import { FAQAccordion } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";
import {
  isBlockedDestinationQuery,
  BLOCKED_DESTINATION_MESSAGE,
} from "../utils/countryRestrictions";

interface DownloadsTemplatesPageProps {
  onNavigate: (path: string) => void;
}

type TemplateKey =
  | "authorization"
  | "packing-slip"
  | "single-status"
  | "pre-audit";

const TEMPLATE_TABS: {
  id: TemplateKey;
  title: string;
  subtitle: string;
}[] = [
  {
    id: "authorization",
    title: "Letter of Authorization",
    subtitle: "For Representative / Agency Submission",
  },
  {
    id: "packing-slip",
    title: "Courier Packing Slip",
    subtitle: "Place Inside Envelope Before Shipping",
  },
  {
    id: "single-status",
    title: "Single Status Affidavit",
    subtitle: "Bachelorhood / Unmarried Specimen",
  },
  {
    id: "pre-audit",
    title: "Pre-Submission Checklist",
    subtitle: "Lamination, Seals & Name Verification",
  },
];

export const DownloadsTemplatesPage: React.FC<DownloadsTemplatesPageProps> = ({
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<TemplateKey>("authorization");
  const [applicantName, setApplicantName] = useState("");
  const [passportNo, setPassportNo] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [documentsList, setDocumentsList] = useState(
    "1. Original University Degree Certificate\n2. Passport Front & Back Copy"
  );
  const [copied, setCopied] = useState(false);

  const todayStr = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

  const displayName = applicantName.trim() || "[APPLICANT FULL NAME AS PER PASSPORT]";
  const displayPassport = passportNo.trim() || "[PASSPORT NUMBER]";
  const displayPhone = phone.trim() || "[MOBILE / WHATSAPP NUMBER]";
  const displayDest =
    !destination.trim() || isBlockedDestinationQuery(destination)
      ? "[DESTINATION COUNTRY]"
      : destination.trim();

  const getTemplatePlainText = (): string => {
    if (activeTab === "authorization") {
      return `LETTER OF AUTHORIZATION

Date: ${todayStr}

To,
The Concerned Authority / State HRD / SDM / Ministry of External Affairs (MEA) / Foreign Embassy

Subject: Authorization for Submission & Collection of Original Documents

Sir / Madam,

I, ${displayName}, holder of Indian Passport No. ${displayPassport} (Contact: ${displayPhone}), hereby authorize Fatima Global Attestation (147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091) and its authorized representative to submit, follow up, and collect my following original document(s) for pre-authentication / MEA Apostille / Embassy Legalization for ${displayDest}:

${documentsList}

I confirm that the above document(s) are genuine originals issued by the respective competent Indian authorities. A self-attested copy of my passport is enclosed for verification.

Yours faithfully,

Signature: ___________________________
Name: ${displayName}
Passport No.: ${displayPassport}
Phone: ${displayPhone}`;
    }

    if (activeTab === "packing-slip") {
      return `SAFE COURIER PACKING SLIP — FATIMA GLOBAL ATTESTATION
(Place this sheet inside your rigid waterproof folder before sealing)

TO (DELHI DESK):
Fatima Global Attestation
147, Ground Floor, Pocket 5, DDA Flats,
Mayur Vihar Phase 1, New Delhi – 110091
Phone / WhatsApp: ${BUSINESS_CONFIG.displayPhone}

FROM (SENDER DETAILS):
Applicant Name: ${displayName}
WhatsApp / Phone: ${displayPhone}
Passport No.: ${displayPassport}
Destination Country: ${displayDest}
Date Dispatched: ${todayStr}

ENCLOSED DOCUMENTS INVENTORY:
${documentsList}

PRE-SEAL SAFETY CHECKS:
[ ] Pre-submission scan audit approved on WhatsApp
[ ] Placed inside a rigid plastic/cardboard sleeve (NOT folded)
[ ] No staples, pins, or tape stuck directly on original certificates
[ ] Clear Passport Front & Back copy enclosed
[ ] Return delivery address & pin code written clearly`;
    }

    if (activeTab === "single-status") {
      return `SPECIMEN FORMAT — SINGLE STATUS / UNMARRIED / BACHELORHOOD AFFIDAVIT
(To be printed on applicable Non-Judicial Stamp Paper, sworn before Notary / First-Class Magistrate / SDM, and attested by MEA)

AFFIDAVIT

I, ${displayName}, son/daughter of [FATHER'S FULL NAME], aged [AGE] years, resident of [COMPLETE INDIAN ADDRESS AS PER PASSPORT], holding Indian Passport No. ${displayPassport}, do hereby solemnly affirm and declare on oath as under:

1. That I am a citizen of India and my date of birth is [DD/MM/YYYY] as per my Passport and Birth Certificate.
2. That my present marital status is UNMARRIED / SINGLE (never married previously) [OR: divorced vide final Decree dated DD/MM/YYYY and have not remarried since].
3. That there is no legal impediment to my proposed marriage in ${displayDest}.
4. That this affidavit is being executed for submission before the competent civil/immigration authorities in ${displayDest} for marriage registration / visa purposes.

DEPONENT: ___________________________

VERIFICATION:
Verified at [CITY], India on this ${todayStr} that the contents of paragraphs 1 to 4 of this affidavit are true and correct to the best of my knowledge and belief and nothing material has been concealed therefrom.

DEPONENT: ___________________________

(Attested by Notary Public / First-Class Judicial Magistrate / SDM with Official Seal)`;
    }

    return `PRE-SUBMISSION SELF-AUDIT CHECKLIST — FATIMA GLOBAL ATTESTATION
Verify all 7 points BEFORE couriering original certificates to New Delhi:

1. NAME & SPELLING MATCH: Confirm your name, father's name, and DOB match your Passport exactly (check initials, middle names, and surnames).
2. PLASTIC LAMINATION CHECK: Check the reverse side of your Degree, Birth, or Marriage certificate. MEA/Embassies cannot stamp over sealed plastic film. Do NOT peel lamination yourself—send a photo on WhatsApp first.
3. ORIGINAL REGISTRAR / MUNICIPAL SEAL: Confirm the document is an original (not a plain photocopy or unverified printout) bearing the issuing authority's wet ink or verified QR seal.
4. CORRECT TREATY ROUTE: Confirm whether ${displayDest} requires Hague MEA Apostille OR Non-Hague Embassy + MOFA Legalization.
5. TRANSLATION SEQUENCE: Never translate before checking whether your destination embassy wants translation BEFORE or AFTER MEA Apostille.
6. RIGID PACKING: Place originals inside a hard waterproof sleeve with Passport front/back copy—never fold or staple.
7. WHATSAPP PRE-CHECK: Share clear front & back scans on WhatsApp (${BUSINESS_CONFIG.displayPhone}) for a free desk verification before dispatch.`;
  };

  const templateText = getTemplatePlainText();

  const handleCopy = async () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(templateText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200 py-2.5 print:hidden">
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
              Downloads, Forms &amp; Templates
            </span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-[#0A192F] text-white py-10 sm:py-14 border-b border-slate-800 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
              Free Printable Documentation Toolkit · Ready-to-Use A4 Formats
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-tight text-balance">
              Downloads, Authorization Letters &amp; Pre-Submission Checklists
            </h1>
            <p className="text-sm sm:text-lg text-slate-200 leading-relaxed">
              Customize, copy, or print ready-to-use Authorization Letters, Safe Courier Packing Slips, Single Status Affidavit specimens, and Pre-Submission Audit Checklists directly from your browser.
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Template Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 print:hidden">
          {TEMPLATE_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`text-left rounded-xl p-4 border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0A192F] border-[#0A192F] text-white"
                    : "bg-white border-slate-200 text-[#0A192F] hover:border-[#0F766E]"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <FileText
                    className={`w-4 h-4 shrink-0 ${
                      active ? "text-teal-300" : "text-[#0F766E]"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-extrabold font-display">
                    {tab.title}
                  </span>
                </div>
                <p
                  className={`text-xs ${
                    active ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {tab.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Customizer Controls (Hidden in Print) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 print:hidden">
            <h2 className="text-base font-extrabold font-display text-[#0A192F]">
              Auto-Fill Your Details (Optional)
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Type your details below to populate the printable sheet live in your browser. Nothing is stored on any server.
            </p>

            <div className="space-y-3">
              <div>
                <label
                  htmlFor="tpl-name"
                  className="block text-xs font-bold text-[#0A192F] mb-1"
                >
                  Applicant Full Name
                </label>
                <input
                  id="tpl-name"
                  type="text"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="As printed on Passport"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              <div>
                <label
                  htmlFor="tpl-passport"
                  className="block text-xs font-bold text-[#0A192F] mb-1"
                >
                  Passport Number
                </label>
                <input
                  id="tpl-passport"
                  type="text"
                  value={passportNo}
                  onChange={(e) => setPassportNo(e.target.value)}
                  placeholder="e.g., Z1234567"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              <div>
                <label
                  htmlFor="tpl-phone"
                  className="block text-xs font-bold text-[#0A192F] mb-1"
                >
                  Mobile / WhatsApp Number
                </label>
                <input
                  id="tpl-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              <div>
                <label
                  htmlFor="tpl-dest"
                  className="block text-xs font-bold text-[#0A192F] mb-1"
                >
                  Destination Country
                </label>
                <input
                  id="tpl-dest"
                  type="text"
                  value={destination}
                  aria-invalid={isBlockedDestinationQuery(destination)}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g., UAE, Germany, Italy"
                  className={`w-full px-3 py-2 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                    isBlockedDestinationQuery(destination)
                      ? "bg-red-50/40 border-red-400 focus:ring-red-500"
                      : "bg-slate-50 border-slate-300 focus:ring-[#0F766E]"
                  }`}
                />
                {isBlockedDestinationQuery(destination) && (
                  <p
                    role="alert"
                    className="mt-1 text-[11px] font-semibold text-red-700 leading-snug"
                  >
                    {BLOCKED_DESTINATION_MESSAGE}
                  </p>
                )}
              </div>

              {(activeTab === "authorization" || activeTab === "packing-slip") && (
                <div>
                  <label
                    htmlFor="tpl-docs"
                    className="block text-xs font-bold text-[#0A192F] mb-1"
                  >
                    Enclosed Documents List
                  </label>
                  <textarea
                    id="tpl-docs"
                    rows={3}
                    value={documentsList}
                    onChange={(e) => setDocumentsList(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
              )}
            </div>

            <div className="pt-2 space-y-2">
              <button
                type="button"
                disabled={isBlockedDestinationQuery(destination)}
                onClick={handlePrint}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                  isBlockedDestinationQuery(destination)
                    ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                    : "bg-[#0A192F] hover:bg-slate-800 text-white cursor-pointer"
                }`}
              >
                <Printer className="w-4 h-4 text-teal-300 shrink-0" aria-hidden="true" />
                <span>Print / Save as PDF</span>
              </button>
              <button
                type="button"
                disabled={isBlockedDestinationQuery(destination)}
                onClick={handleCopy}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition-colors ${
                  isBlockedDestinationQuery(destination)
                    ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
                    : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-[#0A192F] cursor-pointer"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    <span>Copied Template Text</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Template Text</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Printable Preview Sheet */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 print:border-0 print:p-0 print:shadow-none">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-[#0F766E] print:hidden" aria-hidden="true" />
                  <h2 className="text-lg font-extrabold font-display text-[#0A192F]">
                    {TEMPLATE_TABS.find((t) => t.id === activeTab)?.title}
                  </h2>
                </div>
                <span className="text-xs font-mono text-slate-500">
                  Fatima Global Attestation · New Delhi
                </span>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-800 leading-relaxed bg-slate-50/70 border border-slate-200 rounded-xl p-5 sm:p-6 print:bg-white print:border-0 print:p-0">
                {templateText}
              </pre>

              {activeTab === "single-status" && (
                <div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-2.5 text-xs text-amber-950 print:hidden">
                  <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">
                    <strong>Legal Note:</strong> This is an illustrative reference format only. Execute your Single Status Affidavit on the required state non-judicial stamp paper through an advocate/notary and verify exact wording required by your foreign civil registrar (Standesamt / Comune / Embassy) before MEA Apostille.
                  </p>
                </div>
              )}
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 print:hidden">
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                <PackageCheck className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#0A192F]">Need help customizing an affidavit or packing slip?</strong>{" "}
                  Send your destination country on WhatsApp and our Delhi desk will review your format before you print.
                </span>
              </div>
              <a
                href={getWhatsAppUrl(
                  `Hi Fatima Global Attestation, I am preparing the "${
                    TEMPLATE_TABS.find((t) => t.id === activeTab)?.title ||
                    "Authorization Letter"
                  }" template${
                    destination.trim() && !isBlockedDestinationQuery(destination)
                      ? ` for ${destination.trim()}`
                      : ""
                  } from your Downloads hub. Please confirm if this format is accepted for my submission.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-xs font-extrabold shrink-0 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Verify Format on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="print:hidden space-y-6">
          <FAQAccordion
            title="Printable Forms &amp; Authorization Letter FAQs"
            subtitle="Answers on agency authorization letters, browser privacy, and non-judicial stamp paper rules for Single Status affidavits."
            items={DOWNLOADS_TEMPLATES_FAQS}
          />
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-600">
            <a
              href="/book-pickup"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/book-pickup");
              }}
              className="font-bold text-[#0F766E] hover:underline"
            >
              Schedule Doorstep Pickup →
            </a>
            <a
              href="/services/affidavit-single-status-magistrate"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services/affidavit-single-status-magistrate");
              }}
              className="font-bold text-[#0F766E] hover:underline"
            >
              Single Status &amp; Magistrate Attestation Guide →
            </a>
            <a
              href="/guides/pre-submission-checklists"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/guides/pre-submission-checklists");
              }}
              className="font-bold text-[#0F766E] hover:underline"
            >
              9 Essential Pre-Submission Checklists →
            </a>
          </div>
          <p className="text-xs text-slate-500 text-center">
            Reviewed by <strong className="text-slate-700">{BUSINESS_CONFIG.founderName}</strong> ({BUSINESS_CONFIG.founderTitle}, Mayur Vihar Phase 1, New Delhi) · Last Verified: Dec 2026
          </p>
          <DisclaimerBox />
        </div>
      </main>
    </div>
  );
};

export default DownloadsTemplatesPage;
