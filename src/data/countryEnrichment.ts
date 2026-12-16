/**
 * FATIMA GLOBAL ATTESTATION — Country-Wise SEO & Country Services Enrichment Data
 *
 * Provides comprehensive, verified country-specific SEO metadata, 12 priority country
 * configurations, continent classifications, legal document requirements, supporting
 * documents, step-by-step authentication processes, and country-specific FAQs.
 */

import { CONSULTANT_Q5_SDM_VS_HRD } from "./consultantFaqs.ts";

export type CountryContinent =
  | "Middle East & GCC"
  | "Europe"
  | "North America"
  | "Asia-Pacific"
  | "Africa"
  | "South America";

export interface CountryProcessStep {
  stepNumber: number;
  title: string;
  authority: string;
  description: string;
}

export interface CountryFaqItem {
  question: string;
  answer: string;
}

export interface CountryExpertTipNote {
  title: string;
  detail: string;
}

export interface CountryExpertTip {
  badgeLabel: string;
  heading: string;
  keyTakeaway: string;
  consultantInsight: string;
  authorityReference?: string;
  notes?: CountryExpertTipNote[];
}

export interface CountryEnrichmentProfile {
  canonicalSlug: string;
  priorityOrder?: number;
  isPriority12?: boolean;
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
  expertTip?: CountryExpertTip;
  legalGuidance: string;
  supportingDocuments: string[];
  stepByStepProcess: CountryProcessStep[];
  faqs: CountryFaqItem[];
}

export const PRIORITY_12_SLUGS: string[] = [
  "united-arab-emirates",
  "saudi-arabia",
  "qatar",
  "kuwait",
  "germany",
  "italy",
  "israel",
  "united-kingdom",
  "united-states",
  "canada",
  "australia",
  "france",
];

export const COUNTRY_CONTINENT_BY_ISO: Record<string, CountryContinent> = {
  // Middle East & GCC
  AE: "Middle East & GCC",
  SA: "Middle East & GCC",
  QA: "Middle East & GCC",
  KW: "Middle East & GCC",
  OM: "Middle East & GCC",
  BH: "Middle East & GCC",
  IL: "Middle East & GCC",
  JO: "Middle East & GCC",
  IQ: "Middle East & GCC",
  IR: "Middle East & GCC",
  LB: "Middle East & GCC",
  SY: "Middle East & GCC",
  YE: "Middle East & GCC",
  TR: "Middle East & GCC",
  // Europe
  DE: "Europe",
  IT: "Europe",
  GB: "Europe",
  FR: "Europe",
  ES: "Europe",
  PT: "Europe",
  NL: "Europe",
  BE: "Europe",
  AT: "Europe",
  CH: "Europe",
  SE: "Europe",
  NO: "Europe",
  DK: "Europe",
  FI: "Europe",
  IE: "Europe",
  PL: "Europe",
  CZ: "Europe",
  GR: "Europe",
  HU: "Europe",
  RO: "Europe",
  BG: "Europe",
  HR: "Europe",
  SK: "Europe",
  SI: "Europe",
  LT: "Europe",
  LV: "Europe",
  EE: "Europe",
  CY: "Europe",
  MT: "Europe",
  LU: "Europe",
  UA: "Europe",
  RU: "Europe",
  BY: "Europe",
  RS: "Europe",
  // North America
  US: "North America",
  CA: "North America",
  MX: "North America",
  PA: "North America",
  CR: "North America",
  JM: "North America",
  CU: "North America",
  // Asia-Pacific
  AU: "Asia-Pacific",
  NZ: "Asia-Pacific",
  CN: "Asia-Pacific",
  JP: "Asia-Pacific",
  KR: "Asia-Pacific",
  SG: "Asia-Pacific",
  MY: "Asia-Pacific",
  TH: "Asia-Pacific",
  VN: "Asia-Pacific",
  ID: "Asia-Pacific",
  PH: "Asia-Pacific",
  LK: "Asia-Pacific",
  BD: "Asia-Pacific",
  NP: "Asia-Pacific",
  AF: "Asia-Pacific",
  MM: "Asia-Pacific",
  KH: "Asia-Pacific",
  LA: "Asia-Pacific",
  MN: "Asia-Pacific",
  KZ: "Asia-Pacific",
  UZ: "Asia-Pacific",
  KG: "Asia-Pacific",
  TJ: "Asia-Pacific",
  TM: "Asia-Pacific",
  FJ: "Asia-Pacific",
  // Africa
  EG: "Africa",
  ZA: "Africa",
  NG: "Africa",
  KE: "Africa",
  ET: "Africa",
  GH: "Africa",
  TZ: "Africa",
  UG: "Africa",
  ZM: "Africa",
  ZW: "Africa",
  MA: "Africa",
  DZ: "Africa",
  TN: "Africa",
  LY: "Africa",
  SD: "Africa",
  MU: "Africa",
  SC: "Africa",
  RW: "Africa",
  SN: "Africa",
  AO: "Africa",
  MZ: "Africa",
  BW: "Africa",
  NA: "Africa",
  // South America
  BR: "South America",
  AR: "South America",
  CL: "South America",
  CO: "South America",
  PE: "South America",
  VE: "South America",
  EC: "South America",
  UY: "South America",
  PY: "South America",
  BO: "South America",
};

export const PRIORITY_COUNTRY_ENRICHMENTS: Record<string, CountryEnrichmentProfile> = {
  "united-arab-emirates": {
    canonicalSlug: "uae-mofa-attestation",
    priorityOrder: 1,
    isPriority12: true,
    continent: "Middle East & GCC",
    isApostilleMember: false,
    seoTitle: "UAE Certificate Attestation from India | Fatima Global Attestation",
    metaDescription:
      "Professional UAE certificate attestation from India for educational degrees, birth & marriage certificates, PCC, and commercial documents via State HRD/SDM, MEA, UAE Embassy, and UAE MOFA.",
    h1: "UAE Certificate Attestation from India",
    heroBadge: "Non-Hague Route • State/SDM → MEA → UAE Embassy → UAE MOFA",
    featuredCardTitle: "United Arab Emirates (UAE)",
    featuredCardRouteLabel: "State/SDM → MEA → UAE Embassy → UAE MOFA",
    featuredCardDescription:
      "End-to-end UAE Embassy & MOFA attestation for employment visas, Golden Visa equivalency, family sponsorship, and Dubai/Abu Dhabi corporate setup.",
    targetKeywords: [
      "uae attestation in india",
      "degree attestation for uae",
      "marriage certificate attestation for uae",
      "birth certificate attestation for uae",
      "commercial document attestation for uae",
      "uae embassy attestation india",
    ],
    expertTip: {
      badgeLabel: "Senior Consultant Expert Tip • UAE Attestation Chain",
      heading: "UAE Requires Full Embassy & MOFA Chain (Not MEA Apostille) + Arabic Legal Translation",
      keyTakeaway:
        "For UAE, an MEA Apostille sticker is NOT sufficient and will be rejected. The mandatory 4-stage legal chain is: State HRD/SDM → MEA Normal Attestation → UAE Embassy (New Delhi) → UAE MOFA. For UAE family visa sponsorship, Marriage and Birth Certificates also require official Arabic legal translation.",
      consultantInsight:
        "Don't panic about the order: Indian authorities, the UAE Embassy, and UAE MOFA attest your English/original certificate first—then a UAE MOJ-certified legal translator prepares the Arabic translation for ICP/GDRFA family residency or UAE courts. Remember: State HRD (not just SDM) is mandatory if you plan to apply for UAE MOE Equivalency or a UAE Golden Visa.",
      authorityReference: "MOHRE • ICP • GDRFA Dubai • UAE MOFA",
    },
    legalGuidance:
      "Personal and Corporate Powers of Attorney (POA), affidavits, court decrees, single status declarations, and succession/heirship documents intended for UAE courts, Dubai Land Department, or banks must be notarized, verified via SDM/State Home or Chamber of Commerce, attested by MEA India, legalized by the UAE Embassy in New Delhi, and stamped by UAE MOFA (often requiring certified Arabic translation).",
    supportingDocuments: [
      "Original certificate(s) requiring UAE attestation (Degree, Birth, Marriage, PCC, POA, or Commercial Invoice/COI).",
      "Clear passport copy (front and back pages) of the document holder.",
      "Final-year marksheets / consolidated transcript copy (for educational degree certificates).",
      "Spouse passport copy (where applicable for Marriage Certificate attestation for UAE family residence visa).",
      "Covering letter and company authorization on letterhead (for commercial export & corporate POA documents).",
    ],
    stepByStepProcess: [
      {
        stepNumber: 1,
        title: "Preliminary State / SDM / Chamber Verification",
        authority: "State HRD / SDM (New Delhi) / State Home Dept / Chamber of Commerce",
        description:
          "Educational documents are authenticated by the respective State HRD (mandatory for ICP Golden Visa / MOE equivalency) or Sub-Divisional Magistrate (SDM). Personal documents undergo Notary + SDM/State Home verification, while commercial documents are endorsed by a recognized Chamber of Commerce.",
      },
      {
        stepNumber: 2,
        title: "Ministry of External Affairs (MEA) Normal Attestation",
        authority: "Ministry of External Affairs, Government of India",
        description:
          "Once preliminary state/SDM/Chamber authentication is complete, the Ministry of External Affairs (MEA) affixes its official Normal Attestation stamp (₹0 statutory government fee; authorized MEA outsourcing center fee ~₹84–₹90/doc applies — UAE is a non-Hague destination, so Normal Attestation applies instead of an Apostille).",
      },
      {
        stepNumber: 3,
        title: "UAE Embassy Consular Legalization in India",
        authority: "Embassy of the United Arab Emirates, New Delhi / Consular Channel",
        description:
          "The MEA-attested document is submitted through the authorized UAE diplomatic channel in India for official UAE Embassy legalization stamp and security sticker.",
      },
      {
        stepNumber: 4,
        title: "UAE Ministry of Foreign Affairs (MOFA) Attestation",
        authority: "UAE Ministry of Foreign Affairs (MOFA)",
        description:
          "As the final legal step required by UAE employers, MOHRE, ICP immigration, and free zones, the document receives the UAE MOFA attestation stamp (official MOFA fee: AED 150 for Personal/Educational & eDAS Commercial Invoices/Certificates of Origin; AED 2,000 for General Commercial documents).",
      },
    ],
    faqs: [
      {
        question: "Is an Apostille valid for the United Arab Emirates (UAE)?",
        answer:
          "No. The United Arab Emirates is not a member of the 1961 Hague Apostille Convention. Indian documents intended for use in Dubai, Abu Dhabi, or any Emirate must undergo the full embassy attestation route: State HRD/SDM or Chamber verification, MEA Normal Attestation, UAE Embassy legalization in India, and UAE MOFA attestation.",
      },
      {
        question: CONSULTANT_Q5_SDM_VS_HRD.question,
        answer: `${CONSULTANT_Q5_SDM_VS_HRD.answer}\n\n• Note for UAE Skilled Visas: For UAE Ministry of Education (MOE) Certificate Equivalency, Golden Visa (ICP), and regulated healthcare or teaching roles, State HRD authentication from your university's state is mandatory.`,
      },
      {
        question: "Do I need original documents for UAE Embassy and MOFA attestation?",
        answer:
          "Yes. Indian State HRD/SDM authorities, the Ministry of External Affairs (MEA), the UAE Embassy in New Delhi, and UAE MOFA only place official attestation stamps on original physical certificates (accompanied by a passport copy of the holder).",
      },
      {
        question: "Which personal documents require UAE attestation and Arabic translation for a family residence visa?",
        answer:
          "To sponsor a spouse or children in the UAE, residents must present an original Marriage Certificate and Birth Certificates authenticated via the full chain: MEA Attestation → UAE Embassy → UAE MOFA. Once UAE MOFA stamping is completed, official Arabic legal translation (MOJ-certified in the UAE where specified) is mandatory for ICP/GDRFA family visa sponsorship, Dubai Courts, and Emirati civil registries.",
      },
    ],
  },

  "saudi-arabia": {
    canonicalSlug: "saudi-arabia-attestation",
    priorityOrder: 2,
    isPriority12: true,
    continent: "Middle East & GCC",
    isApostilleMember: false,
    seoTitle: "Saudi Arabia Certificate Attestation India | HRD & MOFA",
    metaDescription:
      "Indian MEA Apostille is NOT accepted for Saudi Arabia. Follow the verified 5-step route: State HRD, MEA, Saudi Cultural Attaché, Royal Saudi Embassy & Saudi MOFA.",
    h1: "Saudi Arabia Certificate Attestation & Embassy Legalization from India",
    heroBadge: "NO MEA Apostille • 5-Step State HRD → MEA → Cultural Attaché → Saudi Embassy → MOFA",
    featuredCardTitle: "Saudi Arabia",
    featuredCardRouteLabel: "HRD → MEA → Cultural Attaché → Saudi Embassy → MOFA",
    featuredCardDescription:
      "Full 5-step Saudi Embassy & MOFA legalization (no MEA Apostille), State HRD & Cultural Attaché checks, Wakala POA & Arabic translation.",
    targetKeywords: [
      "saudi attestation in india",
      "does saudi arabia accept indian mea apostille",
      "saudi cultural attache attestation india",
      "degree attestation for saudi arabia",
      "saudi embassy attestation new delhi",
      "saudi mofa attestation fee",
      "wakala attestation for saudi arabia",
    ],
    expertTip: {
      badgeLabel: "Senior Consultant Expert Briefing • Saudi Arabia Rules & Costs",
      heading: "4 Critical Facts Every Indian Applicant Must Know Before Starting Saudi Attestation",
      keyTakeaway:
        "Don't lose weeks or get rejected at the counter: Saudi Arabia does NOT accept Indian MEA Apostille stickers or Delhi SDM shortcuts on educational degrees. Every regular Indian degree follows the strict 5-step chain—State HRD → MEA Normal Attestation → Saudi Cultural Attaché → Royal Saudi Embassy → Saudi MOFA.",
      notes: [
        {
          title: "1. Regular Degrees Only (No Distance / Online)",
          detail:
            "The Saudi Cultural Attaché strictly verifies that your Indian degree was completed through a regular, full-time program. Online or distance learning degrees are generally rejected at the Cultural Attaché stage.",
        },
        {
          title: "2. State HRD Is Mandatory (SDM Not Accepted)",
          detail:
            "Unlike UAE corporate shortcuts where SDM sometimes works, Saudi educational attestation requires genuine State HRD verification from the Indian state where your university is located.",
        },
        {
          title: "3. Transparent Official Saudi MOFA Fee",
          detail:
            "The official Saudi MOFA ratification fee is SAR 30 per attestation (approx. ₹650–700). Indian-side State HRD, MEA Normal Attestation, Cultural Attaché, and Saudi Embassy fees apply separately.",
        },
        {
          title: "4. Realistic End-to-End Timeline",
          detail:
            "Plan ahead calmly: Indian-side processing (State HRD through Royal Saudi Embassy New Delhi) typically takes 3–5 weeks depending on university verification speed, plus 5–10 working days for Saudi MOFA ratification inside the Kingdom.",
        },
      ],
      consultantInsight:
        "Before paying any agent or couriering your irreplaceable original degree, WhatsApp us a clear photo of your degree and marksheets. We check your university's regular-mode eligibility, State HRD timeline, and exact cost breakdown upfront—zero guesswork, zero wasted Apostille stamps.",
      authorityReference: "State HRD • MEA India • Saudi Cultural Attaché • Royal Saudi Embassy • Saudi MOFA",
    },
    legalGuidance:
      "Special Powers of Attorney (Wakala), Legal Heirship (Warisana) Certificates, Death Claim dossiers, court affidavits, and guardianship documents for Saudi courts, GOSI, and ministries require notarization, certified Arabic translation, State Home Department verification, MEA Normal Attestation, Royal Embassy of Saudi Arabia legalization in New Delhi, and Saudi MOFA ratification.",
    supportingDocuments: [
      "Original educational degree certificate (must be regular/full-time mode) along with all-semester marksheets and university verification / bonafide details for State HRD and Saudi Cultural Attaché.",
      "Original personal certificates (Birth, Marriage, PCC) or Commercial/Legal documents (Wakala, Legal Heirship, Invoices, COO) in clean, unlaminated condition.",
      "Clear passport copy (front and back pages) plus Saudi employment offer letter / Visa / Iqama copy (where applicable for Cultural Attaché or Embassy submission).",
      "Certified Arabic translation for Wakala, Legal Heirship, court decrees, and Saudi ministry or family sponsorship filings.",
    ],
    stepByStepProcess: [
      {
        stepNumber: 1,
        title: "State HRD Verification",
        authority: "Issuing State Higher Education Department (HRD)",
        description:
          "Mandatory for educational degrees from the Indian state where your university is located (SDM is not accepted for Saudi educational attestation). Personal documents undergo State Home Department verification; commercial documents require Chamber of Commerce.",
      },
      {
        stepNumber: 2,
        title: "MEA Attestation",
        authority: "Ministry of External Affairs (MEA), New Delhi",
        description:
          "Official MEA Normal Attestation stamp from the Ministry of External Affairs, New Delhi authenticating the State HRD, State Home, or Chamber seal (MEA Normal statutory fee is ₹0 / Gratis; authorized MEA center fee ~₹84–₹90/doc applies — NOT an Apostille sticker).",
      },
      {
        stepNumber: 3,
        title: "Saudi Cultural Attaché",
        authority: "Saudi Cultural Attaché Office, New Delhi",
        description:
          "Mandatory for educational documents to verify your degree's authenticity and confirm that it was earned via a regular, full-time course (distance/online degrees are generally rejected by the Cultural Attaché).",
      },
      {
        stepNumber: 4,
        title: "Saudi Embassy Legalization",
        authority: "Royal Embassy of Saudi Arabia, New Delhi",
        description:
          "Consular legalization stamp and security endorsement by the Royal Embassy of Saudi Arabia in New Delhi, completing the Indian-side legalization chain (typically 3–5 weeks from State HRD through Embassy).",
      },
      {
        stepNumber: 5,
        title: "Saudi MOFA Ratification",
        authority: "Ministry of Foreign Affairs (MOFA), Kingdom of Saudi Arabia",
        description:
          "Final stamping by the Ministry of Foreign Affairs in Saudi Arabia (official fee: SAR 30 per attestation, approx. ₹650–700; typically 5–10 working days) making the document legally valid for Saudi employers, Qiwa, SCE/SCFHS, and Iqama.",
      },
    ],
    faqs: [
      {
        question: "Does Saudi Arabia accept Indian MEA Apostille?",
        answer:
          "No—not for standard Saudi work, family, or consular filings. Although Saudi Arabia acceded to the Hague Apostille Convention effective December 7, 2022 (with no HCCH Article 12 objection from India), in practice Saudi visa authorities, Cultural Attaché (Mosadaqa/QVP), Tasheer, and the Royal Saudi Embassy New Delhi still require traditional full Embassy Legalization and Saudi MOFA ratification rather than an Indian MEA Apostille.",
      },
      {
        question: "What is the Saudi Cultural Attaché, and why is it required?",
        answer:
          "The Saudi Cultural Attaché verifies the authenticity of your Indian educational degree for Saudi Arabia. They strictly check that your degree was earned through a regular, full-time course—online or distance learning degrees are generally rejected by the Attaché. State HRD verification (not SDM) must be completed before Cultural Attaché submission.",
      },
      {
        question: "What is the official Saudi MOFA fee?",
        answer:
          "The official Saudi MOFA fee is SAR 30 per attestation (approx. ₹650–700). Additional Indian-side State HRD/Home Department, MEA Normal Attestation, Saudi Cultural Attaché (for degrees), and Royal Saudi Embassy fees apply for the complete legalization chain.",
      },
      {
        question: "How long does the Saudi document attestation take?",
        answer:
          "The complete Indian-side process (State HRD through Royal Saudi Embassy New Delhi) usually takes 3–5 weeks depending on your university and state HRD verification timeline. After the document reaches Saudi Arabia, Saudi MOFA ratification takes another 5–10 working days.",
      },
      {
        question: "How are Personal Documents, Wakala (POA), and Death Claim files attested for Saudi Arabia?",
        answer:
          "Personal certificates (Birth, Marriage, PCC) follow Notary + State Home Department → MEA Normal Attestation → Royal Embassy of Saudi Arabia → Saudi MOFA. For Saudi Death Claim dossiers (Legal Heirship / Warisana, Sharia Wakala POA, and Guardianship papers), certified Arabic translation is also mandatory before consular legalization.",
      },
      {
        question: "Can I use Delhi SDM instead of State HRD for Saudi Arabia degree attestation?",
        answer:
          "No. For Saudi Arabia educational degree attestation, State HRD verification from the university's issuing state is mandatory and Delhi SDM is not accepted. Share your degree scan on WhatsApp first so we verify your university's HRD requirements and regular-course eligibility upfront.",
      },
    ],
  },

  qatar: {
    canonicalSlug: "qatar-attestation",
    priorityOrder: 3,
    isPriority12: true,
    continent: "Middle East & GCC",
    isApostilleMember: false,
    seoTitle: "Qatar Certificate Attestation from India | Fatima Global Attestation",
    metaDescription:
      "Complete Qatar certificate attestation from India. Degree, bonafide letter, marksheet, birth & marriage certificate attestation via MEA and Qatar Embassy in New Delhi.",
    h1: "Qatar Certificate Attestation from India",
    heroBadge: "Non-Hague Route • State/SDM → MEA → Qatar Embassy → Qatar MOFA",
    featuredCardTitle: "Qatar",
    featuredCardRouteLabel: "State/SDM → MEA → Qatar Embassy → Qatar MOFA",
    featuredCardDescription:
      "Complete 3-document academic set (Degree, Marksheets & Bonafide), personal & commercial attestation via Qatar Embassy New Delhi.",
    targetKeywords: [
      "qatar attestation in india",
      "degree attestation for qatar",
      "qatar embassy attestation india",
      "marriage certificate attestation for qatar",
      "bonafide certificate attestation for qatar",
    ],
    legalGuidance:
      "Powers of Attorney, commercial agency contracts, affidavits, and judicial documents intended for Doha and across the State of Qatar require notarization, preliminary SDM or Chamber of Commerce authentication, MEA Normal Attestation, and Embassy of the State of Qatar consular legalization in New Delhi (often accompanied by certified Arabic translation).",
    supportingDocuments: [
      "For Educational Attestation (Mandatory 3-Document Set): (1) Original Degree/Diploma Certificate, (2) Original Final-Year / Consolidated Marksheet, and (3) Original University Bonafide / Mode-of-Study Certificate confirming full-time regular attendance.",
      "For Personal Attestation: Original Birth Certificate, Marriage Certificate, or PCC plus clear passport copies.",
      "For Commercial Attestation: Original Chamber-attested Commercial Invoice, Certificate of Origin, POA, or Board Resolution.",
    ],
    stepByStepProcess: [
      {
        stepNumber: 1,
        title: "Preliminary State HRD, SDM, or Chamber Authentication",
        authority: "State HRD / SDM (New Delhi) / State Home Dept / Chamber of Commerce",
        description:
          "For educational qualifications, all three components of the academic set (Degree + Marksheet + Original Bonafide Certificate) undergo State HRD or SDM verification. Personal documents undergo Notary + SDM/State Home verification; commercial documents receive Chamber of Commerce endorsement.",
      },
      {
        stepNumber: 2,
        title: "Ministry of External Affairs (MEA) Normal Attestation",
        authority: "Ministry of External Affairs, Government of India",
        description:
          "Because Qatar is not a member of the Hague Apostille Convention, the Ministry of External Affairs (MEA) affixes its official Normal Attestation ink stamp and signature on each verified document.",
      },
      {
        stepNumber: 3,
        title: "Embassy of the State of Qatar Legalization in New Delhi",
        authority: "Embassy of the State of Qatar, New Delhi",
        description:
          "The MEA-attested originals (including the complete 3-document academic set for degrees) are submitted to the Embassy of the State of Qatar in New Delhi for consular legalization.",
      },
      {
        stepNumber: 4,
        title: "Qatar Ministry of Foreign Affairs (MOFA) Attestation",
        authority: "Ministry of Foreign Affairs, State of Qatar (Doha)",
        description:
          "Upon arrival in Doha, the Qatar-Embassy-legalized documents receive final attestation from the Qatari Ministry of Foreign Affairs (MOFA) for work residency (QID), UPDA/MMUP engineering registration, or family visa sponsorship.",
      },
    ],
    faqs: [
      {
        question: "Why does Qatar require a 3-document set for degree certificate attestation?",
        answer:
          "The Embassy of the State of Qatar in New Delhi and Qatari ministries strictly verify that academic degrees were earned through regular full-time study rather than distance learning. Therefore, degree attestation requires submitting: (1) Original Degree Certificate, (2) Original Final/Consolidated Marksheets, and (3) an Original University Bonafide Certificate explicitly stating the mode of study as Regular.",
      },
      {
        question: "Does Qatar accept an Apostille sticker on Indian documents?",
        answer:
          "No. The State of Qatar is not a signatory to the Hague Apostille Convention. Indian documents intended for Qatar must follow the MEA Normal Attestation + Qatar Embassy legalization + Qatar MOFA attestation chain.",
      },
      {
        question: "Which documents are needed for a Qatar family residence visa?",
        answer:
          "To sponsor a spouse and children in Qatar, applicants typically require an original Marriage Certificate and original Birth Certificates attested by SDM/State Home, MEA India, the Embassy of Qatar in New Delhi, and Qatar MOFA.",
      },
      {
        question: "Do engineers moving to Qatar need State HRD verification?",
        answer:
          "Engineers applying for MMUP / UPDA registration in Qatar should carefully check whether their employer or university pathway requires State HRD verification on the Degree and Marksheets prior to MEA and Qatar Embassy attestation.",
      },
    ],
  },

  kuwait: {
    canonicalSlug: "kuwait-attestation",
    priorityOrder: 4,
    isPriority12: true,
    continent: "Middle East & GCC",
    isApostilleMember: false,
    seoTitle: "Kuwait Certificate Attestation from India | Fatima Global Attestation",
    metaDescription:
      "Reliable Kuwait certificate attestation from India for degrees (State HRD), birth/marriage certificates, PCC & commercial docs via MEA & Kuwait Embassy.",
    h1: "Kuwait Certificate Attestation from India",
    heroBadge: "Non-Hague Route • State HRD (Degrees) / SDM (Personal) → MEA Normal → Kuwait Embassy → MOFA",
    featuredCardTitle: "Kuwait",
    featuredCardRouteLabel: "State HRD (Degrees) / SDM → MEA → Kuwait Embassy → MOFA",
    featuredCardDescription:
      "Degree, PCC, birth & marriage certificate attestation via MEA and Kuwait Embassy in New Delhi for Visa 18, KSE & family residency.",
    targetKeywords: [
      "kuwait attestation in india",
      "degree attestation for kuwait",
      "kuwait embassy attestation india",
      "marriage certificate attestation for kuwait",
      "pcc attestation for kuwait",
    ],
    legalGuidance:
      "Powers of Attorney (Tawkeel), legal affidavits, heirship certificates, and corporate authorizations intended for Kuwaiti courts or ministries require notarization, SDM/State Home or Chamber verification, certified Arabic translation, MEA Normal Attestation, and Embassy of the State of Kuwait legalization in New Delhi.",
    supportingDocuments: [
      "Original Degree/Diploma Certificate, Marriage Certificate, Birth Certificate, PCC, or Commercial Document.",
      "Clear passport copy of the applicant (and spouse passport copy for Marriage Certificate attestation).",
      "All-year marksheets copy (and NBA/KSE verification details for engineering degrees where applicable).",
      "Kuwait Visa copy / Civil ID copy of sponsor (if requested by the consular submission channel).",
    ],
    stepByStepProcess: [
      {
        stepNumber: 1,
        title: "Preliminary State HRD, SDM, or Chamber Verification",
        authority: "State HRD / SDM (New Delhi) / State Home Dept / Chamber of Commerce",
        description:
          "Educational certificates undergo State HRD or SDM verification (engineers should check Kuwait Society of Engineers / KSE rules). Personal documents (Marriage, Birth, PCC) undergo SDM/State Home verification; commercial documents receive Chamber of Commerce endorsement.",
      },
      {
        stepNumber: 2,
        title: "Ministry of External Affairs (MEA) Normal Attestation",
        authority: "Ministry of External Affairs, Government of India",
        description:
          "Because Kuwait is not a party to the Hague Apostille Convention, the Ministry of External Affairs (MEA) authenticates the document with an official Normal Attestation stamp.",
      },
      {
        stepNumber: 3,
        title: "Embassy of the State of Kuwait Legalization in New Delhi",
        authority: "Embassy of the State of Kuwait, New Delhi",
        description:
          "The MEA-attested document (along with required Arabic translations where applicable) is legalized by the Embassy of the State of Kuwait in New Delhi.",
      },
      {
        stepNumber: 4,
        title: "Kuwait Ministry of Foreign Affairs (MOFA) Stamping",
        authority: "Ministry of Foreign Affairs, State of Kuwait",
        description:
          "In Kuwait, the document receives its final endorsement from the Kuwaiti Ministry of Foreign Affairs (MOFA) for Residency (Iqama / Visa 18 or Dependent Visa 22) processing.",
      },
    ],
    faqs: [
      {
        question: "Is an Apostille accepted in Kuwait?",
        answer:
          "No. The State of Kuwait is not a signatory to the 1961 Hague Apostille Convention. Indian documents intended for Kuwait must undergo MEA Normal Attestation followed by legalization at the Embassy of the State of Kuwait in New Delhi and Kuwait MOFA.",
      },
      {
        question: "How is a Police Clearance Certificate (PCC) attested for a Kuwait work visa?",
        answer:
          "For Kuwait employment visa stamping, an original Passport Office (RPO/PSK) Police Clearance Certificate undergoes preliminary authentication, MEA Normal Attestation, and Kuwait Embassy legalization in New Delhi within its validity window.",
      },
      {
        question: "Do engineers moving to Kuwait have special attestation requirements?",
        answer:
          "Yes. Engineers applying for a Kuwait work permit or residency must satisfy Kuwait Society of Engineers (KSE) and Public Authority for Manpower (PAM) requirements, which frequently include State HRD verification on the original engineering degree, NBA accreditation checks, and Kuwait Embassy attestation.",
      },
      {
        question: "Is Arabic translation required for Kuwait Embassy attestation?",
        answer:
          "Arabic translation is frequently required alongside English originals for personal civil documents, Powers of Attorney, and specific Kuwaiti ministry submissions. Our desk coordinates certified English-to-Arabic translation prior to MEA and Embassy submission.",
      },
    ],
  },

  germany: {
    canonicalSlug: "germany-attestation",
    priorityOrder: 5,
    isPriority12: true,
    continent: "Europe",
    isApostilleMember: false,
    seoTitle: "Germany Attestation & Translation India | APS & Blue Card",
    metaDescription:
      "Accurate Germany document guidance from India: Article 12 Hague treaty rules, APS India student checks, Standesamt verification, MEA Apostille & Sworn German translation.",
    h1: "Germany Document Authentication, Apostille & Sworn Translation from India",
    heroBadge: "Treaty Exception (Art. 12) • APS India, Standesamt & Blue Card Guidance",
    featuredCardTitle: "Germany",
    featuredCardRouteLabel: "APS India • Standesamt Verification • MEA Apostille & German Translation",
    featuredCardDescription:
      "Honest document preparation, State HRD/SDM & MEA authentication, APS vs. Apostille clarity, Anabin/ZAB guidance & Sworn German translation for Germany.",
    targetKeywords: [
      "apostille for germany from india",
      "germany document verification india",
      "degree attestation for germany",
      "aps vs apostille germany india",
      "birth certificate translation for germany",
      "marriage certificate verification germany india",
      "zab statement of comparability documents india",
      "document attestation for germany from india",
    ],
    legalGuidance:
      "Important Treaty Rule for Powers of Attorney (Vollmacht) & Legal Filings: Because Germany lodged an Article 12 objection to India's accession to the 1961 Hague Apostille Convention, standard Indian Apostilles do not apply automatically between India and Germany, and German Missions suspended routine consular legalization. For a land-registry Power of Attorney (Vollmacht), inheritance disclaimer (Erbausschlagung), or Handelsregister filing, German Notaries (Notare) generally require in-person signature certification (Unterschriftsbeglaubigung) before a German Consular Officer in India—whereas private contracts or employer-requested commercial packets may use notarization + Chamber of Commerce + MEA authentication paired with a Sworn German Translation (Beeidigter Übersetzer). Always confirm your exact wording with your German Notar before notarizing.",
    supportingDocuments: [
      "Original Degree/Diploma Certificate, Semester Marksheets, Transcripts, Birth Certificate, Marriage Certificate, Divorce Decree, or Power of Attorney.",
      "Clear passport copy (front and back) plus a WhatsApp Scan Pre-Check first so we catch any spelling mismatches or laminated originals before dispatch.",
      "For German Student Visas: Mandatory Academic Evaluation Centre (APS India, New Delhi — aps-india.de) certificate (note: APS verifies self-attested copies, NOT an MEA Apostille).",
      "For EU Blue Card & Chancenkarte: Anabin (H+) university & degree printout or ZAB Statement of Comparability, plus Blocked Account (Sperrkonto) proof (€11,904/yr students · €13,092/yr Chancenkarte).",
      "For Civil Registries (Standesamt) & Family Reunion: Indian civil records may undergo formal consular verification (Urkundenüberprüfung); Indian Police Clearance Certificates (PCC) must normally be issued within the last 3 to 6 months.",
    ],
    stepByStepProcess: [
      {
        stepNumber: 1,
        title: "Honest Pre-Check: Do You Actually Need Apostille, HRD, APS, or Consular Verification?",
        authority: "Senior Consultant Scan Audit (WhatsApp)",
        description:
          "Before you spend money on stamps you may not need, we review your destination letter (University, ZAB, Approbation board, Employer, or Standesamt). If you only need APS India, we tell you honestly that APS does not require an Apostille.",
      },
      {
        stepNumber: 2,
        title: "Preliminary State HRD, Delhi SDM, or Chamber Authentication (Where Requested)",
        authority: "State HRD / SDM (New Delhi) / State Home Dept / Chamber of Commerce",
        description:
          "When your ZAB, medical/engineering Approbation authority, German employer, or legal dossier asks for authenticated originals, degrees undergo State HRD or SDM verification, civil documents undergo SDM/Home Dept verification, and business papers go through Chamber of Commerce.",
      },
      {
        stepNumber: 3,
        title: "MEA Authentication / Precautionary Apostille Sticker (If Applicable)",
        authority: "Ministry of External Affairs (MEA), Government of India",
        description:
          "When your German university, employer, or licensing portal explicitly requests MEA verification, the Ministry of External Affairs affixes the official QR-coded stamp on your original certificate (after safe thermal delamination if your degree is laminated).",
      },
      {
        stepNumber: 4,
        title: "Sworn German Translation (Beeidigter / Ermächtigter Übersetzer) — Always Done Last",
        authority: "Authorized / Court-Sworn German Translator",
        description:
          "German Standesamt registries, Ausländerbehörde offices, ZAB, and licensing boards require Indian certificates (and any Indian government stamps/seals affixed to them) to be translated accurately into German after Indian verification is completed.",
      },
    ],
    faqs: [
      {
        question: "Is MEA Apostille valid for Germany?",
        answer:
          "No, due to official bilateral objections, an Indian MEA Apostille is not valid as an automatic Hague Apostille for Germany. Although both India and Germany signed the 1961 Hague Convention, Germany lodged an official Article 12 objection to India's accession (active since April 21, 2005), AND German Missions in India suspended routine consular legalization of Indian public documents in the year 2000.\n\n• Students (Mandatory Route): You must obtain an APS Certificate (Akademische Prüfstelle — aps-india.de, ₹18,000 fee, 4–8 weeks) before applying for your student visa. An MEA Apostille does NOT replace APS.\n• Marriage, Birth & Standesamt Civil Filings: German registries rely on Sworn German Translation and may initiate formal Amtshilfe verification (Urkundenüberprüfung, 3–6 months) requested ONLY by a German authority.\n• EU Blue Card, ZAB & Regulated Roles: Rely on Anabin H+ status or a ZAB Statement of Comparability (€208, 2–4 weeks Blue Card) alongside Sworn German Translation (Beeidigter Übersetzer).\n\nShare your German university, employer, or Standesamt checklist on WhatsApp first—we tell you clearly what is required so you don't pay for the wrong stamp.",
      },
      {
        question: "Do Indian students need State HRD or MEA Apostille for a German Student Visa, or only APS India?",
        answer:
          "Let's save you unnecessary money upfront: for a regular German Student Visa, the APS India certificate (Akademische Prüfstelle) is mandatory, and APS verifies your academic credentials through self-attested copies and DigiLocker/university portals—it does NOT require an MEA Apostille sticker or State HRD stamp.\n\n• Never buy an Apostille thinking it replaces APS.\n• When We Help Students: Only if your specific German university explicitly asks in writing for certified copies (Beglaubigung) or pre-authenticated enrollment documents, or when you need Certified/Sworn German Translation or Birth Certificate preparation for post-arrival registration (Anmeldung / health insurance).",
      },
      {
        question: "Do I need State HRD, MEA Apostille, or ZAB for EU Blue Card and Germany Opportunity Card (Chancenkarte)?",
        answer:
          "It depends on your university's status in Germany's Anabin database and your profession:\n\n• Non-Regulated Tech / Corporate Roles: If both your university and exact degree title show H+ / 'entspricht' in Anabin, check if VFS accepts your original degree + Anabin printout directly.\n• ZAB & Regulated Professions (Doctors, Nurses, Engineers): If your degree needs a ZAB Statement of Comparability, Approbation licensing, or employer HR onboarding, authorities frequently ask for State HRD or SDM + MEA authentication paired with Sworn German Translation.\n\nSend us your degree scan and Anabin/offer details on WhatsApp first—we tell you clearly before you spend.",
      },
      {
        question: "What is required for German Marriage, Birth Certificate & Family Reunion (Standesamt / Ausländerbehörde)?",
        answer:
          "For German spouse visas, child visas, or registering a marriage at a German Standesamt, clean original Indian civil documents (Birth, Marriage, Divorce Decree, or Single Status certificate) and Sworn German Translations are critical.\n\n• Urkundenüberprüfung Preparedness: Because of Germany's Article 12 rule, a German Standesamt or Ausländerbehörde may initiate consular verification through the German Mission in India.\n• Indian Police Clearance Certificate (PCC): Must typically be freshly issued within the last 3 to 6 months.\n• How We Protect Your Timeline: We inspect spelling consistency across your Birth/Marriage records and Passport upfront and prepare any needed One-and-the-Same Person Affidavit or SDM/MEA authentication + Sworn German Translation.",
      },
      {
        question: "Should I translate my documents into German before or after State HRD / MEA authentication?",
        answer:
          "Always complete your Indian authentication (SDM, State HRD, or MEA) FIRST—and get your Sworn German Translation (Beeidigter Übersetzer) done LAST.\n\n• Why Order Matters: If you translate before attestation, the German translation will omit the Indian government stamps added later, forcing you to pay for translation twice.\n• Translator Credentials: Share your receiving German office's checklist on WhatsApp so we confirm whether a certified Indian translation or a German court-sworn translator (Beeidigter Übersetzer) is specified.",
      },
      {
        question: "How do I execute a Power of Attorney (Vollmacht) in India for use in Germany?",
        answer:
          "Because Indian Apostilles are not recognized under treaty law in Germany for land registry (Grundbuch) or commercial register (Handelsregister) filings, a German Notary (Notar) usually requires you to sign the Vollmacht in person before a Consular Officer at the German Embassy or Consulate General in India (Unterschriftsbeglaubigung). Always confirm with your German Notar before notarizing or apostilling a POA.",
      },
      {
        question: "Do I need a Sworn German Translation (Beeidigter Übersetzer) for Birth and Marriage Certificates?",
        answer:
          "Yes. German municipal registration offices (Bürgeramt / Standesamt) and foreigners' authorities (Ausländerbehörde) require Indian Birth, Marriage, and Single Status certificates to be accompanied by a certified German translation (and may initiate consular Urkundenüberprüfung where required).",
      },
    ],
  },

  italy: {
    canonicalSlug: "italy-attestation",
    priorityOrder: 6,
    isPriority12: true,
    continent: "Europe",
    isApostilleMember: true,
    seoTitle: "Degree Certificate Apostille for Italy from India",
    metaDescription:
      "Degree certificate apostille for Italy from India, birth & marriage certificate apostille for Nulla Osta family visa, certified Italian translation, and DOV / CIMEA support.",
    h1: "Degree Certificate Apostille for Italy from India",
    heroBadge: "Hague Apostille + Certified Italian Translation & DOV / CIMEA",
    featuredCardTitle: "Italy",
    featuredCardRouteLabel: "State HRD/SDM → MEA Apostille + Italian Translation",
    featuredCardDescription:
      "Degree & transcript Apostille for Italy student visas, DOV / CIMEA, and Birth/Marriage Apostille with Italian translation for Nulla Osta.",
    targetKeywords: [
      "degree apostille for italy",
      "apostille for italy from india",
      "birth certificate apostille for italy",
      "document translation for italy",
      "attestation for italy student visa",
    ],
    expertTip: {
      badgeLabel: "Senior Consultant Expert Tip • Italy DOV & CIMEA",
      heading: "Italy DOV vs. CIMEA: Strict New Delhi State HRD & CIMEA Timeline Rules",
      keyTakeaway:
        "Italy requires either a consular Declaration of Value (DOV — Dichiarazione di Valore in Loco) or a CIMEA Statement of Comparability (€150, ~60 working days standard; +€100 urgent ~30 working days). Your original Indian degree and transcripts must carry an MEA Apostille sticker first, followed by certified Italian translation.",
      consultantInsight:
        "For New Delhi Italian Embassy VFS DOV filings, State HRD is strictly mandatory (Delhi SDM is rejected), the consular DOV fee is waived (€0) for verified study visas (VFS service fee applies), and any name mismatch requires a Tehsildar 'One and the Same' certificate (plain affidavits are rejected). Send your Italian university offer letter on WhatsApp first so we match your exact consulate zone cleanly.",
      authorityReference: "Universitaly • CIMEA (€150) • Italian Embassy / Consulates (VFS)",
    },
    legalGuidance:
      "Powers of Attorney (Procura), Single Status Affidavits, Family Composition declarations, and legal Sponsorship/Sponsorship affidavits for Italian Comune (municipalities), Questura, or courts require notarization, SDM/State Home verification, MEA Hague Apostille on the original document, and certified Italian translation.",
    supportingDocuments: [
      "Original Degree Certificate, Official Transcripts / All-Semester Marksheets (for Italy Student Visa / DOV / CIMEA).",
      "Original Birth Certificate, Marriage Certificate, Family Relationship / PCC (for Italy Nulla Osta family reunion or work visa).",
      "Clear passport copy of the applicant (and Tehsildar 'One and the Same' certificate if there is any name discrepancy for New Delhi VFS DOV).",
      "Confirm territorial jurisdiction (Embassy of Italy in New Delhi — strict State HRD — vs. Consulates in Mumbai, Kolkata, or Bengaluru) for DOV or consular translation legalization.",
    ],
    stepByStepProcess: [
      {
        stepNumber: 1,
        title: "Preliminary State HRD, SDM, or Chamber Authentication",
        authority: "State HRD (Mandatory for New Delhi DOV) / SDM / State Home Dept",
        description:
          "Original educational degrees and transcripts undergo State HRD (strictly mandatory for New Delhi Italian Embassy VFS DOV; SDM is rejected there) or SDM where accepted under your consulate / CIMEA pathway. Personal documents (Birth, Marriage, PCC) undergo SDM or State Home verification.",
      },
      {
        stepNumber: 2,
        title: "MEA Hague Apostille on the Original Document",
        authority: "Ministry of External Affairs (MEA), Government of India",
        description:
          "The Ministry of External Affairs affixes the official Hague Apostille sticker (₹50 statutory fee + authorized center fee) directly on the original Indian educational, personal, or commercial document.",
      },
      {
        stepNumber: 3,
        title: "Certified English-to-Italian Translation",
        authority: "Authorized / Empaneled Italian Translator",
        description:
          "After the original certificate carries the MEA Apostille sticker, a complete and accurate Italian translation is prepared covering both the certificate text and the Apostille details.",
      },
      {
        stepNumber: 4,
        title: "Consular DOV (VFS Italy) or CIMEA Online Evaluation",
        authority: "Italian Embassy/Consulate (VFS Italy) or CIMEA (cimea.it)",
        description:
          "Submit for consular Declaration of Value (DOV — waived (€0) consular fee for verified study visas; VFS fee applies) or online CIMEA Statement of Comparability (€150, ~60 working days standard; +€100 urgent ~30 working days).",
      },
    ],
    faqs: [
      {
        question: "What are the Italy DOV (Declaration of Value) vs. CIMEA requirements from India?",
        answer:
          "For Italian university admissions and student visas, Italy requires either a consular Declaration of Value (DOV — Dichiarazione di Valore in Loco) or a CIMEA Statement of Comparability (€150, ~60 working days standard; +€100 urgent ~30 working days) & Statement of Verification (€150):\n\n• Mandatory Sequence: First, obtain State HRD (strictly mandatory for New Delhi Embassy VFS DOV; SDM is rejected) + MEA Hague Apostille on your original Degree and Transcripts. Second, get a certified Italian translation covering both the degree and the Apostille sticker. Third, submit via VFS Italy for DOV (waived (€0) consular fee for verified study visas; VFS service fee applies) or upload to CIMEA.\n• Name Mismatch Rule: New Delhi VFS Italy requires a Tehsildar 'One and the Same' certificate—plain affidavits are rejected.",
      },
      {
        question: "What is the process for Degree Certificate Apostille for an Italy Student Visa?",
        answer:
          "For Italian university admission and student visas, your original Bachelor's/Master's Degree and official Transcripts must first be authenticated (State HRD is strictly mandatory for New Delhi Italian Embassy VFS DOV) and receive an MEA Hague Apostille sticker. Thereafter, students either obtain a CIMEA Statement of Comparability (€150; ~60 working days standard / ~30 urgent) or apply for a Declaration of Value (DOV) with certified Italian translation through VFS Italy.",
      },
      {
        question: "Do I need to translate my Birth or Marriage Certificate into Italian before or after the Apostille?",
        answer:
          "Always obtain the MEA Hague Apostille on your original Indian Birth or Marriage Certificate first. Once the original document has been apostilled, the certified Italian translation is prepared so the translation accurately reflects the apostilled original.",
      },
      {
        question: "Is State HRD mandatory for Italy degree apostille, or is SDM accepted?",
        answer:
          "For New Delhi Italian Embassy VFS DOV applications, State HRD verification is strictly mandatory and Delhi SDM is rejected. For other Italian consulate jurisdictions or CIMEA-only university offers, confirm your exact university and consulate checklist with our desk on WhatsApp before processing.",
      },
      {
        question: "Which documents are required for an Italy Family Reunification (Nulla Osta) visa?",
        answer:
          "Family reunification applications typically require original Marriage Certificates, Birth Certificates, and family relationship affidavits authenticated with SDM/State Home verification, MEA Hague Apostille, and certified Italian translation.",
      },
    ],
  },

  israel: {
    canonicalSlug: "israel-attestation",
    priorityOrder: 7,
    isPriority12: true,
    continent: "Middle East & GCC",
    isApostilleMember: true,
    seoTitle: "Israel Document Attestation from India | Fatima Global Attestation",
    metaDescription:
      "Israel document attestation and MEA Hague Apostille services from India. Fast-track PCC apostille, birth & marriage certificate apostille, single status affidavit, and degree apostille for Israel visas.",
    h1: "Israel Document Attestation & Apostille from India",
    heroBadge: "Hague Apostille Route • RPO PCC, Caregiver/Work B1 & Civil Documents",
    featuredCardTitle: "Israel",
    featuredCardRouteLabel: "MEA Hague Apostille (PCC, Civil & Academic)",
    featuredCardDescription:
      "MEA Hague Apostille for Passport Office PCC, Birth & Marriage Certificates, Single Status Affidavits, and degrees for Israel B/1 & family visas.",
    targetKeywords: [
      "israel apostille india",
      "pcc apostille for israel",
      "birth certificate apostille for israel",
      "marriage certificate apostille for israel",
      "document attestation for israel",
    ],
    legalGuidance:
      "Single Status (Unmarried / Bachelorhood) Affidavits, Relationship Affidavits, Medical Fitness declarations, and Personal Powers of Attorney intended for Israel PIBA (Population and Immigration Authority) or Israeli ministries require notarization, SDM/State Home authentication, and an official MEA Hague Apostille sticker.",
    supportingDocuments: [
      "Original Regional Passport Office (RPO / PSK) Police Clearance Certificate (PCC).",
      "Original Birth Certificate, Marriage Certificate, Single Status Affidavit, or Educational Degree.",
      "Clear passport copy (front and back pages) of the applicant.",
      "Supporting relationship proofs or medical certificate (where required by the Israeli sponsor / PIBA checklist).",
    ],
    stepByStepProcess: [
      {
        stepNumber: 1,
        title: "Document Inspection & Validity Check",
        authority: "Pre-Submission Verification Desk",
        description:
          "We verify that your Police Clearance Certificate (PCC) is issued by the Regional Passport Office (RPO/PSK) and that Birth, Marriage, or Single Status certificates contain accurate names matching your passport.",
      },
      {
        stepNumber: 2,
        title: "Preliminary SDM, RPO, or State HRD Authentication",
        authority: "SDM (New Delhi) / State Home Dept / RPO / State HRD",
        description:
          "Personal certificates and affidavits undergo Notary and SDM / State Home verification; RPO-issued PCCs and verified educational certificates are prepared for MEA submission.",
      },
      {
        stepNumber: 3,
        title: "MEA Hague Apostille Sticker Issuance",
        authority: "Ministry of External Affairs (MEA), Government of India",
        description:
          "Because both India and Israel are contracting parties to the 1961 Hague Apostille Convention, the Ministry of External Affairs affixes the official Hague Apostille sticker on the original document.",
      },
      {
        stepNumber: 4,
        title: "Final Quality Check & Dispatch for Visa Submission",
        authority: "Fatima Global Attestation Documentation Desk",
        description:
          "Your apostilled originals are verified against Israel B/1 Work Visa, Caregiver Visa, Student Visa, or Family Visa checklists and dispatched securely.",
      },
    ],
    faqs: [
      {
        question: "Does Israel require Embassy Attestation or an MEA Hague Apostille?",
        answer:
          "Israel is a member of the 1961 Hague Apostille Convention. Therefore, Indian public documents intended for Israel—including Police Clearance Certificates (PCC), Birth Certificates, Marriage Certificates, Single Status Affidavits, and Educational Degrees—require an official MEA Hague Apostille sticker rather than routine consular legalization.",
      },
      {
        question: "Which Police Clearance Certificate (PCC) is required for an Israel Work or Caregiver Visa?",
        answer:
          "For Israel B/1 work visas and caregiver visas, applicants must obtain a Police Clearance Certificate (PCC) issued by the Regional Passport Office (RPO / Passport Seva Kendra) and have the original PCC authenticated with an MEA Hague Apostille sticker.",
      },
      {
        question: "Are Single Status Affidavits and Birth Certificates required to be apostilled for Israel?",
        answer:
          "Yes. Israeli immigration (PIBA) and consular authorities frequently require an apostilled original Birth Certificate and an apostilled Single Status / Marital Status Affidavit (or Marriage Certificate) alongside the apostilled PCC.",
      },
      {
        question: "Do documents in English need translation for Israel?",
        answer:
          "English documents bearing an MEA Hague Apostille are widely accepted for Israel visa applications in India. If an Israeli municipal court or ministry specifically requests Hebrew translation, confirm with your sponsor before submission.",
      },
    ],
  },

  "united-kingdom": {
    canonicalSlug: "uk-attestation",
    priorityOrder: 8,
    isPriority12: true,
    continent: "Europe",
    isApostilleMember: true,
    seoTitle: "UK Apostille & Document Legalization from India",
    metaDescription:
      "UK Apostille and document legalization services from India. MEA Hague Apostille for degrees, marriage & birth certificates, PCC, and corporate documents for the United Kingdom.",
    h1: "UK Apostille & Document Legalization from India",
    heroBadge: "Hague Apostille Route • Academic, Personal & UK Corporate Filings",
    featuredCardTitle: "United Kingdom (UK)",
    featuredCardRouteLabel: "MEA Hague Apostille (SDM / HRD / Chamber)",
    featuredCardDescription:
      "MEA Hague Apostille for UK Skilled Worker visas, NHS/GMC/NMC healthcare credentials, family visas, and Companies House filings.",
    targetKeywords: [
      "uk apostille from india",
      "degree apostille for uk",
      "birth certificate apostille for uk",
      "marriage certificate apostille for uk",
    ],
    expertTip: {
      badgeLabel: "Senior Consultant Expert Tip • UK ENIC / Ecctis & Hague Apostille",
      heading: "Know When UK Visas Need ECCTIS (UK ENIC) vs. MEA Hague Apostille",
      keyTakeaway:
        "For UK Skilled Worker, High Potential Individual (HPI), or Student visa points where UKVI requires proof of degree equivalence or English-taught instruction, an Ecctis (formerly UK ENIC / UK NARIC) Statement of Comparability or Visas & Nationality check may be required—whereas Marriage Certificates, Birth Certificates, POAs, and background checks require an MEA Hague Apostille.",
      consultantInsight:
        "Don't buy an Apostille thinking it replaces Ecctis for UKVI points, and don't skip an MEA Apostille when applying for a UK Spouse visa, child British passport registration, or probate/property paperwork. Tell us your visa route on WhatsApp and we verify what you need cleanly.",
      authorityReference: "Ecctis (UK ENIC) • UKVI • HM Passport Office",
    },
    legalGuidance:
      "Personal Powers of Attorney, Probate / Letters of Administration, Legal Heirship documents, affidavits, and UK property/banking authorizations executed in India require notarization, SDM/State Home or Chamber of Commerce verification, and an official MEA Hague Apostille sticker.",
    supportingDocuments: [
      "Original Degree/Diploma Certificate, Marksheets, Birth Certificate, Marriage Certificate, PCC, or Corporate Document.",
      "Clear passport copy of the document holder.",
      "Certified English translation if any part of a regional civil certificate (e.g., Hindi, Punjabi, Gujarati, Tamil) is not in English.",
    ],
    stepByStepProcess: [
      {
        stepNumber: 1,
        title: "Document Review & Translation Check",
        authority: "Pre-Verification Desk",
        description:
          "We check that your original certificate is legible and in English (if a Birth or Marriage Certificate is in an Indian regional language, a certified English translation is prepared first).",
      },
      {
        stepNumber: 2,
        title: "Preliminary SDM, State HRD, or Chamber Verification",
        authority: "SDM (New Delhi) / State HRD / State Home Dept / Chamber of Commerce",
        description:
          "Educational and personal documents undergo SDM or State HRD/Home verification; commercial and Companies House documents undergo Chamber of Commerce endorsement.",
      },
      {
        stepNumber: 3,
        title: "MEA Hague Apostille Sticker Issuance",
        authority: "Ministry of External Affairs (MEA), Government of India",
        description:
          "Because both India and the United Kingdom are contracting states to the 1961 Hague Apostille Convention, the Ministry of External Affairs affixes the official Hague Apostille sticker on the document.",
      },
      {
        stepNumber: 4,
        title: "Verification & Secure Dispatch",
        authority: "Fatima Global Attestation Documentation Desk",
        description:
          "Your apostilled document is verified for QR/UID accuracy and returned via secure courier in India or internationally to the UK.",
      },
    ],
    faqs: [
      {
        question: "Do I need ECCTIS (UK ENIC) Statement of Comparability or MEA Apostille for UK Skilled Worker and Student visas?",
        answer:
          "They serve two distinct roles under UK immigration and legal rules:\n\n• ECCTIS (formerly UK ENIC / UK NARIC): Used by UKVI Skilled Worker, HPI, and Student routes when UK equivalence or proof that your Indian degree was taught in English is required.\n• MEA Hague Apostille: Used to legally authenticate signatures and seals on original Indian Birth Certificates, Marriage Certificates (for UK Dependent/Spouse visas), UK child passport registrations, employment background screening, and Powers of Attorney.\n\nIf you share your UK offer or UKVI checklist on WhatsApp, we clarify immediately whether you need Ecctis, an MEA Apostille, or both.",
      },
      {
        question: "Do Indian documents need British High Commission attestation for the UK?",
        answer:
          "No. Because both India and the United Kingdom are members of the 1961 Hague Apostille Convention, Indian public documents authenticated with an official MEA Hague Apostille sticker are legally recognized in the UK without British High Commission legalization.",
      },
      {
        question: "When is an Apostille required for UK visas or UK employers?",
        answer:
          "An MEA Hague Apostille is commonly requested for UK Spouse/Dependent visas (Marriage and Birth Certificates), UK citizenship/passport registration for children born abroad, background screening by UK employers, probate/property matters, and corporate subsidiary setup.",
      },
      {
        question: "What if my Indian Marriage or Birth Certificate is in a regional language?",
        answer:
          "UK Visas and Immigration (UKVI) and HM Passport Office require all documents not in English or Welsh to be accompanied by a certified English translation. We coordinate certified translation and MEA Hague Apostille for regional certificates.",
      },
      {
        question: "Do doctors and nurses moving to the UK need an Apostille?",
        answer:
          "Healthcare professionals registering with the GMC, NMC, or HCPC primarily complete primary source verification (such as EPIC/ECFMG or direct council verification), and may also request an MEA Hague Apostille on their degree, registration, or PCC/Good Standing certificates for employer onboarding.",
      },
    ],
  },

  "united-states": {
    canonicalSlug: "usa-attestation",
    priorityOrder: 9,
    isPriority12: true,
    continent: "North America",
    isApostilleMember: true,
    seoTitle: "USA Apostille & Document Attestation from India",
    metaDescription:
      "USA Apostille and document attestation services from India. MEA Hague Apostille for birth & marriage certificates, degrees, Powers of Attorney, and USCIS certified English translations.",
    h1: "USA Apostille & Document Attestation from India",
    heroBadge: "Hague Apostille Route • Civil, Academic, POA & USCIS Translations",
    featuredCardTitle: "United States (USA)",
    featuredCardRouteLabel: "MEA Hague Apostille & Certified Translation",
    featuredCardDescription:
      "Birth, marriage & degree certificate Apostille, USCIS-compliant English translations, and corporate POA legalization for the USA.",
    targetKeywords: [
      "usa apostille from india",
      "birth certificate apostille for usa",
      "marriage certificate apostille for usa",
      "degree apostille for usa",
    ],
    legalGuidance:
      "Personal Powers of Attorney, Non-Availability of Birth Certificate (NABC) affidavits, Single Status affidavits, estate/probate documents, and corporate resolutions executed in India for use in the United States require notarization, SDM/State Home or Chamber of Commerce verification, and an official MEA Hague Apostille sticker.",
    supportingDocuments: [
      "Original Birth Certificate, Marriage Certificate, Degree/Transcripts, Power of Attorney, or Corporate Document.",
      "Clear passport copy of the document holder.",
      "Complete Certified English Translation if any portion of the Indian certificate is in Hindi or a regional language.",
    ],
    stepByStepProcess: [
      {
        stepNumber: 1,
        title: "Document Review & Regional Language Assessment",
        authority: "Pre-Verification Desk",
        description:
          "We inspect your original Indian certificate. If the certificate contains regional-language entries, a complete certified English translation is prepared per US acceptance standards.",
      },
      {
        stepNumber: 2,
        title: "Preliminary SDM, State HRD/Home, or Chamber Verification",
        authority: "SDM (New Delhi) / State HRD / State Home Dept / Chamber of Commerce",
        description:
          "Personal and educational documents undergo SDM or State HRD/Home authentication; commercial and corporate documents receive Chamber of Commerce endorsement.",
      },
      {
        stepNumber: 3,
        title: "MEA Hague Apostille Sticker Issuance",
        authority: "Ministry of External Affairs (MEA), Government of India",
        description:
          "Because both India and the United States are parties to the 1961 Hague Apostille Convention, the Ministry of External Affairs affixes the official Hague Apostille sticker on the original document.",
      },
      {
        stepNumber: 4,
        title: "Quality Verification & Domestic / International Courier",
        authority: "Fatima Global Attestation Documentation Desk",
        description:
          "Your apostilled documents (and certified translations where applicable) are verified and dispatched across India or to your address in the USA.",
      },
    ],
    faqs: [
      {
        question: "Does the US Embassy in India attest Indian-issued documents?",
        answer:
          "No. U.S. Embassies and Consulates cannot authenticate public documents issued by Indian authorities. Because both India and the United States are members of the 1961 Hague Apostille Convention, an official MEA Hague Apostille sticker is the recognized legal authentication for Indian documents used in the USA.",
      },
      {
        question: "Do I need an Apostille on my Indian Birth or Marriage Certificate for the USA?",
        answer:
          "Yes, when submitting Indian Birth Certificates, Marriage Certificates, or Powers of Attorney for U.S. legal proceedings, state licensing boards, banking/estate matters, or immigration filings requesting authenticated civil records, an MEA Hague Apostille (plus certified English translation if non-English) is standard.",
      },
      {
        question: "What is the difference between an MEA Apostille and WES / NACES evaluation for the USA?",
        answer:
          "An MEA Hague Apostille authenticates the government/university seal on your original Indian degree. A NACES credential evaluation (such as WES or ECE) converts your Indian academic credits into U.S. equivalency for universities or licensing boards. Depending on your U.S. institution, you may need one or both.",
      },
      {
        question: "Can NRIs living in the USA get Indian documents apostilled without traveling to India?",
        answer:
          "Yes. Applicants residing in the United States can courier their original Indian certificates (or have a family member in India send them) to our New Delhi desk, and we coordinate the complete SDM/HRD + MEA Hague Apostille process.",
      },
    ],
  },

  canada: {
    canonicalSlug: "canada-attestation",
    priorityOrder: 10,
    isPriority12: true,
    continent: "North America",
    isApostilleMember: true,
    seoTitle: "Canada Apostille & Document Attestation from India",
    metaDescription:
      "Canada Apostille and document attestation from India (Hague Convention effective Jan 2024). MEA Apostille for degrees, birth & marriage certificates, PCC, and POA for Canada.",
    h1: "Canada Apostille & Document Attestation from India",
    heroBadge: "Hague Apostille Route (Effective Jan 11, 2024) • Civil, Academic & POA",
    featuredCardTitle: "Canada",
    featuredCardRouteLabel: "MEA Hague Apostille (Effective Jan 2024)",
    featuredCardDescription:
      "MEA Hague Apostille for Indian degrees, Birth & Marriage Certificates, PCC, and Powers of Attorney for Canadian authorities.",
    targetKeywords: [
      "canada apostille from india",
      "degree attestation for canada",
      "birth certificate apostille for canada",
      "marriage certificate apostille for canada",
    ],
    expertTip: {
      badgeLabel: "Senior Consultant Expert Tip • Canada WES Sealed Envelope vs. Apostille",
      heading: "Canada PR (WES ECA Sealed Envelope) vs. When You Need an MEA Apostille",
      keyTakeaway:
        "For Canada PR (Express Entry), a WES Educational Credential Assessment (ECA) is required, and your Indian university must send transcripts directly to WES in an official sealed envelope (or approved university digital portal). Important clarification: WES itself normally does NOT require an MEA Apostille sticker—whereas since Canada joined the Hague Convention on Jan 11, 2024, an MEA Apostille is used when Canadian employers, provincial licensing bodies, courts, or family/POA filings request authenticated originals.",
      consultantInsight:
        "We save Canada PR applicants from unnecessary expense every day: never break or open your university-sealed WES transcript envelope to put an Apostille on it! Keep the WES envelope strictly sealed for WES, and use our MEA Hague Apostille service for your Birth Certificate, Marriage Certificate, PCC, or Canadian Power of Attorney.",
      authorityReference: "IRCC • WES Canada • Hague Convention (Jan 2024)",
    },
    legalGuidance:
      "Powers of Attorney for Canadian real estate or banking, probate affidavits, statutory declarations, and corporate documents executed in India are authenticated via Notary, SDM/State Home or Chamber of Commerce verification, and an official MEA Hague Apostille sticker.",
    supportingDocuments: [
      "Original Birth Certificate, Marriage Certificate, Degree/Marksheet, Police Clearance Certificate (PCC), or Power of Attorney.",
      "Clear passport copy of the document holder.",
      "Certified English or French translation if the original Indian certificate is in a regional language.",
    ],
    stepByStepProcess: [
      {
        stepNumber: 1,
        title: "Document & Purpose Verification",
        authority: "Pre-Verification Desk",
        description:
          "We review your Indian document and confirm whether you need an MEA Hague Apostille (for Canadian legal, provincial, employer, or civil use) or also need to check separate IRCC ECA rules.",
      },
      {
        stepNumber: 2,
        title: "Preliminary SDM, State HRD, or Chamber Authentication",
        authority: "SDM (New Delhi) / State HRD / State Home Dept / Chamber of Commerce",
        description:
          "Educational and personal documents undergo SDM or State HRD/Home verification; commercial and corporate documents undergo Chamber of Commerce endorsement.",
      },
      {
        stepNumber: 3,
        title: "MEA Hague Apostille Sticker Issuance",
        authority: "Ministry of External Affairs (MEA), Government of India",
        description:
          "Following Canada's accession to the Hague Apostille Convention on January 11, 2024, the Ministry of External Affairs affixes the official Hague Apostille sticker directly on the document.",
      },
      {
        stepNumber: 4,
        title: "Certified Translation (If Non-English/French) & Dispatch",
        authority: "Authorized Translator & Documentation Desk",
        description:
          "If the document contains regional Indian script, a certified English or French translation is included before secure dispatch.",
      },
    ],
    faqs: [
      {
        question: "Does Canada now accept an MEA Hague Apostille from India?",
        answer:
          "Yes. The 1961 Hague Apostille Convention entered into force for Canada on January 11, 2024. Indian public documents bearing an official MEA Hague Apostille sticker are now recognized in Canada without requiring consular legalization at the High Commission of Canada.",
      },
      {
        question: "Does WES ECA for Canada PR require a university sealed envelope and an MEA Apostille?",
        answer:
          "For Canada PR (Express Entry / IRCC), a WES Educational Credential Assessment (ECA) requires your Indian university to send official transcripts directly to WES in a university-sealed, stamped envelope (or approved digital university transmission)—do NOT open a sealed WES envelope.\n\n• Does WES require an MEA Apostille? In standard Indian university cases, WES ECA evaluates the sealed university transcript directly and does NOT require an MEA Apostille on the sealed envelope.\n• When IS MEA Apostille required for Canada? Under the 2024 Hague Apostille rules, MEA Apostille is requested for Canadian Birth/Marriage civil records, RPO Police Clearance Certificates, Powers of Attorney (real estate/banking), and degrees explicitly requested by Canadian provincial regulators or employers.",
      },
      {
        question: "Do I need translation for Indian documents used in Canada?",
        answer:
          "Documents issued in English or French do not require translation. Any certificate containing Hindi, Punjabi, Gujarati, or other regional languages must be accompanied by a certified English or French translation.",
      },
      {
        question: "Can a Power of Attorney signed in India be apostilled for use in Canada?",
        answer:
          "Yes. A Power of Attorney executed and notarized in India can undergo SDM verification and receive an MEA Hague Apostille sticker for legal recognition in Canadian provinces.",
      },
    ],
  },

  australia: {
    canonicalSlug: "australia-attestation",
    priorityOrder: 11,
    isPriority12: true,
    continent: "Asia-Pacific",
    isApostilleMember: true,
    seoTitle: "Australia Apostille & Document Attestation from India",
    metaDescription:
      "Australia Apostille and document attestation services from India. MEA Hague Apostille for degrees, transcripts, birth & marriage certificates, PCC, and corporate documents.",
    h1: "Australia Apostille & Document Attestation from India",
    heroBadge: "Hague Apostille Route • Academic, Civil & Corporate Authentication",
    featuredCardTitle: "Australia",
    featuredCardRouteLabel: "MEA Hague Apostille (SDM / HRD / Chamber)",
    featuredCardDescription:
      "MEA Hague Apostille for Indian degrees, Birth & Marriage Certificates, PCC, and Powers of Attorney for Australian legal & visa use.",
    targetKeywords: [
      "australia apostille from india",
      "degree apostille for australia",
      "birth certificate apostille for australia",
      "document attestation for australia",
    ],
    expertTip: {
      badgeLabel: "Senior Consultant Expert Tip • Australia PR & VETASSESS",
      heading: "Australian PR Skills Assessment (VETASSESS / Home Affairs) & English Translation Rules",
      keyTakeaway:
        "For Australian PR (Subclass 189/190/491), a positive skills assessment from VETASSESS, Engineers Australia, ACS, or AHPRA is required—and every regional-language Indian certificate must carry a certified English translation (NAATI or official certified translation per Home Affairs guidelines), alongside an MEA Hague Apostille where requested.",
      consultantInsight:
        "Even a single municipal line or stamp in Hindi, Punjabi, Gujarati, Tamil, or Marathi on a Birth or Marriage certificate can trigger a Department of Home Affairs delay if left untranslated. We inspect your documents on WhatsApp upfront and coordinate both certified English translation and MEA Hague Apostille cleanly.",
      authorityReference: "VETASSESS • Dept of Home Affairs • Engineers Australia • AHPRA",
    },
    legalGuidance:
      "Personal Powers of Attorney, statutory declarations, property transfer authorizations, probate documents, and commercial agreements executed in India for use in Australia require notarization, SDM/State Home or Chamber of Commerce verification, and an official MEA Hague Apostille sticker.",
    supportingDocuments: [
      "Original Degree/Diploma Certificate, Transcripts, Birth Certificate, Marriage Certificate, PCC, or Power of Attorney.",
      "Clear passport copy of the document holder.",
      "Certified English translation if the original certificate contains non-English regional text.",
    ],
    stepByStepProcess: [
      {
        stepNumber: 1,
        title: "Document & Skills/Authority Requirement Check",
        authority: "Pre-Verification Desk",
        description:
          "We verify your original certificate and confirm whether your Australian employer, court, state registry, or skills body requires an MEA Hague Apostille.",
      },
      {
        stepNumber: 2,
        title: "Preliminary SDM, State HRD, or Chamber Verification",
        authority: "SDM (New Delhi) / State HRD / State Home Dept / Chamber of Commerce",
        description:
          "Educational and personal documents undergo SDM or State HRD/Home verification; commercial and corporate documents undergo Chamber of Commerce endorsement.",
      },
      {
        stepNumber: 3,
        title: "MEA Hague Apostille Sticker Issuance",
        authority: "Ministry of External Affairs (MEA), Government of India",
        description:
          "Because both India and Australia are contracting states to the 1961 Hague Apostille Convention, the Ministry of External Affairs affixes the official Hague Apostille sticker on the document.",
      },
      {
        stepNumber: 4,
        title: "Final Verification & Secure Delivery",
        authority: "Fatima Global Attestation Documentation Desk",
        description:
          "The apostilled original document is checked and dispatched to your address in India or Australia.",
      },
    ],
    faqs: [
      {
        question: "Does Australia accept an MEA Hague Apostille on Indian documents?",
        answer:
          "Yes. Both India and the Commonwealth of Australia are members of the 1961 Hague Apostille Convention. Indian public documents carrying an official MEA Hague Apostille sticker are recognized in Australia without requiring High Commission legalization.",
      },
      {
        question: "Which documents commonly require an Apostille for Australia?",
        answer:
          "Commonly apostilled documents for Australia include Birth Certificates, Marriage Certificates, Single Status Affidavits, Police Clearance Certificates, Powers of Attorney for Australian property/legal matters, corporate documents, and original University Degrees when formal legal authentication is requested.",
      },
      {
        question: "What does VETASSESS skills assessment for Australian PR require (Apostille vs. certified English translation)?",
        answer:
          "For Australian PR, your occupation requires a formal skills assessment from VETASSESS, Engineers Australia, ACS, or AHPRA. While skills portals typically assess color scans of original degrees and transcripts, the Australian Department of Home Affairs strictly mandates certified English translations for all non-English or regional-language entries, and legal/civil/employer checks may request an MEA Hague Apostille sticker. Confirm your checklist with our desk on WhatsApp before spending unnecessarily.",
      },
      {
        question: "What if my Indian Birth or Marriage Certificate is in Hindi or a regional language?",
        answer:
          "Australian authorities require a complete certified English translation for any document not in English. We coordinate certified English translation and MEA Hague Apostille.",
      },
    ],
  },

  france: {
    canonicalSlug: "france-attestation",
    priorityOrder: 12,
    isPriority12: true,
    continent: "Europe",
    isApostilleMember: true,
    seoTitle: "France Apostille & Document Attestation from India",
    metaDescription:
      "France Apostille and document attestation from India. MEA Hague Apostille for birth & marriage certificates, degrees, PCC, and certified French translation services.",
    h1: "France Apostille & Document Attestation from India",
    heroBadge: "Hague Apostille Route + Certified French Translation",
    featuredCardTitle: "France",
    featuredCardRouteLabel: "MEA Hague Apostille + Certified French Translation",
    featuredCardDescription:
      "Birth & marriage certificate Apostille (Acte de Naissance), degree Apostille, PCC, and certified French translation for France.",
    targetKeywords: [
      "france apostille from india",
      "birth certificate apostille for france",
      "degree apostille for france",
      "french document translation india",
    ],
    expertTip: {
      badgeLabel: "Senior Consultant Expert Tip • Traducteur Assermenté & Apostille",
      heading: "France Strictly Requires a 'Traducteur Assermenté' + Correct MEA Apostille Sequence",
      keyTakeaway:
        "French Prefectures, Mairies, CAF, and CPAM strictly require French translations by a Traducteur Assermenté (sworn translator registered with a French Court of Appeal / authorized consular panel). Always obtain the MEA Hague Apostille on your original Indian certificate in India FIRST—then if you translate in India before travel, the notarized translation can also carry an MEA Apostille, whereas a translation sealed in France by a Court of Appeal Traducteur Assermenté already carries French judicial authority.",
      consultantInsight:
        "Don't pay twice by translating before your Indian certificate gets its MEA Apostille! Get your Birth, Marriage, or Degree Apostilled in New Delhi first so the Apostille sticker itself is reflected in your sworn French translation.",
      authorityReference: "Cour d'Appel (Traducteur Assermenté) • Préfecture • Campus France",
    },
    legalGuidance:
      "Powers of Attorney (Procuration), Single Status / Coutume & Célibat affidavits, PACS/marriage civil dossiers, and inheritance documents intended for French Mairie (town halls), Prefectures, or Notaires require notarization, SDM/State Home verification, an official MEA Hague Apostille sticker, and certified French translation.",
    supportingDocuments: [
      "Original Birth Certificate (for CAF, OFII, Carte de Séjour, or Marriage/PACS in France), Marriage Certificate, PCC, or Degree Certificate.",
      "Clear passport copy of the document holder.",
      "Note on French Municipal Validity: French Mairies and Prefectures often require foreign Birth Certificates and Single Status affidavits to be recently issued/apostilled (confirm your Mairie's recency rule).",
    ],
    stepByStepProcess: [
      {
        stepNumber: 1,
        title: "Document & French Prefecture / Mairie Checklist Review",
        authority: "Pre-Verification Desk",
        description:
          "We verify your original Indian Birth Certificate, Marriage Certificate, PCC, or Degree and check whether your French Prefecture, Mairie, or university specifies any recency or translation rules.",
      },
      {
        stepNumber: 2,
        title: "Preliminary SDM, State HRD, or Chamber Authentication",
        authority: "SDM (New Delhi) / State HRD / State Home Dept / Chamber of Commerce",
        description:
          "Personal civil documents undergo Notary and SDM / State Home verification; educational degrees undergo SDM or State HRD verification; corporate documents receive Chamber of Commerce endorsement.",
      },
      {
        stepNumber: 3,
        title: "MEA Hague Apostille Sticker on the Original Certificate",
        authority: "Ministry of External Affairs (MEA), Government of India",
        description:
          "Because both India and France are parties to the 1961 Hague Apostille Convention, the Ministry of External Affairs affixes the official Hague Apostille sticker on the original document.",
      },
      {
        stepNumber: 4,
        title: "Certified English-to-French Translation",
        authority: "Certified French Translator",
        description:
          "Once the original Indian certificate is apostilled, a certified French translation is prepared (or guidance is provided if your local French Mairie requires a Traducteur Assermenté in France).",
      },
    ],
    faqs: [
      {
        question: "Why do Indian students and residents in France need a Birth Certificate Apostille?",
        answer:
          "In France, an apostilled original Birth Certificate accompanied by a French translation is routinely required after arrival for CAF housing benefits, CPAM social security registration, OFII / Prefecture residence permit renewals (Titre de Séjour), and civil marriage or PACS registration at a French Mairie.",
      },
      {
        question: "Does France require Embassy Attestation or an MEA Hague Apostille?",
        answer:
          "France is a member of the 1961 Hague Apostille Convention. Indian public documents intended for France are authenticated with an official MEA Hague Apostille sticker rather than French Embassy legalization.",
      },
      {
        question: "Do I need a Traducteur Assermenté for France, and should MEA Apostille be on both original and translation?",
        answer:
          "French Prefectures, Mairies, and OFII strictly require translations by a Traducteur Assermenté (a sworn translator registered with a French Court of Appeal / authorized list). Always obtain the MEA Hague Apostille on your original Indian certificate FIRST.\n\n• If translated in India before departure: A certified French translation notarized in India can also carry an MEA Apostille sticker so both the original and translation are apostilled.\n• If translated after reaching France: Your apostilled Indian certificate is translated directly by a French Court of Appeal Traducteur Assermenté, whose official court seal requires no Indian MEA stamp.",
      },
      {
        question: "Do Indian students applying to French universities need Campus France as well as an Apostille?",
        answer:
          "Yes, students applying for a French long-stay student visa must complete the mandatory Campus France (Études en France) academic interview procedure, and should also carry an apostilled Birth Certificate (plus French translation) and any apostilled academic degrees requested by their French institution.",
      },
    ],
  },
};
