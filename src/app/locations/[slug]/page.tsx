import React from "react";
import {
  PAN_INDIA_LOCATION_PAGES,
  resolveLocationRoute,
} from "../../../data/dedicatedPages";
import { resolveRouteSEO } from "../../../utils/seo";
import { CityLandingPage } from "../../../components/CityLandingPage";

/**
 * Statically generates all Pan-India City & State location slugs (`/locations/[slug]`).
 */
export function generateStaticParams(): Array<{ slug: string }> {
  return PAN_INDIA_LOCATION_PAGES.map((p) => ({
    slug: p.slug.replace(/^\/locations\//, ""),
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const seo = resolveRouteSEO(`/locations/${params.slug}`);
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: seo.canonicalUrl },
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

export default function LocationSlugPage({
  params,
  onNavigate,
}: {
  params: { slug: string };
  onNavigate?: (path: string) => void;
}) {
  const resolved = resolveLocationRoute(`/locations/${params.slug}`) || {
    cityName: "Delhi",
    slug: "/locations/delhi",
  };
  return (
    <CityLandingPage
      cityName={resolved.cityName}
      slug={resolved.slug}
      onNavigate={onNavigate}
    />
  );
}
