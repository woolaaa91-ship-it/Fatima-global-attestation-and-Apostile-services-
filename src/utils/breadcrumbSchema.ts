/**
 * FATIMA GLOBAL ATTESTATION — Dynamic Semantic BreadcrumbList JSON-LD Builder
 *
 * Single Source of Truth for Google Rich Results `BreadcrumbList` structured data
 * across all Service, Country, Location, Document, Translation, Visa Checklist,
 * Track & Verify, and Guide pages.
 *
 * Safe to import in both Browser (React SPA via BreadcrumbSchema.tsx) and
 * Node.js (Express SSR via src/utils/seo.ts).
 *
 * SEO Integrity Rules Enforced:
 * 1. Every intermediate `item` URL resolves to a live HTTP 200 URL on the site
 *    (never emits 404 intermediate paths such as bare `/services`, `/locations`, or `/guides`).
 * 2. Consecutive duplicate `item` URLs are automatically collapsed so Position N
 *    never repeats Position N+1.
 * 3. Returns `null` for the Homepage (`/`), noindex admin/customer-query URLs, and 404s.
 * 4. Reconciles cleanly with `#fga-route-structured-data` so the hydrated DOM
 *    always contains strictly ONE authoritative `BreadcrumbList` JSON-LD block.
 */

import { BUSINESS_CONFIG } from "../config/business.ts";
import { SERVICES } from "../data/services.ts";
import {
  getDedicatedPageByPath,
  resolveLocationRoute,
} from "../data/dedicatedPages.ts";
import { getCountryBySlug } from "../data/countryDirectory.ts";
import { INITIAL_BLOG_POSTS, getAllBlogPosts, type BlogPost } from "../data/blog.ts";
import { getLanguageTranslationByPath } from "../data/languageTranslations.ts";
import { getVisaChecklistByPath } from "../data/visaChecklists.ts";
import { getDocumentByPath } from "../data/documentCatalog.ts";
import { getProblemGuideByPath } from "../data/problemGuides.ts";
import { ROUTE_SCHEMA_SCRIPT_ID } from "./faqSchemaSync.ts";

export const BREADCRUMB_SCHEMA_SCRIPT_ID = "fga-breadcrumb-schema";

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

export interface BreadcrumbListItemJsonLd {
  "@type": "ListItem";
  position: number;
  name: string;
  item: string;
}

export interface BreadcrumbListJsonLd {
  "@context": "https://schema.org";
  "@type": "BreadcrumbList";
  itemListElement: BreadcrumbListItemJsonLd[];
}

const ADMIN_NOINDEX_PATHS = new Set([
  "/admin",
  "/admin/tracking-manage",
  "/blog-manage",
  "/knowledge-admin",
  "/tracking-admin",
]);

const TRACKING_PATHS = new Set([
  "/track-document",
  "/track",
  "/track-order",
  "/verify-document",
  "/apostille-tracking",
  "/verify/apostille-certificate",
  "/verify/uae-mofa-attestation",
  "/mofa-verification",
  "/mofa-tracking",
  "/verify-mofa",
  "/guides/mofa-verification",
]);

/**
 * Normalizes a canonical base URL without any trailing slash.
 */
function normalizeBaseUrl(customBaseUrl?: string): string {
  const raw = (customBaseUrl || BUSINESS_CONFIG.siteUrl || "").trim();
  return raw.replace(/\/+$/, "") || "https://fatimaglobalattestation.com";
}

/**
 * Normalizes an individual breadcrumb path or URL to an absolute canonical URL.
 * Home (`"/"`) resolves to `"https://fatimaglobalattestation.com"` per Google
 * BreadcrumbList conventions.
 */
export function normalizeBreadcrumbItemUrl(
  pathOrUrl: string,
  customBaseUrl?: string
): string {
  const baseUrl = normalizeBaseUrl(customBaseUrl);
  const trimmed = String(pathOrUrl || "").trim();

  if (!trimmed || trimmed === "/") {
    return baseUrl;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    const [withoutHash, hash] = trimmed.split("#");
    const cleanAbsolute = withoutHash.replace(/\/+$/, "");
    if (cleanAbsolute === baseUrl) {
      return hash ? `${baseUrl}/#${hash}` : baseUrl;
    }
    return hash ? `${cleanAbsolute}#${hash}` : cleanAbsolute;
  }

  const [rawPathPart, hashPart] = trimmed.split("#");
  const leadingSlashPath = rawPathPart.startsWith("/")
    ? rawPathPart
    : `/${rawPathPart}`;
  const cleanPathPart = leadingSlashPath.replace(/\/+$/, "");

  if (!cleanPathPart) {
    return hashPart ? `${baseUrl}/#${hashPart}` : baseUrl;
  }

  return hashPart
    ? `${baseUrl}${cleanPathPart}#${hashPart}`
    : `${baseUrl}${cleanPathPart}`;
}

/**
 * Detects whether a tracking/verification URL carries customer-specific query
 * parameters (which are strictly noindex and must not emit structured data).
 */
function hasCustomerTrackingQuery(rawPathOrUrl: string): boolean {
  const queryIdx = rawPathOrUrl.indexOf("?");
  if (queryIdx === -1) return false;
  const queryString = rawPathOrUrl.slice(queryIdx + 1);
  if (!queryString) return false;
  try {
    const params = new URLSearchParams(queryString);
    return (
      params.has("id") ||
      params.has("ref") ||
      params.has("code") ||
      params.has("order") ||
      params.has("trackingId") ||
      params.has("track") ||
      params.has("docId") ||
      params.has("mofa") ||
      params.has("cert")
    );
  } catch {
    return queryString.trim().length > 0;
  }
}

/**
 * Normalizes a pathname by removing query strings, hashes, and trailing slashes.
 */
function normalizePathnameOnly(rawPathname: string): string {
  const withoutHash = String(rawPathname || "/").split("#")[0];
  const withoutQuery = withoutHash.split("?")[0].trim();
  if (!withoutQuery || withoutQuery === "/") return "/";
  const withLeadingSlash = withoutQuery.startsWith("/")
    ? withoutQuery
    : `/${withoutQuery}`;
  return withLeadingSlash.replace(/\/+$/, "") || "/";
}

/**
 * Builds an exact Google `BreadcrumbList` JSON-LD object from ordered items.
 * Enforces root anchoring at Home (`baseUrl`), eliminates both consecutive and
 * non-consecutive URL circularities (`A -> B -> A`), and assigns 1-based positions.
 */
export function buildBreadcrumbListJsonLd(
  items: ReadonlyArray<BreadcrumbSchemaItem>,
  customBaseUrl?: string
): BreadcrumbListJsonLd | null {
  const baseUrl = normalizeBaseUrl(customBaseUrl);
  const normalizedList: Array<{ name: string; item: string }> = [];
  const urlIndexMap = new Map<string, number>();

  const firstValid = items.find((entry) => String(entry?.name || "").trim().length > 0);
  if (!firstValid) {
    return null;
  }

  // Guarantee every breadcrumb trail is rooted at the Homepage (Position 1) before deduplicating
  if (normalizeBreadcrumbItemUrl(firstValid.path, baseUrl) !== baseUrl) {
    urlIndexMap.set(baseUrl, 0);
    normalizedList.push({
      name: "Home",
      item: baseUrl,
    });
  }

  for (const entry of items) {
    const cleanName = String(entry?.name || "").trim();
    if (!cleanName) continue;
    const absoluteItemUrl = normalizeBreadcrumbItemUrl(entry.path, baseUrl);

    // Prevent any consecutive OR non-consecutive circularity (A -> B -> A or Home -> ... -> Home)
    const existingIdx = urlIndexMap.get(absoluteItemUrl);
    if (existingIdx !== undefined) {
      if (existingIdx === normalizedList.length - 1) {
        // Consecutive duplicate: keep the more specific label for the same URL
        normalizedList[existingIdx].name = cleanName;
      }
      // Non-consecutive repeat would introduce a crawler cycle; skip it
      continue;
    }

    urlIndexMap.set(absoluteItemUrl, normalizedList.length);
    normalizedList.push({
      name: cleanName,
      item: absoluteItemUrl,
    });
  }

  if (normalizedList.length < 2) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: normalizedList.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

/**
 * Dynamically resolves the exact semantic breadcrumb hierarchy for any valid
 * route in Fatima Global Attestation.
 *
 * Returns `null` for:
 * - Homepage (`/`)
 * - Admin / noindex routes
 * - Customer-specific tracking query URLs
 * - Unknown / 404 routes
 */
export function resolveBreadcrumbsForPath(
  rawPathname: string
): BreadcrumbSchemaItem[] | null {
  const cleanPath = normalizePathnameOnly(rawPathname);

  // Homepage, admin consoles, and customer-specific tracking queries do not emit BreadcrumbList
  if (cleanPath === "/" || ADMIN_NOINDEX_PATHS.has(cleanPath)) {
    return null;
  }

  if (TRACKING_PATHS.has(cleanPath) && hasCustomerTrackingQuery(rawPathname)) {
    return null;
  }

  // 1. Dedicated Master Architecture SEO Pages (/services/*, /countries/*, /guides/*, /locations/*)
  const dedicatedLookupPath =
    cleanPath === "/services/translation"
      ? "/services/document-translation"
      : cleanPath;
  const dedicatedPage = getDedicatedPageByPath(dedicatedLookupPath);
  if (dedicatedPage && dedicatedPage.breadcrumbs?.length) {
    return dedicatedPage.breadcrumbs.map((crumb) => ({
      name: crumb.label,
      path: crumb.path || dedicatedPage.slug,
    }));
  }

  // 2. Safe Lamination Removal Guide
  if (
    cleanPath === "/guides/remove-lamination" ||
    cleanPath === "/remove-lamination-from-degree" ||
    cleanPath === "/lamination-removal-attestation"
  ) {
    return [
      { name: "Home", path: "/" },
      {
        name: "Degree Certificate Apostille",
        path: "/services/degree-certificate-apostille",
      },
      {
        name: "Safe Lamination Removal Guide",
        path: "/guides/remove-lamination",
      },
    ];
  }

  // 2B. India State-Wise RAC & HRD Directory
  if (
    cleanPath === "/guides/state-rac-hrd-directory" ||
    cleanPath === "/state-hrd-directory" ||
    cleanPath === "/rac-directory"
  ) {
    return [
      { name: "Home", path: "/" },
      {
        name: "State HRD & Home Dept",
        path: "/services/state-hrd-home-department-attestation",
      },
      {
        name: "State-Wise RAC & HRD Directory",
        path: "/guides/state-rac-hrd-directory",
      },
    ];
  }

  // 2B-1. Hague Convention Apostille vs. Non-Hague Countries Directory
  if (
    cleanPath === "/guides/hague-convention-apostille-countries-list" ||
    cleanPath === "/hague-apostille-countries" ||
    cleanPath === "/hague-convention-countries" ||
    cleanPath === "/non-hague-countries"
  ) {
    return [
      { name: "Home", path: "/" },
      { name: "Apostille Services", path: "/services/apostille" },
      {
        name: "Hague Apostille Countries List",
        path: "/guides/hague-convention-apostille-countries-list",
      },
    ];
  }

  // 2B-2. UGC Fake Universities & HRD Eligibility Checker
  if (
    cleanPath === "/guides/ugc-fake-universities-hrd-attestation-india" ||
    cleanPath === "/ugc-fake-universities" ||
    cleanPath === "/fake-universities-india"
  ) {
    return [
      { name: "Home", path: "/" },
      {
        name: "Degree Certificate Apostille",
        path: "/services/degree-certificate-apostille",
      },
      {
        name: "UGC Fake Universities & HRD Checker",
        path: "/guides/ugc-fake-universities-hrd-attestation-india",
      },
    ];
  }

  // 2B-3. Gulf PCC from India & Kuwait Visa Stamping Guide
  if (
    cleanPath === "/guides/gulf-pcc-and-kuwait-visa-stamping-india" ||
    cleanPath === "/gulf-pcc-from-india" ||
    cleanPath === "/kuwait-visa-stamping" ||
    cleanPath === "/kuwait-visa-stamping-india"
  ) {
    return [
      { name: "Home", path: "/" },
      { name: "PCC Apostille & Attestation", path: "/services/pcc-apostille" },
      {
        name: "Gulf PCC & Kuwait Visa Stamping",
        path: "/guides/gulf-pcc-and-kuwait-visa-stamping-india",
      },
    ];
  }

  if (cleanPath === "/guides/pre-submission-checklists") {
    return [
      { name: "Home", path: "/" },
      {
        name: "Common Attestation Problems & Solutions",
        path: "/guides/documentation-problems-solutions",
      },
      {
        name: "Quick Pre-Submission Checklists",
        path: "/guides/pre-submission-checklists",
      },
    ];
  }

  // 3. Common Documentation Problems & Solutions Hub
  if (
    cleanPath === "/guides/documentation-problems-solutions" ||
    cleanPath === "/guides/common-documentation-problems" ||
    cleanPath === "/guides/name-mismatch-attestation" ||
    cleanPath === "/guides/original-vs-photocopy-attestation" ||
    cleanPath === "/guides/translation-before-or-after-attestation"
  ) {
    return [
      { name: "Home", path: "/" },
      {
        name: "Common Attestation Problems & Solutions",
        path: "/guides/documentation-problems-solutions",
      },
    ];
  }

  // 4. Individual Problem Guides (/guides/:problemSlug)
  const matchedProblemGuide = getProblemGuideByPath(cleanPath);
  if (matchedProblemGuide) {
    return [
      { name: "Home", path: "/" },
      {
        name: "Common Attestation Problems & Solutions",
        path: "/guides/documentation-problems-solutions",
      },
      {
        name: matchedProblemGuide.shortLabel,
        path: matchedProblemGuide.slug,
      },
    ];
  }

  // 5. Core Service Pages (Direct Service Slugs from SERVICES)
  const normalizedServicePath =
    cleanPath === "/services/personal-document-attestation"
      ? "/personal-document-attestation"
      : cleanPath;
  const matchedService = SERVICES.find((s) => s.slug === normalizedServicePath);
  if (matchedService) {
    return [
      { name: "Home", path: "/" },
      { name: "Services", path: "/#services" },
      { name: matchedService.shortTitle, path: matchedService.slug },
    ];
  }

  // 6. Dynamic Pan-India Location Routes (/locations/*, /apostille-services-in-*, etc.)
  const dynamicLocation = resolveLocationRoute(cleanPath);
  if (dynamicLocation) {
    return [
      { name: "Home", path: "/" },
      { name: "Locations", path: "/#locations" },
      {
        name: `${dynamicLocation.cityName} Attestation & Apostille`,
        path: dynamicLocation.slug,
      },
    ];
  }

  // 7. Certified Language Translation Pages (/translation/* and aliases)
  const langPage = getLanguageTranslationByPath(cleanPath);
  if (langPage) {
    return [
      { name: "Home", path: "/" },
      {
        name: "Language Translation Services",
        path: "/services/document-translation",
      },
      { name: langPage.cardTitle, path: langPage.slug },
    ];
  }

  // 8. Dedicated Indian Document Guides (/documents/:slug)
  if (cleanPath.startsWith("/documents/")) {
    const docEntry = getDocumentByPath(cleanPath);
    if (docEntry) {
      return [
        { name: "Home", path: "/" },
        { name: docEntry.categoryLabel, path: "/document-route-finder" },
        { name: docEntry.shortChipLabel, path: docEntry.slug },
      ];
    }
  }

  // 9. Explore All Countries Directory (/countries)
  if (cleanPath === "/countries") {
    return [
      { name: "Home", path: "/" },
      { name: "Explore All Countries", path: "/countries" },
    ];
  }

  // 10. Country Detail Pages (/countries/:slug and /country/:slug)
  if (
    (cleanPath.startsWith("/countries/") && cleanPath !== "/countries") ||
    (cleanPath.startsWith("/country/") && cleanPath !== "/country")
  ) {
    const country = getCountryBySlug(cleanPath);
    if (country) {
      return [
        { name: "Home", path: "/" },
        { name: "Countries", path: "/countries" },
        {
          name: country.name,
          path: `/countries/${country.canonicalSlug}`,
        },
      ];
    }
  }

  // 11. Visa Checklist Directory & Individual Visa Checklists
  if (cleanPath === "/visa-checklist" || cleanPath === "/visa-checklists") {
    return [
      { name: "Home", path: "/" },
      { name: "Visa Checklist Directory", path: "/visa-checklist" },
    ];
  }

  const matchedVisaChecklist = getVisaChecklistByPath(cleanPath);
  if (matchedVisaChecklist) {
    return [
      { name: "Home", path: "/" },
      { name: "Visa Checklist", path: "/visa-checklist" },
      {
        name: `${matchedVisaChecklist.countryName} ${matchedVisaChecklist.visaTypeDisplay} Checklist`,
        path: matchedVisaChecklist.slug,
      },
    ];
  }

  // 12. Knowledge Centre / Blog Hub & Individual Articles
  if (cleanPath === "/blog") {
    return [
      { name: "Home", path: "/" },
      { name: "Knowledge Centre & Blog", path: "/blog" },
    ];
  }

  if (cleanPath.startsWith("/blog/")) {
    const postSlug = cleanPath.replace("/blog/", "");
    const posts: BlogPost[] =
      typeof window !== "undefined" ? getAllBlogPosts() : INITIAL_BLOG_POSTS;
    const matchedPost = posts.find((p) => p.slug === postSlug);
    if (matchedPost) {
      return [
        { name: "Home", path: "/" },
        { name: "Knowledge Centre", path: "/blog" },
        { name: matchedPost.title, path: `/blog/${matchedPost.slug}` },
      ];
    }
  }

  // 13. Track, Verify & Interactive Route Finder Pages
  if (cleanPath === "/track-and-verify") {
    return [
      { name: "Home", path: "/" },
      { name: "Track & Verify", path: "/track-and-verify" },
    ];
  }

  if (cleanPath === "/document-route-finder" || cleanPath === "/route-finder") {
    return [
      { name: "Home", path: "/" },
      { name: "Document Route Finder", path: "/document-route-finder" },
    ];
  }

  if (
    cleanPath === "/track-document" ||
    cleanPath === "/track" ||
    cleanPath === "/track-order" ||
    cleanPath === "/verify-document"
  ) {
    return [
      { name: "Home", path: "/" },
      { name: "Track & Verify", path: "/track-and-verify" },
      { name: "Fatima Global Order Tracking", path: "/track-document" },
    ];
  }

  if (cleanPath === "/verify/apostille-certificate") {
    return [
      { name: "Home", path: "/" },
      { name: "Track & Verify", path: "/track-and-verify" },
      {
        name: "Apostille Certificate Verification",
        path: "/verify/apostille-certificate",
      },
    ];
  }

  if (cleanPath === "/apostille-tracking") {
    return [
      { name: "Home", path: "/" },
      { name: "Track & Verify", path: "/track-and-verify" },
      { name: "Document Tracking & Verification", path: "/apostille-tracking" },
    ];
  }

  if (
    cleanPath === "/verify/uae-mofa-attestation" ||
    cleanPath === "/mofa-verification" ||
    cleanPath === "/mofa-tracking" ||
    cleanPath === "/verify-mofa" ||
    cleanPath === "/guides/mofa-verification"
  ) {
    return [
      { name: "Home", path: "/" },
      { name: "Track & Verify", path: "/track-and-verify" },
      {
        name: "UAE MOFA Attestation Verification",
        path: "/mofa-verification",
      },
    ];
  }

  // 14. Company & Trust Information Pages
  if (
    cleanPath === "/about-us" ||
    cleanPath === "/about" ||
    cleanPath === "/why-choose-us"
  ) {
    return [
      { name: "Home", path: "/" },
      { name: "About Us & Why Choose Us", path: "/about-us" },
    ];
  }

  if (cleanPath === "/contact-us" || cleanPath === "/contact") {
    return [
      { name: "Home", path: "/" },
      { name: "Contact Us", path: "/contact-us" },
    ];
  }

  if (
    cleanPath === "/pricing" ||
    cleanPath === "/fees" ||
    cleanPath === "/attestation-charges" ||
    cleanPath === "/apostille-fees"
  ) {
    return [
      { name: "Home", path: "/" },
      { name: "Pricing & Fee Transparency", path: "/pricing" },
    ];
  }

  if (
    cleanPath === "/apostille-attestation-cost-calculator" ||
    cleanPath === "/cost-calculator" ||
    cleanPath === "/attestation-cost-calculator" ||
    cleanPath === "/apostille-cost-calculator" ||
    cleanPath === "/processing-time-calculator"
  ) {
    return [
      { name: "Home", path: "/" },
      { name: "Pricing & Fee Breakdown", path: "/pricing" },
      {
        name: "Cost & Time Calculator",
        path: "/apostille-attestation-cost-calculator",
      },
    ];
  }

  if (
    cleanPath === "/b2b-partners" ||
    cleanPath === "/b2b" ||
    cleanPath === "/corporate-partners" ||
    cleanPath === "/agency-partners"
  ) {
    return [
      { name: "Home", path: "/" },
      { name: "B2B & Agency Partners", path: "/b2b-partners" },
    ];
  }

  if (cleanPath === "/corporate-hr-services") {
    return [
      { name: "Home", path: "/" },
      { name: "Corporate & B2B HR Services", path: "/corporate-hr-services" },
    ];
  }

  if (cleanPath === "/book-pickup" || cleanPath === "/schedule-pickup") {
    return [
      { name: "Home", path: "/" },
      { name: "Schedule Doorstep Pickup", path: "/book-pickup" },
    ];
  }

  if (cleanPath === "/nri-services") {
    return [
      { name: "Home", path: "/" },
      { name: "NRI Document Services", path: "/nri-services" },
    ];
  }

  if (cleanPath === "/mea-embassy-holidays" || cleanPath === "/embassy-holidays") {
    return [
      { name: "Home", path: "/" },
      { name: "2026 MEA & Embassy Holidays", path: "/mea-embassy-holidays" },
    ];
  }

  if (cleanPath === "/downloads") {
    return [
      { name: "Home", path: "/" },
      { name: "Downloads, Forms & Templates", path: "/downloads" },
    ];
  }

  if (cleanPath === "/services/dataflow-wes-transcript-verification") {
    return [
      { name: "Home", path: "/" },
      { name: "Educational Services", path: "/services/degree-certificate-apostille" },
      {
        name: "DataFlow PSV & WES Transcripts",
        path: "/services/dataflow-wes-transcript-verification",
      },
    ];
  }

  if (cleanPath === "/services/affidavit-single-status-magistrate") {
    return [
      { name: "Home", path: "/" },
      { name: "Notary & SDM Services", path: "/services/notary-public" },
      {
        name: "Single Status & Magistrate Affidavits",
        path: "/services/affidavit-single-status-magistrate",
      },
    ];
  }

  if (cleanPath === "/services/saudi-visa-stamping-wakala") {
    return [
      { name: "Home", path: "/" },
      {
        name: "Saudi Arabia Attestation",
        path: "/countries/saudi-arabia-attestation",
      },
      {
        name: "Saudi Visa Stamping & Wakala",
        path: "/services/saudi-visa-stamping-wakala",
      },
    ];
  }

  if (cleanPath === "/careers") {
    return [
      { name: "Home", path: "/" },
      { name: "Careers", path: "/careers" },
    ];
  }

  if (cleanPath === "/faqs") {
    return [
      { name: "Home", path: "/" },
      { name: "FAQs", path: "/faqs" },
    ];
  }

  if (
    cleanPath === "/document-safety" ||
    cleanPath === "/services/document-safety"
  ) {
    return [
      { name: "Home", path: "/" },
      {
        name: "Document Safety & Security Protocol",
        path: "/document-safety",
      },
    ];
  }

  if (cleanPath === "/privacy-policy") {
    return [
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy-policy" },
    ];
  }

  if (cleanPath === "/terms-and-conditions") {
    return [
      { name: "Home", path: "/" },
      { name: "Terms & Conditions", path: "/terms-and-conditions" },
    ];
  }

  if (cleanPath === "/disclaimer") {
    return [
      { name: "Home", path: "/" },
      { name: "Regulatory Disclaimer", path: "/disclaimer" },
    ];
  }

  if (cleanPath === "/refund-policy") {
    return [
      { name: "Home", path: "/" },
      { name: "Refund & Cancellation Policy", path: "/refund-policy" },
    ];
  }

  // Unknown / 404 route
  return null;
}

/**
 * Convenience helper combining path resolution + Google `BreadcrumbList` JSON-LD generation.
 */
export function buildBreadcrumbListJsonLdForPath(
  rawPathname: string,
  customBaseUrl?: string
): BreadcrumbListJsonLd | null {
  const items = resolveBreadcrumbsForPath(rawPathname);
  if (!items || items.length < 2) return null;
  return buildBreadcrumbListJsonLd(items, customBaseUrl);
}

/**
 * Strips any `BreadcrumbList` node from `#fga-route-structured-data` whenever
 * the dedicated React `<BreadcrumbSchema />` script (`#fga-breadcrumb-schema`)
 * is active in the DOM. Guarantees strictly ONE `BreadcrumbList` per page.
 */
export function stripBreadcrumbFromRouteStructuredData(): void {
  if (typeof document === "undefined") return;

  const dedicatedScript = document.getElementById(BREADCRUMB_SCHEMA_SCRIPT_ID);
  if (!dedicatedScript) return;

  const routeScript = document.getElementById(
    ROUTE_SCHEMA_SCRIPT_ID
  ) as HTMLScriptElement | null;
  if (!routeScript || !routeScript.text) return;

  try {
    const parsed = JSON.parse(routeScript.text);
    if (Array.isArray(parsed)) {
      const filtered = parsed.filter(
        (node) =>
          !(
            node &&
            typeof node === "object" &&
            (node as Record<string, unknown>)["@type"] === "BreadcrumbList"
          )
      );
      if (filtered.length !== parsed.length) {
        routeScript.text = JSON.stringify(filtered);
      }
    } else if (
      parsed &&
      typeof parsed === "object" &&
      (parsed as Record<string, unknown>)["@type"] === "BreadcrumbList"
    ) {
      routeScript.remove();
    }
  } catch {
    // Ignore malformed JSON in route script
  }
}
