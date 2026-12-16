/**
 * Haptic Feedback Utility (`triggerHaptic`)
 * - Tuned to a crisp, light smartphone keyboard key-tap pulse (12ms) on intentional taps/clicks only.
 * - Strictly triggers ONLY on intentional tap/click (`click`), NEVER on `touchstart` or scroll gestures.
 * - Tracks touch start time and finger movement (< 12px and < 550ms on touch devices) so scrolling or dragging
 *   across buttons/cards never triggers vibration, while rapid consecutive taps feel crisp like a phone keyboard.
 * - Safely checks `if ("vibrate" in navigator)` so iOS Safari / desktop browsers never throw errors.
 */

export const KEYBOARD_TAP_HAPTIC_MS = 12;

let lastHapticPulseMs = 0;
const HAPTIC_DEBOUNCE_WINDOW_MS = 45;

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
  if (dx >= 12 || dy >= 12) {
    touchMovedBeyondThreshold = true;
  }
}

export function recordHapticTouchCancel(): void {
  touchMovedBeyondThreshold = false;
  isTrackingTouch = false;
}

export function isCleanTapForHaptic(): boolean {
  if (!isTrackingTouch) {
    // Desktop mouse / keyboard click
    touchMovedBeyondThreshold = false;
    return true;
  }
  const duration = Date.now() - touchStartTimeMs;
  const isClean = !touchMovedBeyondThreshold && duration < 550;
  isTrackingTouch = false;
  touchMovedBeyondThreshold = false;
  return isClean;
}

export function triggerHaptic(durationMs = KEYBOARD_TAP_HAPTIC_MS): void {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return;
  }

  // Expire stale touch-move flags after 1s so scrolling never blocks later clicks
  if (touchMovedBeyondThreshold && Date.now() - touchStartTimeMs < 1000) {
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
 * Crisp silent tactile feedback specifically tuned for interactive document selection cards:
 * - Select: crisp 14ms keyboard-style tick
 * - Unselect: lighter 10ms release tick
 */
export function triggerCheckboxHaptic(willBeSelected: boolean): void {
  triggerHaptic(willBeSelected ? 14 : 10);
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
