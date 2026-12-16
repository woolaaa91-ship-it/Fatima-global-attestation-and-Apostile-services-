import React, { useEffect, useState } from "react";
import {
  ChevronRight,
  Phone,
  GraduationCap,
  FileText,
  Briefcase,
  Check,
  ArrowRight,
} from "lucide-react";
import { ContentCard } from "./PageLayout";
import { DisclaimerBox } from "./DisclaimerBox";
import { FAQAccordion, FAQItem } from "./FAQAccordion";
import { RequiredDocumentsAndHolidayNotice } from "./RequiredDocumentsAndHolidayNotice";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { DirectWhatsAppConsultationBox } from "./DirectWhatsAppConsultationBox";
import { LiveActivityBadge } from "./LiveActivityBadge";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { applyRouteSEO } from "../utils/seo";
import { TECHNICAL_SERVICE_COUNTRY_FAQS } from "../data/consultantFaqs";
import { getCountryBySlug } from "../data/countryDirectory";
import { getCountryMasterProfile } from "../data/countryMasterProfiles";
import {
  CountryMasterWarningCard,
  CountryQuickFactTable,
  CountryVisaPurposeLinks,
  CountryRecentActivityCard,
  CountryAuthorityGrid,
  CountryFeesTimelineCard,
  CountryOnlineVerificationBox,
  CountryStoryAndGlobalCta,
} from "./CountryMasterSections";

interface UaeMofaAttestationPageProps {
  onNavigate?: (path: string) => void;
}

const UAE_PROCESS_STEPS = [
  {
    step: 1,
    title: "Indian State Verification (HRD/SDM)",
    description:
      "For educational documents, State HRD attestation is mandatory for UAE MOE Equivalency / Golden Visa (Delhi SDM works for select corporate visas). Personal documents require SDM/Home Department attestation; commercial documents require Chamber of Commerce.",
  },
  {
    step: 2,
    title: "MEA Normal Attestation (New Delhi)",
    description:
      "The document is submitted to the Ministry of External Affairs (MEA) in India for Normal Attestation (₹0 statutory government fee; authorized MEA outsourcing center fee ~₹84–₹90/doc applies — UAE does not accept Hague Apostille).",
  },
  {
    step: 3,
    title: "UAE Embassy Attestation (New Delhi)",
    description:
      "The MEA-attested document is attested by the UAE Embassy in New Delhi via VFS Global (official Mission fee: AED 150 for Personal/Educational; AED 2,000 for General Commercial; AED 150 via eDAS for Commercial Export Invoices/COO). Applicants can also opt for the UAE 'Two-in-One' combined Embassy + MOFA digital attestation in India.",
  },
  {
    step: 4,
    title: "UAE MOFA Attestation (Inside UAE or Two-in-One)",
    description:
      "Final validation by the UAE Ministry of Foreign Affairs (MOFA) (official MOFA fee: AED 150 for Personal/Educational & General Commercial when combined in Two-in-One — total AED 300 Personal/Edu, AED 2,150 General Commercial; standalone UAE MOFA Commercial fee AED 2,000 if not bundled), verifiable online at verify.mofa.gov.ae.",
  },
];

const DOCUMENT_CATEGORIES = [
  {
    badge: "ACADEMIC",
    title: "Educational Documents",
    route: "State HRD / SDM → MEA → UAE Embassy → UAE MOFA",
    description:
      "Degrees, Diplomas, Mark Sheets (Requires HRD + MEA + UAE Embassy + MOFA)",
    coveredDocuments: [
      "Degrees, Certificates and Diplomas",
      "Academic Transcripts and Mark Sheets",
      "School Leaving Certificates (SSC / HSC)",
      "Professional Qualification Certificates",
      "Migration and Provisional Certificates",
      "Other UAE Educational Certificates",
    ],
    icon: GraduationCap,
  },
  {
    badge: "PERSONAL",
    title: "Personal Documents",
    route: "Notary + SDM / State Home Dept → MEA → UAE Embassy → UAE MOFA",
    description:
      "Birth, Marriage, PCC, Affidavits, NOC (Requires SDM + MEA + UAE Embassy + MOFA)",
    coveredDocuments: [
      "Birth and Marriage Certificates",
      "Death Certificates",
      "Affidavits and Statutory Declarations",
      "Experience Letters and Salary Certificates",
      "Police Clearance Certificates (PCC)",
      "No Objection Certificates (NOC)",
      "Other UAE Personal / Civil Documents",
    ],
    icon: FileText,
  },
  {
    badge: "COMMERCIAL",
    title: "Commercial Documents",
    route: "Chamber of Commerce → MEA → UAE Embassy → UAE MOFA",
    description:
      "Invoices, POA, Incorporation, COO (Requires Chamber + MEA + UAE Embassy + MOFA)",
    coveredDocuments: [
      "Power of Attorney (PoA)",
      "Certificate of Origin and Commercial Invoices",
      "Company Incorporation Documents",
      "Export and Trade Certificates",
      "Memorandum and Articles of Association",
      "Other UAE Commercial / Business Documents",
    ],
    icon: Briefcase,
  },
];

export const UAE_MOFA_FAQS: FAQItem[] = [
  {
    question: "How do I verify my UAE MOFA attestation online?",
    answer:
      "The UAE Ministry of Foreign Affairs provides a digital verification portal on their official website where you can enter the document details (like the sticker number) to check the validity of the stamp.",
  },
  {
    question: "Can I skip the UAE Embassy and just get MOFA?",
    answer:
      "No. For Indian-issued documents, the UAE Embassy in India must stamp the document first. The UAE MOFA will only attest a document that already carries the UAE Embassy stamp.",
  },
  {
    question: "Is an MEA Apostille enough for UAE?",
    answer:
      "No. The UAE is NOT a member of the 1961 Hague Apostille Convention, so an Indian MEA Apostille sticker is NOT legally valid in the United Arab Emirates. Every Indian educational, personal, or commercial document must complete the full Non-Hague chain: State HRD/SDM or Chamber → MEA Normal Attestation → UAE Embassy (New Delhi) → UAE MOFA attestation.",
  },
  {
    question: "How long does the full UAE MOFA process take?",
    answer:
      "Timelines vary based on the document type and current embassy processing times. It generally takes a few weeks. We provide an estimated timeline after reviewing your documents.",
  },
  {
    question: "Do I need to send the original document, or can I send a color copy?",
    answer:
      "It depends strictly on your destination country and the receiving authority.\n\n• For MEA Apostille (Hague countries like UK, USA) and Gulf Embassy attestations (UAE, Saudi Arabia), original documents are generally required.\n• For certain countries or specific visa processes, notarized color copies might be accepted.\n• Do NOT send physical documents via courier before confirming with our team. Please share a clear scan of your document on WhatsApp first, and we will confirm the exact requirement for your specific destination.",
  },
  ...TECHNICAL_SERVICE_COUNTRY_FAQS,
];

export const UAE_MOFA_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: UAE_MOFA_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const UAE_WHATSAPP_URL = getWhatsAppUrl(
  "Hi, I need help with UAE MOFA Attestation"
);

export const UaeMofaAttestationPage: React.FC<UaeMofaAttestationPageProps> = ({
  onNavigate,
}) => {
  const [uaeSelection, setUaeSelection] = useState<{
    ids: string[];
    lastId: string | null;
  }>({ ids: [], lastId: null });
  const selectedUaeDocs = uaeSelection.ids;
  const lastSelectedDocId = uaeSelection.lastId;

  const handleToggleUaeDoc = (docId: string) => {
    setUaeSelection((prev) => {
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

  const handleClearAllUaeDocs = () => {
    setUaeSelection({ ids: [], lastId: null });
  };

  const buildCombinedUaeWhatsAppUrl = () => {
    const groupedSections = DOCUMENT_CATEGORIES.map((cat) => {
      const items = cat.coveredDocuments.filter((docItem) =>
        selectedUaeDocs.includes(`${cat.badge}::${docItem}`)
      );
      return items.length > 0 ? { title: cat.title, items } : null;
    }).filter(
      (group): group is { title: string; items: string[] } => group !== null
    );

    if (groupedSections.length === 0) {
      return UAE_WHATSAPP_URL;
    }

    if (groupedSections.length === 1) {
      const only = groupedSections[0];
      return getWhatsAppUrl(
        `Hello ${BUSINESS_CONFIG.shortName}, I need UAE Embassy + UAE MOFA Attestation (${only.title}) for:\n• ${only.items.join(
          "\n• "
        )}\n\nPlease share the required route, timeline, and fee breakdown.`
      );
    }

    const multiCategoryBody = groupedSections
      .map((g) => `${g.title}:\n• ${g.items.join("\n• ")}`)
      .join("\n\n");

    return getWhatsAppUrl(
      `Hello ${BUSINESS_CONFIG.shortName}, I need UAE Embassy + UAE MOFA Attestation for:\n\n${multiCategoryBody}\n\nPlease share the required route, timeline, and fee breakdown.`
    );
  };

  const selectedUaeDocLabels = selectedUaeDocs.map((id) =>
    id.includes("::") ? id.split("::").slice(1).join("::") : id
  );
  const uaeCountry = getCountryBySlug("united-arab-emirates")!;
  const masterProfile = getCountryMasterProfile(uaeCountry);

  useEffect(() => {
    applyRouteSEO("/countries/uae-mofa-attestation");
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
              UAE MOFA Attestation
            </span>
          </nav>
        </div>
      </div>

      {/* 1. Hero Section */}
      <header className="bg-[#0A192F] text-white py-8 sm:py-12 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-left">
          {/* Small Badge near H1 */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#0F766E] text-white text-xs font-bold uppercase tracking-wider">
              Embassy + MOFA Route
            </span>
            <span className="text-xs font-semibold text-teal-300 uppercase tracking-wider">
              United Arab Emirates
            </span>
          </div>

          {/* H1 (28-32px mobile-first) */}
          <h1 className="text-[28px] sm:text-[32px] lg:text-4xl font-extrabold text-white font-display tracking-tight leading-tight text-left">
            UAE MOFA Attestation Services from India
          </h1>

          {/* Subtitle Paragraph (16px Body) */}
          <p className="text-base text-slate-200 leading-relaxed max-w-3xl text-left">
            Complete assistance for authenticating Indian documents for use in the United Arab Emirates. We coordinate the mandatory chain: Indian State Verification, MEA, UAE Embassy, and the final UAE Ministry of Foreign Affairs (MOFA) stamping.
          </p>

          <div>
            <LiveActivityBadge
              variant="dark"
              serviceType="country"
              countryName="United Arab Emirates (UAE)"
              isApostilleMember={false}
            />
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={UAE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-teal-600 text-white text-sm font-bold shadow-xs transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
              <span>Request Document Pre-Check for UAE Visa</span>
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
        {/* Master Country Warning Card for UAE (Arabic translation + Non-Hague chain) */}
        <CountryMasterWarningCard profile={masterProfile} />

        {/* Verified Quick Fact Table for UAE */}
        <CountryQuickFactTable
          countryName="United Arab Emirates (UAE)"
          countryShortName="UAE"
          profile={masterProfile}
        />

        {/* Visa-Specific Quick Links for UAE */}
        <CountryVisaPurposeLinks
          countryShortName="UAE"
          profile={masterProfile}
          onNavigate={onNavigate}
        />

        {/* Recent Activity from Delhi Desk */}
        <CountryRecentActivityCard profile={masterProfile} />

        {/* 6. Disclaimer Box (Important) */}
        <DisclaimerBox text="Fatima Global Attestation is a private assistance agency. We are not a government department, embassy, or MOFA. We assist with document coordination, submission, and logistics. Final attestation is subject to the respective authorities' approval." />

        {/* 2. Content Block 1: Why UAE MOFA Attestation is Required (Card Style) */}
        <ContentCard title="Why UAE MOFA Attestation is Required">
          <p className="text-base text-slate-700 leading-relaxed text-left">
            The UAE Ministry of Foreign Affairs (MOFA) is the final authority that legalizes foreign documents for use inside the UAE. Whether you are moving for a job, sponsoring your family, or doing business, the UAE government requires documents to be fully authenticated to ensure their authenticity.
          </p>
        </ContentCard>

        {/* Interactive Pre-filled WhatsApp Consultation Box for UAE (Placed near top for immediate UX & Conversion) */}
        <DirectWhatsAppConsultationBox
          subjectName="United Arab Emirates (UAE)"
          shortName="UAE"
          countryIsoCode="AE"
          routeBadge="Non-Hague Route • State/SDM → MEA → UAE Embassy → UAE MOFA"
          kickerText="Direct Country Desk Consultation"
        />

        {/* 3. Content Block 2: The Step-by-Step Process (4 Vertical Numbered Steps/Cards) */}
        <ContentCard title="The Step-by-Step Process">
          <div className="space-y-4 pt-1">
            {UAE_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-xl bg-[#F3F4F6] border border-slate-200 text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0A192F] text-white text-sm font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  {item.step}
                </div>
                <div className="space-y-1 min-w-0 flex-1">
                  <h3 className="text-base font-bold text-[#0A192F] font-display leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-base text-slate-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ContentCard>

        {/* Why Documents Get Rejected + UAE Embassy & Authority Details */}
        <CountryAuthorityGrid countryShortName="UAE" profile={masterProfile} />

        {/* Official UAE MOFA / Embassy Fees & Realistic Timelines */}
        <CountryFeesTimelineCard countryShortName="UAE" profile={masterProfile} />

        {/* 4. Content Block 3: Interactive Document Categories & Covered Documents (3 Cards Grid) */}
        <ContentCard title="Document Categories & Covered Documents (Tap to Select)">
          <p className="text-xs sm:text-sm text-slate-600 mb-3">
            {selectedUaeDocs.length === 0 ? (
              <>
                <strong className="text-[#0A192F]">Tap the documents you have</strong>{" "}
                across Educational, Personal, or Commercial categories to activate{" "}
                <strong className="text-[#0A192F]">Ask now</strong> right below your selection.
              </>
            ) : (
              <>
                <strong className="text-[#0F766E] tabular-nums">
                  {selectedUaeDocs.length}{" "}
                  {selectedUaeDocs.length === 1 ? "document" : "documents"}{" "}
                  selected
                </strong>{" "}
                — tap more documents across any category or click{" "}
                <strong className="text-[#0A192F]">Ask now</strong> below your active selection.
              </>
            )}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-1 items-start">
            {DOCUMENT_CATEGORIES.map((category, idx) => {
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
                          const isDocSelected = selectedUaeDocs.includes(docId);
                          const isDefaultUnselectedAnchor =
                            selectedUaeDocs.length === 0 && docIdx === 0;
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
                                onClick={() => handleToggleUaeDoc(docId)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    handleToggleUaeDoc(docId);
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
                                    selectedUaeDocs.length > 0
                                      ? "border-teal-400/45"
                                      : "border-white/15"
                                  }`}
                                >
                                  <div className="flex items-center gap-2 min-w-0 flex-1">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (selectedUaeDocs.length > 0) {
                                          handleClearAllUaeDocs();
                                        } else {
                                          handleToggleUaeDoc(docId);
                                        }
                                      }}
                                      aria-label={
                                        selectedUaeDocs.length > 0
                                          ? "Clear all selected documents"
                                          : `Select ${docItem}`
                                      }
                                      className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 cursor-pointer"
                                    >
                                      <span
                                        className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                                          selectedUaeDocs.length > 0
                                            ? "bg-white text-[#0A192F]"
                                            : "bg-white/15 border border-white/40 text-transparent"
                                        }`}
                                      >
                                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                                      </span>
                                    </button>
                                    <div className="min-w-0">
                                      <span className="text-[11px] sm:text-xs font-extrabold text-white block leading-tight tabular-nums">
                                        {selectedUaeDocs.length === 0
                                          ? "Tap the documents you have"
                                          : `${selectedUaeDocs.length} ${
                                              selectedUaeDocs.length === 1
                                                ? "document"
                                                : "documents"
                                            } selected`}
                                      </span>
                                      {selectedUaeDocs.length > 0 && (
                                        <span className="text-[10px] text-teal-300 block truncate mt-0.5">
                                          {selectedUaeDocLabels.join(", ")}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  {selectedUaeDocs.length > 0 ? (
                                    <a
                                      href={buildCombinedUaeWhatsAppUrl()}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      aria-label={`${selectedUaeDocs.length} ${
                                        selectedUaeDocs.length === 1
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

        {/* 5. Official Verification Box (UAE MOFA verify.mofa.gov.ae + e-Sanad + MEA) */}
        <CountryOnlineVerificationBox
          countryShortName="UAE"
          profile={masterProfile}
          onNavigate={onNavigate}
        />

        {/* Standard Required Documents & UAE Embassy / MOFA Working-Days Holiday Notice */}
        <RequiredDocumentsAndHolidayNotice
          variant="country"
          contextLabel="UAE Embassy & MOFA Attestation"
          onNavigate={onNavigate}
        />

        {/* 7. FAQs Section (Using Reusable FAQAccordion) */}
        <FAQAccordion
          title="Frequently Asked Questions"
          items={UAE_MOFA_FAQS}
        />

        {/* 8. Human-Touching Story Quote + Peace of Mind Promise + Global Sales CTA */}
        <CountryStoryAndGlobalCta
          countryName="United Arab Emirates (UAE)"
          countryShortName="UAE"
          profile={masterProfile}
        />
      </main>
    </div>
  );
};
