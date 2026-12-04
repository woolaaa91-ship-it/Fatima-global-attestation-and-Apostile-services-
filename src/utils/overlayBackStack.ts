import { useEffect, useLayoutEffect, useRef } from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type OverlayLevel = "dropdown" | "nested-panel" | "modal";

const LEVEL_PRIORITY: Record<OverlayLevel, number> = {
  dropdown: 3,
  "nested-panel": 2,
  modal: 1,
};

interface OverlayEntry {
  id: string;
  level: OverlayLevel;
  onClose: () => void;
  historyToken: string;
  openedPathname: string;
  pushedHash: string | null;
  openedAt: number;
  closedByPopState: boolean;
}

const overlayStack: OverlayEntry[] = [];
let listenersInstalled = false;
let tokenCounter = 0;
let pendingProgrammaticBackCount = 0;
let programmaticResetTimer: ReturnType<typeof setTimeout> | null = null;
let suppressAppPopStateUntil = 0;

function markPopStateSuppressed(durationMs = 400): void {
  suppressAppPopStateUntil = Math.max(
    suppressAppPopStateUntil,
    Date.now() + durationMs
  );
}

export function isOverlayBackStackHandlingPopState(): boolean {
  return (
    overlayStack.length > 0 ||
    pendingProgrammaticBackCount > 0 ||
    Date.now() < suppressAppPopStateUntil
  );
}

export function hasOpenOverlayInStack(): boolean {
  return overlayStack.length > 0;
}

function getTopOverlayIndex(): number {
  if (overlayStack.length === 0) return -1;
  let bestIdx = overlayStack.length - 1;
  let bestPriority = LEVEL_PRIORITY[overlayStack[bestIdx].level];
  let bestTime = overlayStack[bestIdx].openedAt;

  for (let i = overlayStack.length - 2; i >= 0; i--) {
    const item = overlayStack[i];
    const prio = LEVEL_PRIORITY[item.level];
    if (
      prio > bestPriority ||
      (prio === bestPriority && item.openedAt > bestTime)
    ) {
      bestIdx = i;
      bestPriority = prio;
      bestTime = item.openedAt;
    }
  }
  return bestIdx;
}

function closeTopOverlayFromBack(): boolean {
  if (overlayStack.length === 0) return false;
  const topIdx = getTopOverlayIndex();
  if (topIdx < 0) return false;
  const [topEntry] = overlayStack.splice(topIdx, 1);
  topEntry.closedByPopState = true;
  markPopStateSuppressed(450);
  try {
    topEntry.onClose();
  } catch {
    // Guard against any consumer callback error
  }
  return true;
}

function handleGlobalPopState(event: PopStateEvent): void {
  // 1. If this popstate was caused by our own Close-button cleanup history.back(),
  // consume it silently and prevent App.tsx or any router listener from navigating away.
  if (pendingProgrammaticBackCount > 0) {
    pendingProgrammaticBackCount = Math.max(0, pendingProgrammaticBackCount - 1);
    markPopStateSuppressed(350);
    event.stopImmediatePropagation();
    return;
  }

  // 2. If any overlay (dropdown, nested panel, or modal) is open, close the highest-priority active one
  if (closeTopOverlayFromBack()) {
    event.stopImmediatePropagation();
  }
}

function handleGlobalHashChange(): void {
  // Safety fallback for mobile WebViews where hardware Back fires hashchange
  // even if popstate was delayed or coalesced.
  if (pendingProgrammaticBackCount > 0) return;
  if (overlayStack.length === 0) return;

  const topIdx = getTopOverlayIndex();
  if (topIdx < 0) return;
  const topEntry = overlayStack[topIdx];
  if (topEntry.pushedHash && window.location.hash !== topEntry.pushedHash) {
    closeTopOverlayFromBack();
  }
}

function handleGlobalKeyDown(e: KeyboardEvent): void {
  if (e.key !== "Escape") return;
  if (overlayStack.length === 0) return;

  const topIdx = getTopOverlayIndex();
  if (topIdx < 0) return;

  e.preventDefault();
  e.stopPropagation();
  const topEntry = overlayStack[topIdx];
  try {
    topEntry.onClose();
  } catch {
    // Guard against consumer callback error
  }
}

function ensureGlobalListeners(): void {
  if (listenersInstalled || typeof window === "undefined") return;
  listenersInstalled = true;
  // Capture phase ensures overlays ALWAYS intercept Back before App.tsx / router bubble listeners
  window.addEventListener("popstate", handleGlobalPopState, true);
  window.addEventListener("hashchange", handleGlobalHashChange, true);
  window.addEventListener("keydown", handleGlobalKeyDown, true);
}

function scheduleProgrammaticBackCleanup(entry: OverlayEntry): void {
  if (typeof window === "undefined") return;
  const currentState =
    window.history.state && typeof window.history.state === "object"
      ? (window.history.state as Record<string, unknown>)
      : null;
  const currentPathname = window.location.pathname || "/";

  // ONLY pop the temporary history state if we are still on that exact overlay's token
  // (or matching pushed modal hash) and on the exact same pathname. Never pop real navigation!
  const isCurrentTokenTop =
    currentPathname === entry.openedPathname &&
    (Boolean(currentState && currentState.__fgaOverlayToken === entry.historyToken) ||
      Boolean(entry.pushedHash && window.location.hash === entry.pushedHash));

  if (!isCurrentTokenTop) {
    return;
  }

  pendingProgrammaticBackCount += 1;
  markPopStateSuppressed(450);

  if (programmaticResetTimer) {
    clearTimeout(programmaticResetTimer);
  }
  programmaticResetTimer = setTimeout(() => {
    pendingProgrammaticBackCount = 0;
    programmaticResetTimer = null;
  }, 600);

  try {
    window.history.back();
  } catch {
    pendingProgrammaticBackCount = Math.max(0, pendingProgrammaticBackCount - 1);
  }
}

export interface UseOverlayBackHandlerOptions {
  id: string;
  level?: OverlayLevel;
}

/**
 * Registers an open overlay (dropdown, nested selection sheet, or modal) with the
 * centralized global overlay stack so Android/browser Back and desktop Escape
 * always close the active UI layer first — behaving identically to the visible Close button.
 */
export function useOverlayBackHandler(
  isOpen: boolean,
  onClose: () => void,
  options: UseOverlayBackHandlerOptions
): void {
  const { id, level = "modal" } = options;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useIsomorphicLayoutEffect(() => {
    if (!isOpen || typeof window === "undefined") return;

    ensureGlobalListeners();

    // Prevent duplicate stack entries for the same overlay ID
    const existingIdx = overlayStack.findIndex((e) => e.id === id);
    if (existingIdx >= 0) {
      overlayStack[existingIdx].onClose = () => onCloseRef.current();
      return;
    }

    tokenCounter += 1;
    const historyToken = `fga_ov_${tokenCounter}_${Date.now()}`;
    const openedPathname = window.location.pathname || "/";

    // On modals, push a lightweight hash when none is set so Android Chrome / mobile WebViews
    // always register a real navigable history entry that hardware Back reliably intercepts.
    const existingHash = window.location.hash || "";
    const pushedHash = level === "modal" && !existingHash ? "#popup" : null;
    const nextUrl = pushedHash
      ? `${window.location.pathname}${window.location.search}${pushedHash}`
      : window.location.href;

    const entry: OverlayEntry = {
      id,
      level,
      onClose: () => onCloseRef.current(),
      historyToken,
      openedPathname,
      pushedHash,
      openedAt: Date.now(),
      closedByPopState: false,
    };

    const currentState =
      window.history.state && typeof window.history.state === "object"
        ? (window.history.state as Record<string, unknown>)
        : {};

    try {
      window.history.pushState(
        {
          ...currentState,
          __fgaOverlayToken: historyToken,
          __fgaOverlayId: id,
        },
        "",
        nextUrl
      );
    } catch {
      // Ignore restricted history API environments
    }

    overlayStack.push(entry);

    return () => {
      const idx = overlayStack.findIndex(
        (item) => item.historyToken === entry.historyToken
      );
      if (idx >= 0) {
        overlayStack.splice(idx, 1);
      }
      // If closed via visible Close button / backdrop / option select / Escape (not browser Back),
      // safely clean up the single temporary history entry if it is still on top.
      if (!entry.closedByPopState) {
        scheduleProgrammaticBackCleanup(entry);
      }
    };
  }, [isOpen, id, level]);
}
