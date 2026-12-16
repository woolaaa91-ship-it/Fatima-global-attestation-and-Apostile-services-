import React from "react";
import { VisaChecklistDirectoryPage } from "../../components/VisaChecklistDirectoryPage";
import { triggerAppNavigation } from "../../navigation/useRouter";
import { resolveRouteSEO } from "../../utils/seo";

/**
 * Generates static SEO metadata (Title, Meta Description, Canonical URL, OpenGraph, and JSON-LD)
 * for the `/visa-checklist` Global Hub Page.
 */
export function generateMetadata() {
  const seo = resolveRouteSEO("/visa-checklist");

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: seo.canonicalUrl,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonicalUrl,
      type: "website",
      images: [{ url: seo.ogImage }],
    },
    robots: seo.robots,
  };
}

export interface VisaChecklistHubRouteProps {
  onNavigate?: (path: string) => void;
}

/**
 * Dedicated Next.js App Router Hub Page for `/visa-checklist` (`app/visa-checklist/page.tsx`).
 * Displays the complete 100-Country (200 Guides) Student & Work Visa Checklist Directory.
 * Clicking any country (e.g. Italy Student Visa) navigates to `/visa-checklist/[slug]`.
 */
export default function VisaChecklistHubPage({
  onNavigate,
}: VisaChecklistHubRouteProps) {
  const handleNavigate = (nextPath: string) => {
    triggerAppNavigation(nextPath, onNavigate);
  };

  return <VisaChecklistDirectoryPage onNavigate={handleNavigate} />;
}
