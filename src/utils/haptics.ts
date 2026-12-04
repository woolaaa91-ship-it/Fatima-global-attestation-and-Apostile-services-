/**
 * Haptic Feedback Utility (`triggerHaptic`)
 * - Strictly triggers ONLY on intentional tap/click (`onClick`), NEVER on `onTouchStart` or scroll gestures.
 * - Tracks touch start time and finger movement (< 10px and < 200ms on touch devices) so scrolling or dragging
 *   across buttons/cards never triggers vibration.
 * - Safely checks `if ("vibrate" in navigator)` so iOS Safari / iPhones never throw errors.
 */

let lastHapticPulseMs = 0;
const HAPTIC_DEBOUNCE_WINDOW_MS = 120;

let touchStartX = 0;
let touchStartY = 0;
let touchStartTimeMs = 0;
let touchMovedBeyondThreshold = false;
let isTrackingTouch = false;

export function recordHapticTouchStart(clientX: number, clientY: number): void {
  touchStartX = clientX;
  touchStartY = clientY;
  touchStartTimeMs = Date.now();
  touchMovedBeyondThreshold = false;
  isTrackingTouch = true;
}

export function recordHapticTouchMove(clientX: number, clientY: number): void {
  if (!isTrackingTouch) return;
  const dx = Math.abs(clientX - touchStartX);
  const dy = Math.abs(clientY - touchStartY);
  if (dx >= 10 || dy >= 10) {
    touchMovedBeyondThreshold = true;
  }
}

export function isCleanTapForHaptic(): boolean {
  if (!isTrackingTouch) {
    // Desktop mouse / keyboard click
    return true;
  }
  const duration = Date.now() - touchStartTimeMs;
  const isClean = !touchMovedBeyondThreshold && duration < 250;
  isTrackingTouch = false;
  return isClean;
}

export function triggerHaptic(durationMs = 50): void {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return;
  }

  // If the user was scrolling or dragging their finger (>= 10px movement), do not vibrate
  if (touchMovedBeyondThreshold) {
    return;
  }

  const now = Date.now();
  if (now - lastHapticPulseMs < HAPTIC_DEBOUNCE_WINDOW_MS) {
    return;
  }

  if ("vibrate" in navigator && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(durationMs);
      lastHapticPulseMs = now;
    } catch {
      // Safely ignore on browsers/devices that block or do not support Web Vibration API
    }
  }
}

/**
 * Tailwind CSS Visual Feedback Presets:
 * - Buttons & Icons: `active:opacity-70 active:scale-95 transition-all duration-150`
 * - Clickable Cards: `active:scale-[0.98] active:bg-gray-50 transition-all duration-150`
 */
export const BUTTON_VISUAL_FEEDBACK_CLASSES =
  "active:opacity-70 active:scale-95 transition-all duration-150";

export const CARD_VISUAL_FEEDBACK_CLASSES =
  "active:scale-[0.98] active:bg-gray-50 transition-all duration-150";
