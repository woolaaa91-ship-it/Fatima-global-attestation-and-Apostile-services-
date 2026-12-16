/**
 * FATIMA GLOBAL ATTESTATION - Google Analytics 4 (GA4) & Microsoft Clarity Conversion Tracker
 * Tracks 100% of lead conversion actions across the entire site:
 * 1. `whatsapp_click` (with `{ page, button_text, link_url }`)
 * 2. `phone_click`    (with `{ page, phone_number, button_text }`)
 * 3. `form_submit`    (with `{ page, form_name }`)
 * 4. `page_view`      (SPA route transitions for GA4 + Clarity virtual page context)
 */

const metaEnv =
  typeof import.meta !== "undefined"
    ? (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    : undefined;

export const GA_MEASUREMENT_ID: string = (
  metaEnv?.VITE_GA_MEASUREMENT_ID ||
  (typeof process !== "undefined"
    ? process.env?.VITE_GA_MEASUREMENT_ID || process.env?.NEXT_PUBLIC_GA_MEASUREMENT_ID
    : "") ||
  ""
).trim();

export const CLARITY_PROJECT_ID: string = (
  metaEnv?.VITE_CLARITY_PROJECT_ID ||
  (typeof process !== "undefined"
    ? process.env?.VITE_CLARITY_PROJECT_ID || process.env?.NEXT_PUBLIC_CLARITY_PROJECT_ID
    : "") ||
  ""
).trim();

export function isConfiguredGaId(id: string = GA_MEASUREMENT_ID): boolean {
  const trimmed = id.trim();
  return (
    trimmed.length > 0 &&
    trimmed !== "G-XXXXXXXXXX" &&
    !/^G-X+$/i.test(trimmed) &&
    /^G-[A-Z0-9]+$/i.test(trimmed)
  );
}

export function isConfiguredClarityId(
  id: string = CLARITY_PROJECT_ID
): boolean {
  const trimmed = id.trim();
  return (
    trimmed.length >= 6 &&
    !/^X+$/i.test(trimmed) &&
    !/placeholder/i.test(trimmed) &&
    /^[a-zA-Z0-9_-]+$/.test(trimmed)
  );
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (
      command: "config" | "event" | "js",
      targetIdOrEventName: string | Date,
      params?: Record<string, unknown>
    ) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

let lastEventSignature = "";
let lastEventTime = 0;

function shouldFireDeduplicated(signature: string): boolean {
  const now = Date.now();
  if (signature === lastEventSignature && now - lastEventTime < 350) {
    return false;
  }
  lastEventSignature = signature;
  lastEventTime = now;
  return true;
}

export function getCurrentPagePath(customPath?: string): string {
  if (customPath && customPath.trim().length > 0) {
    return customPath.trim();
  }
  if (typeof window !== "undefined" && window.location?.pathname) {
    return window.location.pathname;
  }
  return "/";
}

/**
 * Safely dispatches an event to GA4 (`window.gtag` / `window.dataLayer`) and
 * Microsoft Clarity (`window.clarity`) when available in the browser.
 */
export function sendGAEvent(
  eventName: string,
  params: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...params,
    });
  }

  if (typeof window.clarity === "function") {
    try {
      window.clarity("event", eventName);
      if (typeof params.page === "string") {
        window.clarity("set", "conversion_page", params.page);
      }
      if (typeof params.button_text === "string") {
        window.clarity("set", "last_cta_label", params.button_text.slice(0, 80));
      }
    } catch {
      // Ignore Clarity runtime errors safely
    }
  }
}

/**
 * 1. WHATSAPP CLICK TRACKING (`whatsapp_click`)
 * Fires whenever a user clicks any WhatsApp CTA (`wa.me` / `api.whatsapp.com`).
 */
export function trackWhatsAppClick(
  customPagePath?: string,
  buttonLabel?: string,
  linkUrl?: string
): void {
  const page = getCurrentPagePath(customPagePath);
  if (!shouldFireDeduplicated(`whatsapp_click:${page}`)) return;

  const cleanLabel = (buttonLabel || "WhatsApp CTA").trim().slice(0, 120);
  sendGAEvent("whatsapp_click", {
    page,
    page_location:
      typeof window !== "undefined" ? window.location.href : undefined,
    button_text: cleanLabel,
    transport_type: "beacon",
    ...(linkUrl ? { link_url: linkUrl.slice(0, 240) } : {}),
  });

  // GA4 standard Recommended Event for Lead Generation Key Event tracking
  sendGAEvent("generate_lead", {
    lead_source: "whatsapp",
    page,
    button_text: cleanLabel,
    currency: "INR",
    value: 1,
    transport_type: "beacon",
  });
}

/**
 * 2. CALL CLICK TRACKING (`phone_click`)
 * Fires whenever a user clicks any telephone (`tel:`) button or link.
 */
export function trackPhoneClick(
  customPagePath?: string,
  phoneNumber?: string,
  buttonLabel?: string
): void {
  const page = getCurrentPagePath(customPagePath);
  if (!shouldFireDeduplicated(`phone_click:${page}`)) return;

  const cleanLabel = (buttonLabel || "Phone Call CTA").trim().slice(0, 120);
  sendGAEvent("phone_click", {
    page,
    phone_number: (phoneNumber || "+91 93108 62661").trim(),
    button_text: cleanLabel,
    transport_type: "beacon",
  });

  sendGAEvent("generate_lead", {
    lead_source: "phone_call",
    page,
    button_text: cleanLabel,
    currency: "INR",
    value: 1,
    transport_type: "beacon",
  });
}

/**
 * 3. FORM SUBMISSION TRACKING (`form_submit` + `generate_lead`)
 * Fires whenever a user submits an enquiry or quote form.
 */
export function trackFormSubmit(
  formName = "quote_enquiry_form",
  customPagePath?: string,
  details: {
    service?: string;
    destinationCountry?: string;
    channel?: "whatsapp" | "email";
  } = {}
): void {
  const page = getCurrentPagePath(customPagePath);
  if (!shouldFireDeduplicated(`form_submit:${page}:${formName}`)) return;

  const extraParams: Record<string, unknown> = {
    ...(details.service ? { service_name: details.service.slice(0, 120) } : {}),
    ...(details.destinationCountry
      ? { destination_country: details.destinationCountry.slice(0, 80) }
      : {}),
    ...(details.channel ? { enquiry_channel: details.channel } : {}),
  };

  sendGAEvent("form_submit", {
    page,
    form_name: formName,
    transport_type: "beacon",
    ...extraParams,
  });

  sendGAEvent("generate_lead", {
    lead_source: details.channel === "email" ? "quote_email" : "quote_form",
    page,
    form_name: formName,
    currency: "INR",
    value: 1,
    transport_type: "beacon",
    ...extraParams,
  });
}

/**
 * 3.2. PRIORITY CALL BOOKING TRACKING (`book_priority_call` + `generate_lead`)
 * Fires when a user confirms a callback slot in BookPriorityCallModal.
 */
export function trackBookPriorityCall(
  details: {
    slotLabel?: string;
    documentName?: string;
  } = {},
  customPagePath?: string
): void {
  const page = getCurrentPagePath(customPagePath);
  const slot = (details.slotLabel || "Office Hours").trim().slice(0, 80);
  const docName = (details.documentName || "General Document")
    .trim()
    .slice(0, 120);
  if (!shouldFireDeduplicated(`book_priority_call:${page}:${slot}`)) return;

  sendGAEvent("book_priority_call", {
    page,
    callback_slot: slot,
    document_name: docName,
    transport_type: "beacon",
  });

  sendGAEvent("generate_lead", {
    lead_source: "priority_call",
    page,
    callback_slot: slot,
    document_name: docName,
    currency: "INR",
    value: 1,
    transport_type: "beacon",
  });
}

/**
 * 3.3. THANK-YOU CONFIRMATION PAGE CONVERSION (`thank_you_conversion`)
 * Fires once per enquiry receipt on `/thank-you` for clean destination-URL ad attribution.
 */
export function trackThankYouConversion(details: {
  receiptId: string;
  leadType: string;
  service?: string;
  destinationCountry?: string;
  sourcePage?: string;
}): void {
  if (!shouldFireDeduplicated(`thank_you:${details.receiptId}`)) return;

  sendGAEvent("thank_you_conversion", {
    page: "/thank-you",
    receipt_id: details.receiptId.slice(0, 40),
    lead_type: details.leadType,
    source_page: (details.sourcePage || "/").slice(0, 120),
    ...(details.service ? { service_name: details.service.slice(0, 120) } : {}),
    ...(details.destinationCountry
      ? { destination_country: details.destinationCountry.slice(0, 80) }
      : {}),
    currency: "INR",
    value: 1,
    transport_type: "beacon",
  });
}

/**
 * 3.5. DOCUMENT ROUTE FINDER CONVERSION TRACKING (`route_finder_action`)
 * Tracks Route Finder enquiries, downloadable checklists, and pre-filled quote transitions.
 */
export function trackRouteFinderEvent(
  action: "whatsapp_enquiry" | "checklist_download" | "prefill_quote" | "priority_call",
  details: {
    country?: string;
    documentType?: string;
    documentCategory?: string;
    issuingState?: string;
    purpose?: string;
  } = {},
  customPagePath?: string
): void {
  const page = getCurrentPagePath(customPagePath);
  const signature = `route_finder:${action}:${page}:${details.country || ""}:${details.documentType || ""}`;
  if (!shouldFireDeduplicated(signature)) return;

  sendGAEvent("route_finder_action", {
    page,
    action,
    destination_country: (details.country || "").slice(0, 80),
    document_type: (details.documentType || "").slice(0, 100),
    document_category: (details.documentCategory || "").slice(0, 40),
    issuing_state: (details.issuingState || "").slice(0, 80),
    purpose: (details.purpose || "").slice(0, 80),
  });
}

/**
 * 4. PAGE VIEW TRACKING (`page_view`)
 * Fires on SPA route navigation changes so GA4 and Clarity record every virtual pageview.
 */
export function trackPageView(path?: string): void {
  if (typeof window === "undefined") return;
  const pagePath = getCurrentPagePath(path);

  if (typeof window.gtag === "function" && isConfiguredGaId(GA_MEASUREMENT_ID)) {
    window.gtag("config", GA_MEASUREMENT_ID, {
      page_path: pagePath,
      page_title: typeof document !== "undefined" ? document.title : undefined,
    });
  }

  if (typeof window.clarity === "function") {
    try {
      window.clarity("set", "page_path", pagePath);
    } catch {
      // Ignore Clarity runtime errors safely
    }
  }
}

/**
 * Global Delegated Click, Throttling & Submit Listener:
 * 1. Enforces a 2-second (2000ms) click throttle in the background for all WhatsApp and Call links
 *    so spamming a button never opens multiple WhatsApp tabs or triggers repeated dialers.
 * 2. Guarantees every WhatsApp link opens safely in a new tab (`target="_blank"`, `rel="noopener noreferrer"`).
 * 3. Captures 100% of `whatsapp_click`, `phone_click`, and `form_submit` events across every
 *    `wa.me`, `api.whatsapp.com`, `whatsapp.com/send`, and `tel:` link sitewide (including portals/modals).
 */
const BUTTON_CLICK_THROTTLE_MS = 2000;
let lastGlobalWhatsAppClickAt = 0;
let lastGlobalPhoneClickAt = 0;

export function attachGlobalConversionTracking(): () => void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }

  const handleDocumentClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const anchor = target.closest("a");
    if (!anchor) return;

    const href = (anchor.getAttribute("href") || "").trim();
    if (!href) return;

    const lowerHref = href.toLowerCase();
    const now = Date.now();

    // Check for WhatsApp links (wa.me, api.whatsapp.com, whatsapp.com/send)
    if (
      lowerHref.includes("wa.me/") ||
      lowerHref.includes("api.whatsapp.com") ||
      lowerHref.includes("whatsapp.com/send")
    ) {
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");

      if (now - lastGlobalWhatsAppClickAt < BUTTON_CLICK_THROTTLE_MS) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      lastGlobalWhatsAppClickAt = now;

      const label =
        anchor.getAttribute("data-analytics-label") ||
        anchor.getAttribute("aria-label") ||
        (anchor.textContent || "").replace(/\s+/g, " ").trim() ||
        "WhatsApp CTA";
      trackWhatsAppClick(window.location.pathname, label, href);
      return;
    }

    // Check for Phone Call links (tel:)
    if (lowerHref.startsWith("tel:")) {
      if (now - lastGlobalPhoneClickAt < BUTTON_CLICK_THROTTLE_MS) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      lastGlobalPhoneClickAt = now;

      const phone = href.replace(/^tel:/i, "").trim();
      const label =
        anchor.getAttribute("data-analytics-label") ||
        anchor.getAttribute("aria-label") ||
        (anchor.textContent || "").replace(/\s+/g, " ").trim() ||
        "Phone Call CTA";
      trackPhoneClick(window.location.pathname, phone, label);
    }
  };

  const handleDocumentSubmit = (event: SubmitEvent) => {
    const form = event.target as HTMLFormElement | null;
    if (form) {
      const honeypotInput = form.querySelector(
        'input[name="website_url"]'
      ) as HTMLInputElement | null;
      if (honeypotInput && honeypotInput.value.trim().length > 0) {
        return;
      }
    }
    const formName =
      form?.getAttribute("id") ||
      form?.getAttribute("name") ||
      "quote_enquiry_form";
    trackFormSubmit(formName, window.location.pathname);
  };

  document.addEventListener("click", handleDocumentClick, { capture: true });
  document.addEventListener("submit", handleDocumentSubmit, { capture: true });

  return () => {
    document.removeEventListener("click", handleDocumentClick, {
      capture: true,
    });
    document.removeEventListener("submit", handleDocumentSubmit, {
      capture: true,
    });
  };
}
