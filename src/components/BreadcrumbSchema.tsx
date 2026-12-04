import React, { useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import {
  BREADCRUMB_SCHEMA_SCRIPT_ID,
  buildBreadcrumbListJsonLd,
  buildBreadcrumbListJsonLdForPath,
  stripBreadcrumbFromRouteStructuredData,
  type BreadcrumbSchemaItem,
} from "../utils/breadcrumbSchema";

export interface BreadcrumbSchemaProps {
  /**
   * Optional explicit route path override (falls back to `usePathname()` from `next/navigation`).
   */
  pathname?: string;
  /**
   * Optional custom breadcrumb hierarchy override for bespoke views.
   */
  items?: ReadonlyArray<BreadcrumbSchemaItem>;
  /**
   * Optional canonical site origin override (defaults to `https://fatimaglobalattestation.com`).
   */
  baseUrl?: string;
}

/**
 * Dynamic Semantic `BreadcrumbList` JSON-LD Component.
 *
 * Automatically reads the active URL path via `usePathname()` (or explicit `pathname` prop)
 * and renders a single, verified Schema.org `BreadcrumbList` JSON-LD script for Google Rich
 * Snippets and AI search discovery across all Service, Country, Location, Document,
 * Translation, Visa Checklist, and Guide pages.
 *
 * Automatically reconciles with SSR `#fga-route-structured-data` to guarantee zero duplicate
 * `BreadcrumbList` scripts in the DOM.
 */
export const BreadcrumbSchema: React.FC<BreadcrumbSchemaProps> = ({
  pathname: pathnameProp,
  items,
  baseUrl,
}) => {
  const routerPathname = usePathname();
  const activePathname = pathnameProp ?? routerPathname;

  // Include active search query on client so customer-specific tracking URLs stay schema-free
  const pathWithSearch = useMemo(() => {
    if (
      typeof window !== "undefined" &&
      window.location.search &&
      !activePathname.includes("?")
    ) {
      return `${activePathname}${window.location.search}`;
    }
    return activePathname;
  }, [activePathname]);

  const schema = useMemo(() => {
    if (items && items.length > 0) {
      return buildBreadcrumbListJsonLd(items, baseUrl);
    }
    return buildBreadcrumbListJsonLdForPath(pathWithSearch, baseUrl);
  }, [items, pathWithSearch, baseUrl]);

  // Strip any SSR BreadcrumbList duplicate from #fga-route-structured-data whenever this script mounts/updates
  useEffect(() => {
    if (!schema) return;
    stripBreadcrumbFromRouteStructuredData();
  }, [schema]);

  if (!schema) {
    return null;
  }

  return (
    <script
      id={BREADCRUMB_SCHEMA_SCRIPT_ID}
      type="application/ld+json"
      data-breadcrumb-path={activePathname}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
};
