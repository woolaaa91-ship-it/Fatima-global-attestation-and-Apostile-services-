export type CalculatorCountryGroup =
  | "Hague Apostille"
  | "Gulf Embassy & MOFA"
  | "Special Treaty / Non-Hague";

export type CalculatorDocType =
  | "degree"
  | "personal"
  | "pcc"
  | "commercial_export"
  | "commercial_legal";

export type CalculatorPreAuthRoute =
  | "sdm"
  | "hrd"
  | "chamber"
  | "rpo_direct"
  | "aps_direct"
  | "germany_civil";

export type CalculatorPickupZone = "delhi_ncr" | "pan_india" | "nri_abroad";

export interface CalculatorQuickPreset {
  id: string;
  label: string;
  sublabel: string;
  countryId: string;
  docType: CalculatorDocType;
  requestedPreAuth: "sdm" | "hrd";
  pickupZone: CalculatorPickupZone;
  needsTranslation: boolean;
}

export interface CalculatorCountryOption {
  id: string;
  name: string;
  shortName: string;
  group: CalculatorCountryGroup;
  treatyType:
    | "hague"
    | "embassy"
    | "germany_art12"
    | "china_art12"
    | "saudi_bilateral";
  mandatoryHrdForDegree: boolean;
  embassyMinDays: number;
  embassyMaxDays: number;
  embassyPersonalMinDays?: number;
  embassyPersonalMaxDays?: number;
  embassyEduFee: string;
  embassyEduDetail: string;
  embassyPersonalFee?: string;
  embassyPersonalDetail?: string;
  embassyCommercialExportFee: string;
  embassyCommercialExportDetail: string;
  embassyCommercialLegalFee: string;
  embassyCommercialLegalDetail: string;
  translationNote: string;
  countryGuideHref: string;
  specialAlert?: string;
  isoCode?: string;
  aliases?: string[];
}

export interface CalculatorDocOption {
  id: CalculatorDocType;
  label: string;
  shortLabel: string;
  examples: string;
}

export interface CalculatorPickupOption {
  id: CalculatorPickupZone;
  label: string;
  sublabel: string;
  minTransitDays: number;
  maxTransitDays: number;
  logisticsSummary: string;
}

export interface CalculatorTimelineStage {
  stageNumber: number;
  title: string;
  authority: string;
  minDays: number;
  maxDays: number;
  daysLabel: string;
  officialFeeHeadline: string;
  officialFeeDetail: string;
}

export interface CalculatorEstimateResult {
  country: CalculatorCountryOption;
  docOption: CalculatorDocOption;
  pickupOption: CalculatorPickupOption;
  effectiveRoute: CalculatorPreAuthRoute;
  routeWasLocked: boolean;
  routeLockReason: string | null;
  routeBadgeLabel: string;
  routeTone: "teal" | "amber" | "navy";
  totalMinDays: number;
  totalMaxDays: number;
  customTimelineHeadline?: string;
  readyDateRangeLabel: string;
  readyMinDateIso: string;
  readyMaxDateIso: string;
  meaGovernmentFeeHeadline: string;
  meaGovernmentFeeDetail: string;
  preAuthFeeHeadline: string;
  preAuthFeeDetail: string;
  embassyMofaFeeHeadline: string;
  embassyMofaFeeDetail: string;
  stages: CalculatorTimelineStage[];
  importantAlerts: string[];
  recommendedGuideHref: string;
  recommendedGuideLabel: string;
  whatsappMessage: string;
  copyableSummary: string;
}

export const CALCULATOR_QUICK_PRESETS: CalculatorQuickPreset[] = [
  {
    id: "uae-job-degree",
    label: "UAE Job Degree",
    sublabel: "SDM + MEA + UAE MOFA",
    countryId: "uae",
    docType: "degree",
    requestedPreAuth: "sdm",
    pickupZone: "delhi_ncr",
    needsTranslation: false,
  },
  {
    id: "saudi-work-nurse",
    label: "Saudi Work / Nurse",
    sublabel: "Mandatory HRD + SACM",
    countryId: "saudi",
    docType: "degree",
    requestedPreAuth: "hrd",
    pickupZone: "pan_india",
    needsTranslation: true,
  },
  {
    id: "italy-study",
    label: "Italy Study (DOV)",
    sublabel: "State HRD + Apostille",
    countryId: "italy",
    docType: "degree",
    requestedPreAuth: "hrd",
    pickupZone: "delhi_ncr",
    needsTranslation: true,
  },
  {
    id: "qatar-degree",
    label: "Qatar Work Degree",
    sublabel: "Mandatory HRD + 3-Doc",
    countryId: "qatar",
    docType: "degree",
    requestedPreAuth: "hrd",
    pickupZone: "pan_india",
    needsTranslation: false,
  },
  {
    id: "uk-fast-apostille",
    label: "UK / EU Apostille",
    sublabel: "Fast SDM + MEA ₹50",
    countryId: "uk",
    docType: "degree",
    requestedPreAuth: "sdm",
    pickupZone: "delhi_ncr",
    needsTranslation: false,
  },
  {
    id: "germany-aps-check",
    label: "Germany (Art. 12)",
    sublabel: "No Indian Apostille",
    countryId: "germany",
    docType: "degree",
    requestedPreAuth: "sdm",
    pickupZone: "pan_india",
    needsTranslation: true,
  },
];

export const CALCULATOR_COUNTRIES: CalculatorCountryOption[] = [
  // Gulf Non-Hague & Bilateral Embassy (Highest Indian Search Volume)
  {
    id: "uae",
    name: "United Arab Emirates (UAE)",
    shortName: "UAE",
    group: "Gulf Embassy & MOFA",
    treatyType: "embassy",
    mandatoryHrdForDegree: false,
    embassyMinDays: 3,
    embassyMaxDays: 6,
    embassyEduFee: "AED 150 Embassy + AED 150 MOFA",
    embassyEduDetail:
      "Official UAE Embassy New Delhi (AED 150) + UAE MOFA (AED 150) statutory fee per educational/personal document.",
    embassyCommercialExportFee: "AED 150 (UAE eDAS)",
    embassyCommercialExportDetail:
      "Standard UAE export trade documents (Commercial Invoice / COO) processed via UAE eDAS carry an official AED 150 fee.",
    embassyCommercialLegalFee: "AED 2,000 Mission + AED 150 MOFA (Two-in-One)",
    embassyCommercialLegalDetail:
      "Corporate legal instruments (Commercial POA, MOA, Board Resolution) carry AED 2,000 UAE Embassy + AED 150 UAE MOFA in the Two-in-One bundle (AED 2,150 total; standalone UAE MOFA commercial fee is AED 2,000 if not bundled).",
    translationNote:
      "English originals are accepted for UAE Embassy & MOFA; Arabic legal translation is only needed if requested by a UAE court or local authority.",
    countryGuideHref: "/countries/uae-mofa-attestation",
    specialAlert:
      "UAE is Non-Hague — never apply an Indian MEA Apostille sticker. Delhi SDM is accepted for most UAE work & family visas unless your employer specifically mandates State HRD.",
  },
  {
    id: "saudi",
    name: "Saudi Arabia (KSA)",
    shortName: "Saudi Arabia",
    group: "Gulf Embassy & MOFA",
    treatyType: "saudi_bilateral",
    mandatoryHrdForDegree: true,
    embassyMinDays: 6,
    embassyMaxDays: 12,
    embassyPersonalMinDays: 4,
    embassyPersonalMaxDays: 8,
    embassyEduFee: "SACM + Embassy + SAR 30 MOFA",
    embassyEduDetail:
      "Includes Saudi Cultural Attaché (SACM) academic verification, Royal Saudi Embassy legalization & Saudi MOFA (SAR 30).",
    embassyPersonalFee: "Royal Saudi Embassy + SAR 30 MOFA",
    embassyPersonalDetail:
      "Personal & civil records (Marriage, Birth, PCC) bypass SACM and undergo MEA Normal + Royal Saudi Embassy + Saudi MOFA (SAR 30).",
    embassyCommercialExportFee: "Official Saudi Consular Schedule",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal + Royal Saudi Embassy commercial legalization.",
    embassyCommercialLegalFee: "Official Saudi Consular Schedule",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal + Royal Saudi Embassy commercial/wakala legalization.",
    translationNote:
      "Arabic translation is commonly required alongside English originals for Saudi Embassy and MOFA submission.",
    countryGuideHref: "/countries/saudi-arabia-attestation",
    specialAlert:
      "Although Saudi Arabia joined the Hague Convention in Dec 2022 (with no HCCH Article 12 objection from India), Saudi work/family visas and Cultural Attaché (SACM/Mosadaqa) still require full Embassy & MOFA legalization—not an Indian MEA Apostille. For Indian degrees, Issuing-State HRD + SACM verification + regular (non-distance) study proof + Saudi job offer letter are mandatory.",
  },
  {
    id: "qatar",
    name: "Qatar (Doha)",
    shortName: "Qatar",
    group: "Gulf Embassy & MOFA",
    treatyType: "embassy",
    mandatoryHrdForDegree: true,
    embassyMinDays: 4,
    embassyMaxDays: 8,
    embassyEduFee: "Qatar Embassy + QAR 100–150 MOFA",
    embassyEduDetail:
      "Official Embassy of Qatar New Delhi stamping plus Qatar MOFA (Doha) statutory fee (QAR 100–150).",
    embassyCommercialExportFee: "Official Qatar Consular + MOFA Rate",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal + Qatar Embassy New Delhi commercial legalization.",
    embassyCommercialLegalFee: "Official Qatar Consular + MOFA Rate",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal + Qatar Embassy New Delhi + Qatar MOFA.",
    translationNote:
      "English documents are accepted at Qatar Embassy New Delhi; Arabic translation may be requested in Doha.",
    countryGuideHref: "/countries/qatar-attestation",
    specialAlert:
      "Qatar Embassy strictly enforces the 3-Document Educational Rule: Original Degree + Final/Consolidated Marksheets + Original University Bonafide Letter confirming full-time regular study (Issuing-State HRD mandatory; Delhi SDM is NOT accepted for Qatar degrees).",
  },
  {
    id: "kuwait",
    name: "Kuwait",
    shortName: "Kuwait",
    group: "Gulf Embassy & MOFA",
    treatyType: "embassy",
    mandatoryHrdForDegree: true,
    embassyMinDays: 4,
    embassyMaxDays: 8,
    embassyEduFee: "Kuwait Embassy + KWD 5–20 MOFA",
    embassyEduDetail:
      "Official Kuwait Embassy New Delhi consular legalization plus Kuwait MOFA fee (KWD 5–20).",
    embassyCommercialExportFee: "Official Kuwait Consular Rate",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal + Embassy of Kuwait New Delhi commercial stamping.",
    embassyCommercialLegalFee: "Official Kuwait Consular Rate",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal + Embassy of Kuwait New Delhi + Kuwait MOFA.",
    translationNote:
      "English documents are accepted at Kuwait Embassy New Delhi; certified Arabic translation is used when needed in Kuwait.",
    countryGuideHref: "/countries/kuwait-attestation",
    specialAlert:
      "Kuwait is Non-Hague — MEA Normal Attestation + Kuwait Embassy New Delhi is mandatory. Issuing-State HRD is strictly required for educational degrees (Delhi SDM is rejected), and for Kuwait work visas check RPO PCC + Wafid/GAMCA medical stamping.",
  },

  // Hague Apostille Countries (125+ Active Partners)
  {
    id: "italy",
    name: "Italy",
    shortName: "Italy",
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "MEA Hague Apostille QR sticker is final legalization for Italy. For DOV / CIMEA student files, Italian translation after Apostille is commonly required.",
    embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Hague Apostille is directly recognized in Italy.",
    embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is directly recognized in Italy.",
    translationNote:
      "Italy DOV, regional scholarships, and family visas usually require certified Italian translation AFTER the MEA Apostille sticker.",
    countryGuideHref: "/countries/italy-attestation",
    specialAlert:
      "Applying for Italian University DOV / CIMEA? Check if your specific Italian Consulate (Delhi/Mumbai/Kolkata) requires Issuing-State HRD before Apostille.",
  },
  {
    id: "uk",
    name: "United Kingdom (UK)",
    shortName: "UK",
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "MEA Hague Apostille QR sticker is directly accepted across England, Scotland, Wales & Northern Ireland.",
    embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Hague Apostille is final legalization for the UK.",
    embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is final legalization for the UK.",
    translationNote:
      "English originals need no translation; regional-language Indian certificates need certified English translation before MEA.",
    countryGuideHref: "/countries/uk-attestation",
  },
  {
    id: "usa",
    name: "United States (USA)",
    shortName: "USA",
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "MEA Hague Apostille QR sticker is recognized across all 50 US states without US Embassy legalization.",
    embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Hague Apostille is final legalization for the USA.",
    embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is final legalization for the USA.",
    translationNote:
      "English originals need no translation; non-English civil certificates require certified English translation.",
    countryGuideHref: "/countries/usa-attestation",
  },
  {
    id: "canada",
    name: "Canada (Hague since Jan 2024)",
    shortName: "Canada",
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "Canada joined the 1961 Hague Apostille Convention on January 11, 2024. Indian MEA Apostille replaces Canadian Embassy legalization.",
    embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Hague Apostille is directly valid in Canada.",
    embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is directly valid in Canada.",
    translationNote:
      "English or French documents are accepted; regional Indian languages require certified English/French translation.",
    countryGuideHref: "/countries/canada-attestation",
    specialAlert:
      "Applying for Canada Express Entry PR via WES/IQAS? ECA bodies usually require university-sealed transcripts sent directly — confirm whether you actually need an MEA Apostille before paying.",
  },
  {
    id: "australia",
    name: "Australia",
    shortName: "Australia",
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "MEA Hague Apostille is directly accepted by Australian immigration, universities & legal bodies.",
    embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Hague Apostille is final legalization for Australia.",
    embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is final legalization for Australia.",
    translationNote:
      "English originals need no translation; regional Indian documents require NAATI or certified English translation.",
    countryGuideHref: "/countries/australia-attestation",
  },
  {
    id: "oman",
    name: "Oman (Hague Member)",
    shortName: "Oman",
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "Oman is an active Hague Apostille member with India for Personal & Educational documents. Indian MEA Apostille eliminates routine Oman Embassy stamping.",
    embassyCommercialExportFee: "Official Embassy of Oman Commercial Rate + Oman MOFA",
    embassyCommercialExportDetail:
      "Under HCCH Art. 1(3) / Oman customs rules, Commercial Invoices & Certificates of Origin are excluded from Apostille and require Chamber of Commerce → MEA Normal Attestation → Embassy of Oman (New Delhi) → Oman MOFA.",
    embassyCommercialLegalFee: "₹0 (Hague Apostille) or Oman Embassy if requested",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is accepted for most corporate legal records; confirm whether the Omani bank or ministry requests Embassy stamping.",
    translationNote:
      "English apostilled documents are widely accepted in Oman; Arabic translation is only needed if requested by a local ministry.",
    countryGuideHref: "/countries/oman-attestation",
  },
  {
    id: "bahrain",
    name: "Bahrain (Hague Member)",
    shortName: "Bahrain",
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "Bahrain is an active Hague Apostille member (since Dec 2013). MEA Apostille sticker is directly valid without Bahrain Embassy legalization.",
    embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Hague Apostille is accepted in Bahrain.",
    embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is accepted in Bahrain.",
    translationNote:
      "English apostilled documents are accepted for LMRA work & family permits.",
    countryGuideHref: "/countries/bahrain-attestation",
  },
  {
    id: "vietnam",
    name: "Vietnam (Hague since Sept 2026)",
    shortName: "Vietnam",
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "Vietnam officially entered the 1961 Hague Apostille Convention on September 11, 2026 (no India objection). Indian MEA Apostille replaces Vietnam Embassy legalization.",
    embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Hague Apostille is directly valid for Vietnam.",
    embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is directly valid for Vietnam.",
    translationNote:
      "Vietnam DOLISA work permits typically require Vietnamese translation & notarization alongside your apostilled original.",
    countryGuideHref: "/visa-checklist/vietnam-work-visa",
    specialAlert:
      "Updated Rule: Effective September 11, 2026, Vietnam accepts Indian MEA Hague Apostille stickers — you no longer need Vietnam Embassy legalization in New Delhi.",
  },
  {
    id: "france",
    name: "France",
    shortName: "France",
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "MEA Hague Apostille is final legalization for France (birth, marriage, degree & PCC).",
    embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Hague Apostille is recognized in France.",
    embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is recognized in France.",
    translationNote:
      "French prefectures and CAF often require sworn French translation AFTER MEA Apostille.",
    countryGuideHref: "/countries/france-attestation",
  },
  {
    id: "netherlands",
    name: "Netherlands",
    shortName: "Netherlands",
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "MEA Hague Apostille is directly accepted by Dutch Gemeente municipalities & IND.",
    embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Hague Apostille is valid in the Netherlands.",
    embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is valid in the Netherlands.",
    translationNote:
      "English apostilled birth & marriage certificates are accepted by most Dutch municipalities (BRP registration).",
    countryGuideHref: "/countries/netherlands-attestation",
  },
  {
    id: "spain",
    name: "Spain",
    shortName: "Spain",
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "MEA Hague Apostille is accepted across Spain for work, student, Digital Nomad & family visas.",
    embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Hague Apostille is valid in Spain.",
    embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is valid in Spain.",
    translationNote:
      "Spanish visa & homologation files require Traductor Jurado (sworn Spanish translation) AFTER MEA Apostille.",
    countryGuideHref: "/countries/spain-attestation",
  },
  {
    id: "portugal",
    name: "Portugal",
    shortName: "Portugal",
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "MEA Hague Apostille is valid for Portugal D1/D7/Job Seeker visas, PCC & civil registration.",
    embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Hague Apostille is valid in Portugal.",
    embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is valid in Portugal.",
    translationNote:
      "Certified Portuguese translation is frequently required for AIMA / civil registry submission.",
    countryGuideHref: "/countries/portugal-attestation",
  },
  // Additional High-Demand Hague Apostille Countries
  ...([
    {
      id: "poland",
      name: "Poland",
      shortName: "Poland",
      isoCode: "PL",
      aliases: ["warsaw", "krakow", "schengen", "eu"],
      translationNote:
        "Certified Polish translation is commonly requested for Polish university & Voivodeship work permit filings.",
      countryGuideHref: "/countries/poland-attestation",
    },
    {
      id: "ireland",
      name: "Ireland",
      shortName: "Ireland",
      isoCode: "IE",
      aliases: ["dublin", "cork", "critical skills", "nursing"],
      translationNote:
        "English originals are accepted directly; regional-language certificates require certified English translation.",
      countryGuideHref: "/countries/ireland-attestation",
    },
    {
      id: "malta",
      name: "Malta",
      shortName: "Malta",
      isoCode: "MT",
      aliases: ["valletta", "identita", "schengen"],
      translationNote:
        "English originals are accepted by Identità Malta; regional-language civil records require certified English translation.",
      countryGuideHref: "/visa-checklist/malta-work-visa",
    },
    {
      id: "austria",
      name: "Austria",
      shortName: "Austria",
      isoCode: "AT",
      aliases: ["vienna", "red white red", "schengen"],
      translationNote:
        "Certified German translation is frequently required for Austrian residence & university submissions.",
      countryGuideHref: "/countries/austria-attestation",
    },
    {
      id: "switzerland",
      name: "Switzerland",
      shortName: "Switzerland",
      isoCode: "CH",
      aliases: ["zurich", "geneva", "swiss", "schengen"],
      translationNote:
        "Certified German, French, or Italian translation may be requested depending on the Swiss canton.",
      countryGuideHref: "/countries/switzerland-attestation",
    },
    {
      id: "belgium",
      name: "Belgium",
      shortName: "Belgium",
      isoCode: "BE",
      aliases: ["brussels", "antwerp", "schengen"],
      translationNote:
        "Certified French, Dutch, or German translation is often requested by Belgian municipalities.",
      countryGuideHref: "/countries/belgium-attestation",
    },
    {
      id: "sweden",
      name: "Sweden",
      shortName: "Sweden",
      isoCode: "SE",
      aliases: ["stockholm", "gothenburg", "schengen"],
      translationNote:
        "English documents are widely accepted; Swedish translation is occasionally requested for civil registry.",
      countryGuideHref: "/countries/sweden-attestation",
    },
    {
      id: "denmark",
      name: "Denmark",
      shortName: "Denmark",
      isoCode: "DK",
      aliases: ["copenhagen", "siri", "schengen"],
      translationNote:
        "English documents are accepted by SIRI Denmark; regional Indian certificates require certified English translation.",
      countryGuideHref: "/countries/denmark-attestation",
    },
    {
      id: "norway",
      name: "Norway",
      shortName: "Norway",
      isoCode: "NO",
      aliases: ["oslo", "udi", "schengen"],
      translationNote:
        "English originals are accepted by UDI Norway; non-English records need certified English or Norwegian translation.",
      countryGuideHref: "/countries/norway-attestation",
    },
    {
      id: "finland",
      name: "Finland",
      shortName: "Finland",
      isoCode: "FI",
      aliases: ["helsinki", "migri", "schengen"],
      translationNote:
        "English originals are accepted by Migri Finland; regional certificates require certified English translation.",
      countryGuideHref: "/countries/finland-attestation",
    },
    {
      id: "greece",
      name: "Greece",
      shortName: "Greece",
      isoCode: "GR",
      aliases: ["athens", "schengen"],
      translationNote:
        "Certified Greek translation is typically required for Greek residence permits and civil registry.",
      countryGuideHref: "/countries/greece-attestation",
    },
    {
      id: "new-zealand",
      name: "New Zealand",
      shortName: "New Zealand",
      isoCode: "NZ",
      aliases: ["auckland", "wellington", "nz", "aewv"],
      translationNote:
        "English originals are accepted directly; non-English civil certificates require certified English translation.",
      countryGuideHref: "/countries/new-zealand-attestation",
    },
    {
      id: "japan",
      name: "Japan",
      shortName: "Japan",
      isoCode: "JP",
      aliases: ["tokyo", "osaka", "coe"],
      translationNote:
        "Japanese translation is frequently required alongside apostilled civil certificates for Japanese municipal & immigration offices.",
      countryGuideHref: "/countries/japan-attestation",
    },
    {
      id: "south-korea",
      name: "South Korea",
      shortName: "South Korea",
      isoCode: "KR",
      aliases: ["seoul", "korea", "e7", "d2"],
      translationNote:
        "Korean or English translation may be requested by South Korean immigration or universities.",
      countryGuideHref: "/countries/south-korea-attestation",
    },
    {
      id: "singapore",
      name: "Singapore",
      shortName: "Singapore",
      isoCode: "SG",
      aliases: ["sg", "mom", "ep", "s pass"],
      translationNote:
        "English originals are accepted directly by Singapore MOM & ICA; regional certificates need certified English translation.",
      countryGuideHref: "/countries/singapore-attestation",
    },
    {
      id: "israel",
      name: "Israel",
      shortName: "Israel",
      isoCode: "IL",
      aliases: ["tel aviv", "jerusalem", "b1", "caregiver", "construction"],
      translationNote:
        "English apostilled documents (especially PSK PCC & Birth/Marriage) are widely accepted; Hebrew translation if requested by PIBA.",
      countryGuideHref: "/countries/israel-attestation",
    },
    {
      id: "russia",
      name: "Russia",
      shortName: "Russia",
      isoCode: "RU",
      aliases: ["moscow", "mbbs", "saint petersburg"],
      translationNote:
        "Certified Russian translation is commonly required after MEA Apostille for Russian MBBS universities & HQS work visas.",
      countryGuideHref: "/countries/russia-attestation",
    },
    {
      id: "philippines",
      name: "Philippines",
      shortName: "Philippines",
      isoCode: "PH",
      aliases: ["manila", "mbbs"],
      translationNote:
        "English originals are accepted directly after MEA Hague Apostille.",
      countryGuideHref: "/countries/philippines-attestation",
    },
    {
      id: "hong-kong",
      name: "Hong Kong SAR",
      shortName: "Hong Kong SAR",
      isoCode: "HK",
      aliases: ["hksar", "hk", "apostille"],
      translationNote:
        "Unlike Mainland China, Hong Kong SAR accepts Indian MEA Hague Apostille directly; English originals need no translation.",
      countryGuideHref: "/visa-checklist/hong-kong-work-visa",
    },
    {
      id: "kyrgyzstan",
      name: "Kyrgyzstan (MBBS / Study)",
      shortName: "Kyrgyzstan",
      isoCode: "KG",
      aliases: ["bishkek", "osh", "mbbs"],
      translationNote:
        "Russian translation is often requested locally in Bishkek/Osh after MEA Hague Apostille on Class 12 & Degree records.",
      countryGuideHref: "/visa-checklist/kyrgyzstan-student-visa",
    },
    {
      id: "bangladesh",
      name: "Bangladesh (Hague Active Mar 2025)",
      shortName: "Bangladesh",
      isoCode: "BD",
      aliases: ["dhaka", "mbbs", "apostille"],
      translationNote:
        "Bangladesh joined the Hague Apostille Convention (effective March 30, 2025); English originals with MEA Apostille are accepted.",
      countryGuideHref: "/visa-checklist/bangladesh-student-visa",
    },
  ] as const).map(
    (item): CalculatorCountryOption => ({
      id: item.id,
      name: item.name,
      shortName: item.shortName,
      isoCode: item.isoCode,
      aliases: [...item.aliases],
      group: "Hague Apostille",
      treatyType: "hague",
      mandatoryHrdForDegree: false,
      embassyMinDays: 0,
      embassyMaxDays: 0,
      embassyEduFee: "₹0 (Hague Convention — No Embassy)",
      embassyEduDetail: `MEA Hague Apostille QR sticker is final legalization for ${item.shortName} — no foreign embassy stamping required.`,
      embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
      embassyCommercialExportDetail: `Chamber of Commerce + MEA Hague Apostille is directly recognized in ${item.shortName}.`,
      embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
      embassyCommercialLegalDetail: `Chamber of Commerce + MEA Hague Apostille is directly recognized in ${item.shortName}.`,
      translationNote: item.translationNote,
      countryGuideHref: item.countryGuideHref,
    })
  ),
  {
    id: "other_hague",
    name: "Other Hague Country (125+ Active Partners)",
    shortName: "Hague Partner Country",
    isoCode: "EU",
    aliases: ["europe", "schengen", "apostille", "other hague"],
    group: "Hague Apostille",
    treatyType: "hague",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "₹0 (Hague Convention — No Embassy)",
    embassyEduDetail:
      "MEA Hague Apostille QR sticker is accepted across 125+ active Hague Convention partner countries (verify Germany & China Article 12 exceptions separately).",
    embassyCommercialExportFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Hague Apostille is accepted across Hague Convention members.",
    embassyCommercialLegalFee: "₹0 (Hague Convention — No Embassy)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Hague Apostille is accepted across Hague Convention members.",
    translationNote:
      "Check if your destination requires certified translation into the local official language after MEA Apostille.",
    countryGuideHref: "/guides/hague-convention-apostille-countries-list",
  },

  // Special Treaty Exceptions & Other Non-Hague Destinations
  {
    id: "germany",
    name: "Germany (HCCH Article 12 Exception)",
    shortName: "Germany",
    group: "Special Treaty / Non-Hague",
    treatyType: "germany_art12",
    mandatoryHrdForDegree: false,
    embassyMinDays: 0,
    embassyMaxDays: 0,
    embassyEduFee: "APS India ₹18,000 (Students) / Anabin Free",
    embassyEduDetail:
      "Germany lodged an HCCH Article 12 objection to India — Indian MEA Apostilles are NOT valid in Germany. Students require APS India (₹18,000); work visas use Anabin H+ / ZAB.",
    embassyPersonalFee: "German Mission / Standesamt Rules",
    embassyPersonalDetail:
      "Civil records (Birth/Marriage) for Germany do NOT use Indian MEA Apostille; German Standesamt/Mission verification & Sworn German Translation apply.",
    embassyCommercialExportFee: "German Consular / Chamber Verification",
    embassyCommercialExportDetail:
      "Indian MEA Apostille is not recognized in Germany; verify exact German receiving-authority legalization requirement before submitting.",
    embassyCommercialLegalFee: "German Consular / Chamber Verification",
    embassyCommercialLegalDetail:
      "Indian MEA Apostille is not recognized in Germany; confirm whether German Consulate notarization or Chamber verification applies.",
    translationNote:
      "German authorities typically require Sworn German Translation (Beeidigter Übersetzer) of civil or academic records.",
    countryGuideHref: "/countries/germany-attestation",
    specialAlert:
      "CRITICAL TREATY EXCEPTION: Germany does NOT accept Indian MEA Apostille stickers (HCCH Article 12 objection). Do not pay any agent for an MEA Apostille for Germany.",
  },
  {
    id: "china",
    name: "Mainland China (HCCH Article 12 Exception)",
    shortName: "Mainland China",
    group: "Special Treaty / Non-Hague",
    treatyType: "china_art12",
    mandatoryHrdForDegree: false,
    embassyMinDays: 4,
    embassyMaxDays: 7,
    embassyEduFee: "~₹4,092 Civil (CVASC New Delhi)",
    embassyEduDetail:
      "India lodged an HCCH Article 12 objection to China's 2023 Hague accession. Documents for Mainland China MUST undergo MEA Normal Attestation + Chinese Embassy / CVASC legalization (~₹4,092 civil regular tier).",
    embassyCommercialExportFee: "~₹8,071 Commercial (CVASC New Delhi)",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal + Chinese Embassy / CVASC New Delhi commercial legalization (~₹8,071 regular tier).",
    embassyCommercialLegalFee: "~₹8,071 Commercial (CVASC New Delhi)",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal + Chinese Embassy / CVASC New Delhi commercial legalization (~₹8,071 regular tier).",
    translationNote:
      "Certified Chinese (Mandarin) translation is required when requested by your Chinese employer or Z-visa bureau.",
    countryGuideHref: "/countries/china-attestation",
    specialAlert:
      "CRITICAL TREATY EXCEPTION: Mainland China does NOT accept Indian MEA Apostilles (HCCH Article 12 objection). Only Hong Kong SAR & Macao SAR accept Apostille; Mainland China requires MEA Normal + CVASC New Delhi Embassy Legalization.",
  },
  {
    id: "malaysia",
    name: "Malaysia (Non-Hague Embassy)",
    shortName: "Malaysia",
    isoCode: "MY",
    aliases: ["kuala lumpur", "kl", "emgs", "esd"],
    group: "Special Treaty / Non-Hague",
    treatyType: "embassy",
    mandatoryHrdForDegree: false,
    embassyMinDays: 3,
    embassyMaxDays: 6,
    embassyEduFee: "High Commission of Malaysia Fee",
    embassyEduDetail:
      "Malaysia is Non-Hague — requires MEA Normal Attestation + High Commission of Malaysia New Delhi legalization.",
    embassyCommercialExportFee: "High Commission of Malaysia Commercial Rate",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal + High Commission of Malaysia New Delhi legalization.",
    embassyCommercialLegalFee: "High Commission of Malaysia Commercial Rate",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal + High Commission of Malaysia New Delhi legalization.",
    translationNote:
      "English originals are accepted directly by the High Commission of Malaysia & EMGS.",
    countryGuideHref: "/countries/malaysia-attestation",
    specialAlert:
      "Malaysia is Non-Hague — Indian MEA Apostille stickers are NOT accepted. MEA Normal Attestation + Malaysia High Commission legalization is required.",
  },
  {
    id: "thailand",
    name: "Thailand (Embassy until Feb 28, 2027)",
    shortName: "Thailand",
    isoCode: "TH",
    aliases: ["bangkok", "non-b", "non-ed"],
    group: "Special Treaty / Non-Hague",
    treatyType: "embassy",
    mandatoryHrdForDegree: false,
    embassyMinDays: 3,
    embassyMaxDays: 6,
    embassyEduFee: "Royal Thai Embassy Fee",
    embassyEduDetail:
      "Requires MEA Normal Attestation + Royal Thai Embassy New Delhi legalization until Thailand's Hague Apostille enters into force on Feb 28, 2027.",
    embassyCommercialExportFee: "Royal Thai Embassy Commercial Rate",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal + Royal Thai Embassy New Delhi commercial legalization.",
    embassyCommercialLegalFee: "Royal Thai Embassy Commercial Rate",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal + Royal Thai Embassy New Delhi commercial legalization.",
    translationNote:
      "English originals are accepted at the Royal Thai Embassy; Thai translation may be required locally in Bangkok.",
    countryGuideHref: "/countries/thailand-attestation",
    specialAlert:
      "Thailand acceded to the Hague Apostille Convention on June 30, 2026, with entry into force on February 28, 2027. Until Feb 28, 2027, documents still require MEA Normal Attestation + Royal Thai Embassy New Delhi legalization.",
  },
  {
    id: "egypt",
    name: "Egypt (Non-Hague Embassy + MOFA)",
    shortName: "Egypt",
    isoCode: "EG",
    aliases: ["cairo", "mofa", "mbbs"],
    group: "Special Treaty / Non-Hague",
    treatyType: "embassy",
    mandatoryHrdForDegree: false,
    embassyMinDays: 4,
    embassyMaxDays: 7,
    embassyEduFee: "Embassy of Egypt New Delhi Schedule",
    embassyEduDetail:
      "Egypt is Non-Hague — requires MEA Normal Attestation + Embassy of the Arab Republic of Egypt New Delhi legalization.",
    embassyCommercialExportFee: "Embassy of Egypt Commercial Rate",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal + Embassy of Egypt New Delhi commercial legalization.",
    embassyCommercialLegalFee: "Embassy of Egypt Commercial Rate",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal + Embassy of Egypt New Delhi commercial legalization.",
    translationNote:
      "Arabic translation is commonly required for civil and university submissions inside Egypt.",
    countryGuideHref: "/countries/egypt-attestation",
  },
  {
    id: "taiwan",
    name: "Taiwan (TECC New Delhi)",
    shortName: "Taiwan",
    isoCode: "TW",
    aliases: ["taipei", "tecc", "roc"],
    group: "Special Treaty / Non-Hague",
    treatyType: "embassy",
    mandatoryHrdForDegree: false,
    embassyMinDays: 4,
    embassyMaxDays: 8,
    embassyEduFee: "TECC New Delhi Official Fee",
    embassyEduDetail:
      "Taiwan is Non-Hague — requires MEA Normal Attestation + Taipei Economic and Cultural Center (TECC) New Delhi authentication.",
    embassyCommercialExportFee: "TECC New Delhi Commercial Rate",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal + TECC New Delhi commercial authentication.",
    embassyCommercialLegalFee: "TECC New Delhi Commercial Rate",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal + TECC New Delhi commercial authentication.",
    translationNote:
      "English originals are accepted at TECC; Traditional Chinese translation if requested by Taiwanese authorities.",
    countryGuideHref: "/countries/taiwan-attestation",
  },
  {
    id: "afghanistan",
    name: "Afghanistan (Kabul)",
    shortName: "Afghanistan",
    isoCode: "AF",
    aliases: ["kabul", "afganistan", "afghan", "dari", "pashto"],
    group: "Special Treaty / Non-Hague",
    treatyType: "embassy",
    mandatoryHrdForDegree: false,
    embassyMinDays: 5,
    embassyMaxDays: 12,
    embassyEduFee: "MEA ₹0 + Consular Desk Confirmation",
    embassyEduDetail:
      "Afghanistan is Non-Hague — requires preliminary verification + MEA Normal Attestation and prior confirmation of current consular legalization channel in New Delhi.",
    embassyCommercialExportFee: "MEA ₹0 + Consular Desk Confirmation",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal Attestation + case-by-case consular confirmation.",
    embassyCommercialLegalFee: "MEA ₹0 + Consular Desk Confirmation",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal Attestation + case-by-case consular confirmation.",
    translationNote:
      "Confirm whether your receiving institution requires certified Dari, Pashto, or English translation.",
    countryGuideHref: "/countries/afghanistan-attestation",
    specialAlert:
      "Afghanistan is outside the Hague Apostille Convention. Because consular submission counters and receiving authority acceptance can vary, please confirm active mission rules with our New Delhi desk before dispatching originals.",
  },
  {
    id: "syria",
    name: "Syria (Syrian Arab Republic)",
    shortName: "Syria",
    isoCode: "SY",
    aliases: ["damascus", "syrian", "syrian arab republic", "arabic"],
    group: "Special Treaty / Non-Hague",
    treatyType: "embassy",
    mandatoryHrdForDegree: false,
    embassyMinDays: 5,
    embassyMaxDays: 10,
    embassyEduFee: "MEA ₹0 + Embassy of Syria Schedule",
    embassyEduDetail:
      "Syria is Non-Hague — requires preliminary verification + MEA Normal Attestation + Embassy of the Syrian Arab Republic legalization in New Delhi.",
    embassyCommercialExportFee: "Official Syria Embassy Commercial Rate",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal + Embassy of Syria New Delhi commercial legalization.",
    embassyCommercialLegalFee: "Official Syria Embassy Commercial Rate",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal + Embassy of Syria New Delhi commercial/legal stamping.",
    translationNote:
      "Approved legal Arabic translation may be required depending on the Syrian receiving ministry or embassy desk.",
    countryGuideHref: "/countries/syria-attestation",
    specialAlert:
      "Syria is Non-Hague — never apply an Indian MEA Apostille sticker. Confirm current Embassy of Syria New Delhi counter timings, Arabic translation rules, and supporting document checklist with our desk prior to dispatch.",
  },
  {
    id: "libya",
    name: "Libya (State of Libya)",
    shortName: "Libya",
    isoCode: "LY",
    aliases: ["tripoli", "benghazi", "libyan", "state of libya", "arabic"],
    group: "Special Treaty / Non-Hague",
    treatyType: "embassy",
    mandatoryHrdForDegree: false,
    embassyMinDays: 5,
    embassyMaxDays: 10,
    embassyEduFee: "MEA ₹0 + Embassy of Libya Schedule",
    embassyEduDetail:
      "Libya is Non-Hague — requires preliminary verification + MEA Normal Attestation + Embassy of the State of Libya legalization in New Delhi.",
    embassyCommercialExportFee: "Official Libya Embassy Commercial Rate",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal + Embassy of Libya New Delhi commercial legalization.",
    embassyCommercialLegalFee: "Official Libya Embassy Commercial Rate",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal + Embassy of Libya New Delhi commercial/legal stamping.",
    translationNote:
      "Approved legal Arabic translation is frequently required alongside English originals for Libyan consular and ministry filings.",
    countryGuideHref: "/countries/libya-attestation",
    specialAlert:
      "Libya is Non-Hague — never apply an Indian MEA Apostille sticker. Confirm current Embassy of Libya New Delhi Arabic translation rules and supporting offer/contract requirements with our desk prior to dispatch.",
  },
  {
    id: "myanmar",
    name: "Myanmar (Burma)",
    shortName: "Myanmar",
    isoCode: "MM",
    aliases: ["burma", "yangon", "naypyidaw", "burmese"],
    group: "Special Treaty / Non-Hague",
    treatyType: "embassy",
    mandatoryHrdForDegree: false,
    embassyMinDays: 4,
    embassyMaxDays: 9,
    embassyEduFee: "MEA ₹0 + Embassy of Myanmar Schedule",
    embassyEduDetail:
      "Myanmar is Non-Hague — requires preliminary verification + MEA Normal Attestation + Embassy of the Republic of the Union of Myanmar legalization in New Delhi.",
    embassyCommercialExportFee: "Official Myanmar Embassy Commercial Rate",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal + Embassy of Myanmar New Delhi commercial legalization.",
    embassyCommercialLegalFee: "Official Myanmar Embassy Commercial Rate",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal + Embassy of Myanmar New Delhi commercial/legal stamping.",
    translationNote:
      "English originals are commonly accepted; confirm whether your receiving institution in Myanmar requests certified Burmese translation.",
    countryGuideHref: "/countries/myanmar-attestation",
    specialAlert:
      "Myanmar is Non-Hague — never apply an Indian MEA Apostille sticker. Confirm current Embassy of Myanmar New Delhi supporting checklist and counter hours with our desk before submitting originals.",
  },
  {
    id: "other_non_hague",
    name: "Other Non-Hague Destination (Kenya, Jordan, Nepal, etc.)",
    shortName: "Non-Hague Destination",
    isoCode: "UN",
    aliases: ["kenya", "jordan", "lebanon", "nepal", "sri lanka", "maldives", "nigeria", "embassy"],
    group: "Special Treaty / Non-Hague",
    treatyType: "embassy",
    mandatoryHrdForDegree: false,
    embassyMinDays: 4,
    embassyMaxDays: 8,
    embassyEduFee: "Official Destination Embassy Rate",
    embassyEduDetail:
      "Requires MEA Normal Attestation + respective Foreign Embassy legalization in New Delhi.",
    embassyCommercialExportFee: "Official Destination Embassy Rate",
    embassyCommercialExportDetail:
      "Chamber of Commerce + MEA Normal + Destination Embassy commercial stamping in New Delhi.",
    embassyCommercialLegalFee: "Official Destination Embassy Rate",
    embassyCommercialLegalDetail:
      "Chamber of Commerce + MEA Normal + Destination Embassy commercial stamping in New Delhi.",
    translationNote:
      "Confirm whether your receiving embassy requires certified translation into its official language prior to stamping.",
    countryGuideHref: "/services/embassy-legalization",
  },
];

const BASE_CALCULATOR_ISO: Record<string, string> = {
  uae: "AE",
  saudi: "SA",
  qatar: "QA",
  kuwait: "KW",
  italy: "IT",
  uk: "GB",
  usa: "US",
  canada: "CA",
  australia: "AU",
  oman: "OM",
  bahrain: "BH",
  vietnam: "VN",
  france: "FR",
  netherlands: "NL",
  spain: "ES",
  portugal: "PT",
  germany: "DE",
  china: "CN",
};

const BASE_CALCULATOR_ALIASES: Record<string, string[]> = {
  uae: ["dubai", "abu dhabi", "sharjah", "emirates", "gulf", "gcc", "mofa"],
  saudi: ["ksa", "riyadh", "jeddah", "sacm", "qvp", "gulf", "gcc", "mofa"],
  qatar: ["doha", "gulf", "gcc", "mofa"],
  kuwait: ["kuwait city", "gulf", "gcc", "mofa", "wafid"],
  italy: ["rome", "milan", "dov", "cimea", "universitaly", "schengen"],
  uk: ["united kingdom", "london", "britain", "england", "scotland"],
  usa: ["united states", "america", "us", "h1b", "f1"],
  canada: ["toronto", "vancouver", "wes", "iqas", "express entry"],
  australia: ["sydney", "melbourne", "subclass 482", "subclass 500"],
  oman: ["muscat", "gulf", "gcc", "apostille"],
  bahrain: ["manama", "gulf", "gcc", "apostille"],
  vietnam: ["hanoi", "ho chi minh", "apostille"],
  france: ["paris", "campus france", "schengen"],
  netherlands: ["holland", "amsterdam", "mvv", "schengen"],
  spain: ["madrid", "barcelona", "schengen"],
  portugal: ["lisbon", "d7", "job seeker", "schengen"],
  germany: ["aps", "chancenkarte", "opportunity card", "blue card", "anabin", "zab", "berlin"],
  china: ["prc", "beijing", "shanghai", "cvasc", "z visa", "mbbs"],
};

export function getCalculatorCountryIso(country: CalculatorCountryOption): string {
  return country.isoCode || BASE_CALCULATOR_ISO[country.id] || "IN";
}

export function getCalculatorCountryAliases(country: CalculatorCountryOption): string[] {
  return country.aliases || BASE_CALCULATOR_ALIASES[country.id] || [];
}

export interface CalculatorReferenceRow {
  country: string;
  countryId: string;
  isoCode: string;
  route: string;
  officialGovtFee: string;
  realisticTimeline: string;
  criticalNote: string;
}

export const CALCULATOR_QUICK_REFERENCE_ROWS: CalculatorReferenceRow[] = [
  {
    country: "United Arab Emirates (UAE)",
    countryId: "uae",
    isoCode: "AE",
    route: "SDM/HRD → MEA Normal → UAE Embassy → UAE MOFA",
    officialGovtFee: "₹0 MEA + AED 150 Embassy + AED 150 MOFA (Personal/Edu)",
    realisticTimeline: "5 – 10 Working Days (SDM)",
    criticalNote: "Non-Hague — never apply MEA Apostille; AED 2,150 Two-in-One (AED 2,000 Mission + AED 150 MOFA) for Corporate POA/MOA.",
  },
  {
    country: "Saudi Arabia (KSA)",
    countryId: "saudi",
    isoCode: "SA",
    route: "State HRD → MEA Normal → SACM → Saudi Embassy → MOFA",
    officialGovtFee: "₹0 MEA + SACM + Embassy + SAR 30 MOFA",
    realisticTimeline: "18 – 35 Working Days (Degree w/ HRD)",
    criticalNote: "Indian MEA Apostille NOT accepted; Issuing-State HRD mandatory for degrees.",
  },
  {
    country: "Qatar (Doha)",
    countryId: "qatar",
    isoCode: "QA",
    route: "State HRD → MEA Normal → Qatar Embassy → Qatar MOFA",
    officialGovtFee: "₹0 MEA + Qatar Embassy + QAR 100 MOFA",
    realisticTimeline: "15 – 30 Working Days (Degree w/ HRD)",
    criticalNote: "Degree requires 3-document bundle (Degree + Marksheet + Bonafide letter).",
  },
  {
    country: "Kuwait",
    countryId: "kuwait",
    isoCode: "KW",
    route: "SDM/HRD → MEA Normal → Kuwait Embassy New Delhi",
    officialGovtFee: "₹0 MEA + Kuwait Embassy Schedule",
    realisticTimeline: "6 – 12 Working Days (SDM)",
    criticalNote: "Non-Hague — PCC & Wafid medical often required alongside work visa stamping.",
  },
  {
    country: "Italy (DOV / CIMEA)",
    countryId: "italy",
    isoCode: "IT",
    route: "State HRD (Study) / SDM → MEA Hague Apostille → Italian Translation",
    officialGovtFee: "₹50 MEA Apostille + ~₹84–90 Center Fee",
    realisticTimeline: "3 – 5 Days (SDM) · 12 – 28 Days (State HRD)",
    criticalNote: "State HRD mandatory for Italian Student Visa / DOV degrees (SDM rejected).",
  },
  {
    country: "UK / USA / Canada / Australia",
    countryId: "uk",
    isoCode: "GB",
    route: "Delhi SDM → MEA Hague Apostille QR Sticker",
    officialGovtFee: "₹50 MEA Apostille + ~₹84–90 Center Fee",
    realisticTimeline: "3 – 5 Working Days (Delhi Desk)",
    criticalNote: "No Embassy stamping needed; Canada joined Hague on Jan 11, 2024.",
  },
  {
    country: "Oman & Bahrain",
    countryId: "oman",
    isoCode: "OM",
    route: "Delhi SDM / HRD → MEA Hague Apostille QR Sticker",
    officialGovtFee: "₹50 MEA Apostille + ~₹84–90 Center Fee",
    realisticTimeline: "3 – 5 Working Days (SDM)",
    criticalNote: "Both Oman & Bahrain are Hague members — saves Embassy fees vs. UAE/Saudi.",
  },
  {
    country: "Germany (HCCH Art. 12 Exception)",
    countryId: "germany",
    isoCode: "DE",
    route: "APS India (Students) / Anabin H+ & ZAB (Work) + Sworn Translation",
    officialGovtFee: "₹18,000 APS (Students) · €208 ZAB · ₹0 MEA",
    realisticTimeline: "4 – 8 Weeks (APS) · 2 – 4 Days (Sworn Translation)",
    criticalNote: "Germany does NOT accept Indian MEA Apostille stickers (Art. 12 objection).",
  },
  {
    country: "Mainland China (HCCH Art. 12)",
    countryId: "china",
    isoCode: "CN",
    route: "SDM/HRD → MEA Normal → Chinese Embassy / CVASC New Delhi",
    officialGovtFee: "₹0 MEA + ~₹4,092 Civil / ~₹8,071 Commercial (CVASC)",
    realisticTimeline: "7 – 12 Working Days (SDM)",
    criticalNote: "India objected under Art. 12; only Hong Kong & Macao SAR accept Apostille.",
  },
  {
    country: "Vietnam (Hague Active Sep 2026)",
    countryId: "vietnam",
    isoCode: "VN",
    route: "Delhi SDM / HRD → MEA Hague Apostille QR Sticker",
    officialGovtFee: "₹50 MEA Apostille + ~₹84–90 Center Fee",
    realisticTimeline: "3 – 5 Working Days (SDM)",
    criticalNote: "Hague Apostille entered into force Sep 11, 2026 — Embassy visit eliminated.",
  },
];

export const CALCULATOR_DOC_TYPES: CalculatorDocOption[] = [
  {
    id: "degree",
    label: "Educational Degree / Diploma",
    shortLabel: "Degree / Diploma",
    examples: "Bachelor's, Master's, B.Sc Nursing, Marksheets, Transcripts",
  },
  {
    id: "personal",
    label: "Personal / Civil Certificate",
    shortLabel: "Birth / Marriage / Civil",
    examples: "Birth, Marriage, Single Status, Death, Affidavit, Personal POA",
  },
  {
    id: "pcc",
    label: "Police Clearance Certificate (PCC)",
    shortLabel: "RPO / PSK PCC",
    examples: "Passport Seva Kendra (RPO) PCC for work, migration & residence",
  },
  {
    id: "commercial_export",
    label: "Commercial Export (Invoice / COO)",
    shortLabel: "Export Invoice / COO",
    examples:
      "Commercial Invoice, Certificate of Origin, Packing List, Free Sale",
  },
  {
    id: "commercial_legal",
    label: "Commercial Legal (POA / MOA)",
    shortLabel: "Corporate POA / MOA",
    examples: "Board Resolution, Commercial Power of Attorney, MOA/AOA, COI",
  },
];

export const CALCULATOR_PICKUP_ZONES: CalculatorPickupOption[] = [
  {
    id: "delhi_ncr",
    label: "Delhi NCR (Same-Day Pickup)",
    sublabel: "Delhi, Noida, Gurugram, Faridabad, Ghaziabad",
    minTransitDays: 0,
    maxTransitDays: 0,
    logisticsSummary:
      "Same-day doorstep pickup & handover coordinated directly with our Mayur Vihar Phase 1, New Delhi hub (+0 courier transit days).",
  },
  {
    id: "pan_india",
    label: "Pan-India Insured Courier",
    sublabel:
      "Mumbai, Bengaluru, Hyderabad, Chennai, Kochi, Pune, Kolkata & all states",
    minTransitDays: 2,
    maxTransitDays: 4,
    logisticsSummary:
      "Two-way tamper-proof BlueDart / DTDC insured courier to and from our New Delhi desk (+2–4 working days round-trip transit).",
  },
  {
    id: "nri_abroad",
    label: "NRI Abroad (International)",
    sublabel: "UAE, Saudi, Qatar, Europe, UK, USA, Canada, Australia",
    minTransitDays: 4,
    maxTransitDays: 6,
    logisticsSummary:
      "Tracked DHL / FedEx international dispatch to/from New Delhi (or local family handover in India to save international inbound transit).",
  },
];

export interface CalculatorFaqItem {
  question: string;
  answer: string;
}

export const CALCULATOR_PAGE_META = {
  seoTitle: "Attestation & Apostille Cost & Time Calculator India | FGA",
  metaDescription:
    "Calculate official MEA Apostille fees (₹50 Govt fee), UAE/Saudi/Qatar Embassy & MOFA charges, and exact Delhi SDM vs. State HRD working days.",
  h1: "Attestation & Apostille Cost & Processing Time Calculator",
  subtitle:
    "Select your destination country, document category, verification route, and pickup city to view official statutory government fees and realistic working-day timelines before you courier any original certificate.",
  breadcrumbLabel: "Cost & Time Calculator",
  lastVerified: "2026-12-13",
};

export const CALCULATOR_FAQS: CalculatorFaqItem[] = [
  {
    question:
      "How accurate are the working-day timelines in this Attestation & Apostille Calculator?",
    answer:
      "Our timelines are calibrated from live New Delhi MEA, Delhi SDM, State HRD, and Chanakyapuri diplomatic mission processing schedules—not unrealistic 'same-day' claims. For example, Hague Apostille via Delhi SDM typically completes in 3–5 working days (same-day pickup in Delhi NCR), whereas mandatory State HRD routes (such as Saudi Arabia or Qatar degrees) take 12–25+ working days depending on your issuing university's verification queue.",
  },
  {
    question:
      "Why does this calculator separate Official Government/Embassy fees from Fatima Global's coordination fee?",
    answer:
      "Because statutory Government fees (MEA Apostille ₹50, MEA Normal ₹0 + ~₹84–90 outsourcing center fee, UAE Embassy AED 150 + MOFA AED 150, CVASC China ~₹4,092 civil) and University HRD verification fees (₹500–₹3,500+ at actuals) are set by government authorities and never marked up. Separating all 4 layers ensures you never fall for hidden-cost lump sums, and our Mayur Vihar, New Delhi desk confirms your exact flat coordination & courier quote in writing after a 2-minute WhatsApp scan check.",
  },
  {
    question:
      "Why did the calculator lock State HRD instead of Delhi SDM for Saudi Arabia and Qatar degrees?",
    answer:
      "The Saudi Cultural Attaché (SACM) and the Embassy of Qatar in New Delhi strictly reject Delhi SDM stamps on Indian university degrees and require Issuing-State Education HRD authentication. Locking State HRD automatically prevents you from wasting time and money on an SDM stamp that the destination embassy would reject.",
  },
  {
    question:
      "Does living in Delhi, Noida, Gurugram, Faridabad, or Ghaziabad reduce total processing time?",
    answer:
      "Yes. Because Fatima Global Attestation operates from Mayur Vihar Phase 1, New Delhi—minutes from Patiala House, SDM counters, and Chanakyapuri embassies—Delhi NCR applicants get same-day doorstep pickup and handover, saving 2–4 working days of inter-city courier transit compared to outstation dispatches.",
  },
  {
    question:
      "Why does selecting an RPO / Passport Seva Kendra PCC bypass SDM and save days?",
    answer:
      "A Police Clearance Certificate (PCC) issued directly by a Regional Passport Office (RPO / Passport Seva Kendra) carries a verified Ministry of External Affairs / Passport Officer signature, allowing direct MEA Apostille or MEA Normal submission without an extra SDM or State Home Department step. Informal local police station letters are rejected by MEA and foreign embassies.",
  },
];

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Adds standard Mon–Fri Government/Embassy working days to a starting date.
 */
export function addWorkingDays(startDate: Date, workingDays: number): Date {
  const result = new Date(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate()
  );
  let remaining = Math.max(0, Math.round(workingDays));
  while (remaining > 0) {
    result.setDate(result.getDate() + 1);
    const dow = result.getDay();
    if (dow !== 0 && dow !== 6) {
      remaining--;
    }
  }
  return result;
}

function formatShortDate(d: Date): string {
  return `${d.getDate()} ${SHORT_MONTHS[d.getMonth()]}`;
}

function formatIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function calculateAttestationEstimate(params: {
  countryId: string;
  docType: CalculatorDocType;
  requestedPreAuth: "sdm" | "hrd";
  pickupZone: CalculatorPickupZone;
  docCount: number;
  needsTranslation: boolean;
  isLaminated: boolean;
  referenceDate?: Date;
}): CalculatorEstimateResult {
  const country =
    CALCULATOR_COUNTRIES.find((c) => c.id === params.countryId) ||
    CALCULATOR_COUNTRIES[0];
  const docOption =
    CALCULATOR_DOC_TYPES.find((d) => d.id === params.docType) ||
    CALCULATOR_DOC_TYPES[0];
  const pickupOption =
    CALCULATOR_PICKUP_ZONES.find((p) => p.id === params.pickupZone) ||
    CALCULATOR_PICKUP_ZONES[0];

  const safeDocCount = Math.max(
    1,
    Math.min(20, Math.floor(params.docCount || 1))
  );
  const today = params.referenceDate || new Date();

  const isOmanCommercialExport =
    country.id === "oman" && params.docType === "commercial_export";
  const isHague = country.treatyType === "hague" && !isOmanCommercialExport;
  const isGermany = country.treatyType === "germany_art12";
  const isChina = country.treatyType === "china_art12";
  const isSaudi = country.treatyType === "saudi_bilateral";
  const isPersonalOrPcc =
    params.docType === "personal" || params.docType === "pcc";

  // Determine effective Pre-Authentication route & whether it must be locked for compliance
  let effectiveRoute: CalculatorPreAuthRoute = params.requestedPreAuth;
  let routeWasLocked = false;
  let routeLockReason: string | null = null;

  if (isGermany && params.docType === "degree") {
    effectiveRoute = "aps_direct";
    routeWasLocked = true;
    routeLockReason =
      "Germany has an HCCH Article 12 objection against Indian MEA Apostille. Students use APS India; work visas use Anabin H+ / ZAB recognition.";
  } else if (isGermany && isPersonalOrPcc) {
    effectiveRoute = "germany_civil";
    routeWasLocked = true;
    routeLockReason =
      "Germany does not accept Indian MEA Apostille on civil records. Original municipal/registrar records follow German Mission / Standesamt verification & sworn German translation.";
  } else if (
    params.docType === "commercial_export" ||
    params.docType === "commercial_legal"
  ) {
    effectiveRoute = "chamber";
    routeWasLocked = true;
    routeLockReason = isOmanCommercialExport
      ? "Oman excludes Commercial Invoices & Certificates of Origin from Hague Apostille (HCCH Art. 1(3)) — Chamber of Commerce → MEA Normal → Embassy of Oman (New Delhi) → Oman MOFA is mandatory."
      : "Commercial & corporate documents always bypass SDM/HRD and authenticate via an MEA-recognized Chamber of Commerce.";
  } else if (params.docType === "pcc") {
    effectiveRoute = "rpo_direct";
    routeWasLocked = true;
    routeLockReason =
      "RPO / Passport Seva Kendra PCC skips SDM/Home Dept and submits directly to MEA (saves 1–2 working days).";
  } else if (params.docType === "degree" && country.mandatoryHrdForDegree) {
    effectiveRoute = "hrd";
    routeWasLocked = true;
    routeLockReason =
      country.id === "saudi"
        ? "Saudi Cultural Attaché (SACM) strictly rejects Delhi SDM on Indian university degrees — Issuing-State HRD is mandatory."
        : "Embassy of Qatar in New Delhi strictly mandates Issuing-State HRD (plus Marksheets & University Bonafide Letter) for degrees — Delhi SDM is not accepted.";
  }

  const routeBadgeLabel = isGermany
    ? "HCCH Article 12 Objection — No Indian MEA Apostille"
    : isChina
    ? "HCCH Article 12 Objection — MEA Normal + Chinese Embassy (CVASC)"
    : isOmanCommercialExport
    ? "Oman Commercial / Customs Exception — Chamber → MEA Normal → Oman Embassy"
    : isSaudi
    ? params.docType === "degree"
      ? "Saudi 5-Step Consular Protocol (HRD → MEA → SACM → Embassy → MOFA)"
      : "Saudi Full Embassy & MOFA Legalization (No Indian MEA Apostille)"
    : isHague
    ? "1961 Hague Convention — MEA QR Apostille (No Embassy Needed)"
    : "Non-Hague Destination — MEA Normal + Embassy & MOFA Legalization";

  const routeTone: "teal" | "amber" | "navy" = isHague
    ? "teal"
    : isGermany || isChina || isSaudi || isOmanCommercialExport
    ? "amber"
    : "navy";

  const stages: CalculatorTimelineStage[] = [];

  // Optional Stage 0 (Prep): Back-Side Lamination Release (explicitly shown so stage sum = exact total!)
  const laminationDays = params.isLaminated ? 1 : 0;
  if (params.isLaminated) {
    stages.push({
      stageNumber: stages.length + 1,
      title: "Safe Back-Window Lamination Release",
      authority: "Fatima Global New Delhi Document Prep Desk",
      minDays: 1,
      maxDays: 1,
      daysLabel: "+1 Working Day",
      officialFeeHeadline: "Quoted Upfront (Prep Step)",
      officialFeeDetail:
        "MEA and Foreign Embassies reject plastic-sealed reverse sides. We perform controlled back-window release before filing.",
    });
  }

  // Stage 1: Pre-Authentication
  let preAuthMinDays = 1;
  let preAuthMaxDays = 2;
  let preAuthFeeHeadline = "Notary + Delhi SDM Included";
  let preAuthFeeDetail =
    "Bypasses State HRD wait via fast-track Delhi SDM pre-authentication (accepted for most Hague, UAE & Kuwait personal/degree files).";

  if (effectiveRoute === "aps_direct") {
    preAuthMinDays = 20;
    preAuthMaxDays = 40;
    preAuthFeeHeadline = "₹18,000 APS India (Students) / Anabin Free";
    preAuthFeeDetail =
      "Official APS India fee (₹18,000) for university admission; EU Blue Card / Opportunity Card applicants verify degree status on Anabin (H+) or via ZAB.";
    stages.push({
      stageNumber: stages.length + 1,
      title: "APS India / Anabin H+ Academic Verification",
      authority: "APS India (New Delhi) or KMK Anabin / ZAB",
      minDays: preAuthMinDays,
      maxDays: preAuthMaxDays,
      daysLabel: "4 – 8 Weeks (APS) / Instant (Anabin H+)",
      officialFeeHeadline: preAuthFeeHeadline,
      officialFeeDetail: preAuthFeeDetail,
    });
  } else if (effectiveRoute === "germany_civil") {
    preAuthMinDays = 1;
    preAuthMaxDays = 2;
    preAuthFeeHeadline = "Original Municipal / Registrar Audit";
    preAuthFeeDetail =
      "Verify original municipal/registrar seal & name spelling before German Mission / Standesamt processing (no MEA Apostille applied).";
    stages.push({
      stageNumber: stages.length + 1,
      title: "Municipal / Registrar Readiness Audit (No MEA Apostille)",
      authority: "Issuing Municipal Registrar & German Mission Checklist",
      minDays: preAuthMinDays,
      maxDays: preAuthMaxDays,
      daysLabel: "1 – 2 Working Days",
      officialFeeHeadline: preAuthFeeHeadline,
      officialFeeDetail: preAuthFeeDetail,
    });
  } else if (effectiveRoute === "hrd") {
    preAuthMinDays = 7;
    preAuthMaxDays = 18;
    preAuthFeeHeadline = "At Actuals (₹500 – ₹3,500+ / doc)";
    preAuthFeeDetail =
      "Official University verification & State HRD / e-Sanad fee paid at actuals with official receipt (varies by university & state).";
    stages.push({
      stageNumber: stages.length + 1,
      title: "Issuing-State HRD / University Verification",
      authority: "Issuing University & State Education HRD / Home Dept",
      minDays: preAuthMinDays,
      maxDays: preAuthMaxDays,
      daysLabel: `${preAuthMinDays} – ${preAuthMaxDays} Working Days`,
      officialFeeHeadline: preAuthFeeHeadline,
      officialFeeDetail: preAuthFeeDetail,
    });
  } else if (effectiveRoute === "chamber") {
    preAuthMinDays = 1;
    preAuthMaxDays = 2;
    preAuthFeeHeadline = "₹500 – ₹2,500 / doc (Chamber Fee)";
    preAuthFeeDetail =
      "Official endorsement fee charged by an MEA-recognized Indian Chamber of Commerce before MEA filing.";
    stages.push({
      stageNumber: stages.length + 1,
      title: "Chamber of Commerce Authentication",
      authority: "Accredited Indian Chamber of Commerce",
      minDays: preAuthMinDays,
      maxDays: preAuthMaxDays,
      daysLabel: "1 – 2 Working Days",
      officialFeeHeadline: preAuthFeeHeadline,
      officialFeeDetail: preAuthFeeDetail,
    });
  } else if (effectiveRoute === "rpo_direct") {
    preAuthMinDays = 0;
    preAuthMaxDays = 0;
    preAuthFeeHeadline = "₹0 (Direct RPO / PSK PCC Route)";
    preAuthFeeDetail =
      "Passport Seva Kendra (RPO) PCC skips SDM/Home Dept completely and proceeds straight to MEA filing.";
    stages.push({
      stageNumber: stages.length + 1,
      title: "RPO PCC Scan Audit (SDM Bypassed)",
      authority: "Regional Passport Office / Passport Seva Kendra Verification",
      minDays: 0,
      maxDays: 0,
      daysLabel: "Same Day (0 Extra Days)",
      officialFeeHeadline: preAuthFeeHeadline,
      officialFeeDetail: preAuthFeeDetail,
    });
  } else {
    preAuthMinDays = 1;
    preAuthMaxDays = 2;
    stages.push({
      stageNumber: stages.length + 1,
      title: "Notary Public + Delhi SDM Authentication",
      authority: "Sub-Divisional Magistrate (SDM), New Delhi",
      minDays: preAuthMinDays,
      maxDays: preAuthMaxDays,
      daysLabel: "1 – 2 Working Days",
      officialFeeHeadline: preAuthFeeHeadline,
      officialFeeDetail: preAuthFeeDetail,
    });
  }

  // Stage 2: Ministry of External Affairs (MEA)
  let meaMinDays = 0;
  let meaMaxDays = 0;
  let meaGovernmentFeeHeadline = "";
  let meaGovernmentFeeDetail = "";

  if (isGermany) {
    meaMinDays = 0;
    meaMaxDays = 0;
    meaGovernmentFeeHeadline = "₹0 (MEA Apostille NOT Accepted)";
    meaGovernmentFeeDetail =
      "Germany does not recognize Indian MEA Apostilles due to its formal HCCH Article 12 objection. Do not pay for an Apostille sticker.";
  } else if (isHague) {
    meaMinDays = 2;
    meaMaxDays = 3;
    const totalMeaStatutory = 50 * safeDocCount;
    const totalCenterMin = 84 * safeDocCount;
    const totalCenterMax = 90 * safeDocCount;
    meaGovernmentFeeHeadline =
      safeDocCount === 1
        ? "₹50 MEA Fee + ~₹84–90 Center Fee"
        : `₹${totalMeaStatutory} MEA (${safeDocCount}×₹50) + ~₹${totalCenterMin}–${totalCenterMax} Center`;
    meaGovernmentFeeDetail =
      "Statutory ₹50/doc Ministry of External Affairs Hague Apostille QR sticker + ~₹84–90/doc authorized MEA outsourcing counter & ₹3/page scan fee.";
    stages.push({
      stageNumber: stages.length + 1,
      title: "MEA Hague Apostille QR Sticker",
      authority: "Ministry of External Affairs (MEA), New Delhi",
      minDays: meaMinDays,
      maxDays: meaMaxDays,
      daysLabel: "2 – 3 Working Days",
      officialFeeHeadline: meaGovernmentFeeHeadline,
      officialFeeDetail: meaGovernmentFeeDetail,
    });
  } else {
    meaMinDays = 1;
    meaMaxDays = 2;
    const totalCenterMin = 84 * safeDocCount;
    const totalCenterMax = 90 * safeDocCount;
    meaGovernmentFeeHeadline =
      safeDocCount === 1
        ? "₹0 MEA Fee + ~₹84–90 Center Fee"
        : `₹0 MEA Fee + ~₹${totalCenterMin}–${totalCenterMax} Center (${safeDocCount} docs)`;
    meaGovernmentFeeDetail =
      "MEA Normal Attestation carries ₹0 government stamp fee (+ ~₹84–90/doc authorized outsourcing center logistics fee). Apostille sticker must NOT be applied.";
    stages.push({
      stageNumber: stages.length + 1,
      title: "MEA Normal Attestation Stamp",
      authority: "Ministry of External Affairs (MEA), New Delhi",
      minDays: meaMinDays,
      maxDays: meaMaxDays,
      daysLabel: "1 – 2 Working Days",
      officialFeeHeadline: meaGovernmentFeeHeadline,
      officialFeeDetail: meaGovernmentFeeDetail,
    });
  }

  // Stage 3: Foreign Embassy / MOFA (for Non-Hague & Exceptions)
  let embassyMinDays = isOmanCommercialExport
    ? 3
    : isPersonalOrPcc && country.embassyPersonalMinDays !== undefined
    ? country.embassyPersonalMinDays
    : country.embassyMinDays;
  let embassyMaxDays = isOmanCommercialExport
    ? 6
    : isPersonalOrPcc && country.embassyPersonalMaxDays !== undefined
    ? country.embassyPersonalMaxDays
    : country.embassyMaxDays;

  let embassyMofaFeeHeadline =
    isPersonalOrPcc && country.embassyPersonalFee
      ? country.embassyPersonalFee
      : country.embassyEduFee;
  let embassyMofaFeeDetail =
    isPersonalOrPcc && country.embassyPersonalDetail
      ? country.embassyPersonalDetail
      : country.embassyEduDetail;

  if (params.docType === "commercial_export") {
    embassyMofaFeeHeadline = country.embassyCommercialExportFee;
    embassyMofaFeeDetail = country.embassyCommercialExportDetail;
  } else if (params.docType === "commercial_legal") {
    embassyMofaFeeHeadline = country.embassyCommercialLegalFee;
    embassyMofaFeeDetail = country.embassyCommercialLegalDetail;
  }

  if (safeDocCount > 1 && !isHague && !isGermany) {
    embassyMofaFeeHeadline = `${embassyMofaFeeHeadline} (per doc × ${safeDocCount})`;
  }

  if (embassyMaxDays > 0) {
    stages.push({
      stageNumber: stages.length + 1,
      title: isChina
        ? "Chinese Embassy / CVASC Legalization"
        : isSaudi
        ? params.docType === "degree"
          ? "SACM + Royal Saudi Embassy + Saudi MOFA"
          : "Royal Saudi Embassy + Saudi MOFA"
        : country.id === "taiwan"
        ? "TECC New Delhi Authentication"
        : country.id === "malaysia"
        ? "High Commission of Malaysia Legalization"
        : `${country.shortName} Embassy & MOFA Legalization`,
      authority: isChina
        ? "Embassy of China / CVASC New Delhi"
        : country.id === "taiwan"
        ? "Taipei Economic and Cultural Center (TECC), New Delhi"
        : country.id === "malaysia"
        ? "High Commission of Malaysia, New Delhi"
        : `${country.shortName} Diplomatic Mission (New Delhi) & Destination MOFA`,
      minDays: embassyMinDays,
      maxDays: embassyMaxDays,
      daysLabel: `${embassyMinDays} – ${embassyMaxDays} Working Days`,
      officialFeeHeadline: embassyMofaFeeHeadline,
      officialFeeDetail: embassyMofaFeeDetail,
    });
  } else if (isGermany && params.docType !== "degree") {
    embassyMinDays = 5;
    embassyMaxDays = 15;
    stages.push({
      stageNumber: stages.length + 1,
      title: "German Mission / Standesamt Verification Guidance",
      authority: "German Embassy / Consulate & Sworn Translation Desk",
      minDays: embassyMinDays,
      maxDays: embassyMaxDays,
      daysLabel: "5 – 15 Working Days (Mission Dependent)",
      officialFeeHeadline: embassyMofaFeeHeadline,
      officialFeeDetail: embassyMofaFeeDetail,
    });
  }

  // Optional Stage: Translation
  const translationMinDays = params.needsTranslation ? 1 : 0;
  const translationMaxDays = params.needsTranslation ? 2 : 0;
  if (params.needsTranslation) {
    stages.push({
      stageNumber: stages.length + 1,
      title: "Certified / Sworn Language Translation",
      authority: "Embassy-Accepted & Sworn Translators (New Delhi)",
      minDays: translationMinDays,
      maxDays: translationMaxDays,
      daysLabel: "1 – 2 Working Days",
      officialFeeHeadline: "Per-Page Quoted Upfront",
      officialFeeDetail: country.translationNote,
    });
  }

  // Final Stage: Pickup & Insured Return Logistics
  const transitMin =
    effectiveRoute === "aps_direct" ? 0 : pickupOption.minTransitDays;
  const transitMax =
    effectiveRoute === "aps_direct" ? 0 : pickupOption.maxTransitDays;

  stages.push({
    stageNumber: stages.length + 1,
    title:
      effectiveRoute === "aps_direct"
        ? "Digital Readiness Audit & Document Preparation"
        : pickupOption.id === "delhi_ncr"
        ? "Same-Day Delhi NCR Pickup & Return Handover"
        : pickupOption.id === "pan_india"
        ? "Insured BlueDart / DTDC Two-Way Courier"
        : "Tracked International DHL / FedEx Logistics",
    authority: "Fatima Global Desk — Mayur Vihar Phase 1, New Delhi",
    minDays: transitMin,
    maxDays: transitMax,
    daysLabel:
      transitMax === 0
        ? "Same-Day (0 Transit Days)"
        : `+${transitMin} – ${transitMax} Working Days`,
    officialFeeHeadline: "Flat Coordination + Courier Quote",
    officialFeeDetail:
      effectiveRoute === "aps_direct"
        ? "APS India applications are submitted directly to APS New Delhi; we audit scans, name consistency & sworn German translations first."
        : pickupOption.logisticsSummary,
  });

  // Exact mathematical sum of all displayed stages (guaranteed 1-to-1 match!)
  const totalMinDays = stages.reduce((acc, s) => acc + s.minDays, 0);
  const totalMaxDays = stages.reduce((acc, s) => acc + s.maxDays, 0);

  const readyMinDate = addWorkingDays(today, totalMinDays);
  const readyMaxDate = addWorkingDays(today, totalMaxDays);
  const readyDateRangeLabel =
    effectiveRoute === "aps_direct"
      ? "4–8 Weeks (APS India) · Instant (Anabin H+)"
      : `${formatShortDate(readyMinDate)} – ${formatShortDate(readyMaxDate)}`;

  // Tailored Rejection-Prevention Alerts
  const importantAlerts: string[] = [];
  if (country.specialAlert) {
    importantAlerts.push(country.specialAlert);
  }
  if (params.isLaminated) {
    importantAlerts.push(
      "Plastic Back-Lamination Detected (+1 working day included above): MEA and Foreign Embassies strictly reject documents sealed on the reverse side. Our desk performs safe back-window release before filing."
    );
  }
  if (params.docType === "pcc") {
    importantAlerts.push(
      "PCC Recency & Issuing Rule: Only Regional Passport Office (RPO / PSK) PCC is accepted directly at MEA, and most embassies require PCC issued within the last 3 to 6 months."
    );
  }
  if (
    params.docType === "degree" &&
    country.id === "uae" &&
    effectiveRoute === "sdm"
  ) {
    importantAlerts.push(
      "UAE HRD vs. SDM Check: Most UAE work, Golden Visa & MOHRE applications accept Delhi SDM + MEA + UAE Embassy + MOFA. Confirm with your HR if they specifically mandate State HRD before starting."
    );
  }
  if (
    params.docType === "degree" &&
    country.id === "italy" &&
    effectiveRoute === "sdm"
  ) {
    importantAlerts.push(
      "Italy DOV / CIMEA Tip: For Italian public university admissions & DSU scholarships, check if your regional Italian Consulate asks for State HRD rather than Delhi SDM."
    );
  }
  if (importantAlerts.length === 0) {
    importantAlerts.push(
      "Pre-Submission Scan Audit Included Free: Share a clear photo of your certificate on WhatsApp before couriering originals so we verify name spelling, DOB match, and signature readability."
    );
  }

  const routeReadable =
    effectiveRoute === "aps_direct"
      ? "Germany APS / Anabin Route (No MEA Apostille)"
      : effectiveRoute === "germany_civil"
      ? "German Mission / Standesamt Verification (No MEA Apostille)"
      : effectiveRoute === "hrd"
      ? "Issuing-State HRD / University Verification"
      : effectiveRoute === "chamber"
      ? "Chamber of Commerce"
      : effectiveRoute === "rpo_direct"
      ? "Direct RPO PCC -> MEA"
      : "Fast-Track Delhi SDM";

  const timelineHeadlineText =
    effectiveRoute === "aps_direct"
      ? "4–8 Weeks (APS Students) / Instant (Anabin H+ Work)"
      : `${totalMinDays}–${totalMaxDays} working days (Est. ready ${readyDateRangeLabel})`;

  const whatsappLines = [
    "Hello Fatima Global Attestation, I used your Cost & Timeline Calculator and would like an exact written itemized quotation:",
    `• Destination Country: ${country.name}`,
    `• Document Type: ${docOption.label} (Qty: ${safeDocCount})`,
    `• Route: ${routeReadable}`,
    `• Pickup / City: ${pickupOption.label}`,
    `• Translation Needed: ${params.needsTranslation ? "Yes" : "No"}`,
    `• Back-Side Laminated: ${params.isLaminated ? "Yes (needs safe release)" : "No"}`,
    `• Estimated Timeline Shown: ${timelineHeadlineText}`,
    "Please confirm total cost (Govt + HRD/Embassy + Coordination + Courier) and next steps.",
  ];

  const copyableLines = [
    `Fatima Global Attestation — Cost & Timeline Estimate`,
    `Destination: ${country.name}`,
    `Document: ${docOption.label} (Qty: ${safeDocCount})`,
    `Route: ${routeReadable}`,
    `Pickup Zone: ${pickupOption.label}`,
    `Estimated Timeline: ${timelineHeadlineText}`,
    `Official MEA Fee: ${meaGovernmentFeeHeadline}`,
    `Pre-Auth Fee: ${preAuthFeeHeadline}`,
    `Embassy / MOFA Fee: ${embassyMofaFeeHeadline}`,
    `Fatima Global Fee: Flat written quote confirmed after free 2-min WhatsApp scan audit (+91 93108 62661)`,
    `Calculator URL: https://fatimaglobalattestation.com/apostille-attestation-cost-calculator`,
  ];

  return {
    country,
    docOption,
    pickupOption,
    effectiveRoute,
    routeWasLocked,
    routeLockReason,
    routeBadgeLabel,
    routeTone,
    totalMinDays,
    totalMaxDays,
    customTimelineHeadline:
      effectiveRoute === "aps_direct"
        ? "4 – 8 Weeks (APS) · Instant (Anabin)"
        : undefined,
    readyDateRangeLabel,
    readyMinDateIso: formatIsoDate(readyMinDate),
    readyMaxDateIso: formatIsoDate(readyMaxDate),
    meaGovernmentFeeHeadline,
    meaGovernmentFeeDetail,
    preAuthFeeHeadline,
    preAuthFeeDetail,
    embassyMofaFeeHeadline,
    embassyMofaFeeDetail,
    stages,
    importantAlerts,
    recommendedGuideHref: country.countryGuideHref,
    recommendedGuideLabel: `Read Complete ${country.shortName} Rules`,
    whatsappMessage: whatsappLines.join("\n"),
    copyableSummary: copyableLines.join("\n"),
  };
}
