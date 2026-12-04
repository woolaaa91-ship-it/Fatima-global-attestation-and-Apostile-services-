/**
 * FATIMA GLOBAL ATTESTATION - Centralized Technical SEO & Structured Data Manager
 * Resolves unique titles, meta descriptions, canonical URLs, robots directives,
 * OpenGraph/Twitter tags, and Schema.org JSON-LD for every route.
 * Safe to import in both browser (React SPA) and Node.js (Express server.ts).
 */

import { BUSINESS_CONFIG } from "../config/business.ts";
import { SERVICES } from "../data/services.ts";
import {
  DEDICATED_SEO_PAGES,
  getDedicatedPageByPath,
  resolveLocationRoute,
} from "../data/dedicatedPages.ts";
import { getCountryBySlug, INDEXABLE_COUNTRIES } from "../data/countryDirectory.ts";
import { getCountryFaqs } from "../data/countryMasterProfiles.ts";
import { INITIAL_BLOG_POSTS, getAllBlogPosts, type BlogPost } from "../data/blog.ts";
import { GENERAL_FAQS } from "../data/faqs.ts";
import {
  ABOUT_COMPANY_FAQS,
  CONSULTANT_Q8_TRACKING_ID,
  LAMINATION_GUIDE_FAQS,
  VISA_HUB_FAQS,
} from "../data/consultantFaqs.ts";
import {
  buildFaqPageJsonLd,
  reconcileDynamicFaqSchema,
} from "./faqSchemaSync.ts";
import {
  buildBreadcrumbListJsonLd,
  stripBreadcrumbFromRouteStructuredData,
} from "./breadcrumbSchema.ts";
import {
  ALL_LANGUAGE_TRANSLATION_PAGES,
  getLanguageTranslationByPath,
} from "../data/languageTranslations.ts";
import {
  VISA_CHECKLIST_PAGES,
  getVisaChecklistByPath,
} from "../data/visaChecklists.ts";
import {
  DOCUMENT_OPTIONS,
  getDocumentByPath,
} from "../data/documentCatalog.ts";
import {
  PROBLEM_GUIDES,
  getProblemGuideByPath,
} from "../data/problemGuides.ts";
import {
  WHY_CHOOSE_US_META,
  WHY_CHOOSE_US_DIRECT_VERDICT,
  WHY_CHOOSE_US_COMPARISON_ROWS,
  REAL_APPLICANT_SCENARIOS,
  FOUNDER_COMPARISON_QUOTE,
  WHY_CHOOSE_US_FAQS,
} from "../data/whyChooseUsComparison.ts";
import {
  LEGAL_POLICY_LIST,
  resolveLegalPolicyByPath,
} from "../data/legalPolicies.ts";
import {
  PRICING_PAGE_META,
  FEE_TRANSPARENCY_ROWS,
  PRICING_FAQS,
} from "../data/pricingTransparency.ts";

import {
  DEFAULT_LAST_VERIFIED_DATE,
  PUBLIC_INDEXABLE_ROUTES,
  generateSitemapXml,
  getCanonicalBaseUrl,
} from "./generateSitemap.ts";

export {
  DEFAULT_LAST_VERIFIED_DATE,
  PUBLIC_INDEXABLE_ROUTES,
  generateSitemapXml,
  getCanonicalBaseUrl,
};

export const CONFIGURABLE_SITE_URL_PLACEHOLDER =
  "https://fatimaglobalattestation.com";

export interface RouteSEOMetadata {
  path: string;
  isFound: boolean;
  isIndexable: boolean;
  title: string;
  description: string;
  canonicalUrl: string;
  robots: "index, follow" | "noindex, nofollow";
  ogType: "website" | "article";
  ogImage: string;
  jsonLd: Record<string, unknown>[];
}



export function generateRobotsTxt(customBaseUrl?: string): string {
  const baseUrl = getCanonicalBaseUrl(customBaseUrl);
  const sharedDisallows = [
    "Disallow: /admin",
    "Disallow: /tracking-admin",
    "Disallow: /blog-manage",
    "Disallow: /knowledge-admin",
    "Disallow: /track-document?*",
    "Disallow: /track-order?*",
    "Disallow: /verify-document?*",
    "Disallow: /apostille-tracking?*",
    "Disallow: /track?*",
    "Disallow: /verify/apostille-certificate?*",
    "Disallow: /verify/uae-mofa-attestation?*",
    "Disallow: /mofa-verification?*",
    "Disallow: /mofa-tracking?*",
    "Disallow: /api/",
  ];

  return [
    "# robots.txt for FATIMA GLOBAL ATTESTATION",
    "User-agent: *",
    "Allow: /",
    "Allow: /llms.txt",
    "Allow: /llms-full.txt",
    ...sharedDisallows,
    "",
    "# Explicit AI Search & Discovery Crawler Access",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    ...sharedDisallows,
    "",
    "User-agent: ChatGPT-User",
    "Allow: /",
    ...sharedDisallows,
    "",
    "User-agent: GPTBot",
    "Allow: /",
    ...sharedDisallows,
    "",
    "User-agent: Google-Extended",
    "Allow: /",
    ...sharedDisallows,
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    ...sharedDisallows,
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    ...sharedDisallows,
    "",
    "User-agent: Bingbot",
    "Allow: /",
    ...sharedDisallows,
    "",
    "User-agent: Claude-SearchBot",
    "Allow: /",
    ...sharedDisallows,
    "",
    "User-agent: DuckAssistBot",
    "Allow: /",
    ...sharedDisallows,
    "",
    "User-agent: Applebot-Extended",
    "Allow: /",
    ...sharedDisallows,
    "",
    `# AI Discovery Directory: ${baseUrl}/llms.txt`,
    `Sitemap: ${baseUrl}/sitemap.xml`,
    "",
  ].join("\n");
}



export function generateLlmsTxt(customBaseUrl?: string): string {
  const baseUrl = getCanonicalBaseUrl(customBaseUrl);
  return [
    "# Fatima Global Attestation",
    "",
    "> Independent private documentation consultancy in New Delhi assisting applicants across India and worldwide (NRIs) with Indian document MEA Hague Apostille, State HRD & Delhi SDM authentication, e-Sanad digital verification assistance, Chamber of Commerce commercial endorsement, Foreign Embassy Legalization, MOFA attestation coordination, certified translation in 26+ languages, safe back-window preparation for laminated certificates, and Saudi Arabia Death Claim (Warisa & Wakala) paperwork.",
    "",
    "## Verified Entity & Contact Details",
    `- Brand Name: Fatima Global Attestation`,
    `- Founder & Supervision: ${BUSINESS_CONFIG.founderName} (${BUSINESS_CONFIG.founderTitle}, New Delhi)`,
    `- Office Address: ${BUSINESS_CONFIG.address}`,
    `- Phone / WhatsApp: ${BUSINESS_CONFIG.displayPhone}`,
    `- Email: ${BUSINESS_CONFIG.email}`,
    `- Working Hours: ${BUSINESS_CONFIG.businessHours} (${BUSINESS_CONFIG.sundayHours})`,
    `- Disclaimer: Independent private assistance agency; not a government department, ministry, or foreign embassy.`,
    "",
    "## Key Factual Rules (India)",
    "- Official MEA Government Fees: Hague Apostille is INR 50 per document; MEA Normal Attestation is INR 0 (Gratis). Authorized MEA outsourcing center charges (~INR 84-90/doc + ~INR 3/page scan), State HRD/SDM, embassy, translation, and courier fees apply separately.",
    "- Direct Individual Submission: Per Ministry of External Affairs (MEA) guidelines, individuals cannot submit documents directly at MEA counters; submissions go through authorized channels/agencies.",
    "- Hague Convention Countries (120+): Includes Canada (since Jan 11, 2024), Vietnam (since Sept 11, 2026), USA, UK, Italy, France, Spain, Netherlands, Portugal, Poland, Austria, Australia, New Zealand, Oman, Bahrain, Israel, Japan, Ireland, and South Korea — require Indian MEA QR Apostille.",
    "- Saudi Arabia Special Rule: Although Saudi Arabia joined the Hague Apostille Convention in December 2022, India and Saudi Arabia do NOT have a bilateral Apostille agreement. Indian MEA Apostille is NOT accepted for Saudi Arabia; all Indian documents follow the mandatory 5-step Embassy Legalization route: State HRD (no SDM for degrees) -> MEA Normal Attestation -> Saudi Cultural Attaché -> Royal Saudi Embassy (New Delhi) -> Saudi MOFA (SAR 30).",
    "- Non-Hague Countries & Bilateral Exceptions: Includes UAE (AED 150 personal/edu & eDAS invoices/COO; AED 2,000 general commercial), Qatar (QAR 100-150 MOFA), Kuwait (KWD 5-20 MOFA), Mainland China (India HCCH Art. 12 objection Sept 2023; CVASC New Delhi fees INR 4,092 Civil / INR 8,071 Commercial; no China MOFA needed), Egypt, Thailand, and Taiwan — require State HRD/SDM/Chamber, MEA Normal Attestation (INR 0 govt fee), and Embassy Legalization.",
    "- Germany Exception (HCCH Article 12 Objection & 2000 Legalization Suspension): Germany objects to Indian Apostilles (active since Apr 2005) AND German Missions suspended routine consular legalization in 2000. Students require APS India (INR 18,000); Blue Card/Work relies on Anabin H+ / ZAB (EUR 208); Civil records use Standesamt Amtshilfe (Urkundenüberprüfung); POAs require direct Consular Signature Certification.",
    "- Laminated Certificates: MEA and Embassies reject stamps over plastic lamination film. Our New Delhi desk performs controlled back-window preparation without touching front ink or holograms.",
    "",
    "## Core Service Pathways",
    `- [Homepage & Interactive Route Finder](${baseUrl}/): Find the exact authentication chain by document type and destination country.`,
    `- [Apostille Services in India](${baseUrl}/services/apostille): MEA Hague QR Apostille for educational, personal, and commercial documents.`,
    `- [Degree & Educational Certificate Apostille](${baseUrl}/services/degree-certificate-apostille): State HRD vs. Delhi SDM routes for Degrees, Diplomas, Marksheets, and Nursing/MBBS certificates.`,
    `- [State HRD & Home Department Attestation](${baseUrl}/services/state-hrd-home-department-attestation): Issuing-state HRD and Home Dept/GAD pre-authentication routes across Indian states.`,
    `- [Personal Document Attestation & Apostille](${baseUrl}/personal-document-attestation): Birth, Marriage, Police Clearance Certificate (PCC), Single Status, Death Certificate, and POA.`,
    `- [Commercial Document Attestation](${baseUrl}/services/commercial-document-attestation): Chamber of Commerce + MEA Apostille/Attestation for POA, Invoices, COO, and Incorporation docs.`,
    `- [Embassy Legalization Services](${baseUrl}/services/embassy-legalization): Consular legalization in New Delhi for UAE, Saudi Arabia, Qatar, Kuwait, China, Egypt, Thailand, and other non-Hague nations.`,
    `- [MOFA Attestation Services](${baseUrl}/services/mofa-attestation): Destination Ministry of Foreign Affairs attestation coordination for UAE, Saudi, Qatar, Kuwait, and Bahrain.`,
    `- [Document Translation Services (26+ Languages)](${baseUrl}/services/document-translation): Certified & sworn translations in Arabic, German, Italian, French, Spanish, Portuguese, Dutch, and 12 Indian regional languages.`,
    `- [Notary Public & SDM Attestation](${baseUrl}/services/notary-public): Notarial affidavits, One-and-the-Same Person affidavits, and Sub-Divisional Magistrate authentication.`,
    `- [Saudi Arabia Death Claim Assistance](${baseUrl}/services/saudi-arabia-death-claim): Compassionate Legal Heir (Warisa), Sharia POA (Wakala), GOSI & bank claim documentation help.`,
    "",
    "## Verification, Guides & Directories",
    `- [Track & Verify Documents Hub](${baseUrl}/track-and-verify): Choose between Fatima Global order tracking, Indian MEA Apostille verification guidance, and UAE MOFA attestation verification.`,
    `- [Fatima Global Order Tracking | Document Verification Status](${baseUrl}/track-document): Enter your FGA Tracking ID (e.g., FGA-2026-1234) to check live order status for MEA Apostille, State HRD, Delhi SDM, Embassy Legalization, and MOFA processing.`,
    `- [Apostille Certificate Verification Guide](${baseUrl}/verify/apostille-certificate): Step-by-step Indian MEA Apostille sticker reading and official e-Sanad verification guide covering e-Register (esanad.nic.in/eregister) and Check Status (esanad.nic.in/checkStatus).`,
    `- [UAE MOFA Verification Guide](${baseUrl}/mofa-verification): Step-by-step guide to verify UAE MOFA attested documents on verify.mofa.gov.ae, inspect verification details, and download the verified PDF.`,
    `- [Document Tracking & Legacy e-Sanad Portal](${baseUrl}/apostille-tracking): Track FGA orders online and view e-Sanad verification steps.`,
    `- [e-Sanad Paper Documents & Status Guide](${baseUrl}/guides/e-sanad): Step-by-step e-Sanad Document ID check guide.`,
    `- [Common Document Attestation Problems & Solutions](${baseUrl}/guides/documentation-problems-solutions): Fact-checked solutions for Apostille country validity (Germany, China, Hague), Name/DOB mismatch, Original vs. Photocopy rules, Translation before/after Apostille sequence, PCC rejection/6-month expiry, POA format rules, e-Sanad errors, rejection prevention, itemized fees, and fake agent verification.`,
    ...PROBLEM_GUIDES.map(
      (g) =>
        `- [${g.h1}](${baseUrl}${g.slug}): ${g.metaDescription}`
    ),
    `- [Safe Lamination Removal Guide](${baseUrl}/guides/remove-lamination): Before-and-after proof of safe back-window delamination in New Delhi.`,
    `- [Document Safety & Originals Custody Protocol](${baseUrl}/document-safety): CCTV unboxing, acid-free sleeves, and vault custody rules.`,
    `- [Interactive Document Route Finder](${baseUrl}/document-route-finder): Instantly find the exact authentication sequence by document type and destination country.`,
    `- [Explore All Countries (A-Z)](${baseUrl}/countries): Country-specific rules for 100+ Hague and Non-Hague destinations.`,
    `- [Visa Document Checklists (64 Countries)](${baseUrl}/visa-checklist): Student and Work Visa checklists tailored for Indian applicants.`,
    `- [Transparent Attestation & Apostille Fee Matrix (Pricing)](${baseUrl}/pricing): 4-layer itemized breakdown separating Official Government Fees (MEA Apostille ₹50 / MEA Normal ₹0), University/HRD Verification Fees, Embassy/MOFA Fees, and Fatima Global Service Fees.`,
    `- [Why Choose Fatima Global vs. Authorized Submission Counters](${baseUrl}/why-choose-us): ${WHY_CHOOSE_US_DIRECT_VERDICT.summary}`,
    `- [Knowledge Centre & Legalization Guides](${baseUrl}/blog): In-depth procedural articles and treaty updates.`,
    `- [About Us](${baseUrl}/about-us) | [Contact Us](${baseUrl}/contact-us) | [FAQs](${baseUrl}/faqs)`,
    `- [Privacy Policy](${baseUrl}/privacy-policy) | [Terms & Conditions](${baseUrl}/terms-and-conditions) | [Regulatory Disclaimer](${baseUrl}/disclaimer) | [Refund Policy](${baseUrl}/refund-policy)`,
    "",
    `## Extended Machine Directory`,
    `- [Full Index of Documents, Languages & States](${baseUrl}/llms-full.txt)`,
    `- [XML Sitemap](${baseUrl}/sitemap.xml)`,
    "",
  ].join("\n");
}

export function generateLlmsFullTxt(customBaseUrl?: string): string {
  const baseUrl = getCanonicalBaseUrl(customBaseUrl);
  const serviceLines = DEDICATED_SEO_PAGES.map(
    (p) => `- [${p.h1}](${baseUrl}${p.slug}): ${p.metaDescription}`
  );
  const docLines = DOCUMENT_OPTIONS.map(
    (d) => `- [${d.name}](${baseUrl}${d.slug}) (${d.categoryLabel}): ${d.metaDescription}`
  );
  const langLines = ALL_LANGUAGE_TRANSLATION_PAGES.map(
    (l) => `- [${l.cardTitle}](${baseUrl}${l.slug}): ${l.metaDescription}`
  );
  const countryLines = INDEXABLE_COUNTRIES.map(
    (c) =>
      `- [${c.name} (${c.isApostilleMember ? "Hague Apostille" : "Embassy Legalization"})](${baseUrl}/countries/${c.canonicalSlug}): ${c.metaDescription}`
  );
  const blogLines = INITIAL_BLOG_POSTS.map(
    (b) => `- [${b.title}](${baseUrl}/blog/${b.slug}) (${b.category}): ${b.metaDescription}`
  );
  return [
    generateLlmsTxt(customBaseUrl),
    "## Knowledge Centre & Procedural Guides (12 Articles)",
    ...blogLines,
    "",
    "## Complete Directory of Dedicated Authority & Location Pages",
    ...serviceLines,
    "",
    "## Complete Directory of Dedicated Indian Document Guides (69 Documents)",
    ...docLines,
    "",
    "## Certified Translation Languages (26 Languages)",
    ...langLines,
    "",
    "## Indexable Country Legalization Guides",
    ...countryLines,
    "",
  ].join("\n");
}

function buildOrganizationSchema(baseUrl: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${baseUrl}/#organization`,
    name: "Fatima Global Attestation",
    alternateName: BUSINESS_CONFIG.name,
    founder: {
      "@type": "Person",
      "@id": `${baseUrl}/#founder-azad-k`,
      name: BUSINESS_CONFIG.founderName,
      jobTitle: BUSINESS_CONFIG.founderTitle,
      url: `${baseUrl}/about-us`,
    },
    description:
      "Independent private documentation consultancy in New Delhi providing assistance with Indian document apostille, MEA attestation, State HRD & Delhi SDM authentication, e-Sanad verification, Chamber of Commerce endorsement, certified translation, embassy legalization, and Saudi Arabia death claim documentation guidance.",
    url: `${baseUrl}/`,
    logo: `${baseUrl}/logo.svg`,
    image: `${baseUrl}/og-share-card.jpg`,
    telephone: BUSINESS_CONFIG.displayPhone,
    email: BUSINESS_CONFIG.email,
    priceRange: "$$",
    hasMap:
      "https://www.google.com/maps/search/?api=1&query=147+Ground+Floor+Pocket+5+DDA+Flats+Mayur+Vihar+Phase+1+New+Delhi+110091",
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.6061,
      longitude: 77.2946,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110091",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "18:30",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS_CONFIG.displayPhone,
      contactType: "customer service",
      areaServed: ["IN", "AE", "SA", "GB", "US", "DE", "IT", "QA", "KW", "OM"],
      availableLanguage: ["English", "Hindi", "Urdu", "Arabic"],
    },
    areaServed: [
      "India",
      "New Delhi",
      "UAE",
      "Saudi Arabia",
      "Qatar",
      "Kuwait",
      "Oman",
      "Bahrain",
      "Germany",
      "Italy",
      "France",
      "Spain",
      "Netherlands",
      "Poland",
      "UK",
      "USA",
      "Canada",
      "Australia",
    ],
    knowsAbout: [
      "MEA Hague Apostille for Indian Documents",
      "Embassy Attestation and Legalization in New Delhi",
      "State HRD and Delhi SDM Authentication",
      "e-Sanad Digital Document Verification",
      "Chamber of Commerce Commercial Document Endorsement",
      "Certified Multilingual Document Translation",
      "Germany Article 12 HCCH Objection and APS India Verification Rules",
      "UAE, Qatar, Kuwait, China, and Egypt Non-Hague Legalization",
      "Saudi Arabia Death Claim (Warisa and Wakala) Documentation Guidance",
      "Safe Back-Window Preparation for Laminated Original Certificates",
    ],
    serviceType: [
      "SDM + Apostille Services",
      "Apostille Services in India",
      "e-Sanad (Paper Documents) Assistance",
      "SDM + MEA Attestation",
      "Chamber of Commerce + Apostille",
      "Chamber of Commerce + MEA Attestation",
      "Document Translation Services",
      "Embassy Legalization Services",
      "Saudi Arabia Death Claim Assistance",
      "Educational Document Attestation",
      "Personal Document Attestation",
      "UAE Embassy Attestation Services",
      "Saudi Arabia Document Attestation & MOFA Legalization",
    ],
    slogan: BUSINESS_CONFIG.tagline,
  };
}

function buildFounderPersonSchema(baseUrl: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#founder-azad-k`,
    name: BUSINESS_CONFIG.founderName,
    jobTitle: BUSINESS_CONFIG.founderTitle,
    description:
      "Founder of Fatima Global Attestation in New Delhi, supervising MEA Hague Apostille, State HRD, Delhi SDM, laminated certificate preparation, and embassy legalization workflows.",
    url: `${baseUrl}/about-us`,
    worksFor: {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "Fatima Global Attestation",
      url: `${baseUrl}/`,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110091",
      addressCountry: "IN",
    },
  };
}

function buildBreadcrumbSchema(
  baseUrl: string,
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return (
    (buildBreadcrumbListJsonLd(items, baseUrl) as unknown as Record<
      string,
      unknown
    >) || {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        item: item.path === "/" ? baseUrl : `${baseUrl}${item.path}`,
      })),
    }
  );
}

function buildFaqSchema(
  faqs: { question: string; answer: string }[],
  pageUrl?: string,
  faqTitle?: string
): Record<string, unknown> {
  return (
    buildFaqPageJsonLd(faqs, {
      pageUrl,
      title: faqTitle,
    }) || {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      ...(pageUrl ? { "@id": `${pageUrl}#faqpage`, url: pageUrl } : {}),
      ...(faqTitle ? { name: faqTitle } : {}),
      mainEntity: [],
    }
  );
}



export function buildContentTrustMetadata(
  baseUrl: string,
  options?: {
    authorName?: string;
    authorRole?: string;
    lastVerified?: string;
    officialCitations?: string[];
  }
): Record<string, unknown> {
  const verifiedDate = options?.lastVerified || DEFAULT_LAST_VERIFIED_DATE;
  const citations = options?.officialCitations || [
    "https://www.mea.gov.in/apostille-and-attestation.htm",
    "https://esanad.nic.in",
    "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
  ];

  return {
    author: {
      "@type": "Person",
      "@id": `${baseUrl}/#founder-azad-k`,
      name: options?.authorName || BUSINESS_CONFIG.founderName,
      jobTitle: options?.authorRole || BUSINESS_CONFIG.founderTitle,
      url: `${baseUrl}/about-us`,
    },
    reviewedBy: {
      "@type": "Person",
      "@id": `${baseUrl}/#founder-azad-k`,
      name: BUSINESS_CONFIG.founderName,
      jobTitle: BUSINESS_CONFIG.founderTitle,
      url: `${baseUrl}/about-us`,
    },
    dateModified: verifiedDate,
    lastReviewed: verifiedDate,
    lastVerified: verifiedDate,
    citation: citations,
  };
}

function buildTrustWebPageSchema(
  baseUrl: string,
  pageUrl: string,
  name: string,
  description: string,
  options?: {
    pageType?: "WebPage" | "TechArticle" | "CollectionPage";
    authorName?: string;
    authorRole?: string;
    lastVerified?: string;
    officialCitations?: string[];
  }
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": options?.pageType || "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name,
    headline: name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${baseUrl}/#website` },
    publisher: buildOrganizationSchema(baseUrl),
    ...buildContentTrustMetadata(baseUrl, options),
  };
}

export function resolveRouteSEO(
  rawPathname: string,
  customBaseUrl?: string
): RouteSEOMetadata {
  const baseUrl = getCanonicalBaseUrl(customBaseUrl);
  const [pathOnly, queryPart] = (rawPathname || "/").split("?");
  const hasCustomerQueryParams = Boolean(queryPart && queryPart.trim().length > 0);
  const cleanPath =
    !pathOnly || pathOnly === "/"
      ? "/"
      : pathOnly.replace(/\/+$/, "") || "/";

  const defaultImage = `${baseUrl}/og-share-card.jpg`;

  // 1. Homepage ("/")
  if (cleanPath === "/") {
    return {
      path: "/",
      isFound: true,
      isIndexable: true,
      title:
        "Attestation & Apostille Services India | Fatima Global",
      description:
        "Get guidance for apostille, document attestation, embassy legalization and document translation in India. Explore your document process or request an enquiry.",
      canonicalUrl: `${baseUrl}/`,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        buildOrganizationSchema(baseUrl),
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${baseUrl}/#website`,
          url: `${baseUrl}/`,
          name: "Fatima Global Attestation",
          publisher: { "@id": `${baseUrl}/#organization` },
          potentialAction: {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: `${baseUrl}/countries?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
          },
        },
        buildFaqSchema(
          GENERAL_FAQS,
          `${baseUrl}/`,
          "Frequently Asked Questions — Fatima Global Attestation"
        ),
      ],
    };
  }

  // 1B. Dedicated Master Architecture SEO Pages (/services/*, /countries/*, /guides/*, /locations/*)
  // Checked BEFORE generic SERVICES so alias routes (e.g., /apostille-services-india,
  // /educational-document-attestation, /chamber-of-commerce-apostille, /uae-attestation-services,
  // /saudi-arabia-attestation-services, /services/translation) resolve cleanly.
  const dedicatedLookupPath =
    cleanPath === "/services/translation"
      ? "/services/document-translation"
      : cleanPath;
  const dedicatedPage = getDedicatedPageByPath(dedicatedLookupPath);
  if (dedicatedPage) {
    const isSelfCanonicalServicePath = cleanPath === dedicatedPage.slug;
    const canonicalDedicatedUrl = `${baseUrl}${dedicatedPage.slug}`;
    const serviceSchemaName =
      dedicatedPage.slug === "/services/apostille"
        ? "MEA Apostille"
        : dedicatedPage.slug === "/services/document-translation"
        ? "Certified Translation"
        : dedicatedPage.h1;
    const serviceSchemaType =
      dedicatedPage.slug === "/services/apostille"
        ? "MEA Apostille"
        : dedicatedPage.slug === "/services/document-translation"
        ? "Certified Translation"
        : dedicatedPage.h1;
    return {
      path: isSelfCanonicalServicePath ? cleanPath : dedicatedPage.slug,
      isFound: true,
      isIndexable: true,
      title: dedicatedPage.seoTitle,
      description: dedicatedPage.metaDescription,
      canonicalUrl: canonicalDedicatedUrl,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        buildTrustWebPageSchema(
          baseUrl,
          canonicalDedicatedUrl,
          dedicatedPage.h1,
          dedicatedPage.metaDescription,
          {
            pageType: dedicatedPage.slug.startsWith("/guides/")
              ? "TechArticle"
              : "WebPage",
            lastVerified:
              dedicatedPage.slug === "/countries/uae-mofa-attestation" ||
              dedicatedPage.slug === "/countries/saudi-arabia-attestation"
                ? "2026-11-19"
                : DEFAULT_LAST_VERIFIED_DATE,
            ...(dedicatedPage.officialLinks &&
            dedicatedPage.officialLinks.length > 0
              ? {
                  officialCitations: dedicatedPage.officialLinks.map(
                    (l) => l.url
                  ),
                }
              : {}),
          }
        ),
        {
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${canonicalDedicatedUrl}#service`,
          name: serviceSchemaName,
          serviceType: serviceSchemaType,
          description: dedicatedPage.metaDescription,
          url: canonicalDedicatedUrl,
          provider: buildOrganizationSchema(baseUrl),
          ...buildContentTrustMetadata(baseUrl, {
            lastVerified:
              dedicatedPage.slug === "/countries/uae-mofa-attestation" ||
              dedicatedPage.slug === "/countries/saudi-arabia-attestation"
                ? "2026-11-19"
                : DEFAULT_LAST_VERIFIED_DATE,
            ...(dedicatedPage.officialLinks &&
            dedicatedPage.officialLinks.length > 0
              ? {
                  officialCitations: dedicatedPage.officialLinks.map(
                    (l) => l.url
                  ),
                }
              : {}),
          }),
          areaServed: [
            { "@type": "Country", name: "India" },
            { "@type": "City", name: "New Delhi" },
            { "@type": "City", name: "Mumbai" },
            { "@type": "City", name: "Bengaluru" },
            { "@type": "City", name: "Hyderabad" },
            { "@type": "City", name: "Chennai" },
            { "@type": "City", name: "Kochi" },
            { "@type": "City", name: "Pune" },
            { "@type": "City", name: "Ahmedabad" },
            { "@type": "City", name: "Kolkata" },
            { "@type": "City", name: "Chandigarh" },
            { "@type": "City", name: "Lucknow" },
          ],
          ...(dedicatedPage.slug === "/services/document-translation"
            ? {
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "Professional Language Translation Services in India — Fatima Global Attestation",
                  itemListElement: [
                    {
                      "@type": "OfferCatalog",
                      name: "International Language Translation Services",
                      itemListElement: ALL_LANGUAGE_TRANSLATION_PAGES.filter(
                        (p) => p.category === "international"
                      ).map((lang) => ({
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: lang.cardTitle,
                          url: `${baseUrl}${lang.slug}`,
                        },
                      })),
                    },
                    {
                      "@type": "OfferCatalog",
                      name: "Indian Regional Language to English Translation Services",
                      itemListElement: ALL_LANGUAGE_TRANSLATION_PAGES.filter(
                        (p) => p.category === "regional-to-english"
                      ).map((lang) => ({
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: lang.cardTitle,
                          url: `${baseUrl}${lang.slug}`,
                        },
                      })),
                    },
                  ],
                },
              }
            : {}),
          ...(dedicatedPage.slug === "/services/apostille"
            ? {
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "Document-Wise MEA Apostille Services in India — Fatima Global Attestation",
                  itemListElement: [
                    {
                      "@type": "OfferCatalog",
                      name: "Educational Documents Apostille (Academic)",
                      itemListElement: [
                        "Degrees, Certificates and Diplomas",
                        "Academic Transcripts and Mark Sheets",
                        "School Leaving Certificates (SSC / HSC)",
                        "Professional Qualification Certificates",
                        "Migration and Provisional Certificates",
                      ].map((docName) => ({
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: `${docName} MEA Apostille`,
                        },
                      })),
                    },
                    {
                      "@type": "OfferCatalog",
                      name: "Personal Documents Apostille",
                      itemListElement: [
                        "Birth and Marriage Certificates",
                        "Death Certificates",
                        "Affidavits and Statutory Declarations",
                        "Experience Letters and Salary Certificates",
                        "Police Clearance Certificates (PCC)",
                        "No Objection Certificates (NOC)",
                      ].map((docName) => ({
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: `${docName} MEA Apostille`,
                        },
                      })),
                    },
                    {
                      "@type": "OfferCatalog",
                      name: "Commercial Documents Apostille",
                      itemListElement: [
                        "Power of Attorney (PoA)",
                        "Certificate of Origin and Commercial Invoices",
                        "Company Incorporation Documents",
                        "Export and Trade Certificates",
                        "Memorandum and Articles of Association",
                      ].map((docName) => ({
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: `${docName} MEA Apostille`,
                        },
                      })),
                    },
                  ],
                },
              }
            : {}),
          ...(dedicatedPage.slug === "/services/saudi-arabia-death-claim"
            ? {
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "Saudi Arabia Death Claim, Warisana & Wakala Attestation Services",
                  itemListElement: [
                    {
                      name: "Legal Heir Certificate (Warisana) Arabic Translation & Saudi Embassy Attestation",
                      url: `${baseUrl}/documents/legal-heir-certificate-lhc-apostille`,
                    },
                    {
                      name: "Sharia Power of Attorney (Wakala) for Saudi Death Claim & Embassy Legalization",
                      url: `${baseUrl}/documents/wakala-power-of-attorney-saudi-arabia`,
                    },
                    {
                      name: "Guardianship Certificate (Walayatnama) Translation & Legalization",
                      url: `${baseUrl}/services/saudi-arabia-death-claim`,
                    },
                    {
                      name: "Indian & Saudi Death Certificate Translation & Legalization",
                      url: `${baseUrl}/documents/indian-death-certificate-apostille`,
                    },
                    {
                      name: "GOSI & Legal Heirs Bank Details (SWIFT/IFSC) Verification Letter Attestation",
                      url: `${baseUrl}/documents/bank-account-details-legal-heirs-apostille`,
                    },
                  ].map((item) => ({
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: item.name,
                      url: item.url,
                    },
                  })),
                },
              }
            : {}),
        },
        ...(dedicatedPage.slug === "/locations/delhi"
          ? [
              {
                "@context": "https://schema.org",
                "@type": ["LocalBusiness", "ProfessionalService"],
                "@id": `${baseUrl}/locations/delhi#localbusiness`,
                name: "Fatima Global Attestation — New Delhi Coordination Desk",
                url: `${baseUrl}/locations/delhi`,
                image: defaultImage,
                telephone: BUSINESS_CONFIG.telPhone,
                email: BUSINESS_CONFIG.email,
                priceRange: "₹₹",
                description:
                  "SDM Attestation, MEA Apostille, Delhi HRD & Embassy Legalization in New Delhi. Serving North Delhi, Bawana, Mayur Vihar, East Delhi & Delhi NCR via our single verified Mayur Vihar Phase 1 desk and insured courier pickup.",
                address: {
                  "@type": "PostalAddress",
                  streetAddress:
                    "147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1",
                  addressLocality: "New Delhi",
                  addressRegion: "Delhi",
                  postalCode: "110091",
                  addressCountry: "IN",
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: 28.6091,
                  longitude: 77.2946,
                },
                openingHoursSpecification: [
                  {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: [
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday",
                    ],
                    opens: "09:30",
                    closes: "18:30",
                  },
                ],
                areaServed: [
                  { "@type": "Place", name: "North Delhi" },
                  { "@type": "Place", name: "Bawana" },
                  { "@type": "Place", name: "Mayur Vihar" },
                  { "@type": "AdministrativeArea", name: "East Delhi" },
                  { "@type": "AdministrativeArea", name: "Delhi NCR" },
                ],
              },
            ]
          : []),
        ...(dedicatedPage.slug === "/services/apostille"
          ? [
              {
                "@context": "https://schema.org",
                "@type": "HowTo",
                name: "How to Get MEA Apostille on Documents in India",
                description:
                  "Step-by-step MEA Hague Apostille process in India for educational, personal, and commercial documents coordinated by Fatima Global Attestation.",
                ...buildContentTrustMetadata(baseUrl, {
                  lastVerified: DEFAULT_LAST_VERIFIED_DATE,
                }),
                step: [
                  {
                    "@type": "HowToStep",
                    position: 1,
                    name: "Document Verification",
                    text: "Pre-submission scan review to verify seal clarity and determine whether State HRD, SDM, Home Department, or Chamber of Commerce authentication is required.",
                  },
                  {
                    "@type": "HowToStep",
                    position: 2,
                    name: "State Authentication",
                    text: "Submission to Notary, Sub-Divisional Magistrate (SDM), State HRD, or Chamber of Commerce based on the document category and destination country.",
                  },
                  {
                    "@type": "HowToStep",
                    position: 3,
                    name: "MEA Apostille Sticker Application",
                    text: "Submission via authorized channels or e-Sanad to the Ministry of External Affairs (MEA) in New Delhi for the official Hague Convention Apostille sticker with QR and unique serial number.",
                  },
                  {
                    "@type": "HowToStep",
                    position: 4,
                    name: "Secure Tracked Delivery",
                    text: "Tamper-proof insured courier dispatch across all Indian states or international DHL delivery for NRIs abroad.",
                  },
                ],
              },
            ]
          : []),
        ...(dedicatedPage.slug === "/countries/uae-mofa-attestation"
          ? [
              {
                "@context": "https://schema.org",
                "@type": "HowTo",
                name: "How to Get UAE Embassy & MOFA Attestation on Indian Documents",
                description:
                  "Official 4-step document attestation route from India for the United Arab Emirates (Non-Hague country): State HRD/SDM or Chamber, MEA Normal Attestation (₹0 govt fee), UAE Embassy New Delhi, and UAE MOFA ratification.",
                ...buildContentTrustMetadata(baseUrl, {
                  lastVerified: "2026-11-19",
                  officialCitations: [
                    "https://verify.mofa.gov.ae",
                    "https://esanad.nic.in/checkStatus",
                    "https://www.mea.gov.in/apostille.htm",
                  ],
                }),
                step: [
                  {
                    "@type": "HowToStep",
                    position: 1,
                    name: "Indian State Verification (State HRD / Delhi SDM / Chamber)",
                    text: "Educational degrees undergo State HRD (mandatory for UAE MOE Equivalency & Golden Visa) or Delhi SDM verification; personal certificates require Notary + SDM or State Home Department; commercial invoices require Chamber of Commerce.",
                  },
                  {
                    "@type": "HowToStep",
                    position: 2,
                    name: "MEA Normal Attestation (New Delhi)",
                    text: "Submission to the Ministry of External Affairs (MEA) in New Delhi for Normal Attestation (₹0 statutory government fee; authorized MEA outsourcing center fee ~₹84–₹90/doc applies — UAE does not accept Hague Apostille).",
                  },
                  {
                    "@type": "HowToStep",
                    position: 3,
                    name: "UAE Embassy Attestation (New Delhi)",
                    text: "Consular stamping at the Embassy of the United Arab Emirates in New Delhi after MEA verification (AED 150 Personal/Educational & eDAS Commercial Invoices/COO; AED 2,000 General Commercial).",
                  },
                  {
                    "@type": "HowToStep",
                    position: 4,
                    name: "UAE MOFA Ratification & Optional Arabic Translation",
                    text: "Final Ministry of Foreign Affairs (MOFA) attestation inside the UAE (AED 150 Personal/Educational & eDAS Commercial Invoices/COO; AED 2,000 General Commercial), verifiable online at verify.mofa.gov.ae, plus certified Arabic translation for marriage/birth family visa files.",
                  },
                ],
              },
            ]
          : []),
        ...(dedicatedPage.slug === "/countries/saudi-arabia-attestation"
          ? [
              {
                "@context": "https://schema.org",
                "@type": "HowTo",
                name: "How to Get Saudi Arabia Document Attestation from India (5-Step Official Route)",
                description:
                  "Complete 5-step Saudi Arabia attestation route for Indian documents (Indian MEA Apostille is NOT accepted): State HRD, MEA Normal Attestation (₹0 govt fee), Saudi Cultural Attaché, Royal Saudi Embassy New Delhi, and Saudi MOFA (SAR 30).",
                ...buildContentTrustMetadata(baseUrl, {
                  lastVerified: "2026-11-19",
                  officialCitations: [
                    "https://www.mofa.gov.sa/en",
                    "https://esanad.nic.in/checkStatus",
                    "https://www.mea.gov.in/apostille.htm",
                  ],
                }),
                step: [
                  {
                    "@type": "HowToStep",
                    position: 1,
                    name: "State HRD Verification (No SDM for Degrees)",
                    text: "Mandatory State HRD authentication from your university's state for regular full-time educational degrees (SDM is not accepted; State Home Department for personal certificates; Chamber of Commerce for commercial files).",
                  },
                  {
                    "@type": "HowToStep",
                    position: 2,
                    name: "MEA Normal Attestation (New Delhi)",
                    text: "Official Normal Attestation stamp from the Ministry of External Affairs, New Delhi (₹0 statutory government fee; authorized MEA outsourcing center fee ~₹84–₹90/doc applies — NOT a Hague Apostille sticker).",
                  },
                  {
                    "@type": "HowToStep",
                    position: 3,
                    name: "Saudi Cultural Attaché Verification",
                    text: "Mandatory verification by the Saudi Cultural Attaché in New Delhi confirming the degree is regular and full-time (distance/online degrees are generally rejected).",
                  },
                  {
                    "@type": "HowToStep",
                    position: 4,
                    name: "Royal Embassy of Saudi Arabia Legalization (New Delhi)",
                    text: "Consular legalization stamp by the Royal Embassy of Saudi Arabia in New Delhi (Indian-side chain takes 3–5 weeks).",
                  },
                  {
                    "@type": "HowToStep",
                    position: 5,
                    name: "Saudi MOFA Ratification",
                    text: "Final ratification by the Ministry of Foreign Affairs inside Saudi Arabia (official fee SAR 30 per document, 5–10 working days), verifiable on mofa.gov.sa.",
                  },
                ],
              },
            ]
          : []),
        ...(dedicatedPage.slug === "/guides/e-sanad"
          ? [
              {
                "@context": "https://schema.org",
                "@type": "HowTo",
                name: "How to Check Your e-Sanad Status & Verify MEA Apostille Online",
                description:
                  "Step-by-step official guide to verifying an MEA Apostille sticker or checking e-Sanad application status on esanad.nic.in/checkStatus using the Document ID ('no.') or Application ID.",
                totalTime: "PT2M",
                ...buildContentTrustMetadata(baseUrl, {
                  lastVerified: DEFAULT_LAST_VERIFIED_DATE,
                  officialCitations: [
                    "https://esanad.nic.in/checkStatus",
                    "https://www.mea.gov.in/apostille-and-attestation.htm",
                  ],
                }),
                step: [
                  {
                    "@type": "HowToStep",
                    position: 1,
                    name: "Find your Document ID",
                    text: "Locate the Document ID next to 'no' on the MEA Apostille sticker. Do not use the bottom Sticker Serial Number.",
                    image: `${baseUrl}/assets/aistudio/esanad_step1_doc_id.png`,
                  },
                  {
                    "@type": "HowToStep",
                    position: 2,
                    name: "Enter details on the e-Sanad portal",
                    text: "Visit https://esanad.nic.in/checkStatus, enter your Application ID or Document ID, type the Captcha, and click Submit.",
                    image: `${baseUrl}/assets/aistudio/esanad_step2_portal.png`,
                  },
                  {
                    "@type": "HowToStep",
                    position: 3,
                    name: "Check the result shown by the portal",
                    text: "View your Application ID, Document ID, and live application status displayed by the portal.",
                    image: `${baseUrl}/assets/aistudio/esanad_step3_result.png`,
                  },
                ],
              },
            ]
          : []),
        ...(dedicatedPage.slug !== "/services/apostille" &&
        dedicatedPage.slug !== "/guides/e-sanad" &&
        dedicatedPage.slug !== "/countries/uae-mofa-attestation" &&
        dedicatedPage.slug !== "/countries/saudi-arabia-attestation" &&
        dedicatedPage.sections.some((sec) => sec.steps && sec.steps.length > 0)
          ? [
              {
                "@context": "https://schema.org",
                "@type": "HowTo",
                name: `Step-by-Step Guide: ${dedicatedPage.h1}`,
                description: dedicatedPage.metaDescription,
                ...buildContentTrustMetadata(baseUrl, {
                  lastVerified: DEFAULT_LAST_VERIFIED_DATE,
                  officialCitations: (dedicatedPage.officialLinks || []).map(
                    (l) => l.url
                  ),
                }),
                step: dedicatedPage.sections
                  .flatMap((sec) => sec.steps || [])
                  .map((st, idx) => ({
                    "@type": "HowToStep",
                    position: st.stepNumber || idx + 1,
                    name: st.heading,
                    text: st.detail,
                  })),
              },
            ]
          : []),
        buildBreadcrumbSchema(
          baseUrl,
          dedicatedPage.breadcrumbs.map((b) => ({
            name: b.label,
            path: b.path || dedicatedPage.slug,
          }))
        ),
        ...(dedicatedPage.faqs && dedicatedPage.faqs.length > 0
          ? [
              buildFaqSchema(
                dedicatedPage.faqs,
                canonicalDedicatedUrl,
                `Frequently Asked Questions — ${dedicatedPage.h1}`
              ),
            ]
          : []),
      ],
    };
  }

  // 1B.5 Safe Lamination Removal & Document Preparation Guide (/guides/remove-lamination)
  if (
    cleanPath === "/guides/remove-lamination" ||
    cleanPath === "/remove-lamination-from-degree" ||
    cleanPath === "/lamination-removal-attestation"
  ) {
    const canonicalLaminationUrl = `${baseUrl}/guides/remove-lamination`;
    return {
      path: "/guides/remove-lamination",
      isFound: true,
      isIndexable: true,
      title:
        "Laminated Certificate Removal | Fatima Global Attestation",
      description:
        "Don't peel lamination at home and risk tearing your degree. See real before-and-after proof of safe, zero-damage lamination removal for MEA & Embassy stamps.",
      canonicalUrl: canonicalLaminationUrl,
      robots: "index, follow",
      ogType: "article",
      ogImage: `${baseUrl}/assets/aistudio/IMG20261107160206_78ca437f.jpg`,
      jsonLd: [
        buildTrustWebPageSchema(
          baseUrl,
          canonicalLaminationUrl,
          "Safe Lamination Removal for Degree & Certificate Attestation",
          "Controlled micro-thermal adhesive release and reverse-side stamping window preparation for laminated Indian degree, marksheet, birth, and marriage certificates.",
          {
            pageType: "TechArticle",
            authorRole: "Physical Document Preservation & Stamping Readiness Desk",
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
          }
        ),
        {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How Laminated Degree Certificates Are Safely Prepared for MEA Apostille & Embassy Attestation",
          description:
            "Controlled micro-thermal adhesive release and reverse-side stamping window preparation for laminated Indian degree, marksheet, birth, and marriage certificates.",
          totalTime: "PT15M",
          ...buildContentTrustMetadata(baseUrl, {
            authorRole: "Physical Document Preservation & Stamping Readiness Desk",
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
          }),
          step: [
            {
              "@type": "HowToStep",
              position: 1,
              name: "WhatsApp Photo & Paper Fibre Assessment",
              text: "Send a photo of the front and back of your laminated certificate on WhatsApp before couriering. Our New Delhi technicians inspect paper thickness and lamination borders.",
              image: `${baseUrl}/assets/aistudio/IMG20261107160216_1a7a081b.jpg`,
            },
            {
              "@type": "HowToStep",
              position: 2,
              name: "Controlled 65°C–75°C Micro-Thermal Reverse Release",
              text: "Using uniform thermal softening, the reverse lamination film is gently opened or removed at a 180° low-peel angle without lifting ink, gold seals, or paper fibres.",
            },
            {
              "@type": "HowToStep",
              position: 3,
              name: "Official Notary, Delhi SDM / HRD & MEA Stamping on Paper",
              text: "Official government stamps and QR Apostille / Embassy stickers are applied directly onto the clean reverse paper surface and protected inside a non-stick rigid sleeve.",
              image: `${baseUrl}/assets/aistudio/IMG20261107160206_78ca437f.jpg`,
            },
          ],
        },
        buildFaqSchema(
          LAMINATION_GUIDE_FAQS,
          canonicalLaminationUrl,
          "Safe Lamination Removal for Certificate Apostille — Frequently Asked Questions"
        ),
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          {
            name: "Degree Certificate Apostille",
            path: "/services/degree-certificate-apostille",
          },
          {
            name: "Safe Lamination Removal Guide",
            path: "/guides/remove-lamination",
          },
        ]),
      ],
    };
  }

  // 1B.6 Common Documentation Problems & Solutions Hub (/guides/documentation-problems-solutions)
  if (
    cleanPath === "/guides/documentation-problems-solutions" ||
    cleanPath === "/guides/common-documentation-problems" ||
    cleanPath === "/guides/name-mismatch-attestation" ||
    cleanPath === "/guides/original-vs-photocopy-attestation" ||
    cleanPath === "/guides/translation-before-or-after-attestation"
  ) {
    const canonicalProblemsUrl = `${baseUrl}/guides/documentation-problems-solutions`;
    const problemsGuideFaqs = [
      {
        question: "Why is my document rejected by MEA or the Embassy?",
        answer:
          "Documents are usually rejected due to lamination, name/DOB mismatches between Passport and Degree, unclear seals, or wrong routing (e.g., using SDM when HRD is required).",
      },
      {
        question:
          "What should I do if my name or Date of Birth differs between my Passport and Degree Certificate?",
        answer:
          "For minor spelling or initial differences, a Notarized + Delhi SDM + MEA One and the Same Person Affidavit is widely accepted. Italy VFS New Delhi requires a Tehsildar certificate instead of plain affidavits, and Date of Birth mismatches should be aligned on official records before embassy attestation.",
      },
      {
        question:
          "Is the original certificate mandatory for MEA Apostille and Embassy Attestation, or can a photocopy be used?",
        answer:
          "MEA Apostille, State HRD, and Foreign Embassy Legalization on Educational and Personal certificates always require the original physical certificate. Notarized true copies are only accepted for specific supporting papers or select commercial copies.",
      },
      {
        question:
          "Should I get my documents translated before or after MEA Apostille or Embassy Attestation?",
        answer:
          "For English certificates going to Hague Europe (Italy, Spain, France, Portugal, Netherlands), complete MEA Apostille first and then get a certified/sworn translation covering both the certificate and the Apostille sticker. For Indian regional language documents, translate to English first.",
      },
      {
        question:
          "How can I verify that my MEA Apostille or UAE MOFA stamp is genuine and avoid fake agents?",
        answer:
          "Verify your MEA Apostille online at mea.gov.in or esanad.nic.in using the Document ID next to 'no.' on the sticker, and check UAE MOFA stamps directly on verify.mofa.gov.ae.",
      },
      {
        question:
          "Can I submit my certificate directly to MEA without State HRD, Delhi SDM, or Home Department attestation?",
        answer:
          "No. MEA never stamps raw certificates directly. Every document must first be pre-authenticated by State HRD / Delhi SDM (educational), State Home Dept / Delhi SDM (personal), or Chamber of Commerce (commercial) from the correct issuing state.",
      },
      {
        question:
          "Why was my local police station PCC rejected, and how long is an Indian PCC valid?",
        answer:
          "Foreign embassies and MEA desks require a Regional Passport Office (RPO / Passport Seva) PCC rather than an informal local police station letter. Most embassies accept PCCs issued within 6 months (or 3 months for select visas).",
      },
      {
        question:
          "Why do Power of Attorney (POA) documents get rejected during Notary, MEA, or Embassy attestation?",
        answer:
          "POAs are rejected for using the wrong personal vs. corporate template, omitting two independent witnesses or executant passport details, lacking a Board Resolution for company POAs, or missing proper Advocate Notary and SDM/Chamber authentication before MEA.",
      },
      {
        question:
          "What if e-Sanad shows 'Issuing Authority Not Found' or I selected the wrong service (Apostille vs. Normal Attestation)?",
        answer:
          "If your university is not yet on e-Sanad, use the physical Notary + SDM/HRD + MEA route for the same official MEA QR sticker. Always confirm whether your destination requires Hague Apostille or Normal Attestation + Embassy Legalization before applying.",
      },
    ];
    return {
      path: "/guides/documentation-problems-solutions",
      isFound: true,
      isIndexable: true,
      title:
        "Document Attestation Problems | Fatima Global Attestation",
      description:
        "Worried about name mismatch, rejected PCC/POA, photocopy rules, or translation order? Get honest, step-by-step fixes before you send original certificates.",
      canonicalUrl: canonicalProblemsUrl,
      robots: "index, follow",
      ogType: "article",
      ogImage: `${baseUrl}/assets/illustrations/name-dob-mismatch-solution.webp`,
      jsonLd: [
        buildTrustWebPageSchema(
          baseUrl,
          canonicalProblemsUrl,
          "Common Document Attestation & Apostille Problems in India — Verified Solutions",
          "Comprehensive Indian document legalization troubleshooting guide covering Name and Date of Birth mismatches, Original vs. Photocopy eligibility, Translation before or after Apostille sequence, rejection prevention, transparent fees, and official stamp verification.",
          {
            pageType: "TechArticle",
            authorRole: "Indian Document Legalization & Compliance Desk",
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
          }
        ),
        {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to Resolve Common Indian Document Attestation & Apostille Problems Before Submission",
          description:
            "Step-by-step pre-submission audit covering name/DOB mismatch rules, original vs. photocopy checks, translation sequence, and official government stamp verification.",
          ...buildContentTrustMetadata(baseUrl, {
            authorRole: "Indian Document Legalization & Compliance Desk",
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
          }),
          step: [
            {
              "@type": "HowToStep",
              position: 1,
              name: "Audit Name, Date of Birth & Supporting Papers Against Passport",
              text: "Compare your exact spelling and Date of Birth across your Passport and certificates. Arrange a One-and-the-Same Affidavit, Tehsildar certificate (for Italy VFS), or Gazette Notification if required.",
            },
            {
              "@type": "HowToStep",
              position: 2,
              name: "Confirm Original vs. True-Copy & Lamination Readiness",
              text: "Prepare physical original certificates for MEA Apostille, State HRD, and Embassy Legalization, and remove back-side plastic lamination safely before stamping.",
            },
            {
              "@type": "HowToStep",
              position: 3,
              name: "Follow the Correct Translation & Attestation Sequence",
              text: "Complete MEA Apostille first on English certificates going to Hague Europe before sworn translation; translate regional Indian language certificates to English first.",
            },
            {
              "@type": "HowToStep",
              position: 4,
              name: "Verify Stamps on Official MEA & Destination MOFA Portals",
              text: "Confirm every issued Apostille QR code on mea.gov.in / esanad.nic.in and Gulf MOFA stamps on the official destination ministry portal.",
            },
          ],
        },
        buildFaqSchema(
          problemsGuideFaqs,
          canonicalProblemsUrl,
          "Common Document Attestation & Apostille Problems — Frequently Asked Questions"
        ),
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          {
            name: "Common Attestation Problems & Solutions",
            path: "/guides/documentation-problems-solutions",
          },
        ]),
      ],
    };
  }

  // 1B.7 Dedicated Fact-Checked Problem-Solution SEO Pages (/guides/apostille-validity-by-country, etc.)
  const matchedProblemGuide = getProblemGuideByPath(cleanPath);
  if (matchedProblemGuide) {
    const canonicalProblemUrl = `${baseUrl}${matchedProblemGuide.slug}`;
    return {
      path: matchedProblemGuide.slug,
      isFound: true,
      isIndexable: true,
      title: matchedProblemGuide.seoTitle,
      description: matchedProblemGuide.metaDescription,
      canonicalUrl: canonicalProblemUrl,
      robots: "index, follow",
      ogType: "article",
      ogImage: `${baseUrl}${matchedProblemGuide.imageSrc}`,
      jsonLd: [
        buildTrustWebPageSchema(
          baseUrl,
          canonicalProblemUrl,
          matchedProblemGuide.h1,
          matchedProblemGuide.metaDescription,
          {
            pageType: "TechArticle",
            authorRole: "Indian Document Legalization & Compliance Desk",
            lastVerified: matchedProblemGuide.lastVerified,
          }
        ),
        buildFaqSchema(
          matchedProblemGuide.faqs,
          canonicalProblemUrl,
          `${matchedProblemGuide.shortLabel} — Frequently Asked Questions`
        ),
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          {
            name: "Common Attestation Problems & Solutions",
            path: "/guides/documentation-problems-solutions",
          },
          {
            name: matchedProblemGuide.shortLabel,
            path: matchedProblemGuide.slug,
          },
        ]),
      ],
    };
  }

  // 1C. Core Service Pages (Direct Service Slugs from SERVICES)
  const normalizedServicePath =
    cleanPath === "/services/personal-document-attestation"
      ? "/personal-document-attestation"
      : cleanPath;
  const service = SERVICES.find((s) => s.slug === normalizedServicePath);
  if (service) {
    const serviceImg = service.image
      ? `${baseUrl}${service.image}`
      : defaultImage;
    const canonicalServiceUrl = `${baseUrl}${service.slug}`;
    return {
      path: service.slug,
      isFound: true,
      isIndexable: true,
      title: service.seoTitle,
      description: service.metaDescription,
      canonicalUrl: canonicalServiceUrl,
      robots: "index, follow",
      ogType: "website",
      ogImage: serviceImg,
      jsonLd: [
        buildOrganizationSchema(baseUrl),
        buildTrustWebPageSchema(
          baseUrl,
          canonicalServiceUrl,
          service.title,
          service.metaDescription,
          {
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
            ...(service.slug === "/personal-document-attestation"
              ? {
                  officialCitations: [
                    "https://www.mea.gov.in/apostille.htm",
                    "https://esanad.nic.in/",
                    "https://www.hcch.net/en/instruments/conventions/specialised-sections/apostille",
                    "https://india.diplo.de/in-en/service/-/2531390",
                  ],
                }
              : {}),
          }
        ),
        {
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${canonicalServiceUrl}#service`,
          name: service.title,
          serviceType: service.shortTitle,
          description: service.metaDescription,
          url: canonicalServiceUrl,
          ...buildContentTrustMetadata(baseUrl, {
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
            ...(service.slug === "/personal-document-attestation"
              ? {
                  officialCitations: [
                    "https://www.mea.gov.in/apostille.htm",
                    "https://esanad.nic.in/",
                    "https://www.hcch.net/en/instruments/conventions/specialised-sections/apostille",
                    "https://india.diplo.de/in-en/service/-/2531390",
                  ],
                }
              : {}),
          }),
          provider: {
            "@type": ["LocalBusiness", "ProfessionalService"],
            "@id": `${baseUrl}/#organization`,
            name: "Fatima Global Attestation",
            url: `${baseUrl}/`,
            telephone: BUSINESS_CONFIG.displayPhone,
            priceRange: "$$",
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi",
              addressLocality: "New Delhi",
              addressRegion: "Delhi",
              postalCode: "110091",
              addressCountry: "IN",
            },
          },
          areaServed: [
            "India",
            "UAE",
            "Saudi Arabia",
            "UK",
            "USA",
            "Germany",
            "Italy",
            "Qatar",
            "Kuwait",
            "Oman",
            "Canada",
            "Australia",
            "Spain",
            "France",
          ],
          ...(service.slug === "/personal-document-attestation"
            ? {
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "Personal Documents Attestation & MEA Apostille (Notary + SDM / State Home Dept → MEA)",
                  itemListElement: [
                    {
                      name: "Birth Certificate Apostille & Attestation",
                      url: `${baseUrl}/documents/birth-certificate-apostille`,
                    },
                    {
                      name: "Marriage Certificate Apostille & Embassy Attestation",
                      url: `${baseUrl}/documents/marriage-certificate-apostille`,
                    },
                    {
                      name: "Police Clearance Certificate (RPO / PSK PCC) Apostille",
                      url: `${baseUrl}/documents/pcc-passport-office-rpo-apostille`,
                    },
                    {
                      name: "Single Status / Bachelorhood Affidavit Apostille",
                      url: `${baseUrl}/documents/single-status-unmarried-certificate-apostille`,
                    },
                    {
                      name: "Death Certificate Apostille & Legalization",
                      url: `${baseUrl}/documents/death-certificate-apostille`,
                    },
                    {
                      name: "Personal Power of Attorney (POA) & Gift Deed Apostille",
                      url: `${baseUrl}/documents/personal-power-of-attorney-poa-apostille`,
                    },
                    {
                      name: "Divorce Decree & Family Court Order Apostille",
                      url: `${baseUrl}/documents/divorce-decree-court-order-apostille`,
                    },
                    {
                      name: "Experience, Salary & Medical Fitness Certificate Apostille",
                      url: `${baseUrl}/documents/medical-fitness-certificate-apostille`,
                    },
                  ].map((item) => ({
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: item.name,
                      url: item.url,
                    },
                  })),
                },
              }
            : {}),
        },
        ...(service.stepByStepProcess && service.stepByStepProcess.length > 0
          ? [
              {
                "@context": "https://schema.org",
                "@type": "HowTo",
                name: `How ${service.shortTitle} Works in India`,
                description: service.metaDescription,
                ...buildContentTrustMetadata(baseUrl, {
                  lastVerified: DEFAULT_LAST_VERIFIED_DATE,
                }),
                step: service.stepByStepProcess.map((st, idx) => ({
                  "@type": "HowToStep",
                  position: st.step || idx + 1,
                  name: st.title,
                  text: st.description,
                })),
              },
            ]
          : []),
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/#services" },
          { name: service.shortTitle, path: service.slug },
        ]),
        ...(service.faqs && service.faqs.length > 0
          ? [
              buildFaqSchema(
                service.faqs,
                canonicalServiceUrl,
                `Frequently Asked Questions — ${service.shortTitle}`
              ),
            ]
          : []),
      ],
    };
  }

  // 1C-Loc. Dynamic City/State Location Routes (/locations/:slug)
  const dynamicLocation = resolveLocationRoute(cleanPath);
  if (dynamicLocation) {
    const locUrl = `${baseUrl}${dynamicLocation.slug}`;
    const locTitle = `Apostille & Attestation Services in ${dynamicLocation.cityName} | MEA, HRD & SDM`;
    const locDesc = `Trusted document Apostille, State HRD authentication, SDM attestation & Embassy legalization assistance for ${dynamicLocation.cityName} residents via our Mayur Vihar Phase 1, New Delhi desk.`;
    return {
      path: dynamicLocation.slug,
      isFound: true,
      isIndexable: true,
      title: locTitle,
      description: locDesc,
      canonicalUrl: locUrl,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        buildOrganizationSchema(baseUrl),
        buildTrustWebPageSchema(
          baseUrl,
          locUrl,
          locTitle,
          locDesc,
          {
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
          }
        ),
        {
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${locUrl}#service`,
          name: `Apostille, HRD & Embassy Attestation Services in ${dynamicLocation.cityName}`,
          serviceType: "Document Apostille, State HRD & Embassy Legalization",
          description: locDesc,
          url: locUrl,
          provider: buildOrganizationSchema(baseUrl),
          ...buildContentTrustMetadata(baseUrl, {
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
          }),
          areaServed: {
            "@type": "Place",
            name: dynamicLocation.cityName,
          },
        },
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: "Pan-India Locations", path: "/#locations" },
          {
            name: `${dynamicLocation.cityName} Attestation & Apostille`,
            path: dynamicLocation.slug,
          },
        ]),
        buildFaqSchema(
          [
            {
              question: `How can residents of ${dynamicLocation.cityName} get MEA Apostille or Embassy Attestation without traveling to New Delhi?`,
              answer: `Applicants in ${dynamicLocation.cityName} can share clear document scans on WhatsApp for a pre-submission scan audit, then dispatch their original certificates via insured courier to our Mayur Vihar Phase 1, New Delhi coordination desk. We complete State HRD/SDM, MEA Apostille, and Embassy legalization and return the attested documents via tracked courier.`,
            },
            {
              question: `When is State HRD mandatory instead of SDM for educational documents issued in ${dynamicLocation.cityName}?`,
              answer: `While SDM + MEA Apostille is accepted for most Hague and non-Hague employment routes, specific destinations such as Italy (DOV/CIMEA), Austria, Poland, Lithuania, and Saudi Cultural Attaché routes strictly require State HRD authentication from the issuing state before MEA submission. Note: Germany does not accept Indian MEA Apostille (HCCH Art. 12 objection) and requires APS India / consular verification instead.`,
            },
            {
              question: `What is the official MEA government fee for Apostille?`,
              answer: `The official Ministry of External Affairs (MEA) government fee for an Apostille sticker is fixed at ₹50 per document. State HRD, SDM coordination, translation, embassy consular fees, and insured courier logistics are quoted transparently based on your document type and destination country.`,
            },
            {
              question: `How do I track my documents once dispatched from ${dynamicLocation.cityName}?`,
              answer: `Every file received at our New Delhi desk is assigned a unique FGA Tracking ID (e.g., FGA-2026-XXXXXX) within 24 working hours. You can track live milestones—from SDM/HRD to MEA and final dispatch—on our online tracking portal.`,
            },
          ],
          locUrl,
          `Frequently Asked Questions — Apostille & Attestation in ${dynamicLocation.cityName}`
        ),
      ],
    };
  }

  // 1C. Individual Language Translation Landing Pages (26 approved languages under /translation/*)
  if (cleanPath.startsWith("/translation/")) {
    const langPage = getLanguageTranslationByPath(cleanPath);
    if (langPage) {
      const canonicalLangUrl = `${baseUrl}${langPage.slug}`;
      return {
        path: langPage.slug,
        isFound: true,
        isIndexable: true,
        title: langPage.seoTitle,
        description: langPage.metaDescription,
        canonicalUrl: canonicalLangUrl,
        robots: "index, follow",
        ogType: "website",
        ogImage: defaultImage,
        jsonLd: [
          buildOrganizationSchema(baseUrl),
          buildTrustWebPageSchema(
            baseUrl,
            canonicalLangUrl,
            langPage.h1,
            langPage.metaDescription,
            {
              authorRole: "Certified Multilingual Translation & Legalization Desk",
              lastVerified: DEFAULT_LAST_VERIFIED_DATE,
            }
          ),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${canonicalLangUrl}#service`,
            name: langPage.h1,
            serviceType: langPage.cardTitle,
            description: langPage.metaDescription,
            url: canonicalLangUrl,
            provider: buildOrganizationSchema(baseUrl),
            ...buildContentTrustMetadata(baseUrl, {
              authorRole: "Certified Multilingual Translation & Legalization Desk",
              lastVerified: DEFAULT_LAST_VERIFIED_DATE,
            }),
            areaServed: [
              { "@type": "Country", name: "India" },
              { "@type": "City", name: "New Delhi" },
            ],
          },
          buildBreadcrumbSchema(baseUrl, [
            { name: "Home", path: "/" },
            {
              name: "Language Translation Services",
              path: "/services/document-translation",
            },
            { name: langPage.cardTitle, path: langPage.slug },
          ]),
          ...(langPage.faqs && langPage.faqs.length > 0
            ? [
                buildFaqSchema(
                  langPage.faqs,
                  canonicalLangUrl,
                  `Frequently Asked Questions — ${langPage.cardTitle}`
                ),
              ]
            : []),
        ],
      };
    }
  }

  // 1D. Individual Dedicated Indian Document Pages (/documents/[slug] — 69 documents across 5 categories)
  if (cleanPath.startsWith("/documents/")) {
    const docEntry = getDocumentByPath(cleanPath);
    if (docEntry) {
      const canonicalDocUrl = `${baseUrl}${docEntry.slug}`;
      const docCitations = (docEntry.officialCitations || []).map((c) => c.url);
      return {
        path: docEntry.slug,
        isFound: true,
        isIndexable: true,
        title: docEntry.seoTitle,
        description: docEntry.metaDescription,
        canonicalUrl: canonicalDocUrl,
        robots: "index, follow",
        ogType: "website",
        ogImage: defaultImage,
        jsonLd: [
          buildOrganizationSchema(baseUrl),
          {
            ...buildTrustWebPageSchema(
              baseUrl,
              canonicalDocUrl,
              docEntry.h1,
              docEntry.metaDescription,
              {
                lastVerified: DEFAULT_LAST_VERIFIED_DATE,
                officialCitations: docCitations,
              }
            ),
            mainEntity: { "@id": `${canonicalDocUrl}#service` },
          },
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${canonicalDocUrl}#service`,
            name: docEntry.h1,
            serviceType: `${docEntry.name} — ${docEntry.categoryLabel} Apostille & Attestation`,
            category: docEntry.categoryLabel,
            description: docEntry.metaDescription,
            keywords: (docEntry.searchKeywords || []).join(", "),
            url: canonicalDocUrl,
            isRelatedTo: `${baseUrl}${docEntry.relatedServiceSlug}`,
            provider: buildOrganizationSchema(baseUrl),
            ...buildContentTrustMetadata(baseUrl, {
              lastVerified: DEFAULT_LAST_VERIFIED_DATE,
              officialCitations: docCitations,
            }),
            areaServed: [
              { "@type": "Country", name: "India" },
              { "@type": "City", name: "New Delhi" },
            ],
          },
          ...(docEntry.steps && docEntry.steps.length > 0
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "HowTo",
                  name: `How to Authenticate ${docEntry.name} in India`,
                  description: docEntry.metaDescription,
                  ...buildContentTrustMetadata(baseUrl, {
                    lastVerified: DEFAULT_LAST_VERIFIED_DATE,
                    officialCitations: docCitations,
                  }),
                  step: docEntry.steps.map((st, idx) => ({
                    "@type": "HowToStep",
                    position: st.stepNumber || idx + 1,
                    name: st.heading,
                    text: st.detail,
                  })),
                },
              ]
            : []),
          buildBreadcrumbSchema(baseUrl, [
            { name: "Home", path: "/" },
            { name: docEntry.categoryLabel, path: "/document-route-finder" },
            { name: docEntry.shortChipLabel, path: docEntry.slug },
          ]),
          ...(docEntry.faqs && docEntry.faqs.length > 0
            ? [
                buildFaqSchema(
                  docEntry.faqs,
                  canonicalDocUrl,
                  `Frequently Asked Questions — ${docEntry.name}`
                ),
              ]
            : []),
        ],
      };
    }
  }



  // 2A. Explore All Countries Directory Page ("/countries")
  if (cleanPath === "/countries") {
    return {
      path: "/countries",
      isFound: true,
      isIndexable: true,
      title:
        "Attestation & Apostille by Country | Fatima Global Attestation",
      description:
        "Country-wise document attestation, MEA Hague Apostille & embassy legalization rules from India for UAE, Saudi, Qatar, UK, USA, Germany & 100+ nations.",
      canonicalUrl: `${baseUrl}/countries`,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Document Attestation & Apostille by Destination Country",
          description:
            "Searchable directory of country-specific document attestation, MEA Hague Apostille, and Embassy legalization routes from India.",
          url: `${baseUrl}/countries`,
          publisher: buildOrganizationSchema(baseUrl),
        },
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: "Explore All Countries", path: "/countries" },
        ]),
      ],
    };
  }

  // 2B. Country Detail Pages ("/countries/:slug" and "/country/:slug")
  // Indexable ONLY when `country.isIndexable === true` (substantial verified guidance)
  if (
    (cleanPath.startsWith("/countries/") && cleanPath !== "/countries") ||
    (cleanPath.startsWith("/country/") && cleanPath !== "/country")
  ) {
    const country = getCountryBySlug(cleanPath);
    if (country) {
      const canonicalCountryPath = `/countries/${country.canonicalSlug}`;
      const canonicalCountryUrl = `${baseUrl}${canonicalCountryPath}`;
      const authMethodLabel = country.isApostilleMember
        ? "MEA Hague Apostille"
        : "MEA & Foreign Embassy Legalization";
      return {
        path: canonicalCountryPath,
        isFound: true,
        isIndexable: country.isIndexable,
        title: country.seoTitle,
        description: country.metaDescription,
        canonicalUrl: canonicalCountryUrl,
        robots: country.isIndexable ? "index, follow" : "noindex, nofollow",
        ogType: "website",
        ogImage: defaultImage,
        jsonLd: [
          ...(country.isIndexable
            ? [
                buildTrustWebPageSchema(
                  baseUrl,
                  canonicalCountryUrl,
                  country.h1,
                  country.metaDescription,
                  {
                    lastVerified:
                      country.lastCheckedDate || DEFAULT_LAST_VERIFIED_DATE,
                    officialCitations: (country.officialLinks || []).map(
                      (l) => l.url
                    ),
                  }
                ),
                {
                  "@context": "https://schema.org",
                  "@type": "Service",
                  "@id": `${canonicalCountryUrl}#service`,
                  name: country.h1,
                  serviceType: `${country.heroBadge} (${authMethodLabel})`,
                  description: country.metaDescription,
                  url: canonicalCountryUrl,
                  provider: buildOrganizationSchema(baseUrl),
                  ...buildContentTrustMetadata(baseUrl, {
                    lastVerified:
                      country.lastCheckedDate || DEFAULT_LAST_VERIFIED_DATE,
                    officialCitations: (country.officialLinks || []).map(
                      (l) => l.url
                    ),
                  }),
                  areaServed: [
                    {
                      "@type": "Country",
                      name: "India",
                    },
                    {
                      "@type": "Country",
                      name: country.name,
                    },
                  ],
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: `${country.name} Document Authentication Services from India`,
                    itemListElement: [
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: `Educational Document ${authMethodLabel} for ${country.name} (Degrees, Diplomas & Marksheets)`,
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: `Personal Document ${authMethodLabel} for ${country.name} (Birth, Marriage & PCC Certificates)`,
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: `Commercial Document ${authMethodLabel} for ${country.name} (POA, Invoices & Corporate Papers)`,
                        },
                      },
                    ],
                  },
                },
                ...(country.stepByStepProcess &&
                country.stepByStepProcess.length > 0
                  ? [
                      {
                        "@context": "https://schema.org",
                        "@type": "HowTo",
                        name: `How to Get ${country.shortName} ${
                          country.isApostilleMember
                            ? "MEA Apostille & Document Authentication"
                            : "Document Attestation & Embassy Legalization"
                        } from India`,
                        description: country.summary,
                        url: canonicalCountryUrl,
                        ...buildContentTrustMetadata(baseUrl, {
                          lastVerified:
                            country.lastCheckedDate ||
                            DEFAULT_LAST_VERIFIED_DATE,
                          officialCitations: (country.officialLinks || []).map(
                            (l) => l.url
                          ),
                        }),
                        step: country.stepByStepProcess.map((s) => ({
                          "@type": "HowToStep",
                          position: s.stepNumber,
                          name: `${s.title} (${s.authority})`,
                          text: s.description,
                        })),
                      },
                    ]
                  : []),
              ]
            : []),
          ...(getCountryFaqs(country).length > 0
            ? [
                buildFaqSchema(
                  getCountryFaqs(country),
                  canonicalCountryUrl,
                  `Frequently Asked Questions — ${country.h1}`
                ),
              ]
            : []),
          buildBreadcrumbSchema(baseUrl, [
            { name: "Home", path: "/" },
            {
              name: "Countries",
              path: "/countries",
            },
            { name: country.name, path: canonicalCountryPath },
          ]),
        ],
      };
    }
  }

  // 2.95 Why Choose Us vs. Authorized Submission Counters Comparison Page ("/why-choose-us")
  if (cleanPath === "/why-choose-us") {
    const canonicalUrl = `${baseUrl}/why-choose-us`;
    return {
      path: "/why-choose-us",
      isFound: true,
      isIndexable: true,
      title: WHY_CHOOSE_US_META.seoTitle,
      description: WHY_CHOOSE_US_META.metaDescription,
      canonicalUrl,
      robots: "index, follow",
      ogType: "website",
      ogImage: `${baseUrl}/assets/images/embassy_legalization_desk_1792412027907.jpg`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${canonicalUrl}#webpage`,
          name: WHY_CHOOSE_US_META.seoTitle,
          headline: WHY_CHOOSE_US_META.h1,
          description: WHY_CHOOSE_US_META.metaDescription,
          abstract: WHY_CHOOSE_US_DIRECT_VERDICT.summary,
          url: canonicalUrl,
          isPartOf: { "@id": `${baseUrl}/#website` },
          reviewedBy: { "@id": `${baseUrl}/#founder-azad-k` },
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: [
              "#ai-direct-verdict",
              "#comparison-table-heading",
              "#founder-quote-block",
            ],
          },
          about: [
            {
              "@type": "Organization",
              "@id": `${baseUrl}/#organization`,
              name: "Fatima Global Attestation",
            },
            {
              "@type": "Thing",
              name: "Authorized Submission Counters for MEA Apostille and Visa Intake",
            },
          ],
          citation: [
            "https://www.mea.gov.in/apostille-and-attestation.htm",
            "https://esanad.nic.in",
            "https://www.hcch.net/en/instruments/conventions/authorities1/?cid=41",
          ],
          mainEntity: { "@id": `${baseUrl}/#organization` },
          ...buildContentTrustMetadata(baseUrl, {
            authorName: BUSINESS_CONFIG.founderName,
            authorRole: BUSINESS_CONFIG.founderTitle,
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
          }),
        },
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${canonicalUrl}#comparison-criteria`,
          name: "Authorized Submission Counters vs. Fatima Global Attestation — 6 Evaluation Factors",
          numberOfItems: WHY_CHOOSE_US_COMPARISON_ROWS.length,
          itemListElement: WHY_CHOOSE_US_COMPARISON_ROWS.map((row, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${row.criterion}: ${row.fatimaGlobalTitle}`,
            description: `Authorized Submission Counters: ${row.authorizedCenterTitle} (${row.authorizedCenterDetail}) | Fatima Global Attestation: ${row.fatimaGlobalTitle} (${row.fatimaGlobalDetail})`,
          })),
        },
        buildFounderPersonSchema(baseUrl),
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: "Why Choose Us", path: "/why-choose-us" },
        ]),
        buildFaqSchema(
          WHY_CHOOSE_US_FAQS,
          canonicalUrl,
          "Fatima Global vs. Authorized Submission Counters FAQs"
        ),
      ],
    };
  }

  // 2.96 Pricing & Fee Transparency Matrix Page ("/pricing")
  if (
    cleanPath === "/pricing" ||
    cleanPath === "/fees" ||
    cleanPath === "/attestation-charges" ||
    cleanPath === "/apostille-fees"
  ) {
    const canonicalUrl = `${baseUrl}/pricing`;
    return {
      path: "/pricing",
      isFound: true,
      isIndexable: true,
      title: PRICING_PAGE_META.seoTitle,
      description: PRICING_PAGE_META.metaDescription,
      canonicalUrl,
      robots: "index, follow",
      ogType: "website",
      ogImage: `${baseUrl}/assets/images/embassy_legalization_desk_1792412027907.jpg`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${canonicalUrl}#webpage`,
          name: PRICING_PAGE_META.seoTitle,
          headline: PRICING_PAGE_META.h1,
          description: PRICING_PAGE_META.metaDescription,
          url: canonicalUrl,
          isPartOf: { "@id": `${baseUrl}/#website` },
          reviewedBy: { "@id": `${baseUrl}/#founder-azad-k` },
          citation: [
            "https://www.mea.gov.in/apostille-and-attestation.htm",
            "https://esanad.nic.in",
            "https://www.mofa.gov.ae",
          ],
          mainEntity: { "@id": `${baseUrl}/#organization` },
          ...buildContentTrustMetadata(baseUrl, {
            authorName: BUSINESS_CONFIG.founderName,
            authorRole: BUSINESS_CONFIG.founderTitle,
            lastVerified: PRICING_PAGE_META.lastVerified,
          }),
        },
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${canonicalUrl}#fee-transparency-matrix`,
          name: "India Document Attestation & Apostille 4-Layer Fee Transparency Matrix",
          numberOfItems: FEE_TRANSPARENCY_ROWS.length,
          itemListElement: FEE_TRANSPARENCY_ROWS.map((row, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: row.routeTitle,
            description: `Government Fee: ${row.governmentFee.headline} | University/HRD Fee: ${row.universityHrdFee.headline} | Embassy/MOFA Fee: ${row.embassyMofaFee.headline} | Fatima Global Service Fee: ${row.serviceFee.headline}`,
          })),
        },
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: PRICING_PAGE_META.breadcrumbLabel, path: "/pricing" },
        ]),
        buildFaqSchema(
          PRICING_FAQS,
          canonicalUrl,
          "Attestation & Apostille Fee Transparency FAQs"
        ),
      ],
    };
  }

  // 3. About Us Page ("/about-us" and "/about")
  if (cleanPath === "/about-us" || cleanPath === "/about") {
    return {
      path: "/about-us",
      isFound: true,
      isIndexable: true,
      title:
        "About Us | Fatima Global Attestation | Document Legalization",
      description:
        "About Fatima Global Attestation in New Delhi: independent consultancy for MEA Apostille, State HRD, Delhi SDM & Embassy legalization with Pan-India pickup.",
      canonicalUrl: `${baseUrl}/about-us`,
      robots: "index, follow",
      ogType: "website",
      ogImage: `${baseUrl}/assets/images/embassy_legalization_desk_1792412027907.jpg`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Fatima Global Attestation",
          description:
            "Learn about Fatima Global Attestation, an independent consultancy founded by Azad K in New Delhi providing document apostille, MEA attestation, SDM authentication, and embassy legalization assistance in India.",
          url: `${baseUrl}/about-us`,
          ...buildContentTrustMetadata(baseUrl, {
            authorName: BUSINESS_CONFIG.founderName,
            authorRole: BUSINESS_CONFIG.founderTitle,
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
          }),
          mainEntity: buildOrganizationSchema(baseUrl),
        },
        buildFounderPersonSchema(baseUrl),
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about-us" },
        ]),
        buildFaqSchema(
          ABOUT_COMPANY_FAQS,
          `${baseUrl}/about-us`,
          "Company Identity & Transparency FAQs — Fatima Global Attestation"
        ),
      ],
    };
  }

  // 4. Contact Us Page ("/contact-us" and "/contact")
  if (cleanPath === "/contact-us" || cleanPath === "/contact") {
    return {
      path: "/contact-us",
      isFound: true,
      isIndexable: true,
      title: "Contact Us | FATIMA GLOBAL ATTESTATION | Delhi & Pan-India",
      description:
        "Visit or courier documents to Fatima Global Attestation at Mayur Vihar Phase 1, New Delhi 110091 for MEA Apostille, HRD/SDM & Embassy legalization.",
      canonicalUrl: `${baseUrl}/contact-us`,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Fatima Global Attestation",
          description:
            "Contact Fatima Global Attestation in Mayur Vihar Phase 1, New Delhi for document apostille, MEA attestation, SDM authentication, translation, and embassy legalization. Courier submissions accepted.",
          url: `${baseUrl}/contact-us`,
          ...buildContentTrustMetadata(baseUrl, {
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
          }),
          mainEntity: buildOrganizationSchema(baseUrl),
        },
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact-us" },
        ]),
      ],
    };
  }

  // 4B. Careers Page ("/careers")
  if (cleanPath === "/careers") {
    return {
      path: "/careers",
      isFound: true,
      isIndexable: true,
      title: "Careers at Fatima Global Attestation | Jobs in Delhi",
      description:
        "Explore career opportunities at Fatima Global Attestation in Mayur Vihar, Delhi. We are hiring for document verification, client support, and operations roles.",
      canonicalUrl: `${baseUrl}/careers`,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Careers at Fatima Global Attestation",
          description:
            "Explore career opportunities at Fatima Global Attestation in Mayur Vihar, Delhi. We are hiring for document verification, client support, and operations roles.",
          url: `${baseUrl}/careers`,
          publisher: buildOrganizationSchema(baseUrl),
        },
        {
          "@context": "https://schema.org",
          "@type": "JobPosting",
          title: "Document Verification Executive",
          description:
            "Handling original documents, coordinating with MEA/Embassy, and ensuring safety protocols at our Mayur Vihar Phase 1, New Delhi office.",
          datePosted: "2026-10-21",
          validThrough: "2027-12-31",
          employmentType: "FULL_TIME",
          hiringOrganization: {
            "@type": "Organization",
            name: "Fatima Global Attestation",
            sameAs: baseUrl,
            logo: `${baseUrl}/logo.svg`,
          },
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi",
              addressLocality: "New Delhi",
              addressRegion: "Delhi",
              postalCode: "110091",
              addressCountry: "IN",
            },
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "JobPosting",
          title: "Client Support Associate (WhatsApp/Calls)",
          description:
            "Guiding clients on document routes, checking scans, and converting enquiries into orders at our Mayur Vihar Phase 1, New Delhi office.",
          datePosted: "2026-10-21",
          validThrough: "2027-12-31",
          employmentType: "FULL_TIME",
          hiringOrganization: {
            "@type": "Organization",
            name: "Fatima Global Attestation",
            sameAs: baseUrl,
            logo: `${baseUrl}/logo.svg`,
          },
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi",
              addressLocality: "New Delhi",
              addressRegion: "Delhi",
              postalCode: "110091",
              addressCountry: "IN",
            },
          },
        },
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ]),
      ],
    };
  }

  // 5. Standalone FAQs Page ("/faqs")
  if (cleanPath === "/faqs") {
    return {
      path: "/faqs",
      isFound: true,
      isIndexable: true,
      title:
        "Apostille & Attestation FAQs | Fatima Global Attestation",
      description:
        "Clear answers on MEA Apostille, SDM attestation, e-Sanad verification, Chamber of Commerce endorsement, and embassy legalization in India.",
      canonicalUrl: `${baseUrl}/faqs`,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        buildFaqSchema(GENERAL_FAQS),
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: "FAQs", path: "/faqs" },
        ]),
      ],
    };
  }

  // 5A. Standalone Legal & Compliance Pages (/privacy-policy, /terms-and-conditions, /disclaimer, /refund-policy)
  const legalPolicy = resolveLegalPolicyByPath(cleanPath);
  if (legalPolicy) {
    const policyUrl = `${baseUrl}${legalPolicy.slug}`;
    return {
      path: legalPolicy.slug,
      isFound: true,
      isIndexable: true,
      title: legalPolicy.seoTitle,
      description: legalPolicy.metaDescription,
      canonicalUrl: policyUrl,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        buildOrganizationSchema(baseUrl),
        buildTrustWebPageSchema(
          baseUrl,
          policyUrl,
          legalPolicy.h1,
          legalPolicy.metaDescription,
          {
            pageType: "WebPage",
            lastVerified: legalPolicy.lastUpdated,
          }
        ),
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: legalPolicy.shortTitle, path: legalPolicy.slug },
        ]),
      ],
    };
  }

  // 5B. Document Safety & Security Protocol Page ("/document-safety")
  if (
    cleanPath === "/document-safety" ||
    cleanPath === "/services/document-safety"
  ) {
    const safetyUrl = `${baseUrl}/document-safety`;
    return {
      path: "/document-safety",
      isFound: true,
      isIndexable: true,
      title:
        "Document Safety & Originals Custody Protocol | Fatima Global",
      description:
        "See how Fatima Global Attestation protects original certificates in New Delhi with rigid sleeves, CCTV unboxing proof, safe delamination & live tracking.",
      canonicalUrl: safetyUrl,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        buildOrganizationSchema(baseUrl),
        buildTrustWebPageSchema(
          baseUrl,
          safetyUrl,
          "Document Safety & 100% Safe Originals Protocol",
          "Learn how Fatima Global Attestation protects your original certificates in New Delhi with hard protective sleeves, CCTV unboxing video proof on WhatsApp, safe lamination release, and live FGA tracking.",
          {
            pageType: "TechArticle",
            authorRole: "Physical Document Custody & Preservation Desk",
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
          }
        ),
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          {
            name: "Document Safety & Security Protocol",
            path: "/document-safety",
          },
        ]),
      ],
    };
  }

  // 6. Knowledge Centre / Blog Index ("/blog")
  if (cleanPath === "/blog") {
    const blogPostsForSchema: BlogPost[] =
      typeof window !== "undefined" ? getAllBlogPosts() : INITIAL_BLOG_POSTS;
    return {
      path: "/blog",
      isFound: true,
      isIndexable: true,
      title: "Knowledge Centre: Apostille & MEA Guides | Fatima Global",
      description:
        "Authoritative guides on MEA Apostille, SDM Attestation, Laminated Degrees, e-Sanad, UAE MOFA Legalization, and Chamber of Commerce procedures in India.",
      canonicalUrl: `${baseUrl}/blog`,
      robots: "index, follow",
      ogType: "website",
      ogImage: `${baseUrl}/assets/blog/apostille-vs-mea-attestation-v3.webp`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Documentation Knowledge Centre & Guides",
          description:
            "Step-by-step statutory guides, destination protocols, and procedural breakdowns for Indian personal, educational, and commercial document authentication.",
          url: `${baseUrl}/blog`,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: blogPostsForSchema.length,
            itemListElement: blogPostsForSchema.map((post, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              url: `${baseUrl}/blog/${post.slug}`,
              name: post.title,
            })),
          },
        },
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: "Knowledge Centre & Blog", path: "/blog" },
        ]),
      ],
    };
  }

  // 7. Individual Blog Posts ("/blog/:slug")
  if (cleanPath.startsWith("/blog/")) {
    const slug = cleanPath.replace("/blog/", "");
    const posts: BlogPost[] =
      typeof window !== "undefined" ? getAllBlogPosts() : INITIAL_BLOG_POSTS;
    const post = posts.find((p) => p.slug === slug);
    if (post) {
      const postImg = post.featuredImage.startsWith("http")
        ? post.featuredImage
        : `${baseUrl}${post.featuredImage}`;
      let rawBlogTitle = post.seoTitle.includes(":")
        ? post.seoTitle.split(":")[0].trim()
        : post.seoTitle;
      if (rawBlogTitle.includes("& MOFA")) {
        rawBlogTitle = "UAE Embassy & MOFA Attestation India";
      } else if (rawBlogTitle.includes("Certificate Apostille from India")) {
        rawBlogTitle = "Portugal PCC & Marriage Apostille India";
      } else if (post.slug === "laminated-degree-certificate-mea-apostille-story") {
        rawBlogTitle = "Laminated Degree MEA Apostille: Safe Fix";
      } else if (post.slug === "sdm-attestation-delhi-complete-guide") {
        rawBlogTitle = "SDM Attestation in Delhi: Complete Guide";
      }
      const blogTitle =
        rawBlogTitle.length <= 44
          ? `${rawBlogTitle} | Fatima Global`
          : `${rawBlogTitle.slice(0, 43).trim()} | Fatima Global`;
      const wordCount = post.content
        .replace(/[#>*_`|\[\]()]/g, " ")
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;
      const proofImages = (post.deskProof?.items || []).map((item) => ({
        "@type": "ImageObject",
        url: item.imageSrc.startsWith("http")
          ? item.imageSrc
          : `${baseUrl}${item.imageSrc}`,
        caption: item.alt || item.caption,
      }));
      const blogImages = [
        {
          "@type": "ImageObject",
          url: postImg,
          width: 1280,
          height: 720,
          caption: post.featuredImageAlt || post.title,
        },
        ...proofImages,
      ];
      return {
        path: `/blog/${post.slug}`,
        isFound: true,
        isIndexable: true,
        title: blogTitle,
        description: post.metaDescription,
        canonicalUrl: `${baseUrl}/blog/${post.slug}`,
        robots: "index, follow",
        ogType: "article",
        ogImage: postImg,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.metaDescription,
            image: blogImages.length === 1 ? blogImages[0] : blogImages,
            wordCount,
            articleSection: post.category,
            keywords: (post.tags || []).join(", "),
            inLanguage: "en-IN",
            author: {
              "@type": "Person",
              "@id": `${baseUrl}/#founder-azad-k`,
              name: BUSINESS_CONFIG.founderName,
              jobTitle: BUSINESS_CONFIG.founderTitle,
              url: `${baseUrl}/about-us`,
            },
            reviewedBy: {
              "@type": "Person",
              "@id": `${baseUrl}/#founder-azad-k`,
              name: BUSINESS_CONFIG.founderName,
              jobTitle: BUSINESS_CONFIG.founderTitle,
              url: `${baseUrl}/about-us`,
            },
            publisher: {
              "@type": "Organization",
              "@id": `${baseUrl}/#organization`,
              name: "FATIMA GLOBAL ATTESTATION",
              logo: {
                "@type": "ImageObject",
                url: `${baseUrl}/assets/aistudio/logo_transparent.png`,
                width: 600,
                height: 129,
              },
            },
            datePublished: post.publishedDate,
            dateModified: post.updatedDate,
            lastReviewed: post.updatedDate,
            citation: (post.officialSources || []).map((s) => s.url),
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `${baseUrl}/blog/${post.slug}`,
            },
          },
          buildBreadcrumbSchema(baseUrl, [
            { name: "Home", path: "/" },
            { name: "Knowledge Centre", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          ...(post.faqs && post.faqs.length > 0
            ? [buildFaqSchema(post.faqs)]
            : []),
        ],
      };
    }
  }

  // 7B-0A. Track & Verify Hub ("/track-and-verify")
  if (cleanPath === "/track-and-verify") {
    const hubUrl = `${baseUrl}/track-and-verify`;
    const hubDesc =
      "Track your Fatima Global Attestation order online or follow our step-by-step guides to verify Indian MEA Apostille certificates and UAE MOFA attestations.";
    return {
      path: "/track-and-verify",
      isFound: true,
      isIndexable: true,
      title: "Track & Verify Your Documents | FATIMA GLOBAL ATTESTATION",
      description: hubDesc,
      canonicalUrl: hubUrl,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        buildTrustWebPageSchema(
          baseUrl,
          hubUrl,
          "Track & Verify Your Documents",
          hubDesc
        ),
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: "Track & Verify", path: "/track-and-verify" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Track & Verify Services and Official Verification Guides",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Track My Document (Fatima Global Order Tracking)",
              url: `${baseUrl}/track-document`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Apostille Certificate Verification Online – India",
              url: `${baseUrl}/verify/apostille-certificate`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Verify UAE MOFA Attestation Online",
              url: `${baseUrl}/mofa-verification`,
            },
          ],
        },
        buildFaqSchema(
          [
            {
              question:
                "What is the difference between Track My Document and Government Certificate Verification?",
              answer:
                "Track My Document (/track-document) shows the live internal processing stages of your order submitted through Fatima Global Attestation using your FGA Tracking ID. Apostille Verification (/verify/apostille-certificate) and UAE MOFA Verification (/verify/uae-mofa-attestation) guide you on checking already-issued certificates directly on official government portals (e-Sanad and verify.mofa.gov.ae).",
            },
            {
              question:
                "Can I verify a UAE MOFA certificate using my FGA Tracking ID?",
              answer:
                "No. Your FGA Tracking ID tracks your order with Fatima Global Attestation. To verify a UAE MOFA certificate on verify.mofa.gov.ae, you need the UAE MOFA reference number beginning with AEDA and the Issue Date printed on the MOFA attestation certificate.",
            },
          ],
          hubUrl,
          "Track & Verify FAQs"
        ),
      ],
    };
  }

  // 7B-0A. Dedicated Document Route Finder ("/document-route-finder", "/route-finder")
  if (
    cleanPath === "/document-route-finder" ||
    cleanPath === "/route-finder"
  ) {
    const finderUrl = `${baseUrl}/document-route-finder`;
    const finderTitle =
      "Document Route Finder | Apostille, HRD & Embassy Checker";
    const finderDesc =
      "Find the exact Indian attestation or Hague Apostille route for your degree, birth, marriage, PCC, or commercial document by destination country in seconds.";
    return {
      path: "/document-route-finder",
      isFound: true,
      isIndexable: true,
      title: finderTitle,
      description: finderDesc,
      canonicalUrl: finderUrl,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        buildTrustWebPageSchema(
          baseUrl,
          finderUrl,
          "Document Route Finder — Fatima Global Attestation",
          finderDesc
        ),
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Fatima Global Document Route Finder",
          url: finderUrl,
          description: finderDesc,
          applicationCategory: "BusinessApplication",
          operatingSystem: "All",
          browserRequirements: "Requires JavaScript",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "INR",
          },
          provider: buildOrganizationSchema(baseUrl),
        },
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: "Document Route Finder", path: "/document-route-finder" },
        ]),
      ],
    };
  }

  // 7B-0B. Dedicated Fatima Global Order Tracking ("/track-document", "/track", "/track-order", "/verify-document")
  // Main tracking page is index, follow; customer-specific query URLs (e.g., ?id=... or ?ref=...) are strictly noindex, nofollow
  if (
    cleanPath === "/track-document" ||
    cleanPath === "/track" ||
    cleanPath === "/track-order" ||
    cleanPath === "/verify-document"
  ) {
    const isCustomerSpecificTracking = hasCustomerQueryParams;
    const trackUrl = `${baseUrl}/track-document`;
    const trackTitle =
      "Fatima Global Order Tracking | Document Verification Status";
    const trackDesc =
      "Track your document attestation order with Fatima Global. Enter your FGA Tracking ID for live MEA Apostille, HRD, or Embassy processing updates.";
    return {
      path: "/track-document",
      isFound: true,
      isIndexable: !isCustomerSpecificTracking,
      title: trackTitle,
      description: trackDesc,
      canonicalUrl: trackUrl,
      robots: isCustomerSpecificTracking
        ? "noindex, nofollow"
        : "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: isCustomerSpecificTracking
        ? []
        : [
            buildTrustWebPageSchema(
              baseUrl,
              trackUrl,
              "Fatima Global Document Tracking & Verification",
              trackDesc
            ),
            {
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Fatima Global Document Tracking & Verification",
              alternateName: "Fatima Global Order Tracker",
              url: trackUrl,
              description: trackDesc,
              applicationCategory: "BusinessApplication",
              operatingSystem: "All",
              browserRequirements: "Requires JavaScript",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "INR",
              },
              provider: buildOrganizationSchema(baseUrl),
              featureList: [
                "Live FGA Tracking ID status lookup (e.g., FGA-2026-1234)",
                "5-stage milestone tracking: Received, Pre-Auth (HRD/SDM), MEA Apostille/Attestation, Post-MEA (Embassy/MOFA), Dispatched",
                "Real-time delay notices and direct WhatsApp Delhi desk support",
                "Direct links to official government e-Sanad/MEA and UAE MOFA verification portals",
              ],
              potentialAction: {
                "@type": "SearchAction",
                name: "Track Document Attestation Order Status",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: `${trackUrl}?id={tracking_id}`,
                },
                "query-input": "required name=tracking_id",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: "How Fatima Global Attestation Order Tracking Works",
              description:
                "Three-step tracking workflow from receiving your document at our New Delhi desk to live HRD/MEA/Embassy updates and return delivery.",
              step: [
                {
                  "@type": "HowToStep",
                  position: 1,
                  name: "Receive",
                  text: "We receive your document at our Delhi desk.",
                },
                {
                  "@type": "HowToStep",
                  position: 2,
                  name: "Process",
                  text: "We update the status as it moves through HRD, MEA, and Embassy.",
                },
                {
                  "@type": "HowToStep",
                  position: 3,
                  name: "Deliver",
                  text: "You get live tracking until the document is dispatched back to you.",
                },
              ],
            },
            buildBreadcrumbSchema(baseUrl, [
              { name: "Home", path: "/" },
              { name: "Track & Verify", path: "/track-and-verify" },
              {
                name: "Fatima Global Order Tracking",
                path: "/track-document",
              },
            ]),
            buildFaqSchema(
              [
                CONSULTANT_Q8_TRACKING_ID,
                {
                  question: "What is an FGA Tracking ID?",
                  answer:
                    "FGA stands for Fatima Global Attestation. Once we receive your physical documents at our Mayur Vihar Phase 1, New Delhi office via courier, our team generates a unique FGA ID (e.g., FGA-2026-1234) so you can view the live status of your file.",
                },
                {
                  question:
                    "How long does it take for my FGA Tracking ID status to become active?",
                  answer:
                    "Please note that it may take 24 hours after document receipt at our Delhi desk for your FGA Tracking ID status to become active. If you cannot find your ID, WhatsApp us your registered mobile number.",
                },
                {
                  question:
                    "What are the 5 document stages shown in Fatima Global order tracking?",
                  answer:
                    "Your order progresses across five clear stages: Received, Pre-Auth (SDM / HRD / Mantralaya / Chamber), MEA (Apostille or Attestation), Post-MEA (Translation / Embassy / MOFA), and Dispatched.",
                },
              ],
              trackUrl,
              "Fatima Global Order Tracking FAQs"
            ),
          ],
    };
  }

  // 7B-0C. Dedicated Apostille Certificate Verification Guide ("/verify/apostille-certificate")
  if (cleanPath === "/verify/apostille-certificate") {
    const isCustomerSpecificQuery = hasCustomerQueryParams;
    const apostilleVerifyUrl = `${baseUrl}/verify/apostille-certificate`;
    const apostilleVerifyDesc =
      "Verify Indian MEA Apostille certificates online via e-Register and Check Status on India's e-Sanad portal. Check your Apostille Number or 'no.' Document ID.";
    const step1Img = `${baseUrl}/assets/aistudio/esanad_step1_doc_id.png`;
    const step2Img = `${baseUrl}/assets/aistudio/esanad_step2_portal.png`;
    const step3Img = `${baseUrl}/assets/aistudio/esanad_step3_result.png`;
    const step4Img = `${baseUrl}/assets/aistudio/esanad_eregister_crop.jpg`;

    return {
      path: "/verify/apostille-certificate",
      isFound: true,
      isIndexable: !isCustomerSpecificQuery,
      title: "Apostille Certificate Verification Online India | FATIMA GLOBAL",
      description: apostilleVerifyDesc,
      canonicalUrl: apostilleVerifyUrl,
      robots: isCustomerSpecificQuery ? "noindex, nofollow" : "index, follow",
      ogType: "article",
      ogImage: step1Img,
      jsonLd: isCustomerSpecificQuery
        ? []
        : [
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: "Apostille Certificate Verification Online – India",
              description: apostilleVerifyDesc,
              url: apostilleVerifyUrl,
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": apostilleVerifyUrl,
              },
              image: [
                step1Img,
                step2Img,
                step3Img,
                step4Img,
                `${baseUrl}/assets/aistudio/apostille_specimen_clean.jpg`,
              ],
              publisher: buildOrganizationSchema(baseUrl),
              ...buildContentTrustMetadata(baseUrl, {
                lastVerified: DEFAULT_LAST_VERIFIED_DATE,
                officialCitations: [
                  "https://esanad.nic.in/eregister",
                  "https://esanad.nic.in/checkStatus",
                  "https://www.mea.gov.in/apostille-and-attestation.htm",
                ],
              }),
            },
            buildBreadcrumbSchema(baseUrl, [
              { name: "Home", path: "/" },
              { name: "Track & Verify", path: "/track-and-verify" },
              {
                name: "Apostille Certificate Verification",
                path: "/verify/apostille-certificate",
              },
            ]),
            {
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: "How to Check and Verify an Indian MEA Apostille Certificate Online",
              description:
                "Step-by-step instructions to verify an Indian MEA Apostille certificate on e-Sanad e-Register (esanad.nic.in/eregister) and Check Status (esanad.nic.in/checkStatus).",
              totalTime: "PT2M",
              ...buildContentTrustMetadata(baseUrl, {
                lastVerified: DEFAULT_LAST_VERIFIED_DATE,
                officialCitations: [
                  "https://esanad.nic.in/eregister",
                  "https://esanad.nic.in/checkStatus",
                ],
              }),
              step: [
                {
                  "@type": "HowToStep",
                  position: 1,
                  name: "Find the Document ID next to 'no.' or Apostille Number on your sticker",
                  text: "Inspect the MEA Apostille sticker on the back of your certificate and note the Document ID printed next to 'no.' (do not enter the bottom 7- or 8-digit sticker serial number).",
                  image: step1Img,
                },
                {
                  "@type": "HowToStep",
                  position: 2,
                  name: "Check status on esanad.nic.in/checkStatus",
                  text: "Use https://esanad.nic.in/checkStatus with your Document ID or Application ID and Captcha, then click Submit.",
                  image: step2Img,
                },
                {
                  "@type": "HowToStep",
                  position: 3,
                  name: "Review your Check Status result",
                  text: "View the Application ID, Document ID, and verification status returned by e-Sanad Check Status.",
                  image: step3Img,
                },
                {
                  "@type": "HowToStep",
                  position: 4,
                  name: "Verify complete MEA record on e-Sanad e-Register (esanad.nic.in/eregister)",
                  text: "Open https://esanad.nic.in/eregister, enter your Apostille / Attestation Number and Captcha, and click Submit to view Issuing Authority, Applicant Name, Certificate Type, Passport Number, Status (Verified), Apostille Date, and Pre-Verified Authority.",
                  image: step4Img,
                },
              ],
            },
            buildFaqSchema(
              [
                {
                  question:
                    "What is the difference between e-Sanad e-Register and Check Status?",
                  answer:
                    "e-Register (https://esanad.nic.in/eregister) verifies an Apostille / Attestation Number and shows full certificate details including Applicant Name, Passport Number, Status (Verified), Apostille Date, and Pre-Verified Authority. Check Status (https://esanad.nic.in/checkStatus) looks up an Application ID or 'no.' Document ID.",
                },
                {
                  question:
                    "Which number should I enter on Check Status vs e-Register?",
                  answer:
                    "On Check Status, enter your Application ID or the Document ID next to 'no.' (not the bottom 7- or 8-digit serial number). On e-Register, enter the Apostille / Attestation Number and Captcha.",
                },
                {
                  question:
                    "What is the difference between my FGA Tracking ID and an MEA Apostille Document ID?",
                  answer:
                    "Your FGA Tracking ID (e.g., FGA-2026-1234) tracks your internal processing order on /track-document. The MEA Apostille Number and Document ID are printed on the government Apostille sticker for verification on esanad.nic.in.",
                },
              ],
              apostilleVerifyUrl,
              "Apostille Certificate Verification FAQs"
            ),
          ],
    };
  }

  // 7B. Legacy Document Tracking & Verification Page ("/apostille-tracking")
  // Customer-specific tracking URLs (e.g., ?token=... or ?id=...) are strictly noindex, nofollow
  if (cleanPath === "/apostille-tracking") {
    const isCustomerSpecificTracking = hasCustomerQueryParams;
    return {
      path: "/apostille-tracking",
      isFound: true,
      isIndexable: !isCustomerSpecificTracking,
      title:
        "Document Tracking & Verification | FATIMA GLOBAL ATTESTATION",
      description:
        "Track your Fatima Global Attestation order status (HRD, SDM, MEA, Embassy, Dispatched) and verify Government of India e-Sanad Apostilles online.",
      canonicalUrl: `${baseUrl}/apostille-tracking`,
      robots: isCustomerSpecificTracking
        ? "noindex, nofollow"
        : "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: isCustomerSpecificTracking
        ? []
        : [
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: "Document Tracking & Verification",
              description:
                "Track your document order and access official Apostille verification resources.",
              url: `${baseUrl}/apostille-tracking`,
              publisher: buildOrganizationSchema(baseUrl),
            },
            {
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Fatima Global Apostille Tracking & Verification Tool",
              url: `${baseUrl}/apostille-tracking`,
              applicationCategory: "BusinessApplication",
              operatingSystem: "All",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "INR",
              },
              provider: buildOrganizationSchema(baseUrl),
              potentialAction: {
                "@type": "SearchAction",
                name: "Track Apostille Order Status",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: `${baseUrl}/track-document?id={tracking_id}`,
                },
                "query-input": "required name=tracking_id",
              },
            },
            buildBreadcrumbSchema(baseUrl, [
              { name: "Home", path: "/" },
              { name: "Track & Verify", path: "/track-and-verify" },
              {
                name: "Document Tracking & Verification",
                path: "/apostille-tracking",
              },
            ]),
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: CONSULTANT_Q8_TRACKING_ID.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: CONSULTANT_Q8_TRACKING_ID.answer,
                  },
                },
                {
                  "@type": "Question",
                  name: "What is an FGA Tracking ID?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "FGA stands for Fatima Global Attestation. Once we receive your physical documents at our Mayur Vihar Phase 1, New Delhi office via courier, our team generates a unique FGA ID (e.g., FGA-2026-000184). You can use this ID on our 'Track My Documents' portal to see the live status of your file.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How soon will I get my FGA Tracking ID after sending documents?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "As soon as our team receives your courier and verifies the contents, we update our system and share your FGA Tracking ID via WhatsApp or Email, usually within 24 working hours of receipt.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What is the difference between the FGA Tracking ID and the MEA/e-Sanad Document ID?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "The FGA Tracking ID is our internal reference number to track your file's progress through Notary, SDM, MEA, and Embassy. The e-Sanad Document ID (or Sticker Number) is generated by the Government of India after the Apostille is completed. We provide both.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How do I check if my MEA Apostille is genuine?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Once we return your documents, you can check the authenticity of the MEA sticker using the official e-Sanad portal (if generated digitally) or by following the steps shown in our 'Verify Government Apostille' guide on this page.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is it safe to send my original documents via courier? What if they get lost?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "We understand original certificates are irreplaceable. We strongly recommend using a reputable, insured courier service (like Blue Dart or DTDC) with tracking. Once received at our Mayur Vihar Phase 1, New Delhi office, your documents are stored securely. We provide a unique FGA Tracking ID so you know exactly where your document is at every stage.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can I submit my documents directly to the MEA myself?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "No. As per official MEA guidelines, individuals cannot submit documents directly at the MEA counter. The collection and delivery of documents for attestation/apostille have been outsourced to authorized agencies. We act as your authorized coordinator to handle this submission for you.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What if my document is rejected by MEA or the Embassy?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "We do a 'Pre-Submission Scan Check' before you send originals. We check for common rejection reasons like laminated certificates, name mismatches, or unclear seals. If we spot an issue, we inform you immediately, saving you time and courier costs.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Are there any hidden charges after I send my documents?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "No. We provide a transparent quote before starting. The MEA government fee is fixed at ₹50 per document. Our service charge covers the coordination, SDM/HRD routing, and logistics. There are no surprise fees.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Why is my document stuck at HRD or Embassy for so many days?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Government processing times at State HRD and Embassies vary and are outside our direct control. However, your FGA Tracking ID will show you exactly which stage your document is at. You can also WhatsApp us for a specific update.",
                  },
                },
              ],
            },
          ],
    };
  }

  // 7B-2. UAE MOFA Attestation Verification Guide ("/mofa-verification" and aliases)
  if (
    cleanPath === "/verify/uae-mofa-attestation" ||
    cleanPath === "/mofa-verification" ||
    cleanPath === "/mofa-tracking" ||
    cleanPath === "/verify-mofa" ||
    cleanPath === "/guides/mofa-verification"
  ) {
    const isCustomerSpecificQuery = hasCustomerQueryParams;
    const mofaVerifyUrl = `${baseUrl}/mofa-verification`;
    const portalHomeCropUrl = `${baseUrl}/assets/aistudio/mofa_portal_home_crop.jpg`;
    const popupCropUrl = `${baseUrl}/assets/aistudio/mofa_popup_crop.jpg`;
    const captchaCropUrl = `${baseUrl}/assets/aistudio/mofa_captcha_crop.jpg`;

    return {
      path: "/mofa-verification",
      isFound: true,
      isIndexable: !isCustomerSpecificQuery,
      title: "Verify UAE MOFA Attestation Online | FATIMA GLOBAL",
      description:
        "Verify your UAE MOFA attested document online at verify.mofa.gov.ae. Step-by-step guide to check status, AEDA details, and download the verified PDF.",
      canonicalUrl: mofaVerifyUrl,
      robots: isCustomerSpecificQuery ? "noindex, nofollow" : "index, follow",
      ogType: "article",
      ogImage: portalHomeCropUrl,
      jsonLd: isCustomerSpecificQuery
        ? []
        : [
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: "Verify UAE MOFA Attestation Online",
              description:
                "Learn how to verify your UAE Ministry of Foreign Affairs (MOFA) attested document online using the official MOFA Verify portal. Follow our step-by-step guide to check document validity, view verification details and download the verified PDF.",
              url: mofaVerifyUrl,
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": mofaVerifyUrl,
              },
              image: [portalHomeCropUrl, popupCropUrl, captchaCropUrl],
              publisher: buildOrganizationSchema(baseUrl),
              ...buildContentTrustMetadata(baseUrl, {
                lastVerified: DEFAULT_LAST_VERIFIED_DATE,
                officialCitations: ["https://verify.mofa.gov.ae"],
              }),
            },
            buildBreadcrumbSchema(baseUrl, [
              { name: "Home", path: "/" },
              { name: "Track & Verify", path: "/track-and-verify" },
              {
                name: "UAE MOFA Attestation Verification",
                path: "/mofa-verification",
              },
            ]),
            {
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: "How to Verify UAE MOFA Attestation Online on verify.mofa.gov.ae",
              description:
                "Step-by-step guide to verify UAE Ministry of Foreign Affairs (MOFA) attested documents online, check document validity details, and download the verified PDF.",
              totalTime: "PT2M",
              ...buildContentTrustMetadata(baseUrl, {
                lastVerified: DEFAULT_LAST_VERIFIED_DATE,
                officialCitations: ["https://verify.mofa.gov.ae"],
              }),
              step: [
                {
                  "@type": "HowToStep",
                  position: 1,
                  name: "Open the Official MOFA Verify Portal",
                  text: "Visit the official UAE Ministry of Foreign Affairs verification portal at https://verify.mofa.gov.ae.",
                },
                {
                  "@type": "HowToStep",
                  position: 2,
                  name: 'Click "Document Status"',
                  text: 'On the official MOFA Verify homepage, click the "Document Status" button to open the verification form.',
                  image: portalHomeCropUrl,
                },
                {
                  "@type": "HowToStep",
                  position: 3,
                  name: "Document Verification Popup",
                  text: 'Clicking "Document Status" opens the "Document Verification" popup containing fields for Attestation Number, Attested Date, and Select Image CAPTCHA.',
                  image: popupCropUrl,
                },
                {
                  "@type": "HowToStep",
                  position: 4,
                  name: "Enter Attestation Number",
                  text: "Locate the attestation reference number under Attestation Details on your UAE MOFA certificate (beginning with AEDA) and enter the complete number into the Attestation Number field.",
                },
                {
                  "@type": "HowToStep",
                  position: 5,
                  name: "Enter Attested Date",
                  text: 'Find the Issue Date printed under Attestation Details on your UAE MOFA certificate and enter that same date in the portal\'s "Attested Date" field.',
                },
                {
                  "@type": "HowToStep",
                  position: 6,
                  name: "Select the CAPTCHA Image",
                  text: 'Read the English image name displayed next to "Select Image" (for example, [camel] or [Palm tree]), select the matching picture below it (images and order change dynamically in each session), and click Submit.',
                  image: captchaCropUrl,
                },
                {
                  "@type": "HowToStep",
                  position: 7,
                  name: "View Verification Result",
                  text: 'After submission, the portal displays "Valid document" confirming digital signature by the Ministry of Foreign Affairs, along with "Document Info" and "Done" buttons.',
                },
                {
                  "@type": "HowToStep",
                  position: 8,
                  name: "View Document Details and Download PDF",
                  text: 'Click "Document Info" to review Request Number, Reference Number, Attested On, Status, Requestor Name, Created On, and Document Type, then click Download to save the complete verified PDF.',
                },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Where do I find my UAE MOFA Attestation Number (AEDA)?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Look under Attestation Details or Document Verification on your UAE Ministry of Foreign Affairs (MOFA) digital certificate. Your Reference Number starts with 'AEDA'. Enter the complete reference number printed on your certificate in the Attestation Number field.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Why does my certificate say 'Issue Date' while the portal asks for 'Attested Date'?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "On your UAE MOFA certificate, the date is labelled 'Issue Date' under Attestation Details (for example, 24-Sep-2027). When verifying online at verify.mofa.gov.ae, enter that same Issue Date into the portal's 'Attested Date' field.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How does the 'Select Image' CAPTCHA work on the official UAE MOFA portal?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Read the English word shown next to 'Select Image' (for example, [camel] or [Palm tree]) and click the matching icon picture directly below it before clicking Submit. CAPTCHA words and icon positions change randomly every time, so always match the word currently displayed on your screen.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What details appear when I click 'Document Info' after verification?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "After successful verification showing 'Valid document', clicking 'Document Info' displays available record details including Request Number, Reference Number, Attested On, Status, Requestor Name, Created On, and Document Type.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What does the downloaded UAE MOFA verified PDF include?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Clicking Download saves the complete verified PDF, which may include your original certificate page, previous Indian attestation stamps (Notary/SDM/MEA), and the UAE MOFA attestation certificate. The AEDA reference number may also appear at the bottom of the document pages.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is UAE MOFA verification performed on Fatima Global Attestation's website?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "No. Official verification is performed exclusively on the UAE Ministry of Foreign Affairs portal (https://verify.mofa.gov.ae). This page is an independent step-by-step instructional guide to help you verify your certificate safely.",
                  },
                },
              ],
            },
          ],
    };
  }

  // 7C. Visa Checklist Hub Page ("/visa-checklist") and Individual Checklists ("/visa-checklist/*")
  if (cleanPath === "/visa-checklist" || cleanPath === "/visa-checklists") {
    const pageUrl = `${baseUrl}/visa-checklist`;
    return {
      path: "/visa-checklist",
      isFound: true,
      isIndexable: true,
      title:
        "Visa Document Checklists (64 Countries) | Apostille & Attestation",
      description:
        "Student & Work Visa document checklists for 64 countries from India. Check mandatory State HRD, SDM, MEA Apostille, Embassy Attestation & Translation.",
      canonicalUrl: pageUrl,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        buildOrganizationSchema(baseUrl),
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${pageUrl}#webpage`,
          name: "Student & Work Visa Document Checklists by Destination Country",
          description:
            "Interactive directory of 64 countries' Student Visa and Work Visa document checklists from India, highlighting required State HRD, SDM, MEA Apostille, Embassy Legalization, and Certified Translation steps.",
          url: pageUrl,
          inLanguage: "en-IN",
          publisher: buildOrganizationSchema(baseUrl),
        },
        {
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${pageUrl}#service`,
          name: "Visa Document Apostille, Embassy Attestation & Certified Translation Services",
          serviceType:
            "Student & Work Visa Document Authentication and Translation",
          description:
            "End-to-end State HRD, SDM, MEA Hague Apostille, Foreign Embassy Attestation, MOFA Legalization, and Certified Translation for Indian Student and Work Visa applicants across 64 destination countries.",
          url: pageUrl,
          provider: buildOrganizationSchema(baseUrl),
          areaServed: [
            { "@type": "Country", name: "India" },
            { "@type": "City", name: "New Delhi" },
          ],
        },
        buildFaqSchema(
          VISA_HUB_FAQS,
          pageUrl,
          "Frequently Asked Questions — Student & Work Visa Document Checklists"
        ),
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          { name: "Visa Checklist Directory", path: "/visa-checklist" },
        ]),
      ],
    };
  }

  const matchedVisaChecklist =
    cleanPath.startsWith("/visa-checklist/") ||
    cleanPath.startsWith("/visa-checklists/")
      ? getVisaChecklistByPath(cleanPath)
      : undefined;
  if (matchedVisaChecklist) {
    const pageUrl = `${baseUrl}${matchedVisaChecklist.slug}`;
    const legalizationLabel = matchedVisaChecklist.isHagueMember
      ? "MEA Hague Apostille"
      : `${matchedVisaChecklist.countryName} Embassy Attestation & MOFA`;
    return {
      path: matchedVisaChecklist.slug,
      isFound: true,
      isIndexable: true,
      title: matchedVisaChecklist.seoTitle,
      description: matchedVisaChecklist.metaDescription,
      canonicalUrl: pageUrl,
      robots: "index, follow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          name: matchedVisaChecklist.h1,
          description: matchedVisaChecklist.metaDescription,
          url: pageUrl,
          inLanguage: "en-IN",
          publisher: buildOrganizationSchema(baseUrl),
          ...buildContentTrustMetadata(baseUrl, {
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
          }),
        },
        {
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${pageUrl}#service`,
          name: `${matchedVisaChecklist.countryName} ${matchedVisaChecklist.visaTypeDisplay} Document ${
            matchedVisaChecklist.isHagueMember ? "Apostille" : "Attestation"
          } & Translation Assistance`,
          serviceType: `${legalizationLabel} and Certified Translation for ${matchedVisaChecklist.countryName} ${matchedVisaChecklist.visaTypeDisplay}`,
          description: matchedVisaChecklist.importantInfoText,
          provider: buildOrganizationSchema(baseUrl),
          ...buildContentTrustMetadata(baseUrl, {
            lastVerified: DEFAULT_LAST_VERIFIED_DATE,
          }),
          areaServed: {
            "@type": "Country",
            name: "India",
          },
          url: pageUrl,
        },
        buildBreadcrumbSchema(baseUrl, [
          { name: "Home", path: "/" },
          {
            name: "Visa Checklist",
            path: "/visa-checklist",
          },
          {
            name: `${matchedVisaChecklist.countryName} ${matchedVisaChecklist.visaTypeDisplay} Checklist`,
            path: matchedVisaChecklist.slug,
          },
        ]),
        buildFaqSchema(
          matchedVisaChecklist.faqs,
          pageUrl,
          `${matchedVisaChecklist.countryName} ${matchedVisaChecklist.visaTypeDisplay} Document Checklist FAQs`
        ),
      ],
    };
  }

  // 8. Internal Administration Routes (Non-Indexable)
  if (
    cleanPath === "/admin" ||
    cleanPath === "/admin/tracking-manage" ||
    cleanPath === "/blog-manage" ||
    cleanPath === "/knowledge-admin" ||
    cleanPath === "/tracking-admin"
  ) {
    const adminTitle =
      cleanPath === "/admin"
        ? "Admin Login | FATIMA GLOBAL ATTESTATION"
        : cleanPath === "/knowledge-admin"
        ? "Knowledge Base Administration | FATIMA GLOBAL ATTESTATION"
        : cleanPath === "/tracking-admin" ||
          cleanPath === "/admin/tracking-manage"
        ? "Document Tracking Management | Admin Console | FATIMA GLOBAL ATTESTATION"
        : "Blog & Knowledge Management | FATIMA GLOBAL ATTESTATION";
    return {
      path: cleanPath,
      isFound: true,
      isIndexable: false,
      title: adminTitle,
      description:
        "Internal administration console for Fatima Global Attestation.",
      canonicalUrl: `${baseUrl}${cleanPath}`,
      robots: "noindex, nofollow",
      ogType: "website",
      ogImage: defaultImage,
      jsonLd: [],
    };
  }

  // 9. Unknown / 404 Not Found Route
  return {
    path: cleanPath,
    isFound: false,
    isIndexable: false,
    title: "Page Not Found (404) | FATIMA GLOBAL ATTESTATION",
    description:
      "The requested page could not be found. Explore document apostille, SDM and MEA attestation, translation, and embassy legalization services in India.",
    canonicalUrl: `${baseUrl}/`,
    robots: "noindex, nofollow",
    ogType: "website",
    ogImage: defaultImage,
    jsonLd: [],
  };
}

/**
 * Updates document head tags (title, meta description, OpenGraph, Twitter,
 * canonical URL, and JSON-LD structured data including FAQPage schema) in the
 * browser on SPA route changes or when a user selects a new country or visa type.
 */
export function applyRouteSEO(pathname: string): RouteSEOMetadata {
  const fullPathWithSearch =
    typeof window !== "undefined" && window.location.search
      ? `${pathname.split("?")[0]}${window.location.search}`
      : pathname;
  const seo = resolveRouteSEO(fullPathWithSearch);
  if (typeof document === "undefined") return seo;

  document.title = seo.title;

  const setMeta = (
    selector: string,
    attr: "name" | "property",
    key: string,
    content: string
  ) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };

  const robotsDirective =
    seo.robots === "index, follow"
      ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      : seo.robots;

  setMeta('meta[name="description"]', "name", "description", seo.description);
  setMeta('meta[name="robots"]', "name", "robots", robotsDirective);
  setMeta(
    'meta[name="author"]',
    "name",
    "author",
    "Fatima Global Documentation & Consular Compliance Desk"
  );
  setMeta(
    'meta[name="last-verified"]',
    "name",
    "last-verified",
    DEFAULT_LAST_VERIFIED_DATE
  );

  setMeta('meta[property="og:type"]', "property", "og:type", seo.ogType);
  setMeta('meta[property="og:title"]', "property", "og:title", seo.title);
  setMeta(
    'meta[property="og:description"]',
    "property",
    "og:description",
    seo.description
  );
  setMeta('meta[property="og:url"]', "property", "og:url", seo.canonicalUrl);
  setMeta('meta[property="og:image"]', "property", "og:image", seo.ogImage);

  setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
  setMeta('meta[name="twitter:title"]', "name", "twitter:title", seo.title);
  setMeta(
    'meta[name="twitter:description"]',
    "name",
    "twitter:description",
    seo.description
  );
  setMeta('meta[name="twitter:image"]', "name", "twitter:image", seo.ogImage);

  let canonicalEl = document.querySelector(
    'link[rel="canonical"]'
  ) as HTMLLinkElement | null;
  if (!canonicalEl) {
    canonicalEl = document.createElement("link");
    canonicalEl.setAttribute("rel", "canonical");
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute("href", seo.canonicalUrl);

  // Synchronize hreflang alternates with the active canonical URL so subpages never conflict with "/"
  const hreflangKeys = ["en-in", "en", "x-default"] as const;
  for (const langKey of hreflangKeys) {
    let altEl = document.querySelector(
      `link[rel="alternate"][hreflang="${langKey}"]`
    ) as HTMLLinkElement | null;
    if (seo.isIndexable) {
      if (!altEl) {
        altEl = document.createElement("link");
        altEl.setAttribute("rel", "alternate");
        altEl.setAttribute("hreflang", langKey);
        document.head.appendChild(altEl);
      }
      altEl.setAttribute("href", seo.canonicalUrl);
    } else if (altEl) {
      altEl.remove();
    }
  }

  // Sync route-level JSON-LD script (WebPage, BreadcrumbList, Service & FAQPage)
  // Idempotent check avoids re-serializing and mutating <head> if already synced for this exact route
  const existingRouteSchema = document.getElementById(
    "fga-route-structured-data"
  ) as HTMLScriptElement | null;
  if (
    existingRouteSchema &&
    existingRouteSchema.dataset.routeKey === fullPathWithSearch &&
    seo.jsonLd.length > 0
  ) {
    reconcileDynamicFaqSchema();
    stripBreadcrumbFromRouteStructuredData();
    return seo;
  }
  if (existingRouteSchema) {
    existingRouteSchema.remove();
  }
  if (seo.jsonLd.length > 0) {
    const script = document.createElement("script");
    script.id = "fga-route-structured-data";
    script.type = "application/ld+json";
    script.dataset.routeKey = fullPathWithSearch;
    script.text = JSON.stringify(seo.jsonLd);
    document.head.appendChild(script);
  }

  // Ensure any live mounted React FAQ sections and <BreadcrumbSchema /> own their single canonical scripts
  reconcileDynamicFaqSchema();
  stripBreadcrumbFromRouteStructuredData();

  return seo;
}

function escapeStaticHtml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Generates a static semantic HTML (<noscript>) snapshot containing the page's
 * H1 heading, introductory summary, key steps/sections, and FAQs for search engine
 * crawlers across all Services, Countries, Translations, Locations, Visa Checklists, and Blog routes.
 */
export function buildStaticRouteSeoNoscript(rawPathname: string): string {
  const rawCleanPath =
    !rawPathname || rawPathname === "/"
      ? "/"
      : rawPathname.split("?")[0].replace(/\/+$/, "") || "/";
  const resolvedRoute = resolveRouteSEO(rawPathname);
  const cleanPath = resolvedRoute.isFound ? resolvedRoute.path : rawCleanPath;

  // 1. Visa Checklists (/visa-checklist/[slug])
  if (cleanPath.startsWith("/visa-checklist/")) {
    const checklist = getVisaChecklistByPath(cleanPath);
    if (checklist) {
      const cardsHtml = checklist.requirementCards
        .map(
          (card) =>
            `<section><h2>${escapeStaticHtml(
              card.categoryTitle
            )} — ${escapeStaticHtml(card.badgeText)}</h2><p>${escapeStaticHtml(
              card.documentsText
            )}</p></section>`
        )
        .join("");
      const faqsHtml = checklist.faqs
        .map(
          (f) =>
            `<div><h3>${escapeStaticHtml(f.question)}</h3><p>${escapeStaticHtml(
              f.answer
            )}</p></div>`
        )
        .join("");
      return `<noscript id="fga-static-seo-snapshot"><article><h1>${escapeStaticHtml(
        checklist.h1
      )}</h1><p>${escapeStaticHtml(checklist.subtitle)}</p><h2>${escapeStaticHtml(
        checklist.importantInfoTitle
      )}</h2><p>${escapeStaticHtml(
        checklist.importantInfoText
      )}</p>${cardsHtml}${faqsHtml}</article></noscript>`;
    }
  }

  // 2. Dedicated Service, Guide & City/State Location Pages (/services/*, /guides/*, /locations/*)
  const dedicatedPage = getDedicatedPageByPath(cleanPath);
  if (dedicatedPage) {
    const sectionsHtml = dedicatedPage.sections
      .slice(0, 4)
      .map(
        (sec) =>
          `<section><h2>${escapeStaticHtml(sec.title)}</h2>${
            sec.paragraphs && sec.paragraphs.length > 0
              ? sec.paragraphs
                  .map((p) => `<p>${escapeStaticHtml(p)}</p>`)
                  .join("")
              : ""
          }</section>`
      )
      .join("");
    const faqsHtml = dedicatedPage.faqs
      .slice(0, 6)
      .map(
        (f) =>
          `<div><h3>${escapeStaticHtml(f.question)}</h3><p>${escapeStaticHtml(
            f.answer
          )}</p></div>`
      )
      .join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>${escapeStaticHtml(
      dedicatedPage.h1
    )}</h1><p>${escapeStaticHtml(
      dedicatedPage.intro
    )}</p>${sectionsHtml}${faqsHtml}</article></noscript>`;
  }

  // 3. Specialized Service Pathways (SERVICES)
  const normalizedNoscriptServicePath =
    cleanPath === "/services/personal-document-attestation"
      ? "/personal-document-attestation"
      : cleanPath;
  const service = SERVICES.find((s) => s.slug === normalizedNoscriptServicePath);
  if (service) {
    const stepsHtml = (service.stepByStepProcess || [])
      .map(
        (st) =>
          `<li><strong>${escapeStaticHtml(st.title)}:</strong> ${escapeStaticHtml(
            st.description
          )}</li>`
      )
      .join("");
    const eligibleHtml = (service.eligibleDocuments || [])
      .map(
        (cat) =>
          `<div><h3>${escapeStaticHtml(cat.category)}</h3><ul>${cat.items
            .map((item) => `<li>${escapeStaticHtml(item)}</li>`)
            .join("")}</ul></div>`
      )
      .join("");
    const personalGuideLinksHtml =
      service.slug === "/personal-document-attestation"
        ? `<h2>Dedicated Personal Document Guides</h2><ul><li><a href="/documents/birth-certificate-apostille">Birth Certificate Apostille &amp; Attestation</a></li><li><a href="/documents/marriage-certificate-apostille">Marriage Certificate Apostille &amp; Attestation</a></li><li><a href="/documents/pcc-passport-office-rpo-apostille">Police Clearance Certificate (PCC) Apostille</a></li><li><a href="/documents/single-status-unmarried-certificate-apostille">Single Status / Unmarried Affidavit Apostille</a></li><li><a href="/documents/death-certificate-apostille">Death Certificate Apostille</a></li><li><a href="/documents/personal-power-of-attorney-poa-apostille">Personal Power of Attorney (POA) Apostille</a></li><li><a href="/documents/divorce-decree-court-order-apostille">Divorce Decree Apostille</a></li><li><a href="/documents/adoption-deed-order-apostille">Adoption Deed / Court Order Apostille</a></li></ul>`
        : "";
    const faqsHtml = (service.faqs || [])
      .map(
        (f) =>
          `<div><h3>${escapeStaticHtml(f.question)}</h3><p>${escapeStaticHtml(
            f.answer
          )}</p></div>`
      )
      .join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>${escapeStaticHtml(
      service.title
    )}</h1><p>${escapeStaticHtml(
      service.intro
    )}</p><h2>Step-by-Step Authentication Process</h2><ul>${stepsHtml}</ul>${eligibleHtml}${personalGuideLinksHtml}<h2>Frequently Asked Questions</h2>${faqsHtml}</article></noscript>`;
  }

  // 4. Country Detail Pages (/countries/[slug])
  if (cleanPath.startsWith("/countries/") && cleanPath !== "/countries") {
    const country = getCountryBySlug(cleanPath);
    if (country) {
      const stepsHtml = (country.stepByStepProcess || [])
        .map(
          (st) =>
            `<li><strong>${escapeStaticHtml(
              st.title
            )}:</strong> ${escapeStaticHtml(st.description)}</li>`
        )
        .join("");
      const faqsHtml = getCountryFaqs(country)
        .map(
          (f) =>
            `<div><h3>${escapeStaticHtml(f.question)}</h3><p>${escapeStaticHtml(
              f.answer
            )}</p></div>`
        )
        .join("");
      const legalNoticeHtml = country.importantLegalNotice
        ? `<section aria-label="${escapeStaticHtml(
            country.importantLegalNotice.heading
          )}"><h2>${escapeStaticHtml(
            country.importantLegalNotice.heading
          )}</h2><p>${escapeStaticHtml(
            country.importantLegalNotice.summaryText
          )}</p><p><strong>${escapeStaticHtml(
            country.importantLegalNotice.requiredHeading
          )}</strong> ${escapeStaticHtml(
            country.importantLegalNotice.requiredText
          )}</p></section>`
        : "";
      const expertTipNotesHtml =
        country.expertTip?.notes && country.expertTip.notes.length > 0
          ? `<ul>${country.expertTip.notes
              .map(
                (n) =>
                  `<li><strong>${escapeStaticHtml(
                    n.title
                  )}:</strong> ${escapeStaticHtml(n.detail)}</li>`
              )
              .join("")}</ul>`
          : "";
      const expertTipHtml = country.expertTip
        ? `<section aria-label="${escapeStaticHtml(
            country.expertTip.heading
          )}"><h2>${escapeStaticHtml(
            country.expertTip.heading
          )}</h2><p>${escapeStaticHtml(
            country.expertTip.keyTakeaway
          )}</p>${expertTipNotesHtml}<p>${escapeStaticHtml(
            country.expertTip.consultantInsight
          )}</p></section>`
        : "";
      return `<noscript id="fga-static-seo-snapshot"><article><h1>${escapeStaticHtml(
        country.h1
      )}</h1>${legalNoticeHtml}${expertTipHtml}<p>${escapeStaticHtml(
        country.summary
      )}</p><ul>${stepsHtml}</ul>${faqsHtml}</article></noscript>`;
    }
  }

  // 5. Language Translation Pages (/translation/[slug])
  if (cleanPath.startsWith("/translation/")) {
    const langPage = getLanguageTranslationByPath(cleanPath);
    if (langPage) {
      const faqsHtml = (langPage.faqs || [])
        .map(
          (f) =>
            `<div><h3>${escapeStaticHtml(f.question)}</h3><p>${escapeStaticHtml(
              f.answer
            )}</p></div>`
        )
        .join("");
      return `<noscript id="fga-static-seo-snapshot"><article><h1>${escapeStaticHtml(
        langPage.h1
      )}</h1><p>${escapeStaticHtml(
        (langPage.introParagraphs && langPage.introParagraphs[0]) ||
          langPage.metaDescription
      )}</p>${faqsHtml}</article></noscript>`;
    }
  }

  // 5B. Dedicated Document Pages (/documents/[slug] — 69 Indian documents across 5 categories)
  if (cleanPath.startsWith("/documents/")) {
    const docEntry = getDocumentByPath(cleanPath);
    if (docEntry) {
      const stepsHtml = docEntry.steps
        .map(
          (st) =>
            `<li><strong>${escapeStaticHtml(st.heading)}:</strong> ${escapeStaticHtml(
              st.detail
            )}</li>`
        )
        .join("");
      const faqsHtml = docEntry.faqs
        .map(
          (f) =>
            `<div><h3>${escapeStaticHtml(f.question)}</h3><p>${escapeStaticHtml(
              f.answer
            )}</p></div>`
        )
        .join("");
      const citationsHtml = docEntry.officialCitations
        .map(
          (c) =>
            `<li><a href="${escapeStaticHtml(c.url)}">${escapeStaticHtml(
              c.label
            )}</a></li>`
        )
        .join("");
      return `<noscript id="fga-static-seo-snapshot"><article><h1>${escapeStaticHtml(
        docEntry.h1
      )}</h1><p>${escapeStaticHtml(
        docEntry.humanStoryLead
      )}</p><p><strong>Issuing Authorities:</strong> ${escapeStaticHtml(
        docEntry.issuingAuthorities
      )}</p><p><strong>Hague Apostille Route:</strong> ${escapeStaticHtml(
        docEntry.hagueRouteSummary
      )}</p><p><strong>Non-Hague Embassy Route:</strong> ${escapeStaticHtml(
        docEntry.nonHagueRouteSummary
      )}</p><ol>${stepsHtml}</ol>${faqsHtml}${
        citationsHtml ? `<ul>${citationsHtml}</ul>` : ""
      }</article></noscript>`;
    }
  }

  // 6. Blog / Knowledge Centre Articles (/blog/[slug])
  if (cleanPath.startsWith("/blog/") && cleanPath !== "/blog") {
    const slug = cleanPath.replace("/blog/", "");
    const post = INITIAL_BLOG_POSTS.find((p) => p.slug === slug);
    if (post) {
      const faqsHtml = (post.faqs || [])
        .map(
          (f) =>
            `<div><h3>${escapeStaticHtml(f.question)}</h3><p>${escapeStaticHtml(
              f.answer
            )}</p></div>`
        )
        .join("");
      const sourcesHtml = (post.officialSources || [])
        .map(
          (src) =>
            `<li><a href="${escapeStaticHtml(src.url)}">${escapeStaticHtml(
              src.name
            )}</a> (${escapeStaticHtml(src.url)})</li>`
        )
        .join("");
      return `<noscript id="fga-static-seo-snapshot"><article><h1>${escapeStaticHtml(
        post.title
      )}</h1><p><strong>Author:</strong> ${escapeStaticHtml(
        post.author.name
      )} (${escapeStaticHtml(
        post.author.role
      )}) | <strong>Last Verified:</strong> ${escapeStaticHtml(
        post.updatedDate
      )}</p><p>${escapeStaticHtml(post.excerpt)}</p><div>${escapeStaticHtml(
        post.content
      )}</div>${
        faqsHtml ? `<section><h2>Frequently Asked Questions</h2>${faqsHtml}</section>` : ""
      }${
        sourcesHtml
          ? `<section><h2>Official Government &amp; Treaty Sources</h2><ul>${sourcesHtml}</ul></section>`
          : ""
      }</article></noscript>`;
    }
  }

  // 7. Homepage (/) — Complete Entity, Service, Country Route & Why Choose Us Summary for AI Crawlers
  if (cleanPath === "/") {
    const servicesListHtml = SERVICES.map(
      (s) =>
        `<li><strong>${escapeStaticHtml(s.title)} (${escapeStaticHtml(
          s.slug
        )}):</strong> ${escapeStaticHtml(s.intro)}</li>`
    ).join("");
    const topFaqsHtml = GENERAL_FAQS.slice(0, 8)
      .map(
        (f) =>
          `<div><h3>${escapeStaticHtml(f.question)}</h3><p>${escapeStaticHtml(
            f.answer
          )}</p></div>`
      )
      .join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Document Apostille, MEA Attestation &amp; Embassy Legalization Services in India — Fatima Global Attestation</h1><p>Fatima Global Attestation is an independent private documentation consultancy based at 147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, India (Phone/WhatsApp: ${escapeStaticHtml(
      BUSINESS_CONFIG.displayPhone
    )}, Email: ${escapeStaticHtml(
      BUSINESS_CONFIG.email
    )}). We coordinate end-to-end authentication of Indian Educational, Personal, and Commercial documents for international use across 120+ Hague Convention and Non-Hague countries.</p><section><h2>Core Document Authentication &amp; Legalization Pathways</h2><ul>${servicesListHtml}</ul></section><section><h2>Indian Document Categories Handled</h2><ul><li><strong>Educational Documents:</strong> University Degrees (B.Tech, MBA, MBBS, B.Sc, B.Com, Nursing), Diplomas, Consolidated Marksheets, Transcripts, and CBSE/ICSE School Certificates via State HRD, Delhi SDM, or e-Sanad pre-authentication followed by MEA Apostille or Embassy Attestation.</li><li><strong>Personal (Non-Educational) Documents:</strong> Birth Certificates, Marriage Certificates, Police Clearance Certificates (PCC), Death Certificates, Single Status Affidavits, Power of Attorney (POA), and Medical Certificates via Notary, SDM / State Home Department (GAD), and MEA.</li><li><strong>Commercial &amp; Export Documents:</strong> Certificate of Incorporation, Board Resolutions, Commercial Invoices, Certificates of Origin, Agency Agreements, and Corporate Power of Attorney via Chamber of Commerce endorsement, MEA Attestation/Apostille, and Foreign Embassy Legalization.</li></ul></section><section><h2>Country-Specific Legalization Rules (Hague vs. Non-Hague vs. Saudi &amp; Germany Exceptions)</h2><ul><li><strong>Hague Apostille Countries:</strong> Includes Oman, Bahrain, Vietnam (since September 11, 2026), Italy, France, Spain, Netherlands, Poland, USA, UK, Australia, and Canada (since January 2024). Standard Indian public documents receive the computer-generated MEA QR Apostille sticker.</li><li><strong>Embassy &amp; MOFA Legalization Countries:</strong> Includes United Arab Emirates (UAE), Saudi Arabia (Indian MEA Apostille is NOT accepted despite Hague membership—requires State HRD → MEA → Saudi Cultural Attaché → Saudi Embassy → Saudi MOFA), Qatar, Kuwait, China, Egypt, Thailand, and Taiwan.</li><li><strong>Germany Special Treaty Rule (HCCH Article 12 Objection):</strong> Germany maintains a formal Article 12 objection to Indian Apostilles. Indian Apostilles are not accepted by German authorities; academic applicants require APS India verification (aps-india.de), civil documents may require German Embassy verification, and commercial Powers of Attorney require direct signature certification at a German Mission in India.</li></ul></section><section><h2>Why Choose Fatima Global Attestation?</h2><ul><li><strong>Pre-Submission WhatsApp Scan Audit:</strong> We inspect document scans for name mismatches, missing registrar seals, or plastic lamination before you courier originals.</li><li><strong>Safe Back-Window Preparation for Laminated Certificates:</strong> MEA and Embassies reject stamps on plastic film; our Delhi desk carefully prepares a back stamping window without touching front ink or holograms.</li><li><strong>Strict Physical Document Safety Protocol:</strong> CCTV-logged unboxing, acid-free waterproof sleeves, no staples or holes through original certificates, and locked steel storage in Mayur Vihar Phase 1, New Delhi.</li><li><strong>Live Online Status Tracking:</strong> Real-time milestone tracking at /apostille-tracking plus high-resolution WhatsApp scan proof before insured BlueDart/DTDC/DHL return dispatch.</li><li><strong>Transparent Itemized Quotations:</strong> Clear breakdown of official government fees, embassy consular charges, translation fees, and service coordination charges upfront.</li></ul></section><section><h2>Frequently Asked Questions</h2>${topFaqsHtml}</section><section><h2>Official Authorities &amp; Verification Notice</h2><p>Official government rules are governed by the Ministry of External Affairs, Government of India (mea.gov.in), the e-Sanad Portal (esanad.nic.in), the Hague Conference on Private International Law (hcch.net), APS India (aps-india.de), and respective foreign embassies in New Delhi. Fatima Global Attestation is an independent private consultancy and is not affiliated with any government ministry or embassy. Always verify specific document requirements with your receiving university, employer, or embassy.</p></section></article></noscript>`;
  }

  // 7.5 Why Choose Us vs. Authorized Submission Counters (/why-choose-us)
  if (cleanPath === "/why-choose-us") {
    const rowsHtml = WHY_CHOOSE_US_COMPARISON_ROWS.map(
      (r) =>
        `<tr><td><strong>${escapeStaticHtml(r.criterion)}</strong></td><td><strong>${escapeStaticHtml(
          r.authorizedCenterTitle
        )}:</strong> ${escapeStaticHtml(
          r.authorizedCenterDetail
        )}</td><td><strong>${escapeStaticHtml(
          r.fatimaGlobalTitle
        )}:</strong> ${escapeStaticHtml(r.fatimaGlobalDetail)}</td></tr>`
    ).join("");
    const scenariosHtml = REAL_APPLICANT_SCENARIOS.map(
      (s) =>
        `<div><h3>${escapeStaticHtml(s.title)}</h3><p>${escapeStaticHtml(
          s.humanStakes
        )}</p><p><strong>At an Authorized Submission Counter:</strong> ${escapeStaticHtml(
          s.counterOutcome
        )}</p><p><strong>With Fatima Global Attestation:</strong> ${escapeStaticHtml(
          s.fatimaGlobalSolution
        )}</p></div>`
    ).join("");
    const faqsHtml = WHY_CHOOSE_US_FAQS.map(
      (f) =>
        `<div><h3>${escapeStaticHtml(f.question)}</h3><p>${escapeStaticHtml(
          f.answer
        )}</p></div>`
    ).join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>${escapeStaticHtml(
      WHY_CHOOSE_US_META.h1
    )}</h1><p>${escapeStaticHtml(
      WHY_CHOOSE_US_META.subtitle
    )}</p><section><h2>${escapeStaticHtml(
      WHY_CHOOSE_US_DIRECT_VERDICT.heading
    )}</h2><p>${escapeStaticHtml(
      WHY_CHOOSE_US_DIRECT_VERDICT.summary
    )}</p><p>${escapeStaticHtml(
      WHY_CHOOSE_US_DIRECT_VERDICT.lastReviewedNote
    )}</p></section><section><h2>Side-by-Side Comparison: Authorized Submission Counters vs. Fatima Global Attestation</h2><table><thead><tr><th>Evaluation Factor</th><th>Authorized Submission Counters</th><th>Fatima Global Attestation (Expert Advisory)</th></tr></thead><tbody>${rowsHtml}</tbody></table></section><section><h2>Real-World Cases from Our New Delhi Desk</h2>${scenariosHtml}</section><section><h2>Founder's Note</h2><blockquote>"${escapeStaticHtml(
      FOUNDER_COMPARISON_QUOTE.quote
    )}" — ${escapeStaticHtml(FOUNDER_COMPARISON_QUOTE.author)}, ${escapeStaticHtml(
      FOUNDER_COMPARISON_QUOTE.role
    )}</blockquote></section><section><h2>Related Safety &amp; Lamination Protocols</h2><ul><li><a href="/document-safety">Document Safety &amp; Originals Custody Protocol</a></li><li><a href="/guides/remove-lamination">Safe Back-Window Lamination Removal Guide</a></li></ul></section><section><h2>Frequently Asked Questions</h2>${faqsHtml}</section></article></noscript>`;
  }

  // 7.6 Pricing & Fee Transparency Matrix (/pricing)
  if (
    cleanPath === "/pricing" ||
    cleanPath === "/fees" ||
    cleanPath === "/attestation-charges" ||
    cleanPath === "/apostille-fees"
  ) {
    const feeRowsHtml = FEE_TRANSPARENCY_ROWS.map(
      (r) =>
        `<tr><td><strong>${escapeStaticHtml(r.routeTitle)}</strong><br/>${escapeStaticHtml(
          r.routeSubtitle
        )}</td><td><strong>${escapeStaticHtml(
          r.governmentFee.headline
        )}</strong> — ${escapeStaticHtml(
          r.governmentFee.detail
        )}</td><td><strong>${escapeStaticHtml(
          r.universityHrdFee.headline
        )}</strong> — ${escapeStaticHtml(
          r.universityHrdFee.detail
        )}</td><td><strong>${escapeStaticHtml(
          r.embassyMofaFee.headline
        )}</strong> — ${escapeStaticHtml(
          r.embassyMofaFee.detail
        )}</td><td><strong>${escapeStaticHtml(
          r.serviceFee.headline
        )}</strong> — ${escapeStaticHtml(r.serviceFee.detail)}</td></tr>`
    ).join("");
    const pricingFaqsHtml = PRICING_FAQS.map(
      (f) =>
        `<div><h3>${escapeStaticHtml(f.question)}</h3><p>${escapeStaticHtml(
          f.answer
        )}</p></div>`
    ).join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>${escapeStaticHtml(
      PRICING_PAGE_META.h1
    )}</h1><p>${escapeStaticHtml(
      PRICING_PAGE_META.subtitle
    )}</p><section><h2>4-Layer Fee Transparency Matrix</h2><table><thead><tr><th>Service / Route</th><th>Government Fee</th><th>University / HRD Verification Fee</th><th>Embassy / MOFA Fee</th><th>Fatima Global Service Fee</th></tr></thead><tbody>${feeRowsHtml}</tbody></table></section><section><h2>Pricing &amp; Fee FAQs</h2>${pricingFaqsHtml}</section></article></noscript>`;
  }

  // 8. About Us (/about-us)
  if (cleanPath === "/about-us") {
    const aboutFaqsHtml = ABOUT_COMPANY_FAQS.map(
      (f) =>
        `<div><h3>${escapeStaticHtml(f.question)}</h3><p>${escapeStaticHtml(
          f.answer
        )}</p></div>`
    ).join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>About Fatima Global Attestation — New Delhi Document Apostille &amp; Embassy Legalization Consultancy</h1><p>Fatima Global Attestation, founded and personally supervised by ${escapeStaticHtml(
      BUSINESS_CONFIG.founderName
    )} (${escapeStaticHtml(
      BUSINESS_CONFIG.founderTitle
    )}), is an independent private documentation consultancy located at 147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi, India (Phone/WhatsApp: ${escapeStaticHtml(
      BUSINESS_CONFIG.displayPhone
    )}, Email: ${escapeStaticHtml(
      BUSINESS_CONFIG.email
    )}).</p><section><h2>Our Mission &amp; How We Work</h2><p>We assist students, job seekers, families, overseas Indians (NRIs), and corporate exporters across India with accurate MEA Apostille, State HRD &amp; Delhi SDM authentication, Chamber of Commerce endorsement, Foreign Embassy Legalization, Certified Multilingual Translation, and compassionate Saudi Arabia Death Claim (Warisa/Wakala) documentation guidance.</p><ul><li>Pre-submission WhatsApp scan audit before original document dispatch.</li><li>CCTV-monitored unboxing and individual rigid waterproof document folders.</li><li>Live online milestone tracking (/apostille-tracking) and WhatsApp stamp proof before insured return courier.</li></ul></section><section><h2>Privacy, Refund &amp; Document Handling Policy Summary</h2><ul><li><strong>Data Privacy &amp; Scan Confidentiality:</strong> Digital document scans shared on WhatsApp or email are used strictly for pre-submission verification and are never sold or shared with third-party marketing brokers.</li><li><strong>Refund &amp; Cancellation Policy:</strong> Orders cancelled prior to physical submission at government/embassy counters receive a 100% refund of unspent statutory government or embassy fees (processed within 5–7 business days).</li><li><strong>Independent Consultancy Disclaimer:</strong> ${escapeStaticHtml(
      BUSINESS_CONFIG.disclaimer
    )}</li></ul></section><section><h2>Company Identity &amp; Transparency FAQs</h2>${aboutFaqsHtml}</section></article></noscript>`;
  }

  // 9. Contact Us (/contact-us)
  if (cleanPath === "/contact-us") {
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Contact Fatima Global Attestation — Mayur Vihar Phase 1, New Delhi Office</h1><p>Contact Fatima Global Attestation for Indian document apostille, MEA attestation, embassy legalization, and certified translation inquiries.</p><ul><li><strong>Office Address:</strong> 147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi, India (Near Mayur Vihar Phase 1 Metro Station Gate No. 2).</li><li><strong>Google Maps Location:</strong> <a href="https://www.google.com/maps/search/?api=1&amp;query=147+Ground+Floor+Pocket+5+DDA+Flats+Mayur+Vihar+Phase+1+New+Delhi+110091">Open Mayur Vihar Phase 1 Office in Google Maps</a></li><li><strong>Phone &amp; WhatsApp:</strong> ${escapeStaticHtml(
      BUSINESS_CONFIG.displayPhone
    )}</li><li><strong>Email:</strong> ${escapeStaticHtml(
      BUSINESS_CONFIG.email
    )}</li><li><strong>Working Hours:</strong> Monday to Saturday, 9:30 AM to 6:30 PM IST. Walk-in submissions and insured Pan-India/international courier packets accepted after a pre-submission WhatsApp scan audit.</li></ul></article></noscript>`;
  }

  // 10. FAQs (/faqs)
  if (cleanPath === "/faqs") {
    const allFaqsHtml = GENERAL_FAQS.slice(0, 20)
      .map(
        (f) =>
          `<div><h2>${escapeStaticHtml(f.question)}</h2><p>${escapeStaticHtml(
            f.answer
          )}</p></div>`
      )
      .join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Frequently Asked Questions — Indian Document Apostille, MEA Attestation &amp; Embassy Legalization</h1><p>Comprehensive answers to common questions regarding MEA QR Apostille, State HRD vs. Delhi SDM authentication, laminated certificate preparation, name mismatch affidavits, e-Sanad verification, and Gulf/European embassy legalization in India.</p>${allFaqsHtml}</article></noscript>`;
  }

  // 10B. Standalone Legal & Compliance Pages (/privacy-policy, /terms-and-conditions, /disclaimer, /refund-policy)
  const legalPolicySnapshot = resolveLegalPolicyByPath(cleanPath);
  if (legalPolicySnapshot) {
    const sectionsHtml = legalPolicySnapshot.sections
      .map((sec) => {
        const pHtml = sec.paragraphs
          .map((p) => `<p>${escapeStaticHtml(p)}</p>`)
          .join("");
        const bHtml =
          sec.bullets && sec.bullets.length > 0
            ? `<ul>${sec.bullets
                .map((b) => `<li>${escapeStaticHtml(b)}</li>`)
                .join("")}</ul>`
            : "";
        return `<section><h2>${escapeStaticHtml(sec.heading)}</h2>${pHtml}${bHtml}</section>`;
      })
      .join("");
    const otherLinksHtml = LEGAL_POLICY_LIST.map(
      (p) =>
        `<li><a href="${escapeStaticHtml(p.slug)}">${escapeStaticHtml(
          p.shortTitle
        )}</a></li>`
    ).join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>${escapeStaticHtml(
      legalPolicySnapshot.h1
    )}</h1><p>${escapeStaticHtml(
      legalPolicySnapshot.intro
    )}</p>${sectionsHtml}<nav aria-label="Legal Policies"><h2>All Policies</h2><ul>${otherLinksHtml}</ul></nav></article></noscript>`;
  }

  // 11. Countries Directory (/countries)
  if (cleanPath === "/countries") {
    const countriesHtml = INDEXABLE_COUNTRIES.slice(0, 40)
      .map(
        (c) =>
          `<li><strong>${escapeStaticHtml(c.name)} (${escapeStaticHtml(
            c.routeBadge
          )}):</strong> ${escapeStaticHtml(c.summary)}</li>`
      )
      .join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Country-Wise Document Apostille &amp; Embassy Attestation Directory from India</h1><p>Verify whether your destination country accepts a Hague Convention MEA Apostille sticker, requires Non-Hague Consular Embassy Legalization in New Delhi, or follows special bilateral verification rules (such as Germany's Article 12 HCCH Objection and APS India verification).</p><ul>${countriesHtml}</ul></article></noscript>`;
  }

  // 12. Document Safety (/document-safety) & Lamination Removal Guide (/guides/remove-lamination)
  if (
    cleanPath === "/document-safety" ||
    cleanPath === "/guides/remove-lamination"
  ) {
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Safe Lamination Removal &amp; Original Document Safety Protocol for MEA Apostille and Attestation</h1><p>The Ministry of External Affairs (MEA), State HRD departments, Delhi SDM, and Foreign Embassies strictly reject stamps and QR Apostille stickers applied over plastic lamination film. Never peel lamination at home using a clothes iron, hairdryer, or razor blade, as heat and tension can tear paper fibers, lift university hologram seals, or smudge original ink.</p><section><h2>How Our Safe Back-Window Preparation Works</h2><ul><li><strong>Front Side Stays Untouched:</strong> University logos, student photographs, gold holograms, and registrar signatures on the front of your degree or certificate remain protected.</li><li><strong>Controlled Back Stamping Window:</strong> Our New Delhi documentation specialists carefully open a clean window in the reverse plastic layer so SDM, HRD, MEA Apostille QR stickers, and Embassy stamps bond permanently to the original paper fibers.</li><li><strong>WhatsApp Lamination Assessment:</strong> Send a clear front-and-back photo of your laminated degree, marksheet, birth certificate, or marriage certificate to ${escapeStaticHtml(
      BUSINESS_CONFIG.displayPhone
    )} for a pre-submission safety assessment before sending your original document.</li></ul></section></article></noscript>`;
  }

  // 12B. Common Documentation Problems SEO Hub (/guides/documentation-problems-solutions)
  if (
    cleanPath === "/guides/documentation-problems-solutions" ||
    cleanPath === "/guides/common-documentation-problems"
  ) {
    const deepGuideLinksHtml = PROBLEM_GUIDES.map(
      (g) =>
        `<li><a href="${escapeStaticHtml(g.slug)}"><strong>${escapeStaticHtml(
          g.h1
        )}:</strong></a> ${escapeStaticHtml(g.quickAnswer)}</li>`
    ).join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Common Document Attestation &amp; Apostille Problems — Solved</h1><p>Fact-checked Indian documentation troubleshooting hub covering Apostille validity in Germany, China, Belgium, Finland, the Netherlands, Spain, and Non-Hague countries, Name/DOB mismatches, Original vs. Photocopy rules, Translation sequence, rejection causes, itemized costs, and official verification.</p><ul>${deepGuideLinksHtml}</ul></article></noscript>`;
  }

  // 12C. Dedicated Problem Guide Pages (Problem 15+)
  const matchedStaticProblemGuide = getProblemGuideByPath(cleanPath);
  if (matchedStaticProblemGuide) {
    const factsHtml = matchedStaticProblemGuide.officialRule.keyFacts
      .map(
        (f) =>
          `<li><strong>${escapeStaticHtml(f.title)}:</strong> ${escapeStaticHtml(
            f.detail
          )}</li>`
      )
      .join("");
    const faqsHtml = matchedStaticProblemGuide.faqs
      .map(
        (f) =>
          `<div><h3>${escapeStaticHtml(f.question)}</h3><p>${escapeStaticHtml(
            f.answer
          )}</p></div>`
      )
      .join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>${escapeStaticHtml(
      matchedStaticProblemGuide.h1
    )}</h1><p>${escapeStaticHtml(
      matchedStaticProblemGuide.quickAnswer
    )}</p><section><h2>${escapeStaticHtml(
      matchedStaticProblemGuide.officialRule.heading
    )}</h2><ul>${factsHtml}</ul></section><section><h2>Frequently Asked Questions</h2>${faqsHtml}</section></article></noscript>`;
  }

  // 13. Visa Checklists Hub (/visa-checklist), Blog Hub (/blog), and Tracking Portal (/apostille-tracking)
  if (cleanPath === "/visa-checklist") {
    const listHtml = VISA_CHECKLIST_PAGES.map(
      (v) =>
        `<li><strong>${escapeStaticHtml(v.h1)}:</strong> ${escapeStaticHtml(
          v.subtitle
        )}</li>`
    ).join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Country-Wise Visa Document Attestation &amp; Apostille Checklists from India</h1><p>Step-by-step document legalization checklists for Work Visas, Student Visas, Family Dependent Visas, and Business Setup across UAE, Saudi Arabia, Qatar, Kuwait, Germany, Italy, France, Spain, Poland, UK, USA, and Canada.</p><ul>${listHtml}</ul></article></noscript>`;
  }

  if (cleanPath === "/blog") {
    const postsHtml = INITIAL_BLOG_POSTS.slice(0, 20)
      .map(
        (p) =>
          `<li><strong>${escapeStaticHtml(p.title)}:</strong> ${escapeStaticHtml(
            p.excerpt
          )}</li>`
      )
      .join("");
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Indian Document Apostille, MEA Attestation &amp; Embassy Legalization Knowledge Centre</h1><p>In-depth guides on MEA Apostille procedures, State HRD vs. SDM routes, laminated degree handling, Saudi Arabia Wakala/Warisa attestation, and country-specific legalization requirements.</p><ul>${postsHtml}</ul></article></noscript>`;
  }

  if (cleanPath === "/track-and-verify") {
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Track &amp; Verify Your Documents</h1><p>Track your document processing with Fatima Global Attestation or follow our step-by-step guides to independently verify your Apostille and UAE MOFA-attested documents.</p><ul><li><a href="/track-document"><strong>Track My Document:</strong> Check the real-time status of documents submitted through Fatima Global Attestation using your FGA Tracking ID.</a></li><li><a href="/verify/apostille-certificate"><strong>Apostille Certificate Verification:</strong> Check your Indian MEA Apostille sticker details and follow official e-Sanad verification guidance.</a></li><li><a href="/mofa-verification"><strong>UAE MOFA Verification:</strong> Verify UAE MOFA-attested documents online using your AEDA number and download the verified PDF.</a></li></ul></article></noscript>`;
  }

  if (
    cleanPath === "/track-document" ||
    cleanPath === "/track" ||
    cleanPath === "/track-order" ||
    cleanPath === "/verify-document"
  ) {
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Fatima Global Document Tracking &amp; Verification</h1><h2>Enter Your FGA Tracking ID to Check Live Status</h2><p>Track your document attestation order with Fatima Global Attestation. Enter your FGA Tracking ID (Example: FGA-2026-1234) to check live status for MEA Apostille, HRD, or Embassy processing. Please note that it may take 24 hours after document receipt for the status to become active. Can&apos;t find your ID? WhatsApp us your registered mobile number.</p><section><h2>How Order Tracking Works</h2><ol><li><strong>Receive:</strong> We receive your document at our Delhi desk.</li><li><strong>Process:</strong> We update the status as it moves through HRD, MEA, and Embassy.</li><li><strong>Deliver:</strong> You get live tracking until the document is dispatched back to you.</li></ol></section><div><h2>${escapeStaticHtml(
      CONSULTANT_Q8_TRACKING_ID.question
    )}</h2><p>${escapeStaticHtml(
      CONSULTANT_Q8_TRACKING_ID.answer
    )}</p></div><p><strong>Disclaimer:</strong> Fatima Global Attestation is a private assistance agency. This tracker is for our internal orders only. For official government verification (e-Sanad/MEA), please use the official portals: <a href="/verify/apostille-certificate">Apostille Certificate Verification (e-Sanad/MEA)</a> or <a href="/mofa-verification">UAE MOFA Verification</a>.</p></article></noscript>`;
  }

  if (cleanPath === "/verify/apostille-certificate") {
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Apostille Certificate Verification Online – India</h1><p>Understand how Indian MEA Apostille verification works and verify Apostille certificates online through India&apos;s official e-Sanad portals: e-Register (https://esanad.nic.in/eregister) and Check Status (https://esanad.nic.in/checkStatus).</p><ol><li><strong>Find the Document ID or Apostille Number:</strong> Use the Document ID printed next to 'no.' for Check Status (do not enter the bottom 7- or 8-digit sticker serial number), or your Apostille / Attestation Number for e-Register.</li><li><strong>Check Application / Document ID Status (esanad.nic.in/checkStatus):</strong> Enter Application ID or Document ID along with Captcha and click Submit.</li><li><strong>Review Check Status Result:</strong> View Application ID, Document ID, and current verification status.</li><li><strong>Verify Full MEA Record on e-Register (esanad.nic.in/eregister):</strong> Enter Apostille / Attestation Number and Captcha to inspect Apostille Issuing Authority (MEA), Service, Certificate Type, Applicant Name, Passport Number, Nationality, Status (Verified), Apostille Date, and Pre-Verified Authority.</li></ol><p><strong>Important Notice:</strong> Official Apostille certificate verification is conducted on esanad.nic.in/eregister and esanad.nic.in/checkStatus, not on Fatima Global Attestation&apos;s website. To track an active FGA processing order, visit <a href="/track-document">/track-document</a>.</p></article></noscript>`;
  }

  if (cleanPath === "/apostille-tracking") {
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Track &amp; Verify Your Apostille — Fatima Global Attestation</h1><p>Enter your FGA Tracking Reference ID (e.g., FGA-XXXX) to check real-time authentication milestones across State HRD, Delhi SDM, Ministry of External Affairs (MEA), Foreign Embassy Legalization, Destination MOFA, and insured courier dispatch from our Mayur Vihar Phase 1, New Delhi desk, or verify Government of India e-Sanad Apostilles. Also explore <a href="/track-document">/track-document</a>, <a href="/verify/apostille-certificate">/verify/apostille-certificate</a>, and <a href="/mofa-verification">/mofa-verification</a>.</p><div><h2>${escapeStaticHtml(
      CONSULTANT_Q8_TRACKING_ID.question
    )}</h2><p>${escapeStaticHtml(
      CONSULTANT_Q8_TRACKING_ID.answer
    )}</p></div></article></noscript>`;
  }

  if (
    cleanPath === "/verify/uae-mofa-attestation" ||
    cleanPath === "/mofa-verification" ||
    cleanPath === "/mofa-tracking" ||
    cleanPath === "/verify-mofa" ||
    cleanPath === "/guides/mofa-verification"
  ) {
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Verify UAE MOFA Attestation Online</h1><p>Learn how to verify your UAE Ministry of Foreign Affairs (MOFA) attested document online using the official MOFA Verify portal (https://verify.mofa.gov.ae). Follow our step-by-step guide to check document validity, view verification details and download the verified PDF.</p><ol><li><strong>Open the Official MOFA Verify Portal:</strong> Visit https://verify.mofa.gov.ae.</li><li><strong>Click "Document Status":</strong> On the MOFA Verify homepage, click Document Status to open the verification form.</li><li><strong>Document Verification Popup:</strong> The Document Verification popup prompts for Attestation Number, Attested Date, and Select Image CAPTCHA.</li><li><strong>Enter Attestation Number:</strong> Find the attestation reference number starting with AEDA under Attestation Details on your UAE MOFA certificate and enter it completely.</li><li><strong>Enter Attested Date:</strong> Enter the Issue Date printed on your certificate (e.g., 24-Sep-2027) into the portal's Attested Date field.</li><li><strong>Select the CAPTCHA Image:</strong> Read the English image name shown next to Select Image (e.g., camel or Palm tree), select the matching picture (images and order change dynamically), and click Submit.</li><li><strong>View Verification Result:</strong> The portal displays Valid document confirming digital signature by Ministry of Foreign Affairs, along with Document Info and Done.</li><li><strong>View Document Details and Download PDF:</strong> Click Document Info to check Request Number, Reference Number, Attested On, Status, Requestor Name, Created On, and Document Type, then click Download to save the complete verified PDF.</li></ol><p><strong>Important Information:</strong> Verification is performed on the official UAE MOFA portal (https://verify.mofa.gov.ae), not on Fatima Global Attestation's website.</p></article></noscript>`;
  }

  // 14. Careers (/careers)
  if (cleanPath === "/careers") {
    return `<noscript id="fga-static-seo-snapshot"><article><h1>Careers at Fatima Global Attestation — Mayur Vihar Phase 1, New Delhi</h1><p>Join our New Delhi documentation coordination desk handling MEA Apostille, State HRD, Delhi SDM, Embassy legalization, and client communication.</p><ul><li><strong>Document Verification Executive (Full-Time, New Delhi):</strong> Handling original documents, coordinating with MEA/Embassy desks, and maintaining physical safety protocols at Mayur Vihar Phase 1, New Delhi.</li><li><strong>Client Support Associate — WhatsApp &amp; Calls (Full-Time, New Delhi):</strong> Guiding applicants on attestation routes, conducting pre-submission scan checks, and coordinating transparent estimates.</li></ul><p>Contact: ${escapeStaticHtml(
      BUSINESS_CONFIG.email
    )} | ${escapeStaticHtml(BUSINESS_CONFIG.displayPhone)}</p></article></noscript>`;
  }

  return "";
}

