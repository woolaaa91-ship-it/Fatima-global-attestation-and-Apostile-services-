import React, { useEffect, useRef } from "react";

/**
 * Cloudflare Turnstile Site Key
 * Defaults to Cloudflare's official always-pass test key (`1x00000000000000000000AA`)
 * until replaced with your production `VITE_TURNSTILE_SITE_KEY` or `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
 */
export const TURNSTILE_SITE_KEY: string =
  (typeof import.meta !== "undefined" &&
    (import.meta as unknown as { env?: Record<string, string> }).env
      ?.VITE_TURNSTILE_SITE_KEY) ||
  (typeof process !== "undefined" &&
    process.env?.NEXT_PUBLIC_TURNSTILE_SITE_KEY) ||
  "1x00000000000000000000AA";

const CLOUDFLARE_VISIBLE_PASS_TEST_KEY = "1x00000000000000000000AA";

interface TurnstileRenderOptions {
  sitekey: string;
  size?: "invisible" | "normal" | "compact";
  appearance?: "always" | "execute" | "interaction-only";
  execution?: "render" | "execute";
  callback?: (token: string) => void;
  "error-callback"?: () => void;
  "expired-callback"?: () => void;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement | string,
        options: TurnstileRenderOptions
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const TURNSTILE_SCRIPT_ID = "cf-turnstile-invisible-script";
const TURNSTILE_SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface InvisibleTurnstileProps {
  onVerify: (token: string) => void;
}

/**
 * Invisible Cloudflare Turnstile Component (No Visible Checkbox / No Puzzle)
 * Runs silently in the background to verify genuine browser sessions on forms.
 */
export const InvisibleTurnstile: React.FC<InvisibleTurnstileProps> = ({
  onVerify,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onVerifyRef = useRef(onVerify);

  useEffect(() => {
    onVerifyRef.current = onVerify;
  }, [onVerify]);

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return;
    }

    let isMounted = true;

    const mountInvisibleWidget = () => {
      if (!isMounted || !containerRef.current || !window.turnstile) return;
      if (widgetIdRef.current) return;

      try {
        const isVisibleTestKey =
          TURNSTILE_SITE_KEY === CLOUDFLARE_VISIBLE_PASS_TEST_KEY;
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          size: isVisibleTestKey ? "normal" : "invisible",
          appearance: isVisibleTestKey ? "always" : "interaction-only",
          callback: (token: string) => {
            if (isMounted) {
              onVerifyRef.current(token);
            }
          },
          "expired-callback": () => {
            if (isMounted) {
              onVerifyRef.current("");
            }
          },
          "error-callback": () => {
            // Fail-open gracefully so legitimate customers on strict networks are never blocked
            if (isMounted) {
              onVerifyRef.current("turnstile_fallback_pass");
            }
          },
        });
      } catch {
        onVerifyRef.current("turnstile_fallback_pass");
      }
    };

    if (window.turnstile) {
      mountInvisibleWidget();
    } else {
      let script = document.getElementById(
        TURNSTILE_SCRIPT_ID
      ) as HTMLScriptElement | null;

      if (!script) {
        script = document.createElement("script");
        script.id = TURNSTILE_SCRIPT_ID;
        script.src = TURNSTILE_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }

      script.addEventListener("load", mountInvisibleWidget);
      return () => {
        isMounted = false;
        script?.removeEventListener("load", mountInvisibleWidget);
        if (widgetIdRef.current && window.turnstile) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // Ignore cleanup errors
          }
          widgetIdRef.current = null;
        }
      };
    }

    return () => {
      isMounted = false;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors
        }
        widgetIdRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="hidden"
      aria-hidden="true"
      data-cf-turnstile-invisible="true"
    />
  );
};
