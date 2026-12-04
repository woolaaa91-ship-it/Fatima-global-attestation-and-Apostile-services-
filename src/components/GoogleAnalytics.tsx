import React, { useEffect } from "react";
import {
  GA_MEASUREMENT_ID,
  CLARITY_PROJECT_ID,
  isConfiguredGaId,
  isConfiguredClarityId,
  attachGlobalConversionTracking,
  trackPageView,
} from "../utils/analytics";

interface GoogleAnalyticsProps {
  currentPath?: string;
}

const GA_SCRIPT_ID = "fga-ga4-gtag-script";
const CLARITY_SCRIPT_ID = "fga-ms-clarity-script";

/**
 * Cleanly loads Google Analytics 4 (`VITE_GA_MEASUREMENT_ID`) and
 * Microsoft Clarity (`VITE_CLARITY_PROJECT_ID`) only when real production IDs
 * are configured, and attaches global capture-phase conversion tracking for
 * 100% of WhatsApp (`wa.me`), Phone (`tel:`), and Form submit interactions.
 */
export const GoogleAnalytics: React.FC<GoogleAnalyticsProps> = ({
  currentPath,
}) => {
  // 1. Dynamically inject GA4 (gtag.js) when VITE_GA_MEASUREMENT_ID is configured
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof document === "undefined" ||
      !isConfiguredGaId(GA_MEASUREMENT_ID)
    ) {
      return;
    }

    if (!window.dataLayer) {
      window.dataLayer = [];
    }
    if (typeof window.gtag !== "function") {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
      window.gtag("js", new Date());
      window.gtag("config", GA_MEASUREMENT_ID, {
        send_page_view: false,
      });
    }

    if (!document.getElementById(GA_SCRIPT_ID)) {
      const script = document.createElement("script");
      script.id = GA_SCRIPT_ID;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
        GA_MEASUREMENT_ID
      )}`;
      document.head.appendChild(script);
    }
  }, []);

  // 2. Dynamically inject Microsoft Clarity when VITE_CLARITY_PROJECT_ID is configured
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof document === "undefined" ||
      !isConfiguredClarityId(CLARITY_PROJECT_ID)
    ) {
      return;
    }

    if (typeof window.clarity !== "function") {
      const clarityQueue = Object.assign(
        function (...args: unknown[]) {
          (clarityQueue.q = clarityQueue.q || []).push(args);
        },
        { q: [] as unknown[][] }
      );
      window.clarity = clarityQueue;
    }

    if (!document.getElementById(CLARITY_SCRIPT_ID)) {
      const script = document.createElement("script");
      script.id = CLARITY_SCRIPT_ID;
      script.async = true;
      script.src = `https://www.clarity.ms/tag/${encodeURIComponent(
        CLARITY_PROJECT_ID
      )}`;
      document.head.appendChild(script);
    }
  }, []);

  // 3. Attach global capture-phase click & form submit listeners once on mount
  useEffect(() => {
    const cleanup = attachGlobalConversionTracking();
    return cleanup;
  }, []);

  // 4. Track virtual SPA pageviews when currentPath changes
  useEffect(() => {
    if (
      currentPath &&
      (isConfiguredGaId(GA_MEASUREMENT_ID) ||
        isConfiguredClarityId(CLARITY_PROJECT_ID))
    ) {
      trackPageView(currentPath);
    }
  }, [currentPath]);

  return null;
};

export { GA_MEASUREMENT_ID, CLARITY_PROJECT_ID };
