import { useState, useEffect, useCallback, SetStateAction, Dispatch } from "react";
import { getDocumentByPath } from "../data/documentCatalog";
import { getProblemGuideByPath } from "../data/problemGuides";
import { clearIgnoreAppPopState } from "./modalHistory";
import { isBodyScrollLocked, getLockedBodyScrollY } from "./bodyScrollLock";
import {
  saveScrollPositionForUrl,
  commitScrollStateToCurrentHistoryEntry,
  getSavedScrollPositionForUrl,
  resolvePopStateScrollY,
} from "../hooks/useScrollRestoration";

const NAV_STACK_STORAGE_KEY = "__fga_smart_nav_stack_v2";
const UI_STATE_STORAGE_KEY = "__fga_smart_ui_state_v2";
const NAV_CHANGE_EVENT = "fga-smart-nav-changed";

export interface NavHistoryEntry {
  index: number;
  url: string;
  pathname: string;
  scrollY: number;
  timestamp: number;
}

interface StoredNavStack {
  entries: NavHistoryEntry[];
  activeCursor: number;
}

// In-memory cache for zero-latency reads during React renders
const memoryUiStateCache = new Map<string, unknown>();
let isMemoryUiCacheHydrated = false;
let lastPushedUrl = "";
let lastPushTimestamp = 0;

function hydrateUiStateCache(): void {
  if (isMemoryUiCacheHydrated || typeof window === "undefined") return;
  isMemoryUiCacheHydrated = true;
  try {
    const raw = window.sessionStorage.getItem(UI_STATE_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      for (const [k, v] of Object.entries(parsed)) {
        memoryUiStateCache.set(k, v);
      }
    }
  } catch {
    // Ignore storage read errors in restricted modes
  }
}

function flushUiStateCacheToSession(): void {
  if (typeof window === "undefined") return;
  try {
    const plainObj: Record<string, unknown> = {};
    memoryUiStateCache.forEach((val, key) => {
      plainObj[key] = val;
    });
    window.sessionStorage.setItem(UI_STATE_STORAGE_KEY, JSON.stringify(plainObj));
  } catch {
    // Ignore quota errors
  }
}

/**
 * Normalizes a URL path (stripping trailing slashes except for "/")
 */
export function normalizeRoutePath(rawPath: string): string {
  if (!rawPath) return "/";
  const [pathOnly] = rawPath.split(/[?#]/);
  if (!pathOnly || pathOnly === "/") return "/";
  return pathOnly.replace(/\/+$/, "") || "/";
}

/**
 * Normalizes a full internal URL (pathname + search + hash)
 */
export function normalizeFullInternalUrl(rawUrl: string): string {
  if (!rawUrl) return "/";
  const [pathAndQuery, hashPart] = rawUrl.split("#");
  const [rawPathOnly, queryPart] = (pathAndQuery || "/").split("?");
  const cleanPath = normalizeRoutePath(rawPathOnly || "/");
  const querySuffix = queryPart ? `?${queryPart}` : "";
  const hashSuffix = hashPart ? `#${hashPart}` : "";
  return `${cleanPath}${querySuffix}${hashSuffix}`;
}

export function getCurrentBrowserScrollY(): number {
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

function readStoredNavStack(): StoredNavStack {
  if (typeof window === "undefined") {
    return { entries: [], activeCursor: 0 };
  }
  try {
    const raw = window.sessionStorage.getItem(NAV_STACK_STORAGE_KEY);
    if (!raw) return { entries: [], activeCursor: 0 };
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      Array.isArray(parsed.entries) &&
      typeof parsed.activeCursor === "number"
    ) {
      return {
        entries: parsed.entries,
        activeCursor: Math.max(
          0,
          Math.min(parsed.activeCursor, parsed.entries.length - 1)
        ),
      };
    }
  } catch {}
  return { entries: [], activeCursor: 0 };
}

function writeStoredNavStack(stack: StoredNavStack): void {
  if (typeof window === "undefined") return;
  try {
    // Keep up to 100 entries in session history (plenty for 15–50+ nested pages)
    if (stack.entries.length > 100) {
      const overflow = stack.entries.length - 100;
      stack.entries = stack.entries.slice(overflow);
      stack.activeCursor = Math.max(0, stack.activeCursor - overflow);
    }
    window.sessionStorage.setItem(NAV_STACK_STORAGE_KEY, JSON.stringify(stack));
    window.dispatchEvent(new Event(NAV_CHANGE_EVENT));
  } catch {}
}

let pendingSmartBackScrollY: number | null = null;
let isPerformingSmartBack = false;

export function consumePendingSmartBackScrollY(): number | null {
  const val = pendingSmartBackScrollY;
  pendingSmartBackScrollY = null;
  if (val !== null) {
    isPerformingSmartBack = false;
  }
  return val;
}

/**
 * Builds the logical hierarchy chain for direct-entry visitors (e.g. from Google Search):
 * - `/countries/france` -> `["/", "/countries"]`
 * - `/visa-checklist/italy-student-visa` -> `["/", "/visa-checklist"]`
 * - `/translation/german-to-english-translation` -> `["/", "/services/document-translation"]`
 * - `/blog/some-guide` -> `["/", "/blog"]`
 * - `/locations/mumbai` -> `["/", "/locations/apostille-agent-delhi"]`
 * - Any top-level category/service page -> `["/"]`
 */
export function buildHierarchyAncestors(pathname: string): string[] {
  const clean = normalizeRoutePath(pathname);
  if (clean === "/") return [];

  const parent = getSmartParentFallback(clean);
  if (parent.path !== "/" && parent.path !== clean) {
    return ["/", parent.path];
  }
  return ["/"];
}

/**
 * Ensures the navigation stack has a valid root ("/"), deduplicates consecutive identical pages,
 * and prevents any A <-> B ping-pong loops.
 */
function ensureHomepageRootInStack(stack: StoredNavStack): StoredNavStack {
  if (stack.entries.length === 0) {
    return {
      entries: [
        {
          index: 0,
          url: "/",
          pathname: "/",
          scrollY: 0,
          timestamp: Date.now(),
        },
      ],
      activeCursor: 0,
    };
  }

  // Deduplicate any consecutive identical pathnames while preserving the latest scrollY
  const deduped: NavHistoryEntry[] = [];
  let remappedCursor = 0;

  for (let i = 0; i < stack.entries.length; i++) {
    const entry = stack.entries[i];
    const cleanPath = normalizeRoutePath(entry.pathname || entry.url);
    const fullUrl = normalizeFullInternalUrl(entry.url || cleanPath);
    const prev = deduped[deduped.length - 1];
    if (prev && prev.pathname === cleanPath) {
      prev.url = fullUrl;
      prev.scrollY = entry.scrollY;
      prev.timestamp = entry.timestamp;
      if (i <= stack.activeCursor) {
        remappedCursor = deduped.length - 1;
      }
    } else {
      deduped.push({
        ...entry,
        url: fullUrl,
        pathname: cleanPath,
      });
      if (i <= stack.activeCursor) {
        remappedCursor = deduped.length - 1;
      }
    }
  }

  // Guarantee "/" is at index 0 so the final Back click always lands on Homepage
  if (deduped[0].pathname !== "/") {
    const rootIndex = (deduped[0]?.index ?? 1) - 1;
    deduped.unshift({
      index: rootIndex,
      url: "/",
      pathname: "/",
      scrollY: 0,
      timestamp: Date.now() - 1000,
    });
    remappedCursor += 1;
  }

  return {
    entries: deduped,
    activeCursor: Math.max(0, Math.min(remappedCursor, deduped.length - 1)),
  };
}

/**
 * Initializes the navigation stack on initial app load or page refresh (F5).
 * If a visitor lands directly on a deep page (e.g. `/countries/france`) from Google with no prior session stack,
 * seeds the hierarchy (`/` -> `/countries` -> `/countries/france`) so clicking Back guides them up the hierarchy
 * (`/countries/france` -> `/countries` -> `/`) instead of bouncing back to Google.
 */
export function initializeSmartNavigationHistory(): void {
  if (typeof window === "undefined") return;

  const currentPathname = normalizeRoutePath(window.location.pathname);
  const currentFullUrl = normalizeFullInternalUrl(
    `${window.location.pathname}${window.location.search}`
  );
  const rawStack = readStoredNavStack();
  const existingState =
    window.history.state && typeof window.history.state === "object"
      ? window.history.state
      : {};

  // Case 1: Page refresh where session stack active entry already matches current pathname
  if (rawStack.entries.length > 0) {
    const stack = ensureHomepageRootInStack(rawStack);
    const currentActive = stack.entries[stack.activeCursor];
    if (currentActive && currentActive.pathname === currentPathname) {
      currentActive.url = currentFullUrl;
      try {
        window.history.replaceState(
          {
            ...existingState,
            __fgaHistoryIndex: currentActive.index,
            __fgaPath: currentPathname,
            __fgaUrl: currentFullUrl,
            __fgaRouteScrollY:
              typeof existingState.__fgaRouteScrollY === "number"
                ? existingState.__fgaRouteScrollY
                : currentActive.scrollY,
          },
          "",
          window.location.href
        );
      } catch {}
      writeStoredNavStack(stack);
      return;
    }
  }

  // Case 2: Fresh Direct Entry (e.g. from Google Search or external link) when session stack is empty
  if (rawStack.entries.length === 0) {
    const ancestors = buildHierarchyAncestors(currentPathname);
    const now = Date.now();
    const seededEntries: NavHistoryEntry[] = ancestors.map((ancestorPath, idx) => ({
      index: idx,
      url: ancestorPath,
      pathname: ancestorPath,
      scrollY: 0,
      timestamp: now - (ancestors.length - idx) * 500,
    }));

    const currentEntry: NavHistoryEntry = {
      index: seededEntries.length,
      url: currentFullUrl,
      pathname: currentPathname,
      scrollY: getCurrentBrowserScrollY(),
      timestamp: now,
    };

    const allEntries = [...seededEntries, currentEntry];
    const nextStack: StoredNavStack = {
      entries: allEntries,
      activeCursor: allEntries.length - 1,
    };

    try {
      window.history.replaceState(
        {
          ...existingState,
          __fgaHistoryIndex: currentEntry.index,
          __fgaPath: currentPathname,
          __fgaUrl: currentFullUrl,
          __fgaRouteScrollY: currentEntry.scrollY,
          __fgaDirectEntry: true,
        },
        "",
        window.location.href
      );
    } catch {}

    writeStoredNavStack(nextStack);
    return;
  }

  // Case 3: Existing session stack where user opened a new path
  const stack = ensureHomepageRootInStack(rawStack);
  const nextIndex =
    stack.entries.length > 0
      ? (stack.entries[stack.entries.length - 1]?.index ?? 0) + 1
      : 1;

  const initialEntry: NavHistoryEntry = {
    index: nextIndex,
    url: currentFullUrl,
    pathname: currentPathname,
    scrollY: getCurrentBrowserScrollY(),
    timestamp: Date.now(),
  };

  const sliced = stack.entries.slice(0, stack.activeCursor + 1);
  const lastEntry = sliced[sliced.length - 1];
  const nextEntries =
    lastEntry && lastEntry.pathname === currentPathname
      ? sliced
      : [...sliced, initialEntry];

  const nextStack = ensureHomepageRootInStack({
    entries: nextEntries,
    activeCursor: nextEntries.length - 1,
  });

  const activeEntry = nextStack.entries[nextStack.activeCursor];
  activeEntry.url = currentFullUrl;

  try {
    window.history.replaceState(
      {
        ...existingState,
        __fgaHistoryIndex: activeEntry.index,
        __fgaPath: currentPathname,
        __fgaUrl: currentFullUrl,
        __fgaRouteScrollY: activeEntry.scrollY,
      },
      "",
      window.location.href
    );
  } catch {}

  writeStoredNavStack(nextStack);
}

/**
 * Updates the active URL query parameters in-place (using history.replaceState so
 * typing/filtering does not spam browser Back history) and syncs the active stack entry URL.
 */
export function syncCurrentHistoryUrlSearch(nextSearch: string): void {
  if (typeof window === "undefined") return;
  const currentPathname = normalizeRoutePath(window.location.pathname);
  const cleanSearch = nextSearch
    ? nextSearch.startsWith("?")
      ? nextSearch
      : `?${nextSearch}`
    : "";
  const hashPart = window.location.hash || "";
  const nextFullUrl = `${currentPathname}${cleanSearch}`;
  const currentHrefUrl = `${normalizeRoutePath(window.location.pathname)}${window.location.search || ""}`;

  if (nextFullUrl === currentHrefUrl) {
    return;
  }

  const scrollY = getCurrentBrowserScrollY();
  const existingState =
    window.history.state && typeof window.history.state === "object"
      ? window.history.state
      : {};

  try {
    window.history.replaceState(
      {
        ...existingState,
        __fgaPath: currentPathname,
        __fgaUrl: nextFullUrl,
        __fgaRouteScrollY: scrollY,
      },
      "",
      `${nextFullUrl}${hashPart}`
    );
  } catch {}

  saveScrollPositionForUrl(nextFullUrl, scrollY);

  const stack = readStoredNavStack();
  if (stack.entries.length > 0 && stack.entries[stack.activeCursor]) {
    if (stack.entries[stack.activeCursor].pathname === currentPathname) {
      stack.entries[stack.activeCursor].url = nextFullUrl;
      stack.entries[stack.activeCursor].scrollY = scrollY;
      try {
        window.sessionStorage.setItem(
          NAV_STACK_STORAGE_KEY,
          JSON.stringify(stack)
        );
      } catch {}
    }
  }
}

/**
 * Commits the exact current scrollY of the active page into window.history.state,
 * sessionStorage scroll map (by entry ID + full URL + base path), and the smart navigation stack.
 * Intended to be called synchronously before pushState/navigation or on pagehide (not on scroll frames).
 */
export function recordCurrentPageScrollPosition(): void {
  if (typeof window === "undefined" || isPerformingSmartBack) return;
  const currentPathname = normalizeRoutePath(window.location.pathname);
  const currentFullUrl = normalizeFullInternalUrl(
    `${window.location.pathname}${window.location.search}`
  );

  // Atomically writes scrollY into sessionStorage AND window.history.state (__fgaRouteScrollY + __fgaScrollSaved)
  const scrollY = commitScrollStateToCurrentHistoryEntry(currentFullUrl);

  const stack = readStoredNavStack();
  if (stack.entries.length > 0 && stack.entries[stack.activeCursor]) {
    if (stack.entries[stack.activeCursor].pathname === currentPathname) {
      stack.entries[stack.activeCursor].url = currentFullUrl;
      stack.entries[stack.activeCursor].scrollY = scrollY;
      try {
        window.sessionStorage.setItem(
          NAV_STACK_STORAGE_KEY,
          JSON.stringify(stack)
        );
      } catch {}
    }
  }
}

/**
 * Pushes a new internal route onto browser history and the smart navigation stack,
 * committing the leaving page's exact scrollY onto its history state BEFORE `window.history.pushState`
 * so the browser's hardware Back button always returns to the exact scroll position.
 * Returns `true` if a new page entry was pushed, or `false` if deduplicated/replaced.
 */
export function pushSmartNavigationState(
  fullUrlToPush: string,
  hashPart?: string | null
): boolean {
  if (typeof window === "undefined") return false;

  // If this navigation was triggered by executeSmartBackNavigation or replaceSmartNavigationState, do not push a forward entry
  if (isPerformingSmartBack) {
    isPerformingSmartBack = false;
    return false;
  }

  const normalizedTargetUrl = normalizeFullInternalUrl(fullUrlToPush);
  const targetPathname = normalizeRoutePath(normalizedTargetUrl);
  const currentPathname = normalizeRoutePath(window.location.pathname);
  const currentFullUrl = normalizeFullInternalUrl(
    `${window.location.pathname}${window.location.search}`
  );

  // 1. Synchronously commit leaving page's scroll position into window.history.state & sessionStorage
  //    BEFORE window.history.pushState advances the browser history cursor.
  recordCurrentPageScrollPosition();

  const now = Date.now();

  // 2. Never push a duplicate history entry for exact same URL or rapid double-click
  if (
    normalizedTargetUrl === currentFullUrl ||
    (normalizedTargetUrl === lastPushedUrl && now - lastPushTimestamp < 180)
  ) {
    lastPushedUrl = normalizedTargetUrl;
    lastPushTimestamp = now;
    return false;
  }

  // 3. Same pathname with updated query params (e.g. /countries?filter=europe): replace cleanly in place
  if (targetPathname === currentPathname) {
    lastPushedUrl = normalizedTargetUrl;
    lastPushTimestamp = now;
    try {
      const existingState =
        window.history.state && typeof window.history.state === "object"
          ? window.history.state
          : {};
      window.history.replaceState(
        {
          ...existingState,
          __fgaPath: targetPathname,
          __fgaUrl: normalizedTargetUrl,
          __fgaAnchor: hashPart || null,
        },
        "",
        normalizedTargetUrl
      );
    } catch {}
    return false;
  }

  lastPushedUrl = normalizedTargetUrl;
  lastPushTimestamp = now;

  const rawStack = readStoredNavStack();
  const stack = ensureHomepageRootInStack(rawStack);
  const slicedEntries = stack.entries.slice(0, stack.activeCursor + 1);
  const lastEntry = slicedEntries[slicedEntries.length - 1];

  // If the top of the stack is already this exact pathname, update it in place instead of duplicating
  if (lastEntry && lastEntry.pathname === targetPathname) {
    lastEntry.url = normalizedTargetUrl;
    try {
      const existingState =
        window.history.state && typeof window.history.state === "object"
          ? window.history.state
          : {};
      window.history.replaceState(
        {
          ...existingState,
          __fgaHistoryIndex: lastEntry.index,
          __fgaPath: targetPathname,
          __fgaUrl: normalizedTargetUrl,
          __fgaAnchor: hashPart || null,
          __fgaHomeScrollSentinel: false,
        },
        "",
        normalizedTargetUrl
      );
    } catch {}
    writeStoredNavStack({
      entries: slicedEntries,
      activeCursor: slicedEntries.length - 1,
    });
    return false;
  }

  const nextIndex =
    slicedEntries.length > 0 ? lastEntry.index + 1 : 1;

  const newEntry: NavHistoryEntry = {
    index: nextIndex,
    url: normalizedTargetUrl,
    pathname: targetPathname,
    scrollY: 0,
    timestamp: now,
  };

  const nextEntries = [...slicedEntries, newEntry];
  const nextStack = ensureHomepageRootInStack({
    entries: nextEntries,
    activeCursor: nextEntries.length - 1,
  });

  const activeEntry = nextStack.entries[nextStack.activeCursor];
  const currentHistoryState =
    window.history.state && typeof window.history.state === "object"
      ? (window.history.state as Record<string, unknown>)
      : null;
  // If user navigated directly from an open modal/mobile drawer/dropdown, overwrite that
  // temporary overlay history entry (#popup) instead of leaving a dead #popup entry behind on Back.
  const isReplacingOverlayEntry = Boolean(
    currentHistoryState && currentHistoryState.__fgaOverlayToken
  );

  const nextRouteHistoryState = {
    __fgaHistoryIndex: activeEntry.index,
    __fgaPath: targetPathname,
    __fgaUrl: normalizedTargetUrl,
    __fgaRouteScrollY: 0,
    __fgaScrollSaved: false,
    __fgaAnchor: hashPart || null,
    __fgaInternalNav: true,
    __fgaHomeScrollSentinel: false,
  };

  try {
    if (isReplacingOverlayEntry) {
      window.history.replaceState(nextRouteHistoryState, "", normalizedTargetUrl);
    } else {
      window.history.pushState(nextRouteHistoryState, "", normalizedTargetUrl);
    }
  } catch {}

  writeStoredNavStack(nextStack);
  return true;
}

/**
 * Replaces the current route in history and truncates any child loop when stepping up to a parent category
 * (e.g. Direct Entry on `/countries/france` -> `router.replace('/countries')` -> `router.replace('/')`).
 */
export function replaceSmartNavigationState(
  targetHref: string,
  navigateTo: (path: string) => void
): void {
  if (typeof window === "undefined") return;

  const targetPathname = normalizeRoutePath(targetHref);
  const rawStack = readStoredNavStack();
  const stack = ensureHomepageRootInStack(rawStack);

  // Check if targetPathname already exists earlier in the stack; if so, truncate to it to prevent loops!
  let existingIdx = -1;
  for (let i = stack.activeCursor - 1; i >= 0; i--) {
    if (stack.entries[i].pathname === targetPathname) {
      existingIdx = i;
      break;
    }
  }

  let nextStack: StoredNavStack;
  let targetEntry: NavHistoryEntry;

  if (existingIdx !== -1) {
    targetEntry = stack.entries[existingIdx];
    nextStack = {
      entries: stack.entries.slice(0, existingIdx + 1),
      activeCursor: existingIdx,
    };
  } else {
    // Build clean hierarchy ancestors for targetPathname so subsequent Back clicks continue up to "/"
    const ancestors = buildHierarchyAncestors(targetPathname);
    const now = Date.now();
    const ancestorEntries: NavHistoryEntry[] = ancestors.map((p, idx) => ({
      index: idx,
      url: p,
      pathname: p,
      scrollY: 0,
      timestamp: now - (ancestors.length - idx) * 500,
    }));
    const cleanTargetFullUrl = normalizeFullInternalUrl(targetHref);
    targetEntry = {
      index: ancestorEntries.length,
      url: cleanTargetFullUrl,
      pathname: targetPathname,
      scrollY: 0,
      timestamp: now,
    };
    const combined =
      targetPathname === "/" ? [targetEntry] : [...ancestorEntries, targetEntry];
    nextStack = {
      entries: combined,
      activeCursor: combined.length - 1,
    };
  }

  const targetRestoreUrl = targetEntry.url || targetEntry.pathname;
  const restoredSavedY =
    getSavedScrollPositionForUrl(targetRestoreUrl, targetEntry.pathname) ??
    targetEntry.scrollY ??
    0;

  writeStoredNavStack(nextStack);
  pendingSmartBackScrollY = restoredSavedY;
  isPerformingSmartBack = true;

  try {
    window.history.replaceState(
      {
        __fgaHistoryIndex: targetEntry.index,
        __fgaPath: targetEntry.pathname,
        __fgaUrl: targetRestoreUrl,
        __fgaRouteScrollY: restoredSavedY,
      },
      "",
      targetRestoreUrl
    );
  } catch {}

  try {
    navigateTo(targetRestoreUrl);
  } finally {
    // Always reset synchronously so subsequent forward navigations are never dropped
    isPerformingSmartBack = false;
  }
}

/**
 * Resets the navigation stack cleanly to the Homepage ("/") when the user clicks "Back to Home"
 */
export function resetSmartNavigationToHome(
  navigateTo: (path: string) => void
): void {
  replaceSmartNavigationState("/", navigateTo);
}

/**
 * Synchronizes the smart navigation stack when a browser/Android popstate event occurs
 * (Back or Forward navigation) and returns the saved scrollY + full URL (preserving query params).
 */
export function syncSmartNavigationOnPopState(
  eventState: any
): { restoredScrollY: number; restoredUrl: string; restoredPathname: string } {
  if (typeof window === "undefined") {
    return { restoredScrollY: 0, restoredUrl: "/", restoredPathname: "/" };
  }

  const currentPathname = normalizeRoutePath(window.location.pathname);
  const currentFullUrl = normalizeFullInternalUrl(
    `${window.location.pathname}${window.location.search}`
  );
  const rawStack = readStoredNavStack();
  const stack = ensureHomepageRootInStack(rawStack);

  if (eventState && typeof eventState.__fgaHistoryIndex === "number") {
    const targetIdx = eventState.__fgaHistoryIndex;
    const foundPos = stack.entries.findIndex((e) => e.index === targetIdx);
    if (foundPos !== -1) {
      stack.activeCursor = foundPos;
      const matched = stack.entries[foundPos];
      // Always prefer the real browser URL (including query params like ?search=UAE&filter=middle-east)
      const effectiveUrl =
        matched.pathname === currentPathname ? currentFullUrl : matched.url;
      const resolvedScrollY = resolvePopStateScrollY(
        eventState,
        effectiveUrl,
        matched.pathname,
        matched.scrollY
      );
      writeStoredNavStack(stack);
      return {
        restoredScrollY: resolvedScrollY,
        restoredUrl: effectiveUrl,
        restoredPathname: matched.pathname,
      };
    }
  }

  // Fallback: match by reverse search from activeCursor for Back
  for (let i = stack.activeCursor - 1; i >= 0; i--) {
    if (stack.entries[i].pathname === currentPathname) {
      stack.activeCursor = i;
      const resolvedScrollY = resolvePopStateScrollY(
        eventState,
        currentFullUrl,
        stack.entries[i].pathname,
        stack.entries[i].scrollY
      );
      writeStoredNavStack(stack);
      return {
        restoredScrollY: resolvedScrollY,
        restoredUrl: currentFullUrl,
        restoredPathname: stack.entries[i].pathname,
      };
    }
  }

  // Or forward search
  for (let i = stack.activeCursor + 1; i < stack.entries.length; i++) {
    if (stack.entries[i].pathname === currentPathname) {
      stack.activeCursor = i;
      const resolvedScrollY = resolvePopStateScrollY(
        eventState,
        currentFullUrl,
        stack.entries[i].pathname,
        stack.entries[i].scrollY
      );
      writeStoredNavStack(stack);
      return {
        restoredScrollY: resolvedScrollY,
        restoredUrl: currentFullUrl,
        restoredPathname: stack.entries[i].pathname,
      };
    }
  }

  // If browser popstate landed on an unknown state, trust current browser URL if valid
  if (currentPathname) {
    return {
      restoredScrollY: resolvePopStateScrollY(
        eventState,
        currentFullUrl,
        currentPathname,
        0
      ),
      restoredUrl: currentFullUrl,
      restoredPathname: currentPathname,
    };
  }

  return {
    restoredScrollY: resolvePopStateScrollY(eventState, "/", "/", 0),
    restoredUrl: "/",
    restoredPathname: "/",
  };
}

/**
 * Returns the immediately previous internal history entry in the user's journey.
 */
export function getPreviousInternalEntry(
  currentPathname?: string
): NavHistoryEntry | null {
  const rawStack = readStoredNavStack();
  const stack = ensureHomepageRootInStack(rawStack);
  const cleanCurrent = currentPathname
    ? normalizeRoutePath(currentPathname)
    : typeof window !== "undefined"
    ? normalizeRoutePath(window.location.pathname)
    : "/";

  if (cleanCurrent === "/") return null;

  // Find current active position matching cleanCurrent, or start from activeCursor
  let startCursor = stack.activeCursor;
  if (
    stack.entries[startCursor] &&
    stack.entries[startCursor].pathname !== cleanCurrent
  ) {
    for (let i = stack.entries.length - 1; i >= 0; i--) {
      if (stack.entries[i].pathname === cleanCurrent) {
        startCursor = i;
        break;
      }
    }
  }

  for (let i = startCursor - 1; i >= 0; i--) {
    const candidate = stack.entries[i];
    if (candidate && candidate.pathname !== cleanCurrent) {
      return candidate;
    }
  }

  return null;
}

/**
 * Determines whether the visitor navigated here from another internal page in our website
 * (as opposed to landing directly from Google Search / an external link).
 */
export function canGoBackInternally(currentPathname?: string): boolean {
  if (typeof window === "undefined") return false;
  const browserPathname = normalizeRoutePath(window.location.pathname);
  const cleanCurrent = currentPathname
    ? normalizeRoutePath(currentPathname)
    : browserPathname;

  if (cleanCurrent === "/") return false;

  // If browser URL is desynced from React's active route, do NOT rely on window.history.back()
  if (browserPathname !== cleanCurrent) {
    return false;
  }

  const state = window.history.state;
  const isDirectEntry = Boolean(state && state.__fgaDirectEntry && !state.__fgaInternalNav);
  if (isDirectEntry) {
    return false;
  }

  // Only treat native window.history.back() as valid if our SPA explicitly pushed this entry
  if (!state || state.__fgaInternalNav !== true) {
    return false;
  }

  const prev = getPreviousInternalEntry(cleanCurrent);
  return Boolean(prev && prev.pathname !== cleanCurrent && window.history.length > 1);
}

/**
 * Direct Google & External Visitors Hierarchy Fallback:
 * Maps any deep page to its logical parent page in the website hierarchy,
 * and maps top-level category pages to the Homepage ("/").
 * - `/countries/france` -> `/countries` ("All Countries")
 * - `/countries` -> `/` ("Homepage")
 * - `/visa-checklist/italy-student-visa` -> `/visa-checklist` ("Visa Checklists")
 * - `/visa-checklist` -> `/` ("Homepage")
 * - `/translation/german-to-english-translation` -> `/services/document-translation` ("Document Translation")
 * - `/blog/some-post` -> `/blog` ("Knowledge Centre")
 */
export function getSmartParentFallback(pathname: string): {
  path: string;
  label: string;
} {
  const clean = normalizeRoutePath(pathname);

  if (
    clean.startsWith("/visa-checklist/") ||
    clean.startsWith("/visa-checklists/")
  ) {
    return { path: "/visa-checklist", label: "Visa Checklists" };
  }

  if (
    (clean.startsWith("/countries/") && clean !== "/countries") ||
    (clean.startsWith("/country/") && clean !== "/country")
  ) {
    return { path: "/countries", label: "All Countries" };
  }

  if (clean.startsWith("/translation/")) {
    return {
      path: "/services/document-translation",
      label: "Document Translation",
    };
  }

  if (clean.startsWith("/blog/") && clean !== "/blog") {
    return { path: "/blog", label: "Knowledge Centre" };
  }

  if (clean.startsWith("/locations/")) {
    return {
      path: "/",
      label: "Homepage",
    };
  }

  if (
    clean === "/tracking-admin" ||
    clean === "/admin/tracking-manage" ||
    clean === "/blog-manage" ||
    clean === "/knowledge-admin"
  ) {
    return { path: "/admin", label: "Admin Portal" };
  }

  if (
    clean === "/track-document" ||
    clean === "/track" ||
    clean === "/verify/apostille-certificate" ||
    clean === "/verify/uae-mofa-attestation" ||
    clean === "/mofa-verification" ||
    clean === "/mofa-tracking" ||
    clean === "/verify-mofa" ||
    clean === "/guides/mofa-verification"
  ) {
    return {
      path: "/track-and-verify",
      label: "Track & Verify",
    };
  }

  if (clean.startsWith("/guides/") && getProblemGuideByPath(clean)) {
    return {
      path: "/guides/documentation-problems-solutions",
      label: "Common Problems",
    };
  }

  return { path: "/", label: "Homepage" };
}

/**
 * Formats any internal pathname into a clean, human-readable page title for Back button hints
 */
export function getReadablePageLabel(pathname: string): string {
  const clean = normalizeRoutePath(pathname);
  if (clean === "/") return "Homepage";
  if (clean === "/countries") return "All Countries";
  if (clean === "/visa-checklist" || clean === "/visa-checklists")
    return "Visa Checklists";
  if (clean === "/services/apostille" || clean === "/apostille-services-india")
    return "MEA Apostille Services";
  if (
    clean === "/services/degree-certificate-apostille" ||
    clean === "/educational-document-attestation"
  )
    return "Educational Attestation";
  if (
    clean === "/services/commercial-document-attestation" ||
    clean === "/commercial-document-attestation"
  )
    return "Commercial Attestation";
  if (
    clean === "/services/embassy-legalization" ||
    clean === "/embassy-legalisation-india"
  )
    return "Embassy Legalization";
  if (
    clean === "/services/document-translation" ||
    clean === "/document-translation-services"
  )
    return "Document Translation";
  if (
    clean === "/services/notary-public" ||
    clean === "/notary-attestation-india"
  )
    return "Notary Attestation";
  if (
    clean === "/services/saudi-arabia-death-claim" ||
    clean === "/services/saudi-death-claim" ||
    clean === "/saudi-arabia-death-claim-assistance"
  )
    return "Saudi Claim Services";
  if (clean === "/services/mofa-attestation" || clean === "/mofa-attestation")
    return "MOFA Attestation";
  if (clean === "/services/pcc-apostille" || clean === "/pcc-apostille")
    return "PCC Apostille";
  if (
    clean === "/services/birth-certificate-apostille" ||
    clean === "/birth-certificate-apostille"
  )
    return "Birth Certificate Apostille";
  if (
    clean === "/services/marriage-certificate-apostille" ||
    clean === "/marriage-certificate-apostille"
  )
    return "Marriage Certificate Apostille";
  if (
    clean === "/services/state-hrd-home-department-attestation" ||
    clean === "/state-hrd-attestation" ||
    clean === "/home-department-attestation" ||
    clean === "/gad-attestation-india"
  )
    return "State HRD & Home Dept Attestation";
  if (
    clean === "/services/single-status-certificate-apostille" ||
    clean === "/single-status-certificate-apostille" ||
    clean === "/bachelorhood-certificate-apostille" ||
    clean === "/unmarried-certificate-apostille"
  )
    return "Single Status Certificate Apostille";
  if (
    clean === "/services/power-of-attorney-apostille" ||
    clean === "/power-of-attorney-apostille" ||
    clean === "/poa-attestation-india" ||
    clean === "/affidavit-noc-apostille"
  )
    return "Power of Attorney & Affidavit Apostille";
  if (
    clean === "/services/death-certificate-apostille" ||
    clean === "/death-certificate-apostille" ||
    clean === "/death-certificate-attestation-india"
  )
    return "Death Certificate Apostille";
  if (
    clean === "/services/experience-medical-certificate-apostille" ||
    clean === "/experience-certificate-attestation" ||
    clean === "/medical-certificate-apostille"
  )
    return "Experience & Medical Apostille";
  if (clean === "/countries/uae-mofa-attestation") return "UAE MOFA Attestation";
  if (clean === "/countries/saudi-arabia-attestation")
    return "Saudi Arabia Attestation";
  if (clean === "/guides/e-sanad") return "e-Sanad Guide";
  if (
    clean === "/guides/state-rac-hrd-directory" ||
    clean === "/state-hrd-directory" ||
    clean === "/rac-directory"
  )
    return "State-Wise RAC & HRD Directory";
  if (
    clean === "/guides/hague-convention-apostille-countries-list" ||
    clean === "/hague-apostille-countries" ||
    clean === "/hague-convention-countries" ||
    clean === "/non-hague-countries"
  )
    return "Hague Apostille Countries List";
  if (
    clean === "/guides/ugc-fake-universities-hrd-attestation-india" ||
    clean === "/ugc-fake-universities" ||
    clean === "/fake-universities-india"
  )
    return "UGC Fake Universities & HRD Checker";
  if (
    clean === "/guides/gulf-pcc-and-kuwait-visa-stamping-india" ||
    clean === "/gulf-pcc-from-india" ||
    clean === "/kuwait-visa-stamping" ||
    clean === "/kuwait-visa-stamping-india"
  )
    return "Gulf PCC & Kuwait Visa Stamping";
  if (clean === "/blog") return "Knowledge Centre";
  if (clean === "/track-and-verify") return "Track & Verify";
  if (clean === "/track-document" || clean === "/track")
    return "Track My Document";
  if (clean === "/document-route-finder" || clean === "/route-finder")
    return "Document Route Finder";
  if (clean === "/verify/apostille-certificate")
    return "Apostille Verification";
  if (clean === "/apostille-tracking") return "Order Tracking & Verification";
  if (
    clean === "/verify/uae-mofa-attestation" ||
    clean === "/mofa-verification" ||
    clean === "/mofa-tracking" ||
    clean === "/verify-mofa" ||
    clean === "/guides/mofa-verification"
  )
    return "UAE MOFA Verification";
  if (clean === "/contact-us") return "Contact Us";
  if (clean === "/about-us") return "About Us";
  if (clean === "/corporate-hr-services") return "Corporate & B2B HR Services";
  if (clean === "/book-pickup" || clean === "/schedule-pickup")
    return "Schedule Doorstep Pickup";
  if (clean === "/nri-services") return "NRI Document Services";
  if (clean === "/mea-embassy-holidays" || clean === "/embassy-holidays")
    return "2026 MEA & Embassy Holidays";
  if (clean === "/downloads") return "Downloads & Templates";
  if (clean === "/services/dataflow-wes-transcript-verification")
    return "DataFlow PSV & WES Transcripts";
  if (clean === "/services/affidavit-single-status-magistrate")
    return "Single Status & Magistrate Affidavits";
  if (clean === "/services/saudi-visa-stamping-wakala")
    return "Saudi Visa Stamping & Wakala";
  if (
    clean === "/b2b-partners" ||
    clean === "/b2b" ||
    clean === "/corporate-partners" ||
    clean === "/agency-partners"
  )
    return "B2B & Agency Partners";
  if (clean === "/careers") return "Careers";
  if (clean === "/faqs") return "FAQs";
  if (clean === "/admin") return "Admin Portal";
  if (clean === "/admin/tracking-manage" || clean === "/tracking-admin")
    return "Document Tracking Management";

  if (clean === "/guides/pre-submission-checklists") {
    return "Quick Pre-Submission Checklists";
  }

  if (
    clean === "/pricing" ||
    clean === "/fees" ||
    clean === "/attestation-charges" ||
    clean === "/apostille-fees"
  ) {
    return "Pricing & Fee Breakdown";
  }

  if (
    clean === "/apostille-attestation-cost-calculator" ||
    clean === "/cost-calculator" ||
    clean === "/attestation-cost-calculator" ||
    clean === "/apostille-cost-calculator" ||
    clean === "/processing-time-calculator"
  ) {
    return "Cost & Time Calculator";
  }

  if (
    clean === "/guides/documentation-problems-solutions" ||
    clean === "/guides/common-documentation-problems" ||
    clean === "/common-attestation-problems"
  ) {
    return "Common Problems & Solutions";
  }

  if (clean.startsWith("/guides/")) {
    const matchedProblem = getProblemGuideByPath(clean);
    if (matchedProblem) return matchedProblem.shortLabel || matchedProblem.h1;
  }

  if (clean.startsWith("/documents/")) {
    const matchedDoc = getDocumentByPath(clean);
    if (matchedDoc) return matchedDoc.shortChipLabel;
  }

  const lastSegment = clean.split("/").filter(Boolean).pop() || "";
  if (!lastSegment) return "Homepage";

  return lastSegment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Executes Smart Back Navigation:
 * - If real internal client-side history exists, invokes native `window.history.back()`
 *   so browser history, URL query parameters (?search=...&filter=...), and scroll restoration
 *   stay 100% synchronized with zero full page reload.
 * - If no internal history exists (direct entry from Google), routes up the logical parent
 *   hierarchy (`parentFallback.path` or `/`) via `replaceSmartNavigationState` so the user
 *   never bounces back to Google.
 */
export function executeSmartBackNavigation(
  currentPathname: string,
  navigateTo: (path: string) => void
): void {
  if (typeof window === "undefined") return;

  recordCurrentPageScrollPosition();

  const cleanCurrent = normalizeRoutePath(
    currentPathname || window.location.pathname
  );

  const prevEntry = getPreviousInternalEntry(cleanCurrent);
  const fallback = getSmartParentFallback(cleanCurrent);
  const guaranteedTargetUrl =
    (prevEntry && prevEntry.pathname !== cleanCurrent
      ? prevEntry.url || prevEntry.pathname
      : fallback.path) || "/";

  // 1. Native browser back when real internal session history exists — WITH fail-safe fallback
  if (canGoBackInternally(cleanCurrent) && window.history.length > 1) {
    try {
      // Clear any residual post-modal popstate suppression so an explicit Back click is never ignored
      clearIgnoreAppPopState();

      let didLeaveCurrentRoute = false;
      let fallbackTimer: number | null = null;

      const cleanup = () => {
        window.removeEventListener("popstate", handlePopVerify);
        if (fallbackTimer !== null) {
          window.clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
      };

      const runDeterministicFallback = () => {
        if (didLeaveCurrentRoute) return;
        didLeaveCurrentRoute = true;
        cleanup();
        replaceSmartNavigationState(guaranteedTargetUrl, navigateTo);
      };

      const handlePopVerify = () => {
        const landedPath = normalizeRoutePath(window.location.pathname);
        if (landedPath !== cleanCurrent) {
          didLeaveCurrentRoute = true;
          cleanup();
          return;
        }
        // Popped a same-pathname hash/sentinel entry instead of leaving the page — step directly
        runDeterministicFallback();
      };

      window.addEventListener("popstate", handlePopVerify);
      fallbackTimer = window.setTimeout(() => {
        const landedPath = normalizeRoutePath(window.location.pathname);
        if (!didLeaveCurrentRoute && landedPath === cleanCurrent) {
          runDeterministicFallback();
        } else {
          cleanup();
        }
      }, 120);

      window.history.back();
      return;
    } catch {
      // Fall through to deterministic restoration below if browser history is restricted
    }
  }

  // 2. Direct Entry / Desynced History / Restricted Iframe Fallback:
  // Step cleanly up the logical parent hierarchy (or to "/") with zero chance of getting stuck
  replaceSmartNavigationState(guaranteedTargetUrl, navigateTo);
}

/**
 * Hook to subscribe to Smart Back Navigation state for the current page
 */
export function useSmartBackStatus(currentPathname: string) {
  const computeStatus = useCallback(() => {
    const cleanCurrent = normalizeRoutePath(currentPathname);
    const hasInternalBack = canGoBackInternally(cleanCurrent);
    const prevEntry = getPreviousInternalEntry(cleanCurrent);
    const parentFallback = getSmartParentFallback(cleanCurrent);

    const targetLabel =
      hasInternalBack && prevEntry
        ? getReadablePageLabel(prevEntry.pathname)
        : parentFallback.label;

    const targetHref =
      hasInternalBack && prevEntry
        ? prevEntry.url || prevEntry.pathname
        : parentFallback.path;

    return {
      hasInternalBack,
      targetLabel,
      targetHref,
      parentFallback,
    };
  }, [currentPathname]);

  const [status, setStatus] = useState(computeStatus);

  useEffect(() => {
    setStatus(computeStatus());
    const handleUpdate = () => setStatus(computeStatus());
    window.addEventListener(NAV_CHANGE_EVENT, handleUpdate);
    window.addEventListener("popstate", handleUpdate);
    return () => {
      window.removeEventListener(NAV_CHANGE_EVENT, handleUpdate);
      window.removeEventListener("popstate", handleUpdate);
    };
  }, [computeStatus]);

  return status;
}

/**
 * Requirement 3: Preserve Previous Page State
 * Custom replacement for `React.useState` that automatically persists & restores
 * selected options, search filters, expanded/collapsed sections, and form drafts
 * across 15+ levels of Back/Forward navigation and page refreshes within the session.
 */
export function usePersistedPageState<T>(
  storageKey: string,
  initialValue: T | (() => T)
): [T, Dispatch<SetStateAction<T>>] {
  hydrateUiStateCache();

  const [state, setState] = useState<T>(() => {
    if (memoryUiStateCache.has(storageKey)) {
      return memoryUiStateCache.get(storageKey) as T;
    }
    return typeof initialValue === "function"
      ? (initialValue as () => T)()
      : initialValue;
  });

  const setPersistedState: Dispatch<SetStateAction<T>> = useCallback(
    (updater: SetStateAction<T>) => {
      setState((prev) => {
        const nextVal =
          typeof updater === "function"
            ? (updater as (prevState: T) => T)(prev)
            : updater;
        memoryUiStateCache.set(storageKey, nextVal);
        flushUiStateCacheToSession();
        return nextVal;
      });
    },
    [storageKey]
  );

  return [state, setPersistedState];
}
