import React from "react";
import {
  generateLocationStaticParams,
  resolveLocationRoute,
  getDedicatedPageByPath,
} from "../../../data/dedicatedPages";
import { CityLandingPage } from "../../../components/CityLandingPage";
import { triggerAppNavigation } from "../../../navigation/useRouter";
import { resolveRouteSEO } from "../../../utils/seo";

/**
 * Statically generates all Indian State & City Location slugs from PAN_INDIA_LOCATION_PAGES
 * (e.g., [{ state: "punjab" }, { state: "goa" }, { state: "delhi" }, { state: "kerala" }, ...]).
 */
export function generateStaticParams(): Array<{ state: string }> {
  return generateLocationStaticParams();
}

/**
 * Generates static SEO metadata (Title, Meta Description, Canonical URL, OpenGraph, and JSON-LD)
 * for each dedicated `/locations/[state]` route.
 */
export function generateMetadata({ params }: { params: { state: string } }) {
  const targetPath = `/locations/${params.state}`;
  const pageData = getDedicatedPageByPath(targetPath);
  const seo = resolveRouteSEO(pageData ? pageData.slug : targetPath);

  return {
    title: pageData ? pageData.seoTitle : seo.title,
    description: pageData ? pageData.metaDescription : seo.description,
    alternates: {
      canonical: seo.canonicalUrl,
    },
    openGraph: {
      title: pageData ? pageData.seoTitle : seo.title,
      description: pageData ? pageData.metaDescription : seo.description,
      url: seo.canonicalUrl,
      type: "website",
      images: [{ url: seo.ogImage }],
    },
    robots: seo.robots,
  };
}

export interface LocationDynamicRouteProps {
  params: {
    state: string;
  };
  onNavigate?: (path: string) => void;
}

/**
 * Dedicated static SEO page component for `/locations/[state]`.
 * Renders state-specific universities, State HRD Secretariat routing, and SDM fast-track details.
 */
export default function LocationStatePage({
  params,
  onNavigate,
}: LocationDynamicRouteProps) {
  const resolved = resolveLocationRoute(`/locations/${params.state}`) || {
    cityName: "Delhi NCR",
    slug: "/locations/delhi",
  };

  const handleNavigate = (nextPath: string) => {
    triggerAppNavigation(nextPath, onNavigate);
  };

  return (
    <CityLandingPage
      cityName={resolved.cityName}
      slug={resolved.slug}
      onNavigate={handleNavigate}
    />
  );
}
