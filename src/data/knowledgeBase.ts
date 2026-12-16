export type DocumentCategory =
  | "educational"
  | "personal"
  | "commercial"
  | "medical_religious"
  | "specialized";

export interface OfficialSourceCitation {
  title: string;
  url: string;
  authorityType:
    | "MEA_INDIA"
    | "HCCH"
    | "EMBASSY_CONSULATE"
    | "GOVERNMENT_PORTAL"
    | "WEB_GROUNDING";
}

export interface AuthenticationStep {
  stepNumber: number;
  authority: string;
  description: string;
  isMandatory: boolean;
  conditionNote?: string;
}

export interface KnowledgeRecord {
  id: string;
  destinationCountry: string;
  countryCode: string;
  isHagueConventionApplicable: boolean;
  treatyStatusNote: string;
  documentCategory: DocumentCategory;
  documentType: string;
  authenticationRouteTitle: string;
  stepByStepSequence: AuthenticationStep[];
  verifiedStatutoryRules: string[];
  itemsRequiringConfirmation: string[];
  translationRequirement: {
    required: boolean | "yes" | "no" | "conditional";
    details: string;
  };
  specialCountryRequirements: string[];
  verificationStatus:
    | "verified"
    | "partially_verified"
    | "requires_further_verification"
    | "draft_researched";
  lastVerifiedDate: string;
  issuingState: string;
  requiredSupportingDocuments: string[];
  nextReviewDate: string;
  contentReviewer: string;
  applicableServicePage: string;
  applicableLocationPage: string;
  officialSources: OfficialSourceCitation[];
  researchMetadata?: {
    modelUsed: string;
    groundedSearchUsed: boolean;
    confidenceScore: string;
    researchedAt: string;
    notes?: string;
  };
}

export interface ResearchBudgetLedger {
  maxBudgetLimit: number;
  configuredConservativeLimit: number;
  requestsAttempted: number;
  requestsCompleted: number;
  requestsFailed: number;
  deduplicationHits: number;
  lastRequestTimestamp: string | null;
  lastError: string | null;
  quotaDisclosure: string;
}

export interface PriorityResearchQueueItem {
  id: string;
  priorityTier: 1 | 2 | 3;
  destinationGroup: string;
  destinationCountry: string;
  documentCategory: DocumentCategory;
  documentType: string;
  rationale: string;
}

function slugifySegment(value: string): string {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function buildKnowledgeRecordId(
  destinationCountry: string,
  documentCategory: string,
  documentType: string
): string {
  return `${slugifySegment(destinationCountry)}__${slugifySegment(
    documentCategory
  )}__${slugifySegment(documentType)}`;
}

export const INITIAL_BUDGET_LEDGER: ResearchBudgetLedger = {
  maxBudgetLimit: 2000,
  configuredConservativeLimit: 200,
  requestsAttempted: 0,
  requestsCompleted: 0,
  requestsFailed: 0,
  deduplicationHits: 0,
  lastRequestTimestamp: null,
  lastError: null,
  quotaDisclosure:
    "Maximum research budget is strictly capped at 2,000 Google Search grounding requests. External Google Cloud / Gemini API project quotas and billing limits cannot be queried directly via the generateContent API; therefore, this system enforces a local persistent request ledger with a conservative configurable limit, reuses verified records to avoid duplicate queries, and halts automatically upon reaching the limit or encountering rate limits.",
};

export const INITIAL_KNOWLEDGE_RECORDS: KnowledgeRecord[] = [
  {
    id: "united-arab-emirates-uae__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "United Arab Emirates (UAE)",
    countryCode: "AE",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "The UAE is not a contracting party to the 1961 Hague Apostille Convention. Indian documents require full bilateral consular attestation.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Bilateral Embassy Legalization Route (MEA + UAE Embassy + UAE MOFA)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public (India)",
        description:
          "Primary verification of original degree certificate and endorsement on reverse side.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority:
          "State HRD Department or SDM (Sub-Divisional Magistrate, Delhi)",
        description:
          "State-level education department authentication (HRD) of the issuing state, or SDM New Delhi authentication where accepted.",
        isMandatory: true,
        conditionNote:
          "Certain UAE government ministries, ICP/GDRFA golden visa categories, or regulated professions (healthcare/teaching) may specifically require State HRD.",
      },
      {
        stepNumber: 3,
        authority: "Ministry of External Affairs (MEA), Government of India",
        description:
          "MEA CPV Division normal attestation ink stamp and officer signature (not an Apostille sticker).",
        isMandatory: true,
      },
      {
        stepNumber: 4,
        authority: "UAE Embassy / Consulate in India (New Delhi / Mumbai)",
        description:
          "Consular attestation seal and digital sticker applied by the Embassy of the United Arab Emirates.",
        isMandatory: true,
      },
      {
        stepNumber: 5,
        authority: "UAE Ministry of Foreign Affairs (MOFA) — Post-Arrival",
        description:
          "Final counter-attestation inside the UAE before submission to MOHRE/GDRFA/ICP.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "UAE is not a member of the 1961 Hague Apostille Convention; MEA Normal Attestation + UAE Embassy Legalization is mandatory.",
      "The UAE Embassy in India will only attest educational certificates that already bear valid State HRD/SDM and MEA India attestation stamps.",
      "Original degree certificate (without lamination on the back) is required for physical ink stamping.",
    ],
    itemsRequiringConfirmation: [
      "Confirm with your UAE employer or licensing authority (e.g., DHA, DOH, MOE, MOHRE) whether SDM authentication is accepted or if State HRD + Educational Equivalency (MOE) is strictly mandated.",
      "Check whether consolidated marksheets must be attested alongside the degree certificate.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "English degrees issued by recognized Indian universities are generally accepted in the UAE; legal Arabic translation is only required if requested by specific local courts or ministries.",
    },
    specialCountryRequirements: [
      "UAE MOFA (formerly MOFAIC) digital/counter-attestation is required inside the UAE after New Delhi UAE Embassy attestation.",
      "UAE Ministry of Education (MOE) Equivalency Certificate is required for specific regulated roles and Golden Visa categories.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD or Fast-Track Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Degree Certificate (un-laminated reverse side for ink stamps)",
      "All Semester / Final Marksheet Copy (or originals if employer requests marksheet attestation too)",
      "Applicant Passport Copy (Front & Back pages)",
      "UAE Offer Letter / Visa Copy (optional but helpful for HRD vs. SDM check)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/uae-mofa-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "MEA India — CPV Division Attestation & Apostille Guidelines",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
      {
        title:
          "UAE Ministry of Foreign Affairs (MOFA) — Document Attestation Service",
        url: "https://www.mofa.gov.ae/en/Services/attestation-of-official-documents-and-certificates",
        authorityType: "GOVERNMENT_PORTAL",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
      notes: "Core high-volume route verified against MEA CPV and UAE MOFA guidelines.",
    },
  },
  {
    id: "united-arab-emirates-uae__personal__birth-certificate",
    destinationCountry: "United Arab Emirates (UAE)",
    countryCode: "AE",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "The UAE is not a contracting party to the 1961 Hague Apostille Convention. Bilateral embassy legalization is mandatory.",
    documentCategory: "personal",
    documentType: "Birth Certificate",
    authenticationRouteTitle:
      "Bilateral Embassy Legalization Route (Notary → SDM/Home → MEA → UAE Embassy → UAE MOFA)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public (India)",
        description:
          "Initial notary verification on the original municipal/registrar birth certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority:
          "Sub-Divisional Magistrate (SDM, Delhi) or State Home Department",
        description:
          "Administrative authentication prior to central ministry submission.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Ministry of External Affairs (MEA), India",
        description:
          "MEA Normal Attestation stamp applied on the reverse of the original certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 4,
        authority: "UAE Embassy in New Delhi / Consulate in Mumbai",
        description: "UAE diplomatic mission legalization seal.",
        isMandatory: true,
      },
      {
        stepNumber: 5,
        authority: "UAE MOFA (Inside UAE)",
        description:
          "Final attestation in the UAE for dependent/family residence visa processing.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "For UAE family/dependent visa sponsorship (child residence permit), the Indian Birth Certificate must bear MEA Normal Attestation and UAE Embassy attestation followed by UAE MOFA.",
      "Certificates issued in regional Indian languages without English text must be accompanied by an official English translation or bilingual municipal certificate.",
    ],
    itemsRequiringConfirmation: [
      "Verify that parents' names on the Birth Certificate exactly match the spellings in the parents' and child's Indian passports.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "English or bilingual (Regional + English) municipal certificates are accepted for MEA and UAE Embassy in India; Arabic translation may be required locally in the UAE depending on the emirate's GDRFA/ICP office.",
    },
    specialCountryRequirements: [
      "Passport copies of both parents and the child are required as supporting documents for UAE Embassy submission.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State Home Dept / GAD or Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Municipal Corporation / Sub-Registrar Birth Certificate (un-laminated reverse)",
      "Child & Both Parents Passport Copies (Front & Back pages)",
      "Official English Translation (if issued solely in a regional Indian language)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/uae-mofa-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "MEA India — Attestation of Personal Documents",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
      {
        title: "UAE MOFA — Attestation of Official Documents",
        url: "https://www.mofa.gov.ae/en/Services/attestation-of-official-documents-and-certificates",
        authorityType: "GOVERNMENT_PORTAL",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "united-arab-emirates-uae__personal__marriage-certificate",
    destinationCountry: "United Arab Emirates (UAE)",
    countryCode: "AE",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "Non-Hague destination. Full MEA + UAE Embassy + UAE MOFA attestation required.",
    documentCategory: "personal",
    documentType: "Marriage Certificate",
    authenticationRouteTitle:
      "Bilateral Embassy Legalization Route (Notary → SDM/Home → MEA → UAE Embassy → UAE MOFA)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public (India)",
        description:
          "Notarial endorsement of the government-registered marriage certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Sub-Divisional Magistrate (SDM) or State Home Department",
        description: "State/SDM level authentication.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Ministry of External Affairs (MEA), India",
        description: "Central government normal attestation stamp.",
        isMandatory: true,
      },
      {
        stepNumber: 4,
        authority: "UAE Embassy (New Delhi)",
        description: "Consular legalization stamp by the UAE Embassy.",
        isMandatory: true,
      },
      {
        stepNumber: 5,
        authority: "UAE MOFA",
        description:
          "Final counter-attestation inside the UAE for spouse visa sponsorship.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Only government/registrar-issued Marriage Certificates are eligible for MEA and UAE Embassy attestation; religious certificates (Nikahnama/Church/Temple certificates) must be registered with the Registrar of Marriages first.",
    ],
    itemsRequiringConfirmation: [
      "Check spouse name consistency across Marriage Certificate and both spouses' passports.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Certificate must be in English or accompanied by a certified English/Arabic translation.",
    },
    specialCountryRequirements: [
      "Clear passport copies of both husband and wife are required during UAE Embassy submission.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State Home Dept / GAD or Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Government / Sub-Registrar Marriage Certificate (un-laminated reverse; religious certificates must be registered first)",
      "Clear Passport Copies of Both Husband and Wife (Front & Back pages)",
      "Exact Name-Match Verification across Certificate and Passports",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/uae-mofa-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "MEA India — CPV Division Guidelines",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "united-arab-emirates-uae__commercial__certificate-of-incorporation-coi",
    destinationCountry: "United Arab Emirates (UAE)",
    countryCode: "AE",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "Non-Hague destination. Commercial documents require Chamber + MEA + UAE Embassy attestation.",
    documentCategory: "commercial",
    documentType: "Certificate of Incorporation (COI)",
    authenticationRouteTitle:
      "Commercial Embassy Legalization Route (Chamber of Commerce → MEA → UAE Embassy → UAE MOFA)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Recognized Chamber of Commerce (India)",
        description:
          "Initial commercial verification and rubber stamp by local/national Chamber of Commerce.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India",
        description:
          "MEA Normal Attestation of the Chamber-attested commercial document.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "UAE Embassy in New Delhi / Consulate in Mumbai",
        description:
          "Commercial tariff consular legalization by the UAE diplomatic mission.",
        isMandatory: true,
      },
      {
        stepNumber: 4,
        authority: "UAE MOFA",
        description:
          "Final commercial attestation in the UAE for mainland/free-zone branch or bank setup.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "MEA India strictly requires Chamber of Commerce attestation on all Indian commercial and company documents before MEA counter-attestation.",
      "UAE Embassy commercial legalization fees vary by document type (COI, MOA, POA, Board Resolution, Commercial Invoice).",
    ],
    itemsRequiringConfirmation: [
      "Confirm with the UAE Free Zone or Department of Economic Development (DED) whether MOA, AOA, and Board Resolution must be attested as a combined set.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Legal Arabic translation is frequently required inside the UAE prior to Notary/DED submission.",
    },
    specialCountryRequirements: [
      "Company covering letter on official letterhead and signatory passport/PAN copy are required for Chamber and Embassy submission.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Accredited Chamber of Commerce + MEA New Delhi)",
    requiredSupportingDocuments: [
      "Original Certificate of Incorporation (COI) printed on official Indian company letterhead with seal & signature",
      "Company Covering Letter addressed to Chamber of Commerce / MEA / Embassy",
      "Authorized Signatory Passport / PAN Copy & Company Certificate of Incorporation (COI) Copy",
      "GST Registration / IEC Certificate Copy (for export invoices & trade filings)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/uae-mofa-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "MEA India — Commercial Document Attestation",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "kingdom-of-saudi-arabia-ksa__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Kingdom of Saudi Arabia (KSA)",
    countryCode: "SA",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "IMPORTANT CONSULAR NOTICE: Although Saudi Arabia acceded to the Hague Apostille Convention effective December 7, 2022 (with no HCCH Article 12 objection from India), in practice Saudi work visa filings, Cultural Attaché (Mosadaqa/QVP), and the Royal Saudi Embassy New Delhi still require full 5-step Embassy Legalization & Saudi MOFA ratification rather than an Indian MEA Apostille sticker.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "NO Indian MEA Apostille — Full 5-Step Legalization (State HRD → MEA → Saudi Cultural Attaché → Saudi Embassy → Saudi MOFA)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "State HRD Verification (Mandatory — SDM Not Accepted)",
        description:
          "Verification from the Higher Education Department (HRD) of the Indian state where your university is located. Delhi SDM is NOT accepted for Saudi degrees.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "MEA Attestation (Ministry of External Affairs, New Delhi)",
        description:
          "Official MEA Normal Attestation stamp in New Delhi (NOT an Apostille sticker).",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Saudi Cultural Attaché (New Delhi)",
        description:
          "Mandatory for educational degrees to verify authenticity and confirm a regular, full-time course (online/distance degrees are generally rejected).",
        isMandatory: true,
      },
      {
        stepNumber: 4,
        authority: "Royal Embassy of Saudi Arabia Legalization (New Delhi)",
        description:
          "Consular legalization by the Royal Embassy of Saudi Arabia in New Delhi (complete Indian-side HRD-to-Embassy process typically takes 3–5 weeks).",
        isMandatory: true,
      },
      {
        stepNumber: 5,
        authority: "Saudi MOFA Ratification (Kingdom of Saudi Arabia)",
        description:
          "Final Ministry of Foreign Affairs ratification inside Saudi Arabia (official fee: SAR 30 per attestation, approx. ₹650–700; 5–10 working days).",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Although Saudi Arabia is a Hague member (effective Dec 7, 2022, with no HCCH Article 12 objection from India), Saudi visa, Cultural Attaché (Mosadaqa), and Embassy workflows still require full consular legalization rather than an Indian MEA Apostille.",
      "State HRD verification is mandatory for Saudi educational degrees; Delhi SDM is not accepted.",
      "Saudi Cultural Attaché strictly requires regular, full-time degrees and generally rejects distance or online degrees.",
      "Official Saudi MOFA ratification fee is SAR 30 per attestation (approx. ₹650–700).",
    ],
    itemsRequiringConfirmation: [
      "Confirm your degree was earned through a regular, full-time course before paying for State HRD.",
      "Check whether your Saudi employer or visa profession also requires QVP / SCE / SCFHS verification alongside physical Embassy & MOFA legalization.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Certified Arabic translation may be required for Saudi ministry submissions, Wakala/POA, or employer onboarding.",
    },
    specialCountryRequirements: [
      "Indian-side processing (State HRD → MEA → Cultural Attaché → Saudi Embassy) typically takes 3–5 weeks, plus 5–10 working days for Saudi MOFA ratification (SAR 30 official fee).",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD Strictly Mandatory — Delhi SDM Not Accepted)",
    requiredSupportingDocuments: [
      "Original Regular Full-Time Degree Certificate (un-laminated reverse side; distance/online degrees rejected)",
      "All Semester / Year-wise Marksheets & Consolidated Transcript",
      "Original University Verification / Bonafide Letter confirming full-time campus mode",
      "Applicant Passport Copy (Front & Back) + Saudi Offer Letter / Visa Copy",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/saudi-arabia-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "Saudi Ministry of Foreign Affairs (MOFA) — Attestation Services",
        url: "https://www.mofa.gov.sa/en",
        authorityType: "EMBASSY_CONSULATE",
      },
      {
        title: "MEA India — Attestation & Embassy Legalization Guidelines",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "china__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "China",
    countryCode: "CN",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "CRITICAL TREATY EXCEPTION: Although China acceded to the Hague Apostille Convention in November 2023, the Republic of India lodged a formal objection under Article 12. Therefore, the Apostille Convention IS NOT IN FORCE between India and Mainland China.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Mandatory Bilateral Embassy Legalization Route (MEA Normal Attestation + Chinese Embassy New Delhi)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public (India)",
        description: "Notarial attestation of original degree certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "State HRD Department or SDM (New Delhi)",
        description: "State HRD or Sub-Divisional Magistrate authentication.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority:
          "Ministry of External Affairs (MEA), India — Normal Attestation",
        description:
          "MEA Normal Attestation ink stamp (DO NOT apply an Apostille sticker, as Chinese Embassy rejects Indian Apostilles).",
        isMandatory: true,
      },
      {
        stepNumber: 4,
        authority:
          "Embassy of the People's Republic of China in India (New Delhi)",
        description:
          "Consular legalization via the Chinese Visa Application Service Center / Chinese Embassy in New Delhi.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Under Article 12 of the 1961 Hague Apostille Convention, the treaty does not apply between India and Mainland China due to India's formal objection to China's accession.",
      "Documents issued in India for use in Mainland China MUST undergo MEA Normal Attestation followed by Consular Legalization by the Chinese Embassy/Consulate in India.",
    ],
    itemsRequiringConfirmation: [
      "Confirm whether Chinese translation is required before or after Chinese Embassy legalization for your work permit (Z-Visa) or university admission.",
      "Note: Hong Kong SAR and Macao SAR have separate treaty arrangements where Apostille applies, unlike Mainland China.",
    ],
    translationRequirement: {
      required: true,
      details:
        "Certified Chinese (Mandarin) translation is typically required by Chinese work permit and university authorities.",
    },
    specialCountryRequirements: [
      "Never obtain an MEA Apostille sticker for Mainland China; request MEA Normal Attestation stamp + Chinese Embassy Legalization.",
      "Original passport copy and application form for Consular Legalization are mandatory for Chinese Embassy submission.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD or Fast-Track Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Degree Certificate (un-laminated reverse; DO NOT apply MEA Apostille sticker)",
      "All Semester / Final Marksheets Copy",
      "Applicant Passport Copy (Front & Back) + Signed CVASC Consular Legalization Form",
      "Employer Invitation / Z-Visa Notification Letter (if applying for work permit)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/china-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title:
          "HCCH — 1961 Apostille Convention Status Table & Declarations (China / India Article 12 Objection)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
      {
        title:
          "Embassy of the People's Republic of China in India — Notice on Consular Legalization",
        url: "https://in.china-embassy.gov.cn/eng/",
        authorityType: "EMBASSY_CONSULATE",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "qatar__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Qatar",
    countryCode: "QA",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "Qatar is not a party to the 1961 Hague Apostille Convention. Bilateral MEA + Qatar Embassy legalization in New Delhi is mandatory.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Bilateral Qatar Embassy Legalization Route (Complete 3-Document Educational Set)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Issuing-State HRD Verification (Mandatory — SDM Not Accepted for Qatar Degrees)",
        description:
          "Mandatory State HRD authentication of the Degree Certificate, accompanied by Final/Consolidated Marksheets and the Original University Bonafide Letter.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India",
        description:
          "MEA Normal Attestation stamp on the educational documents.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Embassy of the State of Qatar (New Delhi)",
        description:
          "Qatar Embassy consular legalization (requires Degree + Transcript/Marksheets + Original University Verification/Bonafide Letter).",
        isMandatory: true,
      },
      {
        stepNumber: 4,
        authority: "Qatar MOFA (Doha)",
        description:
          "Final counter-attestation at the Ministry of Foreign Affairs in Qatar.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Qatar is a non-Hague country; MEA Apostille is not valid for Qatar.",
      "The Embassy of Qatar in India requires a complete educational set: (1) Original Degree Certificate, (2) Final/Consolidated Marksheet, and (3) a Bonafide / Mode of Study Certificate from the issuing university confirming regular (non-distance) study.",
    ],
    itemsRequiringConfirmation: [
      "Verify that your Bonafide Certificate explicitly states the course duration and that the mode of study was 'Regular / Full-Time' (distance/online degrees are generally not attested by Qatar Embassy).",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "English documents are accepted by the Qatar Embassy in New Delhi; Arabic translation may be required in Doha.",
    },
    specialCountryRequirements: [
      "Mandatory 3-document rule for Qatar educational attestation: Degree + Marksheets + Original Bonafide Certificate.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD Mandatory for Qatar Degrees)",
    requiredSupportingDocuments: [
      "Original Degree Certificate (un-laminated reverse side)",
      "Final / Consolidated Marksheet & All Semester Marksheets",
      "Original University Bonafide / Mode of Study Letter confirming regular full-time course (Mandatory 3-Document Qatar Rule)",
      "Applicant Passport Copy (Front & Back)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "MEA India — CPV Division Attestation Guidelines",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "kuwait__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Kuwait",
    countryCode: "KW",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "Kuwait is not a party to the 1961 Hague Apostille Convention. Requires MEA Normal Attestation and Kuwait Embassy Legalization.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Bilateral Kuwait Embassy Legalization Route (Issuing-State HRD → MEA Normal → Kuwait Embassy)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public (India)",
        description: "Primary notarial verification where required by issuing state.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Issuing-State HRD Department (Mandatory — SDM Not Accepted for Kuwait Degrees)",
        description: "Mandatory Issuing-State Higher Education / HRD authentication after university verification.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Ministry of External Affairs (MEA), India",
        description: "MEA Normal Attestation stamp.",
        isMandatory: true,
      },
      {
        stepNumber: 4,
        authority: "Embassy of the State of Kuwait (New Delhi)",
        description: "Kuwait Embassy consular legalization seal.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Kuwait is not a Hague Apostille member; MEA Normal Attestation + Kuwait Embassy Legalization is required.",
      "Embassy of Kuwait mandates Issuing-State HRD authentication (not Delhi SDM) on educational degrees prior to MEA Normal Attestation.",
    ],
    itemsRequiringConfirmation: [
      "Engineering and technical professionals moving to Kuwait should verify Kuwait Society of Engineers (KSE) accreditation alongside mandatory State HRD.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Arabic translation is frequently required in Kuwait for residency and ministry registration.",
    },
    specialCountryRequirements: [
      "Marksheets and passport copy are required as supporting documents for Kuwait Embassy attestation.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-12-16",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD Mandatory for Kuwait Degrees)",
    requiredSupportingDocuments: [
      "Original Bachelor's / Master's Degree Certificate (clean un-laminated reverse side for official stamps/stickers)",
      "All Semester / Consolidated Marksheets Copy",
      "Applicant Passport Copy (Front & Back pages)",
      "Kuwait Offer Letter / Visa Copy (for State HRD & KSE compliance check)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "MEA India — CPV Division Attestation Guidelines",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "germany__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Germany",
    countryCode: "DE",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "OFFICIAL TREATY OBJECTION (HCCH Article 12): The Federal Republic of Germany lodged a formal objection to India's accession to the 1961 Hague Apostille Convention. Therefore, an Indian MEA Apostille sticker is NOT legally valid for Germany. Do not apply an MEA Apostille for German universities, VFS, or embassies—follow APS India (students) or Anabin H+ / ZAB comparability (work / EU Blue Card) instead.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "NO Indian MEA Apostille — Mandatory APS India (Students) OR Anabin H+ / ZAB Recognition (Work & Blue Card) + Sworn German Translation",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "APS India (Mandatory for Students) OR Anabin H+ / ZAB Evaluation (Work / EU Blue Card / Chancenkarte)",
        description:
          "Indian students applying to German universities must obtain an APS Certificate from the Academic Evaluation Centre (APS India, New Delhi). Skilled workers & Blue Card applicants verify their university's H+ status on Anabin or obtain a ZAB Statement of Comparability.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority:
          "University / Board Document Completeness & Name-Match Audit (No MEA Apostille Required)",
        description:
          "Ensure degree, semester marksheets, and passport names match identically. Where a German licensing authority (e.g., Approbation for doctors/nurses) asks for state-verified copies, we coordinate State HRD or notarized true copies without wasting money on an invalid MEA Apostille.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Sworn German Translation (Beeidigter / Ermächtigter Übersetzer)",
        description:
          "Official German translation prepared by a court-sworn translator whenever required by German licensing boards (Landesamt), employers, or German-taught universities.",
        isMandatory: false,
      },
    ],
    verifiedStatutoryRules: [
      "Under Article 12 of the 1961 Hague Apostille Convention, Germany lodged an official objection to India's accession; Indian MEA Apostille stickers are NOT accepted by German authorities.",
      "For Indian students applying to German universities, an APS Certificate from APS India (aps-india.de) is strictly mandatory.",
      "For Germany EU Blue Card, Skilled Worker, and Opportunity Card (Chancenkarte), degree equivalence is verified via Anabin (H+ status) or ZAB (Statement of Comparability)—not via MEA Apostille.",
    ],
    itemsRequiringConfirmation: [
      "If applying for a German Student Visa, confirm your APS India (aps-india.de) document checklist and university portal verification details.",
      "If applying for an EU Blue Card, Chancenkarte, or healthcare Approbation, share a scan so we check your Anabin H+ / ZAB & Sworn German Translation requirements.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "English degrees are accepted by APS India and most English-taught programs; German licensing bodies (Approbation/Anerkennung) and local authorities require Sworn German Translation (Beeidigter Übersetzer).",
    },
    specialCountryRequirements: [
      "DO NOT apply for an MEA Apostille sticker for Germany—it is legally invalid under Germany's HCCH Article 12 objection. APS India (students) or Anabin/ZAB (work) applies instead.",
      "APS India (Academic Evaluation Centre, New Delhi) certificate is mandatory for Indian student visa applicants.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (APS India New Delhi / Anabin H+ / ZAB — No MEA Apostille)",
    requiredSupportingDocuments: [
      "Original Degree Certificate + All Semester Marksheets",
      "Class 10th & 12th Board Marksheets & Passing Certificates (for APS India)",
      "Applicant Passport Copy + University Online Verification Portal Login / Student ID",
      "APS Registration Confirmation (Students) OR Anabin H+ Printout / ZAB Application (Work / Blue Card)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/germany-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Germany Article 12 Objection)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
      {
        title: "German Missions in India — APS & Document Verification Information",
        url: "https://india.diplo.de/",
        authorityType: "EMBASSY_CONSULATE",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "italy__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Italy",
    countryCode: "IT",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Italy is a contracting state to the 1961 Hague Apostille Convention. Requires MEA Apostille plus Italian translation/DOV for academic recognition.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route + Italian Translation & Declaration of Value (DOV)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "State HRD Department or SDM (India)",
        description:
          "State HRD or SDM authentication (note: Italian Consulates for DOV often specify State HRD or Apostille rules by jurisdiction).",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description:
          "MEA Hague Apostille sticker affixed to the original degree and transcripts.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority:
          "Italian Translation & Consular DOV / CIMEA (Where Applicable)",
        description:
          "Certified Italian translation and Declaration of Value (Dichiarazione di Valore - DOV) from the Italian Embassy/Consulate, or CIMEA Statement of Comparability.",
        isMandatory: false,
        conditionNote:
          "Required for higher education enrollment and academic recognition in Italy.",
      },
    ],
    verifiedStatutoryRules: [
      "Italy is a 1961 Hague Apostille Convention member; all original Indian educational and personal documents must carry the MEA Apostille sticker before submission to Italian authorities.",
      "For Italian study visas and university enrollment, Italian universities require either a Consular Declaration of Value (DOV) or a CIMEA Statement of Comparability.",
    ],
    itemsRequiringConfirmation: [
      "Check your Italian university's call for applications (Universitaly summary) to confirm whether they accept CIMEA or require a physical DOV from the Italian Embassy/Consulate in New Delhi/Mumbai/Kolkata/Bengaluru.",
    ],
    translationRequirement: {
      required: true,
      details:
        "Official Italian translation (legalized or with translator apostille/consular stamp) is required for DOV and municipal submissions in Italy.",
    },
    specialCountryRequirements: [
      "Declaration of Value (DOV) applications require the original Apostilled degree, Apostilled transcripts, and certified Italian translations.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD often required for University/DOV, or Delhi SDM where accepted)",
    requiredSupportingDocuments: [
      "Original Degree Certificate & All Semester Marksheets (un-laminated reverse)",
      "Applicant Passport Copy + Universitaly Pre-Enrollment Summary / Admission Letter",
      "Certified Italian Translation (for DOV / Italian Embassy submission)",
      "10th & 12th School Certificates (required for Dichiarazione di Valore — DOV)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
      {
        title: "Embassy of Italy in New Delhi — Study & Consular Services",
        url: "https://ambnewdelhi.esteri.it/",
        authorityType: "EMBASSY_CONSULATE",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "canada__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Canada",
    countryCode: "CA",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "The 1961 Hague Apostille Convention entered into force for Canada on January 11, 2024. Indian public documents for Canada now use the MEA Hague Apostille route.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Hague Apostille Convention Route (Effective Jan 2024) + ECA Note",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public (India)",
        description: "Initial notarial verification of original certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority:
          "Sub-Divisional Magistrate (SDM) or State HRD Department",
        description: "SDM or State HRD authentication.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description: "MEA Hague Apostille sticker with QR verification.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "The 1961 Hague Apostille Convention took effect in Canada on 11 January 2024; routine Canadian High Commission legalization is replaced by the MEA Apostille sticker.",
    ],
    itemsRequiringConfirmation: [
      "For Express Entry / IRCC immigration points, check whether your designated Educational Credential Assessment (ECA) body (e.g., WES, IQAS, ICAS) requires direct university-to-ECA sealed transcripts rather than an Apostille.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Documents in English or French do not require translation for Canada.",
    },
    specialCountryRequirements: [
      "Distinguish between MEA Apostille (for employers/courts/provincial licensing) and ECA (WES/IQAS direct university transcript verification for IRCC immigration).",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD or Fast-Track Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Bachelor's / Master's Degree Certificate (clean un-laminated reverse side for official stamps/stickers)",
      "All Semester / Consolidated Marksheets Copy",
      "Applicant Passport Copy (Front & Back pages)",
      "University Admission Offer / Employer Verification Note (to confirm State HRD vs. Delhi SDM)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Canada Accession)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
      {
        title:
          "Global Affairs Canada — Changes to Authentication Services (Apostille)",
        url: "https://www.international.gc.ca/gac-amc/about-a_propos/services/authentication-authentification/apostille-convention.aspx?lang=eng",
        authorityType: "GOVERNMENT_PORTAL",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "oman__personal__marriage-certificate",
    destinationCountry: "Oman",
    countryCode: "OM",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Oman is a contracting member of the 1961 Hague Apostille Convention. Indian personal documents require an MEA Apostille sticker.",
    documentCategory: "personal",
    documentType: "Marriage Certificate",
    authenticationRouteTitle:
      "Hague Apostille Convention Route (Notary → SDM/Home → MEA Apostille Sticker)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public (India)",
        description:
          "Primary notarial verification of original Marriage Certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Sub-Divisional Magistrate (SDM) or State Home Department",
        description: "Administrative authentication prior to MEA submission.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description:
          "Official MEA Hague Apostille sticker affixed on the reverse of the original document.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Oman is a 1961 Hague Convention member; MEA Apostille is the standard authentication route for Indian personal and educational documents.",
    ],
    itemsRequiringConfirmation: [
      "Confirm with your Omani sponsor or Royal Oman Police (ROP) whether additional Oman MOFA counter-endorsement is requested upon arrival in Muscat.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "English certificates are generally accepted; Arabic translation may be requested locally.",
    },
    specialCountryRequirements: [
      "Spouse passport copies should match the exact names on the Marriage Certificate.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State Home Dept / GAD or Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Government / Sub-Registrar Marriage Certificate (un-laminated reverse; religious certificates must be registered first)",
      "Clear Passport Copies of Both Husband and Wife (Front & Back pages)",
      "Exact Name-Match Verification across Certificate and Passports",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Oman)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "united-states-of-america-usa__personal__birth-certificate",
    destinationCountry: "United States of America (USA)",
    countryCode: "US",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Both India and the United States are parties to the 1961 Hague Apostille Convention.",
    documentCategory: "personal",
    documentType: "Birth Certificate",
    authenticationRouteTitle:
      "Hague Apostille Convention Route (Notary → SDM/Home → MEA Apostille)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public (India)",
        description: "Notarial attestation of the original Birth Certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Sub-Divisional Magistrate (SDM) or State Home Department",
        description:
          "State/SDM verification prior to central ministry submission.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description:
          "MEA Hague Apostille sticker with QR code; no US Embassy legalization required.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "As both India and the USA are parties to the 1961 Hague Apostille Convention, documents bearing an Indian MEA Apostille do not require US Embassy legalization.",
    ],
    itemsRequiringConfirmation: [
      "For USCIS (I-485 / Green Card) submissions, ensure the Birth Certificate shows full names of both parents and timely registration, or prepare secondary evidence/non-availability certificate (NABC) if registered late.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Certified English translation is mandatory if any part of the certificate is in an Indian regional language.",
    },
    specialCountryRequirements: [
      "USCIS requires a complete certified English translation for any document containing non-English text or stamps.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State Home Dept / GAD or Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Municipal Corporation / Sub-Registrar Birth Certificate (un-laminated reverse)",
      "Child & Both Parents Passport Copies (Front & Back pages)",
      "Official English Translation (if issued solely in a regional Indian language)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
      {
        title: "MEA India — Apostille & Attestation Guidelines",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "united-kingdom-uk__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "United Kingdom (UK)",
    countryCode: "GB",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "The United Kingdom and India are both contracting states to the 1961 Hague Apostille Convention.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Hague Apostille Convention Route (Notary → SDM/HRD → MEA Apostille Sticker)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public (India)",
        description: "Primary notarial verification.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority:
          "Sub-Divisional Magistrate (SDM) or State HRD Department",
        description: "SDM or State HRD authentication.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description: "MEA Hague Apostille sticker with QR verification.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "The UK is a 1961 Hague Convention member; UK High Commission legalization is not required once the document carries an MEA Apostille sticker.",
    ],
    itemsRequiringConfirmation: [
      "For UK healthcare/regulated roles (GMC, NMC, HCPC, Ecctis), verify whether direct primary source verification is also required alongside Apostilled certificates.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Documents in English do not require translation for the UK.",
    },
    specialCountryRequirements: [],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD or Fast-Track Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Bachelor's / Master's Degree Certificate (clean un-laminated reverse side for official stamps/stickers)",
      "All Semester / Consolidated Marksheets Copy",
      "Applicant Passport Copy (Front & Back pages)",
      "University Admission Offer / Employer Verification Note (to confirm State HRD vs. Delhi SDM)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "portugal__personal__police-clearance-certificate-pcc",
    destinationCountry: "Portugal",
    countryCode: "PT",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Portugal is a 1961 Hague Apostille Convention member. Requires MEA Hague Apostille and certified Portuguese translation.",
    documentCategory: "personal",
    documentType: "Police Clearance Certificate (PCC)",
    authenticationRouteTitle:
      "Hague Apostille Route for PCC (PSK/RPO Direct MEA or SDM → MEA Apostille)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Regional Passport Office (RPO / PSK) or SDM Verification",
        description:
          "PCC issued by Regional Passport Office (RPO) is recognized as a central government document; state police PCC requires Home Dept/SDM authentication.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description: "MEA Hague Apostille sticker applied on the original PCC.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Certified Portuguese Translation",
        description:
          "Translation of the Apostilled PCC into Portuguese for AIMA / VFS visa submission.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Portugal is a 1961 Hague Convention member; Indian PCC for Portuguese residency (AIMA) or long-stay visas must carry an MEA Hague Apostille sticker.",
      "PCCs generally have a strict validity window (typically 90 days from date of issue) for European visa/residency submissions.",
    ],
    itemsRequiringConfirmation: [
      "Confirm that your PCC was issued by the Regional Passport Office (Passport Seva Kendra) and is within its 3-month validity window before submission.",
    ],
    translationRequirement: {
      required: true,
      details:
        "Certified Portuguese translation is required for AIMA residency and Portuguese consular submissions.",
    },
    specialCountryRequirements: [
      "Ensure the PCC is Apostilled promptly after issuance due to the 90-day validity window.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Regional Passport Office / PSK Direct to MEA, or State Police + Home Dept)",
    requiredSupportingDocuments: [
      "Original Police Clearance Certificate (PCC) issued by Regional Passport Office (PSK/RPO) or State Police",
      "Applicant Valid Passport Copy (Front & Back pages)",
      "Check 3-to-6 Month Validity Window before Embassy / Visa Filing",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "MEA India — Apostille of PCC and Personal Documents",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "spain__personal__police-clearance-certificate-pcc",
    destinationCountry: "Spain",
    countryCode: "ES",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Spain is a 1961 Hague Apostille Convention member. Requires MEA Apostille plus Spanish Sworn Translation (Traducción Jurada).",
    documentCategory: "personal",
    documentType: "Police Clearance Certificate (PCC)",
    authenticationRouteTitle:
      "Hague Apostille Route + Spanish Sworn Translation (Traducción Jurada)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "RPO Issuance / SDM Authentication",
        description: "Verification of original Police Clearance Certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description: "MEA Hague Apostille sticker affixed to the original PCC.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Spanish Sworn Translation (Traductor-Intérprete Jurado)",
        description:
          "Official Spanish translation recognized by the Spanish Ministry of Foreign Affairs (MAEC).",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Spain is a 1961 Hague Apostille Convention member; all Indian public documents must bear the MEA Apostille sticker.",
      "Spanish Embassies/Consulates and immigration authorities require translations into Spanish to be performed by an MAEC-accredited Sworn Translator (Traductor Jurado) or legalized by the Spanish Consulate.",
    ],
    itemsRequiringConfirmation: [
      "Verify that the PCC is less than 3 months old at the time of your BLS/Spanish Consulate appointment.",
    ],
    translationRequirement: {
      required: true,
      details:
        "Mandatory Spanish Sworn Translation (Traducción Jurada) performed after the MEA Apostille sticker is affixed.",
    },
    specialCountryRequirements: [
      "Always complete the MEA Apostille on the original English document FIRST so the Apostille sticker itself is included in the Spanish translation.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Regional Passport Office / PSK Direct to MEA, or State Police + Home Dept)",
    requiredSupportingDocuments: [
      "Original Police Clearance Certificate (PCC) issued by Regional Passport Office (PSK/RPO) or State Police",
      "Applicant Valid Passport Copy (Front & Back pages)",
      "Check 3-to-6 Month Validity Window before Embassy / Visa Filing",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Spain)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "egypt__commercial__commercial-export-invoice",
    destinationCountry: "Egypt",
    countryCode: "EG",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "Egypt is not a party to the 1961 Hague Apostille Convention. Bilateral MEA + Embassy of Egypt legalization is mandatory.",
    documentCategory: "commercial",
    documentType: "Commercial Export Invoice",
    authenticationRouteTitle:
      "Commercial Embassy Legalization Route (Chamber of Commerce → MEA → Embassy of Egypt)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Chamber of Commerce (India)",
        description:
          "Official trade attestation by a recognized Indian Chamber of Commerce.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India",
        description:
          "MEA Normal Attestation stamp on the Chamber-verified export invoice.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Embassy of the Arab Republic of Egypt (New Delhi)",
        description:
          "Consular legalization stamp applied by the Embassy of Egypt.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Egypt is not a member of the 1961 Hague Apostille Convention; commercial export invoices and Certificates of Origin must undergo Chamber of Commerce, MEA Normal Attestation, and Egyptian Embassy legalization.",
    ],
    itemsRequiringConfirmation: [
      "Confirm whether the Egyptian importer or bank (under ACID / CargoX rules) requires Certificate of Origin and Packing List to be legalized together with the Commercial Invoice.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "English export invoices are accepted by the Egyptian Embassy in New Delhi.",
    },
    specialCountryRequirements: [
      "Chamber of Commerce stamp is a strict prerequisite before MEA and Embassy of Egypt submission.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Accredited Chamber of Commerce + MEA New Delhi)",
    requiredSupportingDocuments: [
      "Original Commercial Export Invoice printed on official Indian company letterhead with seal & signature",
      "Company Covering Letter addressed to Chamber of Commerce / MEA / Embassy",
      "Authorized Signatory Passport / PAN Copy & Company Certificate of Incorporation (COI) Copy",
      "GST Registration / IEC Certificate Copy (for export invoices & trade filings)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/commercial-document-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "MEA India — Commercial Document Attestation",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "france__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "France",
    countryCode: "FR",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "France and India are contracting parties to the 1961 Hague Apostille Convention. Indian educational degrees and transcripts require an MEA Hague Apostille sticker (plus Sworn French Translation where requested).",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route (State HRD / SDM → MEA Apostille Sticker + French Translation / Campus France)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & State HRD or SDM (New Delhi)",
        description:
          "Preliminary verification of the original Degree Certificate and transcripts via State HRD or Sub-Divisional Magistrate (SDM).",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description:
          "Official QR-coded MEA Hague Apostille sticker affixed on the reverse of the original degree certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Sworn French Translation (Traducteur Assermenté)",
        description:
          "Translation into French by an accredited sworn translator where required by French universities, ENIC-NARIC France, or Prefecture filings.",
        isMandatory: false,
      },
    ],
    verifiedStatutoryRules: [
      "France is a founding member of the 1961 Hague Apostille Convention; documents carrying an Indian MEA Apostille do not require French Embassy legalization.",
      "Students applying to French higher education institutions must also complete the Campus France (Études en France) academic interview and verification procedure.",
    ],
    itemsRequiringConfirmation: [
      "Confirm with your French university or employer whether SDM + MEA Apostille is accepted or if State HRD pre-authentication is specified.",
      "Check whether a court-registered Traducteur Assermenté translation is required for your Prefecture or university enrollment.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "English degrees are often accepted by English-taught programs and Campus France India, whereas French-taught programs, ENIC-NARIC, and French Prefectures require a Sworn French Translation (Traducteur Assermenté).",
    },
    specialCountryRequirements: [
      "Original degree certificate (without lamination) and clear passport copy are required for MEA Apostille submission.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD or Fast-Track Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Bachelor's / Master's Degree Certificate (clean un-laminated reverse side for official stamps/stickers)",
      "All Semester / Consolidated Marksheets Copy",
      "Applicant Passport Copy (Front & Back pages)",
      "University Admission Offer / Employer Verification Note (to confirm State HRD vs. Delhi SDM)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (France)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
      {
        title: "MEA India — Apostille & Attestation Guidelines",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "france__personal__birth-certificate",
    destinationCountry: "France",
    countryCode: "FR",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "France is a 1961 Hague Apostille Convention member. Indian Birth, Marriage, and PCC certificates require an MEA Hague Apostille sticker and Sworn French Translation (Traducteur Assermenté) for Prefecture, OFII, CAF, and Mairie filings.",
    documentCategory: "personal",
    documentType: "Birth Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route (Notary → SDM / State Home Dept → MEA Apostille + Traducteur Assermenté)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & SDM (New Delhi) / State Home Department",
        description:
          "Verification of the original municipal Birth or Marriage Certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description:
          "MEA Hague Apostille sticker affixed to the reverse of the original certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Sworn French Translation (Traducteur Assermenté)",
        description:
          "Official French translation of both the original certificate and the MEA Apostille sticker for French Prefecture/Mairie submission.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "French Mairies (town halls), Prefectures, CAF, and OFII require Indian civil status certificates (Birth, Marriage, Single Status/Coutume) to bear an MEA Hague Apostille and a Sworn French Translation.",
    ],
    itemsRequiringConfirmation: [
      "French municipal authorities frequently ask for a recent certificate or extract; check if your Mairie specifies a recent issuance date window.",
    ],
    translationRequirement: {
      required: true,
      details:
        "Mandatory Sworn French Translation (Traducteur Assermenté) performed after the MEA Apostille is affixed.",
    },
    specialCountryRequirements: [
      "Complete the MEA Apostille on the original Indian certificate first so the translator translates the Apostille stamp as well.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State Home Dept / GAD or Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Municipal Corporation / Sub-Registrar Birth Certificate (un-laminated reverse)",
      "Child & Both Parents Passport Copies (Front & Back pages)",
      "Official English Translation (if issued solely in a regional Indian language)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (France)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "france__commercial__commercial-export-invoice",
    destinationCountry: "France",
    countryCode: "FR",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "France is a 1961 Hague Apostille Convention member. Indian corporate and export documents require Chamber of Commerce pre-authentication followed by an MEA Hague Apostille.",
    documentCategory: "commercial",
    documentType: "Commercial Export Invoice",
    authenticationRouteTitle:
      "Commercial Hague Apostille Route (Chamber of Commerce → MEA Apostille Sticker)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Recognized Chamber of Commerce (India)",
        description:
          "Initial commercial endorsement of the Invoice, POA, Board Resolution, or Certificate of Incorporation.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description:
          "MEA Hague Apostille sticker affixed to the Chamber-verified commercial document.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "All Indian commercial documents for Hague member nations must be pre-authenticated by a recognized Chamber of Commerce before MEA Apostille.",
    ],
    itemsRequiringConfirmation: [
      "Confirm with the receiving French registry (Greffe du Tribunal de Commerce), bank, or customs authority whether a Sworn French Translation is required.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Corporate registry filings (Kbis/branch setup) and French courts require Sworn French Translation (Traducteur Assermenté).",
    },
    specialCountryRequirements: [
      "Company covering letter on letterhead and authorized signatory ID are required for Chamber + MEA submission.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Accredited Chamber of Commerce + MEA New Delhi)",
    requiredSupportingDocuments: [
      "Original Commercial Export Invoice printed on official Indian company letterhead with seal & signature",
      "Company Covering Letter addressed to Chamber of Commerce / MEA / Embassy",
      "Authorized Signatory Passport / PAN Copy & Company Certificate of Incorporation (COI) Copy",
      "GST Registration / IEC Certificate Copy (for export invoices & trade filings)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/commercial-document-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "MEA India — Commercial Document Apostille Guidelines",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "italy__personal__birth-certificate",
    destinationCountry: "Italy",
    countryCode: "IT",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Italy is a 1961 Hague Apostille Convention member. Indian Birth, Marriage, and PCC certificates for Italy (Nulla Osta family reunion, citizenship, or residency at the Comune/Questura) require an MEA Hague Apostille plus Certified Italian Translation.",
    documentCategory: "personal",
    documentType: "Birth Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route + Certified Italian Translation & Consular Translation Legalization",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & SDM (New Delhi) / State Home Department",
        description:
          "Authentication of the original Indian Birth Certificate, Marriage Certificate, or PCC.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description:
          "Official QR-coded MEA Hague Apostille sticker affixed on the reverse of the original certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Certified Italian Translation & Italian Consulate / VFS Legalization (Where Applicable)",
        description:
          "Translation of the Apostilled certificate into Italian by an accredited translator, followed by translation legalization or Apostille as required by the Italian Embassy/Consulate or Italian Comune.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Under the 1961 Hague Convention, the original Indian Birth/Marriage certificate must carry an MEA Hague Apostille sticker.",
      "For Italian family reunion visas (Ricongiungimento Familiare / Nulla Osta) and municipal (Comune) registration, the Apostilled document must be accompanied by an official Italian translation.",
    ],
    itemsRequiringConfirmation: [
      "Verify that all names, dates of birth, and parents' names on the Birth/Marriage certificate match the applicants' Indian passports.",
      "Confirm whether your VFS Italy center requires consular legalization of the translator's signature or a dual-Apostille translation.",
    ],
    translationRequirement: {
      required: true,
      details:
        "Mandatory Italian translation performed after the original certificate has received its MEA Hague Apostille sticker.",
    },
    specialCountryRequirements: [
      "Original physical certificate (without plastic lamination) and clear passport copies of the applicant/parents are required.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State Home Dept / GAD or Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Municipal Corporation / Sub-Registrar Birth Certificate (un-laminated reverse)",
      "Child & Both Parents Passport Copies (Front & Back pages)",
      "Official English Translation (if issued solely in a regional Indian language)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Italy)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
      {
        title: "Embassy of Italy in New Delhi — Consular & Legalization Info",
        url: "https://ambnewdelhi.esteri.it/",
        authorityType: "EMBASSY_CONSULATE",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "italy__commercial__commercial-power-of-attorney-export-representation",
    destinationCountry: "Italy",
    countryCode: "IT",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Italy is a 1961 Hague Apostille Convention member. Commercial Powers of Attorney (Procura), invoices, and corporate documents require Chamber of Commerce endorsement, MEA Hague Apostille, and Italian translation.",
    documentCategory: "commercial",
    documentType: "Commercial Power of Attorney (Export Representation)",
    authenticationRouteTitle:
      "Commercial Hague Apostille Route (Chamber of Commerce → MEA Apostille + Italian Translation)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & Recognized Chamber of Commerce (India)",
        description:
          "Execution and Chamber of Commerce endorsement of the Commercial POA, Invoice, or corporate document.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description:
          "MEA Hague Apostille sticker affixed to the Chamber-verified document.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Certified / Sworn Italian Translation (Traduzione Giurata)",
        description:
          "Official Italian translation for Italian Notary (Notaio), Chamber of Commerce (Camera di Commercio), or customs submission.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Commercial documents for Italy are authenticated via Chamber of Commerce + MEA Hague Apostille under the 1961 Hague Convention.",
    ],
    itemsRequiringConfirmation: [
      "If executing a bilingual (Italian-English) Procura drafted by an Italian Notaio, confirm whether personal SDM + Apostille or corporate Chamber + Apostille is specified.",
    ],
    translationRequirement: {
      required: true,
      details:
        "Italian translation (Traduzione Giurata / legalized translation) is required unless the document was executed bilingually.",
    },
    specialCountryRequirements: [
      "Company covering letter and signatory passport copy are required for Chamber and MEA submission.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Accredited Chamber of Commerce + MEA New Delhi)",
    requiredSupportingDocuments: [
      "Original Commercial Power of Attorney (Export Representation) printed on official Indian company letterhead with seal & signature",
      "Company Covering Letter addressed to Chamber of Commerce / MEA / Embassy",
      "Authorized Signatory Passport / PAN Copy & Company Certificate of Incorporation (COI) Copy",
      "GST Registration / IEC Certificate Copy (for export invoices & trade filings)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/commercial-document-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "MEA India — Commercial Document Apostille Guidelines",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "germany__personal__birth-certificate",
    destinationCountry: "Germany",
    countryCode: "DE",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "OFFICIAL TREATY OBJECTION (HCCH Article 12): Because Germany lodged a formal objection to India's accession to the 1961 Hague Apostille Convention, Indian MEA Apostille stickers are NOT accepted in Germany. German Standesamt, Ausländerbehörde, and Visa Sections rely on clean municipal originals, Sworn German Translation, and formal Consular Document Verification (Urkundenüberprüfung) when initiated by the German authority.",
    documentCategory: "personal",
    documentType: "Birth Certificate",
    authenticationRouteTitle:
      "NO Indian MEA Apostille — German Embassy / Standesamt Document Verification (Urkundenüberprüfung) + Sworn German Translation",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Municipal / Sub-Registrar Original & Passport Name Audit",
        description:
          "Ensure your original Indian Birth, Marriage, or Single Status Certificate is freshly issued on official municipal/registrar stationery with exact passport spelling match (laminated or handwritten certificates often trigger delays).",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "German Embassy / Consulate Verification (Urkundenüberprüfung — Where Triggered by Standesamt / Visa Office)",
        description:
          "German Missions in India suspended routine legalization and do NOT accept Indian MEA Apostilles. Instead, the German Standesamt or Visa Section initiates an official Urkundenüberprüfung (field verification in India) directly through the German Mission when required.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Sworn German Translation (Beeidigter / Ermächtigter Übersetzer)",
        description:
          "Mandatory German translation prepared by a court-sworn translator (Beeidigter Übersetzer) for German Standesamt, Ausländerbehörde, and family reunion visa filings.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Due to Germany's Article 12 objection to India's Hague accession, an Indian MEA Apostille sticker is NOT valid for German civil status filings.",
      "German Missions in India do not perform routine embassy legalization; instead, formal document verification (Urkundenüberprüfung) is initiated upon official request from a German authority (e.g., Standesamt or Visa Section).",
    ],
    itemsRequiringConfirmation: [
      "Confirm with your German Standesamt or VFS Germany checklist whether Urkundenüberprüfung applies and prepare clear residence/school proof and passport copies alongside your original civil certificate.",
    ],
    translationRequirement: {
      required: true,
      details:
        "Mandatory Sworn German Translation (Beeidigter Übersetzer) for Indian Birth, Marriage, Single Status, and PCC documents submitted to German authorities.",
    },
    specialCountryRequirements: [
      "DO NOT spend money on an Indian MEA Apostille sticker for Germany—it is rejected under Germany's HCCH Article 12 objection.",
      "Original municipal certificate with clear registrar seal and matching passport spellings of parents/spouses is essential.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State Home Dept / GAD or Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Municipal / Sub-Registrar Birth Certificate (clean un-laminated paper with exact passport name spelling)",
      "Applicant & Parents / Spouse Passport Copies (Front & Back)",
      "Address & Local Identity Proofs for Standesamt / German Embassy Urkundenüberprüfung (if initiated)",
      "Sworn German Translation (Beeidigter Übersetzer) where required",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/germany-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Germany Article 12 Objection)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
      {
        title: "German Missions in India — Document Verification (Urkundenüberprüfung)",
        url: "https://india.diplo.de/",
        authorityType: "EMBASSY_CONSULATE",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "germany__commercial__commercial-power-of-attorney-export-representation",
    destinationCountry: "Germany",
    countryCode: "DE",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "OFFICIAL TREATY OBJECTION FOR GERMAN POA (Vollmacht): Because Germany lodged an Article 12 objection to India's Hague accession, an Indian MEA Apostille is NOT accepted by German Land Registries (Grundbuch) or Commercial Registries (Handelsregister). Statutory German POAs require direct in-person signature certification (Unterschriftsbeglaubigung) before a German Consular Officer in India.",
    documentCategory: "commercial",
    documentType: "Commercial Power of Attorney (Export Representation)",
    authenticationRouteTitle:
      "NO Indian MEA Apostille — German Consular Signature Certification (Unterschriftsbeglaubigung) + Sworn German Translation",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "German Notary (Notar) / Handelsregister Form Verification",
        description:
          "Confirm with your German Notar or lawyer whether the Vollmacht (POA) or corporate resolution falls under statutory registry rules (§ 12 HGB / § 29 GBO) requiring in-person signing at the German Embassy/Consulate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "German Embassy / Consulate Signature Certification (Unterschriftsbeglaubigung) OR Chamber Pre-Check",
        description:
          "For German statutory registries, sign the Vollmacht directly before a German Consular Officer in India (do NOT apply an Indian MEA Apostille). For private trade/export documents, confirm exact counterparty acceptance before Chamber endorsement.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Sworn German Translation (Beeidigter Übersetzer)",
        description:
          "Official German translation of English corporate or POA documents by a court-sworn translator unless drafted directly in German.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Under Germany's Article 12 objection to the 1961 Hague Convention, an Indian MEA Apostille is NOT valid for German statutory registries and does not substitute for German consular signature certification (Unterschriftsbeglaubigung).",
    ],
    itemsRequiringConfirmation: [
      "Always share your draft Vollmacht (POA) or corporate document with our desk first before notarizing so we prevent invalid stamping.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Sworn German translation (Beeidigter Übersetzer) is required unless the POA was drafted directly in German.",
    },
    specialCountryRequirements: [
      "DO NOT apply an Indian MEA Apostille to a German Handelsregister or property Vollmacht—it will be rejected by the German Notar.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Accredited Chamber of Commerce + MEA New Delhi)",
    requiredSupportingDocuments: [
      "Draft Power of Attorney (Vollmacht) / Corporate Instrument approved by German Notar or Registry",
      "Valid Original Passport of Executing Signatory for direct German Embassy/Consulate Signature Certification",
      "Indian Company Certificate of Incorporation (COI) & Board Resolution",
      "Sworn German Translation (where required by Handelsregister / Grundbuch)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/germany-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "German Missions in India — Signature Certification & Notarial Services",
        url: "https://india.diplo.de/",
        authorityType: "EMBASSY_CONSULATE",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "china__personal__birth-certificate",
    destinationCountry: "China",
    countryCode: "CN",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "OFFICIAL TREATY OBJECTION (HCCH Article 12): Although China joined the Hague Apostille Convention in November 2023, the Government of India lodged an official objection. Indian MEA Apostilles are NOT accepted in Mainland China—civil documents must follow MEA Normal Attestation + Chinese Embassy Legalization.",
    documentCategory: "personal",
    documentType: "Birth Certificate",
    authenticationRouteTitle:
      "NO Indian MEA Apostille — Mandatory Chinese Embassy Legalization (Notary → SDM/Home → MEA Normal → Chinese Embassy New Delhi)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & Sub-Divisional Magistrate (SDM) / State Home Dept",
        description:
          "Preliminary authentication of the original Birth, Marriage, or Police Clearance Certificate (PCC).",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Normal Attestation",
        description:
          "MEA Normal Attestation ink stamp ONLY (NEVER affix an MEA Apostille sticker, as Chinese authorities reject Indian Apostilles).",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Embassy of the People's Republic of China in India (via CVASC New Delhi)",
        description:
          "Consular legalization sticker by the Chinese Embassy in New Delhi for Mainland China visas (S1/S2/Q1/Q2/Z-Visa).",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Due to India's formal Article 12 objection to China's Hague accession, Indian MEA Apostilles are NOT valid in Mainland China.",
      "Note: Hong Kong SAR and Macao SAR have separate treaty recognition where Indian MEA Apostille is accepted.",
    ],
    itemsRequiringConfirmation: [
      "Confirm whether your Chinese destination is Mainland China (requires Embassy Legalization) or Hong Kong / Macao SAR (accepts MEA Apostille).",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Certified Chinese (Mandarin) translation may be requested by local Public Security Bureaus (PSB) or civil offices in China.",
    },
    specialCountryRequirements: [
      "NEVER apply an MEA Apostille sticker for Mainland China—request MEA Normal Attestation + Chinese Embassy Legalization.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State Home Dept / GAD or Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Municipal Corporation / Sub-Registrar Birth Certificate (un-laminated reverse)",
      "Child & Both Parents Passport Copies (Front & Back pages)",
      "Official English Translation (if issued solely in a regional Indian language)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/china-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (India Objection to China)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "china__commercial__commercial-export-invoice",
    destinationCountry: "China",
    countryCode: "CN",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "OFFICIAL TREATY OBJECTION (HCCH Article 12): Because India objected to Mainland China's Hague accession, Indian commercial documents for Mainland China require Chamber of Commerce → MEA Normal Attestation → Chinese Embassy Legalization (NOT an Apostille sticker).",
    documentCategory: "commercial",
    documentType: "Commercial Export Invoice",
    authenticationRouteTitle:
      "NO Indian MEA Apostille — Commercial Chinese Embassy Legalization (Chamber → MEA Normal → Chinese Embassy)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Recognized Chamber of Commerce (India)",
        description:
          "Commercial attestation of the Certificate of Incorporation, POA, Board Resolution, or Export Invoice.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Normal Attestation",
        description:
          "MEA Normal Attestation ink stamp (NOT an Apostille sticker).",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Embassy of the People's Republic of China (via CVASC New Delhi)",
        description:
          "Final consular legalization for Mainland China corporate, customs, or WFOE registration.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Indian commercial documents for Mainland China require Chamber of Commerce + MEA Normal Attestation + Chinese Embassy Legalization.",
    ],
    itemsRequiringConfirmation: [
      "Confirm whether Chinese corporate registries require bilingual English-Chinese translation prior to legalization.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Chinese (Mandarin) translation is frequently required for Mainland China WFOE, trademark, and court filings.",
    },
    specialCountryRequirements: [
      "NEVER apply an MEA Apostille sticker for Mainland China commercial filings (only Hong Kong & Macao SAR accept Apostille).",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Accredited Chamber of Commerce + MEA New Delhi)",
    requiredSupportingDocuments: [
      "Original Commercial Export Invoice printed on official Indian company letterhead with seal & signature",
      "Company Covering Letter addressed to Chamber of Commerce / MEA / Embassy",
      "Authorized Signatory Passport / PAN Copy & Company Certificate of Incorporation (COI) Copy",
      "GST Registration / IEC Certificate Copy (for export invoices & trade filings)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/china-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (India Objection to China)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "austria__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Austria",
    countryCode: "AT",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Austria IS a full member of the 1961 Hague Apostille Convention with India (unlike Germany, Austria has NO Article 12 objection). An MEA Apostille sticker from India is legally sufficient—NO Austrian Embassy attestation is required.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route (State HRD / SDM → MEA Apostille Sticker → Court-Certified German Translation)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "State HRD Verification (Recommended for Austrian Universities) or Delhi SDM",
        description:
          "Pre-MEA verification of original Indian degree and consolidated transcripts by State Higher Education HRD (or SDM where accepted).",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description:
          "Official QR-coded MEA Hague Apostille sticker affixed to the original certificate. No Austrian Embassy stamp is needed.",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Court-Certified German Translation (Gerichtsdolmetscher)",
        description:
          "German translation performed AFTER the MEA Apostille is applied so the Apostille stamp itself is also translated for Austrian universities / Nostrifizierung.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Austria accepts Indian MEA Hague Apostille stickers directly; Austrian Embassy legalization is not required.",
      "APS Certificate is NOT universally mandatory for Austria (only requested by select Austrian universities).",
    ],
    itemsRequiringConfirmation: [
      "Confirm with your Austrian university whether Nostrifizierung (degree recognition) or VFS competence check (applicable to select programs from Winter 2026/27) is needed.",
    ],
    translationRequirement: {
      required: true,
      details:
        "Austrian universities and residence offices require German translation by a court-certified translator (Gerichtsdolmetscher), prepared AFTER the MEA Apostille sticker is affixed.",
    },
    specialCountryRequirements: [
      "Unlike Germany, Austria fully accepts Indian MEA Apostille stickers—no Austrian Embassy attestation is required.",
      "Always complete MEA Apostille FIRST before German translation.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD often required for University/DOV, or Delhi SDM where accepted)",
    requiredSupportingDocuments: [
      "Original Bachelor's / Master's Degree Certificate (clean un-laminated reverse side for official stamps/stickers)",
      "All Semester / Consolidated Marksheets Copy",
      "Applicant Passport Copy (Front & Back pages)",
      "University Admission Offer / Employer Verification Note (to confirm State HRD vs. Delhi SDM)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Austria)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "austria__personal__birth-certificate",
    destinationCountry: "Austria",
    countryCode: "AT",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Austria is a 1961 Hague Apostille Convention member with India. Indian Birth, Marriage, and PCC certificates require an MEA Apostille sticker (NO Austrian Embassy stamp) plus Court-Certified German Translation (Gerichtsdolmetscher).",
    documentCategory: "personal",
    documentType: "Birth Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route (Notary + SDM / State Home Dept → MEA Apostille → Gerichtsdolmetscher Translation)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & State Home Department / Delhi SDM",
        description:
          "Pre-MEA authentication of fresh original municipal Birth/Marriage Certificate or Police Clearance Certificate (PCC).",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description:
          "MEA Hague Apostille sticker affixed to the original document (no Austrian Embassy legalization required).",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Court-Certified German Translation (Gerichtsdolmetscher)",
        description:
          "German translation completed AFTER the MEA Apostille sticker is affixed.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Austria accepts Indian MEA Hague Apostille stickers directly for civil status records and PCCs.",
      "PCC must be issued within 6 months of Austrian visa/residence application; older Birth/Marriage certificates may require fresh reissue.",
    ],
    itemsRequiringConfirmation: [
      "Verify document freshness (PCC within 6 months) before booking your Austrian residence permit / Visa D appointment.",
    ],
    translationRequirement: {
      required: true,
      details:
        "Court-certified German translation (Gerichtsdolmetscher) performed AFTER the MEA Apostille sticker is affixed.",
    },
    specialCountryRequirements: [
      "PCC must be issued within 6 months of visa filing; complete MEA Apostille before German translation.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State Home Dept / GAD or Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Municipal Corporation / Sub-Registrar Birth Certificate (un-laminated reverse)",
      "Child & Both Parents Passport Copies (Front & Back pages)",
      "Official English Translation (if issued solely in a regional Indian language)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Austria)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "kingdom-of-saudi-arabia-ksa__personal__marriage-certificate",
    destinationCountry: "Kingdom of Saudi Arabia (KSA)",
    countryCode: "SA",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "IMPORTANT CONSULAR NOTICE: Although Saudi Arabia acceded to the Hague Apostille Convention effective December 7, 2022 (with no HCCH Article 12 objection from India), in practice Saudi family residence (Iqama), court, and Embassy workflows still require full Embassy Legalization & Saudi MOFA ratification for Indian personal documents (Marriage, Birth, PCC, Wakala).",
    documentCategory: "personal",
    documentType: "Marriage Certificate",
    authenticationRouteTitle:
      "NO Indian MEA Apostille — Full Saudi Embassy & MOFA Legalization (State Home Dept → MEA → Saudi Embassy → Saudi MOFA)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & State Home Department (India)",
        description:
          "Pre-authentication of original Marriage Certificate, Birth Certificate, PCC, or Legal Heirship document by the issuing State Home Department.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "MEA Attestation (Ministry of External Affairs, New Delhi)",
        description:
          "Official MEA Normal Attestation stamp (NOT an Apostille sticker).",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Royal Embassy of Saudi Arabia Legalization (New Delhi)",
        description:
          "Consular legalization stamp by the Royal Embassy of Saudi Arabia in New Delhi (with certified Arabic translation for Wakala / Legal Heir / court filings).",
        isMandatory: true,
      },
      {
        stepNumber: 4,
        authority: "Saudi MOFA Ratification (Kingdom of Saudi Arabia)",
        description:
          "Final Ministry of Foreign Affairs ratification inside Saudi Arabia (official fee: SAR 30 per attestation, approx. ₹650–700; 5–10 working days).",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Although Saudi Arabia is a Hague member (effective Dec 7, 2022, with no HCCH Article 12 objection from India), Saudi family visa, court, and Embassy workflows still require full consular legalization rather than an Indian MEA Apostille.",
      "Personal documents require State Home Department verification, MEA Normal Attestation, Royal Saudi Embassy legalization, and Saudi MOFA ratification (SAR 30 official fee).",
    ],
    itemsRequiringConfirmation: [
      "Ensure names on Marriage/Birth Certificates match both passports identically before State Home & Saudi Embassy submission.",
      "Confirm whether certified Arabic translation is needed alongside your family residence (Istiqdam) or Wakala filing.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Certified Arabic translation is mandatory for Wakala (POA), Legal Heirship (Warisana), and Saudi court/ministry filings, and often requested for family Iqama.",
    },
    specialCountryRequirements: [
      "Official Saudi MOFA ratification fee is SAR 30 per attestation (approx. ₹650–700), taking 5–10 working days in Saudi Arabia after Indian-side legalization.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State Home Dept / GAD or Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Government / Sub-Registrar Marriage Certificate (un-laminated reverse; religious certificates must be registered first)",
      "Clear Passport Copies of Both Husband and Wife (Front & Back pages)",
      "Exact Name-Match Verification across Certificate and Passports",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/saudi-arabia-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "Saudi Ministry of Foreign Affairs (MOFA) — Attestation Services",
        url: "https://www.mofa.gov.sa/en",
        authorityType: "EMBASSY_CONSULATE",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "kingdom-of-saudi-arabia-ksa__commercial__commercial-invoice-certificate-of-origin",
    destinationCountry: "Kingdom of Saudi Arabia (KSA)",
    countryCode: "SA",
    isHagueConventionApplicable: false,
    treatyStatusNote:
      "IMPORTANT CONSULAR NOTICE: Although Saudi Arabia acceded to the Hague Convention effective December 7, 2022 (with no HCCH Article 12 objection from India), in practice Saudi commercial ministries, Chambers, and the Royal Saudi Embassy New Delhi still require full consular legalization rather than an Indian MEA Apostille. Commercial invoices, Certificates of Origin, and Corporate POAs require Chamber of Commerce → MEA Normal Attestation → Royal Saudi Embassy → Saudi MOFA.",
    documentCategory: "commercial",
    documentType: "Commercial Invoice / Certificate of Origin",
    authenticationRouteTitle:
      "NO Indian MEA Apostille — Commercial Saudi Embassy & MOFA Legalization (Chamber → MEA → Saudi Embassy → Saudi MOFA)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Recognized Chamber of Commerce (India)",
        description:
          "Commercial endorsement of export invoices, Certificates of Origin, Agency Agreements, or Corporate POAs.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "MEA Attestation (Ministry of External Affairs, New Delhi)",
        description:
          "Official MEA Normal Attestation stamp authenticating the Indian Chamber seal (NOT an Apostille sticker).",
        isMandatory: true,
      },
      {
        stepNumber: 3,
        authority: "Royal Embassy of Saudi Arabia Legalization (New Delhi)",
        description:
          "Consular legalization by the Royal Embassy of Saudi Arabia in New Delhi (with certified Arabic translation where required).",
        isMandatory: true,
      },
      {
        stepNumber: 4,
        authority: "Saudi MOFA Ratification (Kingdom of Saudi Arabia)",
        description:
          "Final ratification by Saudi MOFA inside the Kingdom (official fee: SAR 30 per attestation; 5–10 working days).",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Indian commercial documents for Saudi Arabia require Chamber of Commerce, MEA Normal Attestation, Royal Saudi Embassy legalization, and Saudi MOFA ratification.",
    ],
    itemsRequiringConfirmation: [
      "Verify whether your Saudi buyer or Saudi Chamber requires bilingual English-Arabic drafting for Corporate POA or Agency Agreements.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Certified Arabic translation is required for corporate POAs (Wakala), commercial agency agreements, and Saudi ministry filings.",
    },
    specialCountryRequirements: [
      "Official Saudi MOFA ratification fee is SAR 30 per attestation (approx. ₹650–700), plus applicable Indian Chamber, MEA, and Royal Saudi Embassy commercial fees.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Accredited Chamber of Commerce + MEA New Delhi)",
    requiredSupportingDocuments: [
      "Original Commercial Invoice / Certificate of Origin printed on official Indian company letterhead with seal & signature",
      "Company Covering Letter addressed to Chamber of Commerce / MEA / Embassy",
      "Authorized Signatory Passport / PAN Copy & Company Certificate of Incorporation (COI) Copy",
      "GST Registration / IEC Certificate Copy (for export invoices & trade filings)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/countries/saudi-arabia-attestation",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "Saudi Ministry of Foreign Affairs (MOFA) — Attestation Services",
        url: "https://www.mofa.gov.sa/en",
        authorityType: "EMBASSY_CONSULATE",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "netherlands__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Netherlands",
    countryCode: "NL",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "The Netherlands and India are both contracting states to the 1961 Hague Apostille Convention. Indian civil and educational documents require an MEA Hague Apostille sticker (plus Nuffic / IDW evaluation where needed for EU Blue Card or skilled migrant visas).",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route (Notary → SDM / State HRD → MEA Apostille Sticker + Nuffic IDW Check)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & Delhi SDM / State HRD",
        description: "Pre-MEA authentication of original degree or civil certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description: "MEA Hague Apostille sticker accepted directly by Dutch IND and Gemeente (municipality) offices.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "The Netherlands accepts Indian MEA Hague Apostille stickers directly with no Dutch Embassy legalization required.",
    ],
    itemsRequiringConfirmation: [
      "For IND municipal registration (BRP), confirm that Indian Birth and Marriage Certificates carry an MEA Hague Apostille.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "English documents are accepted by Dutch IND and Gemeente offices; regional-language Indian documents require certified English or Dutch translation.",
    },
    specialCountryRequirements: [
      "Nuffic (IDW) diploma evaluation may be required for EU Blue Card or regulated professions in the Netherlands.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD or Fast-Track Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Bachelor's / Master's Degree Certificate (clean un-laminated reverse side for official stamps/stickers)",
      "All Semester / Consolidated Marksheets Copy",
      "Applicant Passport Copy (Front & Back pages)",
      "University Admission Offer / Employer Verification Note (to confirm State HRD vs. Delhi SDM)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Netherlands)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "australia__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Australia",
    countryCode: "AU",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Australia and India are both contracting states to the 1961 Hague Apostille Convention. Indian public documents require an MEA Hague Apostille sticker (no Australian High Commission legalization needed).",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route (Notary → SDM / State HRD → MEA Apostille Sticker + Skills Assessment Note)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & Delhi SDM / State HRD",
        description: "Preliminary authentication of original Indian degree, marriage, or birth certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description: "Official MEA Hague Apostille sticker accepted directly across Australia.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Australia accepts Indian MEA Hague Apostille stickers directly under the 1961 Hague Convention.",
    ],
    itemsRequiringConfirmation: [
      "For Australian PR (Subclass 189/190/491), confirm your relevant skills assessment body (VETASSESS, ACS, Engineers Australia, ANMAC) checklist.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "English documents do not need translation; any Indian regional-language document requires certified English translation (or NAATI where requested in Australia).",
    },
    specialCountryRequirements: [
      "Skills assessment from VETASSESS, ACS, Engineers Australia, or relevant authority applies for Australian skilled PR visas.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD or Fast-Track Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Bachelor's / Master's Degree Certificate (clean un-laminated reverse side for official stamps/stickers)",
      "All Semester / Consolidated Marksheets Copy",
      "Applicant Passport Copy (Front & Back pages)",
      "University Admission Offer / Employer Verification Note (to confirm State HRD vs. Delhi SDM)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Australia)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "poland__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Poland",
    countryCode: "PL",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Poland and India are both contracting states to the 1961 Hague Apostille Convention. Polish universities and VFS Poland require an MEA Hague Apostille sticker (frequently preceded by State HRD or SDM) plus NAWA recognition where applicable.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route (State HRD / SDM → MEA Apostille Sticker + NAWA / Polish Translation Check)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "State HRD Department or Delhi SDM",
        description: "State HRD (often requested by Polish universities/NAWA) or Delhi SDM authentication.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description: "MEA Hague Apostille sticker affixed to the original Degree / Class 12th Certificate.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Poland accepts Indian MEA Hague Apostille stickers directly; Polish Embassy legalization is not required.",
    ],
    itemsRequiringConfirmation: [
      "Check whether your Polish university requires State HRD prior to MEA Apostille and a NAWA Recognition Statement.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "English documents are often accepted for English-taught programs; Polish civil offices require sworn Polish translation (Tłumacz Przysięgły).",
    },
    specialCountryRequirements: [
      "Confirm NAWA recognition and State HRD requirements with your Polish university before VFS submission.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD often required for University/DOV, or Delhi SDM where accepted)",
    requiredSupportingDocuments: [
      "Original Bachelor's / Master's Degree Certificate (clean un-laminated reverse side for official stamps/stickers)",
      "All Semester / Consolidated Marksheets Copy",
      "Applicant Passport Copy (Front & Back pages)",
      "University Admission Offer / Employer Verification Note (to confirm State HRD vs. Delhi SDM)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Poland)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "new-zealand__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "New Zealand",
    countryCode: "NZ",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "New Zealand and India are both contracting states to the 1961 Hague Apostille Convention. Indian public documents use the MEA Hague Apostille route (plus NZQA IQA where required for skilled migration).",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route (Notary → SDM / State HRD → MEA Apostille Sticker + NZQA IQA Note)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & Delhi SDM / State HRD",
        description: "Pre-MEA authentication of original Indian degree or civil certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description: "Official MEA Hague Apostille sticker accepted directly in New Zealand.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "New Zealand accepts Indian MEA Hague Apostille stickers directly under the 1961 Hague Convention.",
    ],
    itemsRequiringConfirmation: [
      "Verify whether your New Zealand visa requires an NZQA International Qualification Assessment (IQA).",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Certified English translations are mandatory for any non-English Indian certificates.",
    },
    specialCountryRequirements: [
      "NZQA International Qualification Assessment (IQA) applies to non-exempt Indian degrees for skilled migration.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD or Fast-Track Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Bachelor's / Master's Degree Certificate (clean un-laminated reverse side for official stamps/stickers)",
      "All Semester / Consolidated Marksheets Copy",
      "Applicant Passport Copy (Front & Back pages)",
      "University Admission Offer / Employer Verification Note (to confirm State HRD vs. Delhi SDM)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (New Zealand)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "ireland__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Ireland",
    countryCode: "IE",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Ireland and India are both contracting states to the 1961 Hague Apostille Convention. Indian degrees, PCCs, and civil certificates are legalized via an MEA Hague Apostille sticker.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route (Notary → SDM / State HRD → MEA Apostille Sticker)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & Delhi SDM / State HRD",
        description: "Pre-MEA verification of original Indian certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description: "Official MEA Hague Apostille sticker (no Irish Embassy legalization needed).",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Ireland accepts Indian MEA Hague Apostille stickers directly under the 1961 Hague Convention.",
    ],
    itemsRequiringConfirmation: [
      "For healthcare/nursing roles in Ireland, verify NMBI / IMC registration requirements alongside Apostilled certificates.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "English certificates require no translation; regional-language Indian certificates need certified English translation.",
    },
    specialCountryRequirements: [
      "NARIC Ireland comparability statements may be requested for certain academic or employment filings.",
    ],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD or Fast-Track Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Bachelor's / Master's Degree Certificate (clean un-laminated reverse side for official stamps/stickers)",
      "All Semester / Consolidated Marksheets Copy",
      "Applicant Passport Copy (Front & Back pages)",
      "University Admission Offer / Employer Verification Note (to confirm State HRD vs. Delhi SDM)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Ireland)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "bahrain__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Bahrain",
    countryCode: "BH",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Bahrain is a 1961 Hague Apostille Convention member (since December 2013). Indian educational and personal certificates are authenticated via an MEA Hague Apostille sticker.",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route (Notary → SDM / State HRD → MEA Apostille Sticker)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & Delhi SDM / State HRD",
        description: "Pre-MEA verification of original Indian certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description: "Official MEA Hague Apostille sticker accepted in Bahrain (no Bahrain Embassy stamp required for standard public docs).",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Bahrain accepts Indian MEA Hague Apostille stickers directly under the 1961 Hague Convention.",
    ],
    itemsRequiringConfirmation: [
      "Confirm whether your Bahraini employer or LMRA requires Bahrain MOFA counter-endorsement upon arrival.",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "English documents are widely accepted; Arabic translation may be requested for specific court or civil filings in Bahrain.",
    },
    specialCountryRequirements: [],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD or Fast-Track Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Bachelor's / Master's Degree Certificate (clean un-laminated reverse side for official stamps/stickers)",
      "All Semester / Consolidated Marksheets Copy",
      "Applicant Passport Copy (Front & Back pages)",
      "University Admission Offer / Employer Verification Note (to confirm State HRD vs. Delhi SDM)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Bahrain)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
  {
    id: "japan__educational__bachelor-s-master-s-degree-certificate",
    destinationCountry: "Japan",
    countryCode: "JP",
    isHagueConventionApplicable: true,
    treatyStatusNote:
      "Japan and India are both contracting states to the 1961 Hague Apostille Convention. Indian degrees, birth, and marriage certificates require an MEA Hague Apostille sticker (no Japanese Embassy legalization needed).",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    authenticationRouteTitle:
      "Hague Apostille Route (Notary → SDM / State HRD → MEA Apostille Sticker + Japanese Translation Check)",
    stepByStepSequence: [
      {
        stepNumber: 1,
        authority: "Notary Public & Delhi SDM / State HRD",
        description: "Preliminary authentication of original Indian degree or civil certificate.",
        isMandatory: true,
      },
      {
        stepNumber: 2,
        authority: "Ministry of External Affairs (MEA), India — Hague Apostille",
        description: "Official MEA Hague Apostille sticker accepted directly by Japanese immigration (ISA) and employers.",
        isMandatory: true,
      },
    ],
    verifiedStatutoryRules: [
      "Japan accepts Indian MEA Hague Apostille stickers directly under the 1961 Hague Convention.",
    ],
    itemsRequiringConfirmation: [
      "Confirm with your Japanese sponsoring employer or municipal office whether a Japanese translation is required for your Certificate of Eligibility (CoE).",
    ],
    translationRequirement: {
      required: "conditional",
      details:
        "Certified Japanese translation may be required for municipal marriage/birth filings and select CoE applications.",
    },
    specialCountryRequirements: [],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-19",
    issuingState: "All 36 Indian States & UTs (Issuing-State HRD or Fast-Track Delhi SDM)",
    requiredSupportingDocuments: [
      "Original Bachelor's / Master's Degree Certificate (clean un-laminated reverse side for official stamps/stickers)",
      "All Semester / Consolidated Marksheets Copy",
      "Applicant Passport Copy (Front & Back pages)",
      "University Admission Offer / Employer Verification Note (to confirm State HRD vs. Delhi SDM)",
    ],
    nextReviewDate: "2027-05-29",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage: "/services/degree-certificate-apostille",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH — 1961 Apostille Convention Status Table (Japan)",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
    ],
    researchMetadata: {
      modelUsed: "curated_official_seed",
      groundedSearchUsed: false,
      confidenceScore: "high",
      researchedAt: "2026-11-19T00:00:00Z",
    },
  },
];

export const PRIORITY_RESEARCH_QUEUE: PriorityResearchQueueItem[] = [
  {
    id: "queue-uae-pcc",
    priorityTier: 1,
    destinationGroup: "GCC & Middle East",
    destinationCountry: "United Arab Emirates (UAE)",
    documentCategory: "personal",
    documentType: "Police Clearance Certificate (PCC)",
    rationale:
      "High-volume UAE employment & Golden Visa requirement for Indian residents.",
  },
  {
    id: "queue-ksa-marriage",
    priorityTier: 1,
    destinationGroup: "GCC & Middle East",
    destinationCountry: "Kingdom of Saudi Arabia (KSA)",
    documentCategory: "personal",
    documentType: "Marriage Certificate",
    rationale:
      "Saudi Family Joining / Iqama Dependent Visa requirement under full Saudi Embassy & MOFA legalization.",
  },
  {
    id: "queue-qatar-marriage",
    priorityTier: 1,
    destinationGroup: "GCC & Middle East",
    destinationCountry: "Qatar",
    documentCategory: "personal",
    documentType: "Marriage Certificate",
    rationale: "Qatar family residency sponsorship via bilateral embassy route.",
  },
  {
    id: "queue-germany-marriage",
    priorityTier: 2,
    destinationGroup: "European Union (Art. 12 Exception — Non-Apostille)",
    destinationCountry: "Germany",
    documentCategory: "personal",
    documentType: "Marriage Certificate",
    rationale:
      "German Family Reunion (Ehegattennachzug) visa requirement for Indian spouses (Urkundenüberprüfung + Sworn German Translation).",
  },
  {
    id: "queue-netherlands-degree",
    priorityTier: 2,
    destinationGroup: "European Union (Hague)",
    destinationCountry: "Netherlands",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    rationale:
      "Highly Skilled Migrant (IND) & Dutch university admission route.",
  },
  {
    id: "queue-vietnam-degree",
    priorityTier: 3,
    destinationGroup: "Asia-Pacific (Hague)",
    destinationCountry: "Vietnam",
    documentCategory: "educational",
    documentType: "Bachelor's / Master's Degree Certificate",
    rationale:
      "Vietnam Work Permit MEA Hague Apostille route (effective September 11, 2026).",
  },
];
