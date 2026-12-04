import {
  generateNextSitemapEntries,
  type NextSitemapEntry,
} from "../utils/generateSitemap";

export type SitemapEntry = NextSitemapEntry;

/**
 * Dynamic Sitemap Generator (`app/sitemap.ts`)
 * Delegates directly to the centralized deep-link & route crawler in `src/utils/generateSitemap.ts`.
 */
export default function sitemap(): SitemapEntry[] {
  return generateNextSitemapEntries();
}
