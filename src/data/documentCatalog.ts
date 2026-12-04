import type { DocumentCategory } from "./knowledgeBase.ts";
import {
  DOCUMENT_CATEGORIES,
  DOCUMENT_CATEGORY_MAP,
  type DocumentCategoryMeta,
  type DocumentOption,
} from "./documentCatalogTypes.ts";
import { EDUCATIONAL_DOCUMENT_OPTIONS } from "./docsEducational.ts";
import { PERSONAL_DOCUMENT_OPTIONS } from "./docsPersonal.ts";
import { COMMERCIAL_DOCUMENT_OPTIONS } from "./docsCommercial.ts";
import {
  MEDICAL_RELIGIOUS_DOCUMENT_OPTIONS,
  SPECIALIZED_DOCUMENT_OPTIONS,
} from "./docsMedicalSpecialized.ts";

export {
  DOCUMENT_CATEGORIES,
  DOCUMENT_CATEGORY_MAP,
  type DocumentCategoryMeta,
  type DocumentOption,
};

/**
 * Complete 5-category, 69-document master array (`documentOptions`).
 * Single source of truth used across:
 *  - Document Route Finder searchable grouped dropdown
 *  - Knowledge Base Admin Panel document selector
 *  - Homepage "Our Attestation & Apostille Services" instant search
 *  - All 69 dedicated SEO pages under `/documents/[slug]`
 *  - Sitemap, SEO JSON-LD, & Static HTML Pre-Rendering
 */
export const DOCUMENT_OPTIONS: DocumentOption[] = [
  ...EDUCATIONAL_DOCUMENT_OPTIONS,
  ...PERSONAL_DOCUMENT_OPTIONS,
  ...COMMERCIAL_DOCUMENT_OPTIONS,
  ...MEDICAL_RELIGIOUS_DOCUMENT_OPTIONS,
  ...SPECIALIZED_DOCUMENT_OPTIONS,
];

// Alias matching prompt terminology
export const documentOptions = DOCUMENT_OPTIONS;

export interface DocumentOptionGroup {
  category: DocumentCategoryMeta;
  options: DocumentOption[];
}

export const DOCUMENT_OPTION_GROUPS: DocumentOptionGroup[] =
  DOCUMENT_CATEGORIES.map((category) => ({
    category,
    options: DOCUMENT_OPTIONS.filter((opt) => opt.category === category.id),
  }));

export function getDocumentsByCategory(
  category: DocumentCategory
): DocumentOption[] {
  return DOCUMENT_OPTIONS.filter((doc) => doc.category === category);
}

export function getDocumentByPath(rawPath: string): DocumentOption | undefined {
  if (!rawPath) return undefined;
  const clean = rawPath.split("?")[0].replace(/\/+$/, "").toLowerCase();
  return DOCUMENT_OPTIONS.find((doc) => doc.slug.toLowerCase() === clean);
}

export function getDocumentByNameOrId(
  value: string
): DocumentOption | undefined {
  if (!value) return undefined;
  const normalized = value.trim().toLowerCase();
  return DOCUMENT_OPTIONS.find(
    (doc) =>
      doc.id.toLowerCase() === normalized ||
      doc.name.toLowerCase() === normalized ||
      doc.shortChipLabel.toLowerCase() === normalized
  );
}

export function getKnowledgeBaseFallbackCategory(
  category: DocumentCategory
): "educational" | "personal" | "commercial" {
  return DOCUMENT_CATEGORY_MAP[category]?.knowledgeBaseFallbackCategory || "personal";
}

export function generateDocumentStaticParams(): Array<{ slug: string }> {
  return DOCUMENT_OPTIONS.map((doc) => ({
    slug: doc.slug.replace(/^\/documents\//, ""),
  }));
}
