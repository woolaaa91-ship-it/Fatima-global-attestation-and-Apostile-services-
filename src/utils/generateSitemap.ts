/**
 * FATIMA GLOBAL ATTESTATION — Dynamic Route Crawler & XML Sitemap Generator
 *
 * Dynamically crawls all dedicated service, authority, document (`/documents/[slug]`),
 * Pan-India state/city location (`/locations/[state]`), destination country (`/countries/[slug]`),
 * visa checklist (`/visa-checklist/[slug]`), certified translation (`/translation/[slug]`),
 * procedural guide (`/guides/*`), and Knowledge Centre (`/blog/*`) routes while preserving
 * internal deep-linking graphs and canonical URL hierarchy.
 *
 * Isomorphic & dependency-safe: zero Node-only built-ins (`fs`, `path`), safe for both
 * Node.js (`server.ts`, SSG scripts) and browser/Next.js bundles (`src/app/sitemap.ts`).
 */

import { BUSINESS_CONFIG } from "../config/business.ts";
import { SERVICES } from "../data/services.ts";
import {
  DEDICATED_SEO_PAGES,
  PAN_INDIA_LOCATION_PAGES,
  generateLocationStaticParams,
  getDedicatedPageByPath,
  resolveLocationRoute,
} from "../data/dedicatedPages.ts";
import {
  DOCUMENT_OPTIONS,
  generateDocumentStaticParams,
  getDocumentByPath,
} from "../data/documentCatalog.ts";
import {
  ALL_LANGUAGE_TRANSLATION_PAGES,
  getLanguageTranslationByPath,
} from "../data/languageTranslations.ts";
import {
  INDEXABLE_COUNTRIES,
  getCountryBySlug,
} from "../data/countryDirectory.ts";
import {
  VISA_CHECKLIST_PAGES,
  generateStaticParams as generateVisaStaticParams,
  getVisaChecklistByPath,
} from "../data/visaChecklists.ts";
import { INITIAL_BLOG_POSTS } from "../data/blog.ts";
import {
  PROBLEM_GUIDES,
  getProblemGuideByPath,
} from "../data/problemGuides.ts";
import { LEGAL_POLICY_LIST } from "../data/legalPolicies.ts";

export const DEFAULT_LAST_VERIFIED_DATE = "2026-12-15";

export type SitemapRouteCategory =
  | "core"
  | "service"
  | "document"
  | "location"
  | "country"
  | "visa-checklist"
  | "translation"
  | "guide"
  | "blog"
  | "company";

export type SitemapChangeFreq =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

export interface SitemapEntry {
  path: string;
  url: string;
  lastmod: string;
  changefreq: SitemapChangeFreq;
  priority: string;
  category: SitemapRouteCategory;
  depth: number;
  parentPath?: string;
  linkedFromCount: number;
}

export interface CrawledSitemapResult {
  baseUrl: string;
  generatedAt: string;
  entries: SitemapEntry[];
  totalUrls: number;
  countsByCategory: Record<SitemapRouteCategory, number>;
  deepLinksScanned: number;
  discoveredViaDeepCrawl: string[];
  unresolvedDeepLinks: Array<{ source: string; target: string }>;
}

export interface PublicIndexableRoute {
  path: string;
  changefreq: "weekly" | "monthly";
  priority: string;
}

export interface NextSitemapEntry {
  url: string;
  lastModified: string | Date;
  changeFrequency?: SitemapChangeFreq;
  priority?: number;
}

const NON_INDEXABLE_PREFIXES = [
  "/admin",
  "/tracking-admin",
  "/blog-manage",
  "/knowledge-admin",
  "/api",
  "/track",
] as const;

const ROUTE_ALIAS_TO_CANONICAL: Record<string, string> = {
  "/services/translation": "/services/document-translation",
  "/services/personal-document-attestation": "/personal-document-attestation",
  "/track": "/track-document",
  "/track-order": "/track-document",
  "/verify-document": "/track-document",
  "/route-finder": "/document-route-finder",
  "/verify/uae-mofa-attestation": "/mofa-verification",
  "/mofa-tracking": "/mofa-verification",
  "/verify-mofa": "/mofa-verification",
  "/guides/mofa-verification": "/mofa-verification",
  "/remove-lamination-from-degree": "/guides/remove-lamination",
  "/lamination-removal-attestation": "/guides/remove-lamination",
  "/state-hrd-directory": "/guides/state-rac-hrd-directory",
  "/rac-directory": "/guides/state-rac-hrd-directory",
  "/hague-apostille-countries": "/guides/hague-convention-apostille-countries-list",
  "/hague-convention-countries": "/guides/hague-convention-apostille-countries-list",
  "/non-hague-countries": "/guides/hague-convention-apostille-countries-list",
  "/ugc-fake-universities": "/guides/ugc-fake-universities-hrd-attestation-india",
  "/fake-universities-india": "/guides/ugc-fake-universities-hrd-attestation-india",
  "/gulf-pcc-from-india": "/guides/gulf-pcc-and-kuwait-visa-stamping-india",
  "/kuwait-visa-stamping": "/guides/gulf-pcc-and-kuwait-visa-stamping-india",
  "/kuwait-visa-stamping-india": "/guides/gulf-pcc-and-kuwait-visa-stamping-india",
  "/apostille-services-india": "/services/apostille",
  "/educational-document-attestation": "/services/degree-certificate-apostille",
  "/chamber-of-commerce-apostille": "/services/commercial-document-attestation",
  "/uae-attestation-services": "/countries/uae-mofa-attestation",
  "/services/uae-mofa-attestation": "/countries/uae-mofa-attestation",
  "/saudi-arabia-attestation-services": "/countries/saudi-arabia-attestation",
  "/services/saudi-arabia-attestation": "/countries/saudi-arabia-attestation",
  "/services/saudi-death-claim": "/services/saudi-arabia-death-claim",
  "/mofa-attestation": "/services/mofa-attestation",
  "/mofa-attestation-services": "/services/mofa-attestation",
  "/gulf-mofa-attestation": "/services/mofa-attestation",
  "/pcc-apostille": "/services/pcc-apostille",
  "/pcc-attestation-india": "/services/pcc-apostille",
  "/police-clearance-certificate-apostille": "/services/pcc-apostille",
  "/birth-certificate-apostille": "/services/birth-certificate-apostille",
  "/birth-certificate-attestation-india": "/services/birth-certificate-apostille",
  "/marriage-certificate-apostille": "/services/marriage-certificate-apostille",
  "/marriage-certificate-attestation-india": "/services/marriage-certificate-apostille",
  "/notary-attestation-india": "/services/notary-public",
  "/notary-public-attestation": "/services/notary-public",
  "/services/esanad-verification": "/guides/e-sanad",
  "/services/medical-experience-certificate-attestation":
    "/services/experience-medical-certificate-apostille",
  "/blog/pcc-marriage-certificate-apostille-portugal-europe-guide":
    "/blog/portugal-pcc-marriage-certificate-apostille-guide",
  "/privacy": "/privacy-policy",
  "/terms": "/terms-and-conditions",
  "/terms-of-service": "/terms-and-conditions",
  "/regulatory-disclaimer": "/disclaimer",
  "/cancellation-policy": "/refund-policy",
  "/refund-and-cancellation-policy": "/refund-policy",
  "/b2b": "/b2b-partners",
  "/corporate-partners": "/b2b-partners",
  "/agency-partners": "/b2b-partners",
  "/schedule-pickup": "/book-pickup",
  "/embassy-holidays": "/mea-embassy-holidays",
};

function isValidCanonicalHttpUrl(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^https?:\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i.test(value.trim()) &&
    !value.includes("YOUR-CUSTOM-DOMAIN-HERE") &&
    !value.includes(".run.app") &&
    !value.includes("localhost") &&
    !value.includes("127.0.0.1")
  );
}

export function getCanonicalBaseUrl(customBaseUrl?: string): string {
  const candidates = [
    customBaseUrl,
    typeof process !== "undefined" ? process.env?.VITE_SITE_URL : undefined,
    typeof process !== "undefined" ? process.env?.SITE_URL : undefined,
    BUSINESS_CONFIG.siteUrl,
  ];

  for (const candidate of candidates) {
    if (isValidCanonicalHttpUrl(candidate)) {
      return candidate.trim().replace(/\/+$/, "");
    }
  }

  return "https://fatimaglobalattestation.com";
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function normalizePathOnly(rawPath: string): string | null {
  if (!rawPath || typeof rawPath !== "string") return null;
  const trimmed = rawPath.trim();
  if (
    !trimmed ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:") ||
    trimmed.startsWith("javascript:")
  ) {
    return null;
  }

  // Strip #hash fragments and ?query parameters so canonical deep paths are clean
  const [withoutHash] = trimmed.split("#");
  const [withoutQuery] = (withoutHash || "/").split("?");
  if (!withoutQuery || withoutQuery === "/") return "/";

  const ensuredSlash = withoutQuery.startsWith("/")
    ? withoutQuery
    : `/${withoutQuery}`;
  const cleaned = ensuredSlash.replace(/\/+$/, "");
  return cleaned || "/";
}

function isNonIndexablePath(cleanPath: string): boolean {
  return NON_INDEXABLE_PREFIXES.some(
    (prefix) => cleanPath === prefix || cleanPath.startsWith(`${prefix}/`)
  );
}

function resolveCanonicalInternalPath(rawPath: string): string | null {
  const clean = normalizePathOnly(rawPath);
  if (!clean) return null;
  if (isNonIndexablePath(clean)) return null;

  if (ROUTE_ALIAS_TO_CANONICAL[clean]) {
    return ROUTE_ALIAS_TO_CANONICAL[clean];
  }

  // Country slugs & short aliases -> canonical slug if indexable
  if (clean.startsWith("/countries/") && clean !== "/countries") {
    const country = getCountryBySlug(clean);
    if (!country || !country.isIndexable) return null;
    return `/countries/${country.canonicalSlug}`;
  }
  if (clean.startsWith("/country/") && clean !== "/country") {
    const country = getCountryBySlug(clean);
    if (!country || !country.isIndexable) return null;
    return `/countries/${country.canonicalSlug}`;
  }

  // Location slugs & legacy /hrd-attestation-* or /locations/apostille-agent-* aliases
  const locationMatch = resolveLocationRoute(clean);
  if (locationMatch) {
    return locationMatch.slug;
  }

  // Dedicated service/guide/country pages & aliases
  const dedicatedMatch = getDedicatedPageByPath(clean);
  if (dedicatedMatch) {
    return dedicatedMatch.slug;
  }

  // Dedicated fact-checked problem guide pages & aliases
  const problemGuideMatch = getProblemGuideByPath(clean);
  if (problemGuideMatch) {
    return problemGuideMatch.slug;
  }

  return clean;
}

function computePathDepth(cleanPath: string): number {
  if (cleanPath === "/") return 0;
  return cleanPath.split("/").filter(Boolean).length;
}

function normalizeIsoDate(rawDate?: string): string {
  if (!rawDate) return DEFAULT_LAST_VERIFIED_DATE;
  const isoMatch = rawDate.trim().match(/^(\d{4}-\d{2}-\d{2})/);
  return isoMatch ? isoMatch[1] : DEFAULT_LAST_VERIFIED_DATE;
}

function classifyDedicatedPageCategory(
  slug: string,
  declaredCategory: string
): SitemapRouteCategory {
  if (declaredCategory === "location" || slug.startsWith("/locations/")) {
    return "location";
  }
  if (declaredCategory === "country" || slug.startsWith("/countries/")) {
    return "country";
  }
  if (declaredCategory === "guide" || slug.startsWith("/guides/")) {
    return "guide";
  }
  return "service";
}

/**
 * Dynamically crawls dedicated service, document, location, country, visa-checklist,
 * translation, and Knowledge Centre routes along with their deep-link relationships.
 */
export function crawlSiteRoutes(customBaseUrl?: string): CrawledSitemapResult {
  const baseUrl = getCanonicalBaseUrl(customBaseUrl);
  const entryMap = new Map<string, SitemapEntry>();
  const unresolvedDeepLinks: Array<{ source: string; target: string }> = [];
  const discoveredViaDeepCrawl: string[] = [];
  let deepLinksScanned = 0;

  const registerRoute = (params: {
    path: string;
    changefreq: SitemapChangeFreq;
    priority: string;
    category: SitemapRouteCategory;
    lastmod?: string;
    parentPath?: string;
    preserveExactPath?: boolean;
  }) => {
    const clean = params.preserveExactPath
      ? normalizePathOnly(params.path)
      : resolveCanonicalInternalPath(params.path);
    if (!clean || isNonIndexablePath(clean) || entryMap.has(clean)) return;

    const loc = clean === "/" ? `${baseUrl}/` : `${baseUrl}${clean}`;
    entryMap.set(clean, {
      path: clean,
      url: loc,
      lastmod: normalizeIsoDate(params.lastmod),
      changefreq: params.changefreq,
      priority: params.priority,
      category: params.category,
      depth: computePathDepth(clean),
      parentPath: params.parentPath,
      linkedFromCount: clean === "/" ? 1 : 0,
    });
  };

  // 1. Root & Primary Core Hub Routes
  registerRoute({
    path: "/",
    changefreq: "weekly",
    priority: "1.0",
    category: "core",
  });
  registerRoute({
    path: "/countries",
    changefreq: "weekly",
    priority: "0.95",
    category: "core",
    parentPath: "/",
  });
  registerRoute({
    path: "/visa-checklist",
    changefreq: "weekly",
    priority: "0.95",
    category: "core",
    parentPath: "/",
  });

  // 2. Dedicated Service, Authority, Country & Guide Pages
  for (const page of DEDICATED_SEO_PAGES) {
    const category = classifyDedicatedPageCategory(page.slug, page.category);
    registerRoute({
      path: page.slug,
      changefreq: "weekly",
      priority: category === "location" ? "0.9" : "0.95",
      category,
      parentPath:
        category === "country"
          ? "/countries"
          : category === "location"
          ? "/"
          : "/services/apostille",
    });
  }

  // 3. Dedicated Certified Translation Pages (/translation/[slug])
  for (const translation of ALL_LANGUAGE_TRANSLATION_PAGES) {
    registerRoute({
      path: translation.slug,
      changefreq: "weekly",
      priority: "0.9",
      category: "translation",
      parentPath: "/services/document-translation",
    });
  }

  // 4. Dedicated Visa Checklist Pages (/visa-checklist/[slug]) via data & static params
  for (const checklist of VISA_CHECKLIST_PAGES) {
    registerRoute({
      path: checklist.slug,
      changefreq: "weekly",
      priority: "0.95",
      category: "visa-checklist",
      parentPath: "/visa-checklist",
    });
  }
  for (const { slug } of generateVisaStaticParams()) {
    registerRoute({
      path: `/visa-checklist/${slug}`,
      changefreq: "weekly",
      priority: "0.95",
      category: "visa-checklist",
      parentPath: "/visa-checklist",
    });
  }

  // 5. Core Service Pages (including /personal-document-attestation, /sdm-apostille-services, etc.)
  for (const service of SERVICES) {
    registerRoute({
      path: service.slug,
      changefreq: "monthly",
      priority: "0.9",
      category: "service",
      parentPath: "/",
    });
  }

  // 5b. Canonical Saudi Death Claim / UAE / Saudi routes are registered via DEDICATED_SEO_PAGES
  // Legacy /services/saudi-death-claim, /services/uae-mofa-attestation, /services/saudi-arabia-attestation 301-redirect in server.ts

  // 6. All Dedicated Document Pages (/documents/[slug] — 69 Indian documents across 5 categories)
  for (const doc of DOCUMENT_OPTIONS) {
    registerRoute({
      path: doc.slug,
      changefreq: "weekly",
      priority: "0.9",
      category: "document",
      parentPath: doc.relatedServiceSlug || "/services/apostille",
    });
  }
  for (const { slug } of generateDocumentStaticParams()) {
    const docPath = `/documents/${slug}`;
    const doc = getDocumentByPath(docPath);
    registerRoute({
      path: docPath,
      changefreq: "weekly",
      priority: "0.9",
      category: "document",
      parentPath: doc?.relatedServiceSlug || "/services/apostille",
    });
  }

  // 7. Pan-India State & City Location Pages (canonically normalized via generateLocationStaticParams)
  for (const loc of PAN_INDIA_LOCATION_PAGES) {
    registerRoute({
      path: loc.slug,
      changefreq: "weekly",
      priority: "0.9",
      category: "location",
      parentPath: "/",
    });
  }
  for (const { state } of generateLocationStaticParams()) {
    const resolved = resolveLocationRoute(`/locations/${state}`);
    if (resolved) {
      registerRoute({
        path: resolved.slug,
        changefreq: "weekly",
        priority: "0.9",
        category: "location",
        parentPath: "/",
      });
    }
  }

  // 8. Indexable Country Directory Pages (/countries/[canonicalSlug])
  for (const country of INDEXABLE_COUNTRIES) {
    registerRoute({
      path: `/countries/${country.canonicalSlug}`,
      changefreq: "weekly",
      priority: country.isPriority12 ? "0.95" : "0.85",
      category: "country",
      lastmod: country.lastCheckedDate,
      parentPath: "/countries",
    });
  }

  // 9. Knowledge Centre & Blog Articles
  registerRoute({
    path: "/blog",
    changefreq: "weekly",
    priority: "0.9",
    category: "blog",
    parentPath: "/",
  });
  for (const post of INITIAL_BLOG_POSTS) {
    registerRoute({
      path: `/blog/${post.slug}`,
      changefreq: "monthly",
      priority: "0.8",
      category: "blog",
      lastmod: post.updatedDate,
      parentPath: "/blog",
    });
  }

  // 10. Trust, Safety, Verification & Institutional Pages
  registerRoute({
    path: "/track-and-verify",
    changefreq: "weekly",
    priority: "0.9",
    category: "core",
    parentPath: "/",
  });
  registerRoute({
    path: "/track-document",
    changefreq: "weekly",
    priority: "0.9",
    category: "core",
    parentPath: "/track-and-verify",
  });
  registerRoute({
    path: "/document-route-finder",
    changefreq: "weekly",
    priority: "0.9",
    category: "core",
    parentPath: "/",
  });
  registerRoute({
    path: "/verify/apostille-certificate",
    changefreq: "weekly",
    priority: "0.9",
    category: "guide",
    parentPath: "/track-and-verify",
  });
  registerRoute({
    path: "/mofa-verification",
    changefreq: "weekly",
    priority: "0.9",
    category: "guide",
    parentPath: "/track-and-verify",
  });
  registerRoute({
    path: "/apostille-tracking",
    changefreq: "weekly",
    priority: "0.8",
    category: "core",
    parentPath: "/track-and-verify",
  });
  registerRoute({
    path: "/document-safety",
    changefreq: "weekly",
    priority: "0.9",
    category: "guide",
    parentPath: "/",
  });
  registerRoute({
    path: "/guides/remove-lamination",
    changefreq: "weekly",
    priority: "0.9",
    category: "guide",
    parentPath: "/document-safety",
  });
  registerRoute({
    path: "/guides/state-rac-hrd-directory",
    changefreq: "weekly",
    priority: "0.9",
    category: "guide",
    parentPath: "/services/state-hrd-home-department-attestation",
  });
  registerRoute({
    path: "/guides/hague-convention-apostille-countries-list",
    changefreq: "weekly",
    priority: "0.9",
    category: "guide",
    parentPath: "/services/apostille",
  });
  registerRoute({
    path: "/guides/ugc-fake-universities-hrd-attestation-india",
    changefreq: "weekly",
    priority: "0.9",
    category: "guide",
    parentPath: "/services/degree-certificate-apostille",
  });
  registerRoute({
    path: "/guides/gulf-pcc-and-kuwait-visa-stamping-india",
    changefreq: "weekly",
    priority: "0.9",
    category: "guide",
    parentPath: "/services/pcc-apostille",
  });
  registerRoute({
    path: "/guides/documentation-problems-solutions",
    changefreq: "weekly",
    priority: "0.95",
    category: "guide",
    parentPath: "/",
  });
  registerRoute({
    path: "/guides/pre-submission-checklists",
    changefreq: "weekly",
    priority: "0.9",
    category: "guide",
    parentPath: "/guides/documentation-problems-solutions",
  });
  for (const problemGuide of PROBLEM_GUIDES) {
    registerRoute({
      path: problemGuide.slug,
      changefreq: "weekly",
      priority: "0.9",
      category: "guide",
      lastmod: problemGuide.lastVerified,
      parentPath: "/guides/documentation-problems-solutions",
    });
  }
  registerRoute({
    path: "/pricing",
    changefreq: "weekly",
    priority: "0.95",
    category: "core",
    parentPath: "/",
  });
  registerRoute({
    path: "/apostille-attestation-cost-calculator",
    changefreq: "weekly",
    priority: "0.95",
    category: "core",
    parentPath: "/pricing",
  });
  registerRoute({
    path: "/b2b-partners",
    changefreq: "weekly",
    priority: "0.9",
    category: "core",
    parentPath: "/",
  });
  registerRoute({
    path: "/corporate-hr-services",
    changefreq: "weekly",
    priority: "0.9",
    category: "core",
    parentPath: "/",
  });
  registerRoute({
    path: "/book-pickup",
    changefreq: "weekly",
    priority: "0.9",
    category: "core",
    parentPath: "/",
  });
  registerRoute({
    path: "/nri-services",
    changefreq: "weekly",
    priority: "0.9",
    category: "core",
    parentPath: "/",
  });
  registerRoute({
    path: "/mea-embassy-holidays",
    changefreq: "monthly",
    priority: "0.85",
    category: "guide",
    parentPath: "/",
  });
  registerRoute({
    path: "/downloads",
    changefreq: "monthly",
    priority: "0.85",
    category: "guide",
    parentPath: "/",
  });
  registerRoute({
    path: "/services/dataflow-wes-transcript-verification",
    changefreq: "weekly",
    priority: "0.9",
    category: "service",
    parentPath: "/services/degree-certificate-apostille",
  });
  registerRoute({
    path: "/services/affidavit-single-status-magistrate",
    changefreq: "weekly",
    priority: "0.9",
    category: "service",
    parentPath: "/services/notary-public",
  });
  registerRoute({
    path: "/services/saudi-visa-stamping-wakala",
    changefreq: "weekly",
    priority: "0.9",
    category: "service",
    parentPath: "/countries/saudi-arabia-attestation",
  });
  registerRoute({
    path: "/about-us",
    changefreq: "weekly",
    priority: "0.9",
    category: "company",
    parentPath: "/",
  });
  registerRoute({
    path: "/contact-us",
    changefreq: "monthly",
    priority: "0.8",
    category: "company",
    parentPath: "/",
  });
  registerRoute({
    path: "/careers",
    changefreq: "monthly",
    priority: "0.8",
    category: "company",
    parentPath: "/",
  });
  registerRoute({
    path: "/faqs",
    changefreq: "monthly",
    priority: "0.7",
    category: "company",
    parentPath: "/",
  });
  for (const policy of LEGAL_POLICY_LIST) {
    registerRoute({
      path: policy.slug,
      changefreq: "monthly",
      priority: "0.5",
      category: "company",
      lastmod: policy.lastUpdated,
      parentPath: "/",
    });
  }

  // 11. Deep-Link Graph Crawl Pass
  // Walks declared deep links across services, documents, locations, countries,
  // visa checklists, and blog articles to validate internal link connectivity
  // and ensure any indexable deep-linked route is preserved in sitemap.xml.
  const inspectDeepLink = (sourcePath: string, rawTarget?: string) => {
    if (!rawTarget) return;
    deepLinksScanned += 1;

    const cleanRaw = normalizePathOnly(rawTarget);
    if (!cleanRaw || isNonIndexablePath(cleanRaw)) return;

    const canonicalTarget = resolveCanonicalInternalPath(cleanRaw);
    if (!canonicalTarget) return;

    const existing = entryMap.get(canonicalTarget);
    if (existing) {
      existing.linkedFromCount += 1;
      return;
    }

    // Attempt to auto-discover valid indexable routes encountered via deep links
    if (canonicalTarget.startsWith("/documents/") && getDocumentByPath(canonicalTarget)) {
      registerRoute({
        path: canonicalTarget,
        changefreq: "weekly",
        priority: "0.9",
        category: "document",
        parentPath: sourcePath,
      });
      discoveredViaDeepCrawl.push(canonicalTarget);
      return;
    }

    if (canonicalTarget.startsWith("/translation/") && getLanguageTranslationByPath(canonicalTarget)) {
      registerRoute({
        path: canonicalTarget,
        changefreq: "weekly",
        priority: "0.9",
        category: "translation",
        parentPath: sourcePath,
      });
      discoveredViaDeepCrawl.push(canonicalTarget);
      return;
    }

    if (canonicalTarget.startsWith("/visa-checklist/") && getVisaChecklistByPath(canonicalTarget)) {
      registerRoute({
        path: canonicalTarget,
        changefreq: "weekly",
        priority: "0.95",
        category: "visa-checklist",
        parentPath: sourcePath,
      });
      discoveredViaDeepCrawl.push(canonicalTarget);
      return;
    }

    if (resolveLocationRoute(canonicalTarget)) {
      registerRoute({
        path: canonicalTarget,
        changefreq: "weekly",
        priority: "0.9",
        category: "location",
        parentPath: sourcePath,
      });
      discoveredViaDeepCrawl.push(canonicalTarget);
      return;
    }

    const countryMatch = canonicalTarget.startsWith("/countries/")
      ? getCountryBySlug(canonicalTarget)
      : undefined;
    if (countryMatch?.isIndexable) {
      registerRoute({
        path: `/countries/${countryMatch.canonicalSlug}`,
        changefreq: "weekly",
        priority: countryMatch.isPriority12 ? "0.95" : "0.85",
        category: "country",
        lastmod: countryMatch.lastCheckedDate,
        parentPath: sourcePath,
      });
      discoveredViaDeepCrawl.push(`/countries/${countryMatch.canonicalSlug}`);
      return;
    }

    unresolvedDeepLinks.push({ source: sourcePath, target: canonicalTarget });
  };

  for (const page of DEDICATED_SEO_PAGES) {
    for (const link of page.relatedLinks || []) {
      inspectDeepLink(page.slug, link.slug);
    }
    for (const crumb of page.breadcrumbs || []) {
      if (crumb.path) inspectDeepLink(page.slug, crumb.path);
    }
  }

  for (const service of SERVICES) {
    for (const relatedSlug of service.relatedServices || []) {
      inspectDeepLink(service.slug, relatedSlug);
    }
  }

  for (const doc of DOCUMENT_OPTIONS) {
    inspectDeepLink(doc.slug, doc.relatedServiceSlug);
    for (const link of doc.relatedLinks || []) {
      inspectDeepLink(doc.slug, link.slug);
    }
    for (const dest of doc.destinationExamples || []) {
      inspectDeepLink(doc.slug, dest.countrySlug);
    }
  }

  for (const checklist of VISA_CHECKLIST_PAGES) {
    for (const link of checklist.relatedServiceLinks || []) {
      inspectDeepLink(checklist.slug, link.path);
    }
    for (const card of checklist.requirementCards || []) {
      inspectDeepLink(checklist.slug, card.ourServiceLinkPath);
    }
  }

  for (const country of INDEXABLE_COUNTRIES) {
    const countryPath = `/countries/${country.canonicalSlug}`;
    for (const serviceSlug of country.relatedServiceSlugs || []) {
      inspectDeepLink(countryPath, serviceSlug);
    }
  }

  for (const post of INITIAL_BLOG_POSTS) {
    inspectDeepLink(`/blog/${post.slug}`, post.relatedServiceSlug);
  }

  const entries = Array.from(entryMap.values());

  const countsByCategory: Record<SitemapRouteCategory, number> = {
    core: 0,
    service: 0,
    document: 0,
    location: 0,
    country: 0,
    "visa-checklist": 0,
    translation: 0,
    guide: 0,
    blog: 0,
    company: 0,
  };
  for (const entry of entries) {
    countsByCategory[entry.category] += 1;
  }

  return {
    baseUrl,
    generatedAt: new Date().toISOString(),
    entries,
    totalUrls: entries.length,
    countsByCategory,
    deepLinksScanned,
    discoveredViaDeepCrawl,
    unresolvedDeepLinks,
  };
}

export function getPublicIndexableRoutes(
  customBaseUrl?: string
): PublicIndexableRoute[] {
  return crawlSiteRoutes(customBaseUrl).entries.map((entry) => ({
    path: entry.path,
    changefreq: entry.changefreq === "monthly" ? "monthly" : "weekly",
    priority: entry.priority,
  }));
}

export const PUBLIC_INDEXABLE_ROUTES: PublicIndexableRoute[] =
  getPublicIndexableRoutes();

export function generateNextSitemapEntries(
  customBaseUrl?: string
): NextSitemapEntry[] {
  const { entries } = crawlSiteRoutes(customBaseUrl);
  return entries.map((entry) => ({
    url: entry.url,
    lastModified: new Date(`${entry.lastmod}T00:00:00.000Z`),
    changeFrequency: entry.changefreq,
    priority: parseFloat(entry.priority),
  }));
}

export function generateSitemapXml(customBaseUrl?: string): string {
  const { entries } = crawlSiteRoutes(customBaseUrl);

  const urlEntries = entries
    .map((entry) =>
      [
        "  <url>",
        `    <loc>${escapeXml(entry.url)}</loc>`,
        `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        "  </url>",
      ].join("\n")
    )
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    "<!-- CONFIGURABLE SITE URL: Update VITE_SITE_URL or BUSINESS_CONFIG.siteUrl once your custom domain is purchased -->",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlEntries,
    "</urlset>",
    "",
  ].join("\n");
}
