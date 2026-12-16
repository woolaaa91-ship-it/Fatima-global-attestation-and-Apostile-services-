import React, { useEffect, useState, useRef } from "react";
import { ServiceItem, SERVICES } from "../data/services";
import { getDedicatedPageByPath } from "../data/dedicatedPages";
import { QuoteForm } from "./QuoteForm";
import { getWhatsAppUrl, BUSINESS_CONFIG } from "../config/business";
import {
  ChevronRight,
  CheckCircle2,
  FileText,
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  Phone,
  Compass,
  BookOpen,
  ShieldCheck,
  Check,
  Globe,
  Loader2,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { BrandLogo } from "./BrandLogo";
import { CountryDirectory } from "./CountryDirectory";
import { DisclaimerBox } from "./DisclaimerBox";
import { DirectWhatsAppConsultationBox } from "./DirectWhatsAppConsultationBox";
import { DocumentSafetyTrustSection } from "./DocumentSafetyTrustSection";
import { RequiredDocumentsAndHolidayNotice } from "./RequiredDocumentsAndHolidayNotice";
import { ServicePathwaySwitcher } from "./ServicePathwaySwitcher";
import { LiveActivityBadge } from "./LiveActivityBadge";
import { StickyPageTabs } from "./StickyPageTabs";
import { StoryQuote, PeaceOfMindPromise } from "./StoryQuote";
import { applyRouteSEO } from "../utils/seo";
import {
  scrollToSectionById,
  scrollToRouteResult,
  useAccordionScrollAnchor,
} from "../utils/modalHistory";
import { useFaqJsonLd } from "../hooks/useFaqJsonLd";
import { INITIAL_KNOWLEDGE_RECORDS } from "../data/knowledgeBase";
import { resolveDestinationRoute } from "../utils/routeFinderResolver";
import {
  SmartDestinationSelector,
  useSmartDestinationState,
} from "./SmartDestinationSelector";
import {
  SmartDocumentSelector,
  useSmartDocumentState,
} from "./SmartDocumentSelector";
import { openGlobalPriorityCallModal } from "../utils/priorityCallBus";
import { buildContextWhatsAppCtaLabel } from "../utils/whatsappCta";

interface ServicePageProps {
  service: ServiceItem;
  onNavigate: (path: string) => void;
}

const RETURN_DELIVERY_FAQ = {
  question: "How will I get my original documents back?",
  answer:
    "Once the final attestation is complete, we share a photo of the final document. We then dispatch it via insured, trackable courier (like BlueDart) to your address. The tracking number is shared with you on WhatsApp immediately.",
};

const PERSONAL_COVERED_DOCUMENTS = [
  "Birth and Marriage Certificates",
  "Death Certificates",
  "Affidavits and Statutory Declarations",
  "Experience Letters and Salary Certificates",
  "Police Clearance Certificates (PCC)",
  "No Objection Certificates (NOC)",
  "Other Personal / Civil Documents",
];

interface PersonalDocOption {
  id: string;
  title: string;
  subtitle: string;
  routeBadge: string;
  shortRoute: string;
  bgTintClass: string;
  illustration: React.ReactNode;
}

const PERSONAL_INTERACTIVE_CARDS: PersonalDocOption[] = [
  {
    id: "pers-birth-marriage",
    title: "Birth and Marriage Certificates",
    subtitle: "For spouse visas, family sponsorship, child birth registration & PR.",
    routeBadge: "Notary + SDM / State Home Dept → MEA Apostille",
    shortRoute: "Notary + SDM / State Home Dept → MEA Apostille",
    bgTintClass: "bg-[#FBECE8]",
    illustration: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" aria-hidden="true">
        <rect x="12" y="10" width="34" height="42" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <path d="M29 18C27.8 16.5 25.5 16.5 24.5 18C23.5 19.5 24.5 21.5 29 24.5C33.5 21.5 34.5 19.5 33.5 18C32.5 16.5 30.2 16.5 29 18Z" fill="#E11D48" />
        <line x1="18" y1="29" x2="38" y2="29" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <line x1="18" y1="35" x2="34" y2="35" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <circle cx="39" cy="43" r="7.5" stroke="#D97706" strokeWidth="2.6" fill="none" />
        <circle cx="48" cy="41" r="7.5" stroke="#F59E0B" strokeWidth="2.6" fill="none" />
      </svg>
    ),
  },
  {
    id: "pers-death-cert",
    title: "Death Certificates",
    subtitle: "For legal heir claims, overseas insurance, GOSI & family estate matters.",
    routeBadge: "Notary + SDM / State Home Dept → MEA Apostille",
    shortRoute: "Notary + SDM / State Home Dept → MEA Apostille",
    bgTintClass: "bg-[#EAEFF5]",
    illustration: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" aria-hidden="true">
        <rect x="14" y="10" width="36" height="44" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <rect x="20" y="18" width="24" height="6" rx="2" fill="#0B2545" />
        <line x1="20" y1="31" x2="42" y2="31" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <line x1="20" y1="38" x2="36" y2="38" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <circle cx="40" cy="44" r="5" fill="#0F766E" />
      </svg>
    ),
  },
  {
    id: "pers-affidavits",
    title: "Affidavits and Statutory Declarations",
    subtitle: "Single status/unmarried, name mismatch, birth & financial support affidavits.",
    routeBadge: "Notary + SDM / State Home Dept → MEA Apostille",
    shortRoute: "Notary + SDM / State Home Dept → MEA Apostille",
    bgTintClass: "bg-[#EAF2FD]",
    illustration: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" aria-hidden="true">
        <rect x="14" y="10" width="34" height="42" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <line x1="20" y1="22" x2="42" y2="22" stroke="#0B2545" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="20" y1="29" x2="38" y2="29" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <line x1="20" y1="36" x2="34" y2="36" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <circle cx="42" cy="44" r="6" fill="#D97706" />
        <path d="M39 44L41 46L45 42" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "pers-experience-salary",
    title: "Experience Letters and Salary Certificates",
    subtitle: "Employment experience certificates, relieving letters & HR salary proofs.",
    routeBadge: "Notary + SDM / State Home Dept → MEA Apostille",
    shortRoute: "Notary + SDM / State Home Dept → MEA Apostille",
    bgTintClass: "bg-[#F6EFE2]",
    illustration: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" aria-hidden="true">
        <rect x="18" y="10" width="32" height="40" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <line x1="24" y1="22" x2="44" y2="22" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <line x1="24" y1="29" x2="40" y2="29" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <rect x="8" y="28" width="26" height="20" rx="4" fill="#0B2545" />
        <rect x="18" y="36" width="6" height="4" rx="1" fill="#FBBF24" />
      </svg>
    ),
  },
  {
    id: "pers-pcc",
    title: "Police Clearance Certificates (PCC)",
    subtitle: "Passport Office (PSK/RPO) & Police PCC for work permits and residency.",
    routeBadge: "Notary + SDM / RPO → MEA Apostille",
    shortRoute: "Notary + SDM / RPO Verification → MEA Apostille",
    bgTintClass: "bg-[#E0F2FE]",
    illustration: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" aria-hidden="true">
        <rect x="12" y="10" width="34" height="42" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <line x1="18" y1="20" x2="38" y2="20" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <line x1="18" y1="27" x2="34" y2="27" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <path d="M44 26L54 30V39C54 46 49.5 51.5 44 54C38.5 51.5 34 46 34 39V30L44 26Z" fill="#0F766E" />
        <path d="M40 40L43 43L49 37" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "pers-noc",
    title: "No Objection Certificates (NOC)",
    subtitle: "Parental travel consent for minors, family NOCs & statutory clearances.",
    routeBadge: "Notary + SDM / State Home Dept → MEA Apostille",
    shortRoute: "Notary + SDM / State Home Dept → MEA Apostille",
    bgTintClass: "bg-[#E6F6EC]",
    illustration: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" aria-hidden="true">
        <rect x="14" y="10" width="36" height="44" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <line x1="20" y1="22" x2="42" y2="22" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <line x1="20" y1="29" x2="38" y2="29" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <circle cx="38" cy="42" r="7" fill="#0F766E" />
        <path d="M35 42L37.5 44.5L42 39.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "pers-other-documents",
    title: "Other Personal Documents",
    subtitle: "Divorce Decree, Adoption Deed, Medical Fitness, POA or custom civil files.",
    routeBadge: "Notary + SDM / State Home Dept → MEA Apostille",
    shortRoute: "Notary + SDM / State Home Dept → MEA Apostille",
    bgTintClass: "bg-[#EAEFF5]",
    illustration: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" aria-hidden="true">
        <rect x="14" y="12" width="36" height="40" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <path d="M32 22V42M22 32H42" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
];

const PERSONAL_DESTINATIONS = [
  { label: "Italy / France / Spain / Austria (Hague Apostille)", isHague: true, isSaudi: false, isGermany: false },
  { label: "United Kingdom (UK) / United States (USA) (Hague Apostille)", isHague: true, isSaudi: false, isGermany: false },
  { label: "Australia / New Zealand / Netherlands / Poland (Hague Apostille)", isHague: true, isSaudi: false, isGermany: false },
  { label: "Oman / Bahrain (Hague Apostille — No Embassy Needed)", isHague: true, isSaudi: false, isGermany: false },
  { label: "Kingdom of Saudi Arabia (KSA — NO MEA Apostille • Embassy & MOFA)", isHague: false, isSaudi: true, isGermany: false },
  { label: "United Arab Emirates (UAE — MEA Normal + UAE Embassy + MOFA)", isHague: false, isSaudi: false, isGermany: false },
  { label: "Qatar / Kuwait / China (MEA Normal + Embassy Legalization)", isHague: false, isSaudi: false, isGermany: false },
  { label: "Germany (Special Rule — HCCH Art. 12 Objection / Consular Verification)", isHague: false, isSaudi: false, isGermany: true },
  { label: "Other Hague Convention Country (125+ Nations)", isHague: true, isSaudi: false, isGermany: false },
];

export const ServicePage: React.FC<ServicePageProps> = ({ service, onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const captureFaqBeforeOpen = useAccordionScrollAnchor(openFaqIndex);

  // Interactive Personal Document Selection & Route Finder State (unselected by default)
  const personalDocState = useSmartDocumentState({ initialValue: "" });
  const selectedPersonalDocTitle = personalDocState.effectiveLabel;
  const personalDestState = useSmartDestinationState({
    initialCountry: "",
    docCategory: "personal",
    docType: selectedPersonalDocTitle,
  });
  const [checkedPersonalRoute, setCheckedPersonalRoute] = useState<{
    docTitle: string;
    destLabel: string;
  }>({
    docTitle: "",
    destLabel: "",
  });
  const isPersonalRouteBlocked =
    personalDocState.isBlocked || personalDestState.isBlocked;
  const [isCheckingPersonalRoute, setIsCheckingPersonalRoute] =
    useState<boolean>(false);
  const [personalRouteFlash, setPersonalRouteFlash] = useState<boolean>(false);
  const personalRouteResultRef = useRef<HTMLDivElement | null>(null);
  const personalCardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [selectedPersonalCardIds, setSelectedPersonalCardIds] = useState<string[]>([
    "pers-birth-marriage",
  ]);
  const [activePersonalAnchorId, setActivePersonalAnchorId] = useState<string>(
    "pers-birth-marriage"
  );
  const [selectedCoveredListItems, setSelectedCoveredListItems] = useState<string[]>([
    "Birth and Marriage Certificates",
  ]);
  const [activeCoveredAnchorItem, setActiveCoveredAnchorItem] = useState<string>(
    "Birth and Marriage Certificates"
  );
  const [selectedEligibleDocs, setSelectedEligibleDocs] = useState<string[]>([]);
  const [activeEligibleAnchorKey, setActiveEligibleAnchorKey] = useState<string>("");

  const handleToggleCoveredPersonalItem = (docItem: string) => {
    setSelectedCoveredListItems((prev) => {
      const exists = prev.includes(docItem);
      const next = exists ? prev.filter((d) => d !== docItem) : [...prev, docItem];
      if (!exists) {
        setActiveCoveredAnchorItem(docItem);
      } else if (next.length > 0) {
        setActiveCoveredAnchorItem(next[next.length - 1]);
      } else {
        setActiveCoveredAnchorItem(docItem);
      }
      return next;
    });
  };

  const handleToggleEligibleDoc = (anchorKey: string, doc: string) => {
    setSelectedEligibleDocs((prev) => {
      const exists = prev.includes(doc);
      const next = exists ? prev.filter((item) => item !== doc) : [...prev, doc];
      if (!exists) {
        setActiveEligibleAnchorKey(anchorKey);
      } else if (next.length > 0) {
        const lastDoc = next[next.length - 1];
        const foundCatIdx = (service.eligibleDocuments || []).findIndex((c) => {
          const allItems = [
            ...c.items,
            ...(!c.items.some((item) => /\bother\b/i.test(item))
              ? [`Other ${c.category} Document`]
              : []),
          ];
          return allItems.includes(lastDoc);
        });
        setActiveEligibleAnchorKey(
          foundCatIdx >= 0 ? `${foundCatIdx}::${lastDoc}` : anchorKey
        );
      } else {
        setActiveEligibleAnchorKey(anchorKey);
      }
      return next;
    });
  };

  useEffect(() => {
    setOpenFaqIndex(null);
    const firstEligibleDoc = service.eligibleDocuments?.[0]?.items?.[0];
    setSelectedEligibleDocs(firstEligibleDoc ? [firstEligibleDoc] : []);
    setActiveEligibleAnchorKey(firstEligibleDoc ? `0::${firstEligibleDoc}` : "");
    applyRouteSEO(service.slug);
  }, [service.slug, service.eligibleDocuments]);

  const serviceFaqs = React.useMemo(() => {
    const base = service.faqs || [];
    if (
      base.some((f) =>
        f.question.toLowerCase().includes("get my original documents back")
      )
    ) {
      return base;
    }
    return [...base, RETURN_DELIVERY_FAQ];
  }, [service.faqs]);

  useFaqJsonLd(serviceFaqs, {
    title: `Frequently Asked Questions for ${service.shortTitle}`,
  });

  // Find related service objects
  const relatedServicesList = SERVICES.filter((s) =>
    service.relatedServices.includes(s.slug)
  );

  return (
    <div className="bg-slate-50 min-h-screen w-full max-w-full overflow-x-clip">
      {/* Sleek Horizontal Service Navigation Bar */}
      <ServicePathwaySwitcher
        currentPath={service.slug}
        onNavigate={onNavigate}
        variant="light"
      />

      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 min-w-0" aria-label="Breadcrumb">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              className="hover:text-slate-900 transition-colors shrink-0"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/#services");
              }}
              className="hover:text-slate-900 transition-colors shrink-0"
            >
              Services
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-900 font-semibold truncate">
              {service.shortTitle}
            </span>
          </nav>
        </div>
      </div>

      {/* Service Header / Hero Banner */}
      <header className="bg-white border-b border-slate-200 py-8 sm:py-14">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 min-w-0 space-y-4">
              <span className="text-xs font-semibold text-teal-800 uppercase tracking-wider block">
                {service.badge}
              </span>
              
              {/* Single Clear H1 Heading */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 font-display tracking-tight leading-tight">
                {service.title}
              </h1>

              {/* Introductory Paragraph */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                {service.intro}
              </p>

              {/* Live Social Proof Activity Badge */}
              <div className="pt-1">
                <LiveActivityBadge
                  variant="light"
                  serviceType={
                    service.id === "saudi-death-claim"
                      ? "saudi-claim"
                      : service.id === "translation"
                      ? "translation"
                      : "shared"
                  }
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href={getWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-lg shadow-xs transition-colors group"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>Send Scan for Pre-Check</span>
                </a>

                <a
                  href={`tel:${BUSINESS_CONFIG.telPhone}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-teal-700" />
                  <span>Talk to a Delhi Specialist</span>
                </a>

                <a
                  href="#service-quote"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("#service-quote");
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors"
                >
                  <span>Request Transparent Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 text-teal-700" />
                </a>
              </div>
            </div>

            {/* Service Hero 16:9 Visual Banner */}
            <div className="lg:col-span-5 min-w-0">
              <figure className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                <div className="relative aspect-video w-full overflow-hidden bg-[#0A192F]">
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={`Fatima Global ${service.title} - ${service.badge} Step-by-Step Legalization Guide in New Delhi`}
                      width={1280}
                      height={720}
                      loading="eager"
                      fetchPriority="high"
                      decoding="sync"
                      className="w-full h-full object-cover object-center block"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0A192F] via-[#0E2442] to-[#0D4A56] flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-12 h-12 rounded-2xl bg-teal-500/15 border border-teal-400/35 flex items-center justify-center mb-2.5 shadow-xs">
                        <ShieldCheck className="w-6 h-6 text-amber-300" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
                        {service.badge}
                      </span>
                      <span className="text-sm font-extrabold text-white mt-1 font-display line-clamp-2">
                        {service.shortTitle}
                      </span>
                    </div>
                  )}
                </div>
                <figcaption className="px-3.5 py-2.5 bg-slate-50 text-[11px] text-slate-600 text-center border-t border-slate-100 leading-snug">
                  {service.slug === "/sdm-apostille-services"
                    ? "Fast-track Hague route: Notary & Delhi SDM pre-authentication followed by QR-coded MEA Apostille."
                    : service.slug === "/sdm-mea-attestation"
                    ? "Non-Hague route: Notary & Delhi SDM authentication followed by MEA Normal Attestation stamp before Embassy legalization."
                    : service.slug === "/personal-document-attestation"
                    ? "Verified personal records checklist: Birth, Marriage, PCC, Single Status & Affidavits processed via New Delhi."
                    : "Authentication assistance compliant with MEA and consular standards."}
                </figcaption>
              </figure>
            </div>

          </div>
        </div>
      </header>

      {/* Sticky On-Page Navigation Bar Right Below Hero */}
      <StickyPageTabs
        tabs={[
          { id: "service-overview", label: "Overview & Steps", icon: "services" },
          { id: "document-safety-protocol", label: "Document Safety", icon: "safety" },
          { id: "zero-risk-process", label: "Process", icon: "process" },
          { id: "service-faqs", label: "FAQs", icon: "faqs" },
          { id: "service-quote", label: "Get Quote", icon: "quote" },
        ]}
      />

      {/* =====================================================================
          INTERACTIVE PERSONAL DOCUMENTS ENQUIRY & VISUAL SELECTOR
          (/personal-document-attestation shows 3-selector WhatsApp enquiry at top;
           SDM service pages retain #personal-route-finder)
         ===================================================================== */}
      {(service.slug === "/personal-document-attestation" ||
        service.slug === "/sdm-apostille-services" ||
        service.slug === "/sdm-mea-attestation") && (
        <>
          {service.slug === "/personal-document-attestation" ? (
            <section
              id="personal-whatsapp-enquiry"
              className="py-6 sm:py-9 bg-white border-b border-slate-200 scroll-mt-20"
            >
              <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8">
                <DirectWhatsAppConsultationBox
                  subjectName={service.title}
                  shortName={service.shortTitle}
                  routeBadge="Notary · SDM / State Home Dept · MEA"
                  kickerText="Direct Personal Desk Consultation"
                />
              </div>
            </section>
          ) : (
            <section
              id="personal-route-finder"
              className="py-6 sm:py-9 bg-white border-b border-slate-200 scroll-mt-20"
            >
              <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8">
              <div className="rounded-2xl bg-gradient-to-br from-[#0A192F] via-[#0E2442] to-[#0D4A56] text-white p-4 sm:p-6 shadow-md border border-teal-500/30 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-teal-300 block">
                      Personal Documents • Route Verification
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold text-white font-display">
                      Notary + SDM / State Home Dept → MEA Apostille
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-200 bg-amber-400/15 border border-amber-300/30 px-2.5 py-1 rounded-full self-start sm:self-center">
                    <Globe className="w-3.5 h-3.5 text-amber-300" />
                    <span>Hague Apostille &amp; Embassy Routes</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
                  <div className="sm:col-span-5">
                    <SmartDocumentSelector
                      id="personal-rf-doc"
                      label="1. Select Personal Document"
                      mode="catalog-category"
                      priorityCategory="personal"
                      theme="dark"
                      includeMultipleOption={false}
                      placeholder="Search doc (e.g., Birth, Marriage, PCC)..."
                      otherOptionLabel="Other Personal / Civil Document (Specify)"
                      customPlaceholder="Type doc (e.g., Adoption Deed, Single Status)..."
                      selectedValue={personalDocState.selectedValue}
                      customValue={personalDocState.customValue}
                      onSelectValue={personalDocState.setSelectedValue}
                      onCustomValueChange={personalDocState.setCustomValue}
                      validation={personalDocState.validation}
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <SmartDestinationSelector
                      id="personal-rf-dest"
                      label="2. Select Destination Country (125+)"
                      mode="all"
                      selectedCountry={personalDestState.selectedCountry}
                      customCountry={personalDestState.customCountry}
                      onSelectCountry={personalDestState.setSelectedCountry}
                      onCustomCountryChange={personalDestState.setCustomCountry}
                      validation={personalDestState.validation}
                      contextLabel="Personal Document Attestation / Apostille"
                    />
                  </div>

                  <div className="sm:col-span-3 sm:pt-5">
                    <button
                      type="button"
                      onClick={() => {
                        if (
                          isPersonalRouteBlocked ||
                          !selectedPersonalDocTitle ||
                          !personalDestState.effectiveCountryName
                        )
                          return;
                        if (
                          typeof document !== "undefined" &&
                          document.activeElement instanceof HTMLElement
                        ) {
                          document.activeElement.blur();
                        }
                        setIsCheckingPersonalRoute(true);
                        const nextCountry =
                          personalDestState.effectiveCountryName;
                        setTimeout(() => {
                          setCheckedPersonalRoute({
                            docTitle: selectedPersonalDocTitle,
                            destLabel: nextCountry,
                          });
                          setIsCheckingPersonalRoute(false);
                          setPersonalRouteFlash(true);
                          window.requestAnimationFrame(() => {
                            window.requestAnimationFrame(() => {
                              scrollToRouteResult(personalRouteResultRef.current);
                            });
                          });
                          setTimeout(() => setPersonalRouteFlash(false), 900);
                        }, 180);
                      }}
                      disabled={
                        isCheckingPersonalRoute || isPersonalRouteBlocked
                      }
                      className={`w-full py-2.5 px-4 rounded-xl font-extrabold text-xs sm:text-sm shadow-sm transition-all duration-200 inline-flex items-center justify-center gap-1.5 ${
                        isPersonalRouteBlocked
                          ? "bg-slate-600 text-slate-300 border border-slate-500 cursor-not-allowed opacity-75"
                          : checkedPersonalRoute.destLabel !==
                              personalDestState.effectiveCountryName ||
                            checkedPersonalRoute.docTitle !==
                              selectedPersonalDocTitle
                          ? "bg-[#F59E0B] hover:bg-[#D97706] text-[#0A192F] ring-2 ring-amber-300/90 shadow-lg shadow-amber-500/20 cursor-pointer active:scale-[0.98]"
                          : "bg-[#14B8A6] hover:bg-teal-400 text-[#0A192F] cursor-pointer active:scale-[0.98]"
                      }`}
                    >
                      {isCheckingPersonalRoute ? (
                        <>
                          <Loader2 className="w-4 h-4 text-[#0A192F] animate-spin shrink-0" />
                          <span>Checking...</span>
                        </>
                      ) : (
                        <>
                          {!isPersonalRouteBlocked &&
                          (checkedPersonalRoute.destLabel !==
                            personalDestState.effectiveCountryName ||
                            checkedPersonalRoute.docTitle !==
                              selectedPersonalDocTitle) ? (
                            <span
                              className="w-2 h-2 rounded-full bg-[#0A192F] animate-ping shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                          )}
                          <span>
                            {personalDocState.isUnselected
                              ? "Select Document"
                              : personalDocState.isBlocked
                              ? "Enter Valid Doc"
                              : personalDestState.isUnselected
                              ? "Select Country"
                              : personalDestState.isBlocked
                              ? "Enter Valid Country"
                              : checkedPersonalRoute.destLabel &&
                                (checkedPersonalRoute.destLabel !==
                                  personalDestState.effectiveCountryName ||
                                  checkedPersonalRoute.docTitle !==
                                    selectedPersonalDocTitle)
                              ? "Check Updated Route"
                              : "Check Route"}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {!checkedPersonalRoute.destLabel || !checkedPersonalRoute.docTitle ? (
                  <div
                    ref={personalRouteResultRef}
                    className="rounded-xl border border-dashed border-teal-400/40 bg-white/5 px-4 py-3.5 flex items-start gap-3"
                  >
                    <Globe className="w-4.5 h-4.5 text-teal-300 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-white">
                        {!isPersonalRouteBlocked
                          ? 'Both fields ready — tap "Check Route" above to view your verified sequence'
                          : 'Search or select your personal document and destination country above, then tap "Check Route"'}
                      </p>
                      <p className="text-[11px] sm:text-xs text-slate-200 leading-relaxed">
                        {selectedPersonalDocTitle ? (
                          <>
                            Choose from 125+ countries to verify whether your{" "}
                            <strong className="text-teal-200">{selectedPersonalDocTitle}</strong>{" "}
                            needs SDM + MEA Apostille or Full Embassy &amp; MOFA Legalization.
                          </>
                        ) : (
                          <>
                            Verify whether your Birth, Marriage, PCC, or Affidavit needs 2–3 day SDM + MEA Apostille or Full Embassy &amp; MOFA Legalization.
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                ) : (() => {
                  const matchedCard =
                    PERSONAL_INTERACTIVE_CARDS.find(
                      (c) => c.title === checkedPersonalRoute.docTitle
                    ) || {
                      id: "custom-personal",
                      title: checkedPersonalRoute.docTitle,
                      subtitle: "",
                      routeBadge: "Notary + SDM / State Home Dept → MEA Apostille",
                      shortRoute: "Notary + SDM / State Home Dept → MEA Apostille",
                      bgTintClass: "",
                      illustration: null,
                    };
                  const matchedResolved = resolveDestinationRoute({
                    rawCountry: checkedPersonalRoute.destLabel,
                    docCategory: "personal",
                    docType: matchedCard.title,
                    knowledgeRecords: INITIAL_KNOWLEDGE_RECORDS,
                  });
                  const finalChain = matchedResolved.isGermany
                    ? "German Mission Consular Verification / Sworn German Translation (NO Indian MEA Apostille — HCCH Art. 12 Objection)"
                    : matchedResolved.isSaudi
                    ? "Notary + SDM / State Home Dept → MEA Normal Attestation (₹0 Govt Fee) → Royal Saudi Embassy → Saudi MOFA (NO MEA Apostille)"
                    : matchedResolved.isChina
                    ? "Notary + SDM / State Home Dept → MEA Normal Attestation (₹0 Govt Fee) → Chinese Embassy Legalization (HCCH Art. 12 Objection)"
                    : matchedResolved.isHagueConventionApplicable === false
                    ? `Notary + SDM / State Home Dept → MEA Normal Attestation (₹0 Govt Fee) → ${checkedPersonalRoute.destLabel} Embassy + MOFA`
                    : `${matchedCard.shortRoute} (₹50 MEA Statutory Fee — No Embassy Needed)`;
                  const rfWhatsAppMsg = `Hello ${BUSINESS_CONFIG.shortName}, I checked the Personal Document Route for ${matchedCard.title} (${checkedPersonalRoute.destLabel}). Chain: ${finalChain}. Please share the timeline and charges.`;

                  return (
                    <div
                      ref={personalRouteResultRef}
                      className={`rounded-xl border px-4 py-3.5 transition-all duration-300 ${
                        personalRouteFlash
                          ? "bg-emerald-900/95 border-amber-300 ring-2 ring-amber-300/80 shadow-lg"
                          : matchedResolved.isHagueConventionApplicable === false
                          ? "bg-amber-950/75 border-amber-400/50"
                          : "bg-emerald-950/85 border-emerald-400/40"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/25 border border-emerald-400/40 text-[10px] font-extrabold uppercase tracking-wider text-emerald-200">
                            <CheckCircle2 className="w-3 h-3 text-emerald-300 shrink-0" />
                            <span>
                              Route Verified • {matchedCard.title}
                            </span>
                          </span>
                          <p className="text-xs sm:text-sm font-extrabold text-white pt-0.5">
                            Standard Chain:{" "}
                            <span className="text-amber-300">{finalChain}</span>
                          </p>
                          <p className="text-[11px] sm:text-xs text-teal-200">
                            Destination:{" "}
                            <strong className="text-white">
                              {checkedPersonalRoute.destLabel}
                            </strong>{" "}
                            • Fast-Track New Delhi SDM (2–3 Working Days) or
                            State Home Dept available.
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              openGlobalPriorityCallModal({
                                defaultDocument: matchedCard.title,
                                defaultNote: `Need attestation guidance for ${matchedCard.title} to ${checkedPersonalRoute.destLabel}.`,
                              })
                            }
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 text-[#0A192F] text-xs font-extrabold transition-colors shadow-xs shrink-0 cursor-pointer"
                          >
                            <Phone className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                            <span>Book Priority Call</span>
                          </button>

                          <a
                            href={getWhatsAppUrl(rfWhatsAppMsg)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-colors shrink-0"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" />
                            <span>
                              {buildContextWhatsAppCtaLabel({
                                country: checkedPersonalRoute.destLabel,
                                fallback: "Get Exact Quote on WhatsApp",
                              })}
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </section>
          )}

          {/* 2. Interactive 6-Card Personal Document Selector + Covered Personal Documents Card */}
          <section className="py-8 sm:py-11 bg-white border-b border-slate-200 overflow-x-hidden">
            <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-8">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#0F766E]">
                  <span className="w-6 h-0.5 bg-[#0F766E] rounded-full" />
                  <span>Personal Documents • Notary + SDM / State Home Dept → MEA Apostille</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight leading-tight">
                  Select your personal documents. We&apos;ll take it from here.
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Tick one or more personal certificates below — the{" "}
                  <strong className="text-[#0A192F]">Ask now</strong> bar appears
                  right under your selection so you can send a single combined
                  enquiry on WhatsApp.
                </p>
              </div>

              {(() => {
                const selectedTitles = PERSONAL_INTERACTIVE_CARDS.filter((c) =>
                  selectedPersonalCardIds.includes(c.id)
                ).map((c) => c.title);

                const multiPersonalWhatsAppMsg =
                  selectedTitles.length > 0
                    ? `Hello ${BUSINESS_CONFIG.shortName}, I need Personal Document Attestation / MEA Apostille (Notary + SDM / State Home Dept → MEA Apostille) for:\n• ${selectedTitles.join("\n• ")}\n\nPlease share the process, timeline, and fee estimate.`
                    : `Hello ${BUSINESS_CONFIG.shortName}, I need assistance with Personal Document Attestation / MEA Apostille. Please guide me.`;

                const renderPersonalActionBar = () => (
                  <div className="mt-2.5 rounded-2xl bg-[#0A192F] text-white px-3.5 sm:px-5 py-3 shadow-lg border border-teal-400/35 flex items-center justify-between gap-2.5 transition-all duration-200">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (selectedPersonalCardIds.length > 0) {
                            setSelectedPersonalCardIds([]);
                          } else {
                            setSelectedPersonalCardIds([activePersonalAnchorId]);
                          }
                        }}
                        className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                          selectedPersonalCardIds.length > 0
                            ? "bg-white text-[#0A192F]"
                            : "bg-white/15 border border-white/40 text-transparent"
                        }`}
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </button>
                      <div className="min-w-0">
                        <span className="text-xs sm:text-sm font-extrabold text-white block leading-tight">
                          {selectedPersonalCardIds.length === 0
                            ? "Tap the personal documents you have"
                            : selectedPersonalCardIds.length === 1
                            ? "1 personal document selected"
                            : `${selectedPersonalCardIds.length} personal documents selected`}
                        </span>
                        {selectedTitles.length > 0 && (
                          <span className="text-[11px] sm:text-xs font-semibold text-teal-300 truncate block mt-0.5">
                            {selectedTitles.join(", ")}
                          </span>
                        )}
                      </div>
                    </div>

                    {selectedPersonalCardIds.length > 0 ? (
                      <a
                        href={getWhatsAppUrl(multiPersonalWhatsAppMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#12A652] hover:bg-[#0f9147] text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors shrink-0"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white shrink-0" />
                        <span>Ask now</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        title="Select a document first to ask on WhatsApp"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-white/10 border border-white/15 text-slate-400 text-xs sm:text-sm font-extrabold shrink-0 cursor-not-allowed select-none opacity-75"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 shrink-0" />
                        <span>Ask now</span>
                      </button>
                    )}
                  </div>
                );

                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 items-start">
                    {PERSONAL_INTERACTIVE_CARDS.map((card) => {
                      const isSelected = selectedPersonalCardIds.includes(card.id);
                      const isAnchor = activePersonalAnchorId === card.id;
                      return (
                        <div
                          key={card.id}
                          ref={(el) => {
                            personalCardRefs.current[card.id] = el;
                          }}
                          className="flex flex-col scroll-mt-24"
                        >
                          <div
                            role="checkbox"
                            aria-checked={isSelected}
                            tabIndex={0}
                            onClick={() => {
                              setSelectedPersonalCardIds((prev) => {
                                const exists = prev.includes(card.id);
                                const next = exists
                                  ? prev.filter((item) => item !== card.id)
                                  : [...prev, card.id];
                                if (!exists) {
                                  setActivePersonalAnchorId(card.id);
                                  if (
                                    typeof window !== "undefined" &&
                                    window.innerWidth < 768
                                  ) {
                                    setTimeout(() => {
                                      personalCardRefs.current[card.id]?.scrollIntoView({
                                        behavior: "smooth",
                                        block: "nearest",
                                      });
                                    }, 60);
                                  }
                                } else if (next.length > 0) {
                                  setActivePersonalAnchorId(next[next.length - 1]);
                                } else {
                                  setActivePersonalAnchorId(card.id);
                                }
                                return next;
                              });
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedPersonalCardIds((prev) =>
                                  prev.includes(card.id)
                                    ? prev.filter((item) => item !== card.id)
                                    : [...prev, card.id]
                                );
                                setActivePersonalAnchorId(card.id);
                              }
                            }}
                            className={`rounded-2xl p-4 sm:p-5 transition-all duration-200 cursor-pointer select-none flex flex-col justify-between gap-3.5 ${
                              isSelected
                                ? "bg-teal-50/45 border-2 border-[#0F766E] ring-2 ring-[#0F766E]/25 shadow-md"
                                : "bg-white border border-slate-200/90 hover:border-[#0F766E]/70 hover:bg-slate-50/40 shadow-2xs hover:shadow-md"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3.5">
                              <div
                                className={`w-16 h-16 rounded-2xl ${card.bgTintClass} flex items-center justify-center shrink-0`}
                              >
                                {card.illustration}
                              </div>

                              <div className="flex-1 min-w-0 space-y-1">
                                <h3 className="text-sm sm:text-base font-extrabold text-[#0A192F] font-display leading-snug">
                                  {card.title}
                                </h3>
                                <p className="text-xs text-slate-600 leading-snug">
                                  {card.subtitle}
                                </p>
                              </div>

                              <div
                                className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all shrink-0 ${
                                  isSelected
                                    ? "bg-[#0F766E] border-2 border-[#0F766E] text-white shadow-sm scale-105"
                                    : "bg-white border-2 border-slate-300 text-transparent"
                                }`}
                              >
                                <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" />
                              </div>
                            </div>

                            <div className="pt-2.5 border-t border-slate-200/75 flex items-center justify-between gap-2 text-[11px]">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  personalDocState.setSelectedValue(card.title);
                                  personalDocState.setCustomValue("");
                                  scrollToSectionById(
                                    service.slug === "/personal-document-attestation"
                                      ? "personal-whatsapp-enquiry"
                                      : "personal-route-finder",
                                    "smooth"
                                  );
                                }}
                                className="font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors truncate cursor-pointer text-left"
                              >
                                {card.routeBadge}
                              </button>

                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-extrabold text-[11px] shrink-0 transition-colors ${
                                  isSelected
                                    ? "bg-[#0F766E] text-white shadow-2xs"
                                    : "bg-slate-100 border border-slate-300 text-[#0A192F]"
                                }`}
                              >
                                {isSelected && (
                                  <Check className="w-3 h-3 stroke-[3] shrink-0" />
                                )}
                                <span>{isSelected ? "Selected" : "Tap to Select"}</span>
                              </span>
                            </div>
                          </div>

                          {isAnchor && renderPersonalActionBar()}
                        </div>
                      );
                    })}
                  </div>
                );
              })()}

              {/* Covered Personal Documents Interactive Summary Card (only for SDM pages; avoids duplication on Personal Attestation) */}
              {service.slug !== "/personal-document-attestation" && (
              <div className="relative bg-slate-50/70 rounded-3xl border border-slate-200/95 shadow-2xs pt-8 pb-6 px-5 sm:px-7 space-y-4">
                <div className="absolute -top-3.5 left-6">
                  <span className="inline-block px-4 py-1 rounded-full bg-white border-[1.5px] border-[#0F766E] text-[#0F766E] text-xs font-extrabold uppercase tracking-wider shadow-2xs">
                    PERSONAL
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
                      Personal Documents
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-[#0F766E]">
                      Notary + SDM / State Home Dept → MEA Apostille
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#0F766E] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="text-sm font-extrabold text-[#0A192F]">
                      Covered Documents (Tap to Select):
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 items-start">
                  {PERSONAL_COVERED_DOCUMENTS.map((docItem) => {
                    const isChecked = selectedCoveredListItems.includes(docItem);
                    const isAnchorForBar = activeCoveredAnchorItem === docItem;
                    return (
                      <div key={docItem} className="flex flex-col">
                        <div
                          role="checkbox"
                          aria-checked={isChecked}
                          tabIndex={0}
                          onClick={() => handleToggleCoveredPersonalItem(docItem)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleToggleCoveredPersonalItem(docItem);
                            }
                          }}
                          className={`rounded-xl px-3.5 py-2.5 border transition-all duration-150 cursor-pointer select-none flex items-center justify-between gap-2.5 ${
                            isChecked
                              ? "bg-white border-[#0F766E] ring-1 ring-[#0F766E]/30 text-[#0A192F] font-bold shadow-2xs"
                              : "bg-white hover:bg-teal-50/40 border-slate-200 text-slate-700 font-medium"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                                isChecked
                                  ? "bg-[#0F766E] text-white border border-[#0F766E]"
                                  : "bg-slate-50 border border-slate-300 text-transparent"
                              }`}
                            >
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </span>
                            <span className="text-xs sm:text-sm leading-snug">
                              {docItem}
                            </span>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                        </div>

                        {isAnchorForBar && (
                          <div className="mt-2 rounded-xl bg-[#0A192F] text-white px-3 py-2.5 flex items-center justify-between gap-2 shadow-md border border-teal-400/35 transition-all duration-200">
                            <div className="flex items-center gap-2 min-w-0 flex-1">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedCoveredListItems(
                                    selectedCoveredListItems.length > 0 ? [] : [docItem]
                                  );
                                }}
                                aria-label={
                                  selectedCoveredListItems.length > 0
                                    ? "Clear selected documents"
                                    : "Select active document"
                                }
                                className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 cursor-pointer"
                              >
                                <span
                                  className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                                    selectedCoveredListItems.length > 0
                                      ? "bg-white text-[#0A192F]"
                                      : "bg-white/15 border border-white/40 text-transparent"
                                  }`}
                                >
                                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                                </span>
                              </button>
                              <div className="min-w-0">
                                <span className="text-[11px] sm:text-xs font-extrabold text-white block leading-tight">
                                  {selectedCoveredListItems.length === 0
                                    ? "Tap the documents you have"
                                    : `${selectedCoveredListItems.length} ${
                                        selectedCoveredListItems.length === 1
                                          ? "document"
                                          : "documents"
                                      } selected`}
                                </span>
                                {selectedCoveredListItems.length > 0 && (
                                  <span className="text-[10px] text-teal-300 block truncate mt-0.5">
                                    {selectedCoveredListItems.join(", ")}
                                  </span>
                                )}
                              </div>
                            </div>
                            {selectedCoveredListItems.length > 0 ? (
                              <a
                                href={getWhatsAppUrl(
                                  `Hello ${BUSINESS_CONFIG.shortName}, I selected the following Personal Documents (Notary + SDM / State Home Dept → MEA Apostille):\n• ${selectedCoveredListItems.join("\n• ")}\n\nPlease share the required process, timeline, and fee breakdown.`
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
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
                      </div>
                    );
                  })}
                </div>
              </div>
              )}
            </div>
          </section>
        </>
      )}

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10">
          
          {/* Main 8-Column Details */}
          <main className="lg:col-span-7 min-w-0 space-y-8 sm:space-y-10">
            {(service.slug === "/embassy-legalization-all-countries" ||
              service.slug === "/embassy-legalization-services") && (
              <CountryDirectory onNavigate={onNavigate} />
            )}

            {/* Section 4: Who May Need the Service */}
            <section id="service-overview" className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-4 scroll-mt-28">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                Who Needs This Service?
              </h2>
              <ul className="space-y-3">
                {service.whoNeeds.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 5: Eligible Document Categories */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 font-display">
                    {service.slug === "/personal-document-attestation"
                      ? "Additional Civil & Family Records Covered"
                      : "Eligible Document Categories"}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {service.slug === "/personal-document-attestation"
                      ? "Full scope of vital, relationship, and sworn personal documents handled via New Delhi SDM or State Home Dept:"
                      : `Tap to select the documents you need processed for ${service.shortTitle}:`}
                  </p>
                </div>
                {service.slug !== "/personal-document-attestation" && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-full self-start sm:self-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                    <span>Tap to Select</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                {service.eligibleDocuments.map((cat, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl bg-slate-50 border border-slate-200/90 ${
                      service.slug === "/personal-document-attestation"
                        ? "flex flex-col justify-between gap-2.5"
                        : "space-y-2.5"
                    }`}
                  >
                    <div className="space-y-2.5">
                      <span className="text-xs font-extrabold text-teal-900 uppercase tracking-wide block">
                        {cat.category}
                      </span>
                      <ul className="space-y-1.5">
                        {[
                          ...cat.items,
                          ...(service.slug !== "/personal-document-attestation" &&
                          !cat.items.some((item) => /\bother\b/i.test(item))
                            ? [`Other ${cat.category} Document`]
                            : []),
                        ].map((doc, dIdx) => {
                          if (service.slug === "/personal-document-attestation") {
                            return (
                              <li
                                key={dIdx}
                                className="flex items-start gap-2 text-xs text-slate-700 leading-snug"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                                <span>{doc}</span>
                              </li>
                            );
                          }

                          const anchorKey = `${idx}::${doc}`;
                          const isDocSelected = selectedEligibleDocs.includes(doc);
                          const isAnchorForBar =
                            activeEligibleAnchorKey === anchorKey;
                          return (
                            <li key={dIdx} className="flex flex-col">
                              <div
                                role="checkbox"
                                aria-checked={isDocSelected}
                                tabIndex={0}
                                onClick={() =>
                                  handleToggleEligibleDoc(anchorKey, doc)
                                }
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    handleToggleEligibleDoc(anchorKey, doc);
                                  }
                                }}
                                className={`rounded-lg px-2.5 py-2 border transition-all duration-150 cursor-pointer select-none flex items-center justify-between gap-2 text-xs ${
                                  isDocSelected
                                    ? "bg-white border-teal-700 text-slate-950 font-bold shadow-2xs ring-1 ring-teal-700/20"
                                    : "bg-white/80 hover:bg-white border-slate-200/80 text-slate-700 font-medium"
                                }`}
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <span
                                    className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                                      isDocSelected
                                        ? "bg-teal-700 text-white border border-teal-700"
                                        : "bg-slate-50 border border-slate-300 text-transparent"
                                    }`}
                                  >
                                    <Check className="w-3 h-3 stroke-[3]" />
                                  </span>
                                  <span className="leading-snug">{doc}</span>
                                </div>
                                <ArrowRight className="w-3 h-3 text-teal-700 shrink-0" />
                              </div>

                              {isAnchorForBar && (
                                <div className="mt-2 rounded-xl bg-[#0A192F] text-white px-3 py-2.5 flex items-center justify-between gap-2 shadow-md border border-teal-400/35 transition-all duration-200">
                                  <div className="flex items-center gap-2 min-w-0 flex-1">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedEligibleDocs(
                                          selectedEligibleDocs.length > 0
                                            ? []
                                            : [doc]
                                        );
                                      }}
                                      aria-label={
                                        selectedEligibleDocs.length > 0
                                          ? "Clear selected documents"
                                          : "Select active document"
                                      }
                                      className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 cursor-pointer"
                                    >
                                      <span
                                        className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                                          selectedEligibleDocs.length > 0
                                            ? "bg-white text-[#0A192F]"
                                            : "bg-white/15 border border-white/40 text-transparent"
                                        }`}
                                      >
                                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                                      </span>
                                    </button>
                                    <div className="min-w-0">
                                      <span className="text-[11px] sm:text-xs font-extrabold text-white block leading-tight">
                                        {selectedEligibleDocs.length === 0
                                          ? "Tap the documents you have"
                                          : `${selectedEligibleDocs.length} ${
                                              selectedEligibleDocs.length === 1
                                                ? "document"
                                                : "documents"
                                            } selected`}
                                      </span>
                                      {selectedEligibleDocs.length > 0 && (
                                        <span className="text-[10px] text-teal-300 block truncate mt-0.5">
                                          {selectedEligibleDocs.join(", ")}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  {selectedEligibleDocs.length > 0 ? (
                                    <a
                                      href={getWhatsAppUrl(
                                        `Hello ${BUSINESS_CONFIG.shortName}, I need ${service.shortTitle} for:\n• ${selectedEligibleDocs.join("\n• ")}\n\nPlease share the required route, timeline, and fee breakdown.`
                                      )}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => e.stopPropagation()}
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
                ))}
              </div>

              {service.slug === "/personal-document-attestation" && (
                <div className="pt-2 border-t border-slate-200 space-y-2.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                    Read Dedicated Step-by-Step Document Guides
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: "Birth Certificate", path: "/documents/birth-certificate-apostille" },
                      { label: "Marriage Certificate", path: "/documents/marriage-certificate-apostille" },
                      { label: "RPO / PSK PCC", path: "/documents/pcc-passport-office-rpo-apostille" },
                      { label: "Single Status Affidavit", path: "/documents/single-status-unmarried-certificate-apostille" },
                      { label: "Death Certificate", path: "/documents/death-certificate-apostille" },
                      { label: "Personal POA", path: "/documents/personal-power-of-attorney-poa-apostille" },
                      { label: "Divorce Decree", path: "/documents/divorce-decree-court-order-apostille" },
                      { label: "Adoption Deed", path: "/documents/adoption-deed-order-apostille" },
                      { label: "Experience Certificate", path: "/documents/experience-employment-certificate-apostille" },
                      { label: "Medical Fitness", path: "/documents/medical-fitness-certificate-apostille" },
                    ].map((docLink) => (
                      <a
                        key={docLink.path}
                        href={docLink.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(docLink.path);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-xs font-semibold text-slate-800 hover:text-teal-900 transition-colors"
                      >
                        <span>{docLink.label}</span>
                        <ArrowRight className="w-3 h-3 text-teal-700 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Section 6: Step-by-Step Process */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-5">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                Step-by-Step Process
              </h2>
              <div className="space-y-4">
                {service.stepByStepProcess.map((step) => (
                  <div key={step.step} className="flex items-start gap-4 p-3.5 rounded-lg bg-slate-50/80 border border-slate-100">
                    <div className="w-7 h-7 rounded-md bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {step.step}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900 font-display">
                        {step.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 7: Required Documents */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                Required Documents & Information
              </h2>
              <div className="space-y-2.5">
                {service.requiredDocuments.map((doc, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200/70 text-xs sm:text-sm text-slate-700">
                    <FileText className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 8: Important Notes */}
            <section className="bg-amber-50/60 rounded-xl border border-amber-200/80 p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm font-display">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Important Procedural Notes</span>
              </div>
              <ul className="space-y-2 text-xs text-amber-950/90 leading-relaxed">
                {service.importantNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-700 font-bold">•</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Interactive Pre-filled WhatsApp Consultation Box (shown inline on other services; Personal Attestation places it at the top) */}
            {service.slug !== "/personal-document-attestation" && (
              <DirectWhatsAppConsultationBox
                subjectName={service.title}
                shortName={service.shortTitle}
                routeBadge={service.shortTitle}
                kickerText="Direct Service Desk Consultation"
              />
            )}

            {/* Document Safety & Custody Trust Protocol */}
            <div className="bg-slate-50/80 rounded-xl border border-slate-200 p-5 sm:p-6 shadow-xs">
              <DocumentSafetyTrustSection onNavigate={onNavigate} isEmbedded={true} />
            </div>

            {/* Section 9: Service-Specific FAQs */}
            <section id="service-faqs" className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-4 scroll-mt-28">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                Frequently Asked Questions for {service.shortTitle}
              </h2>
              <div className="space-y-3 [overflow-anchor:none]">
                {serviceFaqs.map((faq, fIdx) => {
                  const isOpen = openFaqIndex === fIdx;
                  return (
                    <div
                      key={fIdx}
                      className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                        isOpen
                          ? "border-teal-500/60 bg-white shadow-xs ring-1 ring-teal-500/20"
                          : "border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50/50"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          if (!isOpen) {
                            captureFaqBeforeOpen(e.currentTarget.parentElement);
                          }
                          setOpenFaqIndex(isOpen ? null : fIdx);
                        }}
                        className="w-full text-left px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-slate-900 cursor-pointer transition-colors group"
                      >
                        <span className={`leading-snug break-words min-w-0 pr-2 ${isOpen ? "text-teal-950" : "group-hover:text-teal-900"}`}>
                          {faq.question}
                        </span>
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen ? "bg-teal-100 text-teal-800" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                        }`}>
                          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                        </div>
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-700 bg-slate-50/40 border-t border-slate-100 leading-relaxed whitespace-pre-line pt-2.5">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Section 12: Related Services & Internal Tools */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <div className="space-y-3">
                <h2 className="text-base font-bold text-slate-900 font-display">
                  Related Authentication Services
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {relatedServicesList.map((rel) => {
                    const canonicalHref =
                      getDedicatedPageByPath(rel.slug)?.slug || rel.slug;
                    return (
                      <a
                        key={rel.id}
                        href={canonicalHref}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(canonicalHref);
                        }}
                        className="p-3 text-left rounded-lg bg-slate-50 hover:bg-teal-50 border border-slate-200/80 hover:border-teal-200 transition-colors group flex flex-col justify-between"
                      >
                        <span className="text-xs font-bold text-slate-900 group-hover:text-teal-900 break-words leading-snug">
                          {rel.shortTitle}
                        </span>
                        <span className="text-[11px] text-teal-700 flex items-center gap-1 mt-2">
                          <span>View details</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="/#route-finder"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/#route-finder");
                  }}
                  className="p-3.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Compass className="w-4 h-4 text-teal-400 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-xs font-bold block leading-snug">
                        Document Route Finder
                      </span>
                      <span className="text-[11px] text-slate-300 block leading-snug">
                        Check your exact country &amp; document route
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                </a>

                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/blog");
                  }}
                  className="p-3.5 rounded-lg bg-teal-50/80 hover:bg-teal-100/80 border border-teal-200 text-teal-950 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="w-4 h-4 text-teal-700 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-xs font-bold block leading-snug">
                        Knowledge Centre &amp; Guides
                      </span>
                      <span className="text-[11px] text-teal-800 block leading-snug">
                        Read procedural &amp; country checklists
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                </a>
              </div>
            </section>

            {/* Standard Required Documents & MEA/Embassy Working-Days Holiday Notice */}
            <RequiredDocumentsAndHolidayNotice
              variant={
                service.slug.includes("commercial")
                  ? "commercial"
                  : service.slug.includes("personal")
                  ? "personal"
                  : service.slug.includes("educational") ||
                    service.slug.includes("hrd")
                  ? "educational"
                  : "general"
              }
              contextLabel={service.shortTitle}
              onNavigate={onNavigate}
            />

            {/* Human-Touching Editorial Quote ("The Journey of Your Document") */}
            <StoryQuote
              contextLabel={`The Journey of Your ${service.shortTitle}`}
              quote="Every original certificate we unbox at our New Delhi desk represents years of exams, family sacrifice, and a hard-won career or visa milestone. We check every seal before submission, record CCTV unboxing proof, and track your document through every government counter so you never lose a night's sleep over your originals."
              authorNote="Fatima Global Attestation • Mayur Vihar Phase 1, New Delhi Desk"
            />

          </main>

          {/* Sticky 5-Column Sidebar: Quote Request Form & WhatsApp CTA */}
          <aside className="lg:col-span-5 min-w-0 space-y-6">
            
            {/* WhatsApp Quick Assistance Box */}
            <div className="bg-slate-900 text-white rounded-xl p-6 shadow-sm space-y-4">
              <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider block">
                New Delhi Desk • Pan-India Support
              </span>
              <h3 className="text-base font-bold text-white font-display">
                Have urgent questions about {service.shortTitle}?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Connect directly with our documentation team at {BUSINESS_CONFIG.address} to verify document eligibility, country rules, and fee estimates.
              </p>
              <PeaceOfMindPromise dark={true} />
              <a
                href={getWhatsAppUrl(service.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-lg shadow-xs transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>Get Exact Quote on WhatsApp</span>
              </a>
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                <span>Talk to a Delhi Specialist:</span>
                <a
                  href={`tel:${BUSINESS_CONFIG.telPhone}`}
                  className="font-bold text-teal-300 hover:underline"
                >
                  {BUSINESS_CONFIG.displayPhone}
                </a>
              </div>
            </div>

            {/* Section 11: Quote Request Form */}
            <div id="service-quote" className="scroll-mt-24">
              <QuoteForm
                initialServiceSlug={service.slug}
                title={`Get a Quote for ${service.shortTitle}`}
                subtitle="Submit your document details to receive transparent estimates and procedural instructions."
              />
            </div>

          </aside>

        </div>

        {/* Subtle Private Agency Disclaimer at Bottom of Service Page */}
        <div className="mt-8 sm:mt-10">
          <DisclaimerBox />
        </div>
      </div>
    </div>
  );
};
