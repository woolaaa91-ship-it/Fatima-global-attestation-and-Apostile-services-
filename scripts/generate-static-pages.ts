/**
 * Static Site Generation (SSG) Post-Build Script for Vercel & Cloud Run
 * Uses `generateStaticParams()`, `generateLocationStaticParams()`, `resolveRouteSEO()`,
 * and `buildStaticRouteSeoNoscript()` to pre-generate dedicated static HTML files in `dist/` for:
 * - All Core & Specialized Attestation / Apostille Service Pages
 * - All Country Attestation & Apostille Pages (`/countries/[slug]`)
 * - All 26 Certified Language Translation Pages (`/translation/[slug]`)
 * - All Pan-India State & City Location Pages (`/locations/[state]`)
 * - All 200 Country Visa Checklist Pages (`/visa-checklist/[slug]`)
 * - All Knowledge Centre / Blog Articles (`/blog/[slug]`)
 * - Static `dist/sitemap.xml` and `dist/robots.txt`
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  resolveRouteSEO,
  buildStaticRouteRootHtml,
  generateRobotsTxt,
  generateLlmsTxt,
  generateLlmsFullTxt,
  generateRssFeedXml,
} from "../src/utils/seo.ts";
import {
  PUBLIC_INDEXABLE_ROUTES,
  generateSitemapXml,
  crawlSiteRoutes,
} from "../src/utils/generateSitemap.ts";
import { generateStaticParams as generateVisaStaticParams } from "../src/data/visaChecklists.ts";
import { generateLocationStaticParams } from "../src/data/dedicatedPages.ts";
import { generateDocumentStaticParams } from "../src/data/documentCatalog.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, "../dist");
const distIndexPath = path.join(distDir, "index.html");

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildStaticHtmlForRoute(templateHtml: string, routePath: string): string {
  const seo = resolveRouteSEO(routePath);
  const safeTitle = escapeHtml(seo.title);
  const safeDesc = escapeHtml(seo.description);
  const safeUrl = escapeHtml(seo.canonicalUrl);
  const safeImg = escapeHtml(seo.ogImage);

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${seo.robots}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      seo.isFound ? `<link rel="canonical" href="${safeUrl}" />` : ""
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="(en-in|en|x-default)"\s+href="[^"]*"\s*\/?>/gi,
      seo.isFound ? `<link rel="alternate" hreflang="$1" href="${safeUrl}" />` : ""
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:type" content="${seo.ogType}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${safeUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${safeImg}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${safeImg}" />`
    );

  if (seo.path !== "/") {
    html = html.replace(
      /<link\s+rel="preload"[^>]*href="\/assets\/media\/hero_reference_illustration_clean\.webp"[^>]*\/?>\s*/i,
      ""
    );
  }

  if (!seo.ogImage.endsWith("/og-share-card.jpg")) {
    html = html
      .replace(/<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>\s*/i, "")
      .replace(/<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>\s*/i, "");
  }

  const jsonLdBlock =
    seo.jsonLd.length > 0
      ? `<script id="fga-route-structured-data" type="application/ld+json">${JSON.stringify(
          seo.jsonLd
        )}</script>`
      : "";
  html = html.replace(
    /<script\s+id="fga-route-structured-data"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    jsonLdBlock
  );

  html = html.replace(
    /<noscript\s+id="fga-static-seo-snapshot">[\s\S]*?<\/noscript>/gi,
    ""
  );
  const staticRootHtml = buildStaticRouteRootHtml(routePath);
  if (staticRootHtml) {
    if (html.includes("<!--FGA_SSR_ROOT_START-->")) {
      html = html.replace(
        /<!--FGA_SSR_ROOT_START-->[\s\S]*?<!--FGA_SSR_ROOT_END-->/i,
        staticRootHtml
      );
    } else {
      html = html.replace(
        /<div\s+id="root"([^>]*)><\/div>/i,
        `<div id="root"$1>${staticRootHtml}</div>`
      );
    }
  }

  return html;
}

function writeStaticRouteFiles(routePath: string, pageHtml: string) {
  const cleanRel = routePath.replace(/^\/+/, "").replace(/\/+$/, "");
  if (!cleanRel) return;

  const flatHtmlPath = path.join(distDir, `${cleanRel}.html`);
  const nestedIndexPath = path.join(distDir, cleanRel, "index.html");

  fs.mkdirSync(path.dirname(flatHtmlPath), { recursive: true });
  fs.mkdirSync(path.dirname(nestedIndexPath), { recursive: true });

  fs.writeFileSync(flatHtmlPath, pageHtml, "utf-8");
  fs.writeFileSync(nestedIndexPath, pageHtml, "utf-8");
}

function runStaticGeneration() {
  if (!fs.existsSync(distIndexPath)) {
    console.error("dist/index.html not found. Run vite build first.");
    process.exit(1);
  }

  const templateHtml = fs.readFileSync(distIndexPath, "utf-8");

  // 1. Statically generate all 200 `/visa-checklist/[slug]` pages via generateStaticParams()
  const staticVisaSlugs = generateVisaStaticParams();
  let generatedVisaCount = 0;

  for (const { slug } of staticVisaSlugs) {
    const routePath = `/visa-checklist/${slug}`;
    const pageHtml = buildStaticHtmlForRoute(templateHtml, routePath);
    writeStaticRouteFiles(routePath, pageHtml);
    generatedVisaCount += 1;
  }

  // 2. Statically generate all canonical `/locations/[state]` pages via generateLocationStaticParams()
  const staticLocationStates = generateLocationStaticParams();
  let generatedLocationCount = 0;

  for (const { state } of staticLocationStates) {
    // Skip legacy apostille-agent-* aliases (301 redirected in server.ts)
    if (state.startsWith("apostille-agent-")) continue;
    const routePath = `/locations/${state}`;
    const pageHtml = buildStaticHtmlForRoute(templateHtml, routePath);
    writeStaticRouteFiles(routePath, pageHtml);
    generatedLocationCount += 1;
  }

  // 2B. Statically generate all 69 `/documents/[slug]` pages via generateDocumentStaticParams()
  const staticDocumentSlugs = generateDocumentStaticParams();
  let generatedDocumentCount = 0;

  for (const { slug } of staticDocumentSlugs) {
    const routePath = `/documents/${slug}`;
    const pageHtml = buildStaticHtmlForRoute(templateHtml, routePath);
    writeStaticRouteFiles(routePath, pageHtml);
    generatedDocumentCount += 1;
  }

  // 3. Statically generate all other canonical indexable routes (Services, Countries, Translations, Blog)
  let totalRoutesGenerated =
    generatedVisaCount + generatedLocationCount + generatedDocumentCount;
  for (const route of PUBLIC_INDEXABLE_ROUTES) {
    if (
      route.path === "/" ||
      route.path.startsWith("/visa-checklist/") ||
      route.path.startsWith("/locations/") ||
      route.path.startsWith("/documents/")
    ) {
      continue;
    }
    const pageHtml = buildStaticHtmlForRoute(templateHtml, route.path);
    writeStaticRouteFiles(route.path, pageHtml);
    totalRoutesGenerated += 1;
  }

  // 4. Enrich root dist/index.html with Homepage (/) static SEO snapshot & JSON-LD after sub-routes are built
  const homePageHtml = buildStaticHtmlForRoute(templateHtml, "/");
  fs.writeFileSync(distIndexPath, homePageHtml, "utf-8");

  // 4B. Write dedicated static dist/404.html with noindex, nofollow and zero canonical/hreflang conflict
  const notFoundHtml = buildStaticHtmlForRoute(templateHtml, "/404");
  fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf-8");

  // 5. Write static sitemap.xml, feed.xml, llms.txt, llms-full.txt, and robots.txt synced to both dist/ and public/
  const sitemapXml = generateSitemapXml();
  const crawlStats = crawlSiteRoutes();
  const robotsTxt = generateRobotsTxt();
  const llmsTxt = generateLlmsTxt();
  const llmsFullTxt = generateLlmsFullTxt();
  const rssFeedXml = generateRssFeedXml();
  const publicDir = path.resolve(__dirname, "../public");

  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf-8");
  fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf-8");
  fs.writeFileSync(path.join(distDir, "feed.xml"), rssFeedXml, "utf-8");
  fs.writeFileSync(path.join(publicDir, "feed.xml"), rssFeedXml, "utf-8");
  fs.writeFileSync(path.join(distDir, "robots.txt"), robotsTxt, "utf-8");
  fs.writeFileSync(path.join(publicDir, "robots.txt"), robotsTxt, "utf-8");
  fs.writeFileSync(path.join(distDir, "llms.txt"), llmsTxt, "utf-8");
  fs.writeFileSync(path.join(publicDir, "llms.txt"), llmsTxt, "utf-8");
  fs.writeFileSync(path.join(distDir, "llms-full.txt"), llmsFullTxt, "utf-8");
  fs.writeFileSync(path.join(publicDir, "llms-full.txt"), llmsFullTxt, "utf-8");

  console.log(
    `[SSG] Pre-generated ${generatedVisaCount} /visa-checklist/[slug] + ${generatedLocationCount} /locations/[state] + ${generatedDocumentCount} /documents/[slug] pages (${totalRoutesGenerated} total static SEO pages) + Homepage index.html + sitemap.xml (${crawlStats.totalUrls} canonical URLs across ${crawlStats.deepLinksScanned} deep links), feed.xml, robots.txt & llms.txt.`
  );
}

runStaticGeneration();
