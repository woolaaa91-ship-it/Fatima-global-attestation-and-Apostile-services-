import React, { useEffect, RefObject } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  'input:not([disabled]):not([type="hidden"])',
  "select:not([disabled])",
  "textarea:not([disabled])",
  "iframe",
  "object",
  "embed",
  '[contenteditable="true"]',
  'summary:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

/**
 * Returns all currently visible, keyboard-focusable elements inside a container.
 */
export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const candidates = Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  );
  return candidates.filter((el) => {
    if (el.hasAttribute("disabled") || el.getAttribute("aria-hidden") === "true") {
      return false;
    }
    if (el.closest('[hidden], [aria-hidden="true"]')) {
      return false;
    }
    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 0 || rect.height > 0 || el.getClientRects().length > 0;
  });
}

function safeFocus(el: HTMLElement | null): void {
  if (!el || !el.isConnected) return;
  try {
    el.focus({ preventScroll: true });
  } catch {
    try {
      el.focus();
    } catch {
      // Ignore unfocusable element errors
    }
  }
}

/**
 * Component-level keyboard focus trap hook for dialogs, drawers, and popovers.
 * Traps Tab / Shift+Tab inside `containerRef` while `isActive` is true, and restores
 * focus to the previously focused trigger element when `isActive` becomes false.
 */
export function useFocusTrap(
  containerRef: RefObject<HTMLElement | null>,
  isActive: boolean,
  onEscape?: () => void
): void {
  useEffect(() => {
    if (!isActive || typeof document === "undefined") return;

    const opener =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const rafId = window.requestAnimationFrame(() => {
      const container = containerRef.current;
      if (!container) return;
      if (container.contains(document.activeElement)) return;
      const focusables = getFocusableElements(container);
      if (focusables.length > 0) {
        safeFocus(focusables[0]);
      } else {
        if (!container.hasAttribute("tabindex")) {
          container.setAttribute("tabindex", "-1");
        }
        safeFocus(container);
      }
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      const container = containerRef.current;
      if (!container) return;

      if (event.key === "Escape" && onEscape) {
        onEscape();
        return;
      }

      if (event.key !== "Tab") return;

      const focusables = getFocusableElements(container);
      if (focusables.length === 0) {
        event.preventDefault();
        safeFocus(container);
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !container.contains(active)) {
          event.preventDefault();
          safeFocus(last);
        }
      } else {
        if (!active || active === last || !container.contains(active)) {
          event.preventDefault();
          safeFocus(first);
        }
      }
    };

    const handleFocusIn = (event: FocusEvent) => {
      const container = containerRef.current;
      if (!container) return;
      const target = event.target as HTMLElement | null;
      if (target && !container.contains(target)) {
        const focusables = getFocusableElements(container);
        safeFocus(focusables[0] ?? container);
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("focusin", handleFocusIn, true);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("focusin", handleFocusIn, true);
      if (opener && opener.isConnected) {
        window.requestAnimationFrame(() => safeFocus(opener));
      }
    };
  }, [containerRef, isActive, onEscape]);
}

interface ModalStackEntry {
  dialog: HTMLElement;
  opener: HTMLElement | null;
}

/**
 * Application-wide focus trap manager for every `[role="dialog"][aria-modal="true"]`
 * modal across the component tree (specimen zoom modals, lamination guide popups,
 * video protocol modal, legal modal, lightbox modals, admin modals, etc.).
 *
 * - Automatically detects when any modal enters or leaves the DOM (supporting nested modals).
 * - Saves the trigger element that opened the modal before moving focus inside.
 * - Strictly traps Tab / Shift+Tab and focusin events within the topmost modal.
 * - Restores focus to the exact trigger element when the modal closes.
 */
export const GlobalModalFocusTrap: React.FC = () => {
  useEffect(() => {
    if (typeof document === "undefined" || typeof MutationObserver === "undefined") {
      return;
    }

    const stack: ModalStackEntry[] = [];
    let lastNonModalFocus: HTMLElement | null = null;

    const getActiveDialogs = (): HTMLElement[] =>
      Array.from(
        document.querySelectorAll<HTMLElement>(
          '[role="dialog"][aria-modal="true"]'
        )
      ).filter((el) => {
        if (el.hasAttribute("hidden") || el.getAttribute("aria-hidden") === "true") {
          return false;
        }
        const style = window.getComputedStyle(el);
        return style.display !== "none" && style.visibility !== "hidden";
      });

    const getTopEntry = (): ModalStackEntry | null =>
      stack.length > 0 ? stack[stack.length - 1] : null;

    const syncModals = () => {
      const currentDialogs = getActiveDialogs();

      // 1. Remove closed/unmounted dialogs from stack and restore focus to their openers
      let closedOpenerToRestore: HTMLElement | null = null;
      for (let i = stack.length - 1; i >= 0; i--) {
        if (!currentDialogs.includes(stack[i].dialog)) {
          const removed = stack.splice(i, 1)[0];
          if (!closedOpenerToRestore && removed.opener) {
            closedOpenerToRestore = removed.opener;
          }
        }
      }

      // 2. Push newly opened dialogs onto stack and move focus into the topmost new dialog
      let newlyAdded: HTMLElement | null = null;
      for (const dialog of currentDialogs) {
        if (!stack.some((entry) => entry.dialog === dialog)) {
          const activeEl =
            document.activeElement instanceof HTMLElement
              ? document.activeElement
              : null;
          const opener =
            activeEl && !dialog.contains(activeEl) && activeEl !== document.body
              ? activeEl
              : lastNonModalFocus;

          stack.push({ dialog, opener });
          newlyAdded = dialog;
        }
      }

      if (newlyAdded) {
        const targetDialog = newlyAdded;
        window.requestAnimationFrame(() => {
          if (!targetDialog.isConnected) return;
          if (
            document.activeElement instanceof HTMLElement &&
            targetDialog.contains(document.activeElement)
          ) {
            return;
          }
          const focusables = getFocusableElements(targetDialog);
          if (focusables.length > 0) {
            safeFocus(focusables[0]);
          } else {
            if (!targetDialog.hasAttribute("tabindex")) {
              targetDialog.setAttribute("tabindex", "-1");
            }
            safeFocus(targetDialog);
          }
        });
      } else if (closedOpenerToRestore) {
        const topRemaining = getTopEntry();
        if (topRemaining) {
          window.requestAnimationFrame(() => {
            const focusables = getFocusableElements(topRemaining.dialog);
            safeFocus(focusables[0] ?? topRemaining.dialog);
          });
        } else if (closedOpenerToRestore.isConnected) {
          const opener = closedOpenerToRestore;
          window.requestAnimationFrame(() => safeFocus(opener));
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const top = getTopEntry();
      if (!top) return;

      const { dialog } = top;
      if (!dialog.isConnected) {
        syncModals();
        return;
      }

      if (event.key === "Tab") {
        const focusables = getFocusableElements(dialog);
        if (focusables.length === 0) {
          event.preventDefault();
          if (!dialog.hasAttribute("tabindex")) {
            dialog.setAttribute("tabindex", "-1");
          }
          safeFocus(dialog);
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !dialog.contains(active)) {
            event.preventDefault();
            safeFocus(last);
          }
        } else {
          if (!active || active === last || !dialog.contains(active)) {
            event.preventDefault();
            safeFocus(first);
          }
        }
      }
    };

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement | null;
      const top = getTopEntry();

      if (!top) {
        if (target && target !== document.body) {
          lastNonModalFocus = target;
        }
        return;
      }

      if (target && !top.dialog.contains(target)) {
        const focusables = getFocusableElements(top.dialog);
        safeFocus(focusables[0] ?? top.dialog);
      }
    };

    // Track pointer/click activations outside modals so mouse clicks on trigger buttons
    // also reliably restore focus when the modal closes (even on Safari/iOS where click
    // doesn't focus <button> elements by default).
    const handlePointerDown = (event: MouseEvent) => {
      if (stack.length > 0) return;
      const target = event.target as HTMLElement | null;
      const trigger = target?.closest<HTMLElement>(
        'button, a[href], [role="button"], [tabindex]'
      );
      if (trigger) {
        lastNonModalFocus = trigger;
      }
    };

    const observer = new MutationObserver(() => {
      syncModals();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["role", "aria-modal", "hidden", "aria-hidden"],
    });

    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("focusin", handleFocusIn, true);
    document.addEventListener("mousedown", handlePointerDown, true);

    syncModals();

    return () => {
      observer.disconnect();
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("focusin", handleFocusIn, true);
      document.removeEventListener("mousedown", handlePointerDown, true);
    };
  }, []);

  return null;
};

export default useFocusTrap;
