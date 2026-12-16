import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  ChevronRight,
  CheckCircle2,
  Phone,
  AlertTriangle,
  Stamp,
  Building2,
  Clock,
  FileStack,
  Globe,
  ArrowRight,
  Check,
  Loader2,
  ZoomIn,
  X,
  FileSearch,
  FileCheck2,
  ShieldCheck,
  Truck,
  Compass,
  Receipt,
  QrCode,
  MapPin,
  Lock,
  ExternalLink,
  GraduationCap,
  Search,
  ChevronDown,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import {
  scrollToSectionById,
  scrollToRouteResult,
} from "../utils/modalHistory";
import { ResponsiveComparisonTable } from "./ResponsiveComparisonTable";
import { useBodyScrollLock } from "../utils/bodyScrollLock";
import { triggerCheckboxHaptic } from "../utils/haptics";
import { applyRouteSEO } from "../utils/seo";
import { ContentCard } from "./PageLayout";
import { DisclaimerBox } from "./DisclaimerBox";
import { FAQAccordion, FAQItem } from "./FAQAccordion";
import { RequiredDocumentsAndHolidayNotice } from "./RequiredDocumentsAndHolidayNotice";
import { DocumentWhatsAppCTA } from "./DocumentWhatsAppCTA";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useSequentialBoxShine } from "../utils/useSequentialBoxShine";
import { LiveActivityBadge } from "./LiveActivityBadge";
import { LaminationBeforeAfterCard } from "./LaminationRemovalGuidePage";
import {
  CONSULTANT_Q4_LAMINATION,
  CONSULTANT_Q5_SDM_VS_HRD,
  CONSULTANT_Q7_SPELLING_MISTAKE,
  CONSULTANT_Q10_ESANAD_ONLINE,
} from "../data/consultantFaqs";
import { INITIAL_KNOWLEDGE_RECORDS } from "../data/knowledgeBase";
import {
  getAllRouteFinderCountryOptions,
  resolveDestinationRoute,
} from "../utils/routeFinderResolver";
import {
  filterUniversitySuggestions,
  filterCountrySuggestions,
  validateCustomUniversityOrState,
  validateCustomCountryInput,
} from "../utils/routeInputValidation";
import { getStateHrdAuthorityProfile } from "./CityLandingPage";
import { useOverlayBackHandler } from "../utils/overlayBackStack";
import { openGlobalPriorityCallModal } from "../utils/priorityCallBus";
import { buildContextWhatsAppCtaLabel } from "../utils/whatsappCta";
import {
  formatDocumentRef,
  isPluralDocumentLabel,
} from "../utils/documentPhrase";
import {
  SmartDestinationSelector,
  useSmartDestinationState,
} from "./SmartDestinationSelector";
import {
  SmartDocumentSelector,
  useSmartDocumentState,
  SMART_OTHER_DOC_VALUE,
  type SmartSelectableOption,
} from "./SmartDocumentSelector";
import {
  scrollElementAboveKeyboard,
  useMobileComboboxPositioning,
} from "../utils/mobileKeyboardScroll";
import {
  MobileSearchSheet,
  markMobileSheetJustClosed,
  useIsMobileViewport,
  wasMobileSheetJustClosed,
} from "./MobileSearchSheet";

interface DegreeCertificateApostillePageProps {
  onNavigate?: (path: string) => void;
}

const UNIVERSITY_ROUTES = [
  {
    badge: "Route 1 • Fastest Option",
    title: "The Delhi SDM Route",
    description:
      "Fastest for many students. The degree is notarized, verified by an SDM in Delhi, and then sent to the MEA.",
  },
  {
    badge: "Route 2 • State Department",
    title: "The State HRD Route",
    description:
      "If your university or foreign employer specifically asks for state verification. The Education/HRD department of the state where your university sits must verify the degree first.",
  },
  {
    badge: "Route 3 • Digital Repository",
    title: "The e-Sanad Route",
    description:
      "Only for universities/boards integrated with the government's online portal (e.g., CBSE, some central universities). The document must be in a digital repository.",
  },
];

const OFFICIAL_MEA_FEES_AND_TIMELINES = [
  {
    title: "MEA Government Fee",
    description: "₹50 per document (Apostille sticker).",
    icon: <Stamp className="w-5 h-5 text-[#0F766E]" />,
  },
  {
    title: "Outsourced Agency Fee",
    description:
      "The MEA does not accept documents directly. Authorized MEA outsourcing centers charge a fixed handling fee (approx. ₹84–₹90 per document + ~₹3/page scan).",
    icon: <Building2 className="w-5 h-5 text-[#0F766E]" />,
  },
  {
    title: "Processing Time",
    description:
      "Delhi SDM route usually takes 2-3 working days after submission. State HRD routes can take 6-10 working days depending on the university's response time.",
    icon: <Clock className="w-5 h-5 text-[#0F766E]" />,
  },
  {
    title: "Mark Sheets are Separate",
    description:
      "Each mark sheet and transcript is treated as a separate document. Each requires its own ₹50 MEA fee.",
    icon: <FileStack className="w-5 h-5 text-[#0F766E]" />,
  },
];

const REQUIRED_DOCUMENTS_CHECKLIST = [
  "Original Degree Certificate (or Provisional).",
  "Passport Copy (mandatory for e-Sanad and MEA submission).",
  "All Mark Sheets (if required by the receiving authority).",
  "Proof of University/State (for HRD routing).",
];

interface DegreeDocumentOption {
  label: string;
  shortName: string;
  recommendedChain: string;
  timelineNote: string;
}

const DEGREE_DOCUMENT_OPTIONS: DegreeDocumentOption[] = [
  {
    label: "Bachelor's Degree (B.Tech / B.E. / B.Sc / B.Com / B.A.)",
    shortName: "Bachelor's Degree Certificate",
    recommendedChain: "Notary + Delhi SDM or State HRD → MEA Apostille",
    timelineNote: "2–3 Working Days (SDM) | 6–10 Working Days (State HRD)",
  },
  {
    label: "Master's Degree (MBA / M.Tech / M.Sc / MCA / M.A.)",
    shortName: "Master's Degree Certificate",
    recommendedChain: "Notary + Delhi SDM or State HRD → MEA Apostille",
    timelineNote: "2–3 Working Days (SDM) | 6–10 Working Days (State HRD)",
  },
  {
    label: "MBBS / Nursing / Pharmacy / Medical Degree",
    shortName: "Medical / Nursing Degree",
    recommendedChain: "State HRD / Delhi SDM → MEA Apostille",
    timelineNote: "2–3 Working Days (SDM) | 6–12 Working Days (State HRD)",
  },
  {
    label: "Consolidated Marksheet / Official University Transcript",
    shortName: "Consolidated Marksheet / Transcript",
    recommendedChain:
      "Notary + Delhi SDM or State HRD → Separate ₹50 MEA Apostille Sticker",
    timelineNote: "2–3 Working Days (SDM) | Treated as separate document",
  },
  {
    label: "Engineering / Polytechnic Diploma Certificate",
    shortName: "Diploma Certificate",
    recommendedChain: "State Technical Board / Delhi SDM → MEA Apostille",
    timelineNote: "2–3 Working Days (SDM) | 6–10 Working Days (State Board)",
  },
  {
    label: "Provisional Degree / Migration / MOI Certificate",
    shortName: "Provisional Degree / MOI",
    recommendedChain: "Notary + Delhi SDM → MEA Apostille",
    timelineNote: "2–3 Working Days (Fastest for recent graduates)",
  },
  {
    label: "PhD / Doctorate / Post-Graduate Diploma",
    shortName: "PhD / Doctorate Degree",
    recommendedChain: "Notary + Delhi SDM or State HRD → MEA Apostille",
    timelineNote: "2–3 Working Days (SDM) | 6–10 Working Days (State HRD)",
  },
];

const DEGREE_SELECTABLE_OPTIONS: SmartSelectableOption[] = [
  {
    label: "Bachelor's Degree (B.Tech / B.E. / B.Sc / B.Com / B.A.)",
    value: "Bachelor's Degree (B.Tech / B.E. / B.Sc / B.Com / B.A.)",
    shortTag: "Bachelor's Degree",
    group: "University Degrees & Diplomas",
    badge: "Degree",
    badgeTone: "indigo",
    keywords: ["bachelor", "btech", "b.tech", "be", "bsc", "bcom", "ba", "bca", "bba", "graduation", "degree"],
  },
  {
    label: "Master's Degree (MBA / M.Tech / M.Sc / MCA / M.A.)",
    value: "Master's Degree (MBA / M.Tech / M.Sc / MCA / M.A.)",
    shortTag: "Master's Degree",
    group: "University Degrees & Diplomas",
    badge: "Postgrad",
    badgeTone: "indigo",
    keywords: ["master", "mba", "mtech", "m.tech", "msc", "mca", "ma", "pg", "postgraduate", "degree"],
  },
  {
    label: "MBBS / Nursing / Pharmacy / Medical Degree",
    value: "MBBS / Nursing / Pharmacy / Medical Degree",
    shortTag: "Medical / Nursing Degree",
    group: "University Degrees & Diplomas",
    badge: "Medical",
    badgeTone: "emerald",
    keywords: ["mbbs", "md", "bds", "nursing", "gnm", "bpharm", "pharmacy", "doctor", "medical", "dataflow"],
  },
  {
    label: "Engineering / Polytechnic Diploma Certificate",
    value: "Engineering / Polytechnic Diploma Certificate",
    shortTag: "Diploma Certificate",
    group: "University Degrees & Diplomas",
    badge: "Diploma",
    badgeTone: "teal",
    keywords: ["diploma", "polytechnic", "iti", "technical", "engineering", "msbte"],
  },
  {
    label: "PhD / Doctorate / Post-Graduate Diploma",
    value: "PhD / Doctorate / Post-Graduate Diploma",
    shortTag: "PhD / Doctorate",
    group: "University Degrees & Diplomas",
    badge: "Doctorate",
    badgeTone: "indigo",
    keywords: ["phd", "doctorate", "pgdm", "pg diploma"],
  },
  {
    label: "Consolidated Marksheet / Official University Transcript",
    value: "Consolidated Marksheet / Official University Transcript",
    shortTag: "Marksheet / Transcript",
    group: "Marksheets, Transcripts & Academic Records",
    badge: "Marksheet",
    badgeTone: "amber",
    keywords: ["marksheet", "mark sheet", "transcript", "semester", "consolidated", "grade card", "wes"],
  },
  {
    label: "Provisional Degree / Migration / MOI Certificate",
    value: "Provisional Degree / Migration / MOI Certificate",
    shortTag: "Provisional / MOI",
    group: "Marksheets, Transcripts & Academic Records",
    badge: "Fast Track",
    badgeTone: "teal",
    keywords: ["provisional", "migration", "moi", "medium of instruction", "recent graduate"],
  },
  {
    label: "Class 10th / 12th Board Certificate (CBSE / ICSE / State Board)",
    value: "Class 10th / 12th Board Certificate (CBSE / ICSE / State Board)",
    shortTag: "10th / 12th Board Cert",
    group: "School & Supporting Academic Certificates",
    badge: "School Board",
    badgeTone: "slate",
    keywords: ["10th", "12th", "ssc", "hsc", "cbse", "icse", "board", "school", "matric", "high school"],
  },
  {
    label: "Bonafide Certificate / School Leaving / Transfer Certificate (TC)",
    value: "Bonafide Certificate / School Leaving / Transfer Certificate (TC)",
    shortTag: "Bonafide / Transfer Cert",
    group: "School & Supporting Academic Certificates",
    badge: "Academic",
    badgeTone: "slate",
    keywords: ["bonafide", "transfer", "tc", "lc", "leaving", "character", "qatar"],
  },
  {
    label: "Degree + Final Marksheets + Bonafide (Complete Set)",
    value: "Degree + Final Marksheets + Bonafide (Complete Set)",
    shortTag: "Complete Educational Set",
    group: "School & Supporting Academic Certificates",
    badge: "Bundle",
    badgeTone: "emerald",
    keywords: ["complete", "bundle", "set", "multiple", "all", "qatar"],
  },
];

interface UniversityStateOption {
  value: string;
  label: string;
  group: "major" | "other_states" | "central_boards";
}

const OTHER_OPTION_VALUE = "__OTHER__";

const UNIVERSITY_STATE_OPTIONS: UniversityStateOption[] = [
  // Dedicated Major University States (15 highest-volume hubs)
  {
    value: "Delhi NCR",
    label: "Delhi NCR (DU, JNU, IPU, Jamia, IIT Delhi)",
    group: "major",
  },
  {
    value: "Maharashtra",
    label: "Maharashtra (Mumbai, Pune SPPU, Nagpur, SNDT)",
    group: "major",
  },
  {
    value: "Karnataka",
    label: "Karnataka (VTU, Bangalore Univ, Manipal, Mysore)",
    group: "major",
  },
  {
    value: "Tamil Nadu",
    label: "Tamil Nadu (Anna Univ, Madras Univ, SRM, VIT)",
    group: "major",
  },
  {
    value: "Telangana",
    label: "Telangana (JNTU-H, Osmania, Kakatiya)",
    group: "major",
  },
  {
    value: "Andhra Pradesh",
    label: "Andhra Pradesh (JNTU-K, Andhra Univ, SVU)",
    group: "major",
  },
  {
    value: "Kerala",
    label: "Kerala (KTU, Kerala Univ, Calicut, MG Univ)",
    group: "major",
  },
  {
    value: "Uttar Pradesh",
    label: "Uttar Pradesh (AKTU, BHU, AMU, Lucknow Univ)",
    group: "major",
  },
  {
    value: "Bihar",
    label: "Bihar (Patna Univ, Magadh, LNMU, AKU)",
    group: "major",
  },
  {
    value: "Punjab",
    label: "Punjab (PTU, GNDU, Punjabi Univ, LPU)",
    group: "major",
  },
  {
    value: "Haryana",
    label: "Haryana (MDU Rohtak, Kurukshetra, GJU)",
    group: "major",
  },
  {
    value: "Gujarat",
    label: "Gujarat (GTU, Gujarat Univ, MSU Baroda)",
    group: "major",
  },
  {
    value: "Rajasthan",
    label: "Rajasthan (RTU, Rajasthan Univ, BITS Pilani)",
    group: "major",
  },
  {
    value: "West Bengal",
    label: "West Bengal (MAKAUT, Calcutta, Jadavpur)",
    group: "major",
  },
  {
    value: "Madhya Pradesh",
    label: "Madhya Pradesh (RGPV, DAVV Indore, Barkatullah)",
    group: "major",
  },

  // Dedicated All Other Indian States & Union Territories (Remaining 21 — All 36 Covered)
  { value: "Andaman & Nicobar Islands", label: "Andaman & Nicobar Islands", group: "other_states" },
  { value: "Arunachal Pradesh", label: "Arunachal Pradesh", group: "other_states" },
  { value: "Assam", label: "Assam (Gauhati, Dibrugarh, Tezpur Univ)", group: "other_states" },
  { value: "Chandigarh", label: "Chandigarh (Panjab Univ, PEC)", group: "other_states" },
  { value: "Chhattisgarh", label: "Chhattisgarh (CSVTU, PRSU Raipur)", group: "other_states" },
  {
    value: "Dadra & Nagar Haveli and Daman & Diu",
    label: "Dadra & Nagar Haveli and Daman & Diu",
    group: "other_states",
  },
  { value: "Goa", label: "Goa (Goa University)", group: "other_states" },
  { value: "Himachal Pradesh", label: "Himachal Pradesh (HPU Shimla, HPTU)", group: "other_states" },
  { value: "Jammu & Kashmir", label: "Jammu & Kashmir (Kashmir Univ, Jammu Univ)", group: "other_states" },
  { value: "Jharkhand", label: "Jharkhand (Ranchi Univ, JUT, BIT Mesra)", group: "other_states" },
  { value: "Ladakh", label: "Ladakh (University of Ladakh)", group: "other_states" },
  { value: "Lakshadweep", label: "Lakshadweep", group: "other_states" },
  { value: "Manipur", label: "Manipur (Manipur University)", group: "other_states" },
  { value: "Meghalaya", label: "Meghalaya (NEHU Shillong)", group: "other_states" },
  { value: "Mizoram", label: "Mizoram (Mizoram University)", group: "other_states" },
  { value: "Nagaland", label: "Nagaland (Nagaland University)", group: "other_states" },
  { value: "Odisha", label: "Odisha (BPUT, Utkal Univ, KIIT, SOA)", group: "other_states" },
  { value: "Puducherry", label: "Puducherry (Pondicherry University)", group: "other_states" },
  { value: "Sikkim", label: "Sikkim (Sikkim Univ, SMU)", group: "other_states" },
  { value: "Tripura", label: "Tripura (Tripura University)", group: "other_states" },
  { value: "Uttarakhand", label: "Uttarakhand (UTU, HNBGU, Graphic Era, UPES)", group: "other_states" },

  // Dedicated Central / National Boards & Autonomous Institutes
  { value: "CBSE Board (New Delhi)", label: "CBSE (Central Board of Secondary Education)", group: "central_boards" },
  { value: "ICSE / ISC (CISCE Board)", label: "ICSE / ISC (CISCE Council)", group: "central_boards" },
  { value: "IGNOU (Central Open University)", label: "IGNOU (Indira Gandhi National Open Univ)", group: "central_boards" },
  { value: "NIOS (National Open Schooling)", label: "NIOS (National Institute of Open Schooling)", group: "central_boards" },
  { value: "Central Autonomous Institute (IIT / NIT / IIM / AIIMS)", label: "IIT / NIT / IIM / AIIMS / Central Univ", group: "central_boards" },
  { value: "UGC-DEB Distance / Open University", label: "Distance / Open University (UGC-DEB)", group: "central_boards" },
];

const POPULAR_DEGREE_COUNTRY_SLUGS_ORDER = [
  "Italy",
  "Germany",
  "United Kingdom (UK)",
  "United States (USA)",
  "United Arab Emirates (UAE)",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Oman",
  "France",
  "Austria",
  "Netherlands",
  "Portugal",
  "Spain",
  "Poland",
  "Ireland",
  "Australia",
  "New Zealand",
  "Canada",
  "Israel",
  "China",
  "Bahrain",
  "Japan",
  "Egypt",
];

interface InteractiveEduDocCard {
  id: string;
  title: string;
  subtitle: string;
  routeBadge: string;
  routeFinderDocLabel: string;
  bgTintClass: string;
  illustration: React.ReactNode;
}

const INTERACTIVE_EDU_DOCUMENT_CARDS: InteractiveEduDocCard[] = [
  {
    id: "edu-bachelor-master",
    title: "Bachelor's & Master's Degree",
    subtitle: "B.Tech, B.E., MBA, M.Tech, B.Sc, B.Com, B.A. & PhD.",
    routeBadge: "State HRD / Delhi SDM → MEA Apostille",
    routeFinderDocLabel:
      "Bachelor's Degree (B.Tech / B.E. / B.Sc / B.Com / B.A.)",
    bgTintClass: "bg-[#EAF2FD]",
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
        <line
          x1="20"
          y1="24"
          x2="40"
          y2="24"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="31"
          x2="36"
          y2="31"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="38"
          x2="30"
          y2="38"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M22 10L6 17L22 24L38 17L22 10Z" fill="#0B2545" />
        <path
          d="M12 20V26C12 28.5 16.5 30.5 22 30.5C27.5 30.5 32 28.5 32 26V20"
          fill="#1E3A5F"
        />
        <path
          d="M35 18V27"
          stroke="#D49B27"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="42" cy="44" r="4" fill="#0F766E" />
      </svg>
    ),
  },
  {
    id: "edu-marksheets",
    title: "Consolidated & All Marksheets",
    subtitle: "Semester mark sheets, transcripts & grade cards.",
    routeBadge: "Separate ₹50 MEA Sticker per Marksheet",
    routeFinderDocLabel:
      "Consolidated Marksheet / Official University Transcript",
    bgTintClass: "bg-[#E6F6EC]",
    illustration: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="18"
          y="8"
          width="32"
          height="40"
          rx="3"
          fill="#E2E8F0"
          stroke="#94A3B8"
          strokeWidth="1.8"
        />
        <rect
          x="12"
          y="14"
          width="32"
          height="40"
          rx="3"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <line
          x1="18"
          y1="24"
          x2="38"
          y2="24"
          stroke="#0F766E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <line
          x1="18"
          y1="31"
          x2="36"
          y2="31"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="18"
          y1="38"
          x2="32"
          y2="38"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="37" cy="45" r="4.5" fill="#D97706" />
      </svg>
    ),
  },
  {
    id: "edu-medical-nursing",
    title: "MBBS, Nursing & Pharmacy",
    subtitle: "Medical degrees, B.Sc/GNM Nursing & Registration.",
    routeBadge: "HRD / SDM → MEA Apostille",
    routeFinderDocLabel: "MBBS / Nursing / Pharmacy / Medical Degree",
    bgTintClass: "bg-[#FBECE8]",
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
        <path
          d="M32 18V28M27 23H37"
          stroke="#DC2626"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="35"
          x2="44"
          y2="35"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="42"
          x2="36"
          y2="42"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "edu-provisional",
    title: "Provisional Degree & MOI",
    subtitle: "Provisional certificate, Migration & Medium of Instruction.",
    routeBadge: "Notary + Delhi SDM → MEA Apostille",
    routeFinderDocLabel: "Provisional Degree / Migration / MOI Certificate",
    bgTintClass: "bg-[#F6EFE2]",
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
        <line
          x1="20"
          y1="22"
          x2="42"
          y2="22"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="29"
          x2="38"
          y2="29"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M42 32L52 36V44C52 50 47.5 54.5 42 57C36.5 54.5 32 50 32 44V36L42 32Z"
          fill="#0F766E"
        />
        <path
          d="M38 44L41 47L46 41"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "edu-diploma",
    title: "Engineering & Technical Diploma",
    subtitle: "State Polytechnic, BTE, ITI & Post-Graduate Diplomas.",
    routeBadge: "State Board / SDM → MEA Apostille",
    routeFinderDocLabel: "Engineering / Polytechnic Diploma Certificate",
    bgTintClass: "bg-[#E0F2FE]",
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
        <rect x="20" y="20" width="24" height="8" rx="2" fill="#0B2545" />
        <line
          x1="20"
          y1="35"
          x2="42"
          y2="35"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="42"
          x2="34"
          y2="42"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "edu-school-cbse",
    title: "10th / 12th Board Certificates",
    subtitle: "CBSE, ICSE, NIOS & State Board Secondary Certificates.",
    routeBadge: "e-Sanad / SDM / HRD → MEA Apostille",
    routeFinderDocLabel:
      "Consolidated Marksheet / Official University Transcript",
    bgTintClass: "bg-[#EAEFF5]",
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
        <circle cx="32" cy="24" r="6" fill="#0F766E" />
        <line
          x1="20"
          y1="36"
          x2="44"
          y2="36"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="43"
          x2="40"
          y2="43"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "edu-other-documents",
    title: "Other Educational / Academic Document",
    subtitle: "Bonafide, Medium of Instruction (MOI), Syllabus, Migration or TC.",
    routeBadge: "State HRD / SDM → MEA Apostille",
    routeFinderDocLabel: "Other Educational / Academic Certificate",
    bgTintClass: "bg-[#F6EFE2]",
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

interface DegreeSpecimenItem {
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

const DEGREE_APOSTILLE_SPECIMENS: DegreeSpecimenItem[] = [
  {
    id: "degree-mea-apostille-specimen",
    title: "MEA Apostille Sticker on University Degree Certificate",
    badge: "Official Degree Apostille Specimen",
    image: "/assets/media/apostille_specimen_clean.webp",
    privacyLabel: "Illustrative Sample — Personal Details Protected",
    destinationOrUse:
      "Student Visas & Work Permits in Germany, Italy, UK, USA, France & Australia",
    description:
      "Official Government of India Ministry of External Affairs (MEA) Hague Apostille sticker affixed on the reverse of an Indian university degree certificate, alongside preliminary state/SDM verification endorsement. Personal names, roll numbers, QR codes, and signatures are permanently masked.",
    elementsVerified: [
      "Ministry of External Affairs (MEA) Computer-Generated Apostille Sticker",
      "Unique Serial Number & Hague Convention of 1961 Standard Header",
      "Preliminary State HRD / SDM Verification Stamp & Official Seal",
      "Student Name, University Roll Number, QR Code & Signatures Masked",
    ],
    whatsappMessage:
      "Hello Fatima Global Attestation, I viewed the Degree Certificate MEA Apostille Specimen and need assistance with my educational documents.",
  },
  {
    id: "degree-sdm-apostille-specimen",
    title: "Delhi SDM Verification + MEA Hague Apostille on Educational Certificate",
    badge: "Fast-Track SDM + MEA Route",
    image: "/samples/sample_sdm_apostille_qr.webp",
    privacyLabel: "Illustrative Sample — Personal Details Protected",
    destinationOrUse:
      "2–3 Working Days Route for Foreign Universities & Employers Accepting SDM",
    description:
      "Educational certificate authenticated via the fast-track Delhi SDM route showing the Notary Public stamp, Sub-Divisional Magistrate (SDM) Delhi seal, and final MEA Hague Apostille sticker. All personal identifiers and serial numbers are permanently masked.",
    elementsVerified: [
      "Notary Public Official Authentication Endorsement",
      "Sub-Divisional Magistrate (SDM) New Delhi Official Emblem Stamp",
      "MEA Hague Convention Apostille Sticker & CPV Division Seal",
      "All Personal Details, Serial Numbers & Signatures Permanently Masked",
    ],
    whatsappMessage:
      "Hello Fatima Global Attestation, I want to check if the 2-3 day Delhi SDM + MEA Apostille route is accepted for my degree certificate.",
  },
];

const DEGREE_4_STEP_WORKFLOW = [
  {
    step: 1,
    title: "University & Scan Pre-Check",
    description:
      "Share your degree scan on WhatsApp. We verify university recognition (UGC/AICTE) and confirm whether Delhi SDM, State HRD, or e-Sanad applies.",
    icon: <FileSearch className="w-5 h-5 text-teal-700" />,
  },
  {
    step: 2,
    title: "State HRD or Delhi SDM Verification",
    description:
      "Your original degree is authenticated either by the respective State HRD department or via the fast-track Delhi SDM route.",
    icon: <FileCheck2 className="w-5 h-5 text-teal-700" />,
  },
  {
    step: 3,
    title: "Official MEA Apostille Sticker",
    description:
      "Submitted to the Ministry of External Affairs (MEA) in New Delhi through authorized RAC channels for the ₹50 government Apostille sticker.",
    icon: <ShieldCheck className="w-5 h-5 text-teal-700" />,
  },
  {
    step: 4,
    title: "Scan Proof & Tracked Delivery",
    description:
      "We share a high-resolution scan of the apostilled degree and dispatch your original certificate in a hard-board sleeve via tracked courier.",
    icon: <Truck className="w-5 h-5 text-teal-700" />,
  },
];

const DEGREE_TRUST_FACTORS = [
  {
    icon: <GraduationCap className="w-5 h-5 text-teal-700" />,
    title: "Zero Lamination Damage",
    desc: "If your degree certificate is laminated, we safely remove lamination corner-by-corner without tearing university security fibres before stamping.",
  },
  {
    icon: <Compass className="w-5 h-5 text-teal-700" />,
    title: "Honest HRD vs SDM Guidance",
    desc: "We never push unnecessary routes. We advise clearly when 2-3 day Delhi SDM works vs when universities in Italy/Germany strictly require State HRD.",
  },
  {
    icon: <Truck className="w-5 h-5 text-teal-700" />,
    title: "PAN-India & NRI Courier",
    desc: "Doorstep degree pickup across all Indian states and direct DHL/FedEx dispatch for Indian graduates living in the UK, USA, Europe, or GCC.",
  },
  {
    icon: <Receipt className="w-5 h-5 text-teal-700" />,
    title: "Clear Per-Document Breakdown",
    desc: "Transparent breakdown of the ₹50 MEA government fee, ~₹84–₹90 authorized MEA outsourcing center fee, and our coordination fee for degrees and individual mark sheets.",
  },
];

const DEGREE_OFFICIAL_PORTALS = [
  {
    title: "Ministry of External Affairs (MEA) — Official Apostille Guidelines",
    href: "https://mea.gov.in/apostille-menu.htm",
  },
  {
    title: "e-Sanad Portal (NIC / MEA) — Online Digital Document Verification",
    href: "https://esanad.nic.in/",
  },
  {
    title: "HCCH — Official Hague Apostille Member Countries Status Table",
    href: "https://www.hcch.net/en/instruments/conventions/specialised-sections/apostille",
  },
];

const POPULAR_STUDY_ABROAD_COUNTRIES = [
  { name: "Germany (APS / Study)", slug: "/countries/germany-attestation" },
  { name: "Italy (DOV / CIMEA)", slug: "/countries/italy-attestation" },
  { name: "United Kingdom (UK)", slug: "/countries/uk-attestation" },
  { name: "United States (USA)", slug: "/countries/usa-attestation" },
  { name: "France", slug: "/countries/france-attestation" },
  { name: "Australia", slug: "/countries/australia-attestation" },
  { name: "Saudi Arabia (HRD + Cultural Attaché)", slug: "/countries/saudi-arabia-attestation" },
  { name: "Oman", slug: "/countries/oman-attestation" },
];

const RELATED_EDUCATIONAL_GUIDES = [
  {
    title: "Apostille Services in India (All Documents)",
    slug: "/services/apostille",
    tag: "Core MEA Service",
  },
  {
    title: "e-Sanad Guide: Application & University Eligibility",
    slug: "/guides/e-sanad",
    tag: "Digital Portal Guide",
  },
  {
    title: "UAE MOFA Attestation for Indian Degrees",
    slug: "/countries/uae-mofa-attestation",
    tag: "Gulf Non-Hague Route",
  },
  {
    title: "Certified Document Translation (German, Italian, French)",
    slug: "/services/document-translation",
    tag: "Embassy & University Translation",
  },
];

export const DEGREE_APOSTILLE_FAQS: FAQItem[] = [
  {
    question: "Can I use an MEA Apostille for a UAE work visa?",
    answer:
      "No. The UAE is not a member of the Hague Apostille Convention. An MEA Apostille is not accepted. You will need the full Embassy attestation route (State HRD → MEA → UAE Embassy → UAE MOFA).",
  },
  CONSULTANT_Q4_LAMINATION,
  CONSULTANT_Q5_SDM_VS_HRD,
  CONSULTANT_Q7_SPELLING_MISTAKE,
  CONSULTANT_Q10_ESANAD_ONLINE,
  {
    question: "How long does the apostille process take?",
    answer:
      "The Delhi SDM route is the fastest, usually taking 2-3 working days after submission. If your document requires State HRD verification first, it can take 6-10 working days depending on the university.",
  },
  {
    question:
      "Do I need a separate MEA Apostille sticker for my mark sheets and transcripts?",
    answer:
      "Yes. Under official MEA guidelines, each physical certificate (Degree Certificate, Consolidated Marksheet, Semester Marksheet, or Official Transcript) is treated as a separate public document and requires its own ₹50 MEA Apostille sticker.",
  },
  {
    question:
      "Can a Provisional Degree Certificate or Private University degree be apostilled?",
    answer:
      "Yes. A Provisional Degree Certificate issued by a UGC/AICTE-recognized Indian university can be apostilled (usually within 2–3 working days via the Delhi SDM route) if your final convocation degree has not yet been issued. Degrees from UGC-approved private and deemed universities are also eligible for MEA Apostille.",
  },
  {
    question:
      "Can NRIs or students already abroad get their Indian degree apostilled without visiting India?",
    answer:
      "Yes. You do not need to visit government offices in person. You can courier your original degree from abroad (or have a family member in India hand it over via doorstep pickup). Fatima Global Attestation coordinates the SDM/HRD and MEA Apostille in New Delhi and ships the apostilled degree back via tracked DHL/FedEx courier.",
  },
  {
    question: "Do I need to send the original document, or can I send a color copy?",
    answer:
      "It depends strictly on your destination country and the receiving authority.\n\n• For MEA Apostille (Hague countries like UK, USA) and Gulf Embassy attestations (UAE, Saudi Arabia), original documents are generally required.\n• For certain countries or specific visa processes, notarized color copies might be accepted.\n• Do NOT send physical documents via courier before confirming with our team. Please share a clear scan of your document on WhatsApp first, and we will confirm the exact requirement for your specific destination.",
  },
  {
    question:
      "What is the cost of Degree Certificate Attestation and Apostille in India?",
    answer:
      "The statutory Ministry of External Affairs (MEA) government fee for an Apostille sticker is ₹50 per document (plus the ~₹84–₹90 authorized MEA outsourcing center fee). Your total coordination cost depends on the authentication route required by your destination country—whether it is the fast-track 2–3 working day Delhi SDM + MEA Apostille route, State HRD authentication from the issuing state, or full Foreign Embassy & MOFA legalization (such as for the UAE, Qatar, or Kuwait). Share a scan of your degree and destination country on WhatsApp for an exact, all-inclusive written quote with zero hidden charges.",
  },
  {
    question:
      "Is Degree Certificate Attestation mandatory for a UAE employment visa or European study/work visa?",
    answer:
      "Yes. When you move to the UAE, Qatar, or Kuwait for employment or higher education, the destination government strictly requires your original Indian degree certificate to be attested by the Ministry of External Affairs (MEA), the respective Embassy in New Delhi, and the foreign Ministry of Foreign Affairs (MOFA). Similarly, for European, UK, USA, or Australian universities and work permits, an official MEA Hague Apostille sticker on your original degree is mandatory to prove that your qualification was genuinely issued by a recognized Indian university.",
  },
  {
    question:
      "Does Degree Certificate Attestation or MEA Apostille have an expiry date?",
    answer:
      "No. Unlike Police Clearance Certificates (PCC) or medical certificates which are time-bound, a Degree Certificate is a permanent academic record. Once your original degree certificate is apostilled by the MEA or attested by a foreign embassy, the authentication remains valid permanently with no expiry date.",
  },
];

export const DEGREE_APOSTILLE_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: DEGREE_APOSTILLE_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export const DegreeCertificateApostillePage: React.FC<
  DegreeCertificateApostillePageProps
> = ({ onNavigate }) => {
  // Interactive Degree Route Finder State
  const allCountryOptions = useMemo(() => getAllRouteFinderCountryOptions(), []);
  const { popularDegreeCountries, otherDegreeCountries } = useMemo(() => {
    const popularSet = new Set(POPULAR_DEGREE_COUNTRY_SLUGS_ORDER);
    const popular = POPULAR_DEGREE_COUNTRY_SLUGS_ORDER.map((lbl) =>
      allCountryOptions.find((c) => c.label === lbl)
    ).filter((c): c is NonNullable<typeof c> => Boolean(c));
    const others = allCountryOptions
      .filter((c) => !popularSet.has(c.label))
      .sort((a, b) => a.label.localeCompare(b.label));
    return { popularDegreeCountries: popular, otherDegreeCountries: others };
  }, [allCountryOptions]);

  // Step 1: Searchable Educational Document state (starts UNSELECTED)
  const eduDocState = useSmartDocumentState({
    initialValue: "",
    customKind: "document",
  });

  // Step 2: Unified Searchable University / State / Board state (starts UNSELECTED)
  const [selectedUnivState, setSelectedUnivState] = useState<string>("");
  const [customUnivState, setCustomUnivState] = useState<string>("");
  const [stateSearchText, setStateSearchText] = useState<string>("");
  // Dedicated mobile search query so Step 2 sheet opens clean & X clears ONLY search query
  const [mobileStateQuery, setMobileStateQuery] = useState<string>("");
  const [isStateMenuOpen, setIsStateMenuOpen] = useState<boolean>(false);
  const isMobileViewport = useIsMobileViewport();
  const stateComboboxRef = useRef<HTMLDivElement | null>(null);
  const stateInputRef = useRef<HTMLInputElement | null>(null);
  const {
    dropdownMaxHeight: stateDropdownMaxHeight,
    realignToTop: realignStateComboboxToTop,
  } = useMobileComboboxPositioning(
    isStateMenuOpen && !isMobileViewport,
    stateComboboxRef,
    stateInputRef
  );

  const dismissStateKeyboardOnMobile = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      stateInputRef.current?.blur();
    }
  };

  const [routeValidationError, setRouteValidationError] = useState<string>("");

  const [checkedRoute, setCheckedRoute] = useState<{
    docLabel: string;
    univState: string;
    hrdLookupKey: string;
    isUnlistedCustomUniv: boolean;
    country: string;
  }>({
    docLabel: "",
    univState: "",
    hrdLookupKey: "",
    isUnlistedCustomUniv: false,
    country: "",
  });
  const [isCheckingRoute, setIsCheckingRoute] = useState<boolean>(false);
  const [routeFlash, setRouteFlash] = useState<boolean>(false);
  const routeResultRef = useRef<HTMLDivElement | null>(null);
  const {
    containerRef: finderSectionRef,
    activeStep: activeFinderShineStep,
    guideToStep: guideFinderStep,
    markInteracted: markFinderInteracted,
  } = useSequentialBoxShine(4);

  const closeDesktopStateMenu = useCallback(() => {
    setIsStateMenuOpen(false);
  }, []);

  // Register desktop Step 2 dropdown in global Back/Escape stack
  useOverlayBackHandler(
    isStateMenuOpen && !isMobileViewport,
    closeDesktopStateMenu,
    { id: "degree-state-dropdown", level: "dropdown" }
  );

  // Close University / State dropdown on outside click (desktop inline popover only)
  useEffect(() => {
    if (!isStateMenuOpen || isMobileViewport) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        stateComboboxRef.current &&
        !stateComboboxRef.current.contains(e.target as Node)
      ) {
        setIsStateMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isStateMenuOpen, isMobileViewport]);

  const currentDocObj = useMemo<DegreeDocumentOption>(() => {
    const preset = DEGREE_DOCUMENT_OPTIONS.find(
      (d) => d.label === eduDocState.effectiveLabel
    );
    if (preset) return preset;
    if (eduDocState.effectiveLabel) {
      return {
        label: eduDocState.effectiveLabel,
        shortName: eduDocState.effectiveLabel,
        recommendedChain: "Notary + Delhi SDM or State HRD → MEA Apostille",
        timelineNote: "2–3 Working Days (SDM) | 6–10 Working Days (State HRD)",
      };
    }
    return DEGREE_DOCUMENT_OPTIONS[0];
  }, [eduDocState.effectiveLabel]);

  const destState = useSmartDestinationState({
    initialCountry: "",
    docCategory: "educational",
    docType: eduDocState.effectiveLabel || undefined,
  });

  // Strict live validation for typed custom University / State / Board
  const isStateOtherSelected = selectedUnivState === OTHER_OPTION_VALUE;
  const isStateUnselected = !selectedUnivState.trim() && !customUnivState.trim();

  const customStateValidation = useMemo(() => {
    if (!isStateOtherSelected) return null;
    return validateCustomUniversityOrState(customUnivState);
  }, [isStateOtherSelected, customUnivState]);

  const isStateInvalid = Boolean(
    isStateOtherSelected &&
      customStateValidation &&
      customStateValidation.status === "invalid"
  );
  const isStateEmptyOther = Boolean(
    isStateOtherSelected &&
      (!customStateValidation || customStateValidation.status === "empty")
  );
  const isStateBlocked = isStateUnselected || isStateInvalid || isStateEmptyOther;

  const isStateValid = Boolean(
    (selectedUnivState && selectedUnivState !== OTHER_OPTION_VALUE) ||
      (isStateOtherSelected &&
        customStateValidation &&
        (customStateValidation.status === "matched_known" ||
          customStateValidation.status === "valid_custom_unlisted"))
  );

  const activeStateSearchText =
    isMobileViewport && isStateMenuOpen ? mobileStateQuery : stateSearchText;

  // Instant search across all 36 States/Boards + 130+ Indian Universities
  const isStateQueryFiltering = useMemo(() => {
    const q = activeStateSearchText.trim();
    if (!q) return false;
    if (isMobileViewport && isStateMenuOpen) return true;
    const activePreset = UNIVERSITY_STATE_OPTIONS.find(
      (o) => o.value === selectedUnivState
    );
    if (
      activePreset &&
      (q === activePreset.label || q === activePreset.value)
    ) {
      return false;
    }
    return true;
  }, [activeStateSearchText, selectedUnivState, isMobileViewport, isStateMenuOpen]);

  const filteredStatePresetMatches = useMemo(() => {
    if (!isStateQueryFiltering) return [];
    const q = activeStateSearchText.trim().toLowerCase();
    return UNIVERSITY_STATE_OPTIONS.filter(
      (s) =>
        s.label.toLowerCase().includes(q) || s.value.toLowerCase().includes(q)
    );
  }, [isStateQueryFiltering, activeStateSearchText]);

  const filteredUniversityMatches = useMemo(() => {
    if (!isStateQueryFiltering) return [];
    return filterUniversitySuggestions(activeStateSearchText, 12);
  }, [isStateQueryFiltering, activeStateSearchText]);

  const isRouteSubmitDisabled =
    isCheckingRoute ||
    eduDocState.isBlocked ||
    isStateBlocked ||
    destState.isBlocked;

  const effectiveSelectedState = isStateOtherSelected
    ? customStateValidation?.cleanedValue || customUnivState.trim()
    : selectedUnivState.trim();

  const effectiveSelectedCountry = destState.effectiveCountryName;

  // Interactive Multi-Document Educational Selection State (with inline "Ask now" bar below active card)
  const [selectedEduIds, setSelectedEduIds] = useState<string[]>([
    "edu-bachelor-master",
  ]);
  const [activeAnchorCardId, setActiveAnchorCardId] = useState<string>(
    "edu-bachelor-master"
  );

  // Specimen Lightbox State
  const [selectedSpecimen, setSelectedSpecimen] =
    useState<DegreeSpecimenItem | null>(null);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const viewerScrollRef = useRef<HTMLDivElement | null>(null);
  const modalBodyScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    applyRouteSEO("/services/degree-certificate-apostille");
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

  const handleCheckDegreeRoute = () => {
    // Hard validation guard — never allow empty or gibberish inputs to generate a route
    if (eduDocState.isBlocked || !eduDocState.effectiveLabel) {
      setRouteValidationError(
        eduDocState.validation?.errorMessage ||
          "Please search or select your educational document first."
      );
      return;
    }

    if (isStateBlocked || !effectiveSelectedState) {
      setRouteValidationError(
        customStateValidation?.errorMessage ||
          "Please search or select a valid Indian State, University, or Board."
      );
      stateInputRef.current?.focus();
      scrollElementAboveKeyboard(stateComboboxRef.current, {
        extraTopPadding: 10,
        alignTopOnMobile: true,
        minSpaceBelowPx: 300,
      });
      return;
    }

    if (destState.isBlocked || !destState.effectiveCountryName) {
      setRouteValidationError(
        destState.validation?.errorMessage ||
          "Please search or select a valid destination country first."
      );
      return;
    }

    setRouteValidationError("");
    setIsStateMenuOpen(false);

    // Dismiss mobile soft keyboard cleanly so user immediately sees the Result Card
    if (
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement
    ) {
      document.activeElement.blur();
    }

    const isUnlistedCustomUniv = Boolean(
      isStateOtherSelected &&
        customStateValidation?.status === "valid_custom_unlisted"
    );
    const nextDocLabel = eduDocState.effectiveLabel;
    const nextStateLabel = effectiveSelectedState;
    const nextHrdLookupKey =
      isStateOtherSelected && customStateValidation?.matchedEntry
        ? customStateValidation.matchedEntry.stateKey
        : nextStateLabel;
    const nextCountry = destState.effectiveCountryName;

    if (
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement
    ) {
      document.activeElement.blur();
    }
    setIsCheckingRoute(true);
    setTimeout(() => {
      setCheckedRoute({
        docLabel: nextDocLabel,
        univState: nextStateLabel,
        hrdLookupKey: nextHrdLookupKey,
        isUnlistedCustomUniv,
        country: nextCountry,
      });
      setIsCheckingRoute(false);
      setRouteFlash(true);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          scrollToRouteResult(routeResultRef.current);
        });
      });
      setTimeout(() => {
        setRouteFlash(false);
      }, 900);
    }, 180);
  };

  const handleToggleEduCard = (id: string) => {
    const isCurrentlySelected = selectedEduIds.includes(id);
    triggerCheckboxHaptic(!isCurrentlySelected);

    setSelectedEduIds((prev) => {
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

  const handleSelectDocInFinder = (
    e: React.MouseEvent<HTMLButtonElement>,
    docLabel: string
  ) => {
    e.stopPropagation();
    eduDocState.setCustomValue("");
    eduDocState.setSelectedValue(docLabel);
    setRouteValidationError("");
    markFinderInteracted();
    scrollToSectionById("degree-route-finder", "smooth");
    if (isStateBlocked) {
      guideFinderStep(2);
    } else if (destState.isBlocked) {
      guideFinderStep(3);
    } else {
      guideFinderStep(4);
    }
  };

  const handleOpenSpecimen = (specimen: DegreeSpecimenItem) => {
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

  // Register specimen lightbox with global Android Back & Escape stack (level: modal)
  useOverlayBackHandler(Boolean(selectedSpecimen), handleCloseSpecimen, {
    id: "degree-specimen-lightbox",
    level: "modal",
  });

  // Unified scroll lock while specimen lightbox is open (zero conflict with global modal lock)
  useBodyScrollLock(Boolean(selectedSpecimen));

  const hasCheckedCountry = Boolean(
    checkedRoute.docLabel.trim() &&
      checkedRoute.univState.trim() &&
      checkedRoute.country.trim()
  );

  const hasPendingRouteChange =
    hasCheckedCountry &&
    !isRouteSubmitDisabled &&
    (eduDocState.effectiveLabel !== checkedRoute.docLabel ||
      (effectiveSelectedState || "") !== checkedRoute.univState ||
      (effectiveSelectedCountry || "") !== checkedRoute.country);

  const checkedDocObj: DegreeDocumentOption = (() => {
    const match = DEGREE_DOCUMENT_OPTIONS.find(
      (d) => d.label === checkedRoute.docLabel
    );
    if (match) return match;
    if (checkedRoute.docLabel) {
      return {
        label: checkedRoute.docLabel,
        shortName: checkedRoute.docLabel,
        recommendedChain: "Notary + Delhi SDM or State HRD → MEA Apostille",
        timelineNote: "2–3 Working Days (SDM) | 6–10 Working Days (State HRD)",
      };
    }
    return DEGREE_DOCUMENT_OPTIONS[0];
  })();

  const resolvedCheckedCountry = useMemo(
    () =>
      resolveDestinationRoute({
        rawCountry: checkedRoute.country,
        docCategory: "educational",
        docType: checkedDocObj.shortName,
        knowledgeRecords: INITIAL_KNOWLEDGE_RECORDS,
      }),
    [checkedRoute.country, checkedDocObj.shortName]
  );

  const checkedStateProfile = useMemo(
    () => getStateHrdAuthorityProfile(checkedRoute.hrdLookupKey),
    [checkedRoute.hrdLookupKey]
  );

  const isCentralBoardSelected = useMemo(() => {
    const s = checkedRoute.hrdLookupKey.toLowerCase();
    return (
      s.includes("cbse") ||
      s.includes("icse") ||
      s.includes("ignou") ||
      s.includes("nios") ||
      s.includes("central autonomous") ||
      s.includes("distance / open")
    );
  }, [checkedRoute.hrdLookupKey]);

  const checkedRouteDisplay = useMemo(() => {
    const countryName =
      resolvedCheckedCountry.recognizedCountryName || checkedRoute.country;
    const isMarksheet = checkedDocObj.shortName
      .toLowerCase()
      .includes("marksheet");
    const isDiploma = checkedDocObj.shortName
      .toLowerCase()
      .includes("diploma");

    const isQatar =
      resolvedCheckedCountry.countryCode.toUpperCase() === "QA" ||
      countryName.toLowerCase().includes("qatar");
    const isKuwait =
      resolvedCheckedCountry.countryCode.toUpperCase() === "KW" ||
      countryName.toLowerCase().includes("kuwait");

    // Requirement 4: Valid-looking unlisted custom university/state → honest WhatsApp scan confirmation card (never fabricate a generic route)
    if (checkedRoute.isUnlistedCustomUniv) {
      const treatyHint = resolvedCheckedCountry.isGermany
        ? "Note for Germany: Indian MEA Apostille is not accepted (APS India / Anabin H+ applies)."
        : resolvedCheckedCountry.isSaudi
        ? "Note for Saudi Arabia: Issuing-State HRD + SACM + Royal Saudi Embassy legalization is mandatory (no MEA Apostille or Delhi SDM)."
        : isQatar
        ? "Note for Qatar: Issuing-State HRD + Final Marksheets & University Bonafide Letter + MEA Normal + Qatar Embassy legalization is mandatory (no Delhi SDM)."
        : isKuwait
        ? "Note for Kuwait: Issuing-State HRD + MEA Normal + Kuwait Embassy legalization is mandatory for degrees (no Delhi SDM)."
        : resolvedCheckedCountry.isChina
        ? "Note for Mainland China: MEA Normal Attestation + Chinese Embassy / CVASC Legalization applies (no MEA Apostille)."
        : resolvedCheckedCountry.isHagueConventionApplicable === false
        ? `Note for ${countryName}: Non-Hague Embassy Legalization applies after Indian pre-verification.`
        : `Destination treaty: ${countryName} accepts official MEA Hague Apostille after university/SDM pre-verification.`;

      return {
        tone: "slate" as const,
        isCustomUniversityFallback: true,
        badgeLabel: `CUSTOM UNIVERSITY CHECK • ${checkedRoute.univState} → ${countryName}`,
        chainText: `We process documents for ${checkedRoute.univState}. Please send a scan on WhatsApp to confirm the exact HRD/SDM route for this specific university.`,
        detailNote: treatyHint,
        timelineText: "Confirmed within 10 mins after reviewing your degree scan",
        feeText: "Free Document Scan Pre-Check (New Delhi Desk)",
        ctaLabel: "Send Scan on WhatsApp",
        whatsappText: `Hello ${BUSINESS_CONFIG.shortName},\n\nI want to confirm the exact HRD vs. Delhi SDM route for ${formatDocumentRef(checkedDocObj.shortName)} from "${checkedRoute.univState}" for ${countryName}.\n\nI am sharing a scan/photo of my certificate so you can confirm the exact process and charges.\n\nThank you.`,
      };
    }

    if (resolvedCheckedCountry.isGermany) {
      return {
        tone: "amber" as const,
        isCustomUniversityFallback: false,
        badgeLabel: `NO INDIAN MEA APOSTILLE • GERMANY SPECIAL RULE`,
        chainText:
          "APS India Certificate (Students) or Anabin H+ / ZAB Statement (EU Blue Card / Work) — Do NOT apply Indian MEA Apostille",
        detailNote:
          "Germany holds an HCCH Article 12 objection against India and does NOT accept Indian MEA Apostille stickers. We guide you on APS India, State HRD / university verification, and BDÜ sworn German translation.",
        timelineText:
          "APS India: ~4–8 Weeks | Sworn German Translation: 2–4 Days",
        feeText: "No ₹50 MEA Apostille required for Germany",
        ctaLabel: "Ask on WhatsApp",
        whatsappText: `Hello ${BUSINESS_CONFIG.shortName},\n\nI need Germany verification guidance for ${formatDocumentRef(checkedDocObj.shortName)} (${checkedRoute.univState}).\n\nPlease confirm APS India / Anabin H+ / German translation requirements and charges.\n\nThank you.`,
      };
    }

    if (resolvedCheckedCountry.isSaudi) {
      return {
        tone: "amber" as const,
        isCustomUniversityFallback: false,
        badgeLabel: `MANDATORY STATE HRD • NO MEA APOSTILLE / NO DELHI SDM`,
        chainText: `Issuing-State HRD (${checkedStateProfile.nodalCity}) → MEA Normal Attestation → Saudi Cultural Attaché (SACM) → Royal Saudi Embassy → Saudi MOFA`,
        detailNote:
          "Important: Saudi Arabia rejects Indian MEA Apostille stickers AND rejects Delhi SDM for regular full-time degrees. Issuing-State HRD + Saudi Cultural Attaché + Embassy legalization is mandatory.",
        timelineText: `State HRD (${checkedStateProfile.hrdTimeline}) + MEA & Saudi Embassy (~5–7 Working Days)`,
        feeText: "Official MEA Fee: ₹0 (Normal Attestation; Embassy & SACM fees apply)",
        ctaLabel: "Ask on WhatsApp",
        whatsappText: `Hello ${BUSINESS_CONFIG.shortName},\n\nI need Saudi Arabia Embassy Attestation for ${formatDocumentRef(checkedDocObj.shortName)} (${checkedRoute.univState}).\n\nPlease share the mandatory State HRD + SACM + Saudi Embassy process, timeline, and charges.\n\nThank you.`,
      };
    }

    if (isQatar) {
      return {
        tone: "amber" as const,
        isCustomUniversityFallback: false,
        badgeLabel: `MANDATORY STATE HRD • NO DELHI SDM • QATAR EMBASSY ROUTE`,
        chainText: `Issuing-State HRD (${checkedStateProfile.nodalCity}) + Final Marksheets & University Bonafide Letter → MEA Normal Attestation → Embassy of Qatar (New Delhi) → Qatar MOFA`,
        detailNote:
          "Important: Embassy of Qatar strictly rejects Delhi SDM on educational degrees. You must complete Issuing-State HRD and submit Final/All-Semester Marksheets plus a University Bonafide Letter confirming full-time regular mode.",
        timelineText: `State HRD (${checkedStateProfile.hrdTimeline}) + MEA & Qatar Embassy (~5–8 Working Days)`,
        feeText: "Official MEA Fee: ₹0 (Normal Attestation; Qatar Embassy fee applies)",
        ctaLabel: "Ask on WhatsApp",
        whatsappText: `Hello ${BUSINESS_CONFIG.shortName},\n\nI need Qatar Embassy Attestation for ${formatDocumentRef(checkedDocObj.shortName)} (${checkedRoute.univState}).\n\nPlease share the mandatory State HRD + Bonafide/Marksheet + MEA Normal + Qatar Embassy process, timeline, and charges.\n\nThank you.`,
      };
    }

    if (isKuwait) {
      return {
        tone: "amber" as const,
        isCustomUniversityFallback: false,
        badgeLabel: `MANDATORY STATE HRD • NO DELHI SDM • KUWAIT EMBASSY ROUTE`,
        chainText: `Issuing-State HRD (${checkedStateProfile.nodalCity}) → MEA Normal Attestation → Embassy of Kuwait (New Delhi) → Kuwait MOFA`,
        detailNote:
          "Important: Embassy of Kuwait requires Issuing-State HRD authentication (not Delhi SDM) for educational degrees before MEA Normal Attestation and Kuwait Embassy legalization.",
        timelineText: `State HRD (${checkedStateProfile.hrdTimeline}) + MEA & Kuwait Embassy (~5–8 Working Days)`,
        feeText: "Official MEA Fee: ₹0 (Normal Attestation; Kuwait Embassy fee applies)",
        ctaLabel: "Ask on WhatsApp",
        whatsappText: `Hello ${BUSINESS_CONFIG.shortName},\n\nI need Kuwait Embassy Attestation for ${formatDocumentRef(checkedDocObj.shortName)} (${checkedRoute.univState}).\n\nPlease share the mandatory State HRD + MEA Normal + Kuwait Embassy process, timeline, and charges.\n\nThank you.`,
      };
    }

    if (resolvedCheckedCountry.isChina) {
      return {
        tone: "amber" as const,
        isCustomUniversityFallback: false,
        badgeLabel: `NO INDIAN MEA APOSTILLE • MAINLAND CHINA EMBASSY ROUTE`,
        chainText: `Issuing-State HRD or Delhi SDM → MEA Normal Attestation (₹0 Govt Fee) → Chinese Embassy / CVASC Legalization (New Delhi)`,
        detailNote:
          "India & Mainland China have an HCCH Article 12 objection — Indian MEA Apostille stickers are NOT valid in Mainland China (only Hong Kong & Macao SAR accept Apostille).",
        timelineText: "Delhi SDM + MEA + Chinese Embassy: ~6–10 Working Days",
        feeText: "Official MEA Fee: ₹0 (Normal Attestation; Chinese Embassy fee applies)",
        ctaLabel: "Ask on WhatsApp",
        whatsappText: `Hello ${BUSINESS_CONFIG.shortName},\n\nI need China Embassy Legalization for ${formatDocumentRef(checkedDocObj.shortName)} (${checkedRoute.univState}).\n\nPlease share the State HRD/SDM + MEA Normal + Chinese Embassy process and charges.\n\nThank you.`,
      };
    }

    if (resolvedCheckedCountry.isHagueConventionApplicable === false) {
      return {
        tone: "sky" as const,
        isCustomUniversityFallback: false,
        badgeLabel: `NON-HAGUE EMBASSY ATTESTATION • ${checkedDocObj.shortName} • ${countryName}`,
        chainText: `Notary + ${
          isDiploma ? "State Technical Board / " : ""
        }Issuing-State HRD or Delhi SDM → MEA Normal Attestation → ${countryName} Embassy (+ Destination MOFA)`,
        detailNote: `${countryName} is NOT a Hague Apostille member with India. Do NOT apply an Apostille sticker — your degree requires MEA Normal Attestation followed by ${countryName} Embassy legalization.`,
        timelineText: `Delhi SDM + MEA + Embassy: ~5–8 Working Days | State HRD (${checkedStateProfile.hrdTimeline})`,
        feeText: "Official MEA Fee: ₹0 (Normal Attestation; Embassy fee varies)",
        ctaLabel: "Ask on WhatsApp",
        whatsappText: `Hello ${BUSINESS_CONFIG.shortName},\n\nI need ${countryName} Embassy Attestation for ${formatDocumentRef(checkedDocObj.shortName)} (${checkedRoute.univState}).\n\nPlease share the HRD/SDM + MEA Normal + ${countryName} Embassy process, timeline, and charges.\n\nThank you.`,
      };
    }

    if (resolvedCheckedCountry.isHagueConventionApplicable === true) {
      const boardPrefix = isCentralBoardSelected
        ? "e-Sanad (if in NAD/DigiLocker) OR Delhi SDM (2–3 Days)"
        : isDiploma
        ? "State Technical Board / Delhi SDM (2–3 Days)"
        : `Delhi SDM (2–3 Days) OR Issuing-State HRD (${checkedStateProfile.nodalCity})`;

      return {
        tone: "emerald" as const,
        isCustomUniversityFallback: false,
        badgeLabel: `HAGUE APOSTILLE ROUTE • ${checkedDocObj.shortName} • ${countryName}`,
        chainText: `Notary + ${boardPrefix} → ${
          isMarksheet
            ? "Separate ₹50 MEA Hague Apostille QR Sticker"
            : "MEA Hague Apostille QR Sticker"
        }`,
        detailNote: isCentralBoardSelected
          ? `Central/National board certificates (${checkedRoute.univState}) hosted on DigiLocker/NAD may qualify for online e-Sanad; otherwise our 2–3 working day Delhi SDM → MEA Apostille route is directly valid in ${countryName} without Embassy stamping.`
          : `Valid directly in ${countryName} with NO Embassy stamping. Choose Fast-Track Delhi SDM (2–3 Working Days) or ${checkedStateProfile.hrdAuthorityName} (${checkedStateProfile.hrdTimeline}) if your university/employer specifically mandates State HRD.`,
        timelineText: isCentralBoardSelected
          ? "2–3 Working Days (Delhi SDM) | e-Sanad varies by board"
          : `2–3 Working Days (Delhi SDM) | ${checkedStateProfile.hrdTimeline} (State HRD)`,
        feeText: "Official MEA Fee: ₹50/document (Apostille QR Sticker)",
        ctaLabel: "Ask on WhatsApp",
        whatsappText: `Hello ${BUSINESS_CONFIG.shortName},\n\nI need ${checkedDocObj.shortName} Apostille (${checkedRoute.univState}) for ${countryName}.\n\nPlease confirm whether Delhi SDM (2–3 days) or State HRD is best for my case, plus required documents and charges.\n\nThank you.`,
      };
    }

    // Fallback safeguard (unreachable when country validation blocks unknown countries)
    return {
      tone: "slate" as const,
      isCustomUniversityFallback: true,
      badgeLabel: `MANUAL VERIFICATION • ${checkedDocObj.shortName} • ${countryName}`,
      chainText: `Please send a scan on WhatsApp so our New Delhi desk can verify the exact authentication route for ${countryName}.`,
      detailNote: `Confirmed transparently before you courier your original certificate.`,
      timelineText: "Confirmed within 10 mins on WhatsApp",
      feeText: "Free Document Pre-Check",
      ctaLabel: "Ask on WhatsApp",
      whatsappText: `Hello ${BUSINESS_CONFIG.shortName},\n\nI need authentication guidance for ${formatDocumentRef(checkedDocObj.shortName)} (${checkedRoute.univState}) for ${countryName}.\n\nThank you.`,
    };
  }, [
    resolvedCheckedCountry,
    checkedRoute.country,
    checkedRoute.univState,
    checkedRoute.isUnlistedCustomUniv,
    checkedDocObj.shortName,
    checkedStateProfile,
    isCentralBoardSelected,
  ]);

  const selectedEduTitles = INTERACTIVE_EDU_DOCUMENT_CARDS.filter((c) =>
    selectedEduIds.includes(c.id)
  ).map((c) => c.title);

  const hasEduSelection = selectedEduIds.length > 0;

  const eduMultiDocWhatsAppMessage =
    selectedEduTitles.length > 0
      ? `Hello ${BUSINESS_CONFIG.shortName}, I need Academic Certificate Apostille / Attestation assistance for the following:\n• ${selectedEduTitles.join(
          "\n• "
        )}\n\nPlease confirm whether Delhi SDM (2–3 days) or State HRD + MEA Apostille is best, along with the timeline and charges.`
      : `Hello ${BUSINESS_CONFIG.shortName}, I need assistance with Indian Educational / Academic Certificate Apostille & Attestation. Please guide me on the process, timeline, and charges.`;

  const renderEduSelectionActionBar = () => (
    <div className="relative mt-3 rounded-2xl bg-gradient-to-r from-[#07182E] via-[#0B2545] to-[#0E3A4A] text-white px-3.5 sm:px-4.5 py-3 shadow-xl shadow-[#0A192F]/18 border border-teal-400/35 flex items-center justify-between gap-2.5 transition-all duration-200 fga-result-reveal">
      {/* Subtle connector pointer docking the bar visually to the active academic card */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 left-7 w-3 h-3 rotate-45 bg-[#081C35] border-l border-t border-teal-400/35"
      />

      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
        {/* Status Icon / Selected Counter Badge */}
        <div
          aria-hidden="true"
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${
            hasEduSelection
              ? "bg-teal-400/20 border border-teal-300/60 text-teal-200 shadow-inner"
              : "bg-white/10 border border-white/20 text-[#F3C969]"
          }`}
        >
          {hasEduSelection ? (
            <span className="text-sm sm:text-base font-extrabold tabular-nums text-white fga-check-pop">
              {selectedEduIds.length}
            </span>
          ) : (
            <FileCheck2 className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-[13.5px] font-extrabold text-white block leading-tight tracking-tight">
              {selectedEduIds.length === 0
                ? "Tap academic certificates you have"
                : selectedEduIds.length === 1
                ? "1 academic certificate selected"
                : `${selectedEduIds.length} academic certificates selected`}
            </span>
            {hasEduSelection && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedEduIds([]);
                  setActiveAnchorCardId("edu-degree");
                }}
                aria-label="Clear selected academic certificates"
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white/10 hover:bg-white/20 text-[10px] font-bold text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
              >
                <X className="w-2.5 h-2.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>

          <span className="text-[11px] sm:text-xs font-medium text-teal-200/90 truncate block mt-0.5 leading-snug">
            {hasEduSelection
              ? selectedEduTitles.join(" · ")
              : "Select 1 or more to ask on WhatsApp"}
          </span>
        </div>
      </div>

      {hasEduSelection ? (
        <a
          href={getWhatsAppUrl(eduMultiDocWhatsAppMessage)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center justify-center min-h-[42px] gap-1.5 px-3.5 sm:px-4.5 py-2 rounded-xl text-white text-xs sm:text-sm font-extrabold shadow-md transition-all duration-150 shrink-0 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A192F] bg-[#16A34A] hover:bg-[#15803D] ring-1 ring-emerald-300/40 shadow-emerald-950/35"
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
          className="inline-flex items-center justify-center min-h-[42px] gap-1.5 px-3.5 sm:px-4.5 py-2 rounded-xl bg-white/10 border border-white/15 text-slate-400 text-xs sm:text-sm font-extrabold shrink-0 cursor-not-allowed select-none opacity-75"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 shrink-0" />
          <span>Ask now</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-[#F3F4F6] min-h-screen w-full max-w-full overflow-x-clip pb-20 sm:pb-14">
      {/* Breadcrumb Navigation (Unchanged) */}
      <div className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Degree Certificate Apostille
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Section (Unchanged) */}
      <header className="bg-[#0A192F] text-white py-8 sm:py-12 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-300 block">
            Educational Document Authentication • State HRD, MEA &amp; e-Sanad
          </span>

          {/* H1 (28-32px mobile-first) */}
          <h1 className="text-[28px] sm:text-[32px] lg:text-4xl font-extrabold text-white font-display tracking-tight leading-tight">
            Degree Certificate Apostille &amp; Educational Document Authentication
          </h1>

          {/* Subtitle Paragraph (16px Body) */}
          <p className="text-base text-slate-200 leading-relaxed max-w-3xl">
            Guidance and assistance for authenticating your university degrees, diplomas, and mark sheets for overseas employment, higher education, or visa purposes. We help you navigate the State HRD, MEA, and e-Sanad processes.
          </p>

          {/* Shared Homepage Live Activity Badge */}
          <div className="pt-1">
            <LiveActivityBadge variant="dark" />
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSectionById("degree-route-finder", "smooth")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-teal-600 text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Compass className="w-4 h-4 text-teal-200 shrink-0" />
              <span>Check Degree Apostille Route</span>
            </button>

            <a
              href={`tel:${BUSINESS_CONFIG.telPhone}`}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-bold transition-colors"
            >
              <Phone className="w-4 h-4 text-teal-300 shrink-0" />
              <span>Call {BUSINESS_CONFIG.displayPhone}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Container (Below the Hero Section) */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 space-y-6 sm:space-y-8">
        {/* 1. CRITICAL WARNING BOX (Placed right below the Hero, before any other content) */}
        <div
          role="alert"
          className="rounded-2xl bg-red-50 border border-red-200 border-l-4 border-l-[#DC2626] p-4 sm:p-5 shadow-2xs"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-red-100 border border-red-200 flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5 text-[#DC2626]" />
            </div>
            <p className="text-sm sm:text-base text-red-950 font-medium leading-relaxed">
              <strong className="font-extrabold text-[#991B1B]">
                Important:
              </strong>{" "}
              An MEA Apostille is only valid for Hague Convention partner
              countries accepting Indian Apostilles (e.g., UK, USA, Italy,
              Canada, Australia). It is NOT accepted for Gulf countries like
              UAE, Saudi Arabia, Qatar, or Kuwait (or Germany, which maintains
              an Article 12 objection and requires APS India for students). For
              Gulf countries, full Embassy and MOFA attestation is required.
            </p>
          </div>
        </div>

        {/* Visual Anchor: HRD vs. SDM Confusion Callout */}
        <section
          aria-labelledby="hrd-sdm-confusion-heading"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 items-center">
            <div className="md:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#0A192F] shadow-xs">
                <img
                  src="/assets/services/state-hrd-vs-delhi-sdm-degree-attestation.webp"
                  alt="Fatima Global Degree Certificate Apostille - Visual comparison between State HRD university attestation and Delhi SDM fast-track pre-authentication"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-video object-cover object-center block"
                />
              </div>
            </div>
            <div className="md:col-span-7 space-y-3">
              <p className="text-xs font-semibold text-[#0F766E] tracking-wide">
                State HRD vs. Delhi SDM Clarity
              </p>
              <h2
                id="hrd-sdm-confusion-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight text-balance"
              >
                Confused Whether Your Degree Needs State HRD or Delhi SDM?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Choosing the wrong pre-authentication wastes weeks and triggers
                embassy rejections.{" "}
                <strong className="text-[#0A192F]">State HRD</strong> is
                mandatory for Saudi Arabia degrees, Italy New Delhi VFS DOV,
                Austria, and UAE MOE Equivalency—while{" "}
                <strong className="text-[#0A192F]">
                  Delhi SDM + MEA Apostille (2–3 working days)
                </strong>{" "}
                is accepted for most other Hague work and study filings. Use our
                route checker below or share your degree scan for a 15-minute pre-submission
                confirmation.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    scrollToSectionById("degree-route-finder", "smooth")
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#0A192F] hover:bg-[#0F2A4D] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-teal-300 shrink-0" />
                  <span>Check HRD vs. SDM Route Below</span>
                </button>
                <a
                  href={getWhatsAppUrl(
                    "Hello Fatima Global Attestation, I want to confirm whether my Indian degree certificate requires State HRD or Delhi SDM before MEA Apostille/Attestation."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-emerald-50/70 border border-slate-300 text-[#0A192F] text-xs sm:text-sm font-bold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>Degree Scan Pre-Check</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Content Block 1: The Route Depends on Your University (Use a Card) */}
        <ContentCard title="The Route Depends on Your University">
          <p className="text-base text-slate-700 leading-relaxed">
            There is no single universal process for every degree. The exact
            steps depend on the state where your university is located and the
            receiving authority&apos;s requirements.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {UNIVERSITY_ROUTES.map((route, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-[#F3F4F6] border border-slate-200 space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                    {route.badge}
                  </span>
                  <h3 className="text-base font-bold text-[#0A192F] font-display leading-snug">
                    {route.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {route.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ContentCard>

        {/* NEW EDUCATIONAL ADDITION 1: INTERACTIVE DEGREE ROUTE & UNIVERSITY STATE FINDER */}
        <section
          id="degree-route-finder"
          ref={finderSectionRef}
          className="rounded-2xl bg-gradient-to-br from-[#0A192F] via-[#0E2442] to-[#0D4A56] text-white p-4 sm:p-6 shadow-md border border-teal-500/30 space-y-4 scroll-mt-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-teal-300 block">
                Interactive University &amp; Degree Route Check
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-white font-display">
                Check the Correct HRD / SDM Route for Your Degree
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-200 bg-amber-400/15 border border-amber-300/30 px-2.5 py-1 rounded-full self-start sm:self-center">
              <Globe className="w-3.5 h-3.5 text-amber-300" />
              <span>All 28 States, 8 UTs &amp; Boards • 125+ Countries</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
            {/* Dropdown 1: Searchable Educational Document Combobox (Unselected by Default) */}
            <div className="sm:col-span-4">
              <SmartDocumentSelector
                id="degree-rf-doc"
                label="1. Educational Document"
                mode="custom-list"
                theme="dark"
                customOptions={DEGREE_SELECTABLE_OPTIONS}
                includeMultipleOption={false}
                placeholder="Search or select degree (e.g., B.Tech, MBA, Marksheet)..."
                otherOptionLabel="Other Educational Document (Specify)"
                customPlaceholder="Type valid academic certificate (e.g., Transcript, B.Pharm)..."
                shineActive={activeFinderShineStep === 1}
                shineHintText="Select document"
                selectedValue={eduDocState.selectedValue}
                customValue={eduDocState.customValue}
                onSelectValue={(val) => {
                  eduDocState.setSelectedValue(val);
                  setRouteValidationError("");
                  if (val && val !== SMART_OTHER_DOC_VALUE) {
                    guideFinderStep(isStateBlocked ? 2 : destState.isBlocked ? 3 : 4);
                  }
                }}
                onCustomValueChange={(val) => {
                  eduDocState.setCustomValue(val);
                  setRouteValidationError("");
                }}
                onFocus={markFinderInteracted}
                validation={eduDocState.validation}
              />
            </div>

            {/* Dropdown 2: Unified Searchable University / State / Board Combobox (All 36 States + 130+ Universities, Unselected by Default) */}
            <div
              ref={stateComboboxRef}
              className="sm:col-span-4 space-y-1.5 relative"
              data-keyboard-scroll-target="true"
            >
              <div className="flex items-center justify-between gap-1.5">
                <label
                  htmlFor="degree-rf-state"
                  className={`block text-xs font-bold transition-colors ${
                    activeFinderShineStep === 2 ? "text-amber-300" : "text-teal-200"
                  }`}
                >
                  2. University State / Board (28 States &amp; 8 UTs)
                </label>
                {activeFinderShineStep === 2 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/60 text-[10px] font-extrabold text-amber-200 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-ping" />
                    <span>Select state</span>
                  </span>
                )}
              </div>

              <div
                className={`relative rounded-xl transition-all duration-300 ${
                  activeFinderShineStep === 2 ? "fga-finder-box-shine" : ""
                }`}
              >
                <Search
                  className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
                    isStateInvalid
                      ? "text-red-500"
                      : isStateValid
                      ? "text-emerald-600"
                      : "text-slate-400"
                  }`}
                  aria-hidden="true"
                />
                <input
                  ref={stateInputRef}
                  id="degree-rf-state"
                  type="text"
                  role="combobox"
                  readOnly={isMobileViewport}
                  inputMode={isMobileViewport ? "none" : "search"}
                  enterKeyHint="search"
                  data-keyboard-scroll-handled="true"
                  aria-expanded={isStateMenuOpen}
                  aria-autocomplete="list"
                  aria-invalid={isStateInvalid}
                  autoComplete="off"
                  value={
                    isMobileViewport
                      ? isStateOtherSelected
                        ? customUnivState
                        : UNIVERSITY_STATE_OPTIONS.find(
                            (o) => o.value === selectedUnivState
                          )?.label || selectedUnivState
                      : stateSearchText
                  }
                  onFocus={() => {
                    if (isMobileViewport) {
                      stateInputRef.current?.blur();
                      return;
                    }
                    markFinderInteracted();
                    if (isStateMenuOpen) {
                      realignStateComboboxToTop();
                    } else {
                      setIsStateMenuOpen(true);
                    }
                  }}
                  onClick={(e) => {
                    if (isMobileViewport) {
                      e.preventDefault();
                      e.stopPropagation();
                      stateInputRef.current?.blur();
                      if (wasMobileSheetJustClosed()) return;
                      markFinderInteracted();
                      setMobileStateQuery("");
                      setIsStateMenuOpen(true);
                      return;
                    }
                    if (isStateMenuOpen) {
                      realignStateComboboxToTop();
                    } else {
                      markFinderInteracted();
                      setIsStateMenuOpen(true);
                    }
                  }}
                  onChange={(e) => {
                    const val = e.target.value;
                    setStateSearchText(val);
                    setIsStateMenuOpen(true);
                    setRouteValidationError("");

                    const trimmed = val.trim();
                    if (!trimmed) {
                      setSelectedUnivState("");
                      setCustomUnivState("");
                      return;
                    }

                    const exactPreset = UNIVERSITY_STATE_OPTIONS.find(
                      (s) =>
                        s.value.toLowerCase() === trimmed.toLowerCase() ||
                        s.label.toLowerCase() === trimmed.toLowerCase()
                    );
                    if (exactPreset) {
                      setSelectedUnivState(exactPreset.value);
                      setCustomUnivState("");
                      return;
                    }

                    setSelectedUnivState(OTHER_OPTION_VALUE);
                    setCustomUnivState(val);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setIsStateMenuOpen(false);
                    } else if (e.key === "Enter" && isStateMenuOpen) {
                      if (isStateQueryFiltering) {
                        if (filteredStatePresetMatches.length > 0) {
                          e.preventDefault();
                          const pick = filteredStatePresetMatches[0];
                          setSelectedUnivState(pick.value);
                          setCustomUnivState("");
                          setStateSearchText(pick.label);
                          setIsStateMenuOpen(false);
                          setRouteValidationError("");
                          guideFinderStep(destState.isBlocked ? 3 : 4);
                        } else if (filteredUniversityMatches.length > 0) {
                          e.preventDefault();
                          const pick = filteredUniversityMatches[0];
                          setSelectedUnivState(OTHER_OPTION_VALUE);
                          setCustomUnivState(pick.label);
                          setStateSearchText(pick.label);
                          setIsStateMenuOpen(false);
                          setRouteValidationError("");
                          guideFinderStep(destState.isBlocked ? 3 : 4);
                        }
                      }
                    }
                  }}
                  placeholder="Search state, board or univ (e.g., Delhi, VTU, CBSE)..."
                  className={`w-full pl-8 pr-14 py-2.5 rounded-xl bg-white text-[#0A192F] text-xs sm:text-sm font-bold placeholder:text-slate-400 placeholder:font-medium focus:outline-none focus:ring-2 transition-colors border ${
                    isMobileViewport ? "cursor-pointer" : ""
                  } ${
                    isStateInvalid
                      ? "border-red-500 focus:ring-red-400/60 bg-red-50/40"
                      : isStateValid
                      ? "border-emerald-400 focus:ring-teal-400"
                      : "border-slate-300 focus:ring-teal-400"
                  }`}
                />

                <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
                  {(stateSearchText || selectedUnivState || customUnivState) && (
                    <button
                      type="button"
                      aria-label="Clear university state"
                      onPointerDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (!isMobileViewport && isStateMenuOpen && isStateQueryFiltering) {
                          setStateSearchText("");
                          stateInputRef.current?.focus();
                          return;
                        }
                        setStateSearchText("");
                        setMobileStateQuery("");
                        setSelectedUnivState("");
                        setCustomUnivState("");
                        setRouteValidationError("");
                        if (!isMobileViewport) {
                          setIsStateMenuOpen(true);
                          stateInputRef.current?.focus();
                        }
                      }}
                      className="p-1.5 rounded-md text-slate-400 hover:text-[#0A192F] hover:bg-slate-100 cursor-pointer transition-colors"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label={
                      isStateMenuOpen
                        ? "Close university state list"
                        : "Open university state list"
                    }
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      markFinderInteracted();
                      if (isMobileViewport) {
                        if (isStateMenuOpen) {
                          markMobileSheetJustClosed();
                          setMobileStateQuery("");
                          setIsStateMenuOpen(false);
                        } else {
                          if (wasMobileSheetJustClosed()) return;
                          setMobileStateQuery("");
                          setIsStateMenuOpen(true);
                        }
                        return;
                      }
                      setIsStateMenuOpen((prev) => !prev);
                      if (!isStateMenuOpen) stateInputRef.current?.focus();
                    }}
                    className="p-1.5 rounded-md text-slate-500 hover:text-[#0A192F] hover:bg-slate-100 cursor-pointer transition-colors"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        isStateMenuOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {(() => {
                  const stateOptionsList = isStateQueryFiltering ? (
                    <>
                      {filteredUniversityMatches.length > 0 && (
                        <>
                          <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-[#0F766E] sticky top-0 z-10">
                            Recognized Universities &amp; States ({filteredUniversityMatches.length})
                          </div>
                          {filteredUniversityMatches.map((item) => (
                            <button
                              key={`${item.label}-${item.stateKey}`}
                              type="button"
                              role="option"
                              aria-selected={customUnivState === item.label}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                              }}
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                markMobileSheetJustClosed();
                                setSelectedUnivState(OTHER_OPTION_VALUE);
                                setCustomUnivState(item.label);
                                setStateSearchText(item.label);
                                setIsStateMenuOpen(false);
                                setRouteValidationError("");
                                dismissStateKeyboardOnMobile();
                                guideFinderStep(destState.isBlocked ? 3 : 4);
                              }}
                              className="w-full px-3 py-2 text-left hover:bg-teal-50 flex items-center justify-between gap-2 cursor-pointer transition-colors touch-manipulation"
                            >
                              <span className="text-xs font-bold text-[#0A192F] leading-snug">
                                {item.label}
                              </span>
                              <span className="text-[10px] font-bold text-[#0F766E] bg-teal-50 border border-teal-200/80 px-1.5 py-0.5 rounded shrink-0">
                                {item.stateKey}
                              </span>
                            </button>
                          ))}
                        </>
                      )}

                      {filteredStatePresetMatches.length > 0 && (
                        <>
                          <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-600 sticky top-0 z-10">
                            Matching Indian States &amp; Boards ({filteredStatePresetMatches.length})
                          </div>
                          {filteredStatePresetMatches.map((stateItem) => (
                            <button
                              key={stateItem.value}
                              type="button"
                              role="option"
                              aria-selected={selectedUnivState === stateItem.value}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                              }}
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                markMobileSheetJustClosed();
                                setSelectedUnivState(stateItem.value);
                                setCustomUnivState("");
                                setStateSearchText(stateItem.label);
                                setIsStateMenuOpen(false);
                                setRouteValidationError("");
                                dismissStateKeyboardOnMobile();
                                guideFinderStep(destState.isBlocked ? 3 : 4);
                              }}
                              className="w-full px-3 py-2 text-left hover:bg-slate-50 flex items-center justify-between gap-2 cursor-pointer transition-colors touch-manipulation"
                            >
                              <span className="text-xs font-bold text-[#0A192F] truncate">
                                {stateItem.label}
                              </span>
                              <span className="text-[10px] font-bold text-indigo-800 bg-indigo-50 border border-indigo-200/80 px-1.5 py-0.5 rounded shrink-0">
                                {stateItem.group === "central_boards"
                                  ? "Board"
                                  : "State HRD"}
                              </span>
                            </button>
                          ))}
                        </>
                      )}

                      {filteredUniversityMatches.length === 0 &&
                        filteredStatePresetMatches.length === 0 && (
                          <div className="p-3 space-y-2">
                            <p className="text-xs text-slate-600">
                              University not in preset list:{" "}
                              <strong className="text-[#0A192F]">
                                &ldquo;{activeStateSearchText.trim()}&rdquo;
                              </strong>
                            </p>
                            {activeStateSearchText.trim().length >= 4 && (
                              <button
                                type="button"
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                }}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  markMobileSheetJustClosed();
                                  const trimmedVal = activeStateSearchText.trim();
                                  setSelectedUnivState(OTHER_OPTION_VALUE);
                                  setCustomUnivState(trimmedVal);
                                  setStateSearchText(trimmedVal);
                                  setMobileStateQuery("");
                                  setIsStateMenuOpen(false);
                                  setRouteValidationError("");
                                  dismissStateKeyboardOnMobile();
                                  guideFinderStep(destState.isBlocked ? 3 : 4);
                                }}
                                className="w-full px-3 py-2 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-200 text-left text-xs font-extrabold text-[#0F766E] cursor-pointer touch-manipulation"
                              >
                                Use custom university: &ldquo;{activeStateSearchText.trim()}&rdquo; →
                              </button>
                            )}
                          </div>
                        )}
                    </>
                  ) : (
                    <>
                      <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-[#0F766E] sticky top-0 z-10">
                        Dedicated Major University States (15)
                      </div>
                      {UNIVERSITY_STATE_OPTIONS.filter(
                        (s) => s.group === "major"
                      ).map((stateItem) => (
                        <button
                          key={stateItem.value}
                          type="button"
                          role="option"
                          aria-selected={selectedUnivState === stateItem.value}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            markMobileSheetJustClosed();
                            setSelectedUnivState(stateItem.value);
                            setCustomUnivState("");
                            setStateSearchText(stateItem.label);
                            setIsStateMenuOpen(false);
                            setRouteValidationError("");
                            dismissStateKeyboardOnMobile();
                            guideFinderStep(destState.isBlocked ? 3 : 4);
                          }}
                          className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors touch-manipulation ${
                            selectedUnivState === stateItem.value
                              ? "bg-teal-50"
                              : "hover:bg-slate-50"
                          }`}
                        >
                          <span className="text-xs font-bold text-[#0A192F] truncate">
                            {stateItem.label}
                          </span>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-teal-50 text-[#0F766E] border border-teal-200/80 shrink-0">
                            HRD Hub
                          </span>
                        </button>
                      ))}

                      <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 sticky top-0 z-10">
                        Central &amp; National Boards / Institutes (6)
                      </div>
                      {UNIVERSITY_STATE_OPTIONS.filter(
                        (s) => s.group === "central_boards"
                      ).map((stateItem) => (
                        <button
                          key={stateItem.value}
                          type="button"
                          role="option"
                          aria-selected={selectedUnivState === stateItem.value}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            markMobileSheetJustClosed();
                            setSelectedUnivState(stateItem.value);
                            setCustomUnivState("");
                            setStateSearchText(stateItem.label);
                            setIsStateMenuOpen(false);
                            setRouteValidationError("");
                            dismissStateKeyboardOnMobile();
                            guideFinderStep(destState.isBlocked ? 3 : 4);
                          }}
                          className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors touch-manipulation ${
                            selectedUnivState === stateItem.value
                              ? "bg-teal-50"
                              : "hover:bg-slate-50"
                          }`}
                        >
                          <span className="text-xs font-bold text-[#0A192F] truncate">
                            {stateItem.label}
                          </span>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-800 border border-indigo-200/80 shrink-0">
                            Central
                          </span>
                        </button>
                      ))}

                      <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-600 sticky top-0 z-10">
                        All Other Indian States &amp; UTs (21)
                      </div>
                      {UNIVERSITY_STATE_OPTIONS.filter(
                        (s) => s.group === "other_states"
                      ).map((stateItem) => (
                        <button
                          key={stateItem.value}
                          type="button"
                          role="option"
                          aria-selected={selectedUnivState === stateItem.value}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            markMobileSheetJustClosed();
                            setSelectedUnivState(stateItem.value);
                            setCustomUnivState("");
                            setStateSearchText(stateItem.label);
                            setIsStateMenuOpen(false);
                            setRouteValidationError("");
                            dismissStateKeyboardOnMobile();
                            guideFinderStep(destState.isBlocked ? 3 : 4);
                          }}
                          className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors touch-manipulation ${
                            selectedUnivState === stateItem.value
                              ? "bg-teal-50"
                              : "hover:bg-slate-50"
                          }`}
                        >
                          <span className="text-xs font-bold text-[#0A192F] truncate">
                            {stateItem.label}
                          </span>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200/80 shrink-0">
                            State HRD
                          </span>
                        </button>
                      ))}
                    </>
                  );

                  const currentStateLabel = isStateOtherSelected
                    ? customUnivState
                    : UNIVERSITY_STATE_OPTIONS.find(
                        (o) => o.value === selectedUnivState
                      )?.label || selectedUnivState;

                  return (
                    <>
                      {/* Desktop Inline Searchable Listbox */}
                      {isStateMenuOpen && !isMobileViewport && (
                        <div
                          role="listbox"
                          aria-label="Indian States, Boards & Universities"
                          style={
                            stateDropdownMaxHeight
                              ? { maxHeight: `${stateDropdownMaxHeight}px` }
                              : undefined
                          }
                          className="absolute left-0 right-0 z-50 mt-1.5 max-h-64 overflow-y-auto overscroll-contain rounded-xl bg-white border border-slate-200 shadow-2xl divide-y divide-slate-100 text-left"
                        >
                          {stateOptionsList}
                        </div>
                      )}

                      {/* Mobile Full-Viewport Keyboard-Safe Search Sheet */}
                      <MobileSearchSheet
                        isOpen={isStateMenuOpen && isMobileViewport}
                        onClose={() => {
                          markMobileSheetJustClosed();
                          setMobileStateQuery("");
                          setIsStateMenuOpen(false);
                          setStateSearchText(currentStateLabel);
                        }}
                        title="2. University State / Board"
                        currentSelectionLabel={currentStateLabel || undefined}
                        searchValue={mobileStateQuery}
                        onSearchChange={(val) => setMobileStateQuery(val)}
                        onClearSearch={() => setMobileStateQuery("")}
                        placeholder="Search state, board or univ (e.g., UP, CBSE)..."
                        searchAriaLabel="Search Indian States, Boards & Universities"
                        theme="light"
                      >
                        {stateOptionsList}
                      </MobileSearchSheet>
                    </>
                  );
                })()}
              </div>

              {/* Validation Feedback for Typed University / State */}
              {isStateInvalid && !isStateMenuOpen && (
                <div
                  role="alert"
                  className="rounded-lg bg-rose-500/20 border border-rose-400/70 px-2.5 py-1.5 text-[11px] font-semibold text-rose-100 flex items-start gap-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-300 shrink-0 mt-0.5" />
                  <span>{customStateValidation?.errorMessage}</span>
                </div>
              )}
              {isStateOtherSelected &&
                customStateValidation?.status === "matched_known" && (
                  <p className="text-[11px] font-bold text-emerald-200 bg-emerald-500/20 border border-emerald-400/40 rounded-lg px-2.5 py-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    <span className="truncate">
                      Recognized: {customStateValidation.cleanedValue}
                      {customStateValidation.matchedEntry?.stateKey &&
                      customStateValidation.matchedEntry.stateKey !==
                        customStateValidation.cleanedValue
                        ? ` (${customStateValidation.matchedEntry.stateKey} HRD)`
                        : ""}
                    </span>
                  </p>
                )}
              {isStateOtherSelected &&
                customStateValidation?.status === "valid_custom_unlisted" && (
                  <p className="text-[11px] font-bold text-sky-100 bg-sky-500/20 border border-sky-400/50 rounded-lg px-2.5 py-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                    <span className="leading-snug">
                      Custom university ready — tap Check Degree Route to confirm.
                    </span>
                  </p>
                )}
            </div>

            {/* Dropdown 3: Searchable Destination Country (125+ Countries) */}
            <div className="sm:col-span-4" data-keyboard-scroll-target="true">
              <SmartDestinationSelector
                id="degree-rf-country"
                label="3. Destination Country (125+)"
                mode="hague-first"
                shineActive={activeFinderShineStep === 3}
                shineHintText="Select country"
                selectedCountry={destState.selectedCountry}
                customCountry={destState.customCountry}
                onSelectCountry={(val) => {
                  destState.setSelectedCountry(val);
                  setRouteValidationError("");
                  if (val) {
                    guideFinderStep(
                      eduDocState.isBlocked ? 1 : isStateBlocked ? 2 : 4
                    );
                  }
                }}
                onCustomCountryChange={(val) => {
                  destState.setCustomCountry(val);
                  setRouteValidationError("");
                }}
                onFocus={markFinderInteracted}
                validation={destState.validation}
                contextLabel="Degree Certificate Apostille / Attestation"
              />
            </div>
          </div>

          {routeValidationError && (
            <div
              role="alert"
              className="rounded-lg bg-rose-500/20 border border-rose-400/70 px-3.5 py-2 text-xs font-semibold text-rose-100 flex items-center gap-2"
            >
              <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0" />
              <span>{routeValidationError}</span>
            </div>
          )}

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                guideFinderStep(0);
                handleCheckDegreeRoute();
              }}
              disabled={isRouteSubmitDisabled}
              className={`w-full sm:w-auto py-2.5 px-5 rounded-xl font-extrabold text-xs sm:text-sm shadow-sm transition-all duration-200 inline-flex items-center justify-center gap-1.5 ${
                isRouteSubmitDisabled
                  ? "bg-slate-600/80 text-slate-300 border border-slate-500/60 cursor-not-allowed opacity-75"
                  : hasPendingRouteChange || !hasCheckedCountry
                  ? "bg-[#F59E0B] hover:bg-[#D97706] text-[#0A192F] ring-2 ring-amber-300/90 shadow-lg shadow-amber-500/20 cursor-pointer active:scale-[0.98]"
                  : "bg-[#14B8A6] hover:bg-teal-400 text-[#0A192F] cursor-pointer active:scale-[0.98]"
              } ${
                !isRouteSubmitDisabled && activeFinderShineStep === 4
                  ? "fga-finder-box-shine ring-2 ring-amber-300"
                  : ""
              }`}
            >
              {isCheckingRoute ? (
                <>
                  <Loader2 className="w-4 h-4 text-[#0A192F] animate-spin shrink-0" />
                  <span>Checking University Route...</span>
                </>
              ) : (
                <>
                  {!isRouteSubmitDisabled &&
                  (hasPendingRouteChange || !hasCheckedCountry) ? (
                    <span
                      className="w-2 h-2 rounded-full bg-[#0A192F] animate-ping shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        isRouteSubmitDisabled ? "text-slate-400" : "text-[#0A192F]"
                      }`}
                    />
                  )}
                  <span>
                    {eduDocState.isUnselected
                      ? "Select Educational Document"
                      : eduDocState.isBlocked
                      ? "Enter Valid Document"
                      : isStateUnselected
                      ? "Select University State / Board"
                      : isStateBlocked
                      ? "Enter Valid State / University"
                      : destState.isUnselected
                      ? "Select Destination Country"
                      : destState.isBlocked
                      ? "Enter Valid Country"
                      : hasPendingRouteChange
                      ? "Check Updated Degree Route"
                      : "Check Degree Route"}
                  </span>
                </>
              )}
            </button>
          </div>

          {hasPendingRouteChange && !routeValidationError && !isRouteSubmitDisabled && (
            <div className="rounded-lg bg-amber-400/15 border border-amber-300/40 px-3.5 py-2 text-xs text-amber-200">
              Selection updated. Tap{" "}
              <strong className="text-amber-300">
                &ldquo;Check Updated Degree Route&rdquo;
              </strong>{" "}
              above to view the verified chain for{" "}
              <strong className="text-white">
                {effectiveSelectedCountry || "your destination"}
              </strong>{" "}
              ({effectiveSelectedState || "selected state"}).
            </div>
          )}

          {/* Prompt State vs. Result Card */}
          {!hasCheckedCountry ? (
            <div
              ref={routeResultRef}
              className={`rounded-xl border border-dashed px-4 py-3.5 flex items-start gap-3 transition-colors ${
                !isRouteSubmitDisabled
                  ? "border-amber-300/60 bg-amber-400/10"
                  : "border-teal-400/40 bg-white/5"
              }`}
            >
              <Globe
                className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
                  !isRouteSubmitDisabled ? "text-amber-300" : "text-teal-300"
                }`}
                aria-hidden="true"
              />
              <div className="space-y-0.5 min-w-0">
                <p className="text-xs sm:text-sm font-bold text-white">
                  {!isRouteSubmitDisabled
                    ? `All 3 details selected! Tap the highlighted “Check Degree Route” button above for ${eduDocState.effectiveLabel} (${effectiveSelectedState}) → ${effectiveSelectedCountry}`
                    : "Search or select your Educational Document, University State/Board & Destination Country above"}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-200 leading-relaxed">
                  Covers all 28 Indian States &amp; 8 UTs, Central Boards (CBSE/ICSE/IGNOU), 130+ universities, and 125+ countries to confirm State HRD vs. 2–3 day Delhi SDM vs. APS/Embassy rules.
                </p>
              </div>
            </div>
          ) : (
          <div
            key={`deg-route-${checkedRouteDisplay.chainText}-${effectiveSelectedCountry}-${effectiveSelectedState}`}
            ref={routeResultRef}
            className={`fga-result-reveal rounded-xl border px-4 py-3.5 transition-all duration-300 ${
              routeFlash
                ? "bg-emerald-900/95 border-amber-300 ring-2 ring-amber-300/80 shadow-lg"
                : checkedRouteDisplay.tone === "amber"
                ? "bg-amber-950/70 border-amber-400/60"
                : checkedRouteDisplay.tone === "sky"
                ? "bg-slate-900/90 border-sky-400/45"
                : checkedRouteDisplay.tone === "slate"
                ? "bg-slate-900/90 border-teal-400/50"
                : "bg-emerald-950/85 border-emerald-400/40"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-extrabold uppercase tracking-wider ${
                      checkedRouteDisplay.tone === "amber"
                        ? "bg-amber-400/20 border-amber-300/60 text-amber-200"
                        : checkedRouteDisplay.tone === "sky"
                        ? "bg-sky-400/20 border-sky-300/50 text-sky-200"
                        : checkedRouteDisplay.tone === "slate"
                        ? "bg-teal-400/20 border-teal-300/50 text-teal-200"
                        : "bg-emerald-500/25 border-emerald-400/40 text-emerald-200"
                    }`}
                  >
                    {checkedRouteDisplay.tone === "amber" ? (
                      <AlertTriangle className="w-3 h-3 text-amber-300 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-3 h-3 text-emerald-300 shrink-0" />
                    )}
                    <span>{checkedRouteDisplay.badgeLabel}</span>
                  </span>
                </div>

                {checkedRouteDisplay.isCustomUniversityFallback ? (
                  <p className="text-xs sm:text-sm font-extrabold text-amber-200 pt-0.5 leading-relaxed">
                    {checkedRouteDisplay.chainText}
                  </p>
                ) : (
                  <p className="text-xs sm:text-sm font-extrabold text-white pt-0.5 leading-snug">
                    Chain:{" "}
                    <span className="text-amber-300">
                      {checkedRouteDisplay.chainText}
                    </span>
                  </p>
                )}

                <p className="text-[11px] sm:text-xs text-slate-200/95 leading-relaxed">
                  {checkedRouteDisplay.detailNote}
                </p>

                <p className="text-[11px] sm:text-xs text-teal-200 pt-0.5">
                  University State / Board:{" "}
                  <strong className="text-white">
                    {checkedRoute.univState}
                  </strong>{" "}
                  • Est. Time:{" "}
                  <strong className="text-amber-200">
                    {checkedRouteDisplay.timelineText}
                  </strong>{" "}
                  <span className="text-teal-100/80">
                    ({checkedRouteDisplay.feeText})
                  </span>
                </p>
              </div>

              <div className="shrink-0 flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                <a
                  href={getWhatsAppUrl(checkedRouteDisplay.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-extrabold transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" />
                  <span>
                    {buildContextWhatsAppCtaLabel({
                      country: checkedRoute.country,
                      fallback: checkedRouteDisplay.ctaLabel,
                    })}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openGlobalPriorityCallModal({
                      defaultDocument: checkedDocObj.shortName,
                      defaultNote: `${formatDocumentRef(checkedDocObj.shortName, {
                        capitalize: true,
                      })} (${checkedRoute.univState}) ${
                        isPluralDocumentLabel(checkedDocObj.shortName)
                          ? "are"
                          : "is"
                      } for ${checkedRoute.country}. Please guide HRD vs SDM.`,
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#0A192F] text-xs font-extrabold transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap shadow-xs cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0A192F] shrink-0" />
                  <span>Book Priority Call</span>
                </button>
                {resolvedCheckedCountry.recommendedGuideSlug && (
                  <a
                    href={resolvedCheckedCountry.recommendedGuideSlug}
                    onClick={(e) =>
                      handleLinkClick(
                        e,
                        resolvedCheckedCountry.recommendedGuideSlug!
                      )
                    }
                    className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-bold text-teal-100 transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap"
                  >
                    <span>
                      {resolvedCheckedCountry.recommendedGuideLabel ||
                        "Open Country Guide"}
                    </span>
                    <ArrowRight className="w-3 h-3 shrink-0" />
                  </a>
                )}
              </div>
            </div>
          </div>
          )}
        </section>

        {/* NEW EDUCATIONAL ADDITION 2: EDUCATIONAL DOCUMENT-WISE SELECTOR WITH INLINE "ASK NOW" BAR */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-2xs">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Educational Documents We Authenticate
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
              Select the Academic Certificates You Need to Apostille
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Tick your degree, consolidated marksheet, diploma, or provisional
              certificate below — the{" "}
              <strong className="text-[#0A192F]">Ask now</strong> bar appears
              right below the certificate you select.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 items-start">
            {INTERACTIVE_EDU_DOCUMENT_CARDS.map((card) => {
              const isSelected = selectedEduIds.includes(card.id);
              const isAnchorForBar = activeAnchorCardId === card.id;
              return (
                <div key={card.id} className="flex flex-col">
                  <div
                    onClick={() => handleToggleEduCard(card.id)}
                    role="checkbox"
                    aria-checked={isSelected}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleToggleEduCard(card.id);
                      }
                    }}
                    className={`rounded-2xl p-4 sm:p-5 border transition-all duration-150 cursor-pointer select-none flex flex-col justify-between gap-3.5 shadow-2xs hover:shadow-md ${
                      isSelected
                        ? "bg-white border-2 border-[#0A192F] ring-2 ring-[#0F766E]/15"
                        : "bg-white border-slate-200/90 hover:border-[#0F766E]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3.5">
                      <div
                        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${card.bgTintClass} flex items-center justify-center shrink-0`}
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
                        className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
                          isSelected
                            ? "bg-[#0F766E] border-2 border-[#0F766E] text-white shadow-2xs"
                            : "bg-white border-2 border-slate-300 text-transparent"
                        }`}
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px]">
                      <button
                        type="button"
                        onClick={(e) =>
                          handleSelectDocInFinder(e, card.routeFinderDocLabel)
                        }
                        className="font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors truncate cursor-pointer text-left"
                      >
                        {card.routeBadge}
                      </button>

                      <span className="inline-flex items-center gap-1 font-extrabold text-[#0A192F] shrink-0">
                        <span>Check Route</span>
                        <ArrowRight className="w-3 h-3 text-[#0F766E]" />
                      </span>
                    </div>
                  </div>

                  {isAnchorForBar && renderEduSelectionActionBar()}
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Content Block 2: Official MEA Fees & Timelines (2x2 Grid from Homepage) */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Official MEA Guidelines
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
              Official MEA Fees &amp; Timelines
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {OFFICIAL_MEA_FEES_AND_TIMELINES.map((item, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-xl bg-[#F3F4F6] border border-slate-200 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-teal-100 flex items-center justify-center shadow-2xs shrink-0 mt-0.5">
                  {item.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-[#0A192F] font-display">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* NEW EDUCATIONAL ADDITION 3: DELHI SDM VS STATE HRD VS E-SANAD COMPARISON TABLE */}
        <ContentCard title="Delhi SDM vs. State HRD vs. e-Sanad — Which Route Should You Choose?">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Before submitting your original university degree, compare the 3
            official authentication channels recognized for MEA Apostille in
            India:
          </p>

          <ResponsiveComparisonTable
            className="mt-2"
            caption="Comparison of Delhi SDM, State HRD, and e-Sanad digital routes for Indian degree apostille"
            columns={[
              { header: "Feature" },
              { header: "Delhi SDM + MEA Route", headerClassName: "text-teal-300" },
              { header: "State HRD + MEA Route", headerClassName: "text-amber-300" },
              { header: "e-Sanad Digital Route" },
            ]}
            rows={[
              {
                id: "timeline",
                title: "Estimated Timeline",
                mobileSummary: "SDM: 2–3 days • HRD: 6–10+ days • e-Sanad: 7–15 days",
                cells: [
                  { content: "2–3 Working Days", className: "font-semibold text-emerald-800" },
                  { content: "6–10+ Working Days (depends on university verification)" },
                  { content: "7–15 Working Days (online repository response)" },
                ],
              },
              {
                id: "eligible",
                title: "Eligible Universities",
                mobileSummary: "All UGC/AICTE vs state-specific vs NAD/DigiLocker",
                cells: [
                  { content: "All UGC / AICTE / AIU recognized Indian universities & colleges" },
                  { content: "State & Central universities within that specific Indian state" },
                  { content: "Only boards/universities integrated with NAD / DigiLocker / e-Sanad" },
                ],
              },
              {
                id: "physical",
                title: "Physical Original Needed?",
                mobileSummary: "Physical degree for SDM/HRD • Digital PDF for e-Sanad",
                cells: [
                  { content: "Yes — physical original degree receives SDM seal + MEA sticker" },
                  { content: "Yes — physical original degree receives HRD stamp + MEA sticker" },
                  { content: "Digital PDF certificate verified online via e-Sanad portal" },
                ],
              },
              {
                id: "suited",
                title: "Best Suited For",
                mobileSummary: "Urgent EU/USA/UK vs Italy DOV HRD vs CBSE digital",
                cells: [
                  { content: "Most European work visas, USA, UK, Australia, Spain, Poland & urgent submissions" },
                  { content: "When foreign university (e.g., some Italian DOV / German admissions) explicitly demands State HRD" },
                  { content: "CBSE certificates & recent digital degrees already in government repository" },
                ],
              },
            ]}
          />
        </ContentCard>

        {/* 4. Content Block 3: Required Documents Checklist (Clean list with checkmarks) */}
        <ContentCard title="Required Documents Checklist">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {REQUIRED_DOCUMENTS_CHECKLIST.map((docItem, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F3F4F6] border border-slate-200 text-sm sm:text-base font-medium text-[#0A192F] leading-relaxed"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                <span>{docItem}</span>
              </li>
            ))}
          </ul>
        </ContentCard>

        {/* 4.5 Dedicated Lamination Removal & Document Preparation Proof Card */}
        <LaminationBeforeAfterCard
          onNavigate={onNavigate}
          variant="compact"
        />

        {/* NEW EDUCATIONAL ADDITION 4: 4-STEP DEGREE APOSTILLE WORKFLOW */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-2xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Step-by-Step Educational Workflow
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
              How Our 4-Step Degree Certificate Apostille Process Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {DEGREE_4_STEP_WORKFLOW.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-xl bg-[#F3F4F6] border border-slate-200/90 flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-lg bg-white border border-teal-100 flex items-center justify-center shadow-2xs shrink-0">
                      {item.icon}
                    </div>
                    <span className="text-[11px] font-bold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded border border-teal-100 shrink-0">
                      Step {item.step}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#0A192F] font-display leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* NEW EDUCATIONAL ADDITION 5: OFFICIAL DEGREE APOSTILLE SPECIMEN PROOF GALLERY */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-2xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Tap to Inspect Reference Proofs (2x Zoom)
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
              Official MEA Apostille Specimen on Educational Certificates
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Inspect how the Government of India MEA Hague Apostille sticker
              and SDM/HRD authentication seals are placed on the reverse side of
              an Indian degree certificate. Student details are masked for
              privacy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DEGREE_APOSTILLE_SPECIMENS.map((sample) => (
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
                    alt={`Fatima Global Degree Certificate Apostille - ${sample.title} (${sample.privacyLabel} preview)`}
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
                      Student Details Masked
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
                      className="text-sm sm:text-base font-bold text-[#0B2545] group-hover:text-teal-800 font-display leading-snug cursor-pointer"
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
                      <span>Inspect Stamp &amp; Sticker</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* NEW EDUCATIONAL ADDITION 6: WHY STUDENTS & UNIVERSITIES TRUST FATIMA GLOBAL ATTESTATION */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-2xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Safe Handling of Original University Certificates
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
              Why Graduates &amp; Professionals Choose Fatima Global Attestation
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {DEGREE_TRUST_FACTORS.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#F3F4F6] border border-slate-200 flex flex-col gap-2"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-teal-100 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-[#0A192F] font-display">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-gradient-to-br from-[#0A192F] via-[#0E2442] to-[#0D4A56] text-white p-4 sm:p-5 border border-teal-400/30">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-white/8 border border-white/15 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-teal-300">
                  <QrCode className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Verifiable MEA Serial &amp; QR</span>
                </div>
                <p className="text-[11px] text-slate-200 leading-snug">
                  Every apostilled degree carries an official MEA serial number
                  and QR code shared via scan before dispatch.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white/8 border border-white/15 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-teal-300">
                  <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Mayur Vihar Phase 1, New Delhi</span>
                </div>
                <p className="text-[11px] text-slate-200 leading-snug">
                  Direct submission coordination from Mayur Vihar Phase 1, New
                  Delhi – 110091 — close to MEA CPV Division &amp; RACs.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white/8 border border-white/15 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-teal-300">
                  <Lock className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>NRI &amp; Study Abroad Support</span>
                </div>
                <p className="text-[11px] text-slate-200 leading-snug">
                  Students already in Germany, Italy, UK, USA, or Canada can send
                  degrees via courier without visiting India.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Disclaimer Box (Match the style from homepage) */}
        <DisclaimerBox text="Fatima Global Attestation is a private assistance agency. We are not a government department or embassy. Government fees (₹50) and timelines apply. Our charges are separate for coordination and logistics." />

        {/* Standard Required Documents & HRD/MEA Working-Days Holiday Notice */}
        <RequiredDocumentsAndHolidayNotice
          variant="educational"
          contextLabel="Degree Certificate Apostille & HRD Attestation"
          onNavigate={onNavigate}
        />

        {/* 6. FAQs Section (Use the Accordion component) */}
        <FAQAccordion
          title="Frequently Asked Questions — Degree Certificate Apostille"
          items={DEGREE_APOSTILLE_FAQS}
        />

        {/* NEW EDUCATIONAL ADDITION 7: OFFICIAL PORTALS & INTERNAL LINKS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            {/* Official Government & University Portals */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-2xs h-full">
              <h2 className="text-base sm:text-lg font-bold text-[#0A192F] font-display">
                Official MEA &amp; e-Sanad Educational Verification Portals
              </h2>
              <ul className="space-y-2.5">
                {DEGREE_OFFICIAL_PORTALS.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F3F4F6] hover:bg-teal-50/70 border border-slate-200 hover:border-[#0F766E] transition-colors group"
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
          </div>

          <div className="lg:col-span-7">
            {/* Popular Study & Work Abroad Hague Destinations + Related Guides */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-2xs h-full">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm sm:text-base font-bold text-[#0A192F] font-display">
                    Degree Apostille by Study &amp; Work Destination Country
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
                  {POPULAR_STUDY_ABROAD_COUNTRIES.map((country) => (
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
                  Related Educational &amp; Attestation Guides
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {RELATED_EDUCATIONAL_GUIDES.map((item) => (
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
        </div>

        {/* PAN INDIA STATE HRD DIRECTORY (Internal SEO Links for "HRD Service in Lucknow", etc.) */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              PAN India State HRD &amp; University Verification Desk
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-display tracking-tight">
              State HRD Attestation Services by State &amp; Capital City
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Searching for <strong>HRD service in Lucknow</strong>, <strong>Bihar HRD in Patna</strong>, <strong>Maharashtra Mantralaya HRD in Mumbai</strong>, <strong>Kerala NORKA HRD</strong>, or <strong>Telangana GAD in Hyderabad</strong>? Select your state or capital city below for dedicated State Higher Education Department (HRD) and 2–3 day Delhi SDM routing guidance:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {[
              {
                label: "HRD Service in Lucknow (UP HRD)",
                sub: "AKTU, Lucknow Univ, BHU, AMU, CCSU",
                slug: "/locations/lucknow",
              },
              {
                label: "Uttar Pradesh State HRD Desk",
                sub: "Vidhan Bhawan Secretariat & SDM Route",
                slug: "/locations/uttar-pradesh",
              },
              {
                label: "HRD Service in Patna (Bihar HRD)",
                sub: "Vikash Bhawan • Patna, Magadh, LNMU",
                slug: "/locations/patna",
              },
              {
                label: "HRD Service in Mumbai (Mantralaya)",
                sub: "Mumbai Univ, SPPU Pune, Nagpur Univ",
                slug: "/locations/mumbai",
              },
              {
                label: "Kerala NORKA-Roots HRD Attestation",
                sub: "Kochi, Trivandrum, Kozhikode • KTU, MG Univ",
                slug: "/locations/kerala",
              },
              {
                label: "HRD Service in Hyderabad (Telangana GAD)",
                sub: "Osmania Univ, JNTUH, Kakatiya Univ",
                slug: "/locations/hyderabad",
              },
              {
                label: "HRD Service in Chennai (Tamil Nadu)",
                sub: "Fort St. George Secretariat • Anna Univ, Madras Univ",
                slug: "/locations/chennai",
              },
              {
                label: "HRD Service in Bangalore (Karnataka)",
                sub: "VTU Belagavi, Bangalore Univ, RGUHS",
                slug: "/locations/bangalore",
              },
              {
                label: "HRD Service in Chandigarh & Punjab",
                sub: "Panjab Univ, PTU, GNDU Amritsar, LPU",
                slug: "/locations/chandigarh",
              },
              {
                label: "HRD Service in Kolkata (Bikash Bhavan)",
                sub: "Calcutta Univ, Jadavpur Univ, MAKAUT",
                slug: "/locations/kolkata",
              },
              {
                label: "HRD Service in Jaipur (Rajasthan HRD)",
                sub: "Rajasthan Univ, RTU Kota, RUHS",
                slug: "/locations/jaipur",
              },
              {
                label: "HRD Service in Ahmedabad & Gujarat",
                sub: "Gandhinagar HRD • GTU, Gujarat Univ",
                slug: "/locations/ahmedabad",
              },
              {
                label: "HRD Service in Bhopal (MP HRD)",
                sub: "Vallabh Bhawan • RGPV, DAVV Indore",
                slug: "/locations/madhya-pradesh",
              },
              {
                label: "HRD Service in Srinagar & Kashmir",
                sub: "J&K Civil Secretariat • Kashmir Univ, Jammu Univ",
                slug: "/locations/kashmir",
              },
              {
                label: "HRD Service in Delhi NCR (DU / IP / JMI)",
                sub: "Delhi Higher Education Directorate & SDM",
                slug: "/locations/delhi",
              },
            ].map((item) => (
              <a
                key={item.slug}
                href={item.slug}
                onClick={(e) => handleLinkClick(e, item.slug)}
                className="p-3 rounded-xl bg-slate-50 hover:bg-teal-50/70 border border-slate-200 hover:border-[#0F766E] transition-colors flex flex-col justify-between gap-1 group"
              >
                <span className="text-xs sm:text-sm font-bold text-[#0A192F] group-hover:text-[#0F766E] font-display">
                  {item.label}
                </span>
                <span className="text-[11px] text-slate-600">{item.sub}</span>
              </a>
            ))}
          </div>
        </section>

        {/* 7. Clean Single Document WhatsApp CTA */}
        <div id="degree-whatsapp-cta" className="scroll-mt-24">
          <DocumentWhatsAppCTA
            documentName="Degree Certificate"
            documentCategory="educational"
            slug="/services/degree-certificate-apostille"
          />
        </div>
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
                <h3 className="text-sm sm:text-lg font-bold text-[#0B2545] font-display leading-snug mt-0.5">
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
                      alt={`Fatima Global Degree Certificate Apostille - Full-resolution inspection of ${selectedSpecimen.title} (${selectedSpecimen.privacyLabel})`}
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
                    <h4 className="font-bold text-[#0B2545] font-display text-sm sm:text-base">
                      Educational Verification Scope &amp; Route
                    </h4>
                    <p className="text-slate-600 leading-relaxed text-xs">
                      {selectedSpecimen.description}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2">
                    <span className="font-bold text-[#0B2545] text-[11px] uppercase tracking-wide block">
                      Stamps &amp; Features Shown:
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

                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
