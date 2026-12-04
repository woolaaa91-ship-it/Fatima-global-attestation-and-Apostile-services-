import type { DocumentCategory } from "./knowledgeBase.ts";

export interface DocumentCategoryMeta {
  id: DocumentCategory;
  number: 1 | 2 | 3 | 4 | 5;
  label: string;
  shortLabel: string;
  hint: string;
  defaultAuthChain: string;
  knowledgeBaseFallbackCategory: "educational" | "personal" | "commercial";
}

export interface DocumentDestinationScenario {
  country: string;
  countrySlug: string;
  treatyType: "Hague Apostille" | "Embassy & MOFA" | "Special Protocol";
  pathwaySummary: string;
  notes: string;
}

export interface DocumentStepItem {
  stepNumber: number;
  heading: string;
  detail: string;
}

export interface DocumentFaqItem {
  question: string;
  answer: string;
}

export interface DocumentRelatedLink {
  title: string;
  slug: string;
  tag: string;
}

export interface DocumentOption {
  id: string;
  name: string;
  shortChipLabel: string;
  category: DocumentCategory;
  categoryLabel: string;
  slug: string;
  /** Flagship /services/* or /guides/* hub if a closely related umbrella pillar exists */
  relatedServiceSlug: string;
  searchKeywords: string[];
  h1: string;
  kicker: string;
  seoTitle: string;
  metaDescription: string;
  humanStoryLead: string;
  issuingAuthorities: string;
  hagueRouteSummary: string;
  nonHagueRouteSummary: string;
  specialRuleNote?: string;
  typicalTimeline: string;
  originalVsCopyRule: string;
  destinationExamples: DocumentDestinationScenario[];
  requiredSupportingDocs: string[];
  commonRejectionPitfalls: string[];
  steps: DocumentStepItem[];
  faqs: DocumentFaqItem[];
  ctaHeadline: string;
  ctaSubcopy: string;
  whatsappPrefill: string;
  relatedLinks: DocumentRelatedLink[];
  officialCitations: { label: string; url: string }[];
}

export const DOCUMENT_CATEGORIES: DocumentCategoryMeta[] = [
  {
    id: "educational",
    number: 1,
    label: "Educational Documents",
    shortLabel: "Educational",
    hint: "Degrees, Marksheets, Transcripts, TC, AIU & e-Sanad",
    defaultAuthChain: "Notary / State HRD or Delhi SDM → MEA Apostille / Embassy",
    knowledgeBaseFallbackCategory: "educational",
  },
  {
    id: "personal",
    number: 2,
    label: "Personal & Civil Documents",
    shortLabel: "Personal & Civil",
    hint: "Birth, Marriage, PCC, Affidavits, DL & Property",
    defaultAuthChain: "Notary + Delhi SDM / Home Dept → MEA Apostille / Embassy",
    knowledgeBaseFallbackCategory: "personal",
  },
  {
    id: "commercial",
    number: 3,
    label: "Commercial & Business Documents",
    shortLabel: "Commercial & Export",
    hint: "COI, MoA, Invoices, COO, FSC, COPP & Phytosanitary",
    defaultAuthChain: "Chamber of Commerce → MEA → Embassy Legalization",
    knowledgeBaseFallbackCategory: "commercial",
  },
  {
    id: "medical_religious",
    number: 4,
    label: "Medical, Religious & Identity",
    shortLabel: "Medical & Religious",
    hint: "Baptism, Ordination, Vaccine, Fingerprints & Character",
    defaultAuthChain: "Issuing Body / Notary + SDM / Home → MEA → Embassy",
    knowledgeBaseFallbackCategory: "personal",
  },
  {
    id: "specialized",
    number: 5,
    label: "Specialized & Sensitive",
    shortLabel: "Specialized & Sensitive",
    hint: "Legal Heir, Wakala, Death Claims, NOK & Pet Export",
    defaultAuthChain: "DM / SDM / Quarantine + MEA + Consular / MOFA Desk",
    knowledgeBaseFallbackCategory: "personal",
  },
];

export const DOCUMENT_CATEGORY_MAP: Record<DocumentCategory, DocumentCategoryMeta> =
  DOCUMENT_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.id] = cat;
      return acc;
    },
    {} as Record<DocumentCategory, DocumentCategoryMeta>
  );
