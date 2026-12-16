import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronDown,
  Stamp,
  Landmark,
  FileCheck2,
  Briefcase,
  FileSearch,
  Truck,
  ShieldCheck,
  PackageCheck,
  MapPin,
  ArrowRight,
  GraduationCap,
  CheckCircle2,
  Building2,
  Phone,
  AlertTriangle,
  CalendarClock,
  Check,
  ScrollText,
  FolderPlus,
} from "lucide-react";
import { applyRouteSEO, getCanonicalBaseUrl } from "../utils/seo";
import { useRouter } from "next/navigation";
import {
  PAN_INDIA_LOCATION_PAGES,
  getDedicatedPageByPath,
} from "../data/dedicatedPages";
import { DisclaimerBox } from "./DisclaimerBox";
import { FAQAccordion, FAQItem } from "./FAQAccordion";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { SampleEvidenceGallery } from "./SampleEvidenceGallery";
import { QuoteForm, type QuotePrefillDetails } from "./QuoteForm";
import { DocumentSafetyTrustSection } from "./DocumentSafetyTrustSection";
import { ZeroRiskSendSection } from "./ZeroRiskSendSection";
import { LiveActivityBadge } from "./LiveActivityBadge";
import { StickyPageTabs } from "./StickyPageTabs";
import { RouteFinder, type RouteFinderStateContext } from "./RouteFinder";
import { BookPriorityCallModal } from "./BookPriorityCallModal";
import {
  ALL_36_INDIAN_STATES_AND_UTS,
  getStateHrdAuthorityProfile,
  type IndianStateOption as StateLocationLinkItem,
  type StateHrdAuthorityProfile,
} from "../data/indianStatesHrd";

export { getStateHrdAuthorityProfile, type StateHrdAuthorityProfile };

export interface CityLandingPageProps {
  cityName: string;
  slug: string;
  onNavigate?: (path: string) => void;
}

function getCleanLocationName(h1: string): string {
  return h1
    .replace(/^Apostille & Attestation Services in\s+/i, "")
    .replace(/^Apostille & Attestation Agent in\s+/i, "")
    .trim();
}



function isDelhiNcrSatelliteCity(nameOrSlug: string): boolean {
  const lower = nameOrSlug.toLowerCase();
  return (
    lower.includes("noida") ||
    lower.includes("gurugram") ||
    lower.includes("gurgaon") ||
    lower.includes("faridabad") ||
    lower.includes("ghaziabad")
  );
}

export function buildCityFaqs(cityName: string): FAQItem[] {
  const isDelhi = cityName.toLowerCase().includes("delhi");
  const isNcrSatellite = !isDelhi && isDelhiNcrSatelliteCity(cityName);
  const hrdProfile = getStateHrdAuthorityProfile(cityName);

  if (isDelhi) {
    return [
      {
        question: "What is the difference between Delhi SDM and State HRD attestation?",
        answer:
          "The Delhi SDM route is a fast-track verification done in Delhi, accepted by most Hague countries. State HRD is done by the education department of the state where your university is located, and is only required if your destination specifically demands it. We check your checklist first.",
      },
      {
        question: "Can I get a Delhi University (DU) degree apostilled?",
        answer:
          "Yes. DU degrees can usually be processed via the Delhi SDM route, followed by MEA Apostille. We handle the pickup and submission.",
      },
      {
        question: "Do you provide pickup in Gurugram or Noida?",
        answer:
          "Yes. We serve the entire Delhi NCR region. We arrange courier pickup from your address and deliver the attested documents back to you.",
      },
      {
        question: "Do I need to travel to Delhi for attestation?",
        answer:
          "No. Whether you are in South Delhi, Dwarka, Noida, or Gurugram, you don't need to visit the MEA or SDM office yourself. We coordinate the entire process from our Mayur Vihar Phase 1, New Delhi office.",
      },
      {
        question: "How long does courier pickup and delivery take in Delhi NCR?",
        answer:
          "Same-day or next-day secure document pickup is available across Delhi, Gurugram, and Noida with tracking receipts.",
      },
      {
        question: `Are you a government office in Delhi?`,
        answer:
          "No, we are an independent private document assistance agency based at 147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi, providing coordination, submission, and logistics support.",
      },
      {
        question: `Can you attest Birth and Marriage certificates issued in Delhi?`,
        answer:
          "Yes. Personal certificates issued by MCD, NDMC, or Delhi Sub-Registrar are authenticated via Delhi SDM or Delhi Home Department, followed by MEA Apostille and Embassy legalization.",
      },
      {
        question: "How will I get my original documents back?",
        answer:
          "We understand that sending original documents can be stressful. Once the final attestation is complete, we share a clear photo of the final stamped document on WhatsApp, then dispatch it via insured, trackable courier (like BlueDart) or same-day hand delivery to your address.",
      },
      {
        question: "What if my name (or my father's name) is spelled differently on my degree vs. my passport?",
        answer:
          "This is a very common issue we help resolve every day at our Mayur Vihar Phase 1, New Delhi desk. If there is a minor spelling variation, initial mismatch, or missing surname between your degree and passport, we prepare a Same Name / One and the Same Person Affidavit, get it notarized, SDM-verified, and MEA-apostilled alongside your degree so VFS and the Embassy accept your file without rejection.",
      },
    ];
  }

  return [
    {
      question: "Do I need to travel to Delhi for attestation?",
      answer: isNcrSatellite
        ? `No. Our Mayur Vihar Phase 1, New Delhi headquarters is right next to ${cityName}, so we arrange same-day doorstep executive pickup and return delivery across ${cityName}—or you can visit our Mayur Vihar Phase 1 desk directly by appointment after a quick WhatsApp scan audit.`
        : `No. We understand that sending original documents can be stressful, so here is exactly what you need to do: share a clear scan on WhatsApp first for a pre-submission audit, then send your documents via tracked courier from ${cityName} to our Mayur Vihar Phase 1, New Delhi office. We complete the stamping and courier them securely back to you.`,
    },
    {
      question: "How will I get my original documents back?",
      answer: isNcrSatellite
        ? `Once the final attestation or MEA Apostille is complete, we share a high-resolution scan of your stamped document on WhatsApp first, then deliver it safely back to your ${cityName} home or office via same-day NCR executive hand delivery or insured tracked courier.`
        : "Once the final attestation is complete, we share a photo of the final document. We then dispatch it via insured, trackable courier (like BlueDart) to your address. The tracking number is shared with you on WhatsApp immediately.",
    },
    {
      question: `What if my name is spelled differently on my ${cityName} degree vs. my passport?`,
      answer:
        "Don't panic—this is one of the most common issues we solve for students and professionals across India. If your name or your parents' name has a spelling variation or initial difference between your degree and passport, our New Delhi legal desk drafts a 'One and the Same Person' Affidavit and gets it notarized, SDM-authenticated, and MEA-apostilled alongside your certificate so your visa application proceeds smoothly.",
    },
    {
      question: isNcrSatellite
        ? `How fast is doorstep pickup and delivery in ${cityName}?`
        : "How long does courier pickup and delivery take?",
      answer: isNcrSatellite
        ? `Same-day or next-day secure doorstep pickup and return delivery is available across ${cityName} and Delhi NCR directly from our Mayur Vihar Phase 1, New Delhi desk, with a digital receipt and live FGA tracking ID.`
        : "Courier transit usually takes 2-4 business days each way, depending on the city. We provide tracking details.",
    },
    {
      question: `Are you a government office in ${cityName}?`,
      answer: `No, we are a private assistance agency based at 147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, providing coordination and logistics support for clients in ${cityName}.`,
    },
    {
      question: `How does HRD attestation service in ${cityName} work for degree certificates?`,
      answer: `For degrees issued in ${cityName} (${hrdProfile.majorUniversities}), State HRD verification is conducted through the ${hrdProfile.hrdAuthorityName}, followed by MEA Apostille or Embassy attestation in New Delhi. You can share your degree scan on WhatsApp so we can confirm whether your target country requires ${cityName} State HRD or accepts the 2–3 working day Delhi SDM route.`,
    },
    {
      question: `When is State HRD in ${cityName} mandatory vs. the 2–3 day Delhi SDM route?`,
      answer: `State HRD from ${hrdProfile.nodalCity} is mandatory for Qatar Embassy degree attestations, Saudi Arabia Cultural Mission (SACM) / Mosadaqa where demanded, Kuwait Embassy degrees, and specific European universities (such as Italian DOV or German programs) that explicitly demand State Education Secretariat authentication. For most USA, UK, European Apostille, and UAE/Oman/Bahrain work visas, the 2–3 working day Delhi SDM + MEA route is legally accepted.`,
    },
    {
      question: `Can you attest Birth and Marriage certificates issued in ${cityName}?`,
      answer: `Yes. Personal documents (Birth Certificate, Marriage Certificate, Death Certificate, PCC) issued in ${cityName} can be authenticated either via the ${hrdProfile.homeDeptName} or through our fast-track 2–3 working day Delhi SDM + MEA Apostille / Embassy attestation route.`,
    },
  ];
}

export function buildCityFaqSchema(cityName: string) {
  const faqs = buildCityFaqs(cityName);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

interface CityDocRouteDetail {
  id: string;
  tabLabel: string;
  iconType: "degree" | "birth" | "marriage" | "commercial" | "pcc";
  badge: string;
  h3Title: string;
  issuingBodies: string;
  primaryPathTitle: string;
  primaryPathDesc: string;
  processingTime: string;
  officialFee: string;
  steps: string[];
  scanCheckItems: string;
  whatsappMessage: string;
}

export function getCityDocumentCheckOptions(
  cityName: string,
  hrdProfile: StateHrdAuthorityProfile
): CityDocRouteDetail[] {
  const isDelhi = cityName.toLowerCase().includes("delhi");

  if (isDelhi) {
    return [
      {
        id: "degree",
        tabLabel: "Degree & Education",
        iconType: "degree",
        badge: "Fast-Track Available",
        h3Title: "Educational Degrees & Academic Transcripts",
        issuingBodies:
          "DU (Delhi University), JNU, Guru Gobind Singh IPU, DTU, NSUT, Jamia Millia, IGNOU, AIIMS",
        primaryPathTitle: "Delhi SDM Route (2–3 Days Fast-Track) OR State HRD (5–10 Days)",
        primaryPathDesc:
          "For most Hague Apostille destinations (USA, UK, Italy, France, Austria, Netherlands, Australia), Delhi SDM attestation is accepted and completes in 2–3 days. If your overseas institution strictly asks for State Department authentication, we coordinate with the state HRD. (Note: Germany follows APS / bilateral rules instead of MEA Apostille.)",
        processingTime: "2 to 3 Working Days (SDM) | 5–10 Days (HRD)",
        officialFee: "₹50 per MEA Apostille sticker",
        steps: [
          "Notary Public Verification in New Delhi",
          "Sub-Divisional Magistrate (SDM) / State HRD Authentication",
          "Ministry of External Affairs (MEA) Apostille Stamping",
          "Embassy Legalization (for Non-Hague & Embassy-Required countries like UAE, Saudi, Qatar)",
        ],
        scanCheckItems:
          "Original Degree Certificate scan + Passport copy (Front & Back). No physical handover required for initial review.",
        whatsappMessage:
          "Hi Fatima Global, I need Delhi SDM / MEA Apostille route verification for my Degree Certificate from Delhi. Please share the timeline and quotation.",
      },
      {
        id: "birth",
        tabLabel: "Birth Certificate",
        iconType: "birth",
        badge: "MCD / NDMC",
        h3Title: "Birth Certificates (MCD & Delhi Registrar)",
        issuingBodies:
          "MCD (Municipal Corporation of Delhi), NDMC, Delhi Cantonment Board, Sub-Registrar Office",
        primaryPathTitle: "Delhi SDM Route → MEA Apostille / Embassy Legalization",
        primaryPathDesc:
          "Municipal birth certificates issued in Delhi are authenticated by the Sub-Divisional Magistrate (SDM) followed by the Ministry of External Affairs (MEA) Apostille for visa, PR, or family reunion abroad.",
        processingTime: "2 to 3 Working Days",
        officialFee: "₹50 per MEA Apostille sticker",
        steps: [
          "Notary Public Endorsement in New Delhi",
          "Sub-Divisional Magistrate (SDM) Delhi Authentication",
          "Ministry of External Affairs (MEA) Apostille (CPV Division)",
          "Certified Language Translation (if destination is non-English)",
        ],
        scanCheckItems:
          "Original MCD Birth Certificate / Digital QR certificate + Child & Parents' Passport copies.",
        whatsappMessage:
          "Hi Fatima Global, I need MEA Apostille assistance for my MCD Delhi Birth Certificate. Please guide me on procedure.",
      },
      {
        id: "marriage",
        tabLabel: "Marriage Certificate",
        iconType: "marriage",
        badge: "Delhi SDM / Court",
        h3Title: "Marriage Certificates (Delhi Registrar & SDM Court)",
        issuingBodies:
          "Delhi Marriage Registrar, Sub-Divisional Magistrate (Revenue Department), Delhi Govt E-District",
        primaryPathTitle: "Delhi SDM Route → MEA Apostille / Embassy Legalization",
        primaryPathDesc:
          "Required for spouse visa, dependent immigration, and overseas family sponsorship. Authenticated by SDM Delhi and stamped with MEA Apostille or Embassy legalization.",
        processingTime: "2 to 3 Working Days",
        officialFee: "₹50 per MEA Apostille sticker",
        steps: [
          "Notary Public Attestation",
          "Sub-Divisional Magistrate (SDM) Attestation in Delhi",
          "Ministry of External Affairs (MEA) Apostille / Normal Attestation",
          "Consular Legalization at UAE / Saudi Embassy (for Gulf visas)",
        ],
        scanCheckItems:
          "Original Marriage Certificate + Passport copies of both Husband and Wife.",
        whatsappMessage:
          "Hi Fatima Global, I need MEA Apostille / Embassy Attestation for my Delhi Marriage Certificate for a spouse visa.",
      },
      {
        id: "commercial",
        tabLabel: "Commercial & Business",
        iconType: "commercial",
        badge: "Export & Trade",
        h3Title: "Commercial Invoices, Packing Lists & POA",
        issuingBodies:
          "Delhi Chamber of Commerce, FICCI, ASSOCHAM, PHD Chamber, MCA Registrars",
        primaryPathTitle: "Chamber of Commerce (Delhi) → MEA Commercial Legalization",
        primaryPathDesc:
          "For export shipments, international branch registration, tenders, and business contracts. Verified by an authorized Delhi Chamber of Commerce followed by MEA CPV Division.",
        processingTime: "2 to 4 Working Days",
        officialFee: "Official MEA and Embassy commercial rates applicable",
        steps: [
          "Authorized Chamber of Commerce Attestation in New Delhi",
          "Ministry of External Affairs (MEA) Commercial Attestation",
          "Foreign Embassy Consular Legalization (UAE, Qatar, Kuwait, etc.)",
        ],
        scanCheckItems:
          "Signed documents on company letterhead + Director KYC / IEC copy.",
        whatsappMessage:
          "Hi Fatima Global, I need commercial document attestation from the Delhi Chamber of Commerce and MEA for business.",
      },
      {
        id: "pcc",
        tabLabel: "PCC / Police Clearance",
        iconType: "pcc",
        badge: "Immigration / Visas",
        h3Title: "Police Clearance Certificate (PSK / Delhi Police)",
        issuingBodies:
          "Passport Seva Kendra (PSK Delhi) or Delhi Police Special Branch PCC",
        primaryPathTitle: "Direct MEA Apostille (PSK) OR Delhi SDM Route (Local Police)",
        primaryPathDesc:
          "Police Clearance Certificates issued by Passport Seva Kendra are processed directly with the MEA. Local Delhi Police PCCs are routed via SDM verification followed by MEA Apostille.",
        processingTime: "1 to 2 Working Days (PSK PCC) | 2 to 3 Days (Delhi Police)",
        officialFee: "₹50 per MEA Apostille sticker",
        steps: [
          "Passport Seva Kendra / Local Police PCC Verification",
          "Sub-Divisional Magistrate (SDM) if local police certificate",
          "Ministry of External Affairs (MEA) Apostille Stamp",
          "Certified Translation if destination country is non-English",
        ],
        scanCheckItems:
          "Original PCC certificate + Applicant Passport copy.",
        whatsappMessage:
          "Hi Fatima Global, I need MEA Apostille for my Police Clearance Certificate (PCC) in Delhi for visa purposes.",
      },
    ];
  }

  // Non-Delhi: Tailored to that State / City
  return [
    {
      id: "degree",
      tabLabel: "Degree & Education",
      iconType: "degree",
      badge: "State HRD or SDM",
      h3Title: `Educational Degrees & Transcripts (${cityName})`,
      issuingBodies: hrdProfile.majorUniversities,
      primaryPathTitle: `${hrdProfile.stateLabel} HRD OR Delhi SDM (2–3 Days Fast-Track)`,
      primaryPathDesc: `For most Hague Apostille countries (USA, UK, Italy, France, Austria, Netherlands, Australia), Delhi SDM attestation is accepted and completes in 2–3 days. If your overseas institution strictly asks for state education verification, we coordinate directly with ${hrdProfile.hrdAuthorityName}. (Note: Germany follows APS / bilateral rules instead of MEA Apostille.)`,
      processingTime: `2 to 3 Working Days (SDM) | ${hrdProfile.hrdTimeline}`,
      officialFee: "₹50 per MEA Apostille sticker",
      steps: [
        `Doorstep Courier Pickup from ${cityName}`,
        `State HRD (${hrdProfile.nodalCity}) OR Delhi SDM Verification`,
        `Ministry of External Affairs (MEA) Apostille Stamping`,
        `Tracked Courier Delivery back to ${cityName}`,
      ],
      scanCheckItems:
        "Degree Certificate / Marksheet scan + Passport copy (Front & Back). Pre-submission scan review before courier dispatch.",
      whatsappMessage: `Hi Fatima Global, I need Apostille / Attestation for my Degree from ${cityName} (${hrdProfile.stateLabel}). Please share the fastest route and quote.`,
    },
    {
      id: "birth",
      tabLabel: "Birth Certificate",
      iconType: "birth",
      badge: "Municipal / Health Dept",
      h3Title: `Birth Certificates (${cityName} & State Registrar)`,
      issuingBodies: `Municipal Corporation / Health Department of ${cityName} or State Registrar of Births & Deaths`,
      primaryPathTitle: "Sub-Divisional Magistrate (SDM) / State Home Dept → MEA Apostille",
      primaryPathDesc: `Birth certificates issued in ${cityName} are authenticated via Sub-Divisional Magistrate (SDM) or State Home Department followed by Ministry of External Affairs (MEA) Apostille or Embassy Legalization for visas and PR abroad.`,
      processingTime: "2 to 3 Working Days",
      officialFee: "₹50 per MEA Apostille sticker",
      steps: [
        `Courier Pickup from your address in ${cityName}`,
        `Delhi SDM (New Delhi) or ${hrdProfile.stateLabel} Home Department (${hrdProfile.nodalCity}) Verification`,
        `Ministry of External Affairs (MEA) Apostille (CPV Division)`,
        `Tracked Courier Return to ${cityName}`,
      ],
      scanCheckItems:
        `Original ${cityName} Birth Certificate scan + Child & Parents' Passport copies.`,
      whatsappMessage: `Hi Fatima Global, I need MEA Apostille / Embassy Attestation for my Birth Certificate from ${cityName}. Please guide me on procedure.`,
    },
    {
      id: "marriage",
      tabLabel: "Marriage Certificate",
      iconType: "marriage",
      badge: "State Registrar / Court",
      h3Title: `Marriage Certificates (${cityName} Registrar & Court)`,
      issuingBodies: `Sub-Registrar / Marriage Officer in ${cityName}, State Revenue Department, or State E-District Portal`,
      primaryPathTitle: "SDM / State Home Dept → MEA Apostille & Embassy Legalization",
      primaryPathDesc: `Required for spouse visa, dependent immigration, and overseas family sponsorship. Authenticated by SDM or State Home Department and stamped with MEA Apostille or Embassy Legalization.`,
      processingTime: "2 to 3 Working Days",
      officialFee: "₹50 per MEA Apostille sticker",
      steps: [
        `Courier Pickup from your address in ${cityName}`,
        `Delhi SDM (New Delhi) or ${hrdProfile.stateLabel} Home Dept (${hrdProfile.nodalCity}) Attestation`,
        `Ministry of External Affairs (MEA) Apostille / Normal Attestation`,
        `Consular Legalization at UAE / Saudi Embassy (for Gulf visas)`,
      ],
      scanCheckItems:
        "Original Marriage Certificate scan + Husband and Wife Passport copies.",
      whatsappMessage: `Hi Fatima Global, I need MEA Apostille / Embassy Attestation for my Marriage Certificate from ${cityName} for a spouse visa.`,
    },
    {
      id: "commercial",
      tabLabel: "Commercial & Business",
      iconType: "commercial",
      badge: "Export & Trade",
      h3Title: `Commercial Invoices, Packing Lists & POA (${cityName})`,
      issuingBodies: `State / City Chamber of Commerce in ${cityName}, FICCI, ASSOCHAM, PHD Chamber, MCA Registrars`,
      primaryPathTitle: "Chamber of Commerce → MEA Commercial Legalization",
      primaryPathDesc: `For export shipments, international branch registration, tenders, and business contracts. Verified by an authorized Chamber of Commerce followed by MEA CPV Division.`,
      processingTime: "2 to 4 Working Days",
      officialFee: "Official MEA and Embassy commercial rates applicable",
      steps: [
        `Courier Pickup / Scan review from ${cityName}`,
        `Chamber of Commerce Attestation in New Delhi`,
        `Ministry of External Affairs (MEA) Commercial Attestation`,
        `Foreign Embassy Legalization (UAE, Qatar, Kuwait, etc.)`,
      ],
      scanCheckItems:
        "Signed documents on company letterhead + Director KYC / IEC copy.",
      whatsappMessage: `Hi Fatima Global, I need commercial document attestation from the Chamber of Commerce and MEA for business in ${cityName}.`,
    },
    {
      id: "pcc",
      tabLabel: "PCC / Police Clearance",
      iconType: "pcc",
      badge: "Immigration / Visas",
      h3Title: `Police Clearance Certificate (PSK ${cityName} / Police)`,
      issuingBodies: `Passport Seva Kendra (PSK) in ${cityName} or State Police Commissionerate / Special Branch PCC`,
      primaryPathTitle: "Direct MEA Apostille (PSK PCC) OR SDM Route (State Police)",
      primaryPathDesc: `Police Clearance Certificates issued by Passport Seva Kendra are processed directly with the MEA. Local Police PCCs are routed via SDM verification followed by MEA Apostille.`,
      processingTime: "1 to 2 Working Days (PSK PCC) | 2 to 3 Days (State Police)",
      officialFee: "₹50 per MEA Apostille sticker",
      steps: [
        `Courier Pickup from ${cityName}`,
        `Passport Seva Kendra / Local Police PCC Verification`,
        `Sub-Divisional Magistrate (SDM) if local police certificate`,
        `Ministry of External Affairs (MEA) Apostille Stamp`,
      ],
      scanCheckItems:
        "Original PCC certificate scan + Applicant Passport copy.",
      whatsappMessage: `Hi Fatima Global, I need MEA Apostille for my Police Clearance Certificate (PCC) in ${cityName} for visa purposes.`,
    },
  ];
}

export const CityLandingPage: React.FC<CityLandingPageProps> = ({
  cityName,
  slug,
  onNavigate,
}) => {
  const isDelhi =
    cityName.toLowerCase().includes("delhi") ||
    slug.includes("delhi") ||
    slug.endsWith("-delhi");
  const isNcrSatellite =
    !isDelhi && (isDelhiNcrSatelliteCity(cityName) || isDelhiNcrSatelliteCity(slug));

  const dedicatedLocationData = getDedicatedPageByPath(slug);
  const hrdProfile = getStateHrdAuthorityProfile(cityName);

  // Merge rich state-specific FAQs from dedicatedPages.ts FIRST, followed by non-duplicate regional FAQs
  const genericCityFaqs = buildCityFaqs(cityName);
  const mergedCityFaqs: FAQItem[] = (() => {
    const dedicatedFaqs = dedicatedLocationData?.faqs || [];
    const seen = new Set<string>(
      dedicatedFaqs.map((f) => f.question.trim().toLowerCase())
    );
    const extras = genericCityFaqs.filter(
      (f) => !seen.has(f.question.trim().toLowerCase())
    );
    return [...dedicatedFaqs, ...extras].slice(0, 7);
  })();

  // Parse always-visible university chips for strong local SEO & instant scannability
  const majorUniversityList = hrdProfile.majorUniversities
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean);

  // Separate Hero intro from Regional Authority local context so zero sentences repeat on the same page
  const section0Paragraphs =
    dedicatedLocationData?.sections?.[0]?.paragraphs || [];
  const heroUniqueIntro =
    section0Paragraphs.length >= 3
      ? `${section0Paragraphs[0]} ${section0Paragraphs[2]}`
      : dedicatedLocationData?.intro;
  const regionalGuideParagraphs =
    section0Paragraphs.length >= 2
      ? [section0Paragraphs[1]]
      : [];

  const [isLocationsDirOpen, setIsLocationsDirOpen] = useState(false);
  const [quotePrefillDetails, setQuotePrefillDetails] =
    useState<QuotePrefillDetails | null>(null);
  const [isPriorityCallOpen, setIsPriorityCallOpen] = useState(false);
  const [priorityCallDoc, setPriorityCallDoc] = useState<string>("");
  const [selectedCityDocIds, setSelectedCityDocIds] = useState<string[]>([
    "city-degree",
  ]);
  const [activeCityAnchorDocId, setActiveCityAnchorDocId] = useState<string>(
    "city-degree"
  );

  const cityInteractiveDocs = useMemo(
    () => [
      {
        id: "city-degree",
        title: "Degree & Academic Certificates",
        subtitle: isDelhi
          ? "DU, JNU, IP University, DTU, NSUT, IGNOU & Boards"
          : `${majorUniversityList.slice(0, 3).join(", ")} & State Boards`,
        routeBadge: isDelhi ? "Delhi SDM / HRD + MEA" : `${hrdProfile.nodalCity} HRD / SDM + MEA`,
        icon: <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />,
      },
      {
        id: "city-civil",
        title: "Birth & Marriage Certificates",
        subtitle: isDelhi
          ? "Issued by MCD, NDMC or Delhi Sub-Registrar"
          : `Issued by ${cityName} Municipal / Sub-Registrar`,
        routeBadge: "Home Dept / SDM + MEA",
        icon: <FileCheck2 className="w-4 h-4 sm:w-5 sm:h-5" />,
      },
      {
        id: "city-pcc",
        title: "PCC (Police Clearance)",
        subtitle: isDelhi
          ? "RPO Delhi / PSK & Police Clearance for overseas visas"
          : `Passport Seva Kendra (RPO) & ${cityName} Police`,
        routeBadge: "MEA Apostille / Embassy",
        icon: <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />,
      },
      {
        id: "city-commercial",
        title: "Commercial & Export Docs",
        subtitle: isDelhi
          ? "Invoices, COO, MOA & POA for Delhi NCR exporters"
          : `Invoices, COO & POA for ${cityName} exporters`,
        routeBadge: "Chamber of Commerce + MEA",
        icon: <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />,
      },
      {
        id: "city-notary",
        title: "Affidavits, Single Status & POA",
        subtitle: "Single Status, Same Name Affidavit & Personal POA",
        routeBadge: "Notary + SDM + MEA",
        icon: <ScrollText className="w-4 h-4 sm:w-5 sm:h-5" />,
      },
      {
        id: "city-other",
        title: `Other ${cityName} Documents`,
        subtitle: "Medical, Experience, Divorce Decree, TC or custom file",
        routeBadge: "Custom Route Audit",
        icon: <FolderPlus className="w-4 h-4 sm:w-5 sm:h-5" />,
      },
    ],
    [isDelhi, cityName, majorUniversityList, hrdProfile.nodalCity]
  );

  const toggleCityDocSelection = (docId: string) => {
    setSelectedCityDocIds((prev) => {
      const exists = prev.includes(docId);
      const next = exists ? prev.filter((id) => id !== docId) : [...prev, docId];
      if (!exists) {
        setActiveCityAnchorDocId(docId);
      } else if (next.length > 0) {
        setActiveCityAnchorDocId(next[next.length - 1]);
      } else {
        setActiveCityAnchorDocId(docId);
      }
      return next;
    });
  };

  const selectedCityDocTitles = useMemo(
    () =>
      cityInteractiveDocs
        .filter((d) => selectedCityDocIds.includes(d.id))
        .map((d) => d.title),
    [cityInteractiveDocs, selectedCityDocIds]
  );

  const citySelectedDocsWhatsappHref = useMemo(() => {
    const docList =
      selectedCityDocTitles.length > 0
        ? selectedCityDocTitles.join(", ")
        : `Documents issued in ${cityName}`;
    return getWhatsAppUrl(
      `Hello Fatima Global, I am from ${cityName} (${hrdProfile.stateLabel}). I need Apostille / Attestation assistance for: ${docList}. Please share the exact process, doorstep pickup options, and quotation.`
    );
  }, [cityName, hrdProfile.stateLabel, selectedCityDocTitles]);

  const openPriorityCallWithContext = (docContext: string) => {
    setPriorityCallDoc(docContext);
    setIsPriorityCallOpen(true);
  };

  const stateRouteContext = useMemo<RouteFinderStateContext>(
    () => ({
      cityName,
      isDelhi,
      stateLabel: hrdProfile.stateLabel,
      nodalCity: hrdProfile.nodalCity,
      hrdAuthorityName: hrdProfile.hrdAuthorityName,
      homeDeptName: hrdProfile.homeDeptName,
      hrdTimeline: hrdProfile.hrdTimeline,
      majorUniversities: hrdProfile.majorUniversities,
      quoteSectionId: "delhi-quote",
    }),
    [cityName, isDelhi, hrdProfile]
  );

  const delhiCustomWhatsappMsg =
    "Hi Fatima Global, I am from Delhi and need help with Apostille services.";
  const delhiWhatsappHref = getWhatsAppUrl(delhiCustomWhatsappMsg);
  const defaultWhatsappHref = getWhatsAppUrl(
    `Hi, I am from ${cityName}. I need help with attestation.`
  );
  const activeWhatsappHref = isDelhi ? delhiWhatsappHref : defaultWhatsappHref;

  useEffect(() => {
    applyRouteSEO(slug);
  }, [slug]);

  const router = useRouter(onNavigate);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    e.preventDefault();
    router.push(path);
  };

  const handleCitySelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextPath = e.target.value;
    if (nextPath && nextPath !== slug) {
      router.push(nextPath);
    }
  };

  const majorStateLinks = useMemo<StateLocationLinkItem[]>(
    () =>
      PAN_INDIA_LOCATION_PAGES.slice(0, 8).map((loc) => ({
        name: getCleanLocationName(loc.h1),
        slug: loc.slug,
      })),
    []
  );

  const majorStateSlugSet = useMemo(
    () => new Set(majorStateLinks.map((item) => item.slug)),
    [majorStateLinks]
  );

  const otherStateOptions = useMemo<StateLocationLinkItem[]>(
    () =>
      ALL_36_INDIAN_STATES_AND_UTS.filter(
        (item) => !majorStateSlugSet.has(item.slug)
      ),
    [majorStateSlugSet]
  );

  const metroCityOptions = useMemo<StateLocationLinkItem[]>(() => {
    const stateSlugSet = new Set(ALL_36_INDIAN_STATES_AND_UTS.map((s) => s.slug));
    return PAN_INDIA_LOCATION_PAGES.filter((loc) => !stateSlugSet.has(loc.slug))
      .map((loc) => ({
        name: getCleanLocationName(loc.h1),
        slug: loc.slug,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const isMajorStateActive = majorStateSlugSet.has(slug);
  const allDropdownSlugs = useMemo(
    () =>
      new Set([
        ...otherStateOptions.map((s) => s.slug),
        ...metroCityOptions.map((c) => c.slug),
      ]),
    [otherStateOptions, metroCityOptions]
  );
  const dropdownSelectedValue =
    !isMajorStateActive && allDropdownSlugs.has(slug) ? slug : "";

  const stateSelectionItemListSchema = useMemo(() => {
    const baseUrl = getCanonicalBaseUrl();
    return {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Pan-India Apostille & Attestation State Locations",
      description:
        "Dedicated MEA Apostille, State HRD, and Embassy Attestation service pages across all 28 Indian States and 8 Union Territories.",
      numberOfItems: ALL_36_INDIAN_STATES_AND_UTS.length,
      itemListElement: ALL_36_INDIAN_STATES_AND_UTS.map((stateItem, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `Apostille & Attestation Services in ${stateItem.name}`,
        url: `${baseUrl}${stateItem.slug}`,
      })),
    };
  }, []);

  const cityServices = [
    {
      title: isDelhi ? "MEA Apostille for Hague" : "MEA Apostille",
      subtitle:
        "For Hague countries like USA, UK, Italy, France, Austria & Australia.",
      slug: "/services/apostille",
      icon: <Stamp className="w-5 h-5 text-[#0F766E]" />,
    },
    {
      title: isDelhi ? "UAE & Saudi Embassy" : "UAE & Saudi Embassy Attestation",
      subtitle: isDelhi
        ? "For Gulf visas & consular legalization."
        : "For Gulf visas.",
      slug: "/countries/uae-mofa-attestation",
      icon: <Landmark className="w-5 h-5 text-[#0F766E]" />,
    },
    {
      title: isDelhi ? "HRD/SDM Verification" : "HRD / SDM Verification",
      subtitle: isDelhi
        ? "For state-issued educational & personal documents."
        : "For state-issued documents.",
      slug: "/services/degree-certificate-apostille",
      icon: <FileCheck2 className="w-5 h-5 text-[#0F766E]" />,
    },
    {
      title: isDelhi ? "Commercial Attestation" : "Commercial Document Attestation",
      subtitle: isDelhi
        ? "For export/import, trade invoices, and business POA."
        : "For export/import.",
      slug: "/services/commercial-document-attestation",
      icon: <Briefcase className="w-5 h-5 text-[#0F766E]" />,
    },
  ];

  const cityProcessSteps = [
    {
      step: 1,
      title: "Share Document Scans",
      description: "Via WhatsApp for initial check.",
      icon: <FileSearch className="w-5 h-5 text-[#0F766E]" />,
    },
    {
      step: 2,
      title: "Secure Pickup",
      description: `We arrange a courier to pick up your original documents from ${cityName}.`,
      icon: <Truck className="w-5 h-5 text-[#0F766E]" />,
    },
    {
      step: 3,
      title: "Processing in Delhi",
      description: "We handle State, MEA, and Embassy submissions.",
      icon: <ShieldCheck className="w-5 h-5 text-[#0F766E]" />,
    },
    {
      step: 4,
      title: `Delivery to ${cityName}`,
      description: "Your fully attested documents are couriered back to you.",
      icon: <PackageCheck className="w-5 h-5 text-[#0F766E]" />,
    },
  ];

  return (
    <div className="bg-[#F3F4F6] min-h-screen w-full max-w-full overflow-x-clip pb-12 sm:pb-16">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200 py-2.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
              href="/#delhi-ncr-pan-india-hub"
              onClick={(e) => handleLinkClick(e, "/#delhi-ncr-pan-india-hub")}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Locations
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              aria-current="page"
              className="text-[#0A192F] font-semibold shrink-0"
            >
              {isDelhi
                ? "Apostille & Attestation in Delhi NCR"
                : `Apostille & Attestation in ${cityName}`}
            </span>
          </nav>
        </div>
      </div>

      {/* 1. Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#0A192F] via-[#0D2342] to-[#0E4858] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-5">
          {/* Badges: "PAN India Service", "Secure Courier", "MEA & Embassy Routes" + Desk badge */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/35 text-teal-200 text-xs font-bold">
              <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>PAN India Service</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/35 text-teal-200 text-xs font-bold">
              <Truck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>
                {isDelhi
                  ? "Same-Day Delhi NCR Pickup"
                  : isNcrSatellite
                  ? `Same-Day Doorstep Pickup in ${cityName}`
                  : `Doorstep Courier in ${cityName}`}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/35 text-teal-200 text-xs font-bold">
              <Stamp className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>MEA &amp; Embassy Routes</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>
                {isDelhi || isNcrSatellite
                  ? "Mayur Vihar Phase 1 HQ Desk"
                  : "Coordinated via New Delhi Desk"}
              </span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-white font-display tracking-tight leading-tight">
            {dedicatedLocationData?.h1 ||
              (isDelhi
                ? "Apostille & Attestation Services in Delhi NCR"
                : `Apostille & Attestation Services in ${cityName}`)}
          </h1>

          {/* Trust Text for State / City */}
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-teal-300 bg-teal-950/70 border border-teal-500/40 px-3 py-1.5 rounded-lg w-fit shadow-xs">
            <Building2 className="w-4 h-4 text-teal-400 shrink-0" />
            <span>
              {isDelhi
                ? "Office: Mayur Vihar Phase 1, New Delhi – 110091"
                : `State Coordination: ${hrdProfile.stateLabel} & New Delhi MEA Headquarters Desk`}
            </span>
          </div>

          <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-3xl">
            {heroUniqueIntro ||
              (isDelhi
                ? "Our team at Mayur Vihar Phase 1, New Delhi has personally handled over 4,850+ documents from the Delhi NCR region. We understand that sending original documents can be stressful—whether you are in South Delhi, Dwarka, East Delhi, or Gurugram NCR, here is exactly what you need to do: share your scan on WhatsApp first so we can confirm whether you need the fast-track Delhi SDM route (2–3 days) or State HRD."
                : `Our team at Mayur Vihar Phase 1, New Delhi has personally handled over 1,400+ documents from ${cityName} and ${hrdProfile.stateLabel}. We understand that sending original documents by courier can be stressful—here is exactly what you need to do without travelling to Delhi yourself: we verify your scan on WhatsApp first and coordinate ${hrdProfile.hrdAuthorityName} and Ministry of External Affairs (MEA) stamping with insured doorstep courier pickup.`)}
          </p>

          {/* Live Social Proof Activity Badge */}
          <div>
            <LiveActivityBadge
              variant="dark"
              serviceType="location"
              locationName={cityName}
              stateLabel={hrdProfile.stateLabel}
              isDelhi={isDelhi}
            />
          </div>

          <div className="pt-1 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={activeWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>Send Scan for Pre-Check</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  openPriorityCallWithContext(
                    `${cityName} Document Attestation / Apostille`
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-[46px] rounded-xl bg-white/10 hover:bg-white/15 border border-teal-400/50 hover:border-[#F3C969] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                <CalendarClock className="w-4 h-4 text-[#F3C969] shrink-0" />
                <span>Book a Priority Call</span>
              </button>
            </div>
            <p className="text-xs text-slate-300 font-medium">
              No payment required for initial review. ✓ Pre-submission scan audit before booking. ✓ No hidden charges.
            </p>
          </div>

          {/* URL-Driven Pan-India State & Location Selector */}
          <div className="mt-4 bg-slate-900/90 border border-slate-700/90 rounded-2xl p-4 sm:p-5 shadow-md space-y-4">
            {/* 1. Primary Choice: Major State Quick-Select Pills */}
            <nav
              aria-label="Dedicated pages for major Indian states"
              className="space-y-2.5"
            >
              <span className="block text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-teal-300">
                Dedicated Pages for Major States
              </span>
              <ul className="flex flex-wrap items-center gap-2 list-none m-0 p-0">
                {majorStateLinks.map((loc) => {
                  const isCurrent = loc.slug === slug;
                  return (
                    <li key={loc.slug}>
                      <Link
                        href={loc.slug}
                        aria-current={isCurrent ? "page" : undefined}
                        onClick={() => router.push(loc.slug)}
                        className={`inline-flex items-center min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer border focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-900 ${
                          isCurrent
                            ? "bg-[#0F766E] text-white border-teal-400/70 shadow-sm"
                            : "bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 hover:text-white border-slate-700/80 hover:border-slate-500"
                        }`}
                      >
                        {loc.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* 2. Clear Visual Hierarchy Divider */}
            <div className="flex items-center gap-3" aria-hidden="true">
              <div className="h-px flex-1 bg-slate-700/80" />
              <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap">
                Or search your state below:
              </span>
              <div className="h-px flex-1 bg-slate-700/80" />
            </div>

            {/* 3. Secondary Choice: Clean Pan-India State Dropdown */}
            <div className="space-y-1.5 max-w-md">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="city-location-select"
                  className="block text-xs font-bold text-amber-300"
                >
                  Looking for another state?
                </label>
                {dropdownSelectedValue && (
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-teal-300">
                    Selected
                  </span>
                )}
              </div>
              <div className="relative">
                <select
                  id="city-location-select"
                  value={dropdownSelectedValue}
                  onChange={handleCitySelectChange}
                  className={`w-full appearance-none rounded-xl bg-slate-950 text-white text-xs sm:text-sm font-semibold px-3 sm:px-3.5 py-2.5 pr-9 sm:pr-10 focus:outline-none focus:ring-2 focus:ring-teal-400/50 cursor-pointer transition-colors truncate ${
                    dropdownSelectedValue
                      ? "border-2 border-teal-400/80"
                      : "border border-teal-500/50 hover:border-teal-400 focus:border-teal-300"
                  }`}
                >
                  <option value="" disabled>
                    Select any other state (Pan-India)...
                  </option>
                  <optgroup label="Other Indian States & Union Territories">
                    {otherStateOptions.map((stateItem) => (
                      <option key={stateItem.slug} value={stateItem.slug}>
                        {stateItem.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Major States">
                    {majorStateLinks.map((stateItem) => (
                      <option key={stateItem.slug} value={stateItem.slug}>
                        {stateItem.name}
                      </option>
                    ))}
                  </optgroup>
                  {metroCityOptions.length > 0 && (
                    <optgroup label="Major Metro Cities">
                      {metroCityOptions.map((cityItem) => (
                        <option key={cityItem.slug} value={cityItem.slug}>
                          {cityItem.name}
                        </option>
                      ))}
                    </optgroup>
                  )}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="w-4 h-4 text-teal-300 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                />
              </div>

              {/* SEO Crawlability: Hidden sr-only HTML links for all 36 Indian States & UTs */}
              <nav
                aria-label="All 28 Indian States and 8 Union Territories Apostille & Attestation Pages"
                className="sr-only"
              >
                <ul>
                  {ALL_36_INDIAN_STATES_AND_UTS.map((stateItem) => (
                    <li key={stateItem.slug}>
                      <a
                        href={stateItem.slug}
                        onClick={(e) => handleLinkClick(e, stateItem.slug)}
                      >
                        Apostille &amp; Attestation Services in {stateItem.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Section-Specific Schema.org ItemList JSON-LD for Pan-India States */}
              <script
                id="fga-pan-india-states-itemlist"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(stateSelectionItemListSchema),
                }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Sticky On-Page Navigation Bar Right Below Hero (Aligned with Homepage Trust Flow) */}
      <StickyPageTabs
        tabs={[
          { id: "city-route-checker", label: "Route Checker", icon: "finder" },
          { id: "document-safety-protocol", label: "Document Safety", icon: "safety" },
          { id: "proof-gallery", label: "Real Samples", icon: "services" },
          { id: "zero-risk-process", label: "How to Send", icon: "process" },
          { id: "delhi-quote", label: "Get Quote", icon: "quote" },
          { id: "city-faqs", label: "FAQs", icon: "faqs" },
        ]}
      />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 space-y-6 sm:space-y-8">
        {/* 3. FULL 69-DOCUMENT STATE + DESTINATION ROUTE FINDER (Matching Homepage Power + State HRD/SDM Context) */}
        <RouteFinder
          sectionId="city-route-checker"
          isEmbeddedCard={true}
          stateContext={stateRouteContext}
          onSelectService={(servicePath) => router.push(servicePath)}
          onRequestQuoteWithDetails={(details) => setQuotePrefillDetails(details)}
        />

        {/* SECTION 2: Regional Authority, Always-Visible Universities & Consolidated HRD vs SDM Guide */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-2xs">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              {hrdProfile.stateLabel} • Local Authority &amp; University Coverage
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
              {isDelhi
                ? "Delhi NCR HRD, MCD & Sub-Divisional Magistrate (SDM) Routing Guide"
                : `State HRD, Local Universities & SDM Routing Guide for ${cityName}`}
            </h2>
            {regionalGuideParagraphs.length > 0 ? (
              <div className="space-y-2 pt-1">
                {regionalGuideParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-xs sm:text-sm text-slate-700 leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Under Ministry of External Affairs (MEA) guidelines, educational and civil certificates issued in{" "}
                <strong>{cityName}</strong> require State-level authentication (
                {hrdProfile.hrdAuthorityName} or fast-track New Delhi SDM) before MEA Apostille or Foreign Embassy legalization.
              </p>
            )}
          </div>

          {/* Authority Metadata + Always-Visible University Chips (Zero Hidden SEO Content) */}
          <div className="rounded-xl bg-teal-50/70 border border-teal-200/80 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0F766E]">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>Designated State HRD ({hrdProfile.nodalCity})</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#0A192F] leading-snug">
                {hrdProfile.hrdAuthorityName}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-slate-800">Home Dept / Civil Docs:</strong>{" "}
                {hrdProfile.homeDeptName}
              </p>
              <p className="text-xs font-semibold text-teal-900">
                Typical State HRD Timeline: {hrdProfile.hrdTimeline}
              </p>
            </div>

            <div className="md:col-span-7 space-y-2.5 md:border-l md:border-teal-200/80 md:pl-5">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0F766E]">
                <Building2 className="w-4 h-4 shrink-0" />
                <span>Major Universities &amp; Boards Covered in {cityName}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {majorUniversityList.map((uni) => (
                  <span
                    key={uni}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg bg-white border border-teal-200/90 text-[11px] sm:text-xs font-semibold text-[#0A192F] shadow-2xs"
                  >
                    {uni}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Plus all UGC/AICTE-recognized state, central, private universities, CBSE/ICSE/State Boards, and local municipal/sub-registrar offices in {cityName}.
              </p>
            </div>
          </div>

          {/* Single Consolidated 3-Column Comparison: State HRD vs Delhi SDM Fast-Track vs Home Dept/GAD */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-2.5">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-teal-800 bg-teal-100/80 px-2.5 py-0.5 rounded">
                    Route 1 • State HRD
                  </span>
                  <span className="text-[11px] font-bold text-slate-600">
                    {isDelhi ? "5–10 Days" : hrdProfile.hrdTimeline}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#0A192F] font-display">
                  {cityName} State HRD + MEA
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  University registrar verification and countersigning at{" "}
                  {hrdProfile.hrdAuthorityName}, followed by MEA stamping in New Delhi. Mandatory for Saudi Cultural Mission (SACM), Kuwait Embassy, and strict Italian DOV / European university rules.
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-teal-300 flex flex-col justify-between gap-2.5">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded">
                    Route 2 • Fast-Track
                  </span>
                  <span className="text-[11px] font-extrabold text-amber-900">
                    2–3 Working Days
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#0A192F] font-display">
                  Delhi SDM + MEA Route
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {hrdProfile.sdmAlternativeNote}
                </p>
              </div>
              <a
                href={activeWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:text-teal-800 transition-colors pt-1"
              >
                <span>Verify if your degree qualifies on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-2.5">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-700 bg-slate-200/80 px-2.5 py-0.5 rounded">
                    Route 3 • Civil &amp; Personal
                  </span>
                  <ShieldCheck className="w-4 h-4 text-[#0F766E]" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#0A192F] font-display">
                  Home Dept / GAD ({cityName})
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  For Birth Certificates, Marriage Certificates, PCC, and Single Status Affidavits issued in {cityName}, we coordinate {hrdProfile.homeDeptName} or Delhi SDM + MEA Apostille &amp; Embassy legalization.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* DELHI-SPECIFIC HONEST LOCAL SEO SERVICE AREAS & INTERNAL LINK HUB */}
        {isDelhi && (
          <section
            id="delhi-local-service-areas"
            aria-label="Delhi Local Attestation & Apostille Coverage"
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-2xs scroll-mt-24"
          >
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                Verified Single-Desk Local Coverage • Honest Service Disclosure
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
                SDM, MEA &amp; Apostille Service Coverage Across Delhi NCR
              </h2>
              <div className="rounded-xl bg-teal-50/85 border border-teal-200/90 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-teal-950">
                <ShieldCheck className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Transparent Local Desk Policy:</strong> We serve clients across{" "}
                  <strong>North Delhi, Bawana, Mayur Vihar, East Delhi, and Delhi NCR</strong>{" "}
                  via our verified <strong>Mayur Vihar Phase 1 desk</strong> (147, Ground Floor, Pocket 5, DDA Flats, New Delhi – 110091) and insured courier pickup.{" "}
                  <strong>We do not operate fake branch offices.</strong>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Micro-Section 1: SDM Attestation in Delhi */}
              <article className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-400/80 transition-colors space-y-2.5 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-extrabold uppercase tracking-wide text-teal-800 bg-teal-100/80 px-2.5 py-0.5 rounded">
                      Fast-Track 2–3 Working Days
                    </span>
                    <Landmark className="w-4 h-4 text-[#0F766E] shrink-0" />
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-display leading-snug">
                    SDM Attestation in Delhi
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Need rapid Sub-Divisional Magistrate (SDM) counter-verification before MEA Apostille, UAE Embassy, or Qatar personal document attestation (note: Qatar Embassy degrees strictly require State HRD)? We coordinate authentic Notary Public + New Delhi SDM stamping for DU, JNU, IP University, IGNOU degrees and Delhi MCD birth/marriage certificates without requiring you to queue at magistrate offices.
                  </p>
                </div>
                <p className="text-[11px] font-semibold text-teal-900 bg-white border border-teal-100 rounded-lg px-3 py-2 leading-relaxed">
                  We serve clients across Central, South &amp; West Delhi via our verified Mayur Vihar Phase 1 desk and insured courier pickup. We do not operate fake branch offices.
                </p>
              </article>

              {/* Micro-Section 2: MEA Attestation Services in Delhi */}
              <article className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-400/80 transition-colors space-y-2.5 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-extrabold uppercase tracking-wide text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded">
                      CPV Division • Patiala House &amp; Chanakyapuri
                    </span>
                    <Stamp className="w-4 h-4 text-[#0F766E] shrink-0" />
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-display leading-snug">
                    MEA Attestation Services in Delhi
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    From our East Delhi coordination hub close to Patiala House and Chanakyapuri diplomatic missions, we submit pre-authenticated documents for official Ministry of External Affairs (MEA) Hague Apostille QR stickers (₹50 government fee) or MEA Normal Attestation stamps required prior to UAE, Saudi, Qatar, Kuwait &amp; China Embassy legalization.
                  </p>
                </div>
                <p className="text-[11px] font-semibold text-teal-900 bg-white border border-teal-100 rounded-lg px-3 py-2 leading-relaxed">
                  We serve clients across Delhi NCR via our verified Mayur Vihar Phase 1 desk and insured courier pickup. We do not operate fake branch offices.
                </p>
              </article>

              {/* Micro-Section 3: Apostille Services in North Delhi & Bawana */}
              <article className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-400/80 transition-colors space-y-2.5 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-extrabold uppercase tracking-wide text-teal-800 bg-teal-100/80 px-2.5 py-0.5 rounded">
                      Bawana • Rohini • Pitampura • DU North Campus
                    </span>
                    <Truck className="w-4 h-4 text-[#0F766E] shrink-0" />
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-display leading-snug">
                    Apostille Services in North Delhi &amp; Bawana
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Students, families, and industrial exporters across Bawana, Narela, Rohini, Pitampura (near NCT Directorate of Higher Education HRD), Model Town, Civil Lines, and Delhi University North Campus can book a free WhatsApp scan audit followed by insured doorstep pickup and live FGA order tracking—avoiding cross-city traffic.
                  </p>
                </div>
                <p className="text-[11px] font-semibold text-teal-900 bg-white border border-teal-100 rounded-lg px-3 py-2 leading-relaxed">
                  We serve clients across North Delhi &amp; Bawana via our verified Mayur Vihar Phase 1 desk and insured courier pickup. We do not operate fake branch offices.
                </p>
              </article>

              {/* Micro-Section 4: Document Attestation near Mayur Vihar / East Delhi */}
              <article className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-teal-300 hover:border-teal-500 transition-colors space-y-2.5 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-extrabold uppercase tracking-wide text-emerald-900 bg-emerald-100 px-2.5 py-0.5 rounded">
                      Verified Physical Desk • Pin 110091
                    </span>
                    <MapPin className="w-4 h-4 text-[#0F766E] shrink-0" />
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-display leading-snug">
                    Document Attestation near Mayur Vihar / East Delhi
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Located directly in Mayur Vihar Phase 1 (Pocket 5, DDA Flats, Ground Floor), our physical desk supports walk-in drop-offs by prior appointment and same-day rider pickup across Mayur Vihar Phase 1/2/3, Laxmi Nagar, Preet Vihar, Patparganj, Vasundhara Enclave, and Noida Sector 15–62 for Apostille, HRD, SDM, Embassy &amp; Certified Translation.
                  </p>
                </div>
                <p className="text-[11px] font-semibold text-teal-900 bg-white border border-teal-100 rounded-lg px-3 py-2 leading-relaxed">
                  We serve clients across Mayur Vihar &amp; East Delhi via our verified Mayur Vihar Phase 1 desk and insured courier pickup. We do not operate fake branch offices.
                </p>
              </article>
            </div>

            {/* High-Intent Internal Linking Hub for Delhi Visitors */}
            <div className="pt-2 border-t border-slate-100 space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Explore Verified Tools, Safety Guides &amp; Core Delhi Services
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Document Route Finder", slug: "/document-route-finder" },
                  { label: "About Us & Why Choose Us", slug: "/about-us" },
                  { label: "Safe Lamination Removal Guide", slug: "/guides/remove-lamination" },
                  { label: "MEA Apostille Services", slug: "/services/apostille" },
                  { label: "Degree Certificate Apostille & HRD", slug: "/services/degree-certificate-apostille" },
                  { label: "Foreign Embassy Legalization", slug: "/services/embassy-legalization" },
                  { label: "UAE & Saudi MOFA Attestation", slug: "/services/mofa-attestation" },
                  { label: "Certified & Sworn Translation", slug: "/services/document-translation" },
                ].map((link) => (
                  <a
                    key={link.slug}
                    href={link.slug}
                    onClick={(e) => handleLinkClick(e, link.slug)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-400 text-xs font-bold text-[#0A192F] hover:text-[#0F766E] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 3: Destination Treaty Routes + Official Germany & China Legal Exception */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              {isDelhi ? "New Delhi Direct Embassy & MEA Processing" : `New Delhi Direct Embassy & MEA Processing for ${cityName}`}
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
              {isDelhi ? "Destination Routes: Hague Apostille vs. Embassy Legalization" : `Destination Routes for ${cityName} Documents`}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">
                <Stamp className="w-3.5 h-3.5 text-[#0F766E]" />
                <span>Hague Convention Apostille</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0A192F] font-display">
                MEA Apostille for 120+ Hague Countries
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {isDelhi || isNcrSatellite
                  ? `For UK, USA, Italy, France, Austria, Netherlands, Spain, Australia, Canada, Oman, Bahrain & Vietnam (since Sep 2026). We arrange same-day doorstep pickup in ${isDelhi ? "Delhi NCR" : cityName} and complete SDM/HRD + MEA QR Apostille directly from our New Delhi desk.`
                  : `For UK, USA, Italy, France, Austria, Netherlands, Spain, Australia, Canada, Oman, Bahrain & Vietnam (since Sep 2026). We arrange tracked pickup in ${cityName}, complete SDM/HRD + MEA Apostille at our New Delhi desk, and courier safely back.`}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                <Landmark className="w-3.5 h-3.5 text-amber-700" />
                <span>Consular Legalization</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0A192F] font-display">
                Gulf &amp; Non-Hague Embassy Attestation
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {isDelhi || isNcrSatellite
                  ? `For UAE, Qatar, Kuwait, Mainland China (Art. 12), Malaysia, Thailand & Egypt. We handle MEA Normal Attestation and Foreign Embassy consular stamping in New Delhi for ${isDelhi ? "Delhi NCR" : cityName} clients, followed by MOFA where required.`
                  : `For UAE, Qatar, Kuwait, Mainland China (Art. 12), Malaysia, Thailand & Egypt. We coordinate MEA Normal Attestation and Foreign Embassy consular stamping in New Delhi for ${cityName} applicants, followed by MOFA.`}
              </p>
            </div>
          </div>

          {/* High-Authority Official Bilateral Objection Callout (Germany & China) */}
          <div className="p-4 rounded-xl bg-amber-50/90 border border-amber-300/90 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-[13px] text-amber-950 leading-relaxed">
              <p className="font-extrabold text-[#0A192F]">
                Important Treaty Compliance Note for {cityName} Applicants (Germany &amp; China):
              </p>
              <p>
                <strong>Germany</strong> does <strong>not</strong> accept Indian MEA Apostille stickers due to its official HCCH Article 12 objection—students require mandatory{" "}
                <a href="/countries/germany-attestation" onClick={(e) => handleLinkClick(e, "/countries/germany-attestation")} className="underline font-bold text-amber-900 hover:text-teal-800">
                  APS India verification &amp; German Embassy rules
                </a>
                . Similarly, due to India&apos;s Article 12 objection,{" "}
                <a href="/countries/china-attestation" onClick={(e) => handleLinkClick(e, "/countries/china-attestation")} className="underline font-bold text-amber-900 hover:text-teal-800">
                  Mainland China requires MEA Normal Attestation + Chinese Embassy Legalization
                </a>{" "}
                (only Hong Kong &amp; Macao SAR accept Apostille).
              </p>
            </div>
          </div>
        </section>

        {/* DOCUMENT SAFETY JOURNEY (Dedicated safety section matching Homepage order) */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-7 shadow-xs relative overflow-hidden">
          <DocumentSafetyTrustSection
            onNavigate={onNavigate}
            isEmbedded={true}
            hideZeroRiskSend={true}
            cityName={cityName}
            badgeText="100% Chain-of-Custody Guarantee • Physical New Delhi Desk"
            heading={`How We Keep Original ${cityName} Documents 100% Safe`}
            subheading={`We understand that degrees, marriage certificates, and vital records are irreplaceable assets. For ${cityName} applicants, our 4-step safety protocol guarantees zero risk before you dispatch any original.`}
          />
        </section>

        {/* SECTION: Interactive Gather Your Documents Checklist for [City/State] */}
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-7 space-y-4 sm:space-y-5 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                Select Your {cityName} Documents
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
                {isDelhi
                  ? "Gather your Delhi NCR documents. We'll handle the rest."
                  : `Gather your ${cityName} documents. We'll handle the rest.`}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tap one or more document types issued in {cityName} (or pick{" "}
                <strong>Other {cityName} Documents</strong>) — the{" "}
                <strong className="text-[#0A192F]">Ask now</strong> bar appears right under the document you select.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0F766E] bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-full self-start sm:self-end shrink-0">
              <Check className="w-3 h-3 stroke-[3]" />
              <span>Tap to Select Multiple</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 items-start">
            {cityInteractiveDocs.map((doc) => {
              const isSelected = selectedCityDocIds.includes(doc.id);
              const isAnchorForBar = activeCityAnchorDocId === doc.id;
              return (
                <div key={doc.id} className="flex flex-col">
                  <div
                    role="checkbox"
                    aria-checked={isSelected}
                    tabIndex={0}
                    onClick={() => toggleCityDocSelection(doc.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleCityDocSelection(doc.id);
                      }
                    }}
                    className={`relative p-4 sm:p-5 rounded-2xl border transition-all duration-150 cursor-pointer select-none flex flex-col justify-between gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                      isSelected
                        ? "bg-teal-50/70 border-2 border-[#0A192F] shadow-xs ring-2 ring-[#0F766E]/15"
                        : "bg-slate-50/80 border-slate-200 hover:border-teal-400/80 hover:bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2 sm:mb-2.5">
                        <div
                          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center transition-colors shrink-0 ${
                            isSelected
                              ? "bg-[#0F766E] border-[#0F766E] text-white"
                              : "bg-teal-50 border-teal-200 text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white"
                          }`}
                        >
                          {doc.icon}
                        </div>
                        <span
                          className={`w-6 h-6 rounded-md flex items-center justify-center border-2 transition-colors shrink-0 ${
                            isSelected
                              ? "bg-[#0F766E] border-[#0F766E] text-white"
                              : "bg-white border-slate-300 text-transparent"
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-[#0A192F] font-display leading-snug break-normal hyphens-none mb-1">
                        {doc.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed break-normal hyphens-none">
                        {doc.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center text-[10.5px] sm:text-[11px] font-bold text-teal-900 bg-white/90 border border-teal-200/80 px-2.5 py-0.5 rounded-md w-fit">
                      {doc.routeBadge}
                    </span>
                  </div>

                  {/* Inline Action Bar Directly Underneath the Selected / Active Document Card */}
                  {isAnchorForBar && (
                    <div className="mt-2.5 rounded-2xl bg-[#0A192F] text-white px-3.5 py-3 shadow-lg border border-teal-400/35 space-y-2.5 transition-all duration-200">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCityDocIds(
                                selectedCityDocIds.length > 0 ? [] : [doc.id]
                              );
                            }}
                            aria-label={
                              selectedCityDocIds.length > 0
                                ? "Clear selected documents"
                                : "Select active document"
                            }
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 hover:bg-white/10 transition-colors cursor-pointer"
                          >
                            <span
                              className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                                selectedCityDocIds.length > 0
                                  ? "bg-white text-[#0A192F]"
                                  : "bg-white/15 border border-white/40 text-transparent"
                              }`}
                            >
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </span>
                          </button>
                          <div className="min-w-0">
                            <span className="text-xs font-extrabold text-white block leading-tight">
                              {selectedCityDocIds.length === 0
                                ? "Tap the documents you have"
                                : selectedCityDocIds.length === 1
                                ? "1 document selected"
                                : `${selectedCityDocIds.length} documents selected`}
                            </span>
                            {selectedCityDocTitles.length > 0 && (
                              <span className="text-[11px] font-semibold text-teal-300 truncate block mt-0.5">
                                {selectedCityDocTitles.join(", ")}
                              </span>
                            )}
                          </div>
                        </div>

                        {selectedCityDocIds.length > 0 ? (
                          <a
                            href={citySelectedDocsWhatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center justify-center min-h-[40px] gap-1.5 px-4 py-2 rounded-full bg-[#12A652] hover:bg-[#0f9147] text-white text-xs font-extrabold shadow-xs transition-colors shrink-0 whitespace-nowrap"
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
                            className="inline-flex items-center justify-center min-h-[40px] gap-1.5 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-slate-400 text-xs font-extrabold shrink-0 cursor-not-allowed select-none whitespace-nowrap opacity-75"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>Ask now</span>
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openPriorityCallWithContext(
                            `${
                              selectedCityDocTitles.length > 0
                                ? selectedCityDocTitles.join(", ")
                                : doc.title
                            } (${cityName})`
                          );
                        }}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-teal-400/40 hover:border-[#F3C969] text-white text-[11px] sm:text-xs font-bold transition-colors cursor-pointer"
                      >
                        <CalendarClock className="w-3.5 h-3.5 text-[#F3C969] shrink-0" />
                        <span>Book Priority Specialist Call</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Real Authentication Proof & Specimens Gallery (#proof-gallery) */}
        <div id="delhi-specimens" className="rounded-2xl overflow-hidden border border-slate-200 shadow-2xs">
          <SampleEvidenceGallery />
        </div>

        {/* How to Send Safely & Zero-Risk Return (#zero-risk-process — Matching Homepage Flow) */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-7 shadow-xs">
          <ZeroRiskSendSection
            onNavigate={onNavigate}
            isEmbedded={true}
            cityName={cityName}
          />
        </section>

        {/* 3. Content Block 2: Services Available in [City] (4 Cards) */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              Available Authentication Pathways
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
              Services Available in {cityName}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
            {cityServices.map((card) => (
              <a
                key={card.title}
                href={card.slug}
                onClick={(e) => handleLinkClick(e, card.slug)}
                className="p-3 min-[380px]:p-3.5 sm:p-5 rounded-xl bg-slate-50 hover:bg-teal-50/50 border border-slate-200 hover:border-[#0F766E] transition-all flex flex-col justify-between gap-2.5 sm:gap-3 group"
              >
                <div className="space-y-1.5 sm:space-y-2.5">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white border border-teal-100 flex items-center justify-center shadow-2xs">
                    {card.icon}
                  </div>
                  <h3 className="text-xs min-[380px]:text-[13px] sm:text-base font-bold text-[#0A192F] group-hover:text-[#0F766E] font-display leading-snug break-normal hyphens-none">
                    {card.title}
                  </h3>
                  <p className="text-[10px] min-[380px]:text-[11.5px] sm:text-xs text-slate-600 leading-relaxed break-normal hyphens-none">
                    {card.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-[#0F766E]">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>
            ))}
          </div>

          {isDelhi && (
            <div className="p-3.5 bg-teal-50 border border-teal-200/90 rounded-xl text-xs sm:text-sm text-teal-950 font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
              <span>Note: For Delhi-issued documents, SDM verification is usually faster than State HRD.</span>
            </div>
          )}

          {/* Specialized Saudi Arabia & Gulf Attestation / Death Claim SEO Cross-Links for [City/State] */}
          <div className="mt-2 pt-3.5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
            <a
              href="/countries/saudi-arabia-attestation"
              onClick={(e) => handleLinkClick(e, "/countries/saudi-arabia-attestation")}
              className="p-3 sm:p-4 rounded-xl bg-emerald-50/70 hover:bg-emerald-50 border border-emerald-200/90 hover:border-emerald-500 transition-all flex items-center justify-between gap-3 group"
            >
              <div className="min-w-0">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 block">
                  Saudi Arabia (KSA) Route • {cityName}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-[#0A192F] group-hover:text-emerald-900 mt-0.5 leading-snug">
                  Saudi Arabia Degree, Marriage &amp; Work Visa Attestation
                </h3>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-700 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </a>

            <a
              href="/services/saudi-arabia-death-claim"
              onClick={(e) => handleLinkClick(e, "/services/saudi-arabia-death-claim")}
              className="p-3 sm:p-4 rounded-xl bg-teal-50/70 hover:bg-teal-50 border border-teal-200/90 hover:border-teal-500 transition-all flex items-center justify-between gap-3 group"
            >
              <div className="min-w-0">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-800 block">
                  Humanitarian Family Support • {cityName}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-[#0A192F] group-hover:text-teal-900 mt-0.5 leading-snug">
                  Saudi Arabia Death Claim, Warisana &amp; Wakala Assistance
                </h3>
              </div>
              <ArrowRight className="w-4 h-4 text-teal-700 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </a>
          </div>
        </section>

        {/* 4. Content Block 3: Step-by-Step Process (4 Steps) */}
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-7 space-y-3.5 sm:space-y-4 shadow-2xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
              How It Works
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
              Step-by-Step Process for {cityName}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
            {cityProcessSteps.map((item) => (
              <div
                key={item.step}
                className="p-3 min-[380px]:p-3.5 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-2 sm:gap-2.5"
              >
                <div className="space-y-1.5 sm:space-y-2.5">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-white border border-teal-100 flex items-center justify-center shadow-2xs shrink-0">
                      {item.icon}
                    </div>
                    <span className="text-[9.5px] sm:text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
                      Step {item.step}
                    </span>
                  </div>
                  <h3 className="text-xs min-[380px]:text-[13px] sm:text-base font-bold text-[#0A192F] font-display leading-snug break-normal hyphens-none">
                    {item.title}
                  </h3>
                  <p className="text-[10px] min-[380px]:text-[11.5px] sm:text-xs text-slate-600 leading-relaxed break-normal hyphens-none">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. TRANSPARENT FEES & REGIONAL TRUST STRIP (Replaces duplicate homepage boilerplate) */}
        <div className="p-5 sm:p-6 rounded-2xl bg-teal-50/80 border border-teal-200/90 shadow-2xs space-y-2">
          <div className="flex items-center gap-2.5 text-teal-950 font-extrabold text-sm sm:text-base">
            <Landmark className="w-5 h-5 text-[#0F766E] shrink-0" />
            <span>Transparent Fee Breakdown for {cityName} — No Hidden Surcharges</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="font-bold text-slate-900">Official Government Fee:</strong> ₹50 per MEA Apostille sticker (plus applicable embassy consular fee for Non-Hague countries).{" "}
            <strong className="font-bold text-slate-900">Service &amp; Coordination Fee:</strong> Depends on whether your {cityName} document uses{" "}
            {hrdProfile.nodalCity} State HRD or 2–3 day New Delhi SDM routing. We share an exact itemized quote on WhatsApp before pickup.
          </p>
        </div>

        {/* Direct Quote Request & Cost Calculator */}
        <section id="delhi-quote" className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 shadow-2xs scroll-mt-28">
          <QuoteForm
            title={`Request an Attestation Assessment & Quote — ${isDelhi ? "Delhi NCR" : cityName}`}
            subtitle={`Provide your document details and destination country. Our Mayur Vihar Phase 1, New Delhi team reviews official MEA/Embassy rules for ${cityName} certificates and provides a transparent fee estimate within hours.`}
            initialServiceSlug="/services/apostille"
            prefillDetails={quotePrefillDetails}
          />
        </section>

        {/* 6. FAQs Section (Prioritizes Unique Regional FAQs for this State/City) */}
        <div id="city-faqs" className="scroll-mt-28">
          <FAQAccordion
            title={`Frequently Asked Questions — ${cityName}`}
            subtitle={`Specific answers about ${hrdProfile.nodalCity} HRD verification, local university eligibility, New Delhi SDM processing, and tracked courier delivery for clients in ${cityName}.`}
            items={mergedCityFaqs}
            defaultOpenIndex={0}
          />
        </div>

        {/* PAN India States & Cities Directory (Collapsible Accordion — Closed by Default) */}
        <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button
            type="button"
            onClick={() => setIsLocationsDirOpen((prev) => !prev)}
            aria-expanded={isLocationsDirOpen}
            className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                PAN India Doorstep Courier Coverage
              </span>
              <h2 className="text-base sm:text-xl font-extrabold text-[#0A192F] font-display tracking-tight">
                All States &amp; Cities We Serve Across India ({PAN_INDIA_LOCATION_PAGES.length} Locations)
              </h2>
              <p className="text-xs text-slate-600">
                Click to expand and browse dedicated MEA Apostille &amp; State HRD pages for other states
              </p>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-[#0A192F]">
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-200 ${
                  isLocationsDirOpen ? "rotate-180" : ""
                }`}
              />
            </div>
          </button>

          {isLocationsDirOpen && (
            <div className="px-5 pb-6 sm:px-6 sm:pb-7 pt-2 border-t border-slate-100 flex flex-wrap gap-2">
              {PAN_INDIA_LOCATION_PAGES.map((locPage) => {
                const label = locPage.h1
                  .replace(/^Apostille & Attestation Services in\s+/i, "")
                  .replace(/^Apostille & Attestation Agent in\s+/i, "");
                const isCurrent = locPage.slug === slug;
                return (
                  <a
                    key={locPage.slug}
                    href={locPage.slug}
                    onClick={(e) => handleLinkClick(e, locPage.slug)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      isCurrent
                        ? "bg-[#0F766E] text-white border-[#0F766E]"
                        : "bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-[#0F766E] border-slate-200 hover:border-teal-300"
                    }`}
                  >
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{label}</span>
                  </a>
                );
              })}
            </div>
          )}
        </section>

        {/* 7. Call to Action (CTA) */}
        <section className="rounded-2xl bg-gradient-to-br from-[#0A192F] via-[#0E2442] to-[#0D4A56] text-white p-6 sm:p-8 border border-teal-400/30 shadow-md flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="space-y-1.5 text-center sm:text-left">
            <h2 className="text-lg sm:text-2xl font-extrabold text-white font-display">
              {isDelhi
                ? "Need Document Attestation or Apostille in Delhi NCR?"
                : `Need Document Attestation or Apostille in ${cityName}?`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
              Share your document scans on WhatsApp for a pre-submission check,
              doorstep pickup coordination, and transparent timeline estimate.
            </p>
          </div>

          <div className="flex flex-col items-center sm:items-end gap-2 w-full sm:w-auto">
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5 w-full sm:w-auto">
              <a
                href={activeWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>Get Exact Quote on WhatsApp</span>
              </a>
              <a
                href={`tel:${BUSINESS_CONFIG.telPhone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0A192F] text-xs sm:text-sm font-extrabold shadow-sm transition-colors shrink-0"
              >
                <Phone className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span>Talk to a Delhi Specialist</span>
              </a>
            </div>
            <p className="text-[11px] text-slate-300 text-center sm:text-right font-medium">
              We are a private assistance agency. Secure doorstep courier pickup &amp; tracked delivery in {isDelhi ? "Delhi NCR" : cityName}.
            </p>
          </div>
        </section>

        {/* Subtle Private Agency Disclaimer at Bottom of Location Page */}
        <DisclaimerBox
          text={`Fatima Global Attestation is a private assistance agency. We are not a government department or embassy. Our office is located at 147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi (walk-ins by appointment only; courier submissions accepted), serving ${cityName} and Pan-India.`}
        />
      </main>

      <BookPriorityCallModal
        isOpen={isPriorityCallOpen}
        onClose={() => setIsPriorityCallOpen(false)}
        defaultDocument={priorityCallDoc || `${cityName} Document Attestation / Apostille`}
      />
    </div>
  );
};
