import { useEffect, useRef, useCallback } from "react";
import {
  isBodyScrollLocked,
  getLockedBodyScrollY,
} from "../utils/bodyScrollLock";

const SCROLL_POSITIONS_STORAGE_KEY = "__fga_scroll_positions_v1";
const MAX_STORED_SCROLL_ENTRIES = 100;

interface StoredScrollEntry {
  y: number;
  ts: number;
}

type ScrollPositionMap = Record<string, StoredScrollEntry>;

// In-memory mirror for zero-latency reads during layout effects
const memoryScrollMap = new Map<string, StoredScrollEntry>();
let isMemoryScrollHydrated = false;
let pendingSessionFlushTimer: number | null = null;

function normalizeScrollKey(rawUrl?: string): string {
  const source =
    rawUrl ??
    (typeof window !== "undefined"
      ? `${window.location.pathname}${window.location.search}`
      : "/");
  const [withoutHash] = source.split("#");
  const [rawPath, rawSearch] = (withoutHash || "/").split("?");
  const cleanPath =
    !rawPath || rawPath === "/" ? "/" : rawPath.replace(/\/+$/, "") || "/";
  return rawSearch ? `${cleanPath}?${rawSearch}` : cleanPath;
}

function normalizePathOnly(rawUrl?: string): string {
  const full = normalizeScrollKey(rawUrl);
  return full.split("?")[0] || "/";
}

function makeHistoryEntryScrollKey(entryId: number | string): string {
  return `entry:${String(entryId)}`;
}

function hydrateScrollMap(): void {
  if (isMemoryScrollHydrated || typeof window === "undefined") return;
  isMemoryScrollHydrated = true;
  try {
    const raw = window.sessionStorage.getItem(SCROLL_POSITIONS_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as ScrollPositionMap;
    if (parsed && typeof parsed === "object") {
      for (const [key, entry] of Object.entries(parsed)) {
        if (entry && typeof entry.y === "number" && Number.isFinite(entry.y)) {
          memoryScrollMap.set(key, {
            y: Math.max(0, Math.round(entry.y)),
            ts: typeof entry.ts === "number" ? entry.ts : Date.now(),
          });
        }
      }
    }
  } catch {
    // Ignore storage read restrictions
  }
}

function flushScrollMapToSession(): void {
  if (typeof window === "undefined") return;
  if (pendingSessionFlushTimer !== null) {
    window.clearTimeout(pendingSessionFlushTimer);
    pendingSessionFlushTimer = null;
  }
  try {
    // Keep only the newest MAX_STORED_SCROLL_ENTRIES entries
    if (memoryScrollMap.size > MAX_STORED_SCROLL_ENTRIES) {
      const sorted = Array.from(memoryScrollMap.entries()).sort(
        (a, b) => b[1].ts - a[1].ts
      );
      memoryScrollMap.clear();
      for (const [k, v] of sorted.slice(0, MAX_STORED_SCROLL_ENTRIES)) {
        memoryScrollMap.set(k, v);
      }
    }

    const plain: ScrollPositionMap = {};
    memoryScrollMap.forEach((val, key) => {
      plain[key] = val;
    });
    window.sessionStorage.setItem(
      SCROLL_POSITIONS_STORAGE_KEY,
      JSON.stringify(plain)
    );
  } catch {
    // Ignore storage quota errors
  }
}

function scheduleFlushScrollMapToSession(): void {
  if (typeof window === "undefined") return;
  if (pendingSessionFlushTimer !== null) return;
  pendingSessionFlushTimer = window.setTimeout(() => {
    pendingSessionFlushTimer = null;
    flushScrollMapToSession();
  }, 260);
}

export function readCurrentWindowScrollY(): number {
  if (typeof window === "undefined") return 0;
  if (isBodyScrollLocked()) {
    return Math.max(0, Math.round(getLockedBodyScrollY()));
  }
  return Math.max(
    0,
    Math.round(
      window.scrollY ??
        window.pageYOffset ??
        document.documentElement?.scrollTop ??
        0
    )
  );
}

/**
 * Returns true when the given route is a list, directory, or hub page where
 * returning the user to their exact previous scroll position on Back is top priority.
 */
export function isListOrDirectoryRoute(pathname: string): boolean {
  const clean = normalizePathOnly(pathname);
  return (
    clean === "/" ||
    clean === "/countries" ||
    clean === "/visa-checklist" ||
    clean === "/blog" ||
    clean === "/track-and-verify" ||
    clean === "/services/document-translation" ||
    clean === "/guides/documentation-problems-solutions" ||
    clean === "/guides/pre-submission-checklists" ||
    clean === "/document-route-finder"
  );
}

/**
 * Saves the current scroll position in sessionStorage keyed by:
 * 1) Active browser history entry index (`entry:<id>`) if available (handles repeated visits to the same URL)
 * 2) Exact full URL (`pathname + search`, e.g. `/countries?search=UAE&filter=middle-east`)
 * 3) Base pathname fallback (`/countries`)
 */
export function saveScrollPositionForUrl(
  urlKey?: string,
  explicitY?: number,
  historyEntryId?: number | string | null,
  immediateFlush = true
): number {
  if (typeof window === "undefined") return 0;
  hydrateScrollMap();

  const fullKey = normalizeScrollKey(urlKey);
  const pathKey = normalizePathOnly(fullKey);
  const y =
    typeof explicitY === "number" && Number.isFinite(explicitY)
      ? Math.max(0, Math.round(explicitY))
      : readCurrentWindowScrollY();
  const entry: StoredScrollEntry = { y, ts: Date.now() };

  const activeEntryId =
    historyEntryId !== undefined
      ? historyEntryId
      : window.history.state &&
        typeof window.history.state === "object" &&
        typeof window.history.state.__fgaHistoryIndex === "number"
      ? window.history.state.__fgaHistoryIndex
      : null;

  if (activeEntryId !== null && activeEntryId !== undefined) {
    memoryScrollMap.set(makeHistoryEntryScrollKey(activeEntryId), entry);
  }

  memoryScrollMap.set(fullKey, entry);
  if (pathKey !== fullKey) {
    memoryScrollMap.set(pathKey, entry);
  }
  if (immediateFlush) {
    flushScrollMapToSession();
  } else {
    scheduleFlushScrollMapToSession();
  }
  return y;
}

/**
 * Commits the current page's exact scrollY into BOTH sessionStorage and the active
 * `window.history.state` entry right before `window.history.pushState` navigates away.
 * Called once per navigation transition (never on high-frequency scroll frames) so
 * Safari/Chrome History API rate limits are never hit.
 */
export function commitScrollStateToCurrentHistoryEntry(
  explicitUrl?: string,
  explicitY?: number
): number {
  if (typeof window === "undefined") return 0;

  const fullUrl = normalizeScrollKey(explicitUrl);
  const pathOnly = normalizePathOnly(fullUrl);
  const y = saveScrollPositionForUrl(fullUrl, explicitY);

  const existingState =
    window.history.state && typeof window.history.state === "object"
      ? window.history.state
      : {};

  try {
    window.history.replaceState(
      {
        ...existingState,
        __fgaPath: pathOnly,
        __fgaUrl: fullUrl,
        __fgaRouteScrollY: y,
        __fgaScrollSaved: true,
      },
      "",
      window.location.href
    );
  } catch {
    // Ignore history restrictions
  }

  return y;
}

/**
 * Looks up the saved scrollY for a target URL (history entry ID first, then exact
 * pathname+search, then base pathname).
 */
export function getSavedScrollPositionForUrl(
  urlKey: string,
  fallbackPathname?: string,
  historyEntryId?: number | string | null
): number | null {
  if (typeof window === "undefined") return null;
  hydrateScrollMap();

  if (historyEntryId !== null && historyEntryId !== undefined) {
    const byEntry = memoryScrollMap.get(
      makeHistoryEntryScrollKey(historyEntryId)
    );
    if (byEntry && typeof byEntry.y === "number") {
      return byEntry.y;
    }
  }

  const exactKey = normalizeScrollKey(urlKey);
  const exact = memoryScrollMap.get(exactKey);
  if (exact && typeof exact.y === "number") {
    return exact.y;
  }

  const baseKey = normalizePathOnly(fallbackPathname || exactKey);
  const base = memoryScrollMap.get(baseKey);
  if (base && typeof base.y === "number") {
    return base.y;
  }

  return null;
}

/**
 * Resolves the most accurate scrollY to restore on a browser `popstate` (hardware Back/Forward):
 * 1) `sessionStorage` keyed by `eventState.__fgaHistoryIndex` (per-history-entry exact match)
 * 2) `eventState.__fgaRouteScrollY` when explicitly stamped before `pushState`
 * 3) `sessionStorage` keyed by exact full URL (`pathname + search`)
 * 4) `sessionStorage` keyed by base `pathname`
 * 5) Optional stack fallback
 */
export function resolvePopStateScrollY(
  eventState: Record<string, unknown> | null | undefined,
  currentFullUrl: string,
  fallbackPathname?: string,
  stackFallbackY = 0
): number {
  const historyIndex =
    eventState && typeof eventState.__fgaHistoryIndex === "number"
      ? eventState.__fgaHistoryIndex
      : null;

  // 1. Exact history-entry match in sessionStorage (survives repeated visits to same URL)
  if (historyIndex !== null && typeof window !== "undefined") {
    hydrateScrollMap();
    const byEntry = memoryScrollMap.get(makeHistoryEntryScrollKey(historyIndex));
    if (byEntry && typeof byEntry.y === "number") {
      return byEntry.y;
    }
  }

  // 2. Native History API state stamped right before pushState
  if (
    eventState &&
    eventState.__fgaScrollSaved === true &&
    typeof eventState.__fgaRouteScrollY === "number" &&
    Number.isFinite(eventState.__fgaRouteScrollY)
  ) {
    return Math.max(0, Math.round(eventState.__fgaRouteScrollY));
  }

  // 3 & 4. Full URL (pathname + search) or base pathname in sessionStorage
  const byUrl = getSavedScrollPositionForUrl(currentFullUrl, fallbackPathname);
  if (byUrl !== null) {
    return byUrl;
  }

  // 5. Any numeric __fgaRouteScrollY on history.state or stack fallback
  if (
    eventState &&
    typeof eventState.__fgaRouteScrollY === "number" &&
    Number.isFinite(eventState.__fgaRouteScrollY)
  ) {
    return Math.max(0, Math.round(eventState.__fgaRouteScrollY));
  }

  return Math.max(0, Math.round(stackFallbackY));
}

export interface RestoreScrollOptions {
  /** Prefer gentle smooth animation only when scroll settles after an async chunk mount */
  preferSmooth?: boolean;
  /** Maximum milliseconds to wait for lazy-loaded chunks / dynamic grids to reach target height */
  maxWaitMs?: number;
  /** Callback fired once restoration completes or is cancelled */
  onDone?: () => void;
}

export interface UseScrollRestorationOptions {
  /** Current active pathname (e.g. "/countries") */
  pathname: string;
  /** Ref flag indicating whether a route transition / restoration is currently in flight */
  isTransitioningRef?: React.MutableRefObject<boolean>;
}

/**
 * Amazon-style Smart Scroll Restoration hook powered by sessionStorage + History State + ResizeObserver.
 *
 * - Sets `history.scrollRestoration = "manual"` so browser native jumps never conflict.
 * - Passively persists scrollY into `sessionStorage` on scroll (NO `history.replaceState` spam).
 * - Exposes `commitScrollBeforePushState()` to atomically commit scrollY to both `sessionStorage`
 *   and `window.history.state` right before `window.history.pushState` navigates away.
 * - Exposes `restoreScrollTo(targetY)` which waits via `ResizeObserver` for lazy-loaded chunks
 *   or filtered country grids to render before settling cleanly at the saved position.
 * - Immediately cancels restoration if the user manually touches, wheels, or presses scroll keys.
 */
export function useScrollRestoration({
  pathname,
  isTransitioningRef,
}: UseScrollRestorationOptions) {
  const activeCleanupRef = useRef<(() => void) | null>(null);

  const cancelPendingRestore = useCallback(() => {
    if (activeCleanupRef.current) {
      activeCleanupRef.current();
      activeCleanupRef.current = null;
    }
  }, []);

  const saveCurrentScroll = useCallback(
    (explicitUrl?: string, explicitY?: number) => {
      return saveScrollPositionForUrl(explicitUrl, explicitY);
    },
    []
  );

  const commitScrollBeforePushState = useCallback(
    (explicitUrl?: string, explicitY?: number) => {
      return commitScrollStateToCurrentHistoryEntry(explicitUrl, explicitY);
    },
    []
  );

  const restoreScrollTo = useCallback(
    (targetY: number, options?: RestoreScrollOptions) => {
      cancelPendingRestore();
      if (typeof window === "undefined") {
        options?.onDone?.();
        return;
      }

      const clampedTarget = Math.max(0, Math.round(targetY));
      const maxWaitMs = options?.maxWaitMs ?? 900;
      const prefersReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const applyScroll = (y: number, smooth: boolean) => {
        const behavior: ScrollBehavior =
          smooth && !prefersReduced ? "smooth" : ("instant" as ScrollBehavior);
        try {
          window.scrollTo({ top: y, left: 0, behavior });
        } catch {
          window.scrollTo(0, y);
        }
        if (!smooth && typeof document !== "undefined") {
          document.documentElement.scrollTop = y;
          document.body.scrollTop = y;
        }
      };

      if (clampedTarget === 0) {
        applyScroll(0, false);
        options?.onDone?.();
        return;
      }

      let finished = false;
      let rafId: number | null = null;
      let timeoutId: number | null = null;
      let observer: ResizeObserver | null = null;

      const cleanup = () => {
        if (finished) return;
        finished = true;
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        if (timeoutId !== null) window.clearTimeout(timeoutId);
        if (observer) {
          try {
            observer.disconnect();
          } catch {}
        }
        window.removeEventListener("wheel", handleUserInterrupt);
        window.removeEventListener("touchstart", handleUserInterrupt);
        window.removeEventListener("pointerdown", handleUserInterrupt);
        window.removeEventListener("keydown", handleKeyInterrupt);
        if (activeCleanupRef.current === cleanup) {
          activeCleanupRef.current = null;
        }
        options?.onDone?.();
      };

      // Human-psychology safeguard: NEVER fight the user if they start scrolling manually
      const handleUserInterrupt = () => {
        cleanup();
      };
      const handleKeyInterrupt = (e: KeyboardEvent) => {
        if (
          e.key === "ArrowDown" ||
          e.key === "ArrowUp" ||
          e.key === "PageDown" ||
          e.key === "PageUp" ||
          e.key === "Home" ||
          e.key === "End" ||
          e.key === " "
        ) {
          cleanup();
        }
      };

      window.addEventListener("wheel", handleUserInterrupt, { passive: true });
      window.addEventListener("touchstart", handleUserInterrupt, {
        passive: true,
      });
      window.addEventListener("pointerdown", handleUserInterrupt, {
        passive: true,
      });
      window.addEventListener("keydown", handleKeyInterrupt, { passive: true });

      const hasEnoughDocumentHeight = () => {
        if (typeof document === "undefined") return true;
        const maxScrollable =
          Math.max(
            document.documentElement.scrollHeight,
            document.body?.scrollHeight || 0
          ) - window.innerHeight;
        return maxScrollable >= Math.max(0, clampedTarget - 48);
      };

      const startTime = Date.now();

      const attemptRestore = (isRetry: boolean) => {
        if (finished) return;

        if (hasEnoughDocumentHeight()) {
          const currentY = readCurrentWindowScrollY();
          const useSmooth =
            Boolean(options?.preferSmooth) &&
            isRetry &&
            Math.abs(currentY - clampedTarget) > 40 &&
            Date.now() - startTime > 60;

          applyScroll(clampedTarget, useSmooth);

          rafId = window.requestAnimationFrame(() => {
            if (!finished) {
              if (!useSmooth) {
                applyScroll(clampedTarget, false);
              }
              cleanup();
            }
          });
          return;
        }

        if (Date.now() - startTime >= maxWaitMs) {
          applyScroll(clampedTarget, false);
          cleanup();
          return;
        }

        rafId = window.requestAnimationFrame(() => attemptRestore(true));
      };

      if (typeof ResizeObserver !== "undefined" && document.body) {
        try {
          observer = new ResizeObserver(() => {
            if (!finished && hasEnoughDocumentHeight()) {
              attemptRestore(true);
            }
          });
          observer.observe(document.body);
        } catch {
          observer = null;
        }
      }

      timeoutId = window.setTimeout(() => {
        if (!finished) {
          applyScroll(clampedTarget, false);
          cleanup();
        }
      }, maxWaitMs + 50);

      activeCleanupRef.current = cleanup;
      attemptRestore(false);
    },
    [cancelPendingRestore]
  );

  // Manage native history.scrollRestoration & single passive sessionStorage scroll listener
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
    } catch {}

    let rafId: number | null = null;
    const handleScroll = () => {
      if (isTransitioningRef?.current || isBodyScrollLocked()) return;
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (!isTransitioningRef?.current && !isBodyScrollLocked()) {
          // Update memory immediately and debounce sessionStorage writes so mobile scrolling stays silky 60fps
          saveScrollPositionForUrl(undefined, undefined, undefined, false);
        }
      });
    };

    const handlePageHide = () => {
      commitScrollStateToCurrentHistoryEntry();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, [isTransitioningRef]);

  // Cancel any in-flight restore when pathname changes
  useEffect(() => {
    return () => {
      cancelPendingRestore();
    };
  }, [pathname, cancelPendingRestore]);

  return {
    saveCurrentScroll,
    commitScrollBeforePushState,
    restoreScrollTo,
    cancelPendingRestore,
    getSavedScrollForUrl: getSavedScrollPositionForUrl,
    resolvePopStateScrollY,
  };
}
