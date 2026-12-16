import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { CountryFlag } from "./CountryFlag";
import { useClickThrottle } from "../utils/botProtection";
import { buildContextWhatsAppCtaLabel } from "../utils/whatsappCta";
import { formatGenericDocumentNoun } from "../utils/documentPhrase";
import type { DocumentCategory } from "../data/knowledgeBase";
import {
  SmartDocumentSelector,
  useSmartDocumentState,
  SMART_OTHER_DOC_VALUE,
  type SmartSelectableOption,
  type SmartDocumentMode,
} from "./SmartDocumentSelector";
import {
  SmartDestinationSelector,
  useSmartDestinationState,
  SMART_OTHER_COUNTRY_VALUE,
  type SmartDestinationMode,
} from "./SmartDestinationSelector";
import {
  FileCheck2,
  Compass,
  Globe,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Check,
  Phone,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  ClipboardList,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

export interface DirectWhatsAppConsultationBoxProps {
  /** Full name of the country or service, e.g. "State of Israel" or "State of Kuwait" */
  subjectName: string;
  /** Short name for button text, e.g. "Israel" or "Kuwait" */
  shortName?: string;
  /** Optional ISO-2 country code to render the official country flag */
  countryIsoCode?: string;
  /** Optional route badge, e.g. "Hague Apostille" or "Embassy Legalization" */
  routeBadge?: string;
  /** Optional custom kicker badge text */
  kickerText?: string;
}

interface Step1ProfileConfig {
  label: string;
  helperText: string;
  placeholder: string;
  mode: SmartDocumentMode;
  priorityCategory?: DocumentCategory;
  customOptions?: SmartSelectableOption[];
  includeMultipleOption?: boolean;
  multipleOptionLabel?: string;
  otherOptionLabel: string;
  customPlaceholder: string;
  customKind: "document" | "purpose" | "details";
}

type Step2ProfileConfig =
  | {
      kind: "country";
      label: string;
      helperText: string;
      destinationMode: SmartDestinationMode;
      includeDomesticIndia?: boolean;
      contextLabel: string;
    }
  | {
      kind: "selector";
      label: string;
      helperText: string;
      placeholder: string;
      mode: SmartDocumentMode;
      priorityCategory?: DocumentCategory;
      customOptions?: SmartSelectableOption[];
      includeMultipleOption?: boolean;
      otherOptionLabel: string;
      customPlaceholder: string;
      customKind: "document" | "purpose" | "details";
    };

interface ContextProfile {
  inferredIsoCode?: string;
  resolvedShortName: string;
  resolvedSubtitle: string;
  step1: Step1ProfileConfig;
  step2: Step2ProfileConfig;
}

const DEFAULT_PURPOSE_OPTIONS: SmartSelectableOption[] = [
  {
    label: "Employment Visa / Overseas Work Permit",
    value: "Employment Visa / Overseas Work Permit",
    shortTag: "Employment Visa",
    group: "Common Purposes",
    badge: "Work",
    badgeTone: "teal",
    keywords: ["job", "work", "employment", "company", "offer", "salary", "visa"],
  },
  {
    label: "Higher Education / Foreign University Admission",
    value: "Higher Education / Foreign University Admission",
    shortTag: "Higher Education",
    group: "Common Purposes",
    badge: "Study",
    badgeTone: "indigo",
    keywords: ["student", "university", "college", "admission", "study", "masters", "bachelors", "dov", "aps"],
  },
  {
    label: "Family / Spouse / Dependent Visa Sponsorship",
    value: "Family / Spouse / Dependent Visa Sponsorship",
    shortTag: "Family / Spouse Visa",
    group: "Common Purposes",
    badge: "Family",
    badgeTone: "emerald",
    keywords: ["spouse", "wife", "husband", "child", "dependent", "family", "reunion"],
  },
  {
    label: "Professional / Medical Licensing (DataFlow / DHA / MOH / SCFHS)",
    value: "Professional / Medical Licensing (DataFlow / DHA / MOH / SCFHS)",
    shortTag: "Professional Licensing",
    group: "Common Purposes",
    badge: "Licensing",
    badgeTone: "amber",
    keywords: ["nurse", "doctor", "engineer", "dataflow", "scfhs", "dha", "moh", "prometric", "license"],
  },
  {
    label: "Commercial Export / Corporate Branch / Bank Setup",
    value: "Commercial Export / Corporate Branch / Bank Setup",
    shortTag: "Business / Export",
    group: "Business & Legal",
    badge: "Corporate",
    badgeTone: "amber",
    keywords: ["business", "export", "company", "invoice", "customs", "chamber", "tender", "branch"],
  },
  {
    label: "Legal / Property / Court / Power of Attorney / Heirship",
    value: "Legal / Property / Court / Power of Attorney / Heirship",
    shortTag: "Legal / Court / POA",
    group: "Business & Legal",
    badge: "Legal",
    badgeTone: "slate",
    keywords: ["poa", "wakala", "court", "property", "claim", "legal", "heir", "affidavit"],
  },
  {
    label: "Permanent Residency (PR) / Civil Marriage / Citizenship",
    value: "Permanent Residency (PR) / Civil Marriage / Citizenship",
    shortTag: "PR / Civil Registry",
    group: "Business & Legal",
    badge: "Residency",
    badgeTone: "teal",
    keywords: ["pr", "residency", "citizenship", "marriage", "civil", "immigration", "standesamt"],
  },
];

const VISA_STAGE_OPTIONS: SmartSelectableOption[] = [
  {
    label: "Original Document Ready — Need Complete Attestation / Apostille",
    value: "Original Document Ready — Need Complete Attestation / Apostille",
    shortTag: "Complete Process",
    group: "Current Stage",
    badge: "Full Service",
    badgeTone: "teal",
    keywords: ["original", "fresh", "start", "complete", "full", "new"],
  },
  {
    label: "Need State HRD / Home Dept / SDM + MEA Verification",
    value: "Need State HRD / Home Dept / SDM + MEA Verification",
    shortTag: "State / SDM + MEA",
    group: "Current Stage",
    badge: "Pre-Check",
    badgeTone: "indigo",
    keywords: ["hrd", "sdm", "home", "state", "mea"],
  },
  {
    label: "Need Certified Foreign Translation + Apostille / Embassy",
    value: "Need Certified Foreign Translation + Apostille / Embassy",
    shortTag: "Translation + Legalization",
    group: "Current Stage",
    badge: "Translation",
    badgeTone: "amber",
    keywords: ["translate", "translation", "italian", "german", "arabic", "french", "spanish"],
  },
  {
    label: "Urgent / Express Visa Deadline — Need Fastest Legal Route",
    value: "Urgent / Express Visa Deadline — Need Fastest Legal Route",
    shortTag: "Urgent / Express",
    group: "Current Stage",
    badge: "Priority",
    badgeTone: "emerald",
    keywords: ["urgent", "fast", "express", "deadline", "appointment", "vfs"],
  },
  {
    label: "Unsure About Document Requirements — Need Specialist Pre-Check",
    value: "Unsure About Document Requirements — Need Specialist Pre-Check",
    shortTag: "Pre-Check Guidance",
    group: "Current Stage",
    badge: "Guidance",
    badgeTone: "slate",
    keywords: ["unsure", "check", "help", "guide", "confirm", "verify"],
  },
];

function getContextProfile(
  subjectName: string,
  shortName?: string,
  countryIsoCode?: string
): ContextProfile {
  const lower = `${subjectName} ${shortName || ""}`.toLowerCase();

  // 1. Saudi Arabia Death Claim / Legal Heir / Wakala (Country fixed = SA)
  if (
    lower.includes("death claim") ||
    lower.includes("inheritance") ||
    lower.includes("warisana") ||
    lower.includes("wakala")
  ) {
    return {
      inferredIsoCode: "SA",
      resolvedShortName: "Saudi Death Claim",
      resolvedSubtitle:
        "Search or select your claim dossier stage and KSA claim authority below to open a pre-filled WhatsApp consultation with our New Delhi Saudi legal desk.",
      step1: {
        label: "Select Claim Document / Dossier Stage",
        helperText: "Search or pick the claim documents your family currently holds.",
        placeholder: "Search or select claim document (e.g., Wakala, Legal Heir)...",
        mode: "custom-list",
        customOptions: [
          {
            label: "Complete Saudi Death Claim Dossier (Legal Heir + Wakala + Death Cert)",
            value: "Complete Saudi Death Claim Dossier (Legal Heir Certificate + Sharia Wakala + Death Certificate)",
            shortTag: "Complete Claim Dossier",
            group: "Saudi Death Claim Documents",
            badge: "Full Set",
            badgeTone: "emerald",
            keywords: ["complete", "all", "full", "dossier", "legal heir", "wakala", "death"],
          },
          {
            label: "Special Power of Attorney (Sharia Wakala) for KSA Representative / Embassy",
            value: "Special Power of Attorney (Sharia Wakala) for KSA Representative / Indian Embassy",
            shortTag: "Sharia Wakala (POA)",
            group: "Saudi Death Claim Documents",
            badge: "POA / Wakala",
            badgeTone: "indigo",
            keywords: ["wakala", "poa", "power of attorney", "sharia", "representative"],
          },
          {
            label: "Legal Heir / Warisana / Family Succession Certificate",
            value: "Legal Heir / Warisana / Succession Certificate Attestation",
            shortTag: "Legal Heir Certificate",
            group: "Saudi Death Claim Documents",
            badge: "Heirship",
            badgeTone: "teal",
            keywords: ["legal heir", "warisana", "succession", "family", "tehsildar", "sdm"],
          },
          {
            label: "Guardianship Certificate (Walayatnama — Minor Children Legal Heirs)",
            value: "Guardianship Certificate (Walayatnama for Minor Children Legal Heirs)",
            shortTag: "Guardianship (Minors)",
            group: "Saudi Death Claim Documents",
            badge: "Minors",
            badgeTone: "amber",
            keywords: ["minor", "children", "guardian", "walayatnama", "court"],
          },
          {
            label: "Death Certificate, Police / Medical Report & Certified Arabic Translation",
            value: "Death Certificate, Hospital/Police Report & Certified Arabic Translation",
            shortTag: "Death & Medical Records",
            group: "Saudi Death Claim Documents",
            badge: "Arabic + Attest",
            badgeTone: "slate",
            keywords: ["death", "police", "medical", "arabic", "translation", "hospital"],
          },
        ],
        otherOptionLabel: "Other Saudi Death Claim / Legal Document (Specify)",
        customPlaceholder: "Type your specific Saudi claim document...",
        customKind: "document",
      },
      step2: {
        kind: "selector",
        label: "Select Claim Type / KSA Authority",
        helperText: "Choose the compensation or settlement body in Saudi Arabia.",
        placeholder: "Search or select KSA claim type (e.g., EOSB, GOSI, Diyyah)...",
        mode: "custom-list",
        customOptions: [
          {
            label: "End-of-Service Benefits (EOSB) & Unpaid Employer Dues",
            value: "End-of-Service Benefits (EOSB) & Unpaid Employer Dues",
            shortTag: "EOSB / Employer Dues",
            group: "KSA Settlement Types",
            badge: "Employer",
            badgeTone: "teal",
            keywords: ["eosb", "employer", "company", "salary", "gratuity", "dues"],
          },
          {
            label: "GOSI (Social Insurance) Death / Workplace Compensation",
            value: "GOSI (Social Insurance) Death / Workplace Compensation",
            shortTag: "GOSI Compensation",
            group: "KSA Settlement Types",
            badge: "GOSI",
            badgeTone: "indigo",
            keywords: ["gosi", "insurance", "workplace", "pension", "social"],
          },
          {
            label: "Traffic / Accident Compensation & Sharia Court Claim (Diyyah)",
            value: "Traffic / Accident Compensation & Sharia Court Claim (Diyyah)",
            shortTag: "Accident / Diyyah",
            group: "KSA Settlement Types",
            badge: "Sharia Court",
            badgeTone: "amber",
            keywords: ["accident", "traffic", "diyyah", "blood money", "sharia", "court"],
          },
          {
            label: "Saudi Bank Account Closure & Frozen Balance Release",
            value: "Saudi Bank Account Closure & Frozen Balance Release",
            shortTag: "Saudi Bank Release",
            group: "KSA Settlement Types",
            badge: "Banking",
            badgeTone: "emerald",
            keywords: ["bank", "account", "balance", "frozen", "al rajhi", "snb"],
          },
          {
            label: "Indian Embassy Riyadh / Consulate Jeddah Welfare Filing",
            value: "Indian Embassy Riyadh / Consulate Jeddah Welfare Filing",
            shortTag: "Embassy Welfare Filing",
            group: "KSA Settlement Types",
            badge: "Embassy",
            badgeTone: "slate",
            keywords: ["riyadh", "jeddah", "indian embassy", "consulate", "welfare"],
          },
        ],
        otherOptionLabel: "Other Saudi Claim / Authority (Specify)",
        customPlaceholder: "Type your specific KSA settlement or authority...",
        customKind: "purpose",
      },
    };
  }

  // 2. Certified Document Translation Services (Language Pair + 69+ Document Selector)
  if (lower.includes("translation")) {
    return {
      resolvedShortName: "Document Translation",
      resolvedSubtitle:
        "Search or select your required language pair and exact Indian document below to get an instant WhatsApp quote for certified translation + MEA/Embassy attestation.",
      step1: {
        label: "Select Required Language Pair",
        helperText: "Search by target or source language.",
        placeholder: "Search or select language (e.g., Arabic, German, Italian, Hindi)...",
        mode: "custom-list",
        customOptions: [
          {
            label: "Arabic ↔ English Certified Legal Translation (KSA / UAE / GCC)",
            value: "Arabic to/from English Certified Translation",
            shortTag: "Arabic ↔ English",
            group: "Gulf & Middle East",
            badge: "KSA / UAE",
            badgeTone: "teal",
            keywords: ["arabic", "saudi", "uae", "qatar", "kuwait", "oman", "gcc"],
          },
          {
            label: "Italian ↔ English Sworn / Certified Translation (DOV / Visa)",
            value: "Italian to/from English Certified Translation",
            shortTag: "Italian ↔ English",
            group: "European Languages",
            badge: "Italy DOV",
            badgeTone: "indigo",
            keywords: ["italian", "italy", "dov", "cimea"],
          },
          {
            label: "German ↔ English Certified Translation (Standesamt / Visa)",
            value: "German to/from English Certified Translation",
            shortTag: "German ↔ English",
            group: "European Languages",
            badge: "Germany",
            badgeTone: "indigo",
            keywords: ["german", "germany", "austria", "switzerland", "standesamt"],
          },
          {
            label: "French / Spanish / Portuguese / Dutch ↔ English Translation",
            value: "French / Spanish / Portuguese / Dutch Certified Translation",
            shortTag: "French / Spanish / EU",
            group: "European Languages",
            badge: "Europe",
            badgeTone: "indigo",
            keywords: ["french", "france", "spanish", "spain", "portuguese", "portugal", "dutch", "netherlands", "polish"],
          },
          {
            label: "Greek ↔ English Certified Translation (Greece / Cyprus)",
            value: "Greek to/from English Certified Translation",
            shortTag: "Greek ↔ English",
            group: "European Languages",
            badge: "Greece / Cyprus",
            badgeTone: "indigo",
            keywords: ["greek", "greece", "cyprus", "athens", "metaklisi", "doatap", "golden visa"],
          },
          {
            label: "Hindi ↔ English Certified Translation (MEA / Embassy / Visa)",
            value: "Hindi to/from English Certified Translation",
            shortTag: "Hindi ↔ English",
            group: "Indian Languages",
            badge: "Hindi",
            badgeTone: "amber",
            keywords: ["hindi", "english", "indian"],
          },
          {
            label: "Regional Indian Language (Urdu / Tamil / Marathi / Punjabi / Gujarati / Malayalam) → English",
            value: "Regional Indian Language to English Certified Translation",
            shortTag: "Regional → English",
            group: "Indian Languages",
            badge: "Regional",
            badgeTone: "emerald",
            keywords: ["urdu", "tamil", "marathi", "punjabi", "gujarati", "bengali", "telugu", "malayalam", "kannada", "nikahnama"],
          },
          {
            label: "Russian / Chinese / Japanese / Korean / Hebrew ↔ English",
            value: "Russian / Chinese / Japanese / Korean / Hebrew Certified Translation",
            shortTag: "Global Languages",
            group: "International Languages",
            badge: "Global",
            badgeTone: "slate",
            keywords: ["russian", "chinese", "mandarin", "japanese", "korean", "hebrew", "israel"],
          },
        ],
        otherOptionLabel: "Other Language Pair (Specify Languages)",
        customPlaceholder: "e.g., Polish to English, Turkish to English...",
        customKind: "details",
      },
      step2: {
        kind: "selector",
        label: "Select Document to Translate (69+)",
        helperText: "Search across all 69 Indian documents or type your own.",
        placeholder: "Search or select document (e.g., Marriage, Birth, Degree, Wakala)...",
        mode: "catalog-all",
        includeMultipleOption: true,
        otherOptionLabel: "Other Document for Translation (Specify)",
        customPlaceholder: "Type valid document name (e.g., Nikahnama, Court Order)...",
        customKind: "document",
      },
    };
  }

  // 3. Dedicated Country Pages & Country-Specific Visa Checklist Pages (Country is ALREADY fixed!)
  if (countryIsoCode) {
    const cleanShort =
      shortName && shortName.length <= 28
        ? shortName
        : subjectName.replace(/\s+Services.*$/i, "").replace(/\s+from India.*$/i, "");
    const isSpecificVisaPage = lower.includes("visa");

    return {
      inferredIsoCode: countryIsoCode,
      resolvedShortName: cleanShort,
      resolvedSubtitle: isSpecificVisaPage
        ? `Search or select your exact Indian document and current readiness stage below to get an instant ${cleanShort} visa legalization quote on WhatsApp.`
        : `Search or select your exact Indian document (69+ covered) and intended purpose for ${cleanShort} below — nothing is pre-selected so your WhatsApp enquiry stays 100% accurate.`,
      step1: {
        label: "Select Your Document (69+)",
        helperText: "Search by document name (e.g. Degree, Marriage, PCC, Invoice).",
        placeholder: "Search or select document (e.g., Degree, Birth, Marriage, PCC)...",
        mode: "catalog-all",
        includeMultipleOption: true,
        multipleOptionLabel: isSpecificVisaPage
          ? "Complete Visa Document Set (Multiple Certificates)"
          : "Multiple / Combined Document Set",
        otherOptionLabel: "Other Document (Specify Document Name)",
        customPlaceholder: "Type valid document name (e.g., Bonafide, Adoption Deed)...",
        customKind: "document",
      },
      step2: {
        kind: "selector",
        label: isSpecificVisaPage
          ? "Select Current Document Stage"
          : "Select Intended Purpose",
        helperText: isSpecificVisaPage
          ? "Tell us where you are in the legalization process."
          : `Tell us why you are submitting this document in ${cleanShort}.`,
        placeholder: isSpecificVisaPage
          ? "Search or select your current stage (e.g., Original Ready, Urgent)..."
          : "Search or select purpose (e.g., Employment, Higher Study, Family Visa)...",
        mode: "custom-list",
        customOptions: isSpecificVisaPage
          ? VISA_STAGE_OPTIONS
          : DEFAULT_PURPOSE_OPTIONS,
        otherOptionLabel: isSpecificVisaPage
          ? "Other Requirement / Stage (Specify)"
          : "Other Purpose (Specify Purpose)",
        customPlaceholder: isSpecificVisaPage
          ? "Describe your current document status..."
          : "Type valid purpose (e.g., Nursing License, Property Sale)...",
        customKind: "purpose",
      },
    };
  }

  // 4. Personal Document Attestation Page (Personal Docs First + 125+ Countries)
  if (lower.includes("personal document")) {
    return {
      resolvedShortName: "Personal Documents",
      resolvedSubtitle:
        "Search or select your personal document and destination country (125+ covered) below to confirm whether Delhi SDM or State Home Dept + MEA Apostille / Embassy is needed.",
      step1: {
        label: "Select Personal Document",
        helperText: "Personal & civil certificates shown first; all 69 docs searchable.",
        placeholder: "Search or select personal document (e.g., Birth, Marriage, PCC)...",
        mode: "catalog-category",
        priorityCategory: "personal",
        includeMultipleOption: true,
        multipleOptionLabel: "Multiple Personal Documents (Combined Set)",
        otherOptionLabel: "Other Personal Document (Specify)",
        customPlaceholder: "Type valid personal document (e.g., Single Status, Nikahnama)...",
        customKind: "document",
      },
      step2: {
        kind: "country",
        label: "Select Destination Country (125+)",
        helperText: "Search any Hague Apostille or Embassy/MOFA country worldwide.",
        destinationMode: "all",
        contextLabel: "Personal Document Attestation / Apostille",
      },
    };
  }

  // 5. State HRD & Home Department (GAD) Attestation (HRD/GAD Route + 125+ Countries)
  if (
    lower.includes("state hrd") ||
    lower.includes("home department") ||
    lower.includes("gad")
  ) {
    return {
      resolvedShortName: "State HRD / Home Dept",
      resolvedSubtitle:
        "Search or select your document/verification need and destination country (125+) below to confirm whether State HRD/GAD is mandatory or faster Delhi SDM + MEA is accepted.",
      step1: {
        label: "Select Document / State Authority Route",
        helperText: "Choose whether you need State HRD, Home Dept, or SDM eligibility check.",
        placeholder: "Search or select route (e.g., Degree State HRD, Home Dept, SDM)...",
        mode: "custom-list",
        customOptions: [
          {
            label: "University Degree / Marksheet — State HRD (Higher Education Dept)",
            value: "University Degree / Marksheet via State HRD (Higher Education Dept)",
            shortTag: "State HRD (Degree)",
            group: "State Authentication Routes",
            badge: "Educational",
            badgeTone: "indigo",
            keywords: ["degree", "marksheet", "hrd", "university", "education", "diploma"],
          },
          {
            label: "Birth / Marriage / PCC — State Home Department / GAD",
            value: "Civil Certificate (Birth / Marriage / PCC) via State Home Dept / GAD",
            shortTag: "State Home Dept / GAD",
            group: "State Authentication Routes",
            badge: "Personal",
            badgeTone: "teal",
            keywords: ["birth", "marriage", "pcc", "home", "gad", "mantralaya", "norka"],
          },
          {
            label: "Check Fastest Alternative: Delhi SDM + MEA Apostille / Attestation",
            value: "Check Eligibility for Faster Delhi SDM + MEA Route",
            shortTag: "SDM Eligibility Check",
            group: "State Authentication Routes",
            badge: "Fast Track",
            badgeTone: "emerald",
            keywords: ["sdm", "fast", "delhi", "alternative", "check"],
          },
          {
            label: "Already State HRD / Home Dept Stamped → Need MEA / Embassy",
            value: "MEA Apostille / Embassy Stamp on Existing State HRD / GAD",
            shortTag: "MEA on Existing HRD",
            group: "State Authentication Routes",
            badge: "Next Step",
            badgeTone: "amber",
            keywords: ["already", "stamped", "mea", "apostille", "embassy"],
          },
        ],
        otherOptionLabel: "Other State HRD / Home Dept Document (Specify)",
        customPlaceholder: "Type your document and issuing Indian state...",
        customKind: "document",
      },
      step2: {
        kind: "country",
        label: "Select Destination Country (125+)",
        helperText: "Helps confirm whether State HRD is mandatory for your country.",
        destinationMode: "all",
        contextLabel: "State HRD / Home Dept & MEA",
      },
    };
  }

  // 6. Single Status / Bachelorhood Certificate Apostille (Single Status Stage + 125+ Countries)
  if (
    lower.includes("single status") ||
    lower.includes("bachelorhood") ||
    lower.includes("unmarried")
  ) {
    return {
      resolvedShortName: "Single Status Apostille",
      resolvedSubtitle:
        "Select your marital status document and marriage destination country (125+) below so our desk confirms the exact Affidavit wording, translation, and SDM + MEA route.",
      step1: {
        label: "Select Single Status Document Stage",
        helperText: "Choose the affidavit or combined pack you need.",
        placeholder: "Search or select Single Status option...",
        mode: "custom-list",
        customOptions: [
          {
            label: "Single Status / Bachelorhood Affidavit (Never Married) + SDM + MEA",
            value: "Single Status / Bachelorhood Affidavit (Never Married) + SDM + MEA",
            shortTag: "Never Married Affidavit",
            group: "Single Status Options",
            badge: "Standard",
            badgeTone: "teal",
            keywords: ["never married", "bachelor", "unmarried", "single", "cenomar"],
          },
          {
            label: "Single Status + Birth Certificate Combined Marriage Pack",
            value: "Single Status Affidavit + Birth Certificate Combined Marriage Apostille",
            shortTag: "Single Status + Birth",
            group: "Single Status Options",
            badge: "Combo Pack",
            badgeTone: "emerald",
            keywords: ["birth", "combined", "marriage", "pack", "both"],
          },
          {
            label: "Divorced / Widowed Free-to-Marry Affidavit + Court Decree / Death Cert",
            value: "Divorced / Widowed Free-to-Marry Affidavit + Court Decree / Death Cert",
            shortTag: "Divorced / Widowed",
            group: "Single Status Options",
            badge: "Special Case",
            badgeTone: "amber",
            keywords: ["divorce", "divorced", "widowed", "decree", "remarriage"],
          },
          {
            label: "Sworn Foreign Language Translation + SDM + MEA Apostille",
            value: "Single Status Affidavit + Sworn Foreign Translation + MEA Apostille",
            shortTag: "With Translation",
            group: "Single Status Options",
            badge: "Translation",
            badgeTone: "indigo",
            keywords: ["translation", "italian", "german", "french", "spanish"],
          },
        ],
        otherOptionLabel: "Other Marriage / Single Status Supporting Document (Specify)",
        customPlaceholder: "Type your specific marriage/affidavit document...",
        customKind: "document",
      },
      step2: {
        kind: "country",
        label: "Select Marriage Destination Country (125+)",
        helperText: "Search the country where your civil marriage will be registered.",
        destinationMode: "hague-first",
        contextLabel: "Single Status Certificate Apostille / Attestation",
      },
    };
  }

  // 7. Power of Attorney (POA) & Legal Affidavits (POA Type + 125+ Countries)
  if (
    lower.includes("power of attorney") ||
    lower.includes("poa") ||
    lower.includes("affidavit")
  ) {
    return {
      resolvedShortName: "POA & Affidavit Apostille",
      resolvedSubtitle:
        "Select your POA or Affidavit category and destination country (125+) below so we assign the exact SDM (Personal) or Chamber of Commerce (Corporate) chain.",
      step1: {
        label: "Select POA / Affidavit Category",
        helperText: "Search personal POA, corporate POA, or legal affidavit.",
        placeholder: "Search or select POA / Affidavit type...",
        mode: "custom-list",
        customOptions: [
          {
            label: "Personal Property / Banking / Litigation Power of Attorney (SDM + MEA)",
            value: "Personal Power of Attorney (Property / Bank / Court) via SDM + MEA",
            shortTag: "Personal POA",
            group: "POA & Legal Documents",
            badge: "SDM Route",
            badgeTone: "teal",
            keywords: ["property", "bank", "court", "personal", "poa", "litigation"],
          },
          {
            label: "One-and-the-Same Person / Name-Change / Sponsorship Affidavit / Child NOC",
            value: "Personal Affidavit (Name Mismatch / Sponsorship / Child NOC)",
            shortTag: "Affidavit / NOC",
            group: "POA & Legal Documents",
            badge: "Affidavit",
            badgeTone: "indigo",
            keywords: ["name", "same person", "affidavit", "noc", "sponsor", "child"],
          },
          {
            label: "Corporate / Export / Director POA (Chamber of Commerce + MEA / Embassy)",
            value: "Corporate Power of Attorney (Chamber of Commerce + MEA / Embassy)",
            shortTag: "Corporate Chamber POA",
            group: "POA & Legal Documents",
            badge: "Chamber Route",
            badgeTone: "amber",
            keywords: ["corporate", "company", "director", "board", "chamber", "business"],
          },
          {
            label: "Saudi Arabia Personal / Court Wakala (+ Arabic Translation)",
            value: "Saudi Arabia Legal Wakala + Arabic Translation + MEA / Embassy",
            shortTag: "Saudi Wakala",
            group: "POA & Legal Documents",
            badge: "Saudi / Arabic",
            badgeTone: "emerald",
            keywords: ["saudi", "wakala", "arabic", "ksa"],
          },
        ],
        otherOptionLabel: "Other POA / Legal Affidavit Document (Specify)",
        customPlaceholder: "Type your specific POA or affidavit...",
        customKind: "document",
      },
      step2: {
        kind: "country",
        label: "Select Destination Country (125+)",
        helperText: "Search the country where this POA/Affidavit will be submitted.",
        destinationMode: "all",
        includeDomesticIndia: true,
        contextLabel: "POA & Affidavit Apostille / Attestation",
      },
    };
  }

  // 8. Worldwide Death Certificate Apostille (non-Saudi)
  if (lower.includes("death certificate")) {
    return {
      resolvedShortName: "Death Certificate Apostille",
      resolvedSubtitle:
        "Select your Death Certificate dossier and destination country (125+) below for gentle, verified SDM + MEA Apostille or Embassy handling.",
      step1: {
        label: "Select Death Certificate & Supporting Records",
        helperText: "Choose single certificate or combined legal heir/translation set.",
        placeholder: "Search or select death certificate option...",
        mode: "custom-list",
        customOptions: [
          {
            label: "Municipal / CRS QR Death Certificate (Single Document)",
            value: "Municipal / CRS Death Certificate Authentication",
            shortTag: "Death Certificate",
            group: "Death Certificate Options",
            badge: "Single Doc",
            badgeTone: "teal",
            keywords: ["municipal", "crs", "qr", "single", "death"],
          },
          {
            label: "Death Certificate + Legal Heir / Relationship Affidavit Set",
            value: "Death Certificate + Legal Heir / Relationship Affidavit Combined Dossier",
            shortTag: "Death + Legal Heir",
            group: "Death Certificate Options",
            badge: "Combined Set",
            badgeTone: "indigo",
            keywords: ["legal heir", "relationship", "affidavit", "estate", "bank"],
          },
          {
            label: "Regional Language Death Certificate + Certified Translation + Apostille",
            value: "Regional Death Certificate + Certified Translation + SDM + MEA",
            shortTag: "Translation + Apostille",
            group: "Death Certificate Options",
            badge: "With Translation",
            badgeTone: "amber",
            keywords: ["hindi", "regional", "translation", "english"],
          },
        ],
        otherOptionLabel: "Other Death / Estate Claim Document (Specify)",
        customPlaceholder: "Type your specific claim or probate document...",
        customKind: "document",
      },
      step2: {
        kind: "country",
        label: "Select Destination Country (125+)",
        helperText: "Search the country where the insurance/bank/estate claim is filed.",
        destinationMode: "all",
        contextLabel: "Death Certificate Apostille / Attestation",
      },
    };
  }

  // 9. Experience Letter, Salary & Medical Certificate Apostille
  if (lower.includes("experience") || lower.includes("medical certificate")) {
    return {
      resolvedShortName: "Experience & Medical Apostille",
      resolvedSubtitle:
        "Select your employment or medical certificate and destination country (125+) below to confirm HR letterhead seals, doctor registration numbers, and MEA/Embassy rules.",
      step1: {
        label: "Select Employment or Medical Document",
        helperText: "Search experience, salary, medical fitness, or healthcare docs.",
        placeholder: "Search or select experience / medical document...",
        mode: "custom-list",
        customOptions: [
          {
            label: "Company Experience / Relieving Letter (Signed on Letterhead)",
            value: "Experience / Relieving Letter on Company Letterhead + SDM + MEA",
            shortTag: "Experience Letter",
            group: "Employment & Medical Documents",
            badge: "Employment",
            badgeTone: "teal",
            keywords: ["experience", "relieving", "hr", "letterhead", "company"],
          },
          {
            label: "Medical Fitness Certificate (Registered MBBS/MD Physician Seal)",
            value: "Medical Fitness Certificate (Doctor Seal & Reg. No.) + SDM + MEA",
            shortTag: "Medical Fitness Cert",
            group: "Employment & Medical Documents",
            badge: "Medical",
            badgeTone: "emerald",
            keywords: ["medical", "fitness", "doctor", "mbbs", "hospital", "israel"],
          },
          {
            label: "Salary Certificate / Employment Verification + PCC Work Permit Set",
            value: "Salary Certificate / Experience + PCC Work Permit Bundle",
            shortTag: "Work Visa Bundle",
            group: "Employment & Medical Documents",
            badge: "Work Bundle",
            badgeTone: "indigo",
            keywords: ["salary", "pcc", "work permit", "bundle", "visa"],
          },
          {
            label: "Nursing / Healthcare Registration or Good Standing Certificate",
            value: "Nursing / Healthcare Good Standing & Experience Verification",
            shortTag: "Healthcare / Nursing",
            group: "Employment & Medical Documents",
            badge: "Healthcare",
            badgeTone: "amber",
            keywords: ["nursing", "good standing", "council", "healthcare", "dataflow"],
          },
        ],
        otherOptionLabel: "Other Employment / Medical Document (Specify)",
        customPlaceholder: "Type your specific work or medical certificate...",
        customKind: "document",
      },
      step2: {
        kind: "country",
        label: "Select Destination Country (125+)",
        helperText: "Search your work-visa or licensing destination country.",
        destinationMode: "all",
        contextLabel: "Experience & Medical Certificate Apostille / Attestation",
      },
    };
  }

  // 10. Commercial Documents / Chamber of Commerce
  if (lower.includes("commercial") || lower.includes("chamber of commerce")) {
    return {
      resolvedShortName: "Commercial Attestation",
      resolvedSubtitle:
        "Search or select your corporate/export document and destination country (125+) below for Chamber of Commerce, MEA, and Embassy legalization.",
      step1: {
        label: "Select Commercial / Corporate Document",
        helperText: "Commercial & export documents shown first; all 69 docs searchable.",
        placeholder: "Search or select commercial doc (e.g., Invoice, COO, Board Resolution)...",
        mode: "catalog-category",
        priorityCategory: "commercial",
        includeMultipleOption: true,
        multipleOptionLabel: "Multiple Export / Corporate Documents (Combined Set)",
        otherOptionLabel: "Other Commercial / Export Document (Specify)",
        customPlaceholder: "Type valid commercial document (e.g., Free Sale, GMP)...",
        customKind: "document",
      },
      step2: {
        kind: "country",
        label: "Select Destination Country (125+)",
        helperText: "Search the importing or overseas corporate registration country.",
        destinationMode: lower.includes("apostille") ? "hague-first" : "all",
        contextLabel: "Commercial / Chamber of Commerce Attestation",
      },
    };
  }

  // 11. Educational / Degree / HRD Attestation
  if (
    lower.includes("degree") ||
    lower.includes("educational") ||
    lower.includes("hrd")
  ) {
    return {
      resolvedShortName: "Degree Attestation",
      resolvedSubtitle:
        "Search or select your academic qualification and destination country (125+) below to confirm whether Delhi SDM + MEA or State HRD + MEA/Embassy is required.",
      step1: {
        label: "Select Educational Qualification",
        helperText: "Educational documents shown first; all 69 docs searchable.",
        placeholder: "Search or select document (e.g., Degree, Diploma, Marksheet, Transcript)...",
        mode: "catalog-category",
        priorityCategory: "educational",
        includeMultipleOption: true,
        multipleOptionLabel: "Degree + Final Marksheets + Bonafide (Combined Set)",
        otherOptionLabel: "Other Educational / Academic Document (Specify)",
        customPlaceholder: "Type valid academic document (e.g., Provisional Degree, Migration)...",
        customKind: "document",
      },
      step2: {
        kind: "country",
        label: "Select Destination Country (125+)",
        helperText: "Search any Hague Apostille or Embassy/MOFA country worldwide.",
        destinationMode: lower.includes("apostille") ? "hague-first" : "all",
        contextLabel: "Degree / Educational Attestation",
      },
    };
  }

  // 12. MOFA Attestation Services (All 69 Docs + Embassy/MOFA-First 125+ Countries)
  if (lower.includes("mofa attestation")) {
    return {
      resolvedShortName: "MOFA Attestation",
      resolvedSubtitle:
        "Search or select your Indian document and destination MOFA country below to get an instant WhatsApp quote covering MEA, Embassy, and overseas MOFA.",
      step1: {
        label: "Select Your Document (69+)",
        helperText: "Search across Educational, Personal, Legal, and Commercial docs.",
        placeholder: "Search or select document (e.g., Degree, Marriage, Birth, POA, Invoice)...",
        mode: "catalog-all",
        includeMultipleOption: true,
        multipleOptionLabel: "Multiple Documents / Qatar 3-Doc Set",
        otherOptionLabel: "Other Document for MOFA Attestation (Specify)",
        customPlaceholder: "Type valid document name...",
        customKind: "document",
      },
      step2: {
        kind: "country",
        label: "Select Destination MOFA Country (125+)",
        helperText: "UAE, Qatar, Kuwait, Saudi Arabia & Embassy nations prioritized.",
        destinationMode: "embassy-first",
        contextLabel: "Embassy & MOFA Attestation",
      },
    };
  }

  // 13. General Service Pages (SDM + Apostille, Apostille Only, e-Sanad, MEA Attestation, Embassy Legalization, Visa Directory, Birth/Marriage/PCC Dedicated Guides)
  const cleanShort =
    shortName && shortName.length <= 28
      ? shortName
      : subjectName
          .replace(/\s+Services.*$/i, "")
          .replace(/\s+from India.*$/i, "");

  const isApostilleFocused =
    lower.includes("apostille") || lower.includes("e-sanad");
  const isEmbassyFocused =
    lower.includes("embassy") ||
    lower.includes("mea attestation") ||
    lower.includes("sdm + mea");

  return {
    resolvedShortName: cleanShort,
    resolvedSubtitle:
      "Search or select your exact Indian document (69+ covered) and destination country (125+) below to confirm the right route and get an instant WhatsApp quote.",
    step1: {
      label: "Select Your Document (69+)",
      helperText: "Search any Indian Educational, Personal, Legal, or Commercial document.",
      placeholder: "Search or select document (e.g., Degree, Birth, Marriage, PCC)...",
      mode: "catalog-all",
      includeMultipleOption: true,
      otherOptionLabel: "Other Document (Specify Document Name)",
      customPlaceholder: "Type valid document name (e.g., Bonafide, Adoption Deed)...",
      customKind: "document",
    },
    step2: {
      kind: "country",
      label: "Select Destination Country (125+)",
      helperText: "Search across 125+ Hague Apostille & Embassy/MOFA countries.",
      destinationMode: isApostilleFocused
        ? "hague-first"
        : isEmbassyFocused
        ? "embassy-first"
        : "all",
      contextLabel: cleanShort || "Document Attestation / Apostille",
    },
  };
}

export const DirectWhatsAppConsultationBox: React.FC<
  DirectWhatsAppConsultationBoxProps
> = ({
  subjectName,
  shortName,
  countryIsoCode,
  routeBadge,
  kickerText = "Direct Country Desk Consultation",
}) => {
  const profile = useMemo(
    () => getContextProfile(subjectName, shortName, countryIsoCode),
    [subjectName, shortName, countryIsoCode]
  );

  // Step 1 & Step 2 states — NEVER auto-selected on page load!
  const step1State = useSmartDocumentState({
    initialValue: "",
    customKind: profile.step1.customKind,
  });

  const step2CountryState = useSmartDestinationState({
    initialCountry: "",
    docCategory: step1State.inferredCategory,
    docType: step1State.effectiveLabel || undefined,
  });

  const step2SelectorState = useSmartDocumentState({
    initialValue: "",
    customKind:
      profile.step2.kind === "selector" ? profile.step2.customKind : "purpose",
  });

  const step1InputRef = useRef<HTMLInputElement | null>(null);
  const step2InputRef = useRef<HTMLInputElement | null>(null);
  const enquirySummaryRef = useRef<HTMLDivElement | null>(null);
  const step2AutoScrollTimerRef = useRef<number | null>(null);
  const step2AutoScrollRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (step2AutoScrollTimerRef.current !== null) {
        window.clearTimeout(step2AutoScrollTimerRef.current);
        step2AutoScrollTimerRef.current = null;
      }
      if (step2AutoScrollRafRef.current !== null) {
        window.cancelAnimationFrame(step2AutoScrollRafRef.current);
        step2AutoScrollRafRef.current = null;
      }
    };
  }, []);

  const scheduleStep2SummaryScroll = useCallback(() => {
    if (typeof window === "undefined") return;
    if (step2AutoScrollTimerRef.current !== null) {
      window.clearTimeout(step2AutoScrollTimerRef.current);
      step2AutoScrollTimerRef.current = null;
    }
    if (step2AutoScrollRafRef.current !== null) {
      window.cancelAnimationFrame(step2AutoScrollRafRef.current);
      step2AutoScrollRafRef.current = null;
    }

    // Dismiss mobile soft keyboard if still focused so the summary & WhatsApp CTA stay unobstructed
    if (
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement
    ) {
      document.activeElement.blur();
    }

    step2AutoScrollTimerRef.current = window.setTimeout(() => {
      step2AutoScrollTimerRef.current = null;

      const attemptScroll = (retriesLeft: number) => {
        const summaryEl = enquirySummaryRef.current;
        if (!summaryEl) return;

        // On mobile, wait for MobileSearchSheet scroll-lock cleanup to finish before scrolling
        const isScrollLocked =
          typeof document !== "undefined" &&
          (document.body.style.overflow === "hidden" ||
            document.documentElement.style.overflow === "hidden");

        if (isScrollLocked && retriesLeft > 0) {
          step2AutoScrollRafRef.current = window.requestAnimationFrame(() =>
            attemptScroll(retriesLeft - 1)
          );
          return;
        }

        step2AutoScrollRafRef.current = null;

        const prefersReducedMotion =
          typeof window.matchMedia === "function" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        summaryEl.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "center",
        });
      };

      attemptScroll(12);
    }, 250);
  }, []);

  // Sequential one-time scroll-triggered shine state: 0 = idle, 1 = Step 1, 2 = Step 2, 4 = WhatsApp CTA ready
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasPlayedGuideOnceRef = useRef<boolean>(false);
  const lastCompleteSignatureRef = useRef<string>("");
  const [isInView, setIsInView] = useState<boolean>(false);
  const [activeShineStep, setActiveShineStep] = useState<0 | 1 | 2 | 4>(0);
  const [userInteracted, setUserInteracted] = useState<boolean>(false);
  const [isCtaReadyHighlighted, setIsCtaReadyHighlighted] =
    useState<boolean>(false);
  const [incompleteNudge, setIncompleteNudge] = useState<string>("");

  // Reset selected values cleanly when navigating between different country/service pages
  useEffect(() => {
    step1State.setSelectedValue("");
    step1State.setCustomValue("");
    step2CountryState.setSelectedCountry("");
    step2CountryState.setCustomCountry("");
    step2SelectorState.setSelectedValue("");
    step2SelectorState.setCustomValue("");
    setUserInteracted(false);
    setIsInView(false);
    setActiveShineStep(0);
    setIsCtaReadyHighlighted(false);
    setIncompleteNudge("");
    hasPlayedGuideOnceRef.current = false;
    lastCompleteSignatureRef.current = "";
  }, [subjectName, shortName, countryIsoCode]);

  // Observe when user first scrolls to this consultation box (one-time trigger)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [subjectName]);

  // Run sequential Step 1 -> Step 2 shine animation ONCE when scrolled into view
  useEffect(() => {
    if (!isInView || userInteracted || hasPlayedGuideOnceRef.current) {
      return;
    }

    const timers: Array<ReturnType<typeof setTimeout>> = [];

    timers.push(
      setTimeout(() => {
        setActiveShineStep(1);

        timers.push(
          setTimeout(() => {
            setActiveShineStep(2);
          }, 1400)
        );

        timers.push(
          setTimeout(() => {
            setActiveShineStep(0);
            hasPlayedGuideOnceRef.current = true;
          }, 2800)
        );
      }, 180)
    );

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [isInView, userInteracted]);

  const isStep2Country = profile.step2.kind === "country";

  const isStep1Complete = !step1State.isBlocked && Boolean(step1State.effectiveLabel);
  const isStep2Complete = isStep2Country
    ? !step2CountryState.isBlocked &&
      Boolean(step2CountryState.effectiveCountryName)
    : !step2SelectorState.isBlocked && Boolean(step2SelectorState.effectiveLabel);

  const isFormComplete = isStep1Complete && isStep2Complete;
  const completeSelectionSignature = isFormComplete
    ? `${step1State.effectiveLabel}::${
        isStep2Country
          ? step2CountryState.effectiveCountryName
          : step2SelectorState.effectiveLabel
      }`
    : "";
  const hasAnySelection = Boolean(
    step1State.selectedValue ||
      step1State.customValue ||
      (isStep2Country
        ? step2CountryState.selectedCountry || step2CountryState.customCountry
        : step2SelectorState.selectedValue || step2SelectorState.customValue)
  );

  // Highlight WhatsApp CTA and auto-scroll smoothly whenever BOTH fields become valid
  // OR whenever the user updates either Step 1 or Step 2 while already complete
  useEffect(() => {
    if (
      isFormComplete &&
      completeSelectionSignature &&
      completeSelectionSignature !== lastCompleteSignatureRef.current
    ) {
      lastCompleteSignatureRef.current = completeSelectionSignature;
      setIncompleteNudge("");
      setIsCtaReadyHighlighted(true);
      setActiveShineStep(4);
      scheduleStep2SummaryScroll();
      const t = setTimeout(() => {
        setActiveShineStep((prev) => (prev === 4 ? 0 : prev));
      }, 1600);
      return () => clearTimeout(t);
    }
    if (!isFormComplete) {
      setIsCtaReadyHighlighted(false);
      lastCompleteSignatureRef.current = "";
    }
  }, [isFormComplete, completeSelectionSignature, scheduleStep2SummaryScroll]);

  const handleStep1Select = (val: string) => {
    step1State.setSelectedValue(val);
    hasPlayedGuideOnceRef.current = true;
    setUserInteracted(true);
    setIncompleteNudge("");
    if (val && val !== SMART_OTHER_DOC_VALUE) {
      if (isStep2Complete) {
        scheduleStep2SummaryScroll();
      } else {
        setActiveShineStep(2);
        setTimeout(() => {
          setActiveShineStep((prev) => (prev === 2 ? 0 : prev));
        }, 1400);
      }
    }
  };

  const handleStep2CountrySelect = (val: string) => {
    step2CountryState.setSelectedCountry(val);
    hasPlayedGuideOnceRef.current = true;
    setUserInteracted(true);
    setIncompleteNudge("");
    if (val && val !== SMART_OTHER_COUNTRY_VALUE) {
      scheduleStep2SummaryScroll();
      if (!isStep1Complete) {
        setActiveShineStep(1);
        setTimeout(() => {
          setActiveShineStep((prev) => (prev === 1 ? 0 : prev));
        }, 1400);
      }
    }
  };

  const handleStep2SelectorSelect = (val: string) => {
    step2SelectorState.setSelectedValue(val);
    hasPlayedGuideOnceRef.current = true;
    setUserInteracted(true);
    setIncompleteNudge("");
    if (val && val !== SMART_OTHER_DOC_VALUE) {
      scheduleStep2SummaryScroll();
      if (!isStep1Complete) {
        setActiveShineStep(1);
        setTimeout(() => {
          setActiveShineStep((prev) => (prev === 1 ? 0 : prev));
        }, 1400);
      }
    }
  };

  const handleResetSelections = () => {
    step1State.setSelectedValue("");
    step1State.setCustomValue("");
    step2CountryState.setSelectedCountry("");
    step2CountryState.setCustomCountry("");
    step2SelectorState.setSelectedValue("");
    step2SelectorState.setCustomValue("");
    lastCompleteSignatureRef.current = "";
    setIsCtaReadyHighlighted(false);
    setIncompleteNudge("");
    setActiveShineStep(1);
    setTimeout(() => {
      setActiveShineStep((prev) => (prev === 1 ? 0 : prev));
    }, 1200);
  };

  // Gentle guided focus if user clicks CTA before completing both steps (zero dead clicks!)
  const handleIncompleteCtaClick = () => {
    hasPlayedGuideOnceRef.current = true;
    setUserInteracted(true);
    if (!isStep1Complete) {
      setIncompleteNudge(
        step1State.isOtherSelected
          ? "Please enter a valid name in Step 1 above first."
          : `Please search or select ${profile.step1.label
              .replace(/^Select\s+/i, "")
              .toLowerCase()} in Step 1 first.`
      );
      setActiveShineStep(1);
      step1InputRef.current?.focus();
      setTimeout(() => {
        setActiveShineStep((prev) => (prev === 1 ? 0 : prev));
      }, 1500);
      return;
    }

    if (!isStep2Complete) {
      setIncompleteNudge(
        isStep2Country
          ? "Now search or select your destination country in Step 2 above."
          : `Now search or select ${profile.step2.label
              .replace(/^Select\s+/i, "")
              .toLowerCase()} in Step 2 above.`
      );
      setActiveShineStep(2);
      step2InputRef.current?.focus();
      setTimeout(() => {
        setActiveShineStep((prev) => (prev === 2 ? 0 : prev));
      }, 1500);
    }
  };

  const effectiveIsoCode = countryIsoCode || profile.inferredIsoCode;
  const displayShortName = profile.resolvedShortName;
  const { allowClick } = useClickThrottle(2000);

  const resolvedStep1Value = isStep1Complete ? step1State.effectiveLabel : "";
  const resolvedStep2Value = isStep2Complete
    ? isStep2Country
      ? step2CountryState.effectiveCountryName
      : step2SelectorState.effectiveLabel
    : "";

  // Live verified route preview when Step 2 is a 125+ Country Selector
  const liveDetectedRouteText = useMemo(() => {
    if (!isStep2Country || !isFormComplete) return "";
    if (step2CountryState.isDomesticIndia) {
      return "Domestic India Notary / Sub-Registrar Verification";
    }
    const r = step2CountryState.resolvedRoute;
    if (!r) return "";
    if (r.isGermany) {
      return "Germany Special Rule · APS / German Mission Verification (No MEA Apostille)";
    }
    if (r.isSaudi) {
      return "Saudi Arabia Route · State HRD/SDM → MEA → Cultural / Saudi Embassy → MOFA";
    }
    if (r.isChina) {
      return "Mainland China Exception · State/SDM → MEA → Chinese Embassy (No Apostille)";
    }
    if (r.isHagueConventionApplicable === false) {
      return `Non-Hague Route · State/SDM/Chamber → MEA → ${resolvedStep2Value} Embassy → MOFA`;
    }
    return `Hague Apostille Route · Notary + SDM / State → MEA Apostille Sticker`;
  }, [
    isStep2Country,
    isFormComplete,
    step2CountryState.isDomesticIndia,
    step2CountryState.resolvedRoute,
    resolvedStep2Value,
  ]);

  const prefilledWhatsAppMessage = [
    `Hello ${BUSINESS_CONFIG.shortName}, I need document authentication guidance and quotation:`,
    ``,
    `• Page / Service: ${subjectName}`,
    `• ${profile.step1.label.replace(/^Select\s+/i, "")}: ${resolvedStep1Value}`,
    `• ${profile.step2.label.replace(/^Select\s+/i, "")}: ${resolvedStep2Value}`,
    ...(liveDetectedRouteText
      ? [`• Detected Route: ${liveDetectedRouteText}`]
      : routeBadge
      ? [`• Applicable Route: ${routeBadge}`]
      : []),
    ``,
    `Please confirm the exact procedure, timeline, and charges for ${formatGenericDocumentNoun(
      `${resolvedStep1Value} ${subjectName}`
    )}.`,
  ].join("\n");

  const incompleteButtonLabel = !isStep1Complete && !isStep2Complete
    ? isStep2Country
      ? "Select Document & Destination Country Above"
      : `Select ${profile.step1.label.replace(/^Select\s+/i, "")} & ${profile.step2.label.replace(/^Select\s+/i, "")}`
    : !isStep1Complete
    ? `Complete Step 1: ${profile.step1.label}`
    : `Complete Step 2: ${profile.step2.label}`;

  const normalizedSubject = subjectName.trim().toLowerCase();
  const normalizedShort = (shortName || "").trim().toLowerCase();
  const isKuwaitBox =
    (effectiveIsoCode || "").toUpperCase() === "KW" ||
    normalizedShort === "kuwait" ||
    /^kuwait\b/.test(normalizedSubject) ||
    normalizedSubject === "state of kuwait";

  const resolvedCtaCountry = isStep2Country
    ? step2CountryState.isDomesticIndia
      ? ""
      : resolvedStep2Value
    : effectiveIsoCode
    ? displayShortName
    : "";

  const resolvedCtaPurpose = !isStep2Country ? resolvedStep2Value : "";

  const primaryWhatsAppCtaLabel = buildContextWhatsAppCtaLabel({
    country: resolvedCtaCountry,
    purpose: resolvedCtaPurpose,
    fallback: "Get Exact Quote on WhatsApp",
  });

  // ============================================================================
  // BESPOKE PREMIUM COLOURFUL DESIGN FOR KUWAIT COUNTRY ENQUIRY BOX
  // ============================================================================
  if (isKuwaitBox) {
    const kuwaitRouteText =
      routeBadge ||
      "Non-Hague Route · State/SDM → MEA → Kuwait Embassy → Kuwait MOFA";

    return (
      <section
        ref={sectionRef}
        data-fga-hide-quick-enquiry="true"
        className="w-full max-w-full min-w-0 box-border rounded-[26px] border-2 border-[#2AA198]/45 bg-gradient-to-b from-[#071D34] via-[#0E515E] to-[#D8EFECE8] shadow-xl"
      >
        {/* 1 & 2. Deep Navy-to-Teal Gradient Header Section */}
        <div className="relative w-full max-w-full min-w-0 box-border rounded-t-[24px] bg-gradient-to-br from-[#071B30] via-[#0B334E] to-[#0F6366] px-3.5 pt-4 pb-4 sm:px-6 sm:pt-6 sm:pb-6 text-white overflow-hidden">
          <div
            className="pointer-events-none absolute -top-10 -right-10 w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-gradient-to-bl from-[#1C7C8C]/45 via-[#0E4863]/30 to-transparent border-l-2 border-b-2 border-[#D49B27]/50"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-6 right-6 w-28 h-28 rounded-full bg-amber-300/10 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-full min-w-0 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
              <span className="inline-flex items-center gap-1.5 sm:gap-2 max-w-full min-w-0 text-[10.5px] sm:text-xs font-extrabold uppercase tracking-wider text-white bg-[#0B4F55]/90 border border-[#22B59B]/70 px-3 sm:px-3.5 py-1.5 rounded-full shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#18E299] shrink-0" />
                <span className="break-words">{kickerText}</span>
              </span>

              {hasAnySelection && (
                <button
                  type="button"
                  onClick={handleResetSelections}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-bold text-slate-100 shrink-0 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3 h-3 shrink-0" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="flex items-start gap-3 sm:gap-4 w-full max-w-full min-w-0">
              <div className="p-2 sm:p-2.5 rounded-2xl bg-[#0E3A4F]/95 border-2 border-[#3C7E8C]/70 shadow-md shrink-0">
                <CountryFlag
                  isoCode="KW"
                  countryName="State of Kuwait"
                  size="lg"
                  className="rounded-lg border-white/25"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                <h2 className="text-lg sm:text-2xl lg:text-[26px] font-extrabold font-serif leading-tight tracking-tight break-words">
                  <span className="text-white block">Kuwait Certificate</span>
                  <span className="text-[#EBCB6B] block">
                    Attestation from India
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-[#CBE7F7] font-medium leading-relaxed break-words">
                  Search your exact document (69+ covered) and intended purpose
                  below to unlock a pre-filled WhatsApp quote for Kuwait.
                </p>
              </div>
            </div>

            <div className="w-full max-w-full min-w-0 box-border rounded-2xl bg-[#072235]/90 border border-[#D49B27]/75 px-3 py-2.5 sm:px-4 sm:py-3.5 flex items-start sm:items-center gap-2.5 sm:gap-3 shadow-inner">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#D49B27]/15 border border-[#E5B84B]/45 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                <ShieldCheck className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#EBCB6B]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-extrabold text-[#EBCB6B] leading-snug break-words">
                  {kuwaitRouteText.replace(/•/g, "·")}
                </p>
                <p className="text-[11px] sm:text-xs text-[#C7E2F2] mt-0.5 leading-snug break-words">
                  Applicable authentication process for most Indian documents.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Coordinated Tinted Body Container */}
        <div className="w-full max-w-full min-w-0 box-border rounded-b-[24px] bg-gradient-to-b from-[#E6F4F3] via-[#ECF7F6] to-[#E1F2EE] p-3.5 sm:p-5 space-y-4">
          {/* Step 1: Searchable 69+ Document Combobox */}
          <div
            className={`w-full max-w-full min-w-0 box-border rounded-2xl bg-gradient-to-b from-[#DFF0FC] to-[#D4EAFA] border border-[#96C6EA] p-3.5 sm:p-5 shadow-xs space-y-3 transition-all ${
              activeShineStep === 1 ? "fga-step-card-shine" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2.5 sm:gap-3 w-full max-w-full min-w-0">
              <label
                htmlFor="wa-kuwait-doc-type"
                className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 cursor-pointer"
              >
                <span
                  key={isStep1Complete ? "kw-s1-done" : "kw-s1-todo"}
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full text-white text-sm sm:text-base font-extrabold flex items-center justify-center shrink-0 shadow-2xs transition-colors ${
                    isStep1Complete ? "bg-emerald-600 fga-check-pop" : "bg-[#071D36]"
                  } ${activeShineStep === 1 ? "fga-step-badge-active" : ""}`}
                >
                  {isStep1Complete ? <Check className="w-4 h-4 stroke-[3]" /> : "1"}
                </span>
                <div className="min-w-0">
                  <span className="block text-sm sm:text-base font-extrabold text-[#071D36] leading-tight">
                    {profile.step1.label}
                  </span>
                  <span className="block text-xs text-[#2B4C6B] mt-0.5">
                    {profile.step1.helperText}
                  </span>
                </div>
              </label>

              <div className="pl-3 border-l border-[#9AC7E8] shrink-0">
                <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 text-[#0B8480]" />
              </div>
            </div>

            <SmartDocumentSelector
              id="wa-kuwait-doc-type"
              hideLabel
              theme="light"
              mode={profile.step1.mode}
              priorityCategory={profile.step1.priorityCategory}
              customOptions={profile.step1.customOptions}
              includeMultipleOption={profile.step1.includeMultipleOption}
              multipleOptionLabel={profile.step1.multipleOptionLabel}
              otherOptionLabel={profile.step1.otherOptionLabel}
              placeholder={profile.step1.placeholder}
              customPlaceholder={profile.step1.customPlaceholder}
              customKind={profile.step1.customKind}
              shineActive={activeShineStep === 1}
              selectedValue={step1State.selectedValue}
              customValue={step1State.customValue}
              onSelectValue={handleStep1Select}
              onCustomValueChange={(v) => {
                step1State.setCustomValue(v);
                setUserInteracted(true);
                setIncompleteNudge("");
              }}
              onFocus={() => setUserInteracted(true)}
              validation={step1State.validation}
              inputRefExternal={step1InputRef}
            />
          </div>

          {/* Step 2: Searchable Intended Purpose Combobox */}
          <div
            className={`w-full max-w-full min-w-0 box-border rounded-2xl bg-gradient-to-b from-[#DCF6F3] to-[#CFF0EC] border border-[#88D3CA] p-3.5 sm:p-5 shadow-xs space-y-3 transition-all ${
              activeShineStep === 2 ? "fga-step-card-shine" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2.5 sm:gap-3 w-full max-w-full min-w-0">
              <label
                htmlFor="wa-kuwait-purpose"
                className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 cursor-pointer"
              >
                <span
                  key={isStep2Complete ? "kw-s2-done" : "kw-s2-todo"}
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full text-white text-sm sm:text-base font-extrabold flex items-center justify-center shrink-0 shadow-2xs transition-colors ${
                    isStep2Complete ? "bg-emerald-600 fga-check-pop" : "bg-[#071D36]"
                  } ${activeShineStep === 2 ? "fga-step-badge-active" : ""}`}
                >
                  {isStep2Complete ? <Check className="w-4 h-4 stroke-[3]" /> : "2"}
                </span>
                <div className="min-w-0">
                  <span className="block text-sm sm:text-base font-extrabold text-[#071D36] leading-tight">
                    {profile.step2.label}
                  </span>
                  <span className="block text-xs text-[#265456] mt-0.5">
                    {profile.step2.helperText}
                  </span>
                </div>
              </label>

              <div className="pl-3 border-l border-[#88D3CA] shrink-0">
                {profile.step2.kind === "country" ? (
                  <Globe className="w-6 h-6 sm:w-7 sm:h-7 text-[#0B8480]" />
                ) : (
                  <Briefcase className="w-6 h-6 sm:w-7 sm:h-7 text-[#0B8480]" />
                )}
              </div>
            </div>

            {profile.step2.kind === "country" ? (
              <SmartDestinationSelector
                id="wa-kuwait-purpose"
                hideLabel
                theme="light"
                mode={profile.step2.destinationMode}
                includeDomesticIndia={profile.step2.includeDomesticIndia}
                shineActive={activeShineStep === 2}
                selectedCountry={step2CountryState.selectedCountry}
                customCountry={step2CountryState.customCountry}
                onSelectCountry={handleStep2CountrySelect}
                onCustomCountryChange={(v) => {
                  step2CountryState.setCustomCountry(v);
                  setUserInteracted(true);
                  setIncompleteNudge("");
                }}
                onFocus={() => setUserInteracted(true)}
                validation={step2CountryState.validation}
                contextLabel={profile.step2.contextLabel}
                inputRefExternal={step2InputRef}
              />
            ) : (
              <SmartDocumentSelector
                id="wa-kuwait-purpose"
                hideLabel
                theme="light"
                mode={profile.step2.mode}
                customOptions={profile.step2.customOptions}
                includeMultipleOption={false}
                otherOptionLabel={profile.step2.otherOptionLabel}
                placeholder={profile.step2.placeholder}
                customPlaceholder={profile.step2.customPlaceholder}
                customKind={profile.step2.customKind}
                shineActive={activeShineStep === 2}
                selectedValue={step2SelectorState.selectedValue}
                customValue={step2SelectorState.customValue}
                onSelectValue={handleStep2SelectorSelect}
                onCustomValueChange={(v) => {
                  step2SelectorState.setCustomValue(v);
                  setUserInteracted(true);
                  setIncompleteNudge("");
                }}
                onFocus={() => setUserInteracted(true)}
                validation={step2SelectorState.validation}
                inputRefExternal={step2InputRef}
              />
            )}
          </div>

          {/* Pre-filled Summary */}
          <div
            ref={enquirySummaryRef}
            className="w-full max-w-full min-w-0 box-border rounded-2xl bg-gradient-to-b from-[#E1F6EC] to-[#D2F0E2] border border-[#5AB893] p-3.5 sm:p-5 shadow-xs space-y-3.5"
          >
            <div className="flex items-start justify-between gap-2.5 sm:gap-3 w-full max-w-full min-w-0">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#B9E8D2] border border-[#7ECBA9] flex items-center justify-center shrink-0 text-[#0A694C]">
                  <ClipboardList className="w-5 h-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm sm:text-base font-extrabold text-[#072536] leading-tight">
                    Pre-filled Summary
                  </h3>
                  <p className="text-xs text-[#265348] mt-0.5 leading-snug break-words">
                    {isFormComplete
                      ? "All set — tap the WhatsApp button below to send your enquiry."
                      : "Complete Steps 1 & 2 above to unlock your personalized Kuwait quote."}
                  </p>
                </div>
              </div>

              <span
                key={isFormComplete ? "kw-ready" : "kw-pending"}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full text-white flex items-center justify-center shrink-0 shadow-xs transition-colors ${
                  isFormComplete ? "bg-[#0D7A43] fga-check-pop" : "bg-slate-400"
                }`}
                aria-hidden="true"
              >
                {isFormComplete ? (
                  <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" />
                ) : (
                  <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full max-w-full min-w-0">
              <span
                className={`inline-flex items-center gap-2 max-w-full min-w-0 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold border ${
                  isStep1Complete
                    ? "bg-[#D4EAFA] border-[#8FC0E6] text-[#07223B]"
                    : "bg-white/75 border-dashed border-slate-300 text-slate-500 font-semibold"
                }`}
              >
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span className="min-w-0 break-words">
                  {isStep1Complete ? resolvedStep1Value : "1. Document not selected"}
                </span>
              </span>

              <span
                className={`inline-flex items-center gap-2 max-w-full min-w-0 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold border ${
                  isStep2Complete
                    ? "bg-[#FAECD0] border-[#DFBF76] text-[#2B2006]"
                    : "bg-white/75 border-dashed border-slate-300 text-slate-500 font-semibold"
                }`}
              >
                {isStep2Country ? (
                  <Globe className="w-4 h-4 shrink-0" />
                ) : (
                  <Briefcase className="w-4 h-4 shrink-0" />
                )}
                <span className="min-w-0 break-words">
                  {isStep2Complete
                    ? resolvedStep2Value
                    : isStep2Country
                    ? "2. Country not selected"
                    : "2. Purpose not selected"}
                </span>
              </span>
            </div>

            {incompleteNudge && (
              <p className="text-xs font-bold text-amber-900 bg-amber-100/90 border border-amber-300 rounded-xl px-3 py-2 flex items-center gap-2 break-words">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span className="min-w-0 break-words">{incompleteNudge}</span>
              </p>
            )}
          </div>

          {/* WhatsApp CTA */}
          <div className="pt-0.5 w-full max-w-full min-w-0">
            {!isFormComplete ? (
              <button
                type="button"
                onClick={handleIncompleteCtaClick}
                className="w-full max-w-full min-w-0 box-border inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl bg-slate-200 hover:bg-slate-300/80 text-slate-700 font-extrabold text-xs sm:text-sm border border-slate-300 cursor-pointer transition-colors text-center"
              >
                <FileCheck2 className="w-4 h-4 shrink-0 text-[#0F766E]" />
                <span className="min-w-0 break-words">{incompleteButtonLabel}</span>
              </button>
            ) : (
              <a
                href={getWhatsAppUrl(prefilledWhatsAppMessage)}
                onClick={(e) => {
                  if (!allowClick(e)) return;
                  setIsCtaReadyHighlighted(false);
                  setActiveShineStep(0);
                }}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full max-w-full min-w-0 box-border group inline-flex items-center justify-between gap-2.5 sm:gap-3 px-3.5 sm:px-5 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-[#098749] via-[#129E57] to-[#08773F] hover:from-[#07743E] hover:via-[#0F8C4C] hover:to-[#066535] text-white font-extrabold text-xs sm:text-base shadow-lg shadow-[#098749]/25 border border-[#38C97F]/45 active:scale-[0.99] transition-all ${
                  activeShineStep === 4
                    ? "fga-dark-box-shine ring-2 ring-amber-300 shadow-amber-400/25"
                    : isCtaReadyHighlighted
                    ? "ring-2 ring-amber-300/90"
                    : ""
                }`}
              >
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                  <span className="w-9 h-9 rounded-full bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-5 h-5 text-white" />
                  </span>
                  <div className="text-left min-w-0 flex-1">
                    <span className="block tracking-tight leading-snug break-words">
                      {primaryWhatsAppCtaLabel}
                    </span>
                    <span className="block text-[11px] font-medium text-emerald-100 break-words">
                      All set · Tap to send your Kuwait enquiry now
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  {(isCtaReadyHighlighted || activeShineStep === 4) && (
                    <span className="hidden min-[400px]:inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-300 text-[#0A192F] text-[10px] font-extrabold uppercase tracking-wider whitespace-nowrap">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#0A192F] animate-ping"
                        aria-hidden="true"
                      />
                      <span>Tap to Send</span>
                    </span>
                  )}
                  <ChevronRight className="w-5 h-5 text-white shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            )}
          </div>
        </div>
      </section>
    );
  }

  // ============================================================================
  // STANDARD SMART DESIGN FOR ALL OTHER COUNTRY & SERVICE PAGES
  // ============================================================================
  return (
    <section
      ref={sectionRef}
      data-fga-hide-quick-enquiry="true"
      className="w-full max-w-full min-w-0 box-border rounded-2xl border-2 border-[#0F766E]/25 bg-white shadow-md"
    >
      {/* Executive Navy-Teal Header Banner (rounded-t + overflow-hidden so decorative orbs clip cleanly while body dropdowns float freely) */}
      <div className="relative w-full max-w-full min-w-0 box-border rounded-t-[14px] bg-gradient-to-br from-[#0A192F] via-[#0E2442] to-[#0F5257] px-4 py-4 sm:px-6 sm:py-6 text-white overflow-hidden">
        <div
          className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-emerald-400/15 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-amber-400/10 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-full min-w-0 space-y-3">
          {/* Top Info Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold min-w-0">
            <span className="inline-flex items-center gap-1.5 min-w-0 max-w-full text-emerald-200 tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
              <span className="break-words">{kickerText}</span>
            </span>

            <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
              {routeBadge ? (
                <span className="text-amber-200/95 font-semibold break-words sm:truncate max-w-full sm:max-w-none">
                  {routeBadge}
                </span>
              ) : (
                <span className="text-teal-200/90 font-semibold">
                  New Delhi MEA Desk
                </span>
              )}

              {hasAnySelection && (
                <button
                  type="button"
                  onClick={handleResetSelections}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-[10.5px] font-bold text-white shrink-0 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3 h-3 shrink-0" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          {/* Heading + Optional Flag */}
          <div className="space-y-2 pt-0.5 w-full max-w-full min-w-0">
            <div className="flex items-center gap-3 sm:gap-3.5 w-full max-w-full min-w-0">
              {effectiveIsoCode ? (
                <div className="p-1.5 rounded-xl bg-white/10 border border-white/20 shrink-0 shadow-xs">
                  <CountryFlag
                    isoCode={effectiveIsoCode}
                    countryName={subjectName}
                    size="md"
                    className="border-white/20"
                  />
                </div>
              ) : (
                <div className="w-11 h-11 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-6 h-6 text-[#25D366]" />
                </div>
              )}

              <h2 className="text-base sm:text-xl font-extrabold text-white font-serif leading-snug min-w-0 flex-1 break-words">
                Enquire on WhatsApp for{" "}
                <span className="text-amber-300">{subjectName}</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed break-words">
              {profile.resolvedSubtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Searchable Selection Body */}
      <div className="w-full max-w-full min-w-0 box-border rounded-b-[14px] p-3.5 sm:p-6 space-y-4 bg-gradient-to-b from-slate-50/70 to-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-full min-w-0">
          {/* Step 1 Card: Searchable Document / Language / Route Selector */}
          <div
            className={`w-full max-w-full min-w-0 box-border rounded-xl bg-white border p-3.5 shadow-2xs transition-all space-y-2.5 ${
              isStep1Complete
                ? "border-emerald-300/90"
                : "border-slate-200/90 hover:border-[#0F766E]/50 focus-within:border-[#0F766E] focus-within:ring-2 focus-within:ring-[#0F766E]/15"
            } ${activeShineStep === 1 ? "fga-step-card-shine" : ""}`}
          >
            <label
              htmlFor={`wa-step1-${displayShortName}`}
              className="flex items-center justify-between gap-2 w-full max-w-full min-w-0 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 min-w-0 flex-1 text-xs font-extrabold text-[#0A192F]">
                <span
                  key={isStep1Complete ? "std-s1-done" : "std-s1-todo"}
                  className={`w-5 h-5 rounded-md text-[11px] font-extrabold inline-flex items-center justify-center shrink-0 transition-all ${
                    isStep1Complete
                      ? "bg-emerald-600 text-white fga-check-pop"
                      : "bg-[#0A192F] text-amber-300"
                  } ${activeShineStep === 1 ? "fga-step-badge-active" : ""}`}
                >
                  {isStep1Complete ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : "1"}
                </span>
                <span className="min-w-0 break-words">{profile.step1.label}</span>
              </span>
              <FileCheck2
                className={`w-4 h-4 shrink-0 transition-colors ${
                  isStep1Complete
                    ? "text-emerald-600"
                    : activeShineStep === 1
                    ? "text-amber-600 scale-110"
                    : "text-[#0F766E]"
                }`}
              />
            </label>

            <SmartDocumentSelector
              id={`wa-step1-${displayShortName}`}
              hideLabel
              theme="light"
              mode={profile.step1.mode}
              priorityCategory={profile.step1.priorityCategory}
              customOptions={profile.step1.customOptions}
              includeMultipleOption={profile.step1.includeMultipleOption}
              multipleOptionLabel={profile.step1.multipleOptionLabel}
              otherOptionLabel={profile.step1.otherOptionLabel}
              placeholder={profile.step1.placeholder}
              customPlaceholder={profile.step1.customPlaceholder}
              customKind={profile.step1.customKind}
              shineActive={activeShineStep === 1}
              selectedValue={step1State.selectedValue}
              customValue={step1State.customValue}
              onSelectValue={handleStep1Select}
              onCustomValueChange={(v) => {
                step1State.setCustomValue(v);
                setUserInteracted(true);
                setIncompleteNudge("");
              }}
              onFocus={() => setUserInteracted(true)}
              validation={step1State.validation}
              inputRefExternal={step1InputRef}
            />
          </div>

          {/* Step 2 Card: Either Searchable 125+ Destination Country OR Searchable Purpose/Stage/Document */}
          <div
            className={`w-full max-w-full min-w-0 box-border rounded-xl bg-white border p-3.5 shadow-2xs transition-all space-y-2.5 ${
              isStep2Complete
                ? "border-emerald-300/90"
                : "border-slate-200/90 hover:border-[#0F766E]/50 focus-within:border-[#0F766E] focus-within:ring-2 focus-within:ring-[#0F766E]/15"
            } ${activeShineStep === 2 ? "fga-step-card-shine" : ""}`}
          >
            <label
              htmlFor={`wa-step2-${displayShortName}`}
              className="flex items-center justify-between gap-2 w-full max-w-full min-w-0 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 min-w-0 flex-1 text-xs font-extrabold text-[#0A192F]">
                <span
                  key={isStep2Complete ? "std-s2-done" : "std-s2-todo"}
                  className={`w-5 h-5 rounded-md text-[11px] font-extrabold inline-flex items-center justify-center shrink-0 transition-all ${
                    isStep2Complete
                      ? "bg-emerald-600 text-white fga-check-pop"
                      : "bg-[#0A192F] text-amber-300"
                  } ${activeShineStep === 2 ? "fga-step-badge-active" : ""}`}
                >
                  {isStep2Complete ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : "2"}
                </span>
                <span className="min-w-0 break-words">{profile.step2.label}</span>
              </span>
              {isStep2Country ? (
                <Globe
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    isStep2Complete
                      ? "text-emerald-600"
                      : activeShineStep === 2
                      ? "text-amber-600 scale-110"
                      : "text-[#0F766E]"
                  }`}
                />
              ) : (
                <Compass
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    isStep2Complete
                      ? "text-emerald-600"
                      : activeShineStep === 2
                      ? "text-amber-600 scale-110"
                      : "text-[#0F766E]"
                  }`}
                />
              )}
            </label>

            {profile.step2.kind === "country" ? (
              <SmartDestinationSelector
                id={`wa-step2-${displayShortName}`}
                hideLabel
                theme="light"
                mode={profile.step2.destinationMode}
                includeDomesticIndia={profile.step2.includeDomesticIndia}
                shineActive={activeShineStep === 2}
                selectedCountry={step2CountryState.selectedCountry}
                customCountry={step2CountryState.customCountry}
                onSelectCountry={handleStep2CountrySelect}
                onCustomCountryChange={(v) => {
                  step2CountryState.setCustomCountry(v);
                  setUserInteracted(true);
                  setIncompleteNudge("");
                }}
                onFocus={() => setUserInteracted(true)}
                validation={step2CountryState.validation}
                contextLabel={profile.step2.contextLabel}
                inputRefExternal={step2InputRef}
              />
            ) : (
              <SmartDocumentSelector
                id={`wa-step2-${displayShortName}`}
                hideLabel
                theme="light"
                mode={profile.step2.mode}
                priorityCategory={profile.step2.priorityCategory}
                customOptions={profile.step2.customOptions}
                includeMultipleOption={profile.step2.includeMultipleOption ?? false}
                otherOptionLabel={profile.step2.otherOptionLabel}
                placeholder={profile.step2.placeholder}
                customPlaceholder={profile.step2.customPlaceholder}
                customKind={profile.step2.customKind}
                shineActive={activeShineStep === 2}
                selectedValue={step2SelectorState.selectedValue}
                customValue={step2SelectorState.customValue}
                onSelectValue={handleStep2SelectorSelect}
                onCustomValueChange={(v) => {
                  step2SelectorState.setCustomValue(v);
                  setUserInteracted(true);
                  setIncompleteNudge("");
                }}
                onFocus={() => setUserInteracted(true)}
                validation={step2SelectorState.validation}
                inputRefExternal={step2InputRef}
              />
            )}
          </div>
        </div>

        {/* Live Pre-Filled Selection Summary & Detected Route Insight */}
        <div
          ref={enquirySummaryRef}
          className={`w-full max-w-full min-w-0 box-border rounded-xl px-3.5 py-2.5 space-y-2 text-xs border transition-colors ${
            isFormComplete
              ? "bg-emerald-50/85 border-emerald-200"
              : "bg-slate-50 border-slate-200/90"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-slate-800 min-w-0 max-w-full">
              <span
                className={`font-extrabold ${
                  isFormComplete ? "text-emerald-900" : "text-slate-700"
                }`}
              >
                Your Enquiry:
              </span>
              <span
                className={`px-2 py-0.5 rounded-md font-bold border max-w-full break-words ${
                  isStep1Complete
                    ? "bg-white border-emerald-200 text-[#0A192F]"
                    : "bg-white/70 border-dashed border-slate-300 text-slate-400 font-medium"
                }`}
              >
                {isStep1Complete ? resolvedStep1Value : "Select Step 1"}
              </span>
              <span className="text-slate-400 font-bold" aria-hidden="true">
                ·
              </span>
              <span
                className={`px-2 py-0.5 rounded-md font-bold border max-w-full break-words ${
                  isStep2Complete
                    ? "bg-white border-emerald-200 text-[#0A192F]"
                    : "bg-white/70 border-dashed border-slate-300 text-slate-400 font-medium"
                }`}
              >
                {isStep2Complete ? resolvedStep2Value : "Select Step 2"}
              </span>
            </div>

            <span
              className={`text-[11px] font-bold ${
                isFormComplete ? "text-emerald-800" : "text-slate-500"
              }`}
            >
              {isFormComplete
                ? "Ready to send on WhatsApp"
                : "Pick both fields above"}
            </span>
          </div>

          {liveDetectedRouteText && (
            <div
              key={liveDetectedRouteText}
              className="fga-result-reveal pt-1.5 border-t border-emerald-200/80 flex items-start gap-1.5 text-[11px] text-emerald-950 font-semibold leading-snug min-w-0"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span className="min-w-0 break-words">
                <strong className="font-extrabold">Applicable Route:</strong>{" "}
                {liveDetectedRouteText}
              </span>
            </div>
          )}

          {incompleteNudge && (
            <div className="pt-1.5 border-t border-amber-200 flex items-center gap-1.5 text-[11px] font-bold text-amber-900 min-w-0">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="min-w-0 break-words">{incompleteNudge}</span>
            </div>
          )}
        </div>

        {/* Primary WhatsApp CTA Button */}
        <div className="pt-0.5 w-full max-w-full min-w-0">
          {!isFormComplete ? (
            <button
              type="button"
              onClick={handleIncompleteCtaClick}
              className="w-full max-w-full min-w-0 box-border inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-300 font-extrabold text-xs sm:text-sm cursor-pointer transition-colors text-center"
            >
              <FileCheck2 className="w-4 h-4 shrink-0 text-[#0F766E]" />
              <span className="min-w-0 break-words">{incompleteButtonLabel}</span>
            </button>
          ) : (
            <a
              href={getWhatsAppUrl(prefilledWhatsAppMessage)}
              onClick={(e) => {
                if (!allowClick(e)) return;
                setIsCtaReadyHighlighted(false);
                setActiveShineStep(0);
              }}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full max-w-full min-w-0 box-border group relative inline-flex items-center justify-between gap-2.5 sm:gap-3 px-3.5 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-[#1DA851] via-[#25D366] to-[#179C48] hover:from-[#189647] hover:via-[#20bd5a] hover:to-[#13853D] text-white shadow-md shadow-emerald-600/20 active:scale-[0.99] transition-all ${
                activeShineStep === 4
                  ? "fga-dark-box-shine ring-2 ring-amber-300 shadow-lg shadow-amber-400/25"
                  : isCtaReadyHighlighted
                  ? "ring-2 ring-amber-300/90 shadow-lg shadow-emerald-600/30"
                  : ""
              }`}
            >
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-5 h-5 text-white" />
                </span>
                <div className="text-left min-w-0 flex-1">
                  <span className="block text-xs sm:text-base font-extrabold tracking-tight leading-snug break-words">
                    {primaryWhatsAppCtaLabel}
                  </span>
                  <span className="block text-[11px] text-emerald-50 font-medium break-words">
                    {isCtaReadyHighlighted
                      ? `All set · Tap to send your ${displayShortName} enquiry now`
                      : `Instant response · Pre-filled enquiry for ${displayShortName}`}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {(isCtaReadyHighlighted || activeShineStep === 4) && (
                  <span className="hidden min-[400px]:inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-amber-300 text-[#0A192F] text-[9.5px] sm:text-[10.5px] font-extrabold uppercase tracking-wider shadow-xs whitespace-nowrap">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#0A192F] animate-ping"
                      aria-hidden="true"
                    />
                    <span>Tap to Send</span>
                  </span>
                )}
                <span className="w-8 h-8 rounded-lg bg-white/20 border border-white/25 flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4 text-white" />
                </span>
              </div>
            </a>
          )}
        </div>

        {/* Bottom Trust & Direct Call Bar */}
        <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 min-w-0 max-w-full">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 min-w-0 max-w-full">
            <span className="inline-flex items-center gap-1 font-semibold text-slate-700 min-w-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>MEA &amp; Embassy Verified Route</span>
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-slate-700 min-w-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>PAN-India Pickup &amp; Courier</span>
            </span>
          </div>

          <a
            href={`tel:${BUSINESS_CONFIG.telPhone}`}
            onClick={(e) => {
              if (!allowClick(e)) return;
            }}
            className="inline-flex items-center gap-1.5 max-w-full min-w-0 font-extrabold text-[#0A192F] hover:text-[#0F766E] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
            <span className="break-words">
              Talk to a Delhi Specialist ({BUSINESS_CONFIG.displayPhone})
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
