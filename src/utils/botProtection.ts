import React, { useRef, useCallback } from "react";

/**
 * 2-Second (2000ms) Click Throttling Cooldown for WhatsApp, Call, and Form buttons.
 * Prevents duplicate clicks, spam scripts, and multiple tabs opening simultaneously.
 */
export const CLICK_THROTTLE_COOLDOWN_MS = 2000;

/**
 * Minimum human interaction time (ms) between form mount and submission.
 * Automated headless scripts typically submit in < 150ms.
 */
const MIN_HUMAN_FILL_TIME_MS = 600;

let globalLastWhatsAppOpenTime = 0;

/**
 * React Hook: `useClickThrottle`
 * Tracks the last click timestamp in a `useRef` (zero re-renders, zero visible UI changes).
 * If the user or a bot clicks again within 2 seconds (2000ms), ignores the click silently.
 */
export function useClickThrottle(cooldownMs: number = CLICK_THROTTLE_COOLDOWN_MS) {
  const lastClickTimeRef = useRef<number>(0);

  /**
   * Returns `true` if the click is allowed, or `false` if throttled (clicked within 2s).
   * When throttled on an event, automatically calls `preventDefault()` and `stopPropagation()`
   * so no extra WhatsApp tab or phone dialer is triggered.
   */
  const allowClick = useCallback(
    (event?: React.MouseEvent<HTMLElement> | React.FormEvent<HTMLElement>): boolean => {
      const now = Date.now();
      if (now - lastClickTimeRef.current < cooldownMs) {
        if (event) {
          event.preventDefault();
          event.stopPropagation();
        }
        return false;
      }
      lastClickTimeRef.current = now;
      return true;
    },
    [cooldownMs]
  );

  return { allowClick, lastClickTimeRef };
}

/**
 * Invisible Honeypot & Timing Check:
 * Returns `true` if a bot filled the hidden `website_url` input OR submitted inhumanly fast.
 */
export function isBotSubmission(
  honeypotValue: string,
  formMountedAtMs?: number
): boolean {
  if (honeypotValue && honeypotValue.trim().length > 0) {
    return true;
  }
  if (
    typeof formMountedAtMs === "number" &&
    Date.now() - formMountedAtMs < MIN_HUMAN_FILL_TIME_MS
  ) {
    return true;
  }
  return false;
}

/**
 * Opens a WhatsApp URL safely in a single new tab (`target="_blank"`, `rel="noopener noreferrer"`)
 * while strictly preventing multiple tabs from opening if the user spams the button within 2 seconds.
 */
export function openWhatsAppSingleTab(url: string): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  const now = Date.now();
  if (now - globalLastWhatsAppOpenTime < CLICK_THROTTLE_COOLDOWN_MS) {
    return false;
  }
  globalLastWhatsAppOpenTime = now;

  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
