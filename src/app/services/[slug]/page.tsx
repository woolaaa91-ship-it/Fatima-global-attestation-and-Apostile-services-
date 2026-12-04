import React from "react";
import { DEDICATED_SEO_PAGES, getDedicatedPageByPath } from "../../../data/dedicatedPages";
import { SERVICES } from "../../../data/services";
import { resolveRouteSEO } from "../../../utils/seo";
import { ServicePage } from "../../../components/ServicePage";
import { DedicatedSeoPage } from "../../../components/DedicatedSeoPage";

/**
 * Statically generates all Dedicated Service & Specialized Pathway slugs
 * for `Our Attestation & Apostille Services`.
 */
export function generateStaticParams(): Array<{ slug: string }> {
  const dedicatedServiceSlugs = DEDICATED_SEO_PAGES.filter(
    (p) => p.category === "service" || p.category === "guide"
  ).map((p) => ({
    slug: p.slug.replace(/^\/services\//, "").replace(/^\/guides\//, ""),
  }));

  const specializedSlugs = SERVICES.map((s) => ({
    slug: s.slug.replace(/^\/+/, ""),
  }));

  return [...dedicatedServiceSlugs, ...specializedSlugs];
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const candidatePath = `/services/${params.slug}`;
  const resolvedPath = getDedicatedPageByPath(candidatePath)
    ? candidatePath
    : `/${params.slug}`;
  const seo = resolveRouteSEO(resolvedPath);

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

export default function ServiceSlugPage({
  params,
  onNavigate,
}: {
  params: { slug: string };
  onNavigate: (path: string) => void;
}) {
  const dedicated =
    getDedicatedPageByPath(`/services/${params.slug}`) ||
    getDedicatedPageByPath(`/${params.slug}`);
  if (dedicated) {
    return <DedicatedSeoPage page={dedicated} onNavigate={onNavigate} />;
  }

  const service =
    SERVICES.find((s) => s.slug === `/${params.slug}`) || SERVICES[0];
  return <ServicePage service={service} onNavigate={onNavigate} />;
}
