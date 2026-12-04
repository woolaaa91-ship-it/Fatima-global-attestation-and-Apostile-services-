/**
 * Preserves a toggle button's visual anchor on screen when collapsing a tall list
 * (e.g., collapsing 72 countries down to 4 popular countries).
 *
 * Without anchoring, shrinking a long list above the button causes the browser to
 * clamp scrollY near the page bottom, stranding the user in the footer far away
 * from the collapsed list and its "See All ..." button.
 */
export function anchorElementAfterCollapse(
  element: HTMLElement | null | undefined
): void {
  if (typeof window === "undefined" || !element) return;

  const vh = window.innerHeight || 720;
  const headerSafeTop = 104;
  const bottomSafeMargin = 112;
  const prevTop = element.getBoundingClientRect().top;

  // Keep the button right under the user's cursor/thumb while ensuring it stays
  // safely clear of both the sticky top navbar and mobile floating bottom actions.
  const minComfortableTop = Math.min(vh * 0.5, headerSafeTop + 120);
  const maxComfortableTop = Math.max(minComfortableTop, vh - bottomSafeMargin);
  const desiredTop = Math.min(
    Math.max(prevTop, minComfortableTop),
    maxComfortableTop
  );

  const alignInstant = () => {
    if (!element.isConnected) return;
    const currentTop = element.getBoundingClientRect().top;
    const delta = currentTop - desiredTop;
    if (Math.abs(delta) < 2) return;

    const targetY = Math.max(0, window.scrollY + delta);
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    try {
      window.scrollTo({
        top: targetY,
        left: window.scrollX,
        behavior: "instant" as ScrollBehavior,
      });
    } catch {
      window.scrollTo(window.scrollX, targetY);
    } finally {
      html.style.scrollBehavior = prevBehavior;
    }
  };

  // Run on the very next paint frame after React commits the collapsed DOM,
  // and re-verify once more on the subsequent frame in case layout settles further.
  window.requestAnimationFrame(() => {
    alignInstant();
    window.requestAnimationFrame(alignInstant);
  });
}

/**
 * Dismisses the mobile soft keyboard (blurring the active search input) and
 * smoothly scrolls the matching results container into clear view below the
 * sticky navigation bar once the mobile viewport settles.
 */
export function dismissKeyboardAndScrollToResults(
  resultsEl: HTMLElement | null | undefined,
  inputEl?: HTMLInputElement | null,
  headerOffset = 96
): void {
  if (typeof window === "undefined") return;

  // 1. Immediately dismiss mobile virtual keyboard
  if (inputEl && typeof inputEl.blur === "function") {
    inputEl.blur();
  }
  const active = document.activeElement;
  if (active instanceof HTMLElement && typeof active.blur === "function") {
    active.blur();
  }

  if (!resultsEl) return;

  const scrollToResults = (behavior: ScrollBehavior) => {
    if (!resultsEl.isConnected) return;
    const rect = resultsEl.getBoundingClientRect();
    const targetY = Math.max(0, window.scrollY + rect.top - headerOffset);
    window.scrollTo({
      top: targetY,
      left: window.scrollX,
      behavior,
    });
  };

  // 2. Wait briefly for Android/iOS soft keyboard retraction & viewport resize
  //    before smoothly gliding the results cleanly into view.
  window.setTimeout(() => {
    scrollToResults("smooth");
  }, 130);
}

