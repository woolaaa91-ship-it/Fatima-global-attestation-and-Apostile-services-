import React from "react";
import { BUSINESS_CONFIG } from "../config/business";

export interface BreadcrumbSchemaEntry {
  name: string;
  url: string;
}

export interface FAQSchemaEntry {
  question: string;
  answer: string;
}

export interface ServiceSchemaEntry {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
  authorName?: string;
  lastVerified?: string;
}

interface GlobalSchemaScriptProps {
  service?: ServiceSchemaEntry;
  faqs?: FAQSchemaEntry[];
  breadcrumbs?: BreadcrumbSchemaEntry[];
}

export const GLOBAL_FOUNDER_PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${BUSINESS_CONFIG.siteUrl}/#founder-azad-k`,
  name: BUSINESS_CONFIG.founderName,
  jobTitle: BUSINESS_CONFIG.founderTitle,
  url: `${BUSINESS_CONFIG.siteUrl}/about-us`,
  worksFor: {
    "@type": "Organization",
    "@id": `${BUSINESS_CONFIG.siteUrl}/#organization`,
    name: "Fatima Global Attestation",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Indian MEA Hague Apostille",
    "State HRD and Delhi SDM Authentication",
    "Embassy Legalization and MOFA Attestation",
    "Safe Lamination Removal for Original Certificates",
    "Germany APS & Saudi Arabia Documentation Rules",
  ],
};

export const GLOBAL_PROFESSIONAL_SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": `${BUSINESS_CONFIG.siteUrl}/#organization`,
  name: "Fatima Global Attestation",
  alternateName: BUSINESS_CONFIG.name,
  founder: {
    "@type": "Person",
    "@id": `${BUSINESS_CONFIG.siteUrl}/#founder-azad-k`,
    name: BUSINESS_CONFIG.founderName,
    jobTitle: BUSINESS_CONFIG.founderTitle,
    url: `${BUSINESS_CONFIG.siteUrl}/about-us`,
  },
  url: BUSINESS_CONFIG.siteUrl,
  logo: `${BUSINESS_CONFIG.siteUrl}/logo.svg`,
  image: `${BUSINESS_CONFIG.siteUrl}/og-share-card.jpg`,
  description:
    "Certificate attestation, MEA Hague Apostille, HRD/SDM authentication, certified translation, and embassy legalization agency in New Delhi serving clients across India and worldwide.",
  telephone: BUSINESS_CONFIG.displayPhone,
  email: BUSINESS_CONFIG.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110091",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.6061,
    longitude: 77.2946,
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
  contactPoint: {
    "@type": "ContactPoint",
    telephone: BUSINESS_CONFIG.displayPhone,
    contactType: "customer service",
    areaServed: ["IN", "AE", "SA", "GB", "US", "DE", "IT", "QA", "KW", "OM"],
    availableLanguage: ["English", "Hindi", "Urdu", "Arabic"],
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
  // Populate with verified external social & Google Business Profile URLs once live
  sameAs: [],
};

export function buildServiceJsonLd(service: ServiceSchemaEntry) {
  const verifiedDate = service.lastVerified || "2026-11-16";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.serviceType || service.name,
    description: service.description,
    url: service.url.startsWith("http")
      ? service.url
      : `${BUSINESS_CONFIG.siteUrl}${service.url}`,
    author: {
      "@type": "Person",
      "@id": `${BUSINESS_CONFIG.siteUrl}/#founder-azad-k`,
      name: service.authorName || BUSINESS_CONFIG.founderName,
      jobTitle: BUSINESS_CONFIG.founderTitle,
      url: `${BUSINESS_CONFIG.siteUrl}/about-us`,
    },
    reviewedBy: {
      "@type": "Person",
      "@id": `${BUSINESS_CONFIG.siteUrl}/#founder-azad-k`,
      name: BUSINESS_CONFIG.founderName,
      jobTitle: BUSINESS_CONFIG.founderTitle,
      url: `${BUSINESS_CONFIG.siteUrl}/about-us`,
    },
    dateModified: verifiedDate,
    lastReviewed: verifiedDate,
    lastVerified: verifiedDate,
    provider: {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": `${BUSINESS_CONFIG.siteUrl}/#organization`,
      name: "Fatima Global Attestation",
      telephone: BUSINESS_CONFIG.displayPhone,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi",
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
    ],
  };
}

export function buildFaqPageJsonLd(faqs: FAQSchemaEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbListJsonLd(breadcrumbs: BreadcrumbSchemaEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url.startsWith("http")
        ? crumb.url
        : `${BUSINESS_CONFIG.siteUrl}${crumb.url === "/" ? "" : crumb.url}`,
    })),
  };
}

/**
 * Global LocalBusiness / ProfessionalService JSON-LD Structured Data Component.
 * Route-specific Service, BreadcrumbList, and FAQPage schemas are injected dynamically
 * into <head id="fga-route-structured-data"> by applyRouteSEO() in src/utils/seo.ts
 * so there is never a duplicate BreadcrumbList or FAQPage block.
 */
export const GlobalSchemaScript: React.FC<GlobalSchemaScriptProps> = () => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(GLOBAL_PROFESSIONAL_SERVICE_SCHEMA),
      }}
    />
  );
};
