import React from "react";
import {
  ALL_LANGUAGE_TRANSLATION_PAGES,
  getLanguageTranslationByPath,
} from "../../../data/languageTranslations";
import { resolveRouteSEO } from "../../../utils/seo";
import { LanguageTranslationDetailPage } from "../../../components/LanguageTranslationDetailPage";

/**
 * Statically generates all 26 language translation slugs (`/translation/[slug]`).
 */
export function generateStaticParams(): Array<{ slug: string }> {
  return ALL_LANGUAGE_TRANSLATION_PAGES.map((page) => ({
    slug: page.slug.replace(/^\/translation\//, ""),
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const seo = resolveRouteSEO(`/translation/${params.slug}`);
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

export default function TranslationSlugPage({
  params,
  onNavigate,
}: {
  params: { slug: string };
  onNavigate?: (path: string) => void;
}) {
  const page =
    getLanguageTranslationByPath(`/translation/${params.slug}`) ||
    ALL_LANGUAGE_TRANSLATION_PAGES[0];
  return <LanguageTranslationDetailPage page={page} onNavigate={onNavigate} />;
}
