import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ChevronRight,
  ChevronDown,
  Phone,
  Languages,
  FileText,
  GraduationCap,
  Briefcase,
  Scale,
  Plane,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Stamp,
  Clock,
  FileStack,
  Check,
  ZoomIn,
  X,
  FileSearch,
  FileCheck2,
  ShieldCheck,
  Truck,
  Compass,
  Receipt,
  MapPin,
  Lock,
  ExternalLink,
  Search,
  Globe2,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { useImagePopupHistory } from "../utils/modalHistory";
import { applyRouteSEO } from "../utils/seo";
import { usePersistedPageState } from "../utils/smartBackNavigation";
import {
  anchorElementAfterCollapse,
  dismissKeyboardAndScrollToResults,
} from "../utils/scrollAnchor";
import { DisclaimerBox } from "./DisclaimerBox";
import { FAQAccordion, FAQItem } from "./FAQAccordion";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { QuoteForm } from "./QuoteForm";
import { LiveActivityBadge } from "./LiveActivityBadge";
import {
  ALL_LANGUAGE_TRANSLATION_PAGES,
  INTERNATIONAL_LANGUAGE_PAGES,
  REGIONAL_TO_ENGLISH_LANGUAGE_PAGES,
  ACCEPTED_DOCUMENT_CATEGORIES_SPEC,
} from "../data/languageTranslations";
import {
  FEATURED_COUNTRY_TRANSLATION_RULES,
  COUNTRY_TRANSLATION_MANDATORY_NOTE,
  buildTranslationWhatsAppUrl,
} from "../data/countryTranslationRules";
import {
  isBlockedDestinationQuery,
  BLOCKED_DESTINATION_MESSAGE,
} from "../utils/countryRestrictions";

interface DocumentTranslationPageProps {
  onNavigate?: (path: string) => void;
}

const OFFICIAL_TRANSLATION_FEES_AND_TIMELINES = [
  {
    title: "Document Translation Charges",
    description:
      "Quoted per page or document based on the specific international language, sworn certification, or Indian regional-to-English pair.",
    icon: <Languages className="w-5 h-5 text-[#0F766E]" />,
  },
  {
    title: "MEA Government Fee (If Attested)",
    description:
      "Official MEA statutory fee is ₹50 per document for Physical Hague Apostille, ₹0 (Gratis) for Physical Normal Attestation, and ₹40 for e-Sanad Normal Attestation (plus nominal authorized MEA outsourcing center fee).",
    icon: <Stamp className="w-5 h-5 text-[#0F766E]" />,
  },
  {
    title: "Fast Turnaround Time",
    description:
      "Indian regional-to-English translations take 24–48 hours. International & Sworn translations (Arabic, German, Italian, French, Spanish) take 1–3 working days.",
    icon: <Clock className="w-5 h-5 text-[#0F766E]" />,
  },
  {
    title: "Original + Translation Stamping",
    description:
      "When an embassy requires both the original certificate and the translated document to carry MEA/Embassy stamps, each is processed as a separate document.",
    icon: <FileStack className="w-5 h-5 text-[#0F766E]" />,
  },
];

const REQUIRED_TRANSLATION_CHECKLIST = [
  "Clear PDF Scan or High-Resolution Photo of the Original Document (all pages, front & back).",
  "Passport Copy of the Applicant / Spouse (mandatory to match exact English name spelling).",
  "Original Physical Certificate (only if SDM, MEA Apostille, or Foreign Embassy stamping is also required).",
  "Target Language & Destination Authority Details (e.g., Saudi Embassy, German Consulate, Italy DOV/CIMEA, Spain BLS, MEA).",
];

const TRANSLATION_4_STEP_WORKFLOW = [
  {
    step: 1,
    title: "01. Share Scan & Passport Copy",
    description:
      "Send a clear scan of your certificate and passport copy on WhatsApp so we lock in exact character-for-character name spellings.",
    icon: <FileSearch className="w-5 h-5 text-teal-700" />,
  },
  {
    step: 2,
    title: "02. A4 Mirror-Layout Draft Review",
    description:
      "Our linguist prepares a formatted translation matching your source certificate's layout and shares a PDF draft on WhatsApp for your approval.",
    icon: <FileCheck2 className="w-5 h-5 text-teal-700" />,
  },
  {
    step: 3,
    title: "03. Sworn, Notary, SDM & MEA Stamp",
    description:
      "Depending on your destination, we affix Sworn/Certified translator seals or coordinate Notary, SDM, MEA Apostille, and Embassy legalization.",
    icon: <ShieldCheck className="w-5 h-5 text-teal-700" />,
  },
  {
    step: 4,
    title: "04. Instant PDF + Tracked Courier",
    description:
      "Receive the high-resolution certified PDF immediately on WhatsApp/Email and physical hard copies via BlueDart/DTDC tracked courier.",
    icon: <Truck className="w-5 h-5 text-teal-700" />,
  },
];

interface InteractiveTranslationDocCard {
  id: string;
  title: string;
  subtitle: string;
  routeBadge: string;
  bgTintClass: string;
  items: string[];
  illustration: React.ReactNode;
}

const INTERACTIVE_TRANSLATION_DOC_CARDS: InteractiveTranslationDocCard[] = [
  {
    id: "trans-marriage-birth",
    title: "Personal & Civil Certificates",
    subtitle:
      "Birth, Marriage, PCC, Death, Divorce, Medical & Single Status Certificates.",
    routeBadge: "Translation + Notary → SDM + MEA",
    bgTintClass: "bg-[#E6F6EC]",
    items: ACCEPTED_DOCUMENT_CATEGORIES_SPEC.personal,
    illustration: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="12"
          y="10"
          width="36"
          height="44"
          rx="4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <line
          x1="18"
          y1="20"
          x2="42"
          y2="20"
          stroke="#0F766E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <line
          x1="18"
          y1="27"
          x2="38"
          y2="27"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="18"
          y1="34"
          x2="34"
          y2="34"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="26"
          cy="44"
          r="5"
          stroke="#D97706"
          strokeWidth="2.2"
          fill="none"
        />
        <circle
          cx="34"
          cy="44"
          r="5"
          stroke="#0F766E"
          strokeWidth="2.2"
          fill="none"
        />
      </svg>
    ),
  },
  {
    id: "trans-degree-academic",
    title: "Educational Degrees & Marksheets",
    subtitle:
      "Degrees, Diplomas, Marksheets, Transcripts, Syllabus & School Certificates.",
    routeBadge: "MEA Apostille + Sworn / Certified Translation",
    bgTintClass: "bg-[#EAF2FD]",
    items: ACCEPTED_DOCUMENT_CATEGORIES_SPEC.educational,
    illustration: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="14"
          y="10"
          width="34"
          height="42"
          rx="4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <path d="M22 10L6 17L22 24L38 17L22 10Z" fill="#0B2545" />
        <line
          x1="20"
          y1="28"
          x2="40"
          y2="28"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="35"
          x2="36"
          y2="35"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="40" cy="43" r="4.5" fill="#0F766E" />
      </svg>
    ),
  },
  {
    id: "trans-wakala-legal-heir",
    title: "Legal, Wakala POA & Warisa Documents",
    subtitle:
      "Power of Attorney (Wakala), Legal Heir (Warisa), Court Orders & Death Claim Files.",
    routeBadge: "Arabic / Legal Translation → Notary + SDM + MEA",
    bgTintClass: "bg-[#F6EFE2]",
    items: ACCEPTED_DOCUMENT_CATEGORIES_SPEC.legal,
    illustration: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="14"
          y="10"
          width="36"
          height="44"
          rx="4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <rect x="20" y="18" width="24" height="6" rx="2" fill="#0B2545" />
        <line
          x1="20"
          y1="31"
          x2="44"
          y2="31"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="38"
          x2="38"
          y2="38"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="41" cy="45" r="5" fill="#D97706" />
      </svg>
    ),
  },
  {
    id: "trans-commercial-export",
    title: "Commercial, Export & Company Dossiers",
    subtitle:
      "Commercial Invoices, COO, Board Resolutions, COI, MOA/AOA & Contracts.",
    routeBadge: "Translation + Chamber of Commerce / MEA",
    bgTintClass: "bg-[#E0F2FE]",
    items: ACCEPTED_DOCUMENT_CATEGORIES_SPEC.commercial,
    illustration: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="14"
          y="12"
          width="36"
          height="40"
          rx="4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <rect x="20" y="20" width="24" height="7" rx="2" fill="#0F766E" />
        <line
          x1="20"
          y1="34"
          x2="42"
          y2="34"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="41"
          x2="34"
          y2="41"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "trans-other-documents",
    title: "Other Documents for Certified Translation",
    subtitle:
      "Bank Statements, Property Deeds, Medical Reports, Visa Letters & Regional Files.",
    routeBadge: "Custom Language Pair + Sworn / Certified Seal",
    bgTintClass: "bg-[#EAEFF5]",
    items: [
      "Bank Statements & Financial Proofs",
      "Medical / Hospital Discharge Reports",
      "Property Deeds & Sale Agreements",
      "Other Regional or Foreign Language Documents",
    ],
    illustration: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="14"
          y="12"
          width="36"
          height="40"
          rx="4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <path
          d="M32 22V42M22 32H42"
          stroke="#0F766E"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

interface TranslationSpecimenItem {
  id: string;
  title: string;
  badge: string;
  image: string;
  privacyLabel: string;
  destinationOrUse: string;
  description: string;
  elementsVerified: string[];
  whatsappMessage: string;
}

const TRANSLATION_SPECIMENS: TranslationSpecimenItem[] = [
  {
    id: "arabic-marriage-translation-specimen",
    title:
      "English to Arabic Formatted Translation Specimen (Marriage Certificate — شهادة زواج)",
    badge: "Arabic Translation Specimen",
    image:
      "/assets/media/arabic-marriage-certificate-translation-specimen.webp?v=2",
    privacyLabel:
      "Illustrative Translation Specimen — Exact Name Spelling Preserved",
    destinationOrUse:
      "Saudi Arabia, UAE, Qatar, Kuwait & Middle East Family / Residence Visa Submissions",
    description:
      "Formatted English-to-Arabic translation specimen of a Government of Kerala Certificate of Marriage (Form No. IV, Rule 11(1)). Demonstrates how our translators mirror the exact A4 tabular structure of the original Indian certificate while retaining personal names, addresses, and registration numbers in their exact original English spelling alongside Arabic fields so there is zero spelling mismatch with the applicant's passport.",
    elementsVerified: [
      "Mirror-Format A4 Layout Matching Original Government Certificate Structure",
      "Arabic Header & Field Labels (حكومة ولاية كيرالا — شهادة زواج)",
      "Exact English Passport Name & Address Spellings Retained to Prevent Visa Rejection",
      "Certificate Serial, Registration Number (286/2016) & Issuing Authority Accurately Mapped",
    ],
    whatsappMessage:
      "Hello Fatima Global Attestation, I viewed the English to Arabic Marriage Certificate Translation Specimen and need a quote for document translation.",
  },
  {
    id: "source-kerala-marriage-certificate-specimen",
    title:
      "Source Indian Certificate Reference (Form No. IV Marriage Certificate — Pre-Translation)",
    badge: "Source Document Reference",
    image:
      "/assets/media/indian-marriage-certificate-source-specimen.webp?v=2",
    privacyLabel: "Source Format Reference — Compare with Arabic Translation",
    destinationOrUse:
      "Compare Original Indian Certificate Layout with Target Arabic Translation",
    description:
      "Original English format of the Government of Kerala Department of Local Self Government Certificate of Marriage (Form No. IV) used as the source document for the Arabic translation specimen. Comparing both cards shows how every section—Husband's Details, Wife's Details, Party Particulars, Registration Details, and Local Registrar endorsement—is structured line-for-line in the target translation.",
    elementsVerified: [
      "Government of Kerala Department of Local Self Government Form No. IV Layout",
      "Side-by-Side Husband & Wife Photograph & Personal Details Table",
      "Registration Number, Date of Marriage & Local Registrar Endorsement Block",
      "Direct 1:1 Structural Correspondence with the Arabic Translation Specimen",
    ],
    whatsappMessage:
      "Hello Fatima Global Attestation, I want to get my Indian certificate translated and attested. Please check my document.",
  },
];

const TRANSLATION_TRUST_FACTORS = [
  {
    icon: <Languages className="w-5 h-5 text-teal-700" />,
    title: "Passport-Exact Name Spelling",
    desc: "We cross-verify every name, father's name, and place name against your Passport copy before finalizing the translation to prevent embassy queries.",
  },
  {
    icon: <Compass className="w-5 h-5 text-teal-700" />,
    title: "Mirror-Layout Formatting",
    desc: "We preserve the tabular structure, registration numbers, seal annotations, and layout of your original certificate in the translated document.",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-teal-700" />,
    title: "Translation + MEA Under One Roof",
    desc: "No need to coordinate separately between translators, notaries, and attestation agents. We handle Document Translation, Notary, SDM, MEA, and Embassy stamping together.",
  },
  {
    icon: <Receipt className="w-5 h-5 text-teal-700" />,
    title: "Draft Review Before Finalization",
    desc: "We share a soft-copy PDF draft of the translation on WhatsApp so you can verify all names and dates before physical printing and notarization.",
  },
];

const TRANSLATION_OFFICIAL_PORTALS = [
  {
    title:
      "Ministry of External Affairs (MEA) — Official Apostille & Attestation Guidelines",
    href: "https://mea.gov.in/apostille-menu.htm",
  },
  {
    title: "e-Sanad Portal (NIC / MEA) — Digital Document Verification",
    href: "https://esanad.nic.in/",
  },
  {
    title: "HCCH — Official Hague Apostille Convention Member Countries",
    href: "https://www.hcch.net/en/instruments/conventions/specialised-sections/apostille",
  },
];

const POPULAR_TRANSLATION_COUNTRIES = [
  { name: "Saudi Arabia (Arabic)", slug: "/countries/saudi-arabia-attestation" },
  { name: "UAE (Arabic / MOFA)", slug: "/countries/uae-mofa-attestation" },
  { name: "Qatar (Arabic / Embassy)", slug: "/countries/qatar-attestation" },
  { name: "Kuwait (Arabic / Embassy)", slug: "/countries/kuwait-attestation" },
  { name: "Germany (German)", slug: "/countries/germany-attestation" },
  { name: "Italy (Italian)", slug: "/countries/italy-attestation" },
  { name: "France (French)", slug: "/countries/france-attestation" },
  { name: "Spain (Spanish)", slug: "/countries/spain-attestation" },
];

const RELATED_TRANSLATION_GUIDES = [
  {
    title: "Apostille Services in India (Hague Countries)",
    slug: "/services/apostille",
    tag: "Core MEA Service",
  },
  {
    title: "Embassy Legalization Services (Non-Hague)",
    slug: "/services/embassy-legalization",
    tag: "Consular Attestation",
  },
  {
    title: "MOFA Attestation Assistance (Gulf Countries)",
    slug: "/services/mofa-attestation",
    tag: "MOFA Attestation",
  },
  {
    title: "Degree Certificate Apostille & HRD Guide",
    slug: "/services/degree-certificate-apostille",
    tag: "Educational Documents",
  },
];

export const DOCUMENT_TRANSLATION_FAQS: FAQItem[] = [
  {
    question:
      "What documents are required to start a language translation order? Do I need to submit original physical certificates?",
    answer:
      "To start a document translation, you only need to share a clear PDF scan or high-resolution photo of all pages of your document (front and back, including stamps) along with a copy of the applicant's Passport on WhatsApp or Email. Original physical certificates are only required if your destination authority also mandates physical SDM, State HRD, MEA Apostille, or Foreign Embassy stamps on the original document.",
  },
  {
    question:
      "What is the difference between a Standard Certified Translation and a Sworn Translation (Traducteur Assermenté, Beeidigter Übersetzer, Traductor Jurado, Traduttore Giurato)?",
    answer:
      "A Standard Certified Translation is issued with a translator's certificate of accuracy and affidavit (widely accepted in the USA, UK, Canada, and Australia). In contrast, countries like France (Traducteur Assermenté), Germany (Beeidigter Übersetzer), Spain (Traductor-Intérprete Jurado), and Italy (Traduttore Giurato / Asseverazione) often require translations certified by court-sworn or ministry-appointed translators, or legalized after MEA Apostille. Submitting a standard translation where a sworn translation is required can result in visa rejection.",
  },
  {
    question:
      "Why is sharing a Passport copy mandatory before translating a certificate into English or an international language?",
    answer:
      "Phonetic spelling of Indian names from regional scripts into English, Arabic, or European languages can vary. Cross-checking against your Passport copy before finalization ensures that the applicant's name, spouse's name, and parents' names in the translated document match your Passport character-for-character, preventing embassy or visa queries.",
  },
  {
    question:
      "How is translation certification and verification handled for visa, MEA Apostille, and embassy submissions?",
    answer:
      "Every translation is prepared in a structured A4 mirror-layout matching your source document line-by-line (including registration numbers, dates, and seal notations) and issued with a formal translation verification statement. Where required by your destination country, we also coordinate Notary Public attestation, SDM authentication, Ministry of External Affairs (MEA) Apostille, or Foreign Embassy legalization.",
  },
  {
    question:
      "When does a translated document require Notary, SDM, MEA Apostille, or Embassy attestation?",
    answer:
      "If your original certificate is in a regional Indian language (such as Hindi, Urdu, Punjabi, Marathi, Tamil, or Gujarati), the MEA requires a notarized and SDM-authenticated English translation before issuing an Apostille or Normal Attestation stamp. Similarly, for countries like Italy, Spain, Saudi Arabia, UAE, or China, embassies and municipal authorities often require the translated copy to be notarized, apostilled (Hague), or embassy-attested alongside the original certificate (while Germany requires Sworn German Translation without an Indian MEA Apostille under HCCH Art. 12).",
  },
  {
    question:
      "What is the delivery timeline for document translation services in India?",
    answer:
      "Standard 1–2 page personal or educational certificates (such as Birth Certificates, Marriage Certificates, PCC, or Degree Certificates) typically take 24 to 48 working hours for Indian regional-to-English translation and 1 to 3 working days for international languages (Arabic, German, Spanish, Italian, French, Chinese, Russian, etc.). Multi-page legal agreements, court decrees, academic transcripts, or commercial dossiers generally take 2 to 4 working days depending on word count and formatting.",
  },
  {
    question:
      "How do I review the translation draft, and how are the final translated documents delivered?",
    answer:
      "Before printing or notarization, we share a digital PDF draft on WhatsApp or Email so you can verify all names, dates, and certificate details. Once approved, you receive the final high-resolution PDF immediately on WhatsApp/Email, and physical hard copies (including notarized, apostilled, or embassy-attested sets) are dispatched across India and abroad via tracked courier.",
  },
  {
    question:
      "Which international and Indian regional languages do you translate?",
    answer:
      "We provide professional document translation for 15 international languages (Czech, Spanish, Dutch, Chinese, Portuguese, German, Russian, Korean, Vietnamese, Arabic, Italian, French, Hebrew, Serbian, and Greek) and 12 Indian regional languages into English (Hindi, Punjabi, Marathi, Tamil, Kannada, Gujarati, Bangla, Urdu, Malayalam, Telugu, Assamese, and Odia to English).",
  },
  {
    question:
      "Can the MEA apostille a certificate that is issued only in Hindi, Punjabi, Marathi, or Urdu?",
    answer:
      "The Ministry of External Affairs (MEA) requires documents issued solely in regional Indian languages to be accompanied by a complete English translation, duly notarized and authenticated by the SDM or State Home Department, before the MEA Apostille or Normal Attestation stamp is applied.",
  },
  {
    question:
      "Do I need to send the original document, or can I send a color copy?",
    answer:
      "It depends strictly on your destination country and the receiving authority.\n\n• For standalone Certified PDF Translations, only a clear scan and passport copy are required.\n• For MEA Apostille (Hague countries like Italy, Spain, France, Austria, Oman, Bahrain) and Gulf Embassy attestations (UAE, Saudi Arabia, Qatar, Kuwait), original documents are generally required if physical stamps are needed (Germany uses APS / Sworn Translation & Consular verification instead of Indian MEA Apostille).\n• Please share a clear scan of your document on WhatsApp first, and we will confirm the exact requirement for your specific destination.",
  },
  {
    question:
      "Do you provide embassy-approved Arabic translation for Middle East attestation?",
    answer:
      "Yes. For UAE, Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain, we coordinate certified and embassy-accepted Arabic translations of Indian degrees, marriage certificates, birth certificates, Legal Heir (Warisa) records, and Wakala Powers of Attorney. Our Arabic translation stamps and legal formatting are aligned for MEA Hague Apostille (for Oman & Bahrain) or MEA Normal Attestation, Gulf embassy legalization in New Delhi, and final MOFA counters abroad (for UAE, Saudi Arabia, Qatar, and Kuwait).",
  },
  {
    question:
      "Why do I need a sworn translator instead of a normal translation?",
    answer:
      "European embassies (France, Germany, Italy) and Gulf MOFA strictly require translations by a court-certified/sworn or embassy-approved translator. Standard translations are not legally valid.",
  },
];

export function buildDocumentTranslationFaqSchema(
  canonicalPageUrl = "https://fatimaglobalattestation.com/services/document-translation"
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalPageUrl}#faqpage`,
    name: "Frequently Asked Questions — Professional Language Translation Services in India",
    description:
      "Frequently asked questions covering source document requirements, passport spelling verification, sworn vs certified translation rules, and delivery timelines for international and Indian regional language translations.",
    url: canonicalPageUrl,
    mainEntity: DOCUMENT_TRANSLATION_FAQS.map((faq, idx) => ({
      "@type": "Question",
      "@id": `${canonicalPageUrl}#faq-question-${idx + 1}`,
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export const DOCUMENT_TRANSLATION_FAQ_SCHEMA =
  buildDocumentTranslationFaqSchema();

const TRANSLATION_WHATSAPP_URL = getWhatsAppUrl(
  "Hi, I need a quote for professional language translation services"
);

type ExplorerTab = "international" | "regional" | "country-rules";

export const DocumentTranslationPage: React.FC<
  DocumentTranslationPageProps
> = ({ onNavigate }) => {
  // Homepage-style Interactive Explorer state (persisted for smart Back navigation)
  const [activeExplorerTab, setActiveExplorerTab] =
    usePersistedPageState<ExplorerTab>(
      "translation_page_explorer_tab",
      "international"
    );
  const [searchQuery, setSearchQuery] = usePersistedPageState<string>(
    "translation_page_search_query",
    ""
  );
  const [showAllItems, setShowAllItems] = usePersistedPageState<boolean>(
    "translation_page_show_all",
    false
  );

  // Interactive Multi-Document Translation Selection State (with inline "Ask now" bar below active card)
  const [selectedTransDocIds, setSelectedTransDocIds] = useState<string[]>([
    "trans-marriage-birth",
  ]);
  const [activeAnchorCardId, setActiveAnchorCardId] = useState<string>(
    "trans-marriage-birth"
  );

  // Specimen 2x Zoom Lightbox State
  const [selectedSpecimen, setSelectedSpecimen] =
    useState<TranslationSpecimenItem | null>(null);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const viewerScrollRef = useRef<HTMLDivElement | null>(null);
  const translationResultsRef = useRef<HTMLDivElement | null>(null);
  const modalBodyScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const activePath =
      typeof window !== "undefined" && window.location?.pathname
        ? window.location.pathname
        : "/services/document-translation";
    applyRouteSEO(activePath);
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

  const handleToggleTransDocCard = (id: string) => {
    setSelectedTransDocIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      if (!exists) {
        setActiveAnchorCardId(id);
      } else if (next.length > 0) {
        setActiveAnchorCardId(next[next.length - 1]);
      } else {
        setActiveAnchorCardId(id);
      }
      return next;
    });
  };

  const handleOpenSpecimen = (specimen: TranslationSpecimenItem) => {
    setIsZoomed(false);
    setSelectedSpecimen(specimen);
  };

  const handleCloseSpecimen = useCallback(() => {
    setIsZoomed(false);
    if (viewerScrollRef.current) {
      viewerScrollRef.current.scrollTo(0, 0);
    }
    if (modalBodyScrollRef.current) {
      modalBodyScrollRef.current.scrollTo(0, 0);
    }
    setSelectedSpecimen(null);
  }, []);

  const handleToggleZoom = () => {
    setIsZoomed((prev) => {
      const next = !prev;
      if (!next && viewerScrollRef.current) {
        viewerScrollRef.current.scrollTo(0, 0);
      }
      return next;
    });
  };

  useImagePopupHistory(
    Boolean(selectedSpecimen),
    handleCloseSpecimen,
    "document-translation-specimen-popup"
  );

  // Filtered lists for the Homepage-style Explorer
  const q = searchQuery.trim().toLowerCase();

  const filteredInternational = INTERNATIONAL_LANGUAGE_PAGES.filter(
    (lang) =>
      !q ||
      lang.languageName.toLowerCase().includes(q) ||
      lang.cardTitle.toLowerCase().includes(q) ||
      lang.shortCardDescription.toLowerCase().includes(q) ||
      lang.commonDestinations.some((d) => d.toLowerCase().includes(q))
  );

  const filteredRegional = REGIONAL_TO_ENGLISH_LANGUAGE_PAGES.filter(
    (lang) =>
      !q ||
      lang.languageName.toLowerCase().includes(q) ||
      lang.cardTitle.toLowerCase().includes(q) ||
      lang.shortCardDescription.toLowerCase().includes(q)
  );

  const filteredCountryRules = FEATURED_COUNTRY_TRANSLATION_RULES.filter(
    (rule) =>
      !q ||
      rule.countryName.toLowerCase().includes(q) ||
      rule.shortName.toLowerCase().includes(q) ||
      rule.officialLanguage.toLowerCase().includes(q) ||
      rule.swornTerm.toLowerCase().includes(q) ||
      rule.requirementRule.toLowerCase().includes(q)
  );

  const displayedInternational =
    q.length > 0 || showAllItems
      ? filteredInternational
      : filteredInternational.slice(0, 6);

  const displayedRegional =
    q.length > 0 || showAllItems
      ? filteredRegional
      : filteredRegional.slice(0, 6);

  const displayedCountryRules =
    q.length > 0 || showAllItems
      ? filteredCountryRules
      : filteredCountryRules.slice(0, 6);

  const selectedTransDocTitles = INTERACTIVE_TRANSLATION_DOC_CARDS.filter((c) =>
    selectedTransDocIds.includes(c.id)
  ).map((c) => c.title);

  const multiTransWhatsAppMessage =
    selectedTransDocTitles.length > 0
      ? `Hello ${BUSINESS_CONFIG.shortName}, I need Professional Language Translation assistance for:\n• ${selectedTransDocTitles.join("\n• ")}\n\nPlease share the language translation fee, turnaround time, and Notary/MEA attestation process.`
      : `Hello ${BUSINESS_CONFIG.shortName}, I need Professional Language Translation services. Please guide me on the process and fees.`;

  const renderTranslationSelectionActionBar = () => (
    <div className="mt-2.5 rounded-2xl bg-[#0A192F] text-white px-3.5 sm:px-5 py-3 shadow-lg border border-teal-400/35 flex items-center justify-between gap-2.5 transition-all duration-200">
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (selectedTransDocIds.length > 0) {
              setSelectedTransDocIds([]);
            } else {
              setSelectedTransDocIds([activeAnchorCardId]);
            }
          }}
          title={
            selectedTransDocIds.length > 0
              ? "Clear selection"
              : "Select document for translation"
          }
          className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
            selectedTransDocIds.length > 0
              ? "bg-white text-[#0A192F]"
              : "bg-white/15 border border-white/40 text-transparent"
          }`}
        >
          <Check className="w-4 h-4 stroke-[3]" />
        </button>
        <div className="min-w-0">
          <span className="text-xs sm:text-sm font-extrabold text-white block leading-tight">
            {selectedTransDocIds.length === 0
              ? "Tap the documents you need to translate"
              : selectedTransDocIds.length === 1
              ? "1 document category selected"
              : `${selectedTransDocIds.length} document categories selected`}
          </span>
          {selectedTransDocTitles.length > 0 && (
            <span className="text-[11px] sm:text-xs font-semibold text-teal-300 truncate block mt-0.5">
              {selectedTransDocTitles.join(", ")}
            </span>
          )}
        </div>
      </div>

      {selectedTransDocTitles.length > 0 ? (
        <a
          href={getWhatsAppUrl(multiTransWhatsAppMessage)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors shrink-0"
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
          className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-slate-400 text-xs sm:text-sm font-extrabold shrink-0 cursor-not-allowed select-none opacity-75"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 shrink-0" />
          <span>Ask now</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-[#F8FAFC] min-h-screen w-full max-w-full overflow-x-hidden pb-20 sm:pb-14 text-left">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
            aria-label="Breadcrumb"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, "/")}
              className="hover:text-[#0A192F] transition-colors"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <a
              href="/#services"
              onClick={(e) => handleLinkClick(e, "/#services")}
              className="hover:text-[#0A192F] transition-colors"
            >
              Services
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-[#0A192F] font-semibold">
              Professional Language Translation Services in India
            </span>
          </nav>
        </div>
      </div>

      {/* SECTION 1: ATTRACTIVE HOMEPAGE-STYLE HERO + 3 CLEAR TRANSLATION PATHWAYS */}
      <header className="bg-[#0A192F] text-white py-8 sm:py-12 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <div className="text-xs font-bold uppercase tracking-wider text-teal-300 flex items-center gap-2">
                <Languages className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>
                  Certified, Sworn &amp; Embassy-Approved Document Translation • New Delhi &amp; PAN India
                </span>
              </div>

              <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold text-white font-serif tracking-tight leading-tight">
                Professional Language Translation Services in India
              </h1>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Accurate, A4 mirror-formatted language conversion across{" "}
                <strong className="text-white">{INTERNATIONAL_LANGUAGE_PAGES.length} International Languages</strong>{" "}
                (Arabic, German, French, Spanish, Italian, Greek &amp; more) and{" "}
                <strong className="text-white">
                  {REGIONAL_TO_ENGLISH_LANGUAGE_PAGES.length} Indian Regional Languages to English
                </strong>{" "}
                prepared by certified &amp; sworn translators with official
                Certificate of Accuracy, translator seal, and Notary Public
                certification.
              </p>

              <div className="pt-1">
                <LiveActivityBadge variant="dark" serviceType="translation" />
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={TRANSLATION_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold shadow-xs transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                  <span>Send Scan on WhatsApp for Instant Quote</span>
                </a>

                <a
                  href="#translation-quote-form"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-[#0A192F] text-sm font-extrabold shadow-xs transition-colors"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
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

            <div className="lg:col-span-5">
              <figure className="rounded-2xl overflow-hidden border border-teal-400/30 bg-slate-900/80 shadow-lg">
                <div className="aspect-video w-full overflow-hidden bg-[#0A192F]">
                  <img
                    src="/assets/services/certified-document-translation-services-india.webp"
                    alt="Fatima Global Certified Document Translation - Sworn translation services for Italian, German, French, Greek, Arabic, and Embassy legalization in India"
                    width={1280}
                    height={720}
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    className="w-full h-full object-cover object-center block"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-[11px] text-slate-300 text-center border-t border-slate-800 leading-snug">
                  Embassy-accepted certified &amp; sworn translations across {INTERNATIONAL_LANGUAGE_PAGES.length} global and {REGIONAL_TO_ENGLISH_LANGUAGE_PAGES.length} Indian regional languages.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 3 Easy-to-Understand Translation Tracks right inside Hero */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setActiveExplorerTab("international");
                document
                  .getElementById("translation-explorer")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-left p-4 rounded-xl bg-white/8 hover:bg-white/12 border border-white/15 hover:border-teal-400 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs font-bold text-teal-300 mb-1">
                <span>01. GCC &amp; Global Languages ({INTERNATIONAL_LANGUAGE_PAGES.length})</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <div className="text-sm sm:text-base font-bold text-white mb-1">
                Arabic, German, French, Spanish, Italian, Greek &amp; More
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                For Saudi Wakala/Iqama, UAE MOFA, Europe Study/Work Visas, and Commercial Exports (1–3 Working Days).
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveExplorerTab("regional");
                document
                  .getElementById("translation-explorer")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-left p-4 rounded-xl bg-white/8 hover:bg-white/12 border border-white/15 hover:border-teal-400 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs font-bold text-amber-300 mb-1">
                <span>02. Indian Regional → English (12)</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <div className="text-sm sm:text-base font-bold text-white mb-1">
                Hindi, Urdu, Punjabi, Marathi, Tamil → English
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Mandatory English translation + Notary/SDM for regional birth, marriage &amp; revenue records before MEA Apostille (24–48 Hrs).
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveExplorerTab("country-rules");
                document
                  .getElementById("translation-explorer")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-left p-4 rounded-xl bg-white/8 hover:bg-white/12 border border-white/15 hover:border-teal-400 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs font-bold text-teal-300 mb-1">
                <span>03. Sworn vs. Certified Country Rules</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <div className="text-sm sm:text-base font-bold text-white mb-1">
                Traducteur Assermenté • Beeidigter Übersetzer • Traductor Jurado
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Check whether your country requires a Court-Sworn Translator, Approved Arabic Legal Translator, or Translator&apos;s Affidavit.
              </p>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container (Homepage-width 6xl container for airy, scannable layout) */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 sm:space-y-12 text-left">
        {/* VISUAL CALLOUT: Translation Before or After Attestation? (Zero-Waste Sequence Rule) */}
        <section
          aria-labelledby="translation-sequence-callout-heading"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 items-center">
            <div className="md:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#0A192F] shadow-xs">
                <img
                  src="/assets/services/translation-before-or-after-attestation-guide.webp"
                  alt="Fatima Global Document Translation Sequence - Guide explaining whether sworn translation is required before or after MEA Apostille and Embassy Attestation"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-video object-cover object-center block"
                />
              </div>
            </div>
            <div className="md:col-span-7 space-y-3">
              <p className="text-sm font-bold text-[#0F766E]">
                Avoid Paying Twice — Correct Order Matters
              </p>
              <h2
                id="translation-sequence-callout-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-serif tracking-tight text-balance"
              >
                Translation Before or After Attestation?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                For <strong className="text-[#0A192F]">English documents going to Hague Europe</strong> (Italy, Spain, France, Portugal, Netherlands), always get <strong className="text-[#0A192F]">MEA Apostille FIRST</strong> and certified/sworn translation SECOND so the Apostille sticker is translated too. For <strong className="text-[#0A192F]">Indian regional language certificates</strong> (Hindi, Marathi, Tamil, Urdu, Punjabi), translate to English FIRST before authentication.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppUrl(
                    "Hello Fatima Global Attestation, please confirm whether I should translate my document before or after MEA Apostille / Embassy Attestation."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#0A192F] hover:bg-[#0F2A4D] text-white text-sm font-bold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>Confirm My Exact Sequence on WhatsApp</span>
                </a>
                {onNavigate && (
                  <a
                    href="/guides/pre-submission-checklists#translation-sequence"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(
                        "/guides/pre-submission-checklists#translation-sequence"
                      );
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#0A192F] text-sm font-bold transition-colors"
                  >
                    <span>Quick Pre-Submission Checklist</span>
                    <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1B: COUNTRY-SPECIFIC TRANSLATION REQUIREMENTS */}
        <section
          id="country-translation-requirements"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-xs scroll-mt-20"
        >
          <div className="space-y-1.5 max-w-3xl">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Destination Legalization Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-serif tracking-tight">
              Country-Specific Translation Requirements
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Different embassies, universities, and immigration ministries recognize different translator credentials. Confirm your exact rule before commissioning a translation:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                  Germany · Blue Card, Student &amp; Family Visa
                </span>
                <h3 className="text-base font-extrabold text-[#0A192F] font-display">
                  Sworn Translator for Germany (Beeidigter Übersetzer)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  German Standesamt registries, Ausländerbehörde offices, and universities regularly ask for translations executed or verified by a court-authorized <strong>Beeidigter Übersetzer</strong> in Germany, or certified translation formatted strictly to DIN standards after APS / Embassy verification.
                </p>
              </div>
              <a
                href="/translation/german-translation"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/translation/german-translation");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline pt-1"
              >
                <span>Open German Translation Guide</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                  Italy · Study &amp; Family Reunification
                </span>
                <h3 className="text-base font-extrabold text-[#0A192F] font-display">
                  Italian translation for CIMEA/DOV
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  For Italian Consulate Declaration of Value (DOV), CIMEA comparability statements, and Universitaly study visas, degrees and transcripts must be Apostilled by MEA and paired with compliant Italian translation formatted for consular legalization or Questura filing.
                </p>
              </div>
              <a
                href="/translation/italian-translation"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/translation/italian-translation");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline pt-1"
              >
                <span>Open Italian Translation Guide</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                  France · OFII, CAF, Marriage &amp; Study
                </span>
                <h3 className="text-base font-extrabold text-[#0A192F] font-display">
                  Traducteur Assermenté for France
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  French Mairies, Prefectures, CAF, and Campus France recognize Indian civil and academic documents once MEA-Apostilled, and frequently insist on a French Court of Appeal sworn translator (<strong>Traducteur Assermenté</strong>) rather than a plain agency translation.
                </p>
              </div>
              <a
                href="/translation/french-translation"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/translation/french-translation");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline pt-1"
              >
                <span>Open French Translation Guide</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                  Gulf &amp; Middle East · UAE, Saudi Arabia &amp; GCC
                </span>
                <h3 className="text-base font-extrabold text-[#0A192F] font-display">
                  Arabic translation for UAE/Saudi MOFA
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Saudi Sharia courts, GOSI compensation claims, Wakala powers of attorney, and UAE legal/judicial submissions require embassy-approved Arabic translation aligned cleanly with Indian MEA and destination MOFA stamps.
                </p>
              </div>
              <a
                href="/translation/arabic-translation"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/translation/arabic-translation");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline pt-1"
              >
                <span>Open Arabic Translation Guide</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 2: HOMEPAGE-STYLE INTERACTIVE TRANSLATION EXPLORER (Tabs + Search + Show 6 / See All) */}
        <section
          id="translation-explorer"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-6 shadow-xs scroll-mt-20"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                Interactive Language &amp; Country Rule Finder
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-serif tracking-tight">
                Choose Your Language Pair or Destination Country Rule
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Switch between{" "}
                <strong className="text-[#0A192F]">
                  International Languages ({INTERNATIONAL_LANGUAGE_PAGES.length})
                </strong>
                ,{" "}
                <strong className="text-[#0A192F]">
                  Indian Regional to English ({REGIONAL_TO_ENGLISH_LANGUAGE_PAGES.length})
                </strong>
                , and{" "}
                <strong className="text-[#0A192F]">
                  Country-Wise Sworn vs. Certified Rules
                </strong>{" "}
                below, or search directly:
              </p>
            </div>

            {/* Segmented Tab Switcher (Just like Homepage Visa Checklist / Service Tabs) */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200/90 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setActiveExplorerTab("international");
                  setShowAllItems(false);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeExplorerTab === "international"
                    ? "bg-[#0A192F] text-white shadow-2xs"
                    : "text-slate-600 hover:text-[#0A192F]"
                }`}
              >
                International Languages ({INTERNATIONAL_LANGUAGE_PAGES.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveExplorerTab("regional");
                  setShowAllItems(false);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeExplorerTab === "regional"
                    ? "bg-[#0A192F] text-white shadow-2xs"
                    : "text-slate-600 hover:text-[#0A192F]"
                }`}
              >
                Regional → English (12)
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveExplorerTab("country-rules");
                  setShowAllItems(false);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeExplorerTab === "country-rules"
                    ? "bg-[#0A192F] text-white shadow-2xs"
                    : "text-slate-600 hover:text-[#0A192F]"
                }`}
              >
                Sworn vs. Certified by Country (12)
              </button>
            </div>
          </div>

          {/* Search Bar + Show 6 / See All Toggle */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                const input = e.currentTarget.querySelector(
                  'input[type="search"]'
                ) as HTMLInputElement | null;
                dismissKeyboardAndScrollToResults(
                  translationResultsRef.current,
                  input,
                  96
                );
              }}
              className="relative flex-1 flex items-center rounded-xl bg-slate-50 border border-slate-200/90 focus-within:border-[#0F766E] focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-500/20 p-1 gap-1.5 transition-all"
            >
              <Search aria-hidden="true" className="w-4 h-4 text-slate-400 ml-2.5 shrink-0 pointer-events-none" />
              <input
                type="search"
                enterKeyHint="search"
                autoComplete="off"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeExplorerTab === "international"
                    ? "Search language (Arabic, German, French, Italian...)"
                    : activeExplorerTab === "regional"
                    ? "Search regional language (Hindi, Punjabi, Marathi...)"
                    : "Search country or sworn term (France, Germany...)"
                }
                aria-label="Search translation language or country rule"
                className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-slate-800 px-1 py-1.5 focus:outline-none"
              />
              <button
                type="submit"
                className="h-8 px-3 rounded-lg bg-[#0A192F] hover:bg-[#0F766E] text-white text-xs font-bold shrink-0 cursor-pointer transition-colors"
              >
                Search
              </button>
            </form>

            <button
              type="button"
              onClick={() => setShowAllItems((prev) => !prev)}
              className="px-4 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100/80 text-[#0F766E] border border-teal-200 text-xs font-bold transition-colors cursor-pointer shrink-0 inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <span>
                {showAllItems
                  ? "Show 6 Featured"
                  : activeExplorerTab === "international"
                  ? `See All ${filteredInternational.length} Languages`
                  : activeExplorerTab === "regional"
                  ? `See All ${filteredRegional.length} Regional Pairs`
                  : `See All ${filteredCountryRules.length} Country Rules`}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  showAllItems ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          <div ref={translationResultsRef} className="scroll-mt-24">
          {/* TAB 1: INTERNATIONAL LANGUAGES GRID (Compact Homepage-style Cards) */}
          {activeExplorerTab === "international" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayedInternational.map((lang) => (
                  <div
                    key={lang.slug}
                    className="p-4 sm:p-5 rounded-2xl bg-white hover:bg-teal-50/15 border border-slate-200/90 hover:border-[#0F766E] shadow-2xs hover:shadow-md transition-all duration-150 flex flex-col justify-between gap-3.5 group"
                  >
                    <a
                      href={lang.slug}
                      onClick={(e) => handleLinkClick(e, lang.slug)}
                      className="space-y-2.5 text-left block flex-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-9 h-9 rounded-xl bg-[#0A192F] text-teal-300 flex items-center justify-center shrink-0">
                          <Languages className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-medium text-slate-500 truncate">
                          {lang.commonDestinations.slice(0, 2).join(" · ")}
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold text-[#0A192F] group-hover:text-[#0F766E] font-serif leading-snug transition-colors">
                        {lang.cardTitle}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {lang.shortCardDescription}
                      </p>
                    </a>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <a
                        href={lang.slug}
                        onClick={(e) => handleLinkClick(e, lang.slug)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A192F] group-hover:bg-[#0F766E] text-white text-xs font-bold transition-colors"
                      >
                        <span>Open Guide</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#F59E0B] group-hover:text-white transition-colors" />
                      </a>

                      <a
                        href={getWhatsAppUrl(
                          `Hi, I need a quote for ${lang.cardTitle}. Please share the turnaround time and charges.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#0F766E] text-xs font-bold transition-colors"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                        <span>Get Quote</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {displayedInternational.length === 0 && (
                <div
                  role={isBlockedDestinationQuery(searchQuery) ? "alert" : "status"}
                  className={`rounded-xl border p-6 text-center space-y-2.5 ${
                    isBlockedDestinationQuery(searchQuery)
                      ? "bg-red-50/70 border-red-200 text-red-800"
                      : "bg-slate-50 border-slate-200 text-slate-600"
                  }`}
                >
                  <p className="text-sm font-bold">
                    {isBlockedDestinationQuery(searchQuery)
                      ? BLOCKED_DESTINATION_MESSAGE
                      : `No international language matched "${searchQuery.trim()}".`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="px-4 py-2 rounded-lg bg-white border border-slate-300 text-xs font-bold text-[#0A192F] hover:bg-slate-100 cursor-pointer"
                  >
                    Clear Search
                  </button>
                </div>
              )}

              {q.length === 0 && (
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      if (showAllItems) {
                        anchorElementAfterCollapse(e.currentTarget);
                      }
                      setShowAllItems((prev) => !prev);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A192F] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>
                      {showAllItems
                        ? "Show 6 Featured International Languages"
                        : `View All ${INTERNATIONAL_LANGUAGE_PAGES.length} International Language Pages`}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#F3C969] transition-transform duration-300 ${
                        showAllItems ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: INDIAN REGIONAL LANGUAGE TO ENGLISH GRID */}
          {activeExplorerTab === "regional" && (
            <div className="space-y-5">
              <div className="rounded-xl bg-amber-50/90 border border-amber-200 p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-900 leading-relaxed">
                  <strong className="font-bold text-[#0A192F]">
                    MEA &amp; Embassy Rule for Regional Certificates:
                  </strong>{" "}
                  Certificates issued in Hindi, Urdu, Punjabi, Marathi, Gujarati, Tamil, or any regional Indian script must be accompanied by an accurate{" "}
                  <strong className="text-[#0F766E]">English Translation</strong>{" "}
                  duly notarized and authenticated by the SDM before the MEA applies an Apostille or Normal Attestation stamp.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayedRegional.map((lang) => (
                  <div
                    key={lang.slug}
                    className="p-4 sm:p-5 rounded-2xl bg-white hover:bg-teal-50/15 border border-slate-200/90 hover:border-[#0F766E] shadow-2xs hover:shadow-md transition-all duration-150 flex flex-col justify-between gap-3.5 group"
                  >
                    <a
                      href={lang.slug}
                      onClick={(e) => handleLinkClick(e, lang.slug)}
                      className="space-y-2.5 text-left block flex-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-9 h-9 rounded-xl bg-[#0A192F] text-teal-300 flex items-center justify-center shrink-0">
                          <Languages className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-semibold text-[#0F766E]">
                          Regional → English · 24–48 Hrs
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold text-[#0A192F] group-hover:text-[#0F766E] font-serif leading-snug transition-colors">
                        {lang.cardTitle}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {lang.shortCardDescription}
                      </p>
                    </a>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <a
                        href={lang.slug}
                        onClick={(e) => handleLinkClick(e, lang.slug)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A192F] group-hover:bg-[#0F766E] text-white text-xs font-bold transition-colors"
                      >
                        <span>Open Guide</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#F59E0B] group-hover:text-white transition-colors" />
                      </a>

                      <a
                        href={getWhatsAppUrl(
                          `Hi, I need a quote for ${lang.cardTitle} with Notary/MEA attestation.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#0F766E] text-xs font-bold transition-colors"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                        <span>Get Quote</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {displayedRegional.length === 0 && (
                <div
                  role={isBlockedDestinationQuery(searchQuery) ? "alert" : "status"}
                  className={`rounded-xl border p-6 text-center space-y-2.5 ${
                    isBlockedDestinationQuery(searchQuery)
                      ? "bg-red-50/70 border-red-200 text-red-800"
                      : "bg-slate-50 border-slate-200 text-slate-600"
                  }`}
                >
                  <p className="text-sm font-bold">
                    {isBlockedDestinationQuery(searchQuery)
                      ? BLOCKED_DESTINATION_MESSAGE
                      : `No regional Indian language matched "${searchQuery.trim()}".`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="px-4 py-2 rounded-lg bg-white border border-slate-300 text-xs font-bold text-[#0A192F] hover:bg-slate-100 cursor-pointer"
                  >
                    Clear Search
                  </button>
                </div>
              )}

              {q.length === 0 && (
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      if (showAllItems) {
                        anchorElementAfterCollapse(e.currentTarget);
                      }
                      setShowAllItems((prev) => !prev);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A192F] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>
                      {showAllItems
                        ? "Show 6 Featured Regional Languages"
                        : `View All ${REGIONAL_TO_ENGLISH_LANGUAGE_PAGES.length} Indian Regional → English Pages`}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#F3C969] transition-transform duration-300 ${
                        showAllItems ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: COUNTRY-BY-COUNTRY SWORN VS. CERTIFIED TRANSLATION RULES */}
          {activeExplorerTab === "country-rules" && (
            <div className="space-y-5">
              <div className="rounded-xl bg-amber-50 border border-amber-300/80 p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-amber-950 font-medium leading-relaxed">
                  <strong className="font-bold text-amber-900">
                    Official Visa &amp; Consular Compliance Note:{" "}
                  </strong>
                  {COUNTRY_TRANSLATION_MANDATORY_NOTE}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayedCountryRules.map((item) => {
                  const waUrl = buildTranslationWhatsAppUrl(item.shortName);
                  return (
                    <div
                      key={item.countryKey}
                      className="rounded-2xl bg-white border border-slate-200/90 hover:border-[#0F766E] shadow-2xs hover:shadow-md transition-all p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1.5 font-bold text-[#0A192F]">
                            <Globe2 className="w-3.5 h-3.5 text-[#0F766E]" />
                            {item.officialLanguage}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#0F766E] truncate">
                            {item.certificationTypeBadge}
                          </span>
                        </div>

                        <h3 className="text-lg font-serif font-extrabold text-[#0A192F]">
                          Translation Requirements for {item.shortName}
                        </h3>

                        <div className="text-xs font-bold text-teal-800">
                          Official Designation: {item.swornTerm}
                        </div>

                        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                          <p className="text-xs sm:text-sm font-bold text-[#0A192F] leading-snug">
                            {item.requirementRule}
                          </p>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {item.authorityDetails}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 space-y-2">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs shadow-2xs transition-colors"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                          <span>
                            Need a Sworn Translator for {item.shortName}? Chat with us.
                          </span>
                        </a>

                        {onNavigate && (
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate(`/countries/${item.countryPageSlug}`)
                            }
                            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0A192F] hover:text-[#0F766E] hover:bg-slate-50 transition-colors cursor-pointer"
                          >
                            <span>View {item.shortName} Attestation Route</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {displayedCountryRules.length === 0 && (
                <div
                  role={isBlockedDestinationQuery(searchQuery) ? "alert" : "status"}
                  className={`rounded-xl border p-6 text-center space-y-2.5 ${
                    isBlockedDestinationQuery(searchQuery)
                      ? "bg-red-50/70 border-red-200 text-red-800"
                      : "bg-slate-50 border-slate-200 text-slate-600"
                  }`}
                >
                  <p className="text-sm font-bold">
                    {isBlockedDestinationQuery(searchQuery)
                      ? BLOCKED_DESTINATION_MESSAGE
                      : `No country translation rule matched "${searchQuery.trim()}".`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="px-4 py-2 rounded-lg bg-white border border-slate-300 text-xs font-bold text-[#0A192F] hover:bg-slate-100 cursor-pointer"
                  >
                    Clear Search
                  </button>
                </div>
              )}

              {q.length === 0 && (
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      if (showAllItems) {
                        anchorElementAfterCollapse(e.currentTarget);
                      }
                      setShowAllItems((prev) => !prev);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A192F] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>
                      {showAllItems
                        ? "Show 6 Featured Country Rules"
                        : `See All ${FEATURED_COUNTRY_TRANSLATION_RULES.length} Country Sworn & Certified Rules`}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#F3C969] transition-transform duration-300 ${
                        showAllItems ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              )}
            </div>
          )}
          </div>

          {/* Complete Direct SEO Link Strip for All Dedicated Language Pages */}
          <div className="pt-5 border-t border-slate-100 space-y-3">
            <div className="text-xs font-bold text-[#0A192F]">
              Quick-Jump All {ALL_LANGUAGE_TRANSLATION_PAGES.length} Dedicated Language Translation Guides:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {INTERNATIONAL_LANGUAGE_PAGES.map((lang) => (
                <a
                  key={lang.slug}
                  href={lang.slug}
                  onClick={(e) => handleLinkClick(e, lang.slug)}
                  className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-[#0A192F] text-slate-700 hover:text-white text-[11px] font-semibold transition-colors"
                >
                  {lang.languageName} Translation
                </a>
              ))}
              {REGIONAL_TO_ENGLISH_LANGUAGE_PAGES.map((lang) => (
                <a
                  key={lang.slug}
                  href={lang.slug}
                  onClick={(e) => handleLinkClick(e, lang.slug)}
                  className="px-2.5 py-1 rounded-md bg-teal-50/80 hover:bg-[#0F766E] text-teal-900 hover:text-white text-[11px] font-semibold transition-colors"
                >
                  {lang.languageName} to English
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE DOCUMENT CATEGORY SELECTOR + ACCEPTED DOCUMENTS (Unified & Easy) */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-xs">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Documents Accepted &amp; Instant WhatsApp Quote
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-serif tracking-tight">
              Select the Document Category You Need to Translate
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Click any document category below to select it — the{" "}
              <strong className="text-[#0A192F]">Ask now</strong> bar appears
              right below your card for a 1-click WhatsApp quote.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {INTERACTIVE_TRANSLATION_DOC_CARDS.map((card) => {
              const isSelected = selectedTransDocIds.includes(card.id);
              const isAnchorForBar = activeAnchorCardId === card.id;
              return (
                <div
                  key={card.id}
                  id={`trans-card-${card.id}`}
                  className="flex flex-col scroll-mt-24"
                >
                  <div
                    onClick={() => {
                      const willSelect = !isSelected;
                      handleToggleTransDocCard(card.id);
                      if (
                        willSelect &&
                        typeof window !== "undefined" &&
                        window.innerWidth < 768
                      ) {
                        setTimeout(() => {
                          document
                            .getElementById(`trans-card-${card.id}`)
                            ?.scrollIntoView({
                              behavior: "smooth",
                              block: "nearest",
                            });
                        }, 60);
                      }
                    }}
                    role="checkbox"
                    aria-checked={isSelected}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleToggleTransDocCard(card.id);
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
                        className={`w-14 h-14 rounded-2xl ${card.bgTintClass} flex items-center justify-center shrink-0`}
                      >
                        {card.illustration}
                      </div>

                      <div className="flex-1 min-w-0 space-y-1">
                        <h3 className="text-sm sm:text-base font-extrabold text-[#0A192F] font-serif leading-snug">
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
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    </div>

                    {/* Included Documents List */}
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 border-t border-slate-200/70">
                      {card.items.map((docName) => (
                        <li
                          key={docName}
                          className="flex items-center gap-1.5 text-xs text-slate-700 font-medium"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                          <span className="truncate">{docName}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 border-t border-slate-200/75 flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-bold text-[#0F766E] truncate">
                        {card.routeBadge}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-extrabold text-[11px] shrink-0 transition-colors ${
                          isSelected
                            ? "bg-[#0F766E] text-white shadow-2xs"
                            : "bg-slate-100 border border-slate-300 text-[#0A192F]"
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3 h-3 stroke-[3] shrink-0" />
                            <span>Selected</span>
                          </>
                        ) : (
                          <>
                            <span>Tap to Select</span>
                            <ArrowRight className="w-3 h-3 text-[#0F766E]" />
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  {isAnchorForBar && renderTranslationSelectionActionBar()}
                </div>
              );
            })}
          </div>

          {/* Immigration & Visa Supporting Documents Strip */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#0A192F] text-white border border-slate-800 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-white/10 text-[#F59E0B] flex items-center justify-center shrink-0">
                <Plane className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-white font-serif">
                  Immigration, Study &amp; Work Visa Supporting Documents
                </h3>
                <p className="text-xs text-slate-300">
                  Prepared for VFS Global, Embassies, Consulates &amp; Overseas Ministries
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {ACCEPTED_DOCUMENT_CATEGORIES_SPEC.immigration.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/8 border border-white/15 text-xs font-semibold text-white"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: 4-STEP END-TO-END WORKFLOW + REQUIRED CHECKLIST */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-6 shadow-xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Simple 4-Step Workflow
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-serif tracking-tight">
              How Our Document Translation &amp; Legalization Process Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRANSLATION_4_STEP_WORKFLOW.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-2.5">
                  <div className="w-9 h-9 rounded-lg bg-white border border-teal-100 flex items-center justify-center shadow-2xs shrink-0">
                    {item.icon}
                  </div>
                  <h3 className="text-sm font-bold text-[#0A192F] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Required Checklist + Fees & Timelines */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2 border-t border-slate-100">
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-sm sm:text-base font-extrabold text-[#0A192F] font-serif">
                What You Need to Start Your Translation
              </h3>
              <ul className="space-y-2.5">
                {REQUIRED_TRANSLATION_CHECKLIST.map((docItem, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm font-medium text-[#0A192F] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                    <span>{docItem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-sm sm:text-base font-extrabold text-[#0A192F] font-serif">
                Transparent Pricing &amp; Turnaround Time
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OFFICIAL_TRANSLATION_FEES_AND_TIMELINES.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white border border-teal-100 flex items-center justify-center shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div className="space-y-1 flex-1 min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-[#0A192F]">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: OFFICIAL TRANSLATION & SOURCE CERTIFICATE SPECIMEN PROOF GALLERY (2X ZOOM) */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Tap to Inspect Reference Proofs (2x Zoom)
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-serif tracking-tight">
              Formatted Document Translation &amp; Source Certificate Specimens
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Inspect how an Indian Certificate of Marriage is translated
              line-by-line into formatted Arabic while preserving the exact A4
              tabular layout and original English passport name spellings so
              there is zero discrepancy during embassy or visa verification.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TRANSLATION_SPECIMENS.map((sample) => (
              <div
                key={sample.id}
                className="bg-white rounded-xl border border-slate-200/90 hover:border-teal-400 shadow-2xs hover:shadow-sm transition-all duration-200 flex flex-col justify-between overflow-hidden group"
              >
                <div
                  className="relative bg-slate-50 cursor-pointer overflow-hidden aspect-[4/3] border-b border-slate-100 flex items-center justify-center p-2"
                  onClick={() => handleOpenSpecimen(sample)}
                >
                  <img
                    src={sample.image}
                    alt={`Fatima Global Certified Translation Specimen - ${sample.title} (${sample.privacyLabel} preview)`}
                    width={800}
                    height={1067}
                    className="w-full h-full object-contain rounded border border-slate-200/70 bg-white group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                  />

                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#0B2545]/90 text-[10px] font-semibold text-teal-300 shadow-2xs pointer-events-none">
                    {sample.badge}
                  </span>

                  <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between gap-1 pointer-events-none">
                    <span className="px-2 py-0.5 rounded bg-amber-950/85 text-[9px] font-semibold text-amber-200">
                      Exact Layout &amp; Spelling Preserved
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-white bg-[#0B2545]/90 px-2 py-0.5 rounded">
                      <ZoomIn className="w-3 h-3 text-teal-300" />
                      <span>Tap to View 2x</span>
                    </span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <h3
                      onClick={() => handleOpenSpecimen(sample)}
                      className="text-sm sm:text-base font-bold text-[#0B2545] group-hover:text-teal-800 font-serif leading-snug cursor-pointer"
                    >
                      {sample.title}
                    </h3>
                    <p className="text-xs font-medium text-teal-800">
                      {sample.destinationOrUse}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenSpecimen(sample)}
                      className="text-xs font-bold text-[#0B2545] hover:text-teal-700 transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                      <span>Inspect Translation Format</span>
                    </button>

                    <a
                      href={getWhatsAppUrl(sample.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#0F766E] text-xs font-bold transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>Enquire</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: WHY CLIENTS CHOOSE FATIMA GLOBAL ATTESTATION */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Accurate &amp; Structured Document Translations
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-serif tracking-tight">
              Why Families, Students &amp; Corporates Choose Fatima Global Attestation
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {TRANSLATION_TRUST_FACTORS.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-2"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-teal-100 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-[#0A192F]">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#0A192F] text-white p-4 sm:p-5 border border-slate-800">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-white/8 border border-white/15 flex flex-col justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-teal-300">
                    <Stamp className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>Notary, SDM &amp; MEA Coordination</span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-snug">
                    Complete coordination for Notary verification, SDM
                    authentication, and MEA Apostille or Embassy attestation where
                    required.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/8 border border-white/15 flex flex-col justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-teal-300">
                    <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>Mayur Vihar Phase 1, New Delhi Desk</span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-snug">
                    Direct submission coordination from Mayur Vihar Phase 1, New
                    Delhi – 110091 for SDM, MEA Apostille, and Foreign Embassies.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/8 border border-white/15 flex flex-col justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-teal-300">
                    <Lock className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>PAN-India &amp; NRI Digital Support</span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-snug">
                    Share scans from anywhere in India or abroad; receive PDF
                    drafts on WhatsApp and physical copies via tracked courier.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Disclaimer Box */}
        <DisclaimerBox text="Fatima Global Attestation is a private assistance agency. We are not a government department or embassy. Government fees and timelines apply. Translation charges are separate from attestation fees." />

        {/* OFFICIAL PORTALS, INTERNAL LINKS & QUOTE FORM */}
        <div
          id="translation-quote-form"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start scroll-mt-20"
        >
          <div className="lg:col-span-7 space-y-6">
            <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
              <h2 className="text-base sm:text-lg font-bold text-[#0A192F] font-serif">
                Official MEA &amp; Consular Verification Portals
              </h2>
              <ul className="space-y-2.5">
                {TRANSLATION_OFFICIAL_PORTALS.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 hover:bg-teal-50/70 border border-slate-200 hover:border-[#0F766E] transition-colors group"
                    >
                      <span className="text-xs sm:text-sm font-bold text-[#0A192F] group-hover:text-[#0F766E] leading-snug">
                        {link.title}
                      </span>
                      <ExternalLink className="w-4 h-4 text-[#0F766E] shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-xs">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm sm:text-base font-bold text-[#0A192F] font-serif">
                    Attestation &amp; Legalization by Destination Country
                  </h2>
                  <a
                    href="/countries"
                    onClick={(e) => handleLinkClick(e, "/countries")}
                    className="text-xs font-bold text-[#0F766E] hover:text-[#0A192F] inline-flex items-center gap-1"
                  >
                    <span>All Countries</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_TRANSLATION_COUNTRIES.map((country) => (
                    <a
                      key={country.slug}
                      href={country.slug}
                      onClick={(e) => handleLinkClick(e, country.slug)}
                      className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-[#0F766E] text-xs font-bold text-[#0A192F] hover:text-[#0F766E] transition-colors"
                    >
                      {country.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <h3 className="text-xs sm:text-sm font-bold text-[#0A192F] uppercase tracking-wider">
                  Related Attestation &amp; Legalization Guides
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {RELATED_TRANSLATION_GUIDES.map((item) => (
                    <a
                      key={item.slug}
                      href={item.slug}
                      onClick={(e) => handleLinkClick(e, item.slug)}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-teal-50/60 border border-slate-200 hover:border-[#0F766E] flex items-center justify-between gap-2 transition-colors group"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F766E] block">
                          {item.tag}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-[#0A192F] group-hover:text-[#0F766E] truncate block">
                          {item.title}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0F766E] shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-5">
            <QuoteForm
              initialServiceSlug="/services/document-translation"
              title="Request Language Translation Quotation"
              subtitle="Share your source language, target language, and whether you also need Notary, MEA Apostille, or Foreign Embassy attestation."
            />
          </div>
        </div>

        {/* DEDICATED FREQUENTLY ASKED QUESTIONS SECTION */}
        <section
          id="translation-faqs"
          aria-labelledby="translation-faq-heading"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-6 shadow-xs scroll-mt-20"
        >
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Sworn vs. Certified • Regional to English • Delivery Timelines
            </span>
            <h2
              id="translation-faq-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-serif tracking-tight"
            >
              Frequently Asked Questions — Document Translation
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
              Clear answers on source document requirements, sworn vs. standard
              certified translations, MEA attestation rules for regional Indian
              certificates, and turnaround times.
            </p>
          </div>

          <FAQAccordion
            title="Common Questions on Requirements, Sworn Certification & Turnaround Time"
            items={DOCUMENT_TRANSLATION_FAQS}
          />
        </section>

        {/* Bottom Call to Action (CTA) */}
        <section className="bg-[#0A192F] text-white rounded-2xl p-6 sm:p-8 text-center space-y-4 shadow-sm border border-slate-800">
          <h2 className="text-xl sm:text-2xl font-bold text-white font-serif">
            Need Professional Translation for Your Documents?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Send a clear photo or scan of your document on WhatsApp to confirm
            translation and attestation requirements.
          </p>
          <div className="pt-1">
            <a
              href={TRANSLATION_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-base font-bold shadow-md transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5 text-white shrink-0" />
              <span>Get a Translation Quote on WhatsApp</span>
            </a>
          </div>
        </section>
      </main>

      {/* SPECIMEN ZOOM 2X LIGHTBOX MODAL */}
      {selectedSpecimen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedSpecimen.title}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4"
          onClick={handleCloseSpecimen}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-200 flex items-start justify-between gap-3 bg-slate-50 shrink-0">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 block">
                  {selectedSpecimen.privacyLabel}
                </span>
                <h3 className="text-sm sm:text-lg font-bold text-[#0B2545] font-serif leading-snug mt-0.5">
                  {selectedSpecimen.title}
                </h3>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleToggleZoom}
                  className="px-2.5 py-1.5 text-[11px] font-bold text-[#0B2545] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5 text-teal-700" />
                  <span>{isZoomed ? "Fit Screen" : "Zoom 2x"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCloseSpecimen}
                  className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div
              ref={modalBodyScrollRef}
              className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6"
            >
              <div className="flex flex-col lg:grid lg:grid-cols-12 gap-5 sm:gap-6 items-start">
                <div className="w-full lg:col-span-7 bg-slate-100 rounded-xl border border-slate-200/90 overflow-hidden">
                  <div
                    ref={viewerScrollRef}
                    onClick={handleToggleZoom}
                    className={`w-full p-2 sm:p-3 flex items-center justify-center ${
                      isZoomed
                        ? "overflow-auto max-h-[65vh] items-start justify-start cursor-zoom-out"
                        : "overflow-hidden cursor-zoom-in"
                    }`}
                  >
                    <img
                      src={selectedSpecimen.image}
                      alt={`Fatima Global Certified Translation Specimen - Full-resolution inspection of ${selectedSpecimen.title} (${selectedSpecimen.privacyLabel})`}
                      width={800}
                      height={1067}
                      loading="lazy"
                      decoding="async"
                      className={`block rounded-lg border border-slate-200 bg-white shadow-2xs transition-all duration-200 ${
                        isZoomed
                          ? "w-[200%] max-w-none h-auto"
                          : "w-full h-auto max-h-[48vh] sm:max-h-[62vh] object-contain"
                      }`}
                    />
                  </div>

                  <div className="px-3 py-2 bg-slate-900 text-white text-[11px] flex items-center justify-between gap-2">
                    <span className="font-medium text-amber-300 truncate">
                      {selectedSpecimen.privacyLabel}
                    </span>
                    <button
                      type="button"
                      onClick={handleToggleZoom}
                      className="text-teal-300 font-bold shrink-0 underline underline-offset-2 cursor-pointer"
                    >
                      {isZoomed ? "Reset Zoom" : "Zoom 2x"}
                    </button>
                  </div>
                </div>

                <div className="w-full lg:col-span-5 space-y-4 text-xs sm:text-sm text-slate-700 pt-1 lg:pt-0">
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-[#0B2545] font-serif text-sm sm:text-base">
                      Translation Format &amp; Verification Scope
                    </h4>
                    <p className="text-slate-600 leading-relaxed text-xs">
                      {selectedSpecimen.description}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2">
                    <span className="font-bold text-[#0B2545] text-[11px] uppercase tracking-wide block">
                      Key Elements Shown:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {selectedSpecimen.elementsVerified.map((elem, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                          <span>{elem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={getWhatsAppUrl(selectedSpecimen.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                    <span>Enquire About This Translation on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
