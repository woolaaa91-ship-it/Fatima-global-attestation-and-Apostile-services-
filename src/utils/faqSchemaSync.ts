/**
 * FATIMA GLOBAL ATTESTATION — Dynamic FAQPage JSON-LD Builder & Head Synchronizer
 *
 * Safe to import in both Browser (React SPA) and Node.js (Express server.ts).
 *
 * How it prevents duplicate FAQPage schemas (a Google Rich Results error):
 * 1. On SSR / initial HTML, `resolveRouteSEO()` injects `<script id="fga-route-structured-data">`
 *    with the route's complete JSON-LD graph (including `FAQPage`).
 * 2. When React mounts ANY FAQ section (`FAQAccordion`, `FaqSection`, `ServicePage`,
 *    `BlogPostView`, etc.), it registers its live FAQ data array via `registerFaqSection()`.
 * 3. `reconcileDynamicFaqSchema()` merges & deduplicates all mounted FAQ items on the
 *    active page, removes any `FAQPage` node from `#fga-route-structured-data`, and writes
 *    ONE authoritative `<script id="fga-dynamic-faq-schema" type="application/ld+json">`
 *    directly in `<head>` matching the exact live FAQ content on screen.
 */

export interface FaqJsonLdItem {
  question: string;
  answer: string;
}

export interface FaqPageJsonLdOptions {
  pageUrl?: string;
  title?: string;
}

export const DYNAMIC_FAQ_SCRIPT_ID = "fga-dynamic-faq-schema";
export const ROUTE_SCHEMA_SCRIPT_ID = "fga-route-structured-data";

interface RegisteredFaqSection {
  id: string;
  title?: string;
  items: FaqJsonLdItem[];
}

const activeFaqSections = new Map<string, RegisteredFaqSection>();
let syncScheduled = false;

/**
 * Normalizes plain text for Schema.org FAQPage `name` / `acceptedAnswer.text`
 * without altering factual content.
 */
function normalizeFaqText(value: string): string {
  return String(value || "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Deduplicates and validates FAQ items from one or more data arrays.
 */
export function normalizeAndDeduplicateFaqs(
  items: ReadonlyArray<FaqJsonLdItem | null | undefined>
): FaqJsonLdItem[] {
  const seen = new Set<string>();
  const cleaned: FaqJsonLdItem[] = [];

  for (const item of items) {
    if (!item) continue;
    const question = normalizeFaqText(item.question);
    const answer = normalizeFaqText(item.answer);
    if (!question || !answer) continue;

    const dedupeKey = question.toLowerCase().replace(/\s+/g, " ");
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    cleaned.push({ question, answer });
  }

  return cleaned;
}

/**
 * Builds a valid Schema.org `FAQPage` JSON-LD object dynamically from any FAQ data array.
 */
export function buildFaqPageJsonLd(
  items: ReadonlyArray<FaqJsonLdItem | null | undefined>,
  options?: FaqPageJsonLdOptions
): Record<string, unknown> | null {
  const cleaned = normalizeAndDeduplicateFaqs(items);
  if (cleaned.length === 0) return null;

  const pageUrl = options?.pageUrl?.trim();
  const title = options?.title?.trim();

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(pageUrl ? { "@id": `${pageUrl}#faqpage`, url: pageUrl } : {}),
    ...(title ? { name: title } : {}),
    mainEntity: cleaned.map((faq, idx) => ({
      "@type": "Question",
      ...(pageUrl ? { "@id": `${pageUrl}#faq-question-${idx + 1}` } : {}),
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

function getCurrentCanonicalUrl(): string {
  if (typeof document !== "undefined") {
    const canonical = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;
    if (canonical?.href) {
      return canonical.href;
    }
  }
  if (typeof window !== "undefined" && window.location) {
    return `${window.location.origin}${window.location.pathname}`;
  }
  return "";
}

/**
 * Strips any `FAQPage` block from `#fga-route-structured-data` so the document
 * never contains duplicate `FAQPage` schemas when the dynamic FAQ script is active.
 */
function stripStaticFaqPageFromRouteScript(): void {
  if (typeof document === "undefined") return;
  const routeScript = document.getElementById(
    ROUTE_SCHEMA_SCRIPT_ID
  ) as HTMLScriptElement | null;
  if (!routeScript || !routeScript.text) return;

  try {
    const parsed = JSON.parse(routeScript.text);
    if (Array.isArray(parsed)) {
      const filtered = parsed.filter(
        (node) => !(node && typeof node === "object" && node["@type"] === "FAQPage")
      );
      if (filtered.length !== parsed.length) {
        routeScript.text = JSON.stringify(filtered);
      }
    } else if (parsed && typeof parsed === "object" && parsed["@type"] === "FAQPage") {
      routeScript.remove();
    }
  } catch {
    // Ignore malformed JSON in route script
  }
}

/**
 * Synchronizes `<head>` with a single authoritative `FAQPage` JSON-LD script
 * built from all currently mounted FAQ sections on the page.
 * Safe to invoke after `applyRouteSEO()` or whenever FAQ components mount/unmount.
 */
export function reconcileDynamicFaqSchema(): void {
  if (typeof document === "undefined") return;

  const combinedItems: FaqJsonLdItem[] = [];
  let primaryTitle: string | undefined;

  for (const section of activeFaqSections.values()) {
    if (!primaryTitle && section.title) {
      primaryTitle = section.title;
    }
    for (const item of section.items) {
      combinedItems.push(item);
    }
  }

  const existingDynamicScript = document.getElementById(
    DYNAMIC_FAQ_SCRIPT_ID
  ) as HTMLScriptElement | null;

  if (combinedItems.length === 0) {
    if (existingDynamicScript) {
      existingDynamicScript.remove();
    }
    return;
  }

  const pageUrl = getCurrentCanonicalUrl();
  const schema = buildFaqPageJsonLd(combinedItems, {
    pageUrl: pageUrl || undefined,
    title: primaryTitle,
  });

  if (!schema) {
    if (existingDynamicScript) {
      existingDynamicScript.remove();
    }
    return;
  }

  // Ensure zero duplicate FAQPage nodes in the route-level script
  stripStaticFaqPageFromRouteScript();

  const serialized = JSON.stringify(schema);
  if (existingDynamicScript) {
    if (existingDynamicScript.text !== serialized) {
      existingDynamicScript.text = serialized;
    }
    existingDynamicScript.dataset.faqCount = String(
      Array.isArray(schema.mainEntity) ? schema.mainEntity.length : 0
    );
    return;
  }

  const script = document.createElement("script");
  script.id = DYNAMIC_FAQ_SCRIPT_ID;
  script.type = "application/ld+json";
  script.dataset.faqCount = String(
    Array.isArray(schema.mainEntity) ? schema.mainEntity.length : 0
  );
  script.text = serialized;
  document.head.appendChild(script);
}

function scheduleReconcile(): void {
  if (typeof document === "undefined") return;
  if (syncScheduled) return;
  syncScheduled = true;
  Promise.resolve().then(() => {
    syncScheduled = false;
    reconcileDynamicFaqSchema();
  });
}

/**
 * Registers or updates a live FAQ section's items in the page-level FAQPage schema.
 */
export function registerFaqSection(
  id: string,
  items: ReadonlyArray<FaqJsonLdItem | null | undefined>,
  title?: string
): void {
  const cleaned = normalizeAndDeduplicateFaqs(items);
  if (cleaned.length === 0) {
    activeFaqSections.delete(id);
  } else {
    activeFaqSections.set(id, { id, title, items: cleaned });
  }
  scheduleReconcile();
}

/**
 * Unregisters an unmounted FAQ section and reconciles the active FAQPage schema.
 */
export function unregisterFaqSection(id: string): void {
  if (activeFaqSections.delete(id)) {
    scheduleReconcile();
  }
}
