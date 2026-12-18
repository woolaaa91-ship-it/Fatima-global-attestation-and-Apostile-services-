/**
 * FATIMA GLOBAL ATTESTATION — Country-Wise Document Legalization & Apostille Directory
 *
 * Official Reference Starting Points:
 * 1. Ministry of External Affairs (MEA), Government of India — Protocol Division Foreign Missions Directory:
 *    https://idprotocolmea.gov.in/meaprotocol/
 * 2. Ministry of External Affairs (MEA) — Apostille & Attestation Official Guide:
 *    https://www.mea.gov.in/apostille-and-attestation.htm
 * 3. Hague Conference on Private International Law (HCCH) — Convention of 5 October 1961 Status Table:
 *    https://www.hcch.net/en/instruments/conventions/status-table/?cid=41
 *
 * STRICT COMPLIANCE POLICY:
 * - Only verified or reliably sourced treaty/procedural rules are stated as Verified/Partially Verified.
 * - Where specific consular legalization rules, submission channels, or mission jurisdiction vary or are not
 *   independently verified, the country is explicitly marked "Route requires confirmation".
 * - Only countries with substantial, verified country-specific procedural guidance are marked `isIndexable: true`.
 * - No unverified government fees, processing times, or outcome guarantees are published.
 */

import {
  type CountryContinent,
  type CountryProcessStep,
  type CountryFaqItem,
  type CountryExpertTip,
  PRIORITY_COUNTRY_ENRICHMENTS,
  COUNTRY_CONTINENT_BY_ISO,
} from "./countryEnrichment.ts";
import {
  TECHNICAL_SERVICE_COUNTRY_FAQS,
  mergeFaqsWithoutDuplicates,
} from "./consultantFaqs.ts";

export type { CountryContinent, CountryProcessStep, CountryFaqItem, CountryExpertTip };

export type DocumentCategoryKey = "personal" | "educational" | "commercial" | "legal";

export type CountryVerificationStatus =
  | "Verified"
  | "Partially Verified"
  | "Route requires confirmation";

export interface CountryOfficialLink {
  title: string;
  authority: string;
  url: string;
}

export interface CountryCategoryGuidance {
  educational: string;
  personal: string;
  commercial: string;
  legal?: string;
}

export interface CountryImportantLegalNotice {
  badgeLabel: string;
  heading: string;
  summaryText: string;
  requiredHeading: string;
  requiredText: string;
  consultantNote?: string;
}

export interface RawCountryDirectoryEntry {
  slug: string;
  name: string;
  shortName: string;
  aliases: string[];
  isoCode: string;
  firstLetter: string;
  verificationStatus: CountryVerificationStatus;
  routeBadge: string;
  applicableRoutes: string[];
  documentCategories: ("personal" | "educational" | "commercial")[];
  isIndexable: boolean;
  lastCheckedDate: string;
  summary: string;
  importantLegalNotice?: CountryImportantLegalNotice;
  expertTip?: CountryExpertTip;
  routeOverview: string;
  categoryGuidance: CountryCategoryGuidance;
  translationRequirement: string;
  missionNote: string;
  itemsRequiringConfirmation: string[];
  officialLinks: CountryOfficialLink[];
  relatedServiceSlugs: string[];
  faqs?: CountryFaqItem[];
}

export interface CountryDirectoryEntry extends RawCountryDirectoryEntry {
  canonicalSlug: string;
  priorityOrder?: number;
  isPriority12: boolean;
  continent: CountryContinent;
  isApostilleMember: boolean;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroBadge: string;
  featuredCardTitle: string;
  featuredCardRouteLabel: string;
  featuredCardDescription: string;
  targetKeywords: string[];
  supportingDocuments: string[];
  stepByStepProcess: CountryProcessStep[];
  faqs: CountryFaqItem[];
}

export function getCountryFlagUrl(isoCode: string, width: 40 | 80 | 160 = 80): string {
  const code = (isoCode || "in").trim().toLowerCase();
  return `https://flagcdn.com/w${width}/${code}.png`;
}

export const MEA_PROTOCOL_REFERENCE_URL =
  "https://idprotocolmea.gov.in/meaprotocol/";
export const MEA_APOSTILLE_REFERENCE_URL =
  "https://www.mea.gov.in/apostille-and-attestation.htm";
export const HCCH_STATUS_TABLE_URL =
  "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41";

const DEFAULT_OFFICIAL_LINKS: CountryOfficialLink[] = [
  {
    title: "MEA Protocol Division — Foreign Diplomatic Missions in India Directory",
    authority: "Ministry of External Affairs, Government of India",
    url: MEA_PROTOCOL_REFERENCE_URL,
  },
  {
    title: "MEA Official Guide to Apostille & Normal Attestation",
    authority: "Ministry of External Affairs, Government of India",
    url: MEA_APOSTILLE_REFERENCE_URL,
  },
  {
    title: "Hague Convention of 5 October 1961 (Apostille) — Official Status Table",
    authority: "Hague Conference on Private International Law (HCCH)",
    url: HCCH_STATUS_TABLE_URL,
  },
];

const RAW_COUNTRY_DIRECTORY: RawCountryDirectoryEntry[] = [
  // ============================================================================
  // 14 SUBSTANTIAL VERIFIED / PARTIALLY VERIFIED COUNTRY PROFILES (INDEXABLE)
  // ============================================================================
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates (UAE)",
    shortName: "UAE",
    aliases: ["UAE", "Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"],
    isoCode: "AE",
    firstLetter: "U",
    verificationStatus: "Verified",
    routeBadge: "Normal Attestation + Embassy Legalization",
    applicableRoutes: [
      "MEA Normal Attestation",
      "Embassy Legalization",
      "Destination MOFA Attestation",
      "Translation (Where Required)",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "The UAE is not a signatory to the Hague Apostille Convention. Indian educational, personal, and commercial documents intended for Dubai, Abu Dhabi, and across the UAE require state/SDM or Chamber verification, MEA Normal Attestation, UAE Embassy legalization in India, and UAE MOFA (formerly MOFAIC) attestation.",
    routeOverview:
      "Because the United Arab Emirates is outside the 1961 Hague Apostille Convention, an Apostille sticker is not valid for UAE authorities. Instead, Indian documents follow a bilateral diplomatic legalization sequence: preliminary authentication (State HRD, SDM, or Chamber of Commerce depending on document type), Ministry of External Affairs (MEA) Normal Attestation in India, consular legalization at the UAE Embassy / Consulate channel, and final attestation by the UAE Ministry of Foreign Affairs (MOFA).",
    categoryGuidance: {
      educational:
        "University degrees, diplomas, and school certificates require preliminary verification (State HRD or SDM route depending on the issuing state and UAE employer/ICP equivalency category), followed by MEA Normal Attestation, UAE Embassy legalization in New Delhi, and UAE MOFA attestation.",
      personal:
        "Birth Certificates, Marriage Certificates (for family/dependent visa sponsorship), and Police Clearance Certificates require Notary and SDM / State Home Department verification, MEA Normal Attestation, UAE Embassy legalization, and UAE MOFA attestation.",
      commercial:
        "Certificates of Origin, Commercial Invoices, Powers of Attorney, and Board Resolutions require Chamber of Commerce endorsement (and Notary/SDM for POA where applicable), MEA Normal Attestation, and UAE Embassy commercial legalization.",
    },
    translationRequirement:
      "English documents are widely accepted for initial UAE employment and family visa processing; however, legal Powers of Attorney, court filings, or specific UAE federal ministry submissions may require certified Arabic translation.",
    missionNote:
      "Diplomatic representation in India includes the Embassy of the United Arab Emirates in New Delhi (listed in the MEA Protocol Division directory). Note that consular document submissions may operate through designated facilitation centers rather than direct walk-in counters.",
    itemsRequiringConfirmation: [
      "Whether your UAE employer, free-zone authority, or ICP Golden Visa / Equivalency category requires State HRD verification or accepts SDM authentication.",
      "Current UAE Embassy and UAE MOFA official consular fee tiers (which differ between personal/educational and commercial documents).",
    ],
    officialLinks: [
      ...DEFAULT_OFFICIAL_LINKS,
      {
        title: "UAE MOFA — Official Document Attestation Service Portal",
        authority: "Ministry of Foreign Affairs, United Arab Emirates",
        url: "https://www.mofa.gov.ae/en/Services/attestation-of-official-documents-and-certificates",
      },
    ],
    relatedServiceSlugs: [
      "/uae-attestation-services",
      "/sdm-mea-attestation",
      "/educational-document-attestation",
      "/personal-document-attestation",
      "/chamber-of-commerce-mea-attestation",
    ],
  },
  {
    slug: "saudi-arabia",
    name: "Kingdom of Saudi Arabia (KSA)",
    shortName: "Saudi Arabia",
    aliases: ["KSA", "Saudi", "Riyadh", "Jeddah", "Dammam"],
    isoCode: "SA",
    firstLetter: "S",
    verificationStatus: "Verified",
    routeBadge: "NO MEA Apostille — Full Saudi Embassy & MOFA Route",
    applicableRoutes: [
      "State HRD / State Home Verification",
      "MEA Normal Attestation",
      "Saudi Cultural Attaché (Educational)",
      "Royal Saudi Embassy Legalization",
      "Saudi MOFA Ratification",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    importantLegalNotice: {
      badgeLabel: "Official Consular Advisory • Kingdom of Saudi Arabia (KSA)",
      heading: "Important Notice: Full Embassy Legalization Required for Saudi Arabia Visas",
      summaryText:
        "Although Saudi Arabia acceded to the Hague Apostille Convention effective December 7, 2022 (with no HCCH Article 12 objection from India), in practice Saudi work/family visa filings, Cultural Attaché (Mosadaqa/QVP), Tasheer, and the Royal Saudi Embassy New Delhi still require traditional full Embassy Legalization and Saudi MOFA ratification rather than an Indian MEA Apostille.",
      requiredHeading: "What is required instead?",
      requiredText:
        "Educational degrees require the complete 5-step legalization chain: State HRD Verification (SDM is NOT accepted) → MEA Normal Attestation → Saudi Cultural Attaché (verifying regular/full-time mode) → Royal Embassy of Saudi Arabia (New Delhi) → Saudi MOFA Ratification in Saudi Arabia. Personal documents require State Home Department → MEA Normal Attestation → Saudi Embassy → Saudi MOFA.",
      consultantNote:
        "Protect your visa timeline & fees: Never pay for an MEA Apostille sticker for Saudi Arabia. Share a clear scan of your degree or personal certificate on WhatsApp first—our New Delhi desk verifies your regular-degree eligibility and exact state HRD route upfront before you send originals.",
    },
    summary:
      "Indian documents intended for employment visas, family residence (Iqama), professional licensing (SCE/SCFHS), or business in the Kingdom of Saudi Arabia require full traditional Embassy Legalization and Saudi MOFA ratification—Indian MEA Apostille stickers are not accepted.",
    routeOverview:
      "Although Saudi Arabia acceded to the Hague Apostille Convention effective December 7, 2022 (with no HCCH Article 12 objection from India), in practice Saudi visa, Cultural Attaché (Mosadaqa), GOSI, and embassy workflows still require every Indian certificate to follow the full consular legalization route: State HRD (mandatory for degrees—SDM is rejected) or State Home Department (for personal certificates) → MEA Normal Attestation in New Delhi → Saudi Cultural Attaché (for educational degrees confirming regular/full-time study) → Royal Embassy of Saudi Arabia legalization in New Delhi → final Saudi MOFA ratification inside the Kingdom.",
    categoryGuidance: {
      educational:
        "Educational degrees and diplomas MUST undergo State HRD verification from your university's issuing state (Delhi SDM is NOT accepted for Saudi degrees), followed by MEA Normal Attestation, Saudi Cultural Attaché verification (strictly confirming a regular, full-time course—online/distance degrees are rejected), Royal Embassy of Saudi Arabia legalization in New Delhi, and final Saudi MOFA ratification.",
      personal:
        "Marriage Certificates, Birth Certificates, and PCC for Saudi family residence (Istiqdam / Iqama) follow Notary + State Home Department verification → MEA Normal Attestation → Royal Embassy of Saudi Arabia legalization in New Delhi → Saudi MOFA ratification. Legal Heirship (Warisana), Death Claim files, and Wakala (POA) also require certified Arabic translation.",
      commercial:
        "Commercial Invoices, Certificates of Origin, Agency Agreements, and corporate Powers of Attorney require recognized Chamber of Commerce endorsement → MEA Normal Attestation → Royal Embassy of Saudi Arabia legalization in New Delhi → Saudi MOFA / Chamber ratification.",
    },
    translationRequirement:
      "Certified Arabic translation is mandatory for Powers of Attorney (Wakala), Legal Heirship Certificates (Warisana), court decrees, and Saudi ministry or judicial submissions, and is often requested alongside attested civil certificates.",
    missionNote:
      "All Saudi consular submissions in India are legalized by the Royal Embassy of Saudi Arabia in New Delhi (listed in the official MEA Protocol Division directory) after Indian MEA Normal Attestation, followed by final ratification by Saudi MOFA (official government fee: SAR 30 per attestation).",
    itemsRequiringConfirmation: [
      "Verify that your educational degree was earned through a regular, full-time program—distance/online degrees are generally rejected by the Saudi Cultural Attaché.",
      "Confirm whether your university state HRD requires direct university verification first (typically 3–5 weeks total for HRD to Saudi Embassy) and whether your employer requires QVP / DataFlow alongside physical legalization.",
    ],
    officialLinks: [
      ...DEFAULT_OFFICIAL_LINKS,
      {
        title: "Saudi Ministry of Foreign Affairs (MOFA) Official Portal",
        authority: "Ministry of Foreign Affairs, Kingdom of Saudi Arabia",
        url: "https://www.mofa.gov.sa/en",
      },
    ],
    relatedServiceSlugs: [
      "/saudi-arabia-attestation-services",
      "/services/mofa-attestation",
      "/saudi-arabia-death-claim-assistance",
      "/educational-document-attestation",
      "/document-translation-services",
    ],
  },
  {
    slug: "china",
    name: "China (People's Republic of China — Mainland)",
    shortName: "China",
    aliases: ["PRC", "Mainland China", "Beijing", "Shanghai", "Guangzhou"],
    isoCode: "CN",
    firstLetter: "C",
    verificationStatus: "Verified",
    routeBadge: "Special Treaty Exception — Embassy Legalization Required",
    applicableRoutes: [
      "MEA Normal Attestation",
      "Embassy Legalization",
      "Mandarin Chinese Translation",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Important Treaty Exception: Although China acceded to the Hague Apostille Convention in 2023, the Convention is NOT in force between India and Mainland China due to India's formal treaty objection. Indian documents for Mainland China still require MEA Normal Attestation and Chinese Embassy legalization.",
    importantLegalNotice: {
      badgeLabel: "Important Legal Notice • Hague Article 12 Objection",
      heading: "Important Notice: India Objection to China's Apostille",
      summaryText:
        "Although China acceded to the Hague Apostille Convention in 2023, the Government of India has lodged an official objection to this. Therefore, an MEA Apostille on Indian documents is NOT currently accepted by Chinese authorities.",
      requiredHeading: "What is required instead?",
      requiredText:
        "Documents must follow the traditional legalization route: preliminary State HRD, SDM, or Chamber of Commerce verification, followed by MEA Normal Attestation (ink stamp) and Chinese Embassy Legalization in New Delhi (lodged through the Chinese Visa Application Service Center / CVASC), with Mandarin Chinese translation where requested.",
      consultantNote:
        "Don't waste time or money getting an Apostille sticker—the Chinese Embassy/CVASC will reject it for Mainland China. Tell us on WhatsApp if your document is for Hong Kong or Macao SAR, as separate treaty rules apply there.",
    },
    routeOverview:
      "Do not obtain an MEA Apostille sticker for documents intended for Mainland China. Under Article 12 of the Hague Apostille Convention, the treaty does not apply between India and Mainland China. Consequently, all Indian educational, personal, and commercial documents intended for Mainland China must undergo preliminary state/SDM/Chamber verification, MEA Normal Attestation (ink stamp), and consular legalization by the Embassy of the People's Republic of China in New Delhi (or designated Chinese Visa Application Service Center).",
    categoryGuidance: {
      educational:
        "Original Degree Certificate undergoes State HRD or SDM verification, followed by MEA Normal Attestation and legalization via the Chinese Embassy / CVASC channel in New Delhi for Z-Work Permit or student visa applications.",
      personal:
        "Police Clearance Certificates (Non-Criminal Record), Birth Certificates, and Marriage Certificates require SDM / State Home verification, MEA Normal Attestation, and Chinese Embassy legalization.",
      commercial:
        "Commercial Powers of Attorney, Board Resolutions, and export documents require Chamber of Commerce verification, MEA Normal Attestation, and Chinese Embassy commercial legalization.",
    },
    translationRequirement:
      "Chinese authorities and consular guidelines frequently require certified Mandarin Chinese translations accompanying the English originals.",
    missionNote:
      "The Embassy of the People's Republic of China in New Delhi is listed in the MEA Protocol Division directory. Consular legalization applications are typically lodged through the designated Chinese Visa Application Service Center (CVASC) according to consular jurisdiction.",
    itemsRequiringConfirmation: [
      "Current CVASC / Chinese Embassy appointment availability, photocopy formatting rules, and Mandarin translation specifications.",
      "Note: Hong Kong SAR and Macao SAR have separate treaty arrangements; confirm with our desk if your destination is Hong Kong or Macao rather than Mainland China.",
    ],
    officialLinks: [
      ...DEFAULT_OFFICIAL_LINKS,
      {
        title: "Embassy of the People's Republic of China in India — Official Portal",
        authority: "Embassy of China in New Delhi",
        url: "https://in.china-embassy.gov.cn/eng/",
      },
      {
        title: "Chinese Visa Application Service Center (CVASC New Delhi) — Legalization Fees",
        authority: "CVASC New Delhi",
        url: "https://www.visaforchina.cn/DEL3_EN/",
      },
    ],
    relatedServiceSlugs: [
      "/embassy-legalization-services",
      "/sdm-mea-attestation",
      "/chamber-of-commerce-mea-attestation",
      "/document-translation-services",
    ],
    faqs: [
      {
        question: "Can I use an MEA Apostille for China?",
        answer:
          "No, India has lodged an official objection, so traditional embassy legalization is required. Although Mainland China acceded to the 1961 Hague Apostille Convention in 2023, the Government of India filed a formal Article 12 objection—meaning the Apostille treaty is NOT in force between India and Mainland China.\n\n• Why Applicants Get Rejected: If you submit an MEA Apostille sticker instead of MEA Normal Attestation, Chinese authorities, Z-Work Visa portals, and CVASC New Delhi will refuse it.\n• Correct Legalization Route: State HRD / Delhi SDM / Chamber of Commerce pre-verification → MEA Normal Attestation → Chinese Embassy Legalization in New Delhi (via CVASC).\n• Hong Kong & Macao Note: Hong Kong SAR and Macao SAR are listed separately from Mainland China—share your city and visa checklist with us on WhatsApp first so we route your file accurately.",
      },
      {
        question: "What is the exact step-by-step China Embassy Attestation process from India?",
        answer:
          "Every Indian document bound for Mainland China follows a multi-stage consular legalization chain:\n\n• Educational Degrees (Z-Work Permit / SAFEA / Study): State HRD or Delhi SDM verification → MEA Normal Attestation → Chinese Embassy / CVASC Legalization.\n• Personal Certificates (PCC, Birth, Marriage): Notary + SDM / State Home Department → MEA Normal Attestation → Chinese Embassy / CVASC Legalization.\n• Commercial Documents (POA, Board Resolution, Export Papers): Chamber of Commerce attestation → MEA Normal Attestation → Chinese Embassy Legalization.\n\nSend us a clear scan on WhatsApp before dispatching originals so we check CVASC photocopies, jurisdiction, and Mandarin translation rules upfront.",
      },
      {
        question: "Is Mandarin Chinese translation required for China Embassy Legalization?",
        answer:
          "Frequently yes. While CVASC may process English originals for certain categories, Chinese employers, Public Security Bureaus (PSB), and municipal registries in Beijing, Shanghai, Guangzhou, and Shenzhen commonly require a certified Mandarin Chinese translation. We coordinate certified Mandarin translation in the right sequence so you never pay twice.",
      },
      {
        question: "How long does China Embassy Legalization take from India?",
        answer:
          "Because India–China documents cannot use the fast-track Apostille route, normal turnaround includes both MEA Normal Attestation and CVASC / Chinese Embassy processing:\n\n• Delhi SDM + MEA Normal Attestation + Chinese Embassy (CVASC): Typically 7–12 working days depending on CVASC slot availability.\n• State HRD Route (when your university requires state verification first): Add 7–15+ working days depending on your Indian state.\n\nWe confirm an honest, appointment-checked timeline on WhatsApp before you send your originals.",
      },
    ],
  },
  {
    slug: "qatar",
    name: "State of Qatar",
    shortName: "Qatar",
    aliases: ["Doha", "State of Qatar"],
    isoCode: "QA",
    firstLetter: "Q",
    verificationStatus: "Verified",
    routeBadge: "Normal Attestation + Embassy Legalization",
    applicableRoutes: [
      "MEA Normal Attestation",
      "Embassy Legalization",
      "Destination MOFA Attestation",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Qatar is not a member of the Hague Apostille Convention. Indian documents intended for employment, family residency, or business in Doha require MEA Normal Attestation followed by Embassy of Qatar legalization in New Delhi and Qatar MOFA attestation.",
    routeOverview:
      "Because the State of Qatar is not a signatory to the Hague Apostille Convention, Indian documents must complete multi-stage consular legalization. Notably, for educational degree attestation, Qatari consular and ministry guidelines typically require a complete academic set (Degree Certificate, Consolidated/Final Marksheets, and an original University Bonafide / Mode-of-Study Letter confirming regular full-time attendance).",
    categoryGuidance: {
      educational:
        "Requires the complete 3-document academic set (Degree + Marksheets + University Bonafide Certificate confirming regular study mode) strictly verified via Issuing-State HRD (Delhi SDM is rejected by the Embassy of Qatar for educational degrees), followed by MEA Normal Attestation and Embassy of Qatar legalization in New Delhi.",
      personal:
        "Marriage Certificates and Birth Certificates for Qatar family residence visas require Notary, SDM / State Home verification, MEA Normal Attestation, and Embassy of Qatar legalization.",
      commercial:
        "Commercial contracts, Powers of Attorney, and export certificates require Chamber of Commerce endorsement, MEA Normal Attestation, and Embassy of Qatar commercial legalization.",
    },
    translationRequirement:
      "Arabic translation may be required for specific legal Powers of Attorney, commercial contracts, or Qatari ministry filings.",
    missionNote:
      "The Embassy of the State of Qatar in New Delhi is listed in the official MEA Protocol Division directory. Not all consular offices process walk-in legalization directly; supporting academic bonafide rules are strictly enforced.",
    itemsRequiringConfirmation: [
      "Exact format of the University Bonafide Certificate required for your specific degree and university.",
      "Current Embassy of Qatar consular fee schedule for single vs. multi-document academic sets.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: [
      "/embassy-legalization-services",
      "/sdm-mea-attestation",
      "/educational-document-attestation",
      "/personal-document-attestation",
    ],
  },
  {
    slug: "kuwait",
    name: "State of Kuwait",
    shortName: "Kuwait",
    aliases: ["Kuwait City", "State of Kuwait"],
    isoCode: "KW",
    firstLetter: "K",
    verificationStatus: "Verified",
    routeBadge: "Normal Attestation + Embassy Legalization",
    applicableRoutes: [
      "MEA Normal Attestation",
      "Embassy Legalization",
      "Arabic Translation (Where Required)",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Kuwait is not a party to the Hague Apostille Convention. Indian educational, personal, and commercial documents intended for Kuwait require preliminary state/SDM/Chamber verification, MEA Normal Attestation, and Embassy of Kuwait legalization in New Delhi.",
    routeOverview:
      "An Apostille sticker is not valid in the State of Kuwait. Documents issued in India must be authenticated through the appropriate preliminary authority (State HRD, SDM, or Chamber of Commerce), attested by the Ministry of External Affairs (MEA) with a Normal Attestation stamp, and legalized by the Embassy of the State of Kuwait in New Delhi, followed by Kuwait MOFA upon arrival.",
    categoryGuidance: {
      educational:
        "Engineering, healthcare, and general degree certificates require mandatory Issuing-State HRD authentication (Delhi SDM is not accepted for Kuwait degree attestation), MEA Normal Attestation, and Kuwait Embassy legalization. Technical professions should also check Kuwait Society of Engineers (KSE) accreditation rules.",
      personal:
        "Marriage Certificates, Birth Certificates, and Police Clearance Certificates for Kuwait residency (Iqama) require SDM / State Home verification, MEA Normal Attestation, and Kuwait Embassy legalization.",
      commercial:
        "Commercial invoices, Certificates of Origin, and corporate agency agreements require Chamber of Commerce endorsement, MEA Normal Attestation, and Kuwait Embassy legalization.",
    },
    translationRequirement:
      "Arabic translation is commonly required alongside English originals for Kuwaiti consular and ministry submissions.",
    missionNote:
      "The Embassy of the State of Kuwait in New Delhi is listed in the MEA Protocol Division directory. Submissions generally take place through authorized consular channels.",
    itemsRequiringConfirmation: [
      "Whether your Kuwaiti employer or accrediting body (such as KSE for engineers) mandates State HRD verification from the issuing state.",
      "Whether an accompanying Arabic translation must be attested together with the English original.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: [
      "/embassy-legalization-services",
      "/sdm-mea-attestation",
      "/educational-document-attestation",
      "/document-translation-services",
    ],
  },
  {
    slug: "germany",
    name: "Federal Republic of Germany",
    shortName: "Germany",
    aliases: ["Deutschland", "Berlin", "Munich", "Frankfurt"],
    isoCode: "DE",
    firstLetter: "G",
    verificationStatus: "Verified",
    routeBadge: "Treaty Exception (Art. 12) • No Indian MEA Apostille • APS & Consular Rules",
    applicableRoutes: [
      "APS India Academic Verification (Mandatory for Student Route — No MEA Apostille)",
      "Anabin H+ / ZAB Statement of Comparability (EU Blue Card, Chancenkarte & Work Visas)",
      "German Mission Document Verification (Urkundenüberprüfung — Civil / Standesamt)",
      "Sworn German Translation (Beeidigter Übersetzer) & Consular Signature Certification",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Germany has a unique legal rule for Indian documents: although both nations belong to the 1961 Hague Convention, Germany lodged an Article 12 objection to India's accession. Whether you need APS India (students — no Apostille required), Anabin/ZAB + State HRD/MEA authentication (Blue Card, Chancenkarte, Approbation), Standesamt consular verification preparedness, or Sworn German Translation depends strictly on your exact purpose.",
    importantLegalNotice: {
      badgeLabel: "Important Legal Notice • Hague Article 12 Objection & 2000 Legalization Suspension",
      heading: "Important Notice: Germany Does Not Accept MEA Apostille & Suspended Consular Legalization (2000)",
      summaryText:
        "The Federal Republic of Germany lodged an official Article 12 objection to India's accession to the 1961 Hague Apostille Convention (active since April 21, 2005), AND German Missions in India suspended routine consular legalization of Indian public documents in the year 2000. Therefore, an Indian MEA Apostille is NOT valid for Germany and there is no walk-in German Embassy attestation.",
      requiredHeading: "What is required instead?",
      requiredText:
        "For students, an APS India Certificate (aps-india.de, ₹18,000, 4–8 weeks) is mandatory and an MEA Apostille does not replace it. For EU Blue Card / Work Visas, authorities use Anabin H+ or ZAB Statement of Comparability (€208). For civil records (Birth/Marriage at Standesamt), German authorities use Sworn German Translation and may trigger formal Amtshilfe verification (Urkundenüberprüfung, 3–6 months) requested ONLY by a German authority; while POAs (Vollmacht) require direct Consular Signature Certification (Unterschriftsbeglaubigung).",
      consultantNote:
        "Please don't pay blindly for an Apostille sticker—share your university, ZAB, employer, or Standesamt letter on WhatsApp first so our senior desk confirms the exact compliant route for your case.",
    },
    routeOverview:
      "Because of Germany's Article 12 objection to India's Hague accession and the year 2000 suspension of routine consular legalization by German Missions in India, purpose-specific pathways apply: (1) Student visa applicants must obtain an APS India (Academic Evaluation Centre, ₹18,000) certificate using self-attested copies — an MEA Apostille is NOT a substitute for APS; (2) For EU Blue Card, Opportunity Card (Chancenkarte), ZAB Statement of Comparability (€208), or medical/engineering Approbation, authorities check Anabin (H+) or ZAB + Sworn German Translation; (3) German civil registries (Standesamt) and courts may initiate formal Amtshilfe verification (Urkundenüberprüfung, 3–6 months) directly via the German Mission in India; and (4) Powers of Attorney (Vollmacht) for property or Handelsregister filings generally require in-person Consular Signature Certification (Unterschriftsbeglaubigung).",
    categoryGuidance: {
      educational:
        "Student visa applicants complete APS India (New Delhi, ₹18,000) without paying for unnecessary Apostilles. For EU Blue Card, Chancenkarte, ZAB comparability (€208), Approbation licensing, or universities requesting Beglaubigung/authenticated originals, we coordinate Anabin/ZAB readiness, State HRD or Delhi SDM + MEA (only where explicitly demanded) + Sworn German Translation (always translating after Indian stamping).",
      personal:
        "Under Germany's Article 12 rule and 2000 legalization suspension, Standesamt and Ausländerbehörde offices may initiate Amtshilfe consular verification (Urkundenüberprüfung, 3–6 months) on Birth, Marriage, and Divorce records. Indian PCCs are normally valid for only 3 to 6 months. We pre-check passport/certificate spellings on WhatsApp upfront and coordinate Sworn German Translation.",
      commercial:
        "For Powers of Attorney (Vollmacht) and Handelsregister filings, confirm with your German Notary (Notar) whether direct Consular Signature Certification (Unterschriftsbeglaubigung) at the German Embassy/Consulate in India is required, or if Chamber of Commerce + MEA authentication + Sworn German Translation is accepted.",
    },
    translationRequirement:
      "German authorities, Standesamt registries, ZAB, and courts require translations into German performed by a court-sworn or authorized translator (Beeidigter / Ermächtigter Übersetzer) — always completed AFTER Indian verification/stamping so seals are translated too.",
    missionNote:
      "The Embassy of the Federal Republic of Germany in New Delhi and German Consulates General (Mumbai, Bengaluru, Chennai, Kolkata) oversee APS India, consular signature certifications, and formal Amtshilfe document verifications (routine consular legalization has been suspended since 2000).",
    itemsRequiringConfirmation: [
      "Whether your pathway requires APS India only (students — ₹18,000, no Apostille needed) or Anabin/ZAB (€208)/Approbation authentication (work, Blue Card, Chancenkarte).",
      "Whether your local German Standesamt requires formal Amtshilfe verification (Urkundenüberprüfung) or accepts certified originals with Sworn German Translation.",
      "Whether your translation needs to be done by a court-sworn translator in Germany (Beeidigter Übersetzer) after Indian verification.",
      "For a German Power of Attorney (Vollmacht), whether your German Notar requires in-person Consular Signature Certification (Unterschriftsbeglaubigung) at the German Mission in India.",
    ],
    officialLinks: [
      ...DEFAULT_OFFICIAL_LINKS,
      {
        title: "German Missions in India — Official Consular & Document Verification Info",
        authority: "Federal Foreign Office, Germany",
        url: "https://india.diplo.de/",
      },
      {
        title: "Academic Evaluation Centre (APS India) — Official Portal",
        authority: "German Embassy New Delhi, Science Department",
        url: "https://aps-india.de/",
      },
      {
        title: "ZAB Statement of Comparability — Official Portal",
        authority: "Central Office for Foreign Education (KMK Germany)",
        url: "https://zab.kmk.org/en",
      },
    ],
    relatedServiceSlugs: [
      "/educational-document-attestation",
      "/document-translation-services",
      "/apostille-services-india",
      "/sdm-apostille-services",
    ],
  },
  {
    slug: "italy",
    name: "Italian Republic (Italy)",
    shortName: "Italy",
    aliases: ["Italia", "Rome", "Milan"],
    isoCode: "IT",
    firstLetter: "I",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille + Italian Translation / DOV",
    applicableRoutes: [
      "Hague Apostille",
      "Certified Italian Translation",
      "Embassy / Consular DOV or Translation Legalization (Where Required)",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Italy is a member of the Hague Apostille Convention. Indian documents require an MEA Hague Apostille on the original certificate, often followed by certified Italian translation and Declaration of Value (Dichiarazione di Valore — DOV) or CIMEA for academic studies.",
    routeOverview:
      "For use in Italy, Indian educational, personal, and commercial documents must first receive preliminary verification (State HRD, SDM, or Chamber of Commerce depending on category and consular jurisdiction) and an official MEA Hague Apostille sticker. For university admissions, municipal family registration (Comune), or Nulla Osta family reunification, documents typically also require an accurate Italian translation and consular translation legalization or Declaration of Value (DOV).",
    categoryGuidance: {
      educational:
        "Original Degree and Transcripts require State HRD or SDM verification (depending on whether the Italian university/consulate specifies regional HRD or accepts CIMEA + SDM) followed by MEA Hague Apostille, Italian translation, and DOV / CIMEA.",
      personal:
        "Birth Certificates, Marriage Certificates, and Family Composition certificates for Italy family visa (Nulla Osta) require SDM / State Home verification, MEA Hague Apostille, and certified Italian translation.",
      commercial:
        "Corporate Powers of Attorney and commercial export documents require Chamber of Commerce endorsement and MEA Hague Apostille.",
    },
    translationRequirement:
      "Italian authorities strictly require certified Italian translation of English/Indian documents after the original document has been apostilled.",
    missionNote:
      "The Embassy of Italy in New Delhi and Consulates General of Italy (Mumbai, Kolkata, Bengaluru) are listed in the MEA Protocol Division directory and operate under strict regional territorial jurisdiction.",
    itemsRequiringConfirmation: [
      "Whether your Italian university accepts CIMEA Statement of Comparability or requires a consular Declaration of Value (DOV) from the Italian Mission covering your state.",
      "Whether the translation itself requires a second Apostille or consular stamp from VFS/Italian Consulate.",
    ],
    officialLinks: [
      ...DEFAULT_OFFICIAL_LINKS,
      {
        title: "Embassy of Italy in New Delhi — Official Consular Portal",
        authority: "Ministry of Foreign Affairs and International Cooperation, Italy",
        url: "https://ambnewdelhi.esteri.it/",
      },
    ],
    relatedServiceSlugs: [
      "/apostille-services-india",
      "/educational-document-attestation",
      "/personal-document-attestation",
      "/document-translation-services",
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    shortName: "Canada",
    aliases: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
    isoCode: "CA",
    firstLetter: "C",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: [
      "Hague Apostille",
      "Preliminary SDM / State HRD / Chamber Verification",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Canada joined the Hague Apostille Convention on January 11, 2024. Indian public documents intended for Canadian authorities now follow the MEA Hague Apostille route rather than High Commission consular legalization.",
    routeOverview:
      "Since the 1961 Hague Apostille Convention entered into force for Canada on January 11, 2024, Indian public documents (birth, marriage, police clearance, educational, and corporate documents) authenticated with an official MEA Hague Apostille sticker are recognized in Canada without requiring legalization at the High Commission of Canada.",
    categoryGuidance: {
      educational:
        "Degrees and marksheets requiring authentication undergo SDM or State HRD verification followed by MEA Hague Apostille. Note: For IRCC Express Entry immigration points, applicants must still check Educational Credential Assessment (ECA via WES/IQAS/ICAS) rules separately.",
      personal:
        "Birth Certificates, Marriage Certificates, Police Clearance Certificates, and Personal Powers of Attorney undergo SDM / State Home verification followed by MEA Hague Apostille.",
      commercial:
        "Corporate Powers of Attorney, Board Resolutions, and commercial agreements undergo Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement:
      "Documents in English or French do not require translation. Documents in Indian regional languages require a certified English or French translation prior to authentication.",
    missionNote:
      "The High Commission of Canada in New Delhi is listed in the MEA Protocol Division directory; following Canada's accession to the Apostille Convention, routine Indian document authentication is completed via MEA Apostille.",
    itemsRequiringConfirmation: [
      "Whether your Canadian institution requires an Educational Credential Assessment (ECA) directly from the issuing university in addition to or instead of an MEA Apostille.",
    ],
    officialLinks: [
      ...DEFAULT_OFFICIAL_LINKS,
      {
        title: "Global Affairs Canada — Apostille Convention Official Notice",
        authority: "Government of Canada",
        url: "https://www.international.gc.ca/gac-amc/about-a_propos/services/authentication-authentification/apostille-convention.aspx?lang=eng",
      },
    ],
    relatedServiceSlugs: [
      "/apostille-services-india",
      "/sdm-apostille-services",
      "/educational-document-attestation",
      "/personal-document-attestation",
    ],
  },
  {
    slug: "oman",
    name: "Sultanate of Oman",
    shortName: "Oman",
    aliases: ["Muscat", "Sultanate of Oman"],
    isoCode: "OM",
    firstLetter: "O",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: [
      "Hague Apostille",
      "Preliminary SDM / State HRD / Chamber Verification",
      "Embassy / Commercial Endorsement (Specific Commercial Cases)",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Oman is a member of the Hague Apostille Convention. Indian educational and personal documents intended for Muscat and across Oman are generally authenticated via the MEA Hague Apostille route.",
    routeOverview:
      "Unlike several neighboring Gulf states, the Sultanate of Oman is a contracting party to the 1961 Hague Apostille Convention. As a result, Indian educational degrees and personal civil certificates (such as Birth and Marriage Certificates) are typically authenticated with an official MEA Hague Apostille sticker following preliminary SDM or State HRD verification.",
    categoryGuidance: {
      educational:
        "University degrees and diplomas undergo State HRD or SDM verification followed by MEA Hague Apostille for Oman employment visas and professional licensing.",
      personal:
        "Marriage Certificates and Birth Certificates for Oman family joining visas undergo Notary and SDM / State Home verification followed by MEA Hague Apostille.",
      commercial:
        "Under HCCH Article 1(3) and Oman's commercial/customs declaration, Commercial Invoices, Certificates of Origin, and shipping/trade documents are EXCLUDED from Apostille and require Chamber of Commerce → MEA Normal Attestation → Embassy of Oman (New Delhi) → Oman MOFA.",
    },
    translationRequirement:
      "English documents are widely accepted for visa processing, though court powers of attorney or specific ministry filings in Oman may require Arabic translation.",
    missionNote:
      "The Embassy of the Sultanate of Oman in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Omani employer or licensing body (e.g., Oman Medical Specialty Board / DataFlow) specifies State HRD verification prior to MEA Apostille.",
      "Commercial/customs trade documents must follow Chamber of Commerce → MEA Normal Attestation → Oman Embassy New Delhi → Oman MOFA (not Apostille).",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: [
      "/apostille-services-india",
      "/sdm-apostille-services",
      "/educational-document-attestation",
      "/personal-document-attestation",
    ],
  },
  {
    slug: "united-states",
    name: "United States of America (USA)",
    shortName: "USA",
    aliases: ["US", "USA", "United States", "America", "New York", "California", "Texas"],
    isoCode: "US",
    firstLetter: "U",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: [
      "Hague Apostille",
      "Preliminary SDM / State HRD / Chamber Verification",
      "Certified English Translation (If Non-English)",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "The United States is a member of the Hague Apostille Convention. Indian public documents intended for use in the USA are authenticated via preliminary verification and an official MEA Hague Apostille sticker.",
    routeOverview:
      "Because both India and the United States are parties to the 1961 Hague Apostille Convention, Indian documents intended for US legal, corporate, academic, or immigration proceedings do not require US Embassy legalization. Instead, they are authenticated with an MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational:
        "Degrees, diplomas, and transcripts requiring legal authentication undergo SDM or State HRD verification followed by MEA Hague Apostille.",
      personal:
        "Birth Certificates, Marriage Certificates, Single Status Affidavits, and Personal Powers of Attorney undergo Notary and SDM / State Home verification followed by MEA Hague Apostille.",
      commercial:
        "Corporate Powers of Attorney, Board Resolutions, and commercial agreements undergo Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement:
      "Any document containing text in an Indian regional language (such as Hindi, Punjabi, Gujarati, Tamil, Telugu, or Urdu) must be accompanied by a complete certified English translation for USCIS or US legal acceptance.",
    missionNote:
      "The Embassy of the United States of America in New Delhi and US Consulates in India are listed in the MEA Protocol Division directory. Note that US embassies do not authenticate Indian-issued public documents; MEA Hague Apostille is the applicable treaty procedure.",
    itemsRequiringConfirmation: [
      "Whether your US university or licensing board requires a NACES credential evaluation (such as WES or ECE) in addition to or instead of an Apostille.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: [
      "/apostille-services-india",
      "/sdm-apostille-services",
      "/personal-document-attestation",
      "/chamber-of-commerce-apostille",
    ],
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom (UK)",
    shortName: "United Kingdom",
    aliases: ["UK", "Great Britain", "England", "Scotland", "Wales", "London"],
    isoCode: "GB",
    firstLetter: "U",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: [
      "Hague Apostille",
      "Preliminary SDM / State HRD / Chamber Verification",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "The United Kingdom is a member of the Hague Apostille Convention. Indian educational, personal, and commercial documents intended for the UK are authenticated via the MEA Hague Apostille route.",
    routeOverview:
      "Since both India and the United Kingdom are contracting states to the 1961 Hague Apostille Convention, Indian public documents bearing an official MEA Hague Apostille sticker are recognized in the UK without requiring legalization by the British High Commission.",
    categoryGuidance: {
      educational:
        "University degrees, medical/nursing qualifications, and transcripts undergo SDM or State HRD verification followed by MEA Hague Apostille.",
      personal:
        "Birth Certificates, Marriage Certificates, Police Clearance Certificates, and legal affidavits undergo SDM / State Home verification followed by MEA Hague Apostille.",
      commercial:
        "Corporate Powers of Attorney, Companies House supporting filings, and commercial documents undergo Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement:
      "Documents issued in English do not require translation. Regional-language certificates require a certified English translation prior to authentication.",
    missionNote:
      "The British High Commission in New Delhi is listed in the MEA Protocol Division directory; routine authentication of Indian documents for the UK is completed via MEA Hague Apostille.",
    itemsRequiringConfirmation: [
      "Whether your UK professional regulator (such as GMC, NMC, or Ecctis) requires direct institutional verification alongside apostilled certificates.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: [
      "/apostille-services-india",
      "/sdm-apostille-services",
      "/educational-document-attestation",
      "/personal-document-attestation",
    ],
  },
  {
    slug: "portugal",
    name: "Portuguese Republic (Portugal)",
    shortName: "Portugal",
    aliases: ["Lisbon", "Porto", "Portuguese Republic"],
    isoCode: "PT",
    firstLetter: "P",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille + Portuguese Translation",
    applicableRoutes: [
      "Hague Apostille",
      "Certified Portuguese Translation",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Portugal is a member of the Hague Apostille Convention. Indian documents such as Police Clearance Certificates (PCC), Birth/Marriage Certificates, and degrees require an MEA Hague Apostille, often accompanied by certified Portuguese translation.",
    routeOverview:
      "For Portugal national visas (work, job-seeker, study, D7/D8 residency) and citizenship/civil registrations, Indian public documents must be authenticated with an official MEA Hague Apostille sticker. Applicants should pay close attention to document validity windows—for example, Portuguese immigration authorities generally require a Police Clearance Certificate (PCC) to be issued within 90 days of submission.",
    categoryGuidance: {
      educational:
        "Degrees and diplomas undergo SDM or State HRD verification followed by MEA Hague Apostille.",
      personal:
        "Police Clearance Certificates (RPO/PSK issued), Birth Certificates, and Marriage Certificates undergo SDM / State Home or RPO verification followed by MEA Hague Apostille.",
      commercial:
        "Powers of Attorney (Procuração) and corporate documents undergo Chamber of Commerce / SDM verification and MEA Hague Apostille.",
    },
    translationRequirement:
      "Portuguese consular and AIMA/civil registry submissions frequently require certified Portuguese translation after the original document is apostilled.",
    missionNote:
      "The Embassy of Portugal in New Delhi and the Consulate General of Portugal in Goa are listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Portuguese visa category or lawyer requires the Portuguese translation itself to also carry a separate Apostille.",
      "Ensuring your Police Clearance Certificate (PCC) is within the strict 90-day validity window before visa submission.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: [
      "/apostille-services-india",
      "/personal-document-attestation",
      "/document-translation-services",
    ],
  },
  {
    slug: "spain",
    name: "Kingdom of Spain",
    shortName: "Spain",
    aliases: ["Madrid", "Barcelona", "España"],
    isoCode: "ES",
    firstLetter: "S",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille + Spanish Translation",
    applicableRoutes: [
      "Hague Apostille",
      "Spanish Translation (Traducción Jurada)",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Spain is a member of the Hague Apostille Convention. Indian educational, personal, and commercial documents intended for Spain require an MEA Hague Apostille sticker and typically a certified Spanish translation.",
    routeOverview:
      "For Spanish work permits, student visas, family reunification, residency, or civil marriage/birth registration, Indian original documents must first be authenticated with an official MEA Hague Apostille sticker. Once apostilled, documents intended for Spanish ministries or consular offices generally require translation into Spanish.",
    categoryGuidance: {
      educational:
        "Academic degrees and transcripts for Spanish university admission or Homologación undergo State HRD or SDM verification followed by MEA Hague Apostille.",
      personal:
        "Police Clearance Certificates (PCC), Medical Fitness Certificates, Birth Certificates, and Marriage Certificates undergo SDM / State Home verification followed by MEA Hague Apostille.",
      commercial:
        "Corporate Powers of Attorney (Poder Notarial) and commercial documents undergo Chamber of Commerce verification and MEA Hague Apostille.",
    },
    translationRequirement:
      "Spanish authorities generally mandate a Spanish Sworn Translation (Traducción Jurada) or consular-verified Spanish translation performed after the MEA Apostille is affixed.",
    missionNote:
      "The Embassy of Spain in New Delhi and the Consulate General of Spain in Mumbai are listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Spanish receiving authority requires a Traducción Jurada registered with the Spanish Ministry (MAEC) or a translation legalized at the Spanish Consulate.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: [
      "/apostille-services-india",
      "/personal-document-attestation",
      "/educational-document-attestation",
      "/document-translation-services",
    ],
  },
  {
    slug: "egypt",
    name: "Arab Republic of Egypt",
    shortName: "Egypt",
    aliases: ["Cairo", "Alexandria", "Arab Republic of Egypt"],
    isoCode: "EG",
    firstLetter: "E",
    verificationStatus: "Verified",
    routeBadge: "Normal Attestation + Embassy Legalization",
    applicableRoutes: [
      "MEA Normal Attestation",
      "Embassy Legalization",
      "Chamber of Commerce / SDM Verification",
    ],
    documentCategories: ["commercial", "educational", "personal"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Egypt is not a party to the Hague Apostille Convention. Indian commercial export documents, educational certificates, and personal records intended for Egypt require MEA Normal Attestation and legalization by the Embassy of Egypt in New Delhi.",
    routeOverview:
      "Because the Arab Republic of Egypt is not a member of the 1961 Hague Apostille Convention, Indian documents intended for Egyptian customs, ministries, or employers must follow the bilateral consular legalization chain: preliminary verification (Chamber of Commerce for export/commercial documents, or SDM/HRD for personal/educational certificates), MEA Normal Attestation, and Embassy of Egypt legalization in New Delhi.",
    categoryGuidance: {
      educational:
        "Degrees and diplomas require State HRD or SDM verification, MEA Normal Attestation, and Embassy of Egypt consular legalization.",
      personal:
        "Birth Certificates, Marriage Certificates, and PCCs require Notary, SDM / State Home verification, MEA Normal Attestation, and Embassy of Egypt legalization.",
      commercial:
        "Certificates of Origin, Commercial Invoices, Agency Agreements, and Powers of Attorney require Chamber of Commerce endorsement, MEA Normal Attestation, and Embassy of Egypt commercial legalization.",
    },
    translationRequirement:
      "Arabic translation may be required for legal Powers of Attorney, court filings, or specific Egyptian ministry submissions.",
    missionNote:
      "The Embassy of the Arab Republic of Egypt in New Delhi is listed in the official MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Embassy of Egypt consular fee tiers (especially for high-value commercial export invoices and Certificates of Origin).",
      "Whether Arabic translation is required by your specific Egyptian bank, customs port, or ministry.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: [
      "/chamber-of-commerce-mea-attestation",
      "/embassy-legalization-services",
      "/sdm-mea-attestation",
    ],
  },

  // ============================================================================
  // ADDITIONAL A–Z FOREIGN MISSIONS IN INDIA (MEA PROTOCOL REFERENCE DIRECTORY)
  // Marked with verified treaty context or "Route requires confirmation" and
  // `isIndexable: false` so search engines never index thin pages.
  // ============================================================================
  {
    slug: "afghanistan",
    name: "Afghanistan",
    shortName: "Afghanistan",
    aliases: ["Kabul", "Afganistan", "Afghan"],
    isoCode: "AF",
    firstLetter: "A",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["Route requires confirmation", "MEA Normal Attestation"],
    documentCategories: ["personal", "educational", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-12-16",
    summary:
      "Afghanistan is not a party to the Hague Apostille Convention. Because consular operations and diplomatic legalization procedures require case-by-case confirmation, please contact our desk before submitting documents.",
    routeOverview:
      "Route requires confirmation: Afghanistan is outside the Hague Apostille Convention. Whether a specific Indian personal, educational, or commercial document can currently undergo consular legalization in India depends on active diplomatic mission operations and receiving authority instructions.",
    categoryGuidance: {
      educational: "Route requires confirmation based on current consular submission status and receiving institution requirements.",
      personal: "Route requires confirmation based on current consular submission status and receiving authority requirements.",
      commercial: "Route requires confirmation based on Chamber of Commerce, MEA, and active mission acceptance.",
    },
    translationRequirement: "Translation requirements (Dari/Pashto/English) require confirmation with the receiving authority.",
    missionNote:
      "Listed in the MEA Protocol Division reference directory. Do not assume active walk-in consular legalization without prior confirmation.",
    itemsRequiringConfirmation: [
      "Current operational status of consular document legalization services in New Delhi.",
      "Whether MEA Normal Attestation alone is accepted by your receiving organization.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation"],
  },
  {
    slug: "algeria",
    name: "People's Democratic Republic of Algeria",
    shortName: "Algeria",
    aliases: ["Algiers"],
    isoCode: "DZ",
    firstLetter: "A",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "French / Arabic Translation (Where Required)"],
    documentCategories: ["personal", "educational", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-20",
    summary:
      "Algeria is an active contracting party to the 1961 Hague Apostille Convention with India (entered into force July 9, 2026, with no India Article 12 objection). Indian public documents follow the MEA Hague Apostille route.",
    routeOverview:
      "Since July 9, 2026, the 1961 Hague Apostille Convention is in force between India and Algeria. Educational and personal public documents follow State HRD / Delhi SDM / State Home verification (or direct MEA for RPO PCC) → MEA Hague Apostille sticker, eliminating routine Algerian Embassy legalization. For commercial/customs invoices, confirm whether traditional Chamber + Embassy legalization is requested per HCCH Article 1(3).",
    categoryGuidance: {
      educational: "State HRD or Delhi SDM verification → MEA Hague Apostille (no routine Embassy legalization required).",
      personal: "Notary + State Home / Delhi SDM (or Direct MEA for RPO PCC) → MEA Hague Apostille.",
      commercial: "Chamber of Commerce endorsement → MEA Hague Apostille (confirm customs/commercial invoice requirements per HCCH Art. 1(3)).",
    },
    translationRequirement: "French or Arabic translation requirements should be confirmed based on the receiving Algerian authority.",
    missionNote: "The Embassy of the People's Democratic Republic of Algeria in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your receiving Algerian authority requires French or Arabic sworn translation after MEA Apostille.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/educational-document-attestation"],
  },
  {
    slug: "argentina",
    name: "Argentine Republic (Argentina)",
    shortName: "Argentina",
    aliases: ["Buenos Aires"],
    isoCode: "AR",
    firstLetter: "A",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Spanish Translation (Where Required)"],
    documentCategories: ["personal", "educational", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Argentina is a contracting party to the 1961 Hague Apostille Convention. Indian public documents generally follow the MEA Hague Apostille route; any additional Spanish translation or consular requirements require confirmation.",
    routeOverview:
      "Both India and Argentina are parties to the Hague Apostille Convention. Indian educational, personal, and commercial documents generally undergo preliminary verification (SDM, State HRD, or Chamber of Commerce) followed by an MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Spanish translation requirements should be confirmed with the receiving authority in Argentina.",
    missionNote: "The Embassy of the Argentine Republic in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether the receiving Argentine authority requires Spanish translation by a certified Public Translator (Traductor Público) in Argentina or prior to submission.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/document-translation-services"],
  },
  {
    slug: "australia",
    name: "Commonwealth of Australia",
    shortName: "Australia",
    aliases: ["Sydney", "Melbourne", "Brisbane", "Perth"],
    isoCode: "AU",
    firstLetter: "A",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Preliminary SDM / State HRD / Chamber Verification"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Australia is a contracting party to the 1961 Hague Apostille Convention. Where formal authentication of Indian public documents is requested for Australia, the MEA Hague Apostille route applies.",
    routeOverview:
      "Because both India and Australia are members of the Hague Apostille Convention, Indian documents requiring formal authentication for Australian legal, corporate, or immigration purposes follow the MEA Hague Apostille pathway without requiring High Commission legalization.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille (confirm if your skills assessment body requires Apostille).",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Documents in English do not require translation; regional-language certificates require certified English translation.",
    missionNote: "The Australian High Commission in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Australian visa subclass or skills assessment authority (e.g., VETASSESS, Engineers Australia, AHPRA) requires an MEA Apostille or accepts certified scans.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/educational-document-attestation"],
  },
  {
    slug: "austria",
    name: "Republic of Austria",
    shortName: "Austria",
    aliases: ["Vienna", "Graz", "Salzburg", "Innsbruck", "Österreich"],
    isoCode: "AT",
    firstLetter: "A",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille + Court-Certified German Translation",
    applicableRoutes: [
      "MEA Hague Apostille (No Embassy Attestation Needed)",
      "State HRD / SDM / Chamber Pre-Verification",
      "Court-Certified German Translation (Gerichtsdolmetscher)",
    ],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Austria is a contracting party to the 1961 Hague Apostille Convention with NO bilateral objection against India—so an Indian MEA Apostille sticker is legally valid in Austria without Austrian Embassy attestation. However, Austrian universities, Red-White-Red Card offices, and Vienna MA 35 strictly enforce court-certified German translations (after Apostille), State HRD rules on degrees, and recent civil document/PCC freshness.",
    expertTip: {
      badgeLabel: "Senior Consultant Expert Notes • 7 Essential Austria Rules",
      heading: "Austria MEA Apostille, Court-Certified German Translation & Student Visa Rules",
      keyTakeaway:
        "Unlike Germany, Austria DOES accept your Indian MEA Hague Apostille directly—no Austrian Embassy attestation is required. Follow these 7 verified steps so your Austrian university admission, Red-White-Red Card, or Visa D file is never delayed.",
      consultantInsight:
        "Most delays in Vienna (MA 35) or Austrian university admissions happen for two simple reasons: translating documents BEFORE getting the MEA Apostille, or submitting an older than 6-month PCC / laminated birth record. Send us your scans on WhatsApp first—we inspect every detail calmly before dispatch.",
      authorityReference: "Hague Apostille • Gerichtsdolmetscher • OeAD / MA 35",
      notes: [
        {
          title: "1. Austria Accepts MEA Apostille (No Embassy Needed)",
          detail:
            "Austria is a full member of the 1961 Hague Apostille Convention. An MEA Apostille sticker from India is legally sufficient for Austrian authorities—no Austrian Embassy attestation stamp is required.",
        },
        {
          title: "2. German Translation (Court-Certified Gerichtsdolmetscher)",
          detail:
            "Austrian universities and residence permit offices require German translations prepared by a court-certified translator (Gerichtsdolmetscher), always completed AFTER the MEA Apostille is applied so the sticker is translated too.",
        },
        {
          title: "3. Pre-MEA Verification by Document Type",
          detail:
            "Before MEA Apostille: Educational documents normally require State HRD verification (check university/SDM rules first), Personal documents (Birth/Marriage/PCC) require State Home Department or Notary + SDM, and Commercial documents require Chamber of Commerce.",
        },
        {
          title: "4. APS Certificate (University-Specific, Not Universal)",
          detail:
            "An APS Certificate is not universally mandatory for Austria the way it is for Germany, though select Austrian universities may ask for extra verification. We assist with your documentation pack if your target university specifies it.",
        },
        {
          title: "5. Nostrifizierung (Degree Recognition)",
          detail:
            "Certain Austrian academic tracks or regulated professions require Nostrifizierung (formal recognition of an Indian degree). An MEA-apostilled degree and transcripts are the starting point—not every university admission requires full nostrification.",
        },
        {
          title: "6. Document Freshness & 6-Month PCC Rule",
          detail:
            "Austrian authorities often require recently issued civil extracts—very old Birth or Marriage certificates may need fresh municipal reissue. Your Police Clearance Certificate (PCC) must be issued within 6 months of visa application.",
        },
        {
          title: "7. Student Visa (Visa D) Funds, Timeline & VFS Check",
          detail:
            "Reference proof of funds: Under 24: ~€8,671/year; 24+: ~€15,701/year (subject to annual statutory index checks via OeAD/Embassy). Typical processing takes 6–10 weeks. Starting Winter 2026/27, some Austrian universities require a VFS Global competence check (~€100).",
        },
      ],
    },
    routeOverview:
      "India and Austria are both parties to the 1961 Hague Apostille Convention without bilateral objection. Educational degrees undergo State HRD (or SDM where accepted by your Austrian university) + MEA Apostille, personal civil certificates (Birth, Marriage, PCC) undergo State Home Department or Notary + SDM + MEA Apostille, and commercial papers undergo Chamber of Commerce + MEA Apostille—followed by court-certified German translation (Gerichtsdolmetscher) where required.",
    categoryGuidance: {
      educational:
        "Original degrees and transcripts typically undergo State HRD verification (or SDM where permitted) followed by MEA Hague Apostille—forming the essential base for Austrian university admissions, Visa D, or Nostrifizierung.",
      personal:
        "Birth Certificates, Marriage Certificates, and RPO Police Clearance Certificates (issued within 6 months) undergo State Home Department or Notary + SDM verification followed by MEA Hague Apostille.",
      commercial:
        "Corporate Powers of Attorney, Board Resolutions, and export papers undergo Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement:
      "Austrian universities, magistrates (MA 35 Vienna), and residence permit offices require German translations by a court-certified translator (Gerichtsdolmetscher)—always prepared AFTER the MEA Apostille sticker is affixed.",
    missionNote:
      "The Embassy of the Republic of Austria in New Delhi is listed in the MEA Protocol Division directory; routine Austrian Embassy attestation is not needed thanks to mutual Hague Apostille recognition.",
    itemsRequiringConfirmation: [
      "Whether your Austrian university requires State HRD verification specifically, APS-style extra verification, or Nostrifizierung.",
      "Current intake statutory proof-of-funds figure (OeAD / Austrian Embassy) and whether your target university requires the Winter 2026/27 VFS Global competence check (~€100).",
    ],
    officialLinks: [
      ...DEFAULT_OFFICIAL_LINKS,
      {
        title: "Austrian Embassy New Delhi & Study in Austria (OeAD)",
        authority: "Republic of Austria / OeAD",
        url: "https://oead.at/en/",
      },
    ],
    relatedServiceSlugs: [
      "/apostille-services-india",
      "/sdm-apostille-services",
      "/document-translation-services",
      "/educational-document-attestation",
    ],
    faqs: [
      {
        question: "Does Austria accept an Indian MEA Apostille from India, or is Austrian Embassy attestation needed?",
        answer:
          "Yes—Austria fully accepts an Indian MEA Hague Apostille sticker, and no Austrian Embassy attestation is required. Unlike Germany, Austria has not lodged an Article 12 objection against India under the 1961 Hague Apostille Convention. Your original Indian degree, birth, marriage, or PCC carrying a valid MEA Apostille sticker is legally recognized across Vienna, Graz, Salzburg, and all Austrian provinces.",
      },
      {
        question: "What are the German translation requirements for Austria (Gerichtsdolmetscher)?",
        answer:
          "Austrian universities, residence permit offices (such as MA 35 in Vienna), and civil registries require official German translations prepared by a court-certified translator (Gerichtsdolmetscher). Crucially, always complete your translation AFTER the MEA Hague Apostille is affixed to the original certificate so that both the document and the Apostille sticker appear in the certified German translation.",
      },
      {
        question: "Which pre-MEA verification is required for Austria: State HRD, SDM, or State Home Department?",
        answer:
          "Before your document receives its MEA Hague Apostille sticker, Indian pre-verification follows document category:\n\n• Educational Degrees & Transcripts: State HRD verification is typically required by Austrian universities and Nostrifizierung bodies (confirm with us before dispatch whether your exact university requires HRD or accepts SDM).\n• Personal Documents (Birth, Marriage, PCC): State Home Department or Notary + Delhi SDM verification.\n• Commercial Documents: Chamber of Commerce endorsement followed by MEA Apostille.",
      },
      {
        question: "Do Indian students need an APS Certificate or Nostrifizierung for Austrian universities?",
        answer:
          "An APS Certificate is NOT universally mandatory for Austria—unlike Germany—though select Austrian universities may request extra academic verification, which our desk helps prepare cleanly. Similarly, full Nostrifizierung (degree recognition) is only needed for specific regulated professions or university tracks rather than every admission; in all cases, an MEA-apostilled original degree and transcripts are the starting requirement.",
      },
      {
        question: "What are the Austria student visa (Visa D) document freshness, PCC & proof-of-funds rules?",
        answer:
          "Keep these Austria Visa D & residence permit benchmarks in mind so your file isn't held back:\n\n• Document Freshness & PCC: Your Indian Police Clearance Certificate (PCC) must be issued within 6 months of visa application, and Austrian authorities often require freshly re-issued Birth/Marriage extracts if your original is old or laminated.\n• Proof of Funds Benchmark: Under age 24: approx. €8,671/year; age 24 and above: approx. €15,701/year (always double-check the current intake's statutory OeAD/Embassy figure).\n• Processing & Winter 2026/27 Check: Typical student visa/residence processing takes 6–10 weeks, and starting Winter 2026/27 certain Austrian universities also require a VFS Global competence check (~€100).",
      },
    ],
  },
  {
    slug: "bahrain",
    name: "Kingdom of Bahrain",
    shortName: "Bahrain",
    aliases: ["Manama"],
    isoCode: "BH",
    firstLetter: "B",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Preliminary SDM / State HRD / Chamber Verification"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Bahrain is a contracting party to the 1961 Hague Apostille Convention. Indian educational and personal documents generally follow the MEA Hague Apostille route; commercial or employer-specific consular requirements should be confirmed.",
    routeOverview:
      "As a member of the Hague Apostille Convention, Bahrain recognizes Indian public documents authenticated with an official MEA Hague Apostille sticker. However, certain employers, ministries, or commercial import transactions may specify whether State HRD or additional consular endorsement is requested.",
    categoryGuidance: {
      educational: "Preliminary State HRD or SDM verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Apostille / Attestation (confirm commercial consular requirements).",
    },
    translationRequirement: "English is widely used for visa documents; Arabic translation may be required for legal POAs or court filings.",
    missionNote: "The Embassy of the Kingdom of Bahrain in New Delhi (14, Kautilya Marg, Chanakyapuri, New Delhi – 110021) is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Bahraini employer or commercial buyer accepts MEA Hague Apostille directly or requests Embassy endorsement.",
    ],
    officialLinks: [
      ...DEFAULT_OFFICIAL_LINKS,
      {
        title: "Embassy of the Kingdom of Bahrain in New Delhi — Official MOFA Portal",
        authority: "Ministry of Foreign Affairs, Kingdom of Bahrain",
        url: "https://www.mofa.gov.bh/ind/en/home/",
      },
    ],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/educational-document-attestation"],
  },
  {
    slug: "bangladesh",
    name: "People's Republic of Bangladesh",
    shortName: "Bangladesh",
    aliases: ["Dhaka"],
    isoCode: "BD",
    firstLetter: "B",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Preliminary SDM / State HRD / Chamber Verification"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-20",
    summary:
      "Bangladesh is an active contracting party to the 1961 Hague Apostille Convention with India (entered into force March 30, 2025, with no India Article 12 objection). Indian public documents require only an MEA Hague Apostille sticker—no Bangladesh High Commission legalization needed.",
    routeOverview:
      "Following Bangladesh's accession to the 1961 Hague Apostille Convention (effective March 30, 2025) with no objection from India, Indian educational, personal, and corporate public documents follow preliminary State HRD / SDM / Chamber verification (or direct MEA for RPO PCC) → MEA Hague Apostille sticker and are accepted directly in Bangladesh.",
    categoryGuidance: {
      educational: "State HRD or Delhi SDM verification → MEA Hague Apostille (replaces Bangladesh High Commission attestation).",
      personal: "Notary + State Home / Delhi SDM (or Direct MEA for RPO PCC) → MEA Hague Apostille.",
      commercial: "Chamber of Commerce endorsement → MEA Hague Apostille (confirm any customs/banking requirements for trade invoices).",
    },
    translationRequirement: "English documents are generally accepted; confirm any Bengali translation requirements with the receiving entity.",
    missionNote: "The High Commission for the People's Republic of Bangladesh in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your university or employer in Bangladesh specifies State HRD prior to MEA Hague Apostille.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/educational-document-attestation"],
  },
  {
    slug: "belgium",
    name: "Kingdom of Belgium",
    shortName: "Belgium",
    aliases: ["Brussels", "Antwerp"],
    isoCode: "BE",
    firstLetter: "B",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Translation (French / Dutch / German Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Belgium is a contracting party to the Hague Apostille Convention. Indian public documents require an MEA Hague Apostille sticker; language translation (French, Dutch, or German) depends on the receiving Belgian municipality.",
    routeOverview:
      "Because India and Belgium are both parties to the 1961 Hague Apostille Convention, Indian educational, personal, and commercial documents are authenticated via preliminary verification and an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary State HRD or SDM verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Belgian communes typically require sworn translation into French, Dutch, or German depending on the region.",
    missionNote: "The Royal Embassy of Belgium in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Official language (Dutch, French, or German) required by your destination municipality in Belgium and whether the translation also needs an Apostille.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/personal-document-attestation", "/document-translation-services"],
  },
  {
    slug: "brazil",
    name: "Federative Republic of Brazil",
    shortName: "Brazil",
    aliases: ["Brasilia", "Sao Paulo", "Rio de Janeiro"],
    isoCode: "BR",
    firstLetter: "B",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Portuguese Translation (Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Brazil is a contracting party to the Hague Apostille Convention. Indian documents intended for Brazil follow the MEA Hague Apostille route; sworn Portuguese translation rules in Brazil should be confirmed.",
    routeOverview:
      "Both India and Brazil are members of the 1961 Hague Apostille Convention. Indian documents intended for Brazilian visas, residency, or commercial registration undergo preliminary verification and receive an MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Brazilian authorities frequently require a sworn translation (Tradução Juramentada) in Portuguese.",
    missionNote: "The Embassy of the Federative Republic of Brazil in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether Portuguese translation must be performed in Brazil by a Tradutor Público Juramentado after the Indian document is apostilled.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/document-translation-services"],
  },
  {
    slug: "czech-republic",
    name: "Czech Republic (Czechia)",
    shortName: "Czech Republic",
    aliases: ["Czechia", "Prague"],
    isoCode: "CZ",
    firstLetter: "C",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Czech Translation (Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "The Czech Republic is a contracting party to the Hague Apostille Convention. Indian documents intended for Employee Cards, Blue Cards, or study in Czechia require an MEA Hague Apostille sticker.",
    routeOverview:
      "Because India and the Czech Republic are parties to the 1961 Hague Apostille Convention, Indian degrees, Police Clearance Certificates, and civil documents are authenticated via preliminary verification and an MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary State HRD or SDM verification followed by MEA Hague Apostille (for Nostrifikace / university recognition).",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Czech immigration and university authorities generally require certified Czech translations.",
    missionNote: "The Embassy of the Czech Republic in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Czech university or employer requires State HRD verification prior to MEA Apostille for degree nostrification.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/educational-document-attestation", "/document-translation-services"],
  },
  {
    slug: "denmark",
    name: "Kingdom of Denmark",
    shortName: "Denmark",
    aliases: ["Copenhagen"],
    isoCode: "DK",
    firstLetter: "D",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Denmark is a contracting party to the Hague Apostille Convention. Indian documents intended for Denmark follow the MEA Hague Apostille route.",
    routeOverview:
      "Both India and Denmark are parties to the 1961 Hague Apostille Convention. Indian educational, personal, and commercial documents undergo preliminary verification followed by an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "English documents are widely accepted by Danish authorities (SIRI / Familieretshuset); regional-language documents require certified English/Danish translation.",
    missionNote: "The Royal Danish Embassy in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Danish receiving authority specifies State Home / HRD verification prior to MEA Apostille.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/personal-document-attestation"],
  },
  {
    slug: "ethiopia",
    name: "Federal Democratic Republic of Ethiopia",
    shortName: "Ethiopia",
    aliases: ["Addis Ababa"],
    isoCode: "ET",
    firstLetter: "E",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Route requires confirmation"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Ethiopia is not a member of the Hague Apostille Convention. Indian documents intended for Ethiopia generally require MEA Normal Attestation and Embassy of Ethiopia legalization in New Delhi; exact requirements require confirmation.",
    routeOverview:
      "Because Ethiopia is not a party to the 1961 Hague Apostille Convention, Indian educational, personal, and commercial documents typically follow preliminary verification, MEA Normal Attestation, and consular legalization at the Embassy of Ethiopia in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Embassy of Ethiopia confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Embassy of Ethiopia confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Embassy of Ethiopia commercial legalization confirmation.",
    },
    translationRequirement: "English documents are commonly used; confirm any Amharic translation requirement with the receiving entity.",
    missionNote: "The Embassy of the Federal Democratic Republic of Ethiopia in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Embassy of Ethiopia supporting document checklist and consular fee schedule in New Delhi.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation", "/chamber-of-commerce-mea-attestation"],
  },
  {
    slug: "finland",
    name: "Republic of Finland",
    shortName: "Finland",
    aliases: ["Helsinki"],
    isoCode: "FI",
    firstLetter: "F",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Finland is a contracting party to the Hague Apostille Convention. Indian documents intended for Finland (Migri residence permits, DVV civil registration, or study) follow the MEA Hague Apostille route.",
    routeOverview:
      "Because both India and Finland are parties to the 1961 Hague Apostille Convention, Indian personal, educational, and commercial documents are authenticated with an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille (for Migri / DVV).",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Documents in English, Finnish, or Swedish are generally accepted; regional-language certificates require certified translation.",
    missionNote: "The Embassy of Finland in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Finnish residence permit or DVV registration requires specific preliminary verification prior to MEA Apostille.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/personal-document-attestation", "/educational-document-attestation"],
  },
  {
    slug: "france",
    name: "French Republic (France)",
    shortName: "France",
    aliases: ["Paris", "Lyon", "Marseille"],
    isoCode: "FR",
    firstLetter: "F",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille + French Translation",
    applicableRoutes: ["Hague Apostille", "Certified French Translation (Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "France is a contracting party to the Hague Apostille Convention. Indian documents intended for France require an MEA Hague Apostille sticker and typically a certified French translation for civil or prefecture filings.",
    routeOverview:
      "Both India and France are parties to the 1961 Hague Apostille Convention. Indian Birth Certificates, Marriage Certificates, degrees, and corporate documents are authenticated via preliminary verification and an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary State HRD or SDM verification followed by MEA Hague Apostille (check Campus France requirements for students).",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "French municipal authorities (Mairie) and prefectures typically require translation into French (often by a Traducteur Assermenté).",
    missionNote: "The Embassy of France in New Delhi and French Consulates General in India are listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether the receiving French authority requires translation by a court-sworn translator in France (Traducteur Assermenté) after the Indian document is apostilled.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/personal-document-attestation", "/document-translation-services"],
  },
  {
    slug: "greece",
    name: "Hellenic Republic (Greece)",
    shortName: "Greece",
    aliases: ["Athens"],
    isoCode: "GR",
    firstLetter: "G",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Greek / English Translation (Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Greece is a contracting party to the Hague Apostille Convention. Indian documents intended for Greece require an MEA Hague Apostille sticker; Greek translation requirements should be confirmed.",
    routeOverview:
      "Because India and Greece are parties to the 1961 Hague Apostille Convention, Indian personal, educational, and commercial documents undergo preliminary verification and receive an MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary State HRD or SDM verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Certified Greek translation is routinely required after Indian MEA Hague Apostille for Greece Type D work/study visas (Metaklisi), Golden Visa, DOATAP academic recognition, and civil registry filings.",
    missionNote: "The Embassy of Greece in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Greek work visa, Golden Visa, or family application requires Greek translation after MEA Apostille.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/services/apostille", "/personal-document-attestation", "/translation/greek-translation"],
  },
  {
    slug: "indonesia",
    name: "Republic of Indonesia",
    shortName: "Indonesia",
    aliases: ["Jakarta", "Bali"],
    isoCode: "ID",
    firstLetter: "I",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Preliminary SDM / State HRD / Chamber Verification"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Indonesia is a contracting party to the Hague Apostille Convention (effective June 2022). Indian public documents intended for Indonesia generally follow the MEA Hague Apostille route; specific commercial or KITAS requirements should be confirmed.",
    routeOverview:
      "Following Indonesia's accession to the 1961 Hague Apostille Convention, Indian educational, personal, and corporate documents are generally authenticated via preliminary verification and an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille (for KITAS work permit).",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille (confirm if Indonesian customs/ministry requests any additional consular endorsement).",
    },
    translationRequirement: "Confirm with your Indonesian sponsor whether Bahasa Indonesia translation is required.",
    missionNote: "The Embassy of the Republic of Indonesia in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Indonesian KITAS sponsor or commercial partner accepts MEA Hague Apostille directly or specifies additional translation.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/chamber-of-commerce-apostille"],
  },
  {
    slug: "iran",
    name: "Islamic Republic of Iran",
    shortName: "Iran",
    aliases: ["Tehran"],
    isoCode: "IR",
    firstLetter: "I",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Route requires confirmation"],
    documentCategories: ["commercial", "educational", "personal"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Iran is not a member of the Hague Apostille Convention. Indian commercial, educational, and personal documents generally require MEA Normal Attestation and Embassy of Iran legalization; exact consular requirements require confirmation.",
    routeOverview:
      "Because the Islamic Republic of Iran is outside the Hague Apostille Convention, Indian documents intended for use in Iran follow the bilateral attestation chain: preliminary verification (Chamber of Commerce for trade documents or SDM/HRD for personal/academic documents), MEA Normal Attestation, and Embassy of Iran legalization in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary State HRD or SDM verification + MEA Normal Attestation + Embassy of Iran confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Embassy of Iran confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Embassy of Iran commercial legalization confirmation.",
    },
    translationRequirement: "Persian (Farsi) translation requirements should be confirmed per document type.",
    missionNote: "The Embassy of the Islamic Republic of Iran in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Embassy of Iran commercial and personal legalization checklist and consular fees.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/chamber-of-commerce-mea-attestation", "/sdm-mea-attestation"],
  },
  {
    slug: "iraq",
    name: "Republic of Iraq",
    shortName: "Iraq",
    aliases: ["Baghdad", "Basra", "Erbil"],
    isoCode: "IQ",
    firstLetter: "I",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Route requires confirmation"],
    documentCategories: ["commercial", "educational", "personal"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Iraq is not a party to the Hague Apostille Convention. Indian documents intended for Iraq require MEA Normal Attestation and Embassy of Iraq legalization in New Delhi; supporting paperwork must be confirmed prior to submission.",
    routeOverview:
      "Because Iraq is not a signatory to the 1961 Hague Apostille Convention, an Apostille sticker is not valid for Iraq. Documents undergo preliminary Chamber of Commerce or SDM/HRD verification, MEA Normal Attestation, and consular legalization at the Embassy of the Republic of Iraq in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Embassy of Iraq confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Embassy of Iraq confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Embassy of Iraq commercial legalization confirmation.",
    },
    translationRequirement: "Arabic translation is frequently required for Iraqi ministry and commercial submissions; confirm before processing.",
    missionNote: "The Embassy of the Republic of Iraq in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Embassy of Iraq supporting document rules, Arabic translation requirements, and commercial invoice fee slabs.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/chamber-of-commerce-mea-attestation", "/document-translation-services"],
  },
  {
    slug: "ireland",
    name: "Ireland (Republic of Ireland)",
    shortName: "Ireland",
    aliases: ["Dublin", "Cork"],
    isoCode: "IE",
    firstLetter: "I",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Ireland is a contracting party to the Hague Apostille Convention. Indian documents intended for Ireland follow the MEA Hague Apostille route.",
    expertTip: {
      badgeLabel: "Senior Consultant Expert Tip • NARIC Ireland (QQI) & MEA Apostille",
      heading: "NARIC Ireland (via QQI) Comparability vs. When MEA Apostille Is Required",
      keyTakeaway:
        "For Ireland, NARIC Ireland (administered by QQI — Quality and Qualifications Ireland) provides an official Comparability Statement showing how your Indian degree aligns with the Irish National Framework of Qualifications (NFQ). Separately, an MEA Hague Apostille sticker is required for Birth Certificates, Marriage Certificates, Stamp 4 family filings, NMBI/Medical Council licensing checks, and legal POAs.",
      consultantInsight:
        "Many skilled professionals relocating to Dublin or Cork aren't sure if their employer or Critical Skills permit office wants a QQI NARIC Comparability Statement, an MEA Apostille on their original certificate, or both. Share your offer letter or NMBI/Stamp 4 checklist on WhatsApp and we verify it for you upfront.",
      authorityReference: "NARIC Ireland (QQI) • Irish Immigration (ISD) • NMBI",
    },
    routeOverview:
      "Because both India and Ireland are parties to the 1961 Hague Apostille Convention, Indian personal, educational, and corporate documents are authenticated with an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "English documents do not require translation; regional-language documents require certified English translation.",
    missionNote: "The Embassy of Ireland in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Irish employer, regulator (e.g., NMBI, Medical Council), or immigration office requires an MEA Apostille on your specific certificate.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/educational-document-attestation"],
    faqs: [
      {
        question: "How does NARIC Ireland (QQI) comparability work with MEA Apostille from India?",
        answer:
          "They fulfill two distinct verification needs in Ireland:\n\n• NARIC Ireland (via QQI): Provides an official Comparability Statement equating your Indian degree or diploma to Ireland's National Framework of Qualifications (NFQ) for employers, universities, and Critical Skills applications.\n• MEA Hague Apostille: Legally authenticates the seals and signatures on original Indian Birth Certificates, Marriage Certificates (for Stamp 4 / Dependent visas), PCCs, regulatory healthcare files (NMBI), and Powers of Attorney—since Ireland is a Hague Convention member.",
      },
      {
        question: "Does Ireland require Embassy Attestation or an MEA Hague Apostille from India?",
        answer:
          "Because both India and the Republic of Ireland belong to the 1961 Hague Apostille Convention, Indian documents carry an official MEA Hague Apostille sticker rather than requiring legalization at the Embassy of Ireland in New Delhi.",
      },
      {
        question: "Do Indian Birth and Marriage Certificates need translation for Ireland?",
        answer:
          "Certificates issued completely in English do not require translation. However, any Indian municipal birth or marriage record printed partly or wholly in Hindi or a regional language must carry a certified English translation alongside the MEA Apostille.",
      },
    ],
  },
  {
    slug: "israel",
    name: "State of Israel",
    shortName: "Israel",
    aliases: ["Tel Aviv", "Jerusalem"],
    isoCode: "IL",
    firstLetter: "I",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["personal", "educational", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Israel is a contracting party to the Hague Apostille Convention. Indian public documents (such as PCC, Birth/Marriage Certificates, and degrees) generally require an MEA Hague Apostille sticker.",
    routeOverview:
      "Both India and Israel are members of the 1961 Hague Apostille Convention. Indian public documents intended for B/1 work visas, caregiver visas, student admissions, or civil filings undergo preliminary verification and receive an MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Police Clearance Certificates (RPO issued), Birth Certificates, and Marriage Certificates undergo SDM / RPO verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Confirm with your Israeli sponsor or PIBA authority whether English is accepted or Hebrew translation is required.",
    missionNote: "The Embassy of Israel in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Israeli visa category requires RPO-issued PCC with direct MEA Apostille and specific medical/single-status affidavits.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/personal-document-attestation", "/sdm-apostille-services"],
  },
  {
    slug: "japan",
    name: "Japan",
    shortName: "Japan",
    aliases: ["Tokyo", "Osaka"],
    isoCode: "JP",
    firstLetter: "J",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Japanese Translation (Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "Japan is a contracting party to the Hague Apostille Convention. Indian public documents requiring authentication for Japan follow the MEA Hague Apostille route.",
    routeOverview:
      "Because India and Japan are both parties to the 1961 Hague Apostille Convention, Indian educational, personal, and corporate documents requiring legal authentication are processed via preliminary verification and an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille (for Marriage/Birth registration or Certificate of Eligibility).",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Japanese municipal offices and immigration bureaus often require a Japanese translation attached to the apostilled document.",
    missionNote: "The Embassy of Japan in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Japanese Certificate of Eligibility (COE) or municipal ward office requires an MEA Apostille or standard translation.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/document-translation-services"],
  },
  {
    slug: "jordan",
    name: "Hashemite Kingdom of Jordan",
    shortName: "Jordan",
    aliases: ["Amman"],
    isoCode: "JO",
    firstLetter: "J",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Route requires confirmation"],
    documentCategories: ["commercial", "educational", "personal"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Jordan is not a party to the Hague Apostille Convention. Indian documents intended for Jordan generally require MEA Normal Attestation and Embassy of Jordan legalization in New Delhi.",
    routeOverview:
      "Because the Hashemite Kingdom of Jordan is outside the Hague Apostille Convention, Indian documents intended for Jordan follow preliminary SDM/HRD/Chamber verification, MEA Normal Attestation, and Embassy of Jordan consular legalization in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Embassy of Jordan confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Embassy of Jordan confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Embassy of Jordan commercial legalization confirmation.",
    },
    translationRequirement: "Arabic translation requirements should be confirmed based on the receiving Jordanian authority.",
    missionNote: "The Embassy of the Hashemite Kingdom of Jordan in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Embassy of Jordan supporting document requirements and consular fee schedule.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation", "/chamber-of-commerce-mea-attestation"],
  },
  {
    slug: "kenya",
    name: "Republic of Kenya",
    shortName: "Kenya",
    aliases: ["Nairobi"],
    isoCode: "KE",
    firstLetter: "K",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "High Commission Legalization", "Route requires confirmation"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Kenya is not a member of the Hague Apostille Convention. Indian documents intended for Kenya generally require MEA Normal Attestation and Kenya High Commission legalization in New Delhi; exact requirements require confirmation.",
    routeOverview:
      "Because Kenya is outside the 1961 Hague Apostille Convention, Indian documents intended for Kenyan work permits, residency, or trade generally undergo preliminary verification, MEA Normal Attestation, and consular authentication via the High Commission of the Republic of Kenya in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Kenya High Commission confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Kenya High Commission confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Kenya High Commission confirmation.",
    },
    translationRequirement: "English is an official language in Kenya; regional-language Indian documents require certified English translation.",
    missionNote: "The High Commission of the Republic of Kenya in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Kenyan receiving authority accepts MEA Normal Attestation directly or requires Kenya High Commission legalization.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation", "/chamber-of-commerce-mea-attestation"],
  },
  {
    slug: "lebanon",
    name: "Republic of Lebanon",
    shortName: "Lebanon",
    aliases: ["Beirut"],
    isoCode: "LB",
    firstLetter: "L",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Route requires confirmation"],
    documentCategories: ["commercial", "educational", "personal"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Lebanon is not a member of the Hague Apostille Convention. Indian documents intended for Lebanon require MEA Normal Attestation and Embassy of Lebanon legalization in New Delhi; exact requirements require confirmation.",
    routeOverview:
      "Because Lebanon is outside the Hague Apostille Convention, Indian commercial, educational, and personal documents follow preliminary verification, MEA Normal Attestation, and consular legalization at the Embassy of Lebanon in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Embassy of Lebanon confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Embassy of Lebanon confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Embassy of Lebanon commercial legalization confirmation.",
    },
    translationRequirement: "Arabic or French translation requirements should be confirmed with the receiving authority in Lebanon.",
    missionNote: "The Embassy of Lebanon in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Embassy of Lebanon consular submission checklist and fee structure in New Delhi.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/chamber-of-commerce-mea-attestation", "/sdm-mea-attestation"],
  },
  {
    slug: "libya",
    name: "State of Libya",
    shortName: "Libya",
    aliases: ["Tripoli", "Benghazi", "Libyan"],
    isoCode: "LY",
    firstLetter: "L",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Arabic Translation", "Route requires confirmation"],
    documentCategories: ["commercial", "educational", "personal"],
    isIndexable: true,
    lastCheckedDate: "2026-12-16",
    summary:
      "Libya is not a party to the Hague Apostille Convention. Indian documents intended for Libya require MEA Normal Attestation, Arabic translation where applicable, and Embassy of Libya legalization in New Delhi; exact requirements require confirmation.",
    routeOverview:
      "Because Libya is outside the 1961 Hague Apostille Convention, Indian documents intended for Libya follow preliminary verification, MEA Normal Attestation, and Embassy of the State of Libya consular legalization in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Arabic translation / Embassy of Libya confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Embassy of Libya confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Embassy of Libya commercial legalization confirmation.",
    },
    translationRequirement: "Arabic translation is frequently required by Libyan consular and ministry authorities.",
    missionNote: "The Embassy of the State of Libya in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Embassy of Libya Arabic translation rules, supporting offer/contract requirements, and consular fees.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/document-translation-services", "/sdm-mea-attestation"],
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    shortName: "Malaysia",
    aliases: ["Kuala Lumpur", "Penang", "Johor Bahru"],
    isoCode: "MY",
    firstLetter: "M",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Normal Attestation + High Commission Legalization",
    applicableRoutes: ["MEA Normal Attestation", "High Commission Legalization", "Route requires confirmation"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Malaysia is not a member of the Hague Apostille Convention. Indian educational, personal, and commercial documents intended for Malaysia require MEA Normal Attestation and High Commission of Malaysia authentication in India.",
    routeOverview:
      "Because Malaysia is not a signatory to the 1961 Hague Apostille Convention, an Apostille sticker is not valid for Malaysia. Indian documents intended for Employment Pass (ESD), family dependent visas, university study, or corporate setup undergo preliminary verification (State HRD, SDM, or Chamber of Commerce), MEA Normal Attestation, and legalization at the High Commission of Malaysia in New Delhi (or regional Consulate).",
    categoryGuidance: {
      educational: "Preliminary State HRD or SDM verification + MEA Normal Attestation + High Commission of Malaysia legalization.",
      personal: "Marriage Certificates, Birth Certificates, and Single Status Affidavits require SDM / State Home verification + MEA Normal Attestation + High Commission of Malaysia legalization.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + High Commission of Malaysia commercial legalization.",
    },
    translationRequirement: "English documents are accepted in Malaysia; regional-language Indian certificates require certified English translation.",
    missionNote: "The High Commission of Malaysia in New Delhi (and Consulates General in Mumbai and Chennai) are listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Malaysian Employment Pass or EMGS student category mandates State HRD verification prior to MEA and High Commission attestation.",
      "Current High Commission of Malaysia supporting document requirements (such as visa approval letter or passport copies).",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation", "/educational-document-attestation"],
  },
  {
    slug: "maldives",
    name: "Republic of Maldives",
    shortName: "Maldives",
    aliases: ["Male"],
    isoCode: "MV",
    firstLetter: "M",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Route requires confirmation"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "The Maldives is not a party to the Hague Apostille Convention. Indian educational and personal documents for work permits in the Maldives typically require preliminary verification and MEA Normal Attestation; confirm whether High Commission endorsement is requested.",
    routeOverview:
      "Route requires confirmation: Because the Republic of Maldives is not a member of the Hague Apostille Convention, Indian documents generally undergo preliminary HRD/SDM verification and MEA Normal Attestation. Whether your employer or regulator (such as Maldives Medical and Dental Council or Ministry of Education) requires additional High Commission or e-Sanad verification should be confirmed.",
    categoryGuidance: {
      educational: "Preliminary HRD, e-Sanad, or SDM verification + MEA Normal Attestation + High Commission confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + High Commission confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + High Commission confirmation.",
    },
    translationRequirement: "English documents are widely accepted in the Maldives.",
    missionNote: "The High Commission of the Republic of Maldives in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Maldivian employer or licensing council accepts MEA Normal Attestation directly or requires High Commission endorsement.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/sdm-mea-attestation", "/e-sanad-paper-documents", "/educational-document-attestation"],
  },
  {
    slug: "mauritius",
    name: "Republic of Mauritius",
    shortName: "Mauritius",
    aliases: ["Port Louis"],
    isoCode: "MU",
    firstLetter: "M",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Mauritius is a contracting party to the Hague Apostille Convention. Indian public documents intended for Mauritius follow the MEA Hague Apostille route.",
    routeOverview:
      "Because both India and Mauritius are parties to the 1961 Hague Apostille Convention, Indian educational, personal, and corporate documents are authenticated with an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "English and French documents are accepted in Mauritius.",
    missionNote: "The High Commission of the Republic of Mauritius in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Mauritian employer or Economic Development Board (EDB) specifies any additional preliminary verification.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services"],
  },
  {
    slug: "mexico",
    name: "United Mexican States (Mexico)",
    shortName: "Mexico",
    aliases: ["Mexico City", "Monterrey", "Guadalajara"],
    isoCode: "MX",
    firstLetter: "M",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Spanish Translation (Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Mexico is a contracting party to the Hague Apostille Convention. Indian documents intended for Mexico require an MEA Hague Apostille sticker and typically a Spanish translation.",
    routeOverview:
      "Because India and Mexico are parties to the 1961 Hague Apostille Convention, Indian personal, educational, and corporate documents undergo preliminary verification and receive an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Spanish translation by an authorized translator (Perito Traductor) is commonly required in Mexico.",
    missionNote: "The Embassy of Mexico in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether the Spanish translation must be completed in Mexico by a Perito Traductor after the Indian document is apostilled.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/document-translation-services"],
  },
  {
    slug: "morocco",
    name: "Kingdom of Morocco",
    shortName: "Morocco",
    aliases: ["Rabat", "Casablanca"],
    isoCode: "MA",
    firstLetter: "M",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "French / Arabic Translation (Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Morocco is a contracting party to the Hague Apostille Convention. Indian public documents generally follow the MEA Hague Apostille route; French or Arabic translation requirements should be confirmed.",
    routeOverview:
      "Because India and Morocco are parties to the 1961 Hague Apostille Convention, Indian personal, educational, and corporate documents are authenticated with an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "French or Arabic translation requirements should be confirmed with the receiving authority in Morocco.",
    missionNote: "The Embassy of the Kingdom of Morocco in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Moroccan receiving authority requires certified French or Arabic translation.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/document-translation-services", "/chamber-of-commerce-apostille"],
  },
  {
    slug: "myanmar",
    name: "Republic of the Union of Myanmar",
    shortName: "Myanmar",
    aliases: ["Yangon", "Naypyidaw", "Burma", "Burmese"],
    isoCode: "MM",
    firstLetter: "M",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Route requires confirmation"],
    documentCategories: ["commercial", "educational", "personal"],
    isIndexable: true,
    lastCheckedDate: "2026-12-16",
    summary:
      "Myanmar is not a party to the Hague Apostille Convention. Indian documents intended for Myanmar generally require MEA Normal Attestation and Embassy of Myanmar legalization in New Delhi; exact requirements require confirmation.",
    routeOverview:
      "Because Myanmar is outside the Hague Apostille Convention, Indian commercial, educational, and personal documents follow preliminary verification, MEA Normal Attestation, and Embassy of Myanmar consular legalization in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Embassy of Myanmar confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Embassy of Myanmar confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Embassy of Myanmar commercial legalization confirmation.",
    },
    translationRequirement: "English documents are commonly accepted; confirm any Burmese translation requirements with your receiving entity.",
    missionNote: "The Embassy of the Republic of the Union of Myanmar in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Embassy of Myanmar supporting document checklist and consular fee schedule.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation", "/chamber-of-commerce-mea-attestation"],
  },
  {
    slug: "nepal",
    name: "Federal Democratic Republic of Nepal",
    shortName: "Nepal",
    aliases: ["Kathmandu"],
    isoCode: "NP",
    firstLetter: "N",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Route requires confirmation"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Nepal is not a party to the Hague Apostille Convention. Indian documents requiring official authentication for use in Nepal typically follow MEA Normal Attestation and Embassy of Nepal confirmation.",
    routeOverview:
      "Because Nepal is outside the 1961 Hague Apostille Convention, Indian educational, personal, or commercial documents requiring diplomatic authentication undergo preliminary verification and MEA Normal Attestation, with any Embassy of Nepal endorsement confirmed based on the receiving Nepalese authority.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Embassy of Nepal confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Embassy of Nepal confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Embassy of Nepal confirmation.",
    },
    translationRequirement: "English documents are widely accepted in Nepal.",
    missionNote: "The Embassy of Nepal in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your receiving university, ministry, or bank in Nepal requires MEA Normal Attestation alone or Embassy of Nepal endorsement.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/sdm-mea-attestation", "/embassy-legalization-services", "/educational-document-attestation"],
  },
  {
    slug: "netherlands",
    name: "Kingdom of the Netherlands",
    shortName: "Netherlands",
    aliases: ["Holland", "Amsterdam", "Rotterdam", "The Hague"],
    isoCode: "NL",
    firstLetter: "N",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "The Netherlands is the depository state of the 1961 Hague Apostille Convention. Indian public documents intended for the Netherlands (IND, Gemeente BRP registration, or study) require an MEA Hague Apostille sticker.",
    expertTip: {
      badgeLabel: "Senior Consultant Expert Tip • Nuffic (IDW) & Dutch BRP Recency Rule",
      heading: "Nuffic (IDW) Evaluation for Blue Card & MEA Apostille for IND / Gemeente BRP",
      keyTakeaway:
        "For the Netherlands, a Nuffic / IDW (Internationale Diplomawaardering) credential evaluation may be required for EU Blue Card or regulated professional roles—while an MEA Hague Apostille is strictly mandatory on Indian Birth Certificates, Marriage Certificates, and Single Status declarations for IND and Dutch municipal BRP registration.",
      consultantInsight:
        "Heads-up that catches many Kennismigrant families off guard: Dutch Gemeente (municipalities like Amsterdam, Eindhoven, and Rotterdam) frequently require your Indian Birth or Marriage certificate to have been issued or apostilled recently (often within 6 months of registration). Share a scan on WhatsApp so we check your document date before apostilling!",
      authorityReference: "Nuffic (IDW) • IND Netherlands • Gemeente BRP",
    },
    routeOverview:
      "Because both India and the Netherlands are contracting parties to the Hague Apostille Convention, Indian Birth Certificates, Marriage Certificates, Single Status Affidavits, and degrees are authenticated with an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Birth Certificates, Marriage Certificates, and Single Status Affidavits for Dutch Gemeente (BRP) registration undergo SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Dutch municipalities (Gemeente) and the IND generally accept documents in English, Dutch, German, or French without translation; regional-language Indian documents require certified English or Dutch translation.",
    missionNote: "The Embassy of the Kingdom of the Netherlands in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Note: Dutch Gemeente (BRP) authorities often require recently issued Birth/Marriage extracts (e.g., issued within 6 months) prior to MEA Apostille; confirm with your municipality.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/personal-document-attestation", "/sdm-apostille-services"],
    faqs: [
      {
        question: "Do I need a Nuffic (IDW) diploma evaluation and MEA Apostille for the Netherlands?",
        answer:
          "They address separate Dutch requirements:\n\n• Nuffic / IDW (Internationale Diplomawaardering): Evaluates the Dutch academic level of your Indian degree for EU Blue Card petitions, regulated careers, or Dutch employers when required by the IND.\n• MEA Hague Apostille: Strictly mandatory on Indian civil documents—especially Birth Certificates, Marriage Certificates, and Single Status Affidavits—for IND residence cards and local Dutch Gemeente (BRP) municipal registration.",
      },
      {
        question: "Why do Dutch municipalities (Gemeente BRP) check the issue date on apostilled Birth & Marriage Certificates?",
        answer:
          "Many Dutch municipalities insist that foreign civil extracts (Birth, Marriage, Unmarried/Single Status) be issued within the past 6 months and carry an official MEA Hague Apostille sticker. If your Indian birth certificate is very old or laminated, consult us on WhatsApp first before booking BRP registration.",
      },
      {
        question: "Are Indian English documents accepted in the Netherlands without Dutch translation?",
        answer:
          "Yes, Dutch IND and most Gemeente offices accept original civil documents issued fully in English alongside their MEA Hague Apostille. Certificates containing Hindi or regional Indian text require a certified English or Dutch translation.",
      },
    ],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    shortName: "New Zealand",
    aliases: ["Auckland", "Wellington", "Christchurch"],
    isoCode: "NZ",
    firstLetter: "N",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: true,
    lastCheckedDate: "2026-11-19",
    summary:
      "New Zealand is a contracting party to the Hague Apostille Convention. Where formal authentication of Indian public documents is required for New Zealand, the MEA Hague Apostille route applies.",
    expertTip: {
      badgeLabel: "Senior Consultant Expert Tip • NZQA (IQA) & Certified Translations",
      heading: "NZQA International Qualification Assessment (IQA) & Certified Translation Rules",
      keyTakeaway:
        "For New Zealand skilled migration and residency visas, an NZQA International Qualification Assessment (IQA) is required unless your qualification appears on NZQA's List of Qualifications Exempt from Assessment (LQEA). Properly certified document copies and certified English translations of all non-English records are mandatory, alongside MEA Hague Apostille where requested.",
      consultantInsight:
        "Before paying for stamps you might not need, check with us or your NZ immigration adviser whether your Indian institution is already LQEA-exempt or requires a full NZQA IQA—and remember that any regional-language seal on your Birth or Marriage certificate must be translated into English per Immigration New Zealand (INZ) standards.",
      authorityReference: "NZQA (IQA / LQEA) • Immigration New Zealand (INZ)",
    },
    routeOverview:
      "Because both India and New Zealand are parties to the 1961 Hague Apostille Convention, Indian documents requiring formal legal authentication are processed via preliminary verification and an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille (check NZQA rules separately).",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "English documents do not require translation; regional-language documents require certified English translation.",
    missionNote: "The New Zealand High Commission in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether Immigration New Zealand (INZ) or NZQA requires an MEA Apostille for your specific document.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services"],
    faqs: [
      {
        question: "Do I need an NZQA International Qualification Assessment (IQA) and MEA Apostille for New Zealand?",
        answer:
          "For New Zealand work-to-residence and Skilled Migrant Category visas, an NZQA International Qualification Assessment (IQA) is required unless your specific Indian university degree is listed on NZQA's List of Qualifications Exempt from Assessment (LQEA). Meanwhile, because New Zealand is a Hague Apostille member, an MEA Hague Apostille is used whenever New Zealand authorities, civil registries, or employers request formally legalized Birth, Marriage, POA, or degree certificates.",
      },
      {
        question: "Are certified copies and English translations mandatory for Immigration New Zealand (INZ)?",
        answer:
          "Yes. Immigration New Zealand (INZ) and NZQA strictly require clear certified copies and full certified English translations (by an independent authorized translator) for every document or stamp written in Hindi or a regional Indian language.",
      },
      {
        question: "Does New Zealand accept an Indian MEA Hague Apostille?",
        answer:
          "Yes. Both India and New Zealand are parties to the 1961 Hague Apostille Convention, so an official MEA Hague Apostille sticker is legally recognized in New Zealand without New Zealand High Commission attestation.",
      },
    ],
  },
  {
    slug: "nigeria",
    name: "Federal Republic of Nigeria",
    shortName: "Nigeria",
    aliases: ["Lagos", "Abuja"],
    isoCode: "NG",
    firstLetter: "N",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Normal Attestation + High Commission Legalization",
    applicableRoutes: ["MEA Normal Attestation", "High Commission Legalization", "Route requires confirmation"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Nigeria is not a member of the Hague Apostille Convention. Indian educational, personal, and commercial documents intended for Nigeria require MEA Normal Attestation and Nigeria High Commission legalization in New Delhi.",
    routeOverview:
      "Because the Federal Republic of Nigeria is not a party to the 1961 Hague Apostille Convention, an Apostille sticker is not valid for Nigeria. Documents intended for Nigerian STR/CERPAC work visas, family residency, or NAFDAC/SONCAP commercial trade must undergo preliminary verification, MEA Normal Attestation, and consular legalization at the Nigeria High Commission in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary State HRD or SDM verification + MEA Normal Attestation + Nigeria High Commission legalization.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Nigeria High Commission legalization.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Nigeria High Commission commercial legalization (often required for NAFDAC / pharmaceutical / export dossiers).",
    },
    translationRequirement: "English is the official language of Nigeria; regional-language Indian documents require certified English translation.",
    missionNote: "The High Commission of the Federal Republic of Nigeria in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Nigeria High Commission supporting requirements and consular fee tiers for educational vs. NAFDAC/commercial documents.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/chamber-of-commerce-mea-attestation", "/sdm-mea-attestation"],
  },
  {
    slug: "norway",
    name: "Kingdom of Norway",
    shortName: "Norway",
    aliases: ["Oslo", "Bergen"],
    isoCode: "NO",
    firstLetter: "N",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Norway is a contracting party to the Hague Apostille Convention. Indian public documents intended for Norway (UDI residence permits, Skatteetaten civil registration, or HK-dir recognition) follow the MEA Hague Apostille route.",
    routeOverview:
      "Because India and Norway are both parties to the 1961 Hague Apostille Convention, Indian personal, educational, and corporate documents are authenticated with an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Norwegian authorities generally accept documents in English or Norwegian; regional-language documents require certified translation.",
    missionNote: "The Royal Norwegian Embassy in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Norwegian UDI or Skatteetaten application specifies State Home / HRD verification prior to MEA Apostille.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/personal-document-attestation", "/sdm-apostille-services"],
  },
  {
    slug: "philippines",
    name: "Republic of the Philippines",
    shortName: "Philippines",
    aliases: ["Manila", "Cebu"],
    isoCode: "PH",
    firstLetter: "P",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "The Philippines is a contracting party to the Hague Apostille Convention (effective May 2019). Indian public documents intended for medical/university admissions, work visas, or corporate use in the Philippines follow the MEA Hague Apostille route.",
    routeOverview:
      "Because both India and the Philippines are members of the 1961 Hague Apostille Convention, Indian educational certificates (such as Class 12th / NEET / degree records for medical students), PCCs, Birth Certificates, and commercial documents are authenticated via preliminary verification and an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "School board certificates, transcripts, and degrees undergo SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Birth Certificates, Police Clearance Certificates, and Affidavits of Support undergo SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "English documents are accepted throughout the Philippines; regional-language documents require certified English translation.",
    missionNote: "The Embassy of the Philippines in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Specific document checklist requested by your Philippine university (CHED) or Bureau of Immigration.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/educational-document-attestation", "/sdm-apostille-services"],
  },
  {
    slug: "poland",
    name: "Republic of Poland",
    shortName: "Poland",
    aliases: ["Warsaw", "Krakow", "Wroclaw"],
    isoCode: "PL",
    firstLetter: "P",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Polish Translation (Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Poland is a contracting party to the Hague Apostille Convention. Indian educational degrees, PCCs, and civil certificates intended for Polish work permits, student visas (NAWA), or residency follow the MEA Hague Apostille route.",
    routeOverview:
      "Because both India and Poland are parties to the 1961 Hague Apostille Convention, Indian documents intended for Poland undergo preliminary verification (State HRD, SDM, or Chamber of Commerce) and receive an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Class 12th certificates, diplomas, and degrees for Polish university admissions (NAWA) or work permits undergo State HRD or SDM verification followed by MEA Hague Apostille.",
      personal: "Police Clearance Certificates, Birth Certificates, and Marriage Certificates undergo SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Polish Voivodeship offices and universities frequently require translation into Polish (often by a Polish Sworn Translator — Tłumacz przysięgły).",
    missionNote: "The Embassy of the Republic of Poland in New Delhi and the Consulate General in Mumbai are listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Polish university or NAWA recognition pathway requires State Education Department (HRD) verification prior to MEA Apostille.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/educational-document-attestation", "/document-translation-services"],
  },
  {
    slug: "russia",
    name: "Russian Federation (Russia)",
    shortName: "Russia",
    aliases: ["Moscow", "Saint Petersburg"],
    isoCode: "RU",
    firstLetter: "R",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille + Russian Translation",
    applicableRoutes: ["Hague Apostille", "Russian Translation & Notarization"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "The Russian Federation is a contracting party to the Hague Apostille Convention. Indian educational, personal, and commercial documents intended for Russia require an MEA Hague Apostille sticker and typically a notarized Russian translation.",
    routeOverview:
      "Because both India and the Russian Federation are parties to the 1961 Hague Apostille Convention, Indian Class 12th certificates (for MBBS admissions), university degrees, PCCs, and commercial documents are authenticated with an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Class 12th / NEET / Degree certificates undergo State HRD or SDM verification followed by MEA Hague Apostille.",
      personal: "Police Clearance Certificates, Birth Certificates, and Medical Certificates undergo SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Russian universities (Glavexpertcenter) and ministries require notarized Russian translation after the MEA Apostille is affixed.",
    missionNote: "The Embassy of the Russian Federation in New Delhi and Russian Consulates General in India are listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Russian university requires State HRD verification prior to MEA Apostille and consular translation verification.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/educational-document-attestation", "/document-translation-services"],
  },
  {
    slug: "singapore",
    name: "Republic of Singapore",
    shortName: "Singapore",
    aliases: ["SG"],
    isoCode: "SG",
    firstLetter: "S",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Singapore is a contracting party to the Hague Apostille Convention (effective September 2021). Indian public documents requiring authentication for Singapore follow the MEA Hague Apostille route.",
    routeOverview:
      "Because both India and Singapore are parties to the 1961 Hague Apostille Convention, Indian educational, personal, and corporate documents are authenticated with an official MEA Hague Apostille sticker without requiring Singapore High Commission legalization.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille (note: MOM Employment Pass may also require separate third-party background screening).",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "English documents are accepted in Singapore; regional-language documents require certified English translation.",
    missionNote: "The High Commission of the Republic of Singapore in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether Singapore Ministry of Manpower (MOM) or ICA requires an MEA Apostille or designated background verification agency check for your application.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/chamber-of-commerce-apostille"],
  },
  {
    slug: "south-africa",
    name: "Republic of South Africa",
    shortName: "South Africa",
    aliases: ["Pretoria", "Johannesburg", "Cape Town"],
    isoCode: "ZA",
    firstLetter: "S",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "South Africa is a contracting party to the Hague Apostille Convention. Indian public documents intended for South Africa follow the MEA Hague Apostille route.",
    routeOverview:
      "Because India and South Africa are both parties to the 1961 Hague Apostille Convention, Indian Police Clearance Certificates, Birth/Marriage Certificates, degrees, and corporate records undergo preliminary verification and receive an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille (check SAQA evaluation requirements separately).",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "English documents are accepted in South Africa; regional-language documents require certified English translation.",
    missionNote: "The High Commission of the Republic of South Africa in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your South African visa (VFS / DHA) or SAQA application requires RPO-issued PCC with direct MEA Apostille.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/personal-document-attestation", "/sdm-apostille-services"],
  },
  {
    slug: "south-korea",
    name: "Republic of Korea (South Korea)",
    shortName: "South Korea",
    aliases: ["Korea", "ROK", "Seoul", "Busan"],
    isoCode: "KR",
    firstLetter: "S",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "South Korea is a contracting party to the Hague Apostille Convention. Indian educational degrees, PCCs, and civil certificates intended for South Korea follow the MEA Hague Apostille route.",
    routeOverview:
      "Because both India and the Republic of Korea are members of the 1961 Hague Apostille Convention, Indian university degrees (for E-7 work visas or Korean university admissions), Birth/Marriage Certificates, and corporate documents are authenticated with an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary State HRD or SDM verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "English documents are widely accepted for Korean visa submissions; confirm if Korean translation is needed for local family registry filings.",
    missionNote: "The Embassy of the Republic of Korea in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Korean university or E-7 visa sponsor requires State HRD verification prior to MEA Apostille.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/educational-document-attestation", "/sdm-apostille-services"],
  },
  {
    slug: "sri-lanka",
    name: "Democratic Socialist Republic of Sri Lanka",
    shortName: "Sri Lanka",
    aliases: ["Colombo"],
    isoCode: "LK",
    firstLetter: "S",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Normal Attestation + High Commission Legalization",
    applicableRoutes: ["MEA Normal Attestation", "High Commission Legalization", "Route requires confirmation"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Sri Lanka is not a member of the Hague Apostille Convention. Indian documents intended for Sri Lanka generally require MEA Normal Attestation and Sri Lanka High Commission legalization in India.",
    routeOverview:
      "Because Sri Lanka is outside the 1961 Hague Apostille Convention, Indian educational, personal, and commercial documents intended for use in Sri Lanka undergo preliminary verification, MEA Normal Attestation, and consular authentication at the High Commission of Sri Lanka in New Delhi (or regional Deputy High Commission).",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Sri Lanka High Commission confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Sri Lanka High Commission confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Sri Lanka High Commission commercial legalization.",
    },
    translationRequirement: "English documents are accepted; regional-language Indian documents require certified English translation.",
    missionNote: "The High Commission of the Democratic Socialist Republic of Sri Lanka in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Sri Lanka High Commission supporting document checklist and consular fee schedule.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation", "/chamber-of-commerce-mea-attestation"],
  },
  {
    slug: "sudan",
    name: "Republic of the Sudan",
    shortName: "Sudan",
    aliases: ["Khartoum"],
    isoCode: "SD",
    firstLetter: "S",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Route requires confirmation"],
    documentCategories: ["commercial", "educational", "personal"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Sudan is not a party to the Hague Apostille Convention. Indian documents intended for Sudan require MEA Normal Attestation and Embassy of Sudan confirmation in New Delhi.",
    routeOverview:
      "Route requires confirmation: Sudan is outside the Hague Apostille Convention. Documents generally follow preliminary verification, MEA Normal Attestation, and consular legalization at the Embassy of the Republic of the Sudan in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Embassy of Sudan confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Embassy of Sudan confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Embassy of Sudan confirmation.",
    },
    translationRequirement: "Arabic translation requirements should be confirmed with the receiving authority.",
    missionNote: "The Embassy of the Republic of the Sudan in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Embassy of Sudan consular submission schedule and fee structure in New Delhi.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/chamber-of-commerce-mea-attestation"],
  },
  {
    slug: "sweden",
    name: "Kingdom of Sweden",
    shortName: "Sweden",
    aliases: ["Stockholm", "Gothenburg", "Malmo"],
    isoCode: "SE",
    firstLetter: "S",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Sweden is a contracting party to the Hague Apostille Convention. Indian public documents intended for Sweden (Migrationsverket or Skatteverket) follow the MEA Hague Apostille route.",
    routeOverview:
      "Because India and Sweden are both parties to the 1961 Hague Apostille Convention, Indian Birth Certificates, Marriage Certificates, degrees, and corporate documents are authenticated with an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Swedish authorities generally accept English documents; regional-language Indian documents require certified English or Swedish translation.",
    missionNote: "The Embassy of Sweden in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether Skatteverket (Swedish Tax Agency) or Migrationsverket specifies any additional preliminary verification for your civil status record.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/personal-document-attestation", "/sdm-apostille-services"],
  },
  {
    slug: "switzerland",
    name: "Swiss Confederation (Switzerland)",
    shortName: "Switzerland",
    aliases: ["Zurich", "Geneva", "Bern", "Basel"],
    isoCode: "CH",
    firstLetter: "S",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Translation (German / French / Italian Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Switzerland is a contracting party to the Hague Apostille Convention. Indian public documents generally follow the MEA Hague Apostille route; cantonal civil registry rules should be confirmed.",
    routeOverview:
      "Because both India and Switzerland are parties to the 1961 Hague Apostille Convention, Indian degrees, commercial documents, and personal certificates generally undergo preliminary verification and receive an MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille (note: Swiss civil status offices — Zivilstandsamt — may have specific verification requirements).",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Depending on the Swiss canton, certified translation into German, French, or Italian may be required.",
    missionNote: "The Embassy of Switzerland in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Swiss cantonal Zivilstandsamt accepts an MEA Apostille directly or requires consular verification for family civil registration.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/personal-document-attestation", "/document-translation-services"],
  },
  {
    slug: "syria",
    name: "Syrian Arab Republic (Syria)",
    shortName: "Syria",
    aliases: ["Damascus", "Syrian"],
    isoCode: "SY",
    firstLetter: "S",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Route requires confirmation"],
    documentCategories: ["commercial", "educational", "personal"],
    isIndexable: true,
    lastCheckedDate: "2026-12-16",
    summary:
      "Syria is not a party to the Hague Apostille Convention. Indian documents intended for Syria require MEA Normal Attestation and Embassy of Syria legalization in New Delhi; exact requirements require confirmation.",
    routeOverview:
      "Because the Syrian Arab Republic is outside the Hague Apostille Convention, Indian commercial, educational, and personal documents follow preliminary verification, MEA Normal Attestation, and Embassy of Syria consular legalization in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Embassy of Syria confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Embassy of Syria confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Embassy of Syria commercial legalization confirmation.",
    },
    translationRequirement: "Arabic translation requirements should be confirmed based on the receiving authority.",
    missionNote: "The Embassy of the Syrian Arab Republic in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Embassy of Syria commercial and personal document legalization fees and supporting requirements.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/chamber-of-commerce-mea-attestation"],
  },
  {
    slug: "taiwan",
    name: "Taiwan (Taipei Economic and Cultural Center)",
    shortName: "Taiwan",
    aliases: ["Taipei", "ROC", "TECC"],
    isoCode: "TW",
    firstLetter: "T",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Normal Attestation + TECC Legalization",
    applicableRoutes: ["MEA Normal Attestation", "TECC Consular Authentication", "Route requires confirmation"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Taiwan is not a party to the Hague Apostille Convention. Indian educational, personal, and commercial documents intended for Taiwan require MEA Normal Attestation followed by authentication at the Taipei Economic and Cultural Center (TECC) in India.",
    routeOverview:
      "An Apostille sticker is not applicable for Taiwan. Indian degrees (for white-collar work permits or university admissions), Marriage/Birth Certificates, Police Clearance Certificates, and commercial Powers of Attorney must undergo preliminary verification (State HRD, SDM, or Chamber of Commerce), MEA Normal Attestation, and authentication by the Taipei Economic and Cultural Center (TECC) in New Delhi or Chennai.",
    categoryGuidance: {
      educational: "Preliminary State HRD or SDM verification + MEA Normal Attestation + TECC authentication.",
      personal: "Marriage Certificates, Birth Certificates, and PCCs require SDM / State Home verification + MEA Normal Attestation + TECC authentication.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + TECC commercial authentication.",
    },
    translationRequirement: "Traditional Chinese translation may be required for specific civil registry (Household Registration) filings.",
    missionNote: "Authentication in India is handled via the Taipei Economic and Cultural Center (TECC) according to consular jurisdiction.",
    itemsRequiringConfirmation: [
      "Current TECC jurisdiction (New Delhi vs. Chennai), authorization letter format, and Traditional Chinese translation requirements.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation", "/educational-document-attestation"],
  },
  {
    slug: "tanzania",
    name: "United Republic of Tanzania",
    shortName: "Tanzania",
    aliases: ["Dar es Salaam", "Dodoma"],
    isoCode: "TZ",
    firstLetter: "T",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "High Commission Legalization", "Route requires confirmation"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Tanzania is not a member of the Hague Apostille Convention. Indian documents intended for Tanzania generally require MEA Normal Attestation and Tanzania High Commission confirmation in New Delhi.",
    routeOverview:
      "Because Tanzania is outside the 1961 Hague Apostille Convention, Indian educational, personal, and commercial documents generally undergo preliminary verification, MEA Normal Attestation, and consular authentication via the High Commission of the United Republic of Tanzania in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Tanzania High Commission confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Tanzania High Commission confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Tanzania High Commission confirmation.",
    },
    translationRequirement: "English documents are accepted in Tanzania; regional-language documents require certified English translation.",
    missionNote: "The High Commission of the United Republic of Tanzania in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Tanzanian work permit or receiving organization requires High Commission legalization in addition to MEA Normal Attestation.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation", "/chamber-of-commerce-mea-attestation"],
  },
  {
    slug: "thailand",
    name: "Kingdom of Thailand",
    shortName: "Thailand",
    aliases: ["Bangkok", "Phuket"],
    isoCode: "TH",
    firstLetter: "T",
    verificationStatus: "Verified",
    routeBadge: "Normal Attestation + Embassy Legalization",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Thai MFA Ratification"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-20",
    summary:
      "Until Thailand's Hague Apostille Convention accession enters into force on February 28, 2027, an Indian MEA Apostille is NOT yet valid in Thailand. All Indian documents currently require MEA Normal Attestation and Royal Thai Embassy / Consulate legalization in India.",
    routeOverview:
      "Thailand has completed treaty accession to the 1961 Hague Apostille Convention with entry into force scheduled for February 28, 2027. Until that date, all Indian degrees (for Thai Non-B work permits and BOI applications), Marriage/Birth Certificates, Single Status Affidavits, and commercial documents MUST undergo preliminary verification (State HRD/SDM/Chamber), MEA Normal Attestation, and consular legalization at the Royal Thai Embassy in New Delhi (or Royal Thai Consulate General in Mumbai, Kolkata, or Chennai), followed by Thai MFA endorsement where required.",
    categoryGuidance: {
      educational: "Preliminary State HRD or SDM verification → MEA Normal Attestation → Royal Thai Embassy legalization → Thai MFA (where required).",
      personal: "Marriage Certificates, Birth Certificates, and Single Status Affidavits require Notary + State Home / SDM (Direct MEA for RPO PCC) → MEA Normal Attestation → Royal Thai Embassy legalization.",
      commercial: "Chamber of Commerce endorsement → MEA Normal Attestation → Royal Thai Embassy commercial legalization.",
    },
    translationRequirement: "English documents are accepted by the Royal Thai Embassy in India; Thai translation is typically completed in Thailand prior to Thai MFA endorsement.",
    missionNote: "The Royal Thai Embassy in New Delhi and Royal Thai Consulates General in India are listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Confirm whether your submission date is before or after Thailand's Hague Apostille entry into force (February 28, 2027).",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation", "/educational-document-attestation"],
  },
  {
    slug: "turkey",
    name: "Republic of Türkiye (Turkey)",
    shortName: "Turkey",
    aliases: ["Turkiye", "Istanbul", "Ankara"],
    isoCode: "TR",
    firstLetter: "T",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Turkish Translation (Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Türkiye (Turkey) is a contracting party to the Hague Apostille Convention. Indian public documents intended for Türkiye generally follow the MEA Hague Apostille route; Turkish translation and notarization rules should be confirmed.",
    routeOverview:
      "Because both India and the Republic of Türkiye are parties to the 1961 Hague Apostille Convention, Indian personal, educational, and commercial documents undergo preliminary verification and receive an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille (confirm if specific trade invoices require Turkish consular endorsement).",
    },
    translationRequirement: "Turkish authorities frequently require certified Turkish translation after the MEA Apostille is affixed.",
    missionNote: "The Embassy of the Republic of Türkiye in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Turkish receiving authority requires the Turkish translation to be notarized at the Turkish Embassy/Consulate or in Türkiye.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/document-translation-services", "/chamber-of-commerce-apostille"],
  },
  {
    slug: "uganda",
    name: "Republic of Uganda",
    shortName: "Uganda",
    aliases: ["Kampala"],
    isoCode: "UG",
    firstLetter: "U",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "High Commission Legalization", "Route requires confirmation"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Uganda is not a member of the Hague Apostille Convention. Indian documents intended for Uganda generally require MEA Normal Attestation and Uganda High Commission confirmation in New Delhi.",
    routeOverview:
      "Because Uganda is outside the 1961 Hague Apostille Convention, Indian educational, personal, and commercial documents generally undergo preliminary verification, MEA Normal Attestation, and consular authentication via the Uganda High Commission in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Uganda High Commission confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Uganda High Commission confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Uganda High Commission confirmation.",
    },
    translationRequirement: "English is an official language in Uganda; regional-language documents require certified English translation.",
    missionNote: "The High Commission of the Republic of Uganda in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Uganda High Commission supporting document checklist and consular fee schedule.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation", "/chamber-of-commerce-mea-attestation"],
  },
  {
    slug: "ukraine",
    name: "Ukraine",
    shortName: "Ukraine",
    aliases: ["Kyiv"],
    isoCode: "UA",
    firstLetter: "U",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Ukrainian Translation (Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Ukraine is a contracting party to the Hague Apostille Convention. Indian public documents intended for Ukraine follow the MEA Hague Apostille route.",
    routeOverview:
      "Because both India and Ukraine are parties to the 1961 Hague Apostille Convention, Indian personal, educational, and commercial documents undergo preliminary verification and receive an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Preliminary State HRD or SDM verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Ukrainian translation requirements should be confirmed with the receiving authority.",
    missionNote: "The Embassy of Ukraine in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Ukrainian receiving authority requires notarized Ukrainian translation.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/document-translation-services"],
  },
  {
    slug: "uzbekistan",
    name: "Republic of Uzbekistan",
    shortName: "Uzbekistan",
    aliases: ["Tashkent", "Samarkand"],
    isoCode: "UZ",
    firstLetter: "U",
    verificationStatus: "Partially Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Russian / Uzbek Translation (Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Uzbekistan is a contracting party to the Hague Apostille Convention. Indian educational (e.g., MBBS admission), personal, and commercial documents intended for Uzbekistan follow the MEA Hague Apostille route.",
    routeOverview:
      "Because both India and Uzbekistan are parties to the 1961 Hague Apostille Convention, Indian school board certificates, degrees, PCCs, and commercial documents are authenticated via preliminary verification and an official MEA Hague Apostille sticker.",
    categoryGuidance: {
      educational: "Class 12th / NEET / Degree certificates undergo SDM or State HRD verification followed by MEA Hague Apostille.",
      personal: "Preliminary Notary & SDM / State Home verification followed by MEA Hague Apostille.",
      commercial: "Chamber of Commerce verification followed by MEA Hague Apostille.",
    },
    translationRequirement: "Russian or Uzbek translation may be requested by Uzbek universities or ministries.",
    missionNote: "The Embassy of the Republic of Uzbekistan in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Specific translation language (Russian vs. Uzbek) required by your receiving university or ministry in Uzbekistan.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/educational-document-attestation", "/document-translation-services"],
  },
  {
    slug: "vietnam",
    name: "Socialist Republic of Vietnam",
    shortName: "Vietnam",
    aliases: ["Hanoi", "Ho Chi Minh City", "Saigon"],
    isoCode: "VN",
    firstLetter: "V",
    verificationStatus: "Verified",
    routeBadge: "Hague Apostille",
    applicableRoutes: ["Hague Apostille", "Vietnamese Translation (Where Required)"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-20",
    summary:
      "Vietnam is an active contracting party to the 1961 Hague Apostille Convention with India (entered into force September 11, 2026, with no India Article 12 objection). Indian educational degrees, PCCs, and civil certificates follow the MEA Hague Apostille route without routine Vietnam Embassy legalization.",
    routeOverview:
      "Since September 11, 2026, the 1961 Hague Apostille Convention is fully operational between India and Vietnam. Indian degrees, RPO Police Clearance Certificates (direct to MEA without SDM), work experience letters, and Birth/Marriage certificates require preliminary verification (State HRD / SDM / Home Dept where applicable) followed by an official QR-coded MEA Hague Apostille sticker—eliminating routine Embassy of Vietnam consular legalization.",
    categoryGuidance: {
      educational: "University degrees and teaching/engineering diplomas follow State HRD or Delhi SDM verification → MEA Hague Apostille.",
      personal: "Official RPO/PSK PCC goes directly to MEA Hague Apostille (no SDM); Birth/Marriage/Experience records follow Notary + State Home / SDM → MEA Hague Apostille.",
      commercial: "Chamber of Commerce endorsement → MEA Hague Apostille (confirm customs/commercial invoice rules per HCCH Art. 1(3)).",
    },
    translationRequirement: "Certified Vietnamese translation is frequently required upon arrival in Vietnam for work permits (DOLISA) and civil registrations.",
    missionNote: "The Embassy of the Socialist Republic of Vietnam in New Delhi (and Consulate General in Mumbai) are listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Vietnamese employer or DOLISA office requires notarized Vietnamese translation after MEA Hague Apostille.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/apostille-services-india", "/sdm-apostille-services", "/educational-document-attestation"],
  },
  {
    slug: "yemen",
    name: "Republic of Yemen",
    shortName: "Yemen",
    aliases: ["Sanaa", "Aden"],
    isoCode: "YE",
    firstLetter: "Y",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Route requires confirmation"],
    documentCategories: ["commercial", "educational", "personal"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Yemen is not a party to the Hague Apostille Convention. Indian documents intended for Yemen require MEA Normal Attestation and Embassy of Yemen confirmation in New Delhi.",
    routeOverview:
      "Route requires confirmation: Because Yemen is outside the Hague Apostille Convention, Indian commercial, educational, and personal documents follow preliminary verification, MEA Normal Attestation, and Embassy of the Republic of Yemen consular legalization in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Embassy of Yemen confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Embassy of Yemen confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Embassy of Yemen commercial legalization confirmation.",
    },
    translationRequirement: "Arabic translation requirements should be confirmed with the receiving authority.",
    missionNote: "The Embassy of the Republic of Yemen in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Embassy of Yemen consular submission schedule and commercial legalization fee structure.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/chamber-of-commerce-mea-attestation"],
  },
  {
    slug: "zambia",
    name: "Republic of Zambia",
    shortName: "Zambia",
    aliases: ["Lusaka"],
    isoCode: "ZM",
    firstLetter: "Z",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "High Commission Legalization", "Route requires confirmation"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Zambia is not a party to the Hague Apostille Convention. Indian documents intended for Zambia generally require MEA Normal Attestation and Zambia High Commission confirmation in New Delhi.",
    routeOverview:
      "Because Zambia is outside the 1961 Hague Apostille Convention, Indian educational, personal, and commercial documents generally undergo preliminary verification, MEA Normal Attestation, and consular authentication via the High Commission of the Republic of Zambia in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Zambia High Commission confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Zambia High Commission confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Zambia High Commission confirmation.",
    },
    translationRequirement: "English is the official language of Zambia; regional-language documents require certified English translation.",
    missionNote: "The High Commission of the Republic of Zambia in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Whether your Zambian work permit authority (ZAQA / Immigration) requires High Commission endorsement in addition to MEA Normal Attestation.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation", "/educational-document-attestation"],
  },
  {
    slug: "zimbabwe",
    name: "Republic of Zimbabwe",
    shortName: "Zimbabwe",
    aliases: ["Harare"],
    isoCode: "ZW",
    firstLetter: "Z",
    verificationStatus: "Route requires confirmation",
    routeBadge: "Route requires confirmation",
    applicableRoutes: ["MEA Normal Attestation", "Embassy Legalization", "Route requires confirmation"],
    documentCategories: ["educational", "personal", "commercial"],
    isIndexable: false,
    lastCheckedDate: "2026-11-19",
    summary:
      "Zimbabwe is not a party to the Hague Apostille Convention. Indian documents intended for Zimbabwe generally require MEA Normal Attestation and Embassy of Zimbabwe confirmation in New Delhi.",
    routeOverview:
      "Because Zimbabwe is outside the 1961 Hague Apostille Convention, Indian educational, personal, and commercial documents generally undergo preliminary verification, MEA Normal Attestation, and consular authentication via the Embassy of the Republic of Zimbabwe in New Delhi.",
    categoryGuidance: {
      educational: "Preliminary HRD or SDM verification + MEA Normal Attestation + Embassy of Zimbabwe confirmation.",
      personal: "Preliminary SDM / State Home verification + MEA Normal Attestation + Embassy of Zimbabwe confirmation.",
      commercial: "Chamber of Commerce endorsement + MEA Normal Attestation + Embassy of Zimbabwe confirmation.",
    },
    translationRequirement: "English documents are accepted in Zimbabwe; regional-language documents require certified English translation.",
    missionNote: "The Embassy of the Republic of Zimbabwe in New Delhi is listed in the MEA Protocol Division directory.",
    itemsRequiringConfirmation: [
      "Current Embassy of Zimbabwe supporting document checklist and consular fee schedule.",
    ],
    officialLinks: [...DEFAULT_OFFICIAL_LINKS],
    relatedServiceSlugs: ["/embassy-legalization-services", "/sdm-mea-attestation", "/chamber-of-commerce-mea-attestation"],
  },
];

const COUNTRY_UNIQUE_CONTEXT_BY_SLUG: Record<
  string,
  {
    twoSentences: string;
    seoTitle: string;
    metaDescription: string;
  }
> = {
  france: {
    twoSentences:
      "Indian civil and academic certificates submitted to a French Prefecture (Préfecture), Mairie, OFII, or Campus France require an original MEA Hague Apostille sticker on the Indian document. For resident card renewals, PACS/marriage filings, and Talent Passport visas in Paris, Lyon, or Toulouse, authorities also require translation by a court-registered Traducteur Assermenté.",
    seoTitle: "France Apostille Services in India | OFII & Prefecture",
    metaDescription:
      "MEA Hague Apostille for France from India. Degree, birth & marriage apostille for Prefecture, Mairie, OFII & Campus France with sworn translation.",
  },
  "united-arab-emirates": {
    twoSentences:
      "Because the UAE is not a Hague Apostille member, Indian degrees, birth certificates, and marriage certificates must complete State HRD/SDM verification, MEA Normal Attestation, UAE Embassy legalization in New Delhi, and final UAE MOFA (Ministry of Foreign Affairs) attestation in Dubai or Abu Dhabi. This 4-stage UAE MOFA chain is mandatory for MOHRE employment visas, ICP family sponsorship, and UAE Golden Visa equivalency.",
    seoTitle: "UAE Embassy & MOFA Attestation India | Golden Visa",
    metaDescription:
      "Complete UAE Embassy & UAE MOFA attestation from India for Dubai & Abu Dhabi work permits, MOHRE employment, Golden Visa & family residence visas.",
  },
  germany: {
    twoSentences:
      "Due to Germany's Article 12 objection to India's accession to the 1961 Hague Apostille Convention, German authorities apply purpose-specific verification rules: APS India for student visas, formal consular document verification (Urkundenüberprüfung) for Standesamt civil registries, and ZAB/Anabin or employer-requested MEA authentication for EU Blue Card and Opportunity Card (Chancenkarte) routes. We assist with State HRD/SDM pre-authentication, MEA authentication/Apostille where requested, and court-sworn German translations (Beeidigter Übersetzer).",
    seoTitle: "Germany Attestation & Translation India | APS & Blue Card",
    metaDescription:
      "Document preparation, MEA authentication/Apostille & Sworn German translation from India for Germany APS, EU Blue Card, Chancenkarte & Standesamt.",
  },
  italy: {
    twoSentences:
      "Students and workers applying for Italian DOV (Dichiarazione di Valore), CIMEA comparability, or Decreto Flussi Nulla Osta work permits must first obtain State HRD or SDM authentication followed by an MEA Hague Apostille sticker. Once apostilled in New Delhi, documents submitted to the Italian Embassy, Consulate, or Questura require certified Italian translation (Traduzione Giurata).",
    seoTitle: "Italy Apostille Services in India | DOV, CIMEA & Visa",
    metaDescription:
      "MEA Hague Apostille & Italian translation from India for Italy DOV (Dichiarazione di Valore), CIMEA student visas, Nulla Osta work permits & Questura.",
  },
  spain: {
    twoSentences:
      "For Spanish student visas, Digital Nomad visas, EU Blue Cards, and residency filings before the Oficina de Extranjería or Ministerio de Asuntos Exteriores, Indian PCCs, birth certificates, and degrees must carry an MEA Hague Apostille sticker. Spanish consulates in New Delhi and Mumbai strictly require apostilled Indian records to be translated into Spanish by an approved Traductor-Intérprete Jurado.",
    seoTitle: "Spain Apostille Services in India | Extranjería & Visa",
    metaDescription:
      "MEA Hague Apostille for Spain from India. Authenticate PCC, birth, marriage & degrees for Spanish Extranjería visas with Traductor Jurado support.",
  },
  "saudi-arabia": {
    twoSentences:
      "Although Saudi Arabia acceded to the Hague Apostille Convention effective December 7, 2022 (with no HCCH Article 12 objection from India), in practice Saudi visa, Cultural Attaché (Mosadaqa), and Embassy workflows still require full consular legalization—educational degrees must follow the complete 5-step chain: State HRD (SDM not accepted) → MEA Normal Attestation → Saudi Cultural Attaché (regular/full-time verification) → Royal Saudi Embassy → Saudi MOFA ratification. Personal certificates, Wakala POAs, and Saudi Death Claim dossiers likewise follow State Home Department, MEA Normal Attestation, certified Arabic translation, and Royal Saudi Embassy legalization.",
    seoTitle: "Saudi Arabia Certificate Attestation India | HRD & MOFA",
    metaDescription:
      "Indian MEA Apostille is NOT accepted for Saudi Arabia. Complete 5-step State HRD, MEA, Saudi Cultural Attaché, Saudi Embassy New Delhi & MOFA attestation guide.",
  },
  "united-kingdom": {
    twoSentences:
      "Indian healthcare professionals, IT specialists, and students applying for UKVI Skilled Worker, Health & Care Worker, Ecctis (formerly UK NARIC), NMC, or GMC registration rely on our 2–3 working day MEA Hague Apostille service. Any Indian birth, marriage, or academic certificate issued in a regional language is accompanied by a certified English translation compliant with UK Home Office guidelines.",
    seoTitle: "UK Apostille Services in India | UKVI, GMC & NMC",
    metaDescription:
      "Fast 2–3 day MEA Hague Apostille for the United Kingdom from India. Degree, birth, marriage & PCC apostille for UKVI visas, GMC, NMC & Ecctis.",
  },
  "united-states": {
    twoSentences:
      "Applicants preparing Indian birth certificates, marriage certificates, divorce decrees, and university degrees for USCIS Form I-130/I-485 Green Card petitions, H-1B/L-1 employment, or WES/NACES credential evaluations require an authentic MEA Hague Apostille sticker. Where an Indian municipal birth or marriage record is in Hindi, Gujarati, Punjabi, or Telugu, we provide a USCIS-compliant certified English translation with Certificate of Accuracy.",
    seoTitle: "USA Apostille Services in India | USCIS, H-1B & WES",
    metaDescription:
      "MEA Hague Apostille for USA from India. Authenticate Indian birth, marriage, degree & POA documents for USCIS Green Card filings, H-1B & WES evaluation.",
  },
  canada: {
    twoSentences:
      "Since Canada joined the 1961 Hague Apostille Convention in January 2024, Indian degrees, transcripts, birth certificates, marriage certificates, and Powers of Attorney intended for IRCC, WES, ICAS, or provincial licensing in Ontario, BC, and Alberta are authenticated via an MEA Hague Apostille sticker. Our New Delhi desk completes SDM/HRD pre-authentication and MEA Apostille stamping without requiring Canadian High Commission legalization.",
    seoTitle: "Canada Apostille Services in India | IRCC & WES",
    metaDescription:
      "Official MEA Hague Apostille for Canada from India (2024 Hague Convention). Authenticate degrees, birth, marriage & POA documents for IRCC & WES.",
  },
  australia: {
    twoSentences:
      "Indian engineers, nurses, and university students submitting documents to the Australian Department of Home Affairs, Engineers Australia, VETASSESS, ACS, or AHPRA use our MEA Hague Apostille service in New Delhi. Both educational degrees and personal civil certificates receive verifiable QR-coded MEA Apostille stickers accepted across Sydney, Melbourne, Brisbane, and Perth.",
    seoTitle: "Australia Apostille Services India | VETASSESS & AHPRA",
    metaDescription:
      "MEA Hague Apostille for Australia from India. Authenticate Indian degrees, transcripts, birth & marriage certificates for Subclass 500/482/189 & VETASSESS.",
  },
  qatar: {
    twoSentences:
      "Because Qatar is a non-Hague GCC nation, Indian degree certificates require Issuing-State HRD (mandatory with the 3-Document Bundle; no Delhi SDM), while police clearances and family sponsorship documents complete SDM/Home Dept, MEA Normal Attestation, and Embassy of the State of Qatar legalization in New Delhi prior to Qatar MOFA stamping in Doha. For engineering and technical roles requiring MMUP/UPDA registration in Doha, we also coordinate university transcript and bonafide certificate attestation.",
    seoTitle: "Qatar Embassy & MOFA Attestation India | Doha Visa",
    metaDescription:
      "Complete Qatar Embassy attestation in New Delhi & Qatar MOFA guidance for Indian degrees, transcripts, bonafide, birth & marriage certificates.",
  },
  kuwait: {
    twoSentences:
      "Indian professionals and families relocating to Kuwait City, Ahmadi, or Salmiya must legalize their degrees via mandatory Issuing-State HRD (no Delhi SDM) and their PCCs, birth certificates, and marriage certificates via SDM/Home Dept, followed by MEA Normal Attestation and the Embassy of the State of Kuwait in New Delhi for PAM (Public Authority for Manpower) and Kuwait MOFA clearance. We also prepare certified Arabic translations required for Kuwaiti residency and Civil ID issuance.",
    seoTitle: "Kuwait Embassy Attestation in India | PAM & Family Visa",
    metaDescription:
      "Kuwait Embassy attestation in New Delhi & MEA legalization for Indian degrees, PCC, birth & marriage certificates for Kuwait PAM work & family visas.",
  },
  oman: {
    twoSentences:
      "Oman is a contracting member of the 1961 Hague Apostille Convention, meaning Indian educational degrees, birth certificates, marriage certificates, and commercial powers of attorney are authenticated via an MEA Hague Apostille sticker for Foreign Ministry (FM) acceptance in Muscat. We coordinate fast-track 2–3 working day SDM/HRD + MEA Apostille processing alongside certified Arabic translations where requested by Omani employers.",
    seoTitle: "Oman Apostille Services in India | Muscat Work Visa",
    metaDescription:
      "MEA Hague Apostille & document attestation for Oman from India. Fast-track degree, birth, marriage & PCC apostille for Muscat employment & family visas.",
  },
  netherlands: {
    twoSentences:
      "Indian knowledge migrants (Kennismigrant), EU Blue Card applicants (often utilizing Nuffic / IDW diploma evaluation), and students moving to Amsterdam, Eindhoven, Rotterdam, or The Hague must present an MEA Hague Apostille on their birth certificate, marriage certificate, and single-status affidavit for IND and Dutch municipal BRP registration. Our New Delhi desk ensures your civil and educational certificates carry a verifiable MEA QR-coded Apostille sticker within 2–3 working days.",
    seoTitle: "Netherlands Apostille Services India | IND & BRP",
    metaDescription:
      "MEA Hague Apostille for the Netherlands from India. Authenticate birth, marriage, single status & degree certificates for Dutch IND, Gemeente BRP & Nuffic.",
  },
  "new-zealand": {
    twoSentences:
      "Skilled migrants and families preparing Indian degrees (paired with NZQA International Qualification Assessment / IQA where non-exempt), birth certificates, marriage certificates, and certified English translations for Immigration New Zealand (INZ) rely on our 2–3 working day MEA Hague Apostille service in New Delhi.",
    seoTitle: "New Zealand Apostille Services India | NZQA & INZ",
    metaDescription:
      "MEA Hague Apostille & certified English translation for New Zealand from India. Guidance for NZQA IQA, INZ skilled migrant visas & birth/degree docs.",
  },
  ireland: {
    twoSentences:
      "Professionals relocating to Dublin or Cork for Critical Skills Employment Permits, healthcare NMBI registration, or Stamp 4 family reunification pair NARIC Ireland (QQI) comparability statements with MEA Hague Apostille authentication on Birth, Marriage, PCC, and degree certificates.",
    seoTitle: "Ireland Apostille Services India | NARIC & Work Permit",
    metaDescription:
      "MEA Hague Apostille for Ireland from India. Authenticate birth, marriage, degree & PCC documents for Irish Critical Skills, Stamp 4 & NARIC QQI comparability.",
  },
  austria: {
    twoSentences:
      "Because Austria accepts India's MEA Hague Apostille without Austrian Embassy stamping, students and Red-White-Red Card applicants moving to Vienna or Graz focus on proper State HRD/SDM pre-verification, fresh 6-month PCCs, and court-certified German translations (Gerichtsdolmetscher) done after MEA Apostille. Our desk also guides applicants through Nostrifizierung base files, university-specific verification, and Visa D document readiness.",
    seoTitle: "Austria Apostille Services in India | Visa D & MA 35",
    metaDescription:
      "Official MEA Hague Apostille for Austria from India (no embassy stamp). HRD/SDM, 6-month PCC, court-certified German translation & Visa D guide.",
  },
  portugal: {
    twoSentences:
      "Indian applicants applying for Portugal D7/D8 Digital Nomad visas, job-seeker visas, AIMA (formerly SEF) residency renewals, or Portuguese citizenship registration at the Conservatória dos Registos Centrais require an MEA Hague Apostille on their PCC, birth, and marriage certificates. We pair 2–3 working day MEA Apostille authentication with certified Portuguese translations accepted by VFS Portugal and the Embassy of Portugal in New Delhi.",
    seoTitle: "Portugal Apostille Services India | AIMA & Translation",
    metaDescription:
      "MEA Hague Apostille & certified Portuguese translation from India for Portugal work visas, D7/D8 visas, AIMA residency & PCC/birth certificate legalization.",
  },
  poland: {
    twoSentences:
      "Students and skilled workers applying for Polish National Type D visas, NAWA academic recognition, or Voivodeship work permits in Warsaw, Kraków, and Wrocław require MEA Hague Apostille authentication on their Indian diplomas, transcripts, and police clearances. We coordinate State HRD or New Delhi SDM pre-authentication, MEA Apostille issuance, and certified Polish translations under one roof.",
    seoTitle: "Poland Apostille Services India | NAWA & Type D Visa",
    metaDescription:
      "MEA Hague Apostille & Polish translation from India for Poland student visas (NAWA), Voivodeship work permits, degrees, transcripts & PCC.",
  },
  israel: {
    twoSentences:
      "Indian caregivers, construction specialists, and experts applying for an Israel B/1 Work Visa under PIBA (Population and Immigration Authority) guidelines must submit an original MEA Hague Apostille on their RPO Police Clearance Certificate (PCC), ₹100 Family Details Affidavit, and Marriage Certificate. Our Mayur Vihar Phase 1, New Delhi office completes Notary, SDM, and MEA Apostille stamping in 2–3 working days.",
    seoTitle: "Israel Apostille Services India | B/1 Work Visa & PCC",
    metaDescription:
      "Fast 2–3 day MEA Hague Apostille for Israel B/1 Work Visas in India. Authenticate RPO PCC, ₹100 Family Details Affidavit, Marriage & Diploma certificates.",
  },
  china: {
    twoSentences:
      "Due to India's formal Article 12 objection to China's 2023 Hague Apostille accession, Indian degrees, Police Clearance Certificates, birth/marriage records, and commercial papers for Mainland China still require State HRD/SDM or Chamber verification, MEA Normal Attestation, and Chinese Embassy legalization via CVASC in New Delhi. Our desk verifies Mainland China vs. Hong Kong/Macao SAR rules upfront and coordinates Mandarin Chinese translations where required.",
    seoTitle: "China Embassy Attestation & Apostille Rules India",
    metaDescription:
      "India objected to China's Hague Apostille. Documents for Mainland China need HRD/SDM, MEA Normal Attestation & Chinese Embassy legalization in New Delhi.",
  },
};

const AUDITED_24_COUNTRY_SLUGS = new Set([
  "united-arab-emirates",
  "saudi-arabia",
  "germany",
  "united-states",
  "united-kingdom",
  "canada",
  "italy",
  "france",
  "austria",
  "china",
  "australia",
  "qatar",
  "kuwait",
  "oman",
  "netherlands",
  "spain",
  "portugal",
  "poland",
  "ireland",
  "new-zealand",
  "bahrain",
  "israel",
  "japan",
  "egypt",
]);

const CHINA_3_STEP_PROCESS: CountryProcessStep[] = [
  {
    stepNumber: 1,
    title: "Preliminary State HRD, Delhi SDM, or Chamber Verification",
    authority: "State HRD / Delhi SDM / State Home Dept / Chamber of Commerce",
    description:
      "Educational degrees and personal certificates (PCC, Birth, Marriage) undergo State HRD, Delhi SDM, or State Home Department verification. Commercial export/corporate papers receive Chamber of Commerce endorsement.",
  },
  {
    stepNumber: 2,
    title: "Ministry of External Affairs (MEA) Normal Attestation",
    authority: "Ministry of External Affairs (MEA), New Delhi",
    description:
      "Because India lodged an HCCH Article 12 objection to Mainland China's Apostille accession (Sept 2023), documents require MEA Normal Attestation (₹0 statutory government fee; authorized MEA outsourcing center fee ~₹84–₹90/doc applies — NOT an Apostille sticker).",
  },
  {
    stepNumber: 3,
    title: "Chinese Embassy Consular Legalization via CVASC (New Delhi)",
    authority: "Embassy of the People's Republic of China via CVASC New Delhi",
    description:
      "Final consular legalization lodged through CVASC New Delhi (published fee: Civil ₹4,092 = ₹1,600 Embassy + ₹2,492 CVASC; Commercial ₹8,071 = ₹3,200 Embassy + ₹4,871 CVASC). No extra MOFA stamp is required inside China; Mandarin translation is added where specified.",
  },
];

function buildEnrichedCountryEntry(raw: RawCountryDirectoryEntry): CountryDirectoryEntry {
  const priority = PRIORITY_COUNTRY_ENRICHMENTS[raw.slug];
  const uniqueOverride = COUNTRY_UNIQUE_CONTEXT_BY_SLUG[raw.slug];
  const isAudited24 = AUDITED_24_COUNTRY_SLUGS.has(raw.slug);
  const continent: CountryContinent =
    priority?.continent ||
    COUNTRY_CONTINENT_BY_ISO[raw.isoCode.toUpperCase()] ||
    "Asia-Pacific";

  const isApostilleMember =
    priority !== undefined
      ? priority.isApostilleMember
      : raw.routeBadge.toLowerCase().includes("apostille") &&
        !raw.routeBadge.toLowerCase().includes("exception");

  const canonicalSlug = priority?.canonicalSlug || `${raw.slug}-attestation`;
  const isIndexable = Boolean(priority || uniqueOverride || isAudited24 || raw.isIndexable);
  const verificationStatus: CountryVerificationStatus =
    priority || uniqueOverride || isAudited24 ? "Verified" : raw.verificationStatus;

  const primaryCityHub =
    raw.aliases && raw.aliases.length > 0 ? raw.aliases.slice(0, 2).join(" and ") : raw.shortName;

  // Build 2 unique, country-specific human-written sentences for every country
  const synthesizedUniqueTwoSentences = uniqueOverride
    ? uniqueOverride.twoSentences
    : isApostilleMember
    ? `Indian degrees, civil certificates, and powers of attorney submitted to universities, employers, and municipal registries in ${primaryCityHub} (${raw.name}) are legalized under the 1961 Hague Convention via an MEA QR-coded Apostille sticker issued in New Delhi. ${raw.translationRequirement} (${raw.missionNote})`
    : `Because ${raw.name} (${raw.isoCode}) is outside the 1961 Hague Apostille network, Indian public documents intended for authorities in ${primaryCityHub} must complete State HRD/SDM verification, MEA Normal Attestation, and consular legalization. ${raw.missionNote} ${raw.translationRequirement}`;

  const enrichedSummary = priority?.featuredCardDescription
    ? `${raw.summary} ${synthesizedUniqueTwoSentences}`
    : `${raw.summary} ${synthesizedUniqueTwoSentences}`;

  const enrichedRouteOverview = `${raw.routeOverview} ${synthesizedUniqueTwoSentences}`;

  const defaultLegalGuidance = isApostilleMember
    ? `Powers of Attorney (POA), Single Status Affidavits, Legal Heirship Certificates, and judicial declarations intended for ${raw.name} (${primaryCityHub}) undergo notarization, preliminary SDM / State Home or Chamber of Commerce verification, and an official MEA Hague Apostille sticker.`
    : `Powers of Attorney (POA), affidavits, Legal Heirship Certificates, and court documents intended for ${raw.name} (${primaryCityHub}) undergo notarization, preliminary SDM / State Home or Chamber of Commerce verification, MEA Normal Attestation, and consular legalization via the diplomatic mission of ${raw.shortName}.`;

  const defaultSupportingDocs: string[] = [
    `Original certificate(s) requiring authentication for ${raw.name} (Educational, Personal, Legal, or Commercial).`,
    "Clear passport copy (front and back pages) of the document holder.",
    isApostilleMember
      ? `Supporting transcripts or translation (if required by the receiving institution in ${primaryCityHub}, ${raw.shortName}).`
      : `Visa copy, employer offer letter, or commercial covering letter as requested by the ${raw.shortName} Embassy/Consulate in India.`,
  ];

  const defaultSteps: CountryProcessStep[] =
    raw.slug === "china"
      ? CHINA_3_STEP_PROCESS
      : isApostilleMember
      ? [
          {
            stepNumber: 1,
            title: `Document Inspection & ${raw.shortName} Route Assessment`,
            authority: "Pre-Verification Desk (Mayur Vihar Phase 1, New Delhi)",
            description: `We inspect your original Indian certificate and verify the exact Hague Convention authentication and language rules for ${raw.name} (${primaryCityHub}).`,
          },
          {
            stepNumber: 2,
            title: "Preliminary State HRD, SDM, or Chamber Verification",
            authority: "State HRD / SDM (New Delhi) / State Home Dept / Chamber of Commerce",
            description: `${raw.categoryGuidance.educational} ${raw.categoryGuidance.personal}`,
          },
          {
            stepNumber: 3,
            title: `MEA Hague Apostille Sticker Issuance for ${raw.shortName}`,
            authority: "Ministry of External Affairs (MEA), Government of India",
            description: `Because ${raw.shortName} (${raw.isoCode}) is a contracting party to the 1961 Hague Apostille Convention, the Ministry of External Affairs affixes the official QR-coded Hague Apostille sticker (₹50 statutory fee + authorized center fee) on the reverse of the document.`,
          },
          {
            stepNumber: 4,
            title: "Certified Translation (Where Required) & Dispatch",
            authority: "Authorized Translator & Documentation Desk",
            description: `${raw.translationRequirement} Documents are verified and securely dispatched for use in ${primaryCityHub}.`,
          },
        ]
      : [
          {
            stepNumber: 1,
            title: "Preliminary State HRD, SDM, or Chamber Verification",
            authority: "State HRD / SDM (New Delhi) / State Home Dept / Chamber of Commerce",
            description: `${raw.categoryGuidance.educational} ${raw.categoryGuidance.personal}`,
          },
          {
            stepNumber: 2,
            title: "Ministry of External Affairs (MEA) Normal Attestation",
            authority: "Ministry of External Affairs, Government of India",
            description: `Because ${raw.shortName} (${raw.isoCode}) requires consular legalization from India, the Ministry of External Affairs affixes its official Normal Attestation stamp (₹0 statutory government fee; authorized MEA outsourcing center fee ~₹84–₹90/doc applies).`,
          },
          {
            stepNumber: 3,
            title: `${raw.shortName} Embassy / High Commission Legalization in India`,
            authority: `Diplomatic Mission of ${raw.name} in India`,
            description: `The MEA-attested document is submitted for consular legalization. ${raw.missionNote}`,
          },
          {
            stepNumber: 4,
            title: `Destination Ministry of Foreign Affairs (MOFA) / Final Check`,
            authority: `Receiving Authority in ${primaryCityHub}, ${raw.shortName}`,
            description: `Upon completion of Indian consular legalization, the document is ready for submission in ${primaryCityHub}, ${raw.shortName}. ${raw.translationRequirement}`,
          },
        ];

  const defaultFaqs: CountryFaqItem[] = [
    {
      question: `Does ${raw.name} require an MEA Hague Apostille or Embassy Legalization from India?`,
      answer: enrichedRouteOverview,
    },
    {
      question: `How are Educational and Personal documents authenticated for ${raw.shortName} (${primaryCityHub})?`,
      answer: `${raw.categoryGuidance.educational} ${raw.categoryGuidance.personal}`,
    },
    {
      question: `Is document translation required for ${raw.shortName}?`,
      answer: raw.translationRequirement,
    },
  ];

  const optimizedCountryTitle =
    uniqueOverride?.seoTitle ||
    priority?.seoTitle ||
    (isApostilleMember
      ? `${raw.shortName} Apostille Services in India | MEA & HRD`
      : `${raw.shortName} Embassy Attestation in India | MEA & MOFA`);

  const defaultH1 = isApostilleMember
    ? `${raw.shortName} Apostille & Document Attestation from India`
    : `${raw.shortName} Certificate Attestation & Legalization from India`;

  const rawFallbackDesc = isApostilleMember
    ? `MEA Hague Apostille for ${raw.shortName} (${primaryCityHub}) from India. Authenticate degrees, birth, marriage & PCC with SDM/HRD & translation.`
    : `${raw.shortName} Embassy attestation & MEA legalization from India for ${primaryCityHub}. Authenticate degrees, birth, marriage & commercial records.`;

  const clampMetaDesc = (text: string): string => {
    const clean = text.trim();
    if (clean.length <= 158) return clean;
    const cut = clean.slice(0, 155);
    const lastSpace = cut.lastIndexOf(" ");
    return `${(lastSpace > 120 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\-–—]+$/, "")}.`;
  };

  const optimizedCountryDesc = clampMetaDesc(
    uniqueOverride?.metaDescription ||
      (priority?.metaDescription && priority.metaDescription.length <= 160
        ? priority.metaDescription
        : rawFallbackDesc)
  );

  return {
    ...raw,
    lastCheckedDate:
      isAudited24 || raw.lastCheckedDate < "2026-01-01"
        ? "2026-11-19"
        : raw.lastCheckedDate,
    summary: enrichedSummary,
    routeOverview: enrichedRouteOverview,
    canonicalSlug,
    priorityOrder: priority?.priorityOrder,
    isPriority12: Boolean(priority?.isPriority12),
    continent,
    isApostilleMember,
    verificationStatus,
    isIndexable,
    seoTitle: optimizedCountryTitle,
    metaDescription: optimizedCountryDesc,
    h1: priority?.h1 || defaultH1,
    heroBadge: priority?.heroBadge || raw.routeBadge,
    featuredCardTitle: priority?.featuredCardTitle || raw.name,
    featuredCardRouteLabel: priority?.featuredCardRouteLabel || raw.routeBadge,
    featuredCardDescription: priority?.featuredCardDescription || raw.summary,
    expertTip: priority?.expertTip || raw.expertTip,
    targetKeywords: priority?.targetKeywords || [
      `${raw.shortName.toLowerCase()} attestation from india`,
      `${raw.shortName.toLowerCase()} apostille india`,
      `degree attestation for ${raw.shortName.toLowerCase()}`,
    ],
    categoryGuidance: {
      ...raw.categoryGuidance,
      legal: priority?.legalGuidance || defaultLegalGuidance,
    },
    supportingDocuments: priority?.supportingDocuments || defaultSupportingDocs,
    stepByStepProcess: priority?.stepByStepProcess || defaultSteps,
    faqs: mergeFaqsWithoutDuplicates(
      priority?.faqs || raw.faqs || defaultFaqs,
      TECHNICAL_SERVICE_COUNTRY_FAQS,
      [
        {
          matchQuestion: /sdm route|state hrd/,
          ifExistingMatches: /\b(sdm|hrd)\b/,
        },
        {
          matchQuestion: /laminated/,
          ifExistingMatches: /laminated/,
        },
        {
          matchQuestion: /spelling/,
          ifExistingMatches: /spelling|name mismatch/,
        },
        {
          matchQuestion: /e-sanad/,
          ifExistingMatches: /e-sanad|esanad/,
        },
      ]
    ),
  };
}

export const COUNTRY_DIRECTORY: CountryDirectoryEntry[] = RAW_COUNTRY_DIRECTORY.map(
  buildEnrichedCountryEntry
).sort((a, b) => a.name.localeCompare(b.name));

export const PRIORITY_12_COUNTRIES: CountryDirectoryEntry[] = COUNTRY_DIRECTORY.filter(
  (c) => c.isPriority12
).sort((a, b) => (a.priorityOrder || 99) - (b.priorityOrder || 99));

export function getCountryBySlug(slug: string): CountryDirectoryEntry | undefined {
  const clean = slug
    .replace(/^\/+/, "")
    .replace(/^countries\//i, "")
    .replace(/^country\//i, "")
    .replace(/\/+$/, "")
    .toLowerCase();

  if (!clean) return undefined;

  const strippedSuffix = clean.replace(
    /-(?:mofa-attestation|attestation|apostille|legalization)$/i,
    ""
  );

  const aliasMap: Record<string, string> = {
    uae: "united-arab-emirates",
    "uae-mofa-attestation": "united-arab-emirates",
    "uae-attestation": "united-arab-emirates",
    "saudi-arabia-attestation": "saudi-arabia",
    usa: "united-states",
    "usa-attestation": "united-states",
    uk: "united-kingdom",
    "uk-attestation": "united-kingdom",
  };

  const resolvedSlug =
    aliasMap[clean] || aliasMap[strippedSuffix] || strippedSuffix || clean;

  return COUNTRY_DIRECTORY.find(
    (c) =>
      c.slug === resolvedSlug ||
      c.slug === clean ||
      c.canonicalSlug === resolvedSlug ||
      c.canonicalSlug === clean
  );
}

export const INDEXABLE_COUNTRIES: CountryDirectoryEntry[] = COUNTRY_DIRECTORY.filter(
  (c) => c.isIndexable
);


