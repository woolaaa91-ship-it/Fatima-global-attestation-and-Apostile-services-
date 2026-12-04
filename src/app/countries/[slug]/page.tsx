import React from "react";
import {
  INDEXABLE_COUNTRIES,
  getCountryBySlug,
  COUNTRY_DIRECTORY,
} from "../../../data/countryDirectory";
import { resolveRouteSEO } from "../../../utils/seo";
import { CountryDetailPage } from "../../../components/CountryDetailPage";

/**
 * Statically generates all destination country slugs (`/countries/[slug]`).
 */
export function generateStaticParams(): Array<{ slug: string }> {
  return INDEXABLE_COUNTRIES.map((c) => ({
    slug: c.canonicalSlug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const seo = resolveRouteSEO(`/countries/${params.slug}`);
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

export default function CountrySlugPage({
  params,
  onNavigate,
}: {
  params: { slug: string };
  onNavigate: (path: string) => void;
}) {
  const country =
    getCountryBySlug(`/countries/${params.slug}`) || COUNTRY_DIRECTORY[0];
  return <CountryDetailPage country={country} onNavigate={onNavigate} />;
}
