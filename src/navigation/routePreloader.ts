/**
 * Centralized Route Chunk Preloader Registry
 *
 * Allows `<Link>`, `ServicePathwaySwitcher`, and idle warm-up hooks to preload
 * lazy route modules BEFORE the user taps/clicks, eliminating skeleton wait screens.
 */

type RoutePreloaderFn = (path: string) => void;

let registeredPreloader: RoutePreloaderFn | null = null;
const preloadedPaths = new Set<string>();

function normalizePreloadPath(rawPath: string): string {
  if (!rawPath) return "";
  const [withoutHash] = rawPath.split("#");
  const [withoutQuery] = (withoutHash || "").split("?");
  if (!withoutQuery || withoutQuery === "/") return "/";
  return withoutQuery.replace(/\/+$/, "") || "/";
}

export function registerRoutePreloader(fn: RoutePreloaderFn): void {
  registeredPreloader = fn;
}

export function preloadRoutePath(rawPath: string): void {
  if (typeof window === "undefined" || !registeredPreloader || !rawPath) {
    return;
  }
  // Ignore external URLs, mailto, tel, or pure in-page #anchors
  if (
    rawPath.startsWith("#") ||
    /^(?:https?:|mailto:|tel:|javascript:)/i.test(rawPath)
  ) {
    return;
  }
  const normalized = normalizePreloadPath(rawPath);
  if (!normalized || preloadedPaths.has(normalized)) {
    return;
  }
  preloadedPaths.add(normalized);
  try {
    registeredPreloader(normalized);
  } catch {
    // Ignore transient preload errors — regular dynamic import handles retries
    preloadedPaths.delete(normalized);
  }
}
