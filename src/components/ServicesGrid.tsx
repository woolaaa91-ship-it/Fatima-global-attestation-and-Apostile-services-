import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { PRIORITY_12_COUNTRIES, INDEXABLE_COUNTRIES } from "../data/countryDirectory";
import {
  VISA_CHECKLIST_PAGES,
  VISA_CHECKLIST_COUNTRIES,
} from "../data/visaChecklists";
import { DOCUMENT_OPTIONS } from "../data/documentCatalog";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import {
  FileCheck2,
  Stamp,
  Globe2,
  FileBadge,
  Building2,
  Briefcase,
  Languages,
  Landmark,
  ShieldCheck,
  GraduationCap,
  Users,
  ArrowRight,
  ChevronDown,
  MapPin,
  BookOpen,
  Search,
  X,
  CheckCircle2,
  XCircle,
  ExternalLink,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { CountryFlag } from "./CountryFlag";
import { ServicePathwaySwitcher } from "./ServicePathwaySwitcher";
import { GatherDocumentsSection } from "./GatherDocumentsSection";
import { useHomepageLiveConfig } from "../utils/liveHomepageConfig";
import { usePersistedPageState } from "../utils/smartBackNavigation";
import { anchorElementAfterCollapse } from "../utils/scrollAnchor";
import { scrollToSectionById } from "../utils/modalHistory";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
} from "../utils/countryRestrictions";

interface ServicesGridProps {
  onSelectService: (slug: string) => void;
}

interface FeaturedServiceCard {
  id: string;
  title: string;
  description: string;
  slug: string;
  isHighlightedTeal?: boolean;
  iconBgClass: string;
  arrowBgClass: string;
  icon: React.ReactNode;
}

const FEATURED_SERVICES: FeaturedServiceCard[] = [
  {
    id: "featured-apostille",
    title: "Apostille Services",
    description:
      "MEA Hague Apostille for educational, personal and commercial documents.",
    slug: "/services/apostille",
    iconBgClass: "bg-[#EAF2FD]",
    arrowBgClass:
      "bg-[#E6F4F1] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white",
    icon: <FileCheck2 className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#1D72E8]" />,
  },
  {
    id: "featured-degree-apostille",
    title: "Degree Certificate Apostille",
    description:
      "HRD, SDM verification and e-Sanad assistance for university degrees.",
    slug: "/services/degree-certificate-apostille",
    iconBgClass: "bg-[#E6F6EC]",
    arrowBgClass:
      "bg-[#E6F4F1] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white",
    icon: <GraduationCap className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#0D9458]" />,
  },
  {
    id: "featured-personal-documents",
    title: "Personal Document Attestation",
    description:
      "Birth & Marriage Certificates, PCC, Death Certificates, Affidavits, Experience Letters & NOC (Notary + SDM / Home Dept → MEA).",
    slug: "/personal-document-attestation",
    iconBgClass: "bg-[#FBECE8]",
    arrowBgClass:
      "bg-[#E6F4F1] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white",
    icon: <Users className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#E11D48]" />,
  },
  {
    id: "featured-commercial",
    title: "Commercial Attestation",
    description:
      "Chamber of Commerce (PHDCCI/FIEO), Export Invoices, POA & Packing Lists.",
    slug: "/services/commercial-document-attestation",
    iconBgClass: "bg-[#EEF2FF]",
    arrowBgClass:
      "bg-[#E6F4F1] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white",
    icon: <Briefcase className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#4338CA]" />,
  },
  {
    id: "featured-embassy-legalisation",
    title: "Embassy Legalization",
    description:
      "Consular attestation for Non-Hague countries via MEA & Foreign Embassies.",
    slug: "/services/embassy-legalization",
    iconBgClass: "bg-[#F3EBFB]",
    arrowBgClass:
      "bg-[#E6F4F1] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white",
    icon: <Landmark className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#7E22CE]" />,
  },
  {
    id: "featured-translation",
    title: "Document Translation",
    description:
      "Certified translation in Arabic, French, German, Spanish & more.",
    slug: "/services/document-translation",
    iconBgClass: "bg-[#FDF0E6]",
    arrowBgClass:
      "bg-[#E6F4F1] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white",
    icon: <Languages className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#EA580C]" />,
  },
  {
    id: "featured-notary",
    title: "Notary Public Attestation",
    description:
      "Affidavits, Single Status, POA execution and initial notarization.",
    slug: "/services/notary-public",
    iconBgClass: "bg-[#F1F5F9]",
    arrowBgClass:
      "bg-[#E6F4F1] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white",
    icon: <Stamp className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#0A192F]" />,
  },
  {
    id: "featured-esanad",
    title: "e-Sanad Guide & Status",
    description:
      "Official esanad.nic.in application guide, digital verification & status check.",
    slug: "/guides/e-sanad",
    iconBgClass: "bg-[#E0F2FE]",
    arrowBgClass:
      "bg-[#E6F4F1] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white",
    icon: <BookOpen className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#0284C7]" />,
  },
  {
    id: "featured-saudi-death-claim",
    title: "Saudi Arabia Death Claim Assistance",
    description:
      "Legal Heir, Wakala (POA), Arabic translation & Saudi Embassy routing.",
    slug: "/services/saudi-arabia-death-claim",
    isHighlightedTeal: true,
    iconBgClass: "bg-[#DFF3E6]",
    arrowBgClass:
      "bg-[#D2F0DC] text-[#15803D] group-hover:bg-[#15803D] group-hover:text-white",
    icon: (
      <svg
        className="w-5 h-5 sm:w-6 sm:h-6 text-[#15803D]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 14V6" />
        <path d="M12 6C9.5 4.5 6.5 5.5 5.5 7.5" />
        <path d="M12 6C14.5 4.5 17.5 5.5 18.5 7.5" />
        <path d="M12 7.5C9.5 7 7.5 8.5 7 10.5" />
        <path d="M12 7.5C14.5 7 16.5 8.5 17 10.5" />
        <path d="M12 6C11 3.5 13 3.5 12 6" />
        <path d="M6 20L17 15" />
        <path d="M18 20L7 15" />
      </svg>
    ),
  },
  {
    id: "featured-mofa-attestation",
    title: "MOFA Attestation Services",
    description:
      "Ministry of Foreign Affairs (MOFA) & Gulf attestation support for UAE, Qatar, Kuwait & GCC destination requirements.",
    slug: "/services/mofa-attestation",
    iconBgClass: "bg-[#FEF3C7]",
    arrowBgClass:
      "bg-[#E6F4F1] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white",
    icon: <Globe2 className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#B45309]" />,
  },
  {
    id: "featured-visa-checklists",
    title: `Visa Checklists (${VISA_CHECKLIST_COUNTRIES.length} Countries)`,
    description:
      `Italy Student Visa, Germany Work Visa, Israel B/1 Work Visa, UK, USA, UAE & ${VISA_CHECKLIST_COUNTRIES.length} countries' VFS document checklists.`,
    slug: "/visa-checklist",
    iconBgClass: "bg-[#E0F2FE]",
    arrowBgClass:
      "bg-[#E6F4F1] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white",
    icon: <FileBadge className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#0369A1]" />,
  },
  {
    id: "featured-state-hrd",
    title: "State HRD & Home Department (GAD) Attestation",
    description:
      "Home-state Education HRD (Degrees) & Home Dept / GAD (Birth, Marriage, PCC) authentication.",
    slug: "/services/state-hrd-home-department-attestation",
    iconBgClass: "bg-[#ECFEFF]",
    arrowBgClass:
      "bg-[#E6F4F1] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white",
    icon: <Landmark className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#0F766E]" />,
  },
];

interface AuthorityPathwayCard {
  id: string;
  badge: string;
  badgeTone: "teal" | "navy" | "amber";
  title: string;
  searchIntentNote: string;
  seoTags: string[];
  description: string;
  useWhen: string;
  doNotUseIf: string;
  routeSteps: string;
  href: string;
  ctaLabel: string;
  whatsappMessage: string;
  icon: React.ReactNode;
}

// Unique authority-level pathways people search (Zero overlap with the 11 top service cards)
const AUTHORITY_PATHWAY_CARDS: AuthorityPathwayCard[] = [
  {
    id: "pathway-sdm-apostille",
    badge: "Fast-Track Hague Route",
    badgeTone: "teal",
    title: "SDM + MEA Apostille",
    searchIntentNote: "Searches: SDM Apostille • Delhi SDM Verification",
    seoTags: ["SDM Apostille", "Delhi SDM Verification"],
    description:
      "Accepted under MEA guidelines as an alternative pre-authentication route when your destination Hague country or university does not mandate home-state HRD or State Home Department stamps.",
    useWhen:
      "You are going to a Hague country (UK, USA, France, Spain, Netherlands, Australia) and your university does not mandate State HRD.",
    doNotUseIf:
      "Your destination is a Gulf embassy country (UAE, Qatar, Kuwait), Germany/China, or specifically asks for issuing-state HRD.",
    routeSteps: "Notary Public → Delhi SDM → MEA Apostille QR Sticker",
    href: "/sdm-apostille-services",
    ctaLabel: "Open SDM Apostille Guide",
    whatsappMessage:
      "Hello Fatima Global Attestation, I want to check if SDM + MEA Apostille is accepted for my document and destination country.",
    icon: <Stamp className="w-5 h-5 text-[#0F766E]" />,
  },
  {
    id: "pathway-sdm-mea-attestation",
    badge: "Non-Hague Route",
    badgeTone: "navy",
    title: "SDM + MEA Normal Attestation",
    searchIntentNote: "Searches: SDM MEA Attestation • Non-Hague Countries",
    seoTags: ["SDM MEA Attestation", "Non-Hague Countries"],
    description:
      "For Non-Hague and Embassy-Required nations like UAE (Dubai), Saudi Arabia, Qatar, Kuwait, Egypt, and Malaysia, an Indian Apostille sticker is not accepted. MEA affixes its Normal Attestation ink stamp before Foreign Embassy & MOFA legalization.",
    useWhen:
      "Your destination is UAE (Dubai), Saudi Arabia, Qatar, Kuwait, Egypt, or Malaysia and needs MEA Normal Stamp followed by Embassy & MOFA legalization.",
    doNotUseIf:
      "You are traveling to a Hague Apostille country (UK, USA, Italy, France) or your employer mandates issuing-state HRD before MEA.",
    routeSteps: "Notary + SDM → MEA Normal Stamp → Embassy → MOFA",
    href: "/sdm-mea-attestation",
    ctaLabel: "Open SDM + MEA Guide",
    whatsappMessage:
      "Hello Fatima Global Attestation, I need SDM + MEA Normal Attestation for a Non-Hague country. Please guide me.",
    icon: <Landmark className="w-5 h-5 text-[#0F766E]" />,
  },
  {
    id: "pathway-hrd-vs-sdm",
    badge: "HRD vs. SDM Clarity",
    badgeTone: "teal",
    title: "State HRD vs. SDM (Apostille on HRD Behalf)",
    searchIntentNote: "Searches: HRD from State • Apostille on HRD Behalf",
    seoTags: ["HRD from State", "Apostille on HRD Behalf"],
    description:
      "State HRD verifies degrees directly with the issuing University/Board (strictly needed for select licensing boards & embassies like Kuwait or Italian DOV). Where accepted, Delhi SDM + MEA Apostille works as a faster alternative.",
    useWhen:
      "Your embassy, licensing board, or university strictly mandates home-state HRD degree verification (e.g., Saudi employment, Kuwait, Italy VFS DOV).",
    doNotUseIf:
      "You have an urgent deadline and your Hague destination already accepts the faster 2–3 day Delhi SDM + MEA Apostille route.",
    routeSteps: "State HRD / Higher Education OR Delhi SDM → MEA",
    href: "/services/state-hrd-home-department-attestation",
    ctaLabel: "Open State HRD vs. SDM Guide",
    whatsappMessage:
      "Hello Fatima Global Attestation, please confirm whether my degree strictly requires State HRD or if Delhi SDM + MEA Apostille is accepted for my destination.",
    icon: <GraduationCap className="w-5 h-5 text-[#0F766E]" />,
  },
  {
    id: "pathway-state-home-gad",
    badge: "State Civil Authentication",
    badgeTone: "navy",
    title: "State Home Department / GAD Attestation",
    searchIntentNote: "Searches: Home Dept Attestation • Mantralaya Stamp",
    seoTags: ["Home Dept Attestation", "Mantralaya Stamp"],
    description:
      "If your destination embassy or overseas registry asks for authentication from the issuing state's Home Department / GAD (Mantralaya) on Birth, Marriage, or PCC rather than Delhi SDM, we coordinate the state-level route.",
    useWhen:
      "Your destination embassy or civil registry asks for issuing-state Home Dept / GAD (Mantralaya) verification on Birth, Marriage, or PCC certificates.",
    doNotUseIf:
      "You are attesting an educational Degree (requires State HRD / SDM) or a corporate/export paper (requires Chamber of Commerce).",
    routeSteps: "District Verification → State Home Dept / GAD → MEA",
    href: "/services/state-hrd-home-department-attestation",
    ctaLabel: "Open Home Dept / GAD Guide",
    whatsappMessage:
      "Hello Fatima Global Attestation, I want to check whether my personal certificate needs State Home Department / GAD attestation or Delhi SDM.",
    icon: <ShieldCheck className="w-5 h-5 text-[#0F766E]" />,
  },
  {
    id: "pathway-chamber-commerce",
    badge: "Export & Corporate Papers",
    badgeTone: "amber",
    title: "Chamber Attestation & Chamber Apostille",
    searchIntentNote: "Searches: Chamber Attestation • Chamber Apostille",
    seoTags: ["Chamber Attestation", "Chamber Apostille"],
    description:
      "As mandated by MEA, commercial papers (Invoices, COO, COI, MOA/AOA, Corporate POA) cannot use SDM or HRD. They require Chamber of Commerce stamping first, followed by MEA Apostille (Hague) or MEA + Embassy (Non-Hague).",
    useWhen:
      "You are legalizing business or export papers—Commercial Invoices, Certificate of Origin (COO), COI, MOA/AOA, or Corporate POA.",
    doNotUseIf:
      "Your document is a personal certificate (Birth/Marriage/PCC) or Degree—Chamber of Commerce only stamps commercial documents.",
    routeSteps: "Chamber of Commerce → MEA Apostille or MEA + Embassy",
    href: "/services/commercial-document-attestation",
    ctaLabel: "Open Chamber Guide",
    whatsappMessage:
      "Hello Fatima Global Attestation, I need Chamber of Commerce Attestation / Apostille for commercial documents.",
    icon: <Building2 className="w-5 h-5 text-[#0F766E]" />,
  },
  {
    id: "pathway-country-apostille-vs-mea",
    badge: "120+ Destinations",
    badgeTone: "navy",
    title: "Apostille vs. MEA Attestation by Country",
    searchIntentNote: "Searches: Apostille for [Country] • MEA for [Country]",
    seoTags: ["Apostille by Country", "MEA Attestation Rules"],
    description:
      "Whether your paper needs an MEA Hague Apostille QR sticker (e.g., Italy, UK, USA, Canada, Oman) or MEA Normal Attestation + Embassy stamp (e.g., UAE, Saudi Arabia, Qatar, Kuwait) depends strictly on the destination country.",
    useWhen:
      "You want to confirm whether your destination accepts an MEA Hague Apostille QR sticker (UK, USA, Italy, Oman) or requires Embassy Attestation (UAE, Saudi Arabia, Qatar, Kuwait).",
    doNotUseIf:
      "You assume every Hague country accepts Indian Apostilles—Germany (HCCH objection) and China require separate consular/APS steps, and Saudi work visas require HRD + Embassy.",
    routeSteps: "Check Your Country Route • Hague vs. Non-Hague Rules",
    href: "/countries",
    ctaLabel: "Check Country Route",
    whatsappMessage:
      "Hello Fatima Global Attestation, I want to confirm whether my destination country requires MEA Apostille or Embassy Attestation.",
    icon: <Globe2 className="w-5 h-5 text-[#0F766E]" />,
  },
];

interface DocumentSearchCatalogItem {
  id: string;
  title: string;
  shortChipLabel: string;
  subtitle: string;
  badge: string;
  href: string;
  keywords: string[];
}

const DOCUMENT_SEARCH_CATALOG: DocumentSearchCatalogItem[] = [
  {
    id: "doc-pcc",
    title: "Police Clearance Certificate (PCC) Apostille & Attestation",
    shortChipLabel: "PCC",
    subtitle: "Passport Seva Kendra (RPO/PSK) PCC verification, MEA Apostille & Embassy stamping.",
    badge: "Document Guide",
    href: "/services/pcc-apostille",
    keywords: [
      "pcc",
      "police clearance",
      "police clearance certificate",
      "character certificate",
      "rpo pcc",
      "psk pcc",
      "criminal record",
    ],
  },
  {
    id: "doc-birth",
    title: "Birth Certificate Apostille & Attestation in India",
    shortChipLabel: "Birth",
    subtitle: "Municipal & CRS digital birth certificates via Notary + SDM / Home Dept → MEA.",
    badge: "Document Guide",
    href: "/services/birth-certificate-apostille",
    keywords: [
      "birth",
      "birth certificate",
      "janam praman",
      "crs birth",
      "municipal birth",
      "date of birth",
    ],
  },
  {
    id: "doc-marriage",
    title: "Marriage Certificate Apostille & Spouse Visa Attestation",
    shortChipLabel: "Marriage",
    subtitle: "Registrar Marriage Certificate legalization for Europe, GCC, USA, UK & dependent visas.",
    badge: "Document Guide",
    href: "/services/marriage-certificate-apostille",
    keywords: [
      "marriage",
      "marriage certificate",
      "nikahnama",
      "spouse visa",
      "husband wife",
      "wedding certificate",
      "vivah",
    ],
  },
  {
    id: "doc-degree",
    title: "Degree, Marksheet & Academic Transcript Apostille",
    shortChipLabel: "Degree",
    subtitle: "University degrees, provisional certificates, consolidated marksheets & diplomas via HRD / SDM → MEA.",
    badge: "Document Guide",
    href: "/services/degree-certificate-apostille",
    keywords: [
      "degree",
      "marksheet",
      "mark sheet",
      "transcript",
      "diploma",
      "academic",
      "educational",
      "hrd",
      "provisional",
      "migration certificate",
      "bonafide",
      "btech",
      "mbbs",
      "nursing",
      "10th",
      "12th",
      "ssc",
      "hsc",
    ],
  },
  {
    id: "doc-single-status",
    title: "Single Status / Bachelorhood Affidavit Apostille",
    shortChipLabel: "Single Status",
    subtitle: "Unmarried / No-Impediment affidavit notarized + SDM authenticated + MEA Apostille.",
    badge: "Dedicated Guide",
    href: "/services/single-status-certificate-apostille",
    keywords: [
      "single status",
      "bachelorhood",
      "unmarried",
      "celibacy",
      "no impediment",
      "cenomar",
    ],
  },
  {
    id: "doc-poa",
    title: "Power of Attorney (POA) & Wakala Attestation",
    shortChipLabel: "POA",
    subtitle: "Personal, property & business POA notarization, SDM / Chamber authentication, MEA & Embassy stamp.",
    badge: "Dedicated Guide",
    href: "/services/power-of-attorney-apostille",
    keywords: ["poa", "power of attorney", "wakala", "gpa", "spa", "sdm"],
  },
  {
    id: "doc-death",
    title: "Death Certificate Apostille & Attestation",
    shortChipLabel: "Death Cert",
    subtitle: "Municipal & CRS death certificate verification for insurance, family settlement & inheritance abroad.",
    badge: "Dedicated Guide",
    href: "/services/death-certificate-apostille",
    keywords: ["death certificate", "death cert", "mrityu"],
  },
  {
    id: "doc-affidavit",
    title: "Affidavit, NOC & Statutory Declaration Attestation",
    shortChipLabel: "Affidavit / NOC",
    subtitle: "Name-change affidavits, sponsorship declarations & No Objection Certificates (Notary + SDM → MEA).",
    badge: "Notary / Personal",
    href: "/services/notary-public",
    keywords: [
      "affidavit",
      "notary",
      "noc",
      "no objection",
      "declaration",
      "name change",
      "sponsorship",
      "one and same person",
    ],
  },
  {
    id: "doc-experience",
    title: "Experience Letter, Salary & Medical Certificate Attestation",
    shortChipLabel: "Experience / Medical",
    subtitle: "Employment reference letters, salary slips & fitness certificates for overseas work permits.",
    badge: "Dedicated Guide",
    href: "/services/experience-medical-certificate-apostille",
    keywords: [
      "experience",
      "experience letter",
      "salary certificate",
      "employment letter",
      "relieving letter",
      "medical",
      "medical certificate",
      "fitness certificate",
    ],
  },
  {
    id: "doc-commercial",
    title: "Commercial, Export Invoice, COO & COI Attestation",
    shortChipLabel: "Commercial",
    subtitle: "Chamber of Commerce attestation + MEA / Embassy legalization for company & export papers.",
    badge: "Commercial",
    href: "/services/commercial-document-attestation",
    keywords: [
      "commercial",
      "chamber",
      "chamber attestation",
      "chamber apostille",
      "invoice",
      "certificate of origin",
      "coo",
      "coi",
      "incorporation",
      "packing list",
      "chamber of commerce",
      "board resolution",
      "moa",
      "aoa",
      "gst",
      "export",
      "trade",
    ],
  },
  {
    id: "doc-sdm-apostille",
    title: "SDM + MEA Apostille (Fast-Track Hague Alternative)",
    shortChipLabel: "SDM Apostille",
    subtitle: "Notary + Delhi SDM authentication + MEA Apostille sticker (when HRD / Home Dept is not mandatory).",
    badge: "Authority Route",
    href: "/sdm-apostille-services",
    keywords: [
      "sdm",
      "sdm apostille",
      "sdm + apostille",
      "sdm verification",
      "sub-divisional magistrate",
      "apostille on hrd behalf",
      "sdm instead of hrd",
    ],
  },
  {
    id: "doc-sdm-mea",
    title: "SDM + MEA Normal Attestation (Non-Hague Countries)",
    shortChipLabel: "SDM + MEA",
    subtitle: "SDM verification + MEA Normal Attestation ink stamp prior to UAE, Qatar, Kuwait & Embassy stamping.",
    badge: "Authority Route",
    href: "/sdm-mea-attestation",
    keywords: [
      "sdm mea",
      "mea attestation",
      "mea normal attestation",
      "normal attestation",
      "non-hague",
    ],
  },
  {
    id: "doc-hrd-state",
    title: "State HRD & Home Department (GAD) Attestation",
    shortChipLabel: "State HRD / Home",
    subtitle: "State Education Dept (HRD) university verification vs. State Home Dept / GAD authentication.",
    badge: "Dedicated Guide",
    href: "/services/state-hrd-home-department-attestation",
    keywords: [
      "hrd",
      "state hrd",
      "hrd attestation",
      "hrd from state",
      "higher education department",
      "home department",
      "state home dept",
      "gad",
      "mantralaya",
    ],
  },
  {
    id: "doc-translation",
    title: "Certified & Sworn Document Translation",
    shortChipLabel: "Translation",
    subtitle: "Sworn & embassy-accepted translations in Italian, German, Arabic, French, Spanish & Portuguese.",
    badge: "Translation",
    href: "/services/document-translation",
    keywords: [
      "translation",
      "translate",
      "translator",
      "arabic translation",
      "italian translation",
      "german translation",
      "french translation",
      "spanish translation",
      "portuguese translation",
      "sworn translation",
    ],
  },
  {
    id: "doc-esanad",
    title: "e-Sanad Digital Apostille & Status Verification Guide",
    shortChipLabel: "e-Sanad",
    subtitle: "Official esanad.nic.in document upload, university verification & digital sticker guidance.",
    badge: "Official Portal",
    href: "/guides/e-sanad",
    keywords: ["esanad", "e-sanad", "sanad", "digilocker", "digital apostille"],
  },
  {
    id: "doc-lamination",
    title: "Safe Lamination Removal Before MEA Apostille",
    shortChipLabel: "Lamination",
    subtitle: "Why MEA rejects plastic-laminated originals and how our desk safely releases seals without damage.",
    badge: "Prep Guide",
    href: "/guides/remove-lamination",
    keywords: ["lamination", "laminated", "plastic", "de-laminate", "delaminate"],
  },
  {
    id: "doc-mofa",
    title: "MOFA Attestation (UAE, Qatar, Kuwait & GCC)",
    shortChipLabel: "MOFA",
    subtitle: "Foreign Ministry (MOFA) completion & Gulf embassy coordination after Indian MEA stamps.",
    badge: "GCC / MOFA",
    href: "/services/mofa-attestation",
    keywords: ["mofa", "ministry of foreign affairs", "uae mofa", "qatar mofa"],
  },
  {
    id: "doc-saudi-death-claim",
    title: "Saudi Arabia Death Claim, Wakala & Legal Heir (Warisa)",
    shortChipLabel: "Saudi Death Claim",
    subtitle: "Confidential family documentation, GOSI / blood money / service benefit claim & Arabic translation.",
    badge: "Special Desk",
    href: "/services/saudi-arabia-death-claim",
    keywords: ["death claim", "saudi death", "gosi", "legal heir", "warisa", "wakala"],
  },
  ...DOCUMENT_OPTIONS.map((d) => ({
    id: `catdoc-${d.id}`,
    title: d.h1,
    shortChipLabel: d.shortChipLabel,
    subtitle: d.hagueRouteSummary,
    badge: d.categoryLabel,
    href: d.slug,
    keywords: Array.from(
      new Set([
        d.name.toLowerCase(),
        d.shortChipLabel.toLowerCase(),
        ...d.searchKeywords.map((kw) => kw.toLowerCase()),
      ])
    ),
  })),
];

const LAST_SEARCH_STORAGE_KEY = "fga_last_searched_chip_v2";

interface SavedLastSearchChip {
  label: string;
  query: string;
  href: string;
}

const FIXED_DOCUMENT_CHIPS = [
  {
    label: "Degree",
    query: "Degree",
    href: "/services/degree-certificate-apostille",
  },
  {
    label: "Birth",
    query: "Birth",
    href: "/services/birth-certificate-apostille",
  },
  {
    label: "Marriage",
    query: "Marriage",
    href: "/services/marriage-certificate-apostille",
  },
  {
    label: "PCC",
    query: "PCC",
    href: "/services/pcc-apostille",
  },
] as const;

function matchRecognizedCountry(rawQuery: string) {
  const lower = rawQuery.trim().toLowerCase();
  if (lower.length < 2) return undefined;

  const words = lower.split(/[^a-z0-9-]+/).filter(Boolean);

  // 1. Exact country name / slug / ISO / alias match
  const exact = INDEXABLE_COUNTRIES.find((c) => {
    const nameL = c.name.toLowerCase();
    const shortL = c.shortName.toLowerCase();
    const slugL = c.canonicalSlug.toLowerCase();
    const isoL = c.isoCode.toLowerCase();
    if (
      nameL === lower ||
      shortL === lower ||
      slugL === lower ||
      isoL === lower ||
      (lower === "dubai" && c.isoCode === "AE") ||
      (lower === "uae" && c.isoCode === "AE") ||
      (lower === "uk" && c.isoCode === "GB") ||
      (lower === "usa" && c.isoCode === "US") ||
      (lower === "ksa" && c.isoCode === "SA")
    ) {
      return true;
    }
    return c.aliases.some((a) => a.toLowerCase() === lower);
  });
  if (exact) return exact;

  // 2. Country contained within multi-word query (e.g. "Italy PCC", "Dubai Degree")
  const embedded = INDEXABLE_COUNTRIES.find((c) => {
    const nameL = c.name.toLowerCase();
    const shortL = c.shortName.toLowerCase();
    if (nameL.length >= 3 && words.includes(nameL)) return true;
    if (shortL.length >= 3 && words.includes(shortL)) return true;
    if (words.includes("dubai") && c.isoCode === "AE") return true;
    if (words.includes("uae") && c.isoCode === "AE") return true;
    if (words.includes("uk") && c.isoCode === "GB") return true;
    if (words.includes("usa") && c.isoCode === "US") return true;
    if (words.includes("ksa") && c.isoCode === "SA") return true;
    return nameL.length >= 4 && lower.includes(nameL);
  });
  if (embedded) return embedded;

  // 3. Single-token prefix match (>= 3 chars)
  if (words.length === 1 && lower.length >= 3) {
    return INDEXABLE_COUNTRIES.find(
      (c) =>
        c.name.toLowerCase().startsWith(lower) ||
        c.shortName.toLowerCase().startsWith(lower)
    );
  }

  return undefined;
}

function matchRecognizedDocuments(rawQuery: string): DocumentSearchCatalogItem[] {
  const lower = rawQuery.trim().toLowerCase();
  if (lower.length < 2) return [];
  const words = lower.split(/[^a-z0-9-]+/).filter(Boolean);

  const scored: Array<{ doc: DocumentSearchCatalogItem; score: number }> = [];

  for (const doc of DOCUMENT_SEARCH_CATALOG) {
    const titleL = doc.title.toLowerCase();
    const chipL = doc.shortChipLabel.toLowerCase();
    let score = 0;

    if (chipL === lower) score = 100;
    else if (titleL === lower) score = 95;
    else if (doc.keywords.some((kw) => kw.toLowerCase() === lower)) score = 90;
    else if (titleL.includes(lower)) score = 75;
    else if (doc.keywords.some((kw) => kw.toLowerCase().includes(lower) && lower.length >= 3)) score = 65;
    else if (doc.keywords.some((kw) => kw.length >= 4 && lower.includes(kw.toLowerCase()))) score = 55;
    else if (
      words.some((w) =>
        w.length >= 3 &&
        doc.keywords.some((kw) => {
          const kwL = kw.toLowerCase();
          return kwL === w || kwL.startsWith(w);
        })
      )
    ) {
      score = 35;
    }

    if (score > 0) {
      scored.push({ doc, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 5).map((entry) => entry.doc);
}

export const ServicesGrid: React.FC<ServicesGridProps> = React.memo(({
  onSelectService,
}) => {
  const [quickSearchQuery, setQuickSearchQuery] = useState<string>("");
  const [lastSavedSearchChip, setLastSavedSearchChip] =
    useState<SavedLastSearchChip | null>(() => {
      if (typeof window !== "undefined") {
        try {
          const raw = window.localStorage.getItem(LAST_SEARCH_STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (
              parsed &&
              typeof parsed.label === "string" &&
              typeof parsed.query === "string" &&
              typeof parsed.href === "string" &&
              parsed.label.trim().length > 0 &&
              parsed.href.startsWith("/")
            ) {
              return {
                label: parsed.label.trim(),
                query: parsed.query.trim(),
                href: parsed.href.trim(),
              };
            }
          }
        } catch {
          // Ignore storage errors
        }
      }
      return null;
    });

  const searchContainerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const searchResultsRef = useRef<HTMLDivElement | null>(null);

  const persistLastSearchChip = useCallback((nextChip: SavedLastSearchChip) => {
    setLastSavedSearchChip(nextChip);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(
          LAST_SEARCH_STORAGE_KEY,
          JSON.stringify(nextChip)
        );
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  const clearLastSearchChip = useCallback(() => {
    setLastSavedSearchChip(null);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(LAST_SEARCH_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  const saveLastSearchChip = useCallback(
    (rawQuery: string, explicitHref?: string, explicitLabel?: string) => {
      const cleaned = rawQuery.trim();
      if (cleaned.length < 2) return;

      const matchedCountry = matchRecognizedCountry(cleaned);
      const matchedDocs = matchRecognizedDocuments(cleaned);
      const topDoc = matchedDocs[0];

      // Only create the dynamic chip before Degree when the search actually matches a valid Country or Document
      if (!matchedCountry && !topDoc) {
        return;
      }

      let label: string;
      let href: string;
      let query: string;

      if (matchedCountry && topDoc) {
        const countryShort =
          matchedCountry.isoCode === "AE"
            ? "UAE"
            : matchedCountry.shortName || matchedCountry.name;
        label = explicitLabel
          ? explicitLabel.trim()
          : `${countryShort} • ${topDoc.shortChipLabel}`;
        href = explicitHref || `/countries/${matchedCountry.canonicalSlug}`;
        query = `${countryShort} ${topDoc.shortChipLabel}`;
      } else if (matchedCountry) {
        const countryShort =
          matchedCountry.isoCode === "AE"
            ? "UAE"
            : matchedCountry.shortName || matchedCountry.name;
        label = explicitLabel ? explicitLabel.trim() : countryShort;
        href = explicitHref || `/countries/${matchedCountry.canonicalSlug}`;
        query = countryShort;
      } else {
        label = explicitLabel ? explicitLabel.trim() : topDoc!.shortChipLabel;
        href = explicitHref || topDoc!.href;
        query = topDoc!.shortChipLabel;
      }

      // Avoid rendering an exact duplicate of one of the 4 fixed chips right beside Degree
      if (
        FIXED_DOCUMENT_CHIPS.some(
          (c) =>
            c.label.toLowerCase() === label.toLowerCase() &&
            c.href === href
        )
      ) {
        return;
      }

      persistLastSearchChip({
        label: label.slice(0, 22),
        query,
        href,
      });
    },
    [persistLastSearchChip]
  );

  // Automatically save genuinely matched Country / Document searches (debounced)
  useEffect(() => {
    const q = quickSearchQuery.trim();
    if (q.length < 2 || isBlockedDestinationQuery(q)) return;

    const matchedCountry = matchRecognizedCountry(q);
    const matchedDocs = matchRecognizedDocuments(q);
    if (!matchedCountry && matchedDocs.length === 0) return;

    const timer = window.setTimeout(() => {
      saveLastSearchChip(q);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [quickSearchQuery, saveLastSearchChip]);

  const lastSearchSubmitRef = useRef<number>(0);
  const searchScrollTimersRef = useRef<number[]>([]);

  const clearScheduledSearchScrolls = useCallback(() => {
    for (const id of searchScrollTimersRef.current) {
      window.clearTimeout(id);
    }
    searchScrollTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearScheduledSearchScrolls();
    };
  }, [clearScheduledSearchScrolls]);

  const blurActiveSearchInput = useCallback(() => {
    searchInputRef.current?.blur();
    if (
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement
    ) {
      document.activeElement.blur();
    }
  }, []);

  const scrollToSearchResults = useCallback((forceAlign = false) => {
    if (typeof window === "undefined") return;
    const containerEl = searchContainerRef.current;
    const resultsEl = searchResultsRef.current;
    const primaryTarget = containerEl || resultsEl;
    if (!primaryTarget) return;

    const headerEl = document.querySelector("header");
    const headerHeight = headerEl
      ? Math.ceil(headerEl.getBoundingClientRect().height)
      : 64;
    const headerOffset = headerHeight + 12;

    // Prefer keeping the compact search bar + first result together right below the sticky header.
    // If results sit too low relative to the container, scroll directly to the results list.
    let targetEl: HTMLElement = primaryTarget;
    if (containerEl && resultsEl) {
      const containerRect = containerEl.getBoundingClientRect();
      const resultsRect = resultsEl.getBoundingClientRect();
      const resultsOffsetInsideContainer = resultsRect.top - containerRect.top;
      const expectedResultsTopAfterScroll =
        headerOffset + resultsOffsetInsideContainer;
      const viewportHeight = window.visualViewport?.height || window.innerHeight;
      if (expectedResultsTopAfterScroll > viewportHeight * 0.48) {
        targetEl = resultsEl;
      }
    }

    const rect = targetEl.getBoundingClientRect();
    if (
      forceAlign ||
      rect.top < headerOffset ||
      rect.top > window.innerHeight * 0.45
    ) {
      const scrollTop = window.scrollY + rect.top - headerOffset;
      window.scrollTo({
        top: Math.max(0, scrollTop),
        behavior: "smooth",
      });
    }
  }, []);

  const handleSearchSubmit = useCallback(
    (e?: React.SyntheticEvent) => {
      e?.preventDefault();
      const now = Date.now();
      if (now - lastSearchSubmitRef.current < 180) return;
      lastSearchSubmitRef.current = now;

      if (quickSearchQuery.trim().length >= 2) {
        saveLastSearchChip(quickSearchQuery);
      }

      // Immediately dismiss the mobile soft keyboard so results are never covered
      blurActiveSearchInput();

      // Scroll right away, then re-align cleanly once the mobile keyboard finishes collapsing
      clearScheduledSearchScrolls();
      window.requestAnimationFrame(() => {
        scrollToSearchResults(true);
      });
      const postKeyboardTimer = window.setTimeout(() => {
        scrollToSearchResults(true);
      }, 280);
      searchScrollTimersRef.current.push(postKeyboardTimer);
    },
    [
      quickSearchQuery,
      saveLastSearchChip,
      blurActiveSearchInput,
      clearScheduledSearchScrolls,
      scrollToSearchResults,
    ]
  );

  // Dismiss mobile keyboard when tapping outside the search container
  useEffect(() => {
    const handleOutsideTap = (e: MouseEvent | TouchEvent) => {
      if (
        searchContainerRef.current &&
        e.target instanceof Node &&
        !searchContainerRef.current.contains(e.target)
      ) {
        if (
          typeof document !== "undefined" &&
          document.activeElement === searchInputRef.current
        ) {
          searchInputRef.current?.blur();
        }
      }
    };

    document.addEventListener("mousedown", handleOutsideTap, { passive: true });
    document.addEventListener("touchstart", handleOutsideTap, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handleOutsideTap);
      document.removeEventListener("touchstart", handleOutsideTap);
    };
  }, []);

  const [showAllPriorityCountries, setShowAllPriorityCountries] =
    usePersistedPageState<boolean>("home_services_grid_show_all_countries", false);
  const { fixedCountries } = useHomepageLiveConfig();

  const isBlockedQuickSearch = useMemo(
    () => isBlockedDestinationQuery(quickSearchQuery),
    [quickSearchQuery]
  );

  // Instant universal search results across Country + Document combinations, Documents, Services, Countries & Visa Checklists
  const instantSearchResults = useMemo(() => {
    const raw = quickSearchQuery.trim();
    const q = raw.toLowerCase();
    if (!q || isBlockedQuickSearch) return [];

    const results: Array<{
      id: string;
      title: string;
      subtitle: string;
      badge: string;
      href: string;
      chipLabel?: string;
    }> = [];
    const seenHrefs = new Set<string>();

    const pushResult = (item: {
      id: string;
      title: string;
      subtitle: string;
      badge: string;
      href: string;
      chipLabel?: string;
    }) => {
      if (seenHrefs.has(item.href) && item.badge !== "Country + Doc") return;
      seenHrefs.add(item.href);
      results.push(item);
    };

    const combinedCountry = matchRecognizedCountry(raw);
    const matchedDocs = matchRecognizedDocuments(raw);

    // 0. Top combined result when query includes BOTH a Country AND a Document (e.g., "Italy PCC", "Germany Degree")
    if (combinedCountry && matchedDocs.length > 0) {
      const topDoc = matchedDocs[0];
      const countryLabel =
        combinedCountry.isoCode === "AE"
          ? "UAE"
          : combinedCountry.shortName || combinedCountry.name;
      pushResult({
        id: `combo-${combinedCountry.canonicalSlug}-${topDoc.id}`,
        title: `${combinedCountry.name} — ${topDoc.shortChipLabel} ${
          combinedCountry.isApostilleMember ? "Apostille" : "Attestation"
        }`,
        subtitle: combinedCountry.isApostilleMember
          ? `Hague Route for ${combinedCountry.name}: Notary / SDM / HRD → MEA Apostille Sticker`
          : `Embassy Route for ${combinedCountry.name}: Notary / SDM / HRD → MEA → ${combinedCountry.name} Embassy & MOFA`,
        badge: "Country + Doc",
        href: `/countries/${combinedCountry.canonicalSlug}`,
        chipLabel: `${countryLabel} • ${topDoc.shortChipLabel}`,
      });
    }

    // 1. Match Specific Document Guides (PCC, Birth, Marriage, Degree, Single Status, POA, Commercial, Translation...)
    for (const doc of matchedDocs) {
      pushResult({
        id: doc.id,
        title: doc.title,
        subtitle: doc.subtitle,
        badge: doc.badge,
        href: doc.href,
        chipLabel: doc.shortChipLabel,
      });
    }

    // 2. Match Countries (Hague vs Embassy)
    const words = q.split(/[^a-z0-9-]+/).filter(Boolean);
    for (const c of INDEXABLE_COUNTRIES) {
      const nameL = c.name.toLowerCase();
      const slugL = c.canonicalSlug.toLowerCase();
      const isoL = c.isoCode.toLowerCase();
      const matchesCountry =
        nameL.includes(q) ||
        slugL.includes(q) ||
        isoL === q ||
        (q === "dubai" && c.isoCode === "AE") ||
        (q === "uae" && c.isoCode === "AE") ||
        (q === "uk" && c.isoCode === "GB") ||
        (q === "usa" && c.isoCode === "US") ||
        c.aliases.some((a) => a.toLowerCase().includes(q)) ||
        (combinedCountry && combinedCountry.canonicalSlug === c.canonicalSlug) ||
        words.some((w) => w.length >= 3 && nameL === w);

      if (matchesCountry) {
        const countryShort =
          c.isoCode === "AE" ? "UAE" : c.shortName || c.name;
        pushResult({
          id: `cnt-${c.canonicalSlug}`,
          title: `${c.name} Document Attestation & Apostille`,
          subtitle: c.isApostilleMember
            ? `Hague Member • Notary / SDM / HRD → MEA Apostille Sticker`
            : `Embassy Route • SDM / HRD → MEA → ${c.name} Embassy`,
          badge: c.isApostilleMember ? "MEA Apostille" : "Embassy Stamp",
          href: `/countries/${c.canonicalSlug}`,
          chipLabel: countryShort,
        });
      }
    }

    // 3. Match Featured Services strictly by title (not loose description prose)
    for (const s of FEATURED_SERVICES) {
      if (q.length >= 2 && s.title.toLowerCase().includes(q)) {
        pushResult({
          id: `srv-${s.id}`,
          title: s.title,
          subtitle: s.description,
          badge: "Service Guide",
          href: s.slug,
        });
      }
    }

    // 4. Match Visa Checklists strictly when country name matches
    for (const v of VISA_CHECKLIST_PAGES) {
      const vCountryL = v.countryName.toLowerCase();
      if (
        (q.length >= 2 && vCountryL.includes(q)) ||
        (combinedCountry &&
          combinedCountry.name.toLowerCase() === vCountryL)
      ) {
        pushResult({
          id: `visa-${v.slug}`,
          title: `${v.countryName} — ${
            v.visaType === "student-visa"
              ? "Student Visa Checklist"
              : v.visaType === "work-visa"
              ? "Work Visa Checklist"
              : "Family Visa Checklist"
          }`,
          subtitle: v.visaSubtypeNote,
          badge: "Visa Checklist",
          href: v.slug,
        });
      }
    }

    return results.slice(0, 8);
  }, [quickSearchQuery]);

  const displayedPriorityCountries = showAllPriorityCountries
    ? PRIORITY_12_COUNTRIES
    : fixedCountries.slice(0, 6);

  const handleCardKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLElement>, action: () => void) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        e.stopPropagation();
        action();
      }
    },
    []
  );

  return (
    <section
      id="services"
      className="py-7 sm:py-12 bg-white border-b border-slate-200 overflow-x-clip scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 box-border space-y-9 sm:space-y-11">
        {/* 1. Dedicated Core Service Pages */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                Dedicated Service Pages
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight">
                Our Attestation &amp; Apostille Services
              </h2>
            </div>
            <Link
              href="#all-core-services"
              onClick={() => onSelectService("#all-core-services")}
              className="inline-flex items-center gap-1.5 min-h-[44px] py-2 px-1 text-xs sm:text-sm font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-lg"
            >
              <span>SDM, HRD &amp; MEA Pathways</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Sleek Executive Smart Search Console (Mobile-Keyboard Optimized) */}
          <div
            ref={searchContainerRef}
            className="mb-4 sm:mb-5 rounded-2xl bg-gradient-to-br from-[#0A192F] via-[#0D2340] to-[#0E3A4C] border border-[#1E3A5F]/80 p-3.5 sm:p-4 shadow-md"
          >
            <form
              role="search"
              action="#"
              onSubmit={handleSearchSubmit}
              className="relative"
            >
              <Search className="w-4 h-4 text-[#0F766E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                enterKeyHint="search"
                inputMode="search"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                value={quickSearchQuery}
                onChange={(e) => setQuickSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === "Search") {
                    handleSearchSubmit(e);
                  }
                }}
                onBlur={() => {
                  if (quickSearchQuery.trim().length >= 2) {
                    saveLastSearchChip(quickSearchQuery);
                  }
                }}
                placeholder="Search any country or docs"
                aria-label="Search any document, country, or attestation service"
                className={`w-full min-h-[46px] pl-10 ${
                  quickSearchQuery ? "pr-[114px]" : "pr-[78px]"
                } py-2.5 rounded-xl bg-white border border-white/25 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/40 focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-1 focus-visible:ring-offset-[#0A192F] text-base sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 shadow-xs transition-all [&::-webkit-search-cancel-button]:hidden`}
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {quickSearchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuickSearchQuery("");
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear search"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                  >
                    <X aria-hidden="true" className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  aria-label="Search services and view results"
                  className="h-9 px-3 inline-flex items-center justify-center rounded-lg bg-[#0F766E] hover:bg-[#0D655E] active:scale-[0.97] text-white text-xs font-bold shadow-2xs transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-1"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Empty State: Optional Recent Search Row + Symmetrical Quick Document Guides */}
            {quickSearchQuery.trim().length === 0 && (
              <div className="mt-3 space-y-2">
                {lastSavedSearchChip && (
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-teal-500/15 border border-teal-400/35 px-3 py-1.5">
                    <Link
                      href={lastSavedSearchChip.href}
                      onClick={() => {
                        blurActiveSearchInput();
                        onSelectService(lastSavedSearchChip.href);
                      }}
                      onKeyDown={(e) =>
                        handleCardKeyDown(e, () => {
                          blurActiveSearchInput();
                          onSelectService(lastSavedSearchChip.href);
                        })
                      }
                      title={`Open your last searched guide: ${lastSavedSearchChip.label}`}
                      className="min-h-[34px] flex-1 min-w-0 inline-flex items-center gap-2 text-xs font-bold text-teal-100 hover:text-white transition-colors group rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                    >
                      <Search aria-hidden="true" className="w-3.5 h-3.5 text-[#F3C969] shrink-0" />
                      <span className="text-teal-200/90 font-semibold shrink-0">
                        Recent:
                      </span>
                      <span className="truncate text-white">
                        {lastSavedSearchChip.label}
                      </span>
                      <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 text-[#F3C969] group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>
                    <button
                      type="button"
                      onClick={clearLastSearchChip}
                      aria-label="Dismiss recent search"
                      className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-teal-200/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                    >
                      <X aria-hidden="true" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2 list-none m-0 p-0">
                  {FIXED_DOCUMENT_CHIPS.map((chip) => (
                    <li key={chip.href} className="flex min-w-0">
                      <Link
                        href={chip.href}
                        onClick={() => {
                          blurActiveSearchInput();
                          onSelectService(chip.href);
                        }}
                        onKeyDown={(e) =>
                          handleCardKeyDown(e, () => {
                            blurActiveSearchInput();
                            onSelectService(chip.href);
                          })
                        }
                        title={`Open ${chip.label} Apostille & Attestation Guide`}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl font-bold text-xs sm:text-[13px] border transition-all duration-150 active:scale-[0.98] cursor-pointer select-none inline-flex items-center justify-between gap-2 bg-white/10 hover:bg-[#0F766E] active:bg-[#0F766E] text-white border-white/15 hover:border-teal-300/60 group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-1 focus-visible:ring-offset-[#0A192F]"
                      >
                        <span className="truncate">{chip.label}</span>
                        <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 text-[#F3C969] group-hover:text-white group-hover:translate-x-0.5 transition-transform shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Instant Strict Search Results Panel (High-Contrast White Surface) */}
            {quickSearchQuery.trim().length > 0 && (
              <div
                ref={searchResultsRef}
                className="mt-3 rounded-xl bg-white p-2.5 sm:p-3 border border-slate-200 shadow-sm"
              >
                <p className="sr-only" role="status" aria-live="polite">
                  {instantSearchResults.length > 0
                    ? `${instantSearchResults.length} matching ${instantSearchResults.length === 1 ? "result" : "results"} found.`
                    : "No matching documents or countries found."}
                </p>
                {instantSearchResults.length > 0 ? (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none m-0 p-0">
                    {instantSearchResults.map((res) => (
                      <li key={res.id} className="flex min-w-0">
                        <Link
                          href={res.href}
                          onClick={() => {
                            saveLastSearchChip(
                              quickSearchQuery,
                              res.href,
                              res.chipLabel
                            );
                            blurActiveSearchInput();
                            setQuickSearchQuery("");
                            onSelectService(res.href);
                          }}
                          onKeyDown={(e) =>
                            handleCardKeyDown(e, () => {
                              saveLastSearchChip(
                                quickSearchQuery,
                                res.href,
                                res.chipLabel
                              );
                              blurActiveSearchInput();
                              setQuickSearchQuery("");
                              onSelectService(res.href);
                            })
                          }
                          className="w-full min-h-[48px] flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-slate-50/70 hover:bg-teal-50/70 active:bg-teal-100/50 border border-slate-200/90 hover:border-[#0F766E] transition-all group cursor-pointer min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="text-xs sm:text-[13px] font-bold text-[#0A192F] group-hover:text-[#0F766E] line-clamp-1">
                                {res.title}
                              </span>
                              <span className="px-1.5 py-0.5 rounded bg-teal-50 border border-teal-200 text-[9px] font-bold text-teal-800 uppercase shrink-0">
                                {res.badge}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                              {res.subtitle}
                            </p>
                          </div>
                          <ArrowRight aria-hidden="true" className="w-4 h-4 text-[#0F766E] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="rounded-lg bg-slate-50/70 border border-slate-200/80 px-4 py-5 text-center space-y-2.5">
                    <div className="w-9 h-9 rounded-full bg-white border border-slate-200/80 flex items-center justify-center mx-auto text-slate-500" aria-hidden="true">
                      <Search className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-[#0A192F]">
                        {isBlockedQuickSearch
                          ? "Destination Not Supported"
                          : "No matching documents or countries found."}
                      </p>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        {isBlockedQuickSearch
                          ? BLOCKED_DESTINATION_MESSAGE
                          : "Try searching for a recognized country (e.g. Italy, UAE, Germany, Saudi Arabia) or document type (e.g. Degree, Birth, Marriage, PCC)."}
                      </p>
                    </div>
                    <div className="pt-1 flex justify-center">
                      <button
                        type="button"
                        onClick={() => {
                          setQuickSearchQuery("");
                          searchInputRef.current?.focus();
                        }}
                        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A192F] hover:bg-[#0F2A4D] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                      >
                        <X aria-hidden="true" className="w-4 h-4 shrink-0" />
                        <span>Clear Search</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <ServicePathwaySwitcher
            currentPath="/"
            onNavigate={onSelectService}
            embedded
          />

          <ul className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 list-none m-0 p-0">
            {FEATURED_SERVICES.map((card) => (
              <li key={card.id} className="flex min-w-0">
                <Link
                  href={card.slug}
                  onClick={() => onSelectService(card.slug)}
                  onKeyDown={(e) =>
                    handleCardKeyDown(e, () => onSelectService(card.slug))
                  }
                  feedbackVariant="card"
                  aria-label={`${card.title} — ${card.description}`}
                  className={`group w-full rounded-2xl p-4 border transition-all duration-150 active:scale-[0.98] active:bg-gray-50 motion-reduce:transition-none flex flex-col justify-between gap-3 text-left cursor-pointer select-none shadow-2xs hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 min-w-0 box-border ${
                    card.isHighlightedTeal
                      ? "bg-[#EFFAF3] border-[#CBEAD6] hover:border-[#86EFAC]"
                      : "bg-white hover:bg-teal-50/15 border-slate-200/90 hover:border-[#0F766E] active:border-[#0F766E]"
                  }`}
                >
                  <div className="space-y-2.5 min-w-0">
                    <div
                      aria-hidden="true"
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shrink-0 ${card.iconBgClass}`}
                    >
                      {card.icon}
                    </div>

                    <h3 className="text-[15px] sm:text-base font-extrabold text-[#0A192F] group-hover:text-[#0F766E] transition-colors font-serif leading-snug break-words min-w-0">
                      {card.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed break-words min-w-0">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-1 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#0F766E]">
                      Open Page
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${card.arrowBgClass}`}
                    >
                      <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 motion-safe:group-hover:translate-x-0.5 transition-transform duration-200 motion-reduce:transition-none" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Featured 12 Priority Countries Section */}
        <div
          id="countries"
          className="pt-8 border-t border-slate-200/80 scroll-mt-20"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5 sm:mb-6">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                Country-Specific Legalization &amp; Apostille Routes
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight">
                Attestation &amp; Apostille by Destination Country
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                Select your destination country to view specific educational, personal, commercial, and legal document authentication steps from India.
              </p>
            </div>
            <Link
              href="/countries"
              onClick={() => onSelectService("/countries")}
              className="inline-flex items-center gap-1.5 min-h-[44px] py-2 px-1 text-xs sm:text-sm font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              <span>Explore All Countries</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-4 transition-all duration-300 ease-in-out list-none m-0 p-0">
            {displayedPriorityCountries.map((country) => {
              const targetUrl = `/countries/${country.canonicalSlug}`;
              const isApostille = country.isApostilleMember;
              const waCountryMsg = `Hello ${BUSINESS_CONFIG.shortName},\n\nI need Document ${
                isApostille ? "Apostille" : "Attestation"
              } for ${country.featuredCardTitle}.\n\nPlease share the process, required documents and charges.\n\nThank you.`;
              return (
                <li key={country.slug} className="flex min-w-0">
                <article
                  className="rounded-2xl bg-white hover:bg-teal-50/20 border border-slate-200/90 hover:border-[#0F766E] focus-within:border-[#0F766E] focus-within:ring-2 focus-within:ring-teal-500/70 transition-all duration-300 ease-out hover:-translate-y-0.5 shadow-xs hover:shadow-lg group flex flex-col justify-between min-w-0 w-full box-border overflow-hidden"
                >
                  <Link
                    href={targetUrl}
                    onClick={() => onSelectService(targetUrl)}
                    onKeyDown={(e) =>
                      handleCardKeyDown(e, () => onSelectService(targetUrl))
                    }
                    feedbackVariant="card"
                    aria-label={`${country.featuredCardTitle} — ${country.featuredCardRouteLabel}`}
                    className="p-3.5 sm:p-5 pb-2.5 sm:pb-3 space-y-1.5 sm:space-y-2 flex-1 block text-left min-w-0 cursor-pointer select-none rounded-t-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-inset"
                  >
                    {/* Top row: Larger Smooth Flag + Route Type Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <CountryFlag
                        isoCode={country.isoCode}
                        countryName={country.featuredCardTitle}
                        size="md"
                        className="!w-11 !h-7 sm:!w-14 sm:!h-9 rounded-lg shadow-xs border border-slate-200/90 shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span
                        className={`px-2 sm:px-2.5 py-0.5 rounded-md text-[9px] sm:text-[10px] font-bold uppercase tracking-wider border shrink-0 ${
                          isApostille
                            ? "bg-teal-50 text-[#0F766E] border-teal-200"
                            : "bg-amber-50/90 text-[#92600A] border-amber-200"
                        }`}
                      >
                        {isApostille ? "Apostille" : "Embassy"}
                      </span>
                    </div>

                    {/* Country Name & Route Subtitle */}
                    <div className="space-y-0.5 min-w-0">
                      <h3 className="text-[13px] sm:text-[16.5px] font-extrabold text-[#0B2545] group-hover:text-[#0F766E] transition-colors font-display leading-tight break-normal hyphens-none">
                        {country.featuredCardTitle}
                      </h3>
                      <span className="text-[10px] sm:text-xs font-bold text-[#0F766E] block leading-tight">
                        {country.featuredCardRouteLabel}
                      </span>
                    </div>

                    {/* Relevant Service Description */}
                    <p className="text-[10.5px] sm:text-xs text-slate-600 leading-snug line-clamp-2">
                      {country.featuredCardDescription}
                    </p>
                  </Link>

                  {/* Card Footer: Touch-Accessible 44px+ Open Guide + WhatsApp CTA */}
                  <div className="px-2.5 sm:px-4 py-2 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between gap-2">
                    <Link
                      href={targetUrl}
                      onClick={() => onSelectService(targetUrl)}
                      onKeyDown={(e) =>
                        handleCardKeyDown(e, () => onSelectService(targetUrl))
                      }
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg bg-[#0A192F] group-hover:bg-[#0F766E] text-white text-[11px] sm:text-xs font-semibold shadow-2xs transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                    >
                      <span>Open Guide</span>
                      <ArrowRight aria-hidden="true" className="w-3 h-3 text-[#F3C969] group-hover:text-white group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>

                    <a
                      href={getWhatsAppUrl(waCountryMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire on WhatsApp for ${country.featuredCardTitle}`}
                      title={`Enquire on WhatsApp for ${country.featuredCardTitle}`}
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 active:bg-emerald-200 text-emerald-900 border border-emerald-200 text-xs font-bold transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                    >
                      <WhatsAppIcon aria-hidden="true" className="w-4 h-4 text-[#25D366] shrink-0" />
                      <span className="hidden sm:inline">WhatsApp</span>
                    </a>
                  </div>
                </article>
                </li>
              );
            })}
          </ul>

          {/* See All Priority Countries + Explore All Countries Buttons */}
          <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={(e) => {
                if (showAllPriorityCountries) {
                  anchorElementAfterCollapse(e.currentTarget);
                }
                setShowAllPriorityCountries((prev) => !prev);
              }}
              aria-expanded={showAllPriorityCountries}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-teal-50 text-[#0A192F] border border-slate-300 hover:border-[#0F766E] text-xs sm:text-sm font-bold shadow-2xs transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
            >
              <span>
                {showAllPriorityCountries
                  ? "Show 6 Featured Countries"
                  : `See All ${PRIORITY_12_COUNTRIES.length} Priority Countries`}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`w-4 h-4 text-[#0F766E] transition-transform duration-300 ${
                  showAllPriorityCountries ? "rotate-180" : ""
                }`}
              />
            </button>

            <Link
              href="/countries"
              onClick={() => onSelectService("/countries")}
              onKeyDown={(e) =>
                handleCardKeyDown(e, () => onSelectService("/countries"))
              }
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0A192F] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all cursor-pointer border border-[#D49B27]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
            >
              <Globe2 aria-hidden="true" className="w-4 h-4 text-[#D49B27] shrink-0" />
              <span>Explore All 120+ Countries →</span>
            </Link>
          </div>
        </div>

        {/* 2B. Interactive Document Checklist: Gather Your Documents (Same as Apostille Services Page) */}
        <div className="pt-8 border-t border-slate-200/80">
          <GatherDocumentsSection
            onNavigate={onSelectService}
            onSelectDocForRouteFinder={() =>
              scrollToSectionById("route-finder", "smooth")
            }
            sectionId="gather-documents"
          />
        </div>

        {/* 3. Local SEO Banner Card: Mayur Vihar Phase 1, New Delhi Office (PAN-India Courier) */}
        <div className="relative rounded-2xl bg-[#0A192F] text-white p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-2 max-w-2xl min-w-0">
            <div className="flex items-start gap-1.5 text-xs font-bold text-teal-300 uppercase tracking-wider leading-snug">
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>Mayur Vihar Phase 1, New Delhi – 110091 • Serving PAN India</span>
            </div>
            <h3 className="text-base sm:text-xl font-bold text-white font-display leading-snug">
              Looking for an Apostille &amp; Attestation Agency in Delhi or via Courier?
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Based at 147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi, our desk handles direct submissions in the capital and supports applicants across all Indian states and abroad. Courier submissions accepted.
            </p>
          </div>
          <Link
            href="/locations/delhi"
            onClick={() => onSelectService("/locations/delhi")}
            onKeyDown={(e) =>
              handleCardKeyDown(e, () =>
                onSelectService("/locations/delhi")
              )
            }
            className="min-h-[44px] px-4 py-3 rounded-xl bg-[#0F766E] hover:bg-teal-600 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors shrink-0 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A192F]"
          >
            <span className="text-white">New Delhi Desk Details</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
          </Link>
        </div>

        {/* 4. Indian Authority Pathways: SDM Apostille, State HRD, Home Dept, Chamber & MEA Routes */}
        <div
          id="all-core-services"
          className="relative pt-7 sm:pt-9 border-t border-slate-200/80 scroll-mt-20"
        >
          <div className="max-w-3xl mx-auto text-center space-y-2.5 mb-6 sm:mb-8 px-1">
            <p className="text-xs font-extrabold tracking-wider text-[#0F766E] uppercase leading-snug">
              WHICH INDIAN AUTHORITY STAMPS FIRST?
            </p>
            <h3 className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-[#0A192F] font-display tracking-tight leading-snug text-balance">
              SDM Apostille, State HRD, Home Dept, Chamber &amp; MEA Pathways
            </h3>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl mx-auto">
              The authority you visit first in India depends on your document and your destination country. Here is a simple breakdown to help you choose the correct route.
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 list-none m-0 p-0">
            {AUTHORITY_PATHWAY_CARDS.map((card) => {
              const kickerColor =
                card.badgeTone === "teal"
                  ? "text-[#0F766E]"
                  : card.badgeTone === "amber"
                  ? "text-[#9A6700]"
                  : "text-[#1E3A5F]";

              const routeSegments = card.routeSteps.includes("→")
                ? card.routeSteps.split("→").map((s) => s.trim())
                : null;

              return (
                <li key={card.id} className="flex min-w-0">
                <article
                  className="w-full bg-white rounded-2xl border border-slate-200/95 hover:border-[#0F766E] focus-within:border-[#0F766E] focus-within:ring-2 focus-within:ring-teal-500/70 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group min-w-0 box-border"
                >
                  <Link
                    href={card.href}
                    onClick={() => onSelectService(card.href)}
                    onKeyDown={(e) =>
                      handleCardKeyDown(e, () => onSelectService(card.href))
                    }
                    className="flex-1 flex flex-col min-w-0 text-left rounded-t-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-inset divide-y divide-slate-100"
                  >
                    {/* 1. Unified Header Band: Icon + Quiet Kicker + Title */}
                    <div className="px-4 py-4 sm:px-5 sm:py-4.5 flex items-start gap-3 min-w-0 bg-white">
                      <div className="w-10 h-10 rounded-xl bg-teal-50/90 border border-teal-100 flex items-center justify-center shrink-0 group-hover:bg-teal-100/80 transition-colors mt-0.5">
                        {card.icon}
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <span
                          className={`block text-[11.5px] font-bold tracking-wide ${kickerColor}`}
                        >
                          {card.badge}
                        </span>
                        <h4 className="text-[16px] sm:text-[17px] font-extrabold text-[#0A192F] group-hover:text-[#0F766E] transition-colors font-display leading-snug text-balance">
                          {card.title}
                        </h4>
                      </div>
                    </div>

                    {/* 2. Seamless Decision Zone (Single Unified Surface, Zero Nested Boxes) */}
                    <div className="flex-1 flex flex-col divide-y divide-slate-100">
                      <div className="px-4 py-3.5 sm:px-5 bg-emerald-50/35 space-y-1">
                        <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#0F766E]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Use this when</span>
                        </div>
                        <p className="text-[13.5px] font-medium text-[#0A192F] leading-relaxed">
                          {card.useWhen}
                        </p>
                      </div>

                      <div className="px-4 py-3.5 sm:px-5 bg-rose-50/30 space-y-1 flex-1">
                        <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#BE123C]">
                          <XCircle className="w-3.5 h-3.5 text-[#E11D48] shrink-0" />
                          <span>Do not use if</span>
                        </div>
                        <p className="text-[13px] font-medium text-[#7F1D1D] leading-relaxed">
                          {card.doNotUseIf}
                        </p>
                      </div>
                    </div>

                    {/* 3. Integrated Sequence & Quiet Unboxed Context Strip */}
                    <div className="px-4 py-3 sm:px-5 bg-slate-50/75 space-y-1.5">
                      <span className="block text-[11px] font-bold text-slate-500">
                        Route sequence
                      </span>
                      <p className="text-[12.5px] font-bold text-[#0A192F] leading-snug">
                        {routeSegments ? (
                          routeSegments.map((step, idx) => (
                            <React.Fragment key={`${card.id}-step-${idx}`}>
                              <span>{step}</span>
                              {idx < routeSegments.length - 1 && (
                                <span
                                  aria-hidden="true"
                                  className="mx-1.5 text-[#0F766E] font-extrabold"
                                >
                                  →
                                </span>
                              )}
                            </React.Fragment>
                          ))
                        ) : (
                          card.routeSteps
                        )}
                      </p>
                      {card.seoTags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11.5px] font-medium text-slate-500 pt-0.5">
                          {card.seoTags.map((tag, idx) => (
                            <React.Fragment key={tag}>
                              <span>{tag}</span>
                              {idx < card.seoTags.length - 1 && (
                                <span aria-hidden="true" className="text-slate-300">
                                  ·
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                    </div>
                  </Link>

                  {/* 4. Clean Action Footer Bar */}
                  <div className="px-4 py-3 sm:px-5 bg-white border-t border-slate-100 flex items-center justify-between gap-2">
                    <Link
                      href={card.href}
                      onClick={() => onSelectService(card.href)}
                      onKeyDown={(e) =>
                        handleCardKeyDown(e, () => onSelectService(card.href))
                      }
                      className="flex-1 min-w-0 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0A192F] hover:bg-[#0F766E] text-white text-xs sm:text-[13px] font-bold transition-colors shadow-2xs focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                    >
                      <span className="truncate">{card.ctaLabel}</span>
                      <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 text-[#F3C969] shrink-0" />
                    </Link>

                    <a
                      href={getWhatsAppUrl(card.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${card.title} route on WhatsApp`}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-[#25D366] text-[#15803D] hover:text-white border border-emerald-200/90 text-xs sm:text-[13px] font-bold transition-colors shrink-0 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                      title={`Ask on WhatsApp about ${card.title}`}
                    >
                      <WhatsAppIcon aria-hidden="true" className="w-4 h-4 shrink-0" />
                      <span>Verify</span>
                      <span className="hidden sm:inline">Route</span>
                    </a>
                  </div>
                </article>
                </li>
              );
            })}
          </ul>

          {/* Official Government Source References */}
          <div className="mt-5 rounded-xl bg-slate-50 border border-slate-200/90 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="font-semibold text-slate-700">
              Official Authentication References (Government of India &amp; Hague Conference):
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-bold text-[#0F766E]">
              <a
                href="https://www.mea.gov.in/apostille.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 py-2 px-1 rounded-md hover:text-[#0A192F] underline underline-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <span>MEA Official Guidelines (₹50 Statutory Fee)</span>
                <ExternalLink aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href="https://esanad.nic.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 py-2 px-1 rounded-md hover:text-[#0A192F] underline underline-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <span>e-Sanad Portal (esanad.nic.in)</span>
                <ExternalLink aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href="https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 py-2 px-1 rounded-md hover:text-[#0A192F] underline underline-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <span>HCCH 1961 Hague Convention Status Table</span>
                <ExternalLink aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

ServicesGrid.displayName = "ServicesGrid";
export default ServicesGrid;
