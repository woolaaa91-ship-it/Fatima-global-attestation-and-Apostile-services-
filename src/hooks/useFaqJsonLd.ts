import { useEffect, useId, useMemo } from "react";
import {
  registerFaqSection,
  unregisterFaqSection,
  type FaqJsonLdItem,
} from "../utils/faqSchemaSync";

interface UseFaqJsonLdOptions {
  title?: string;
  enabled?: boolean;
}

/**
 * Dynamically registers a rendered FAQ section's data array into the page's
 * single authoritative Schema.org `FAQPage` JSON-LD script in `<head>`.
 *
 * - Automatically deduplicates questions across multiple FAQ accordions on the same page
 * - Strips any duplicate static `FAQPage` node so Google Rich Results never reports duplicates
 * - Cleans up cleanly when the component unmounts or the user navigates to another route
 */
export function useFaqJsonLd(
  items: ReadonlyArray<FaqJsonLdItem | null | undefined> | undefined,
  options?: UseFaqJsonLdOptions
): void {
  const sectionId = useId();
  const enabled = options?.enabled !== false;
  const title = options?.title;

  const signature = useMemo(() => {
    if (!enabled || !items || items.length === 0) return "";
    return items
      .map((item) => (item ? `${item.question}::${item.answer}` : ""))
      .join("||");
  }, [enabled, items]);

  useEffect(() => {
    if (!enabled || !items || items.length === 0) {
      unregisterFaqSection(sectionId);
      return;
    }

    registerFaqSection(sectionId, items, title);

    return () => {
      unregisterFaqSection(sectionId);
    };
  }, [sectionId, enabled, title, signature]);
}
