import { useMemo, useState, useEffect } from "react";
import { applyRouteSEO } from "../utils/seo";
import {
  executeSmartBackNavigation,
  replaceSmartNavigationState,
  normalizeRoutePath,
} from "../utils/smartBackNavigation";

export interface AppRouterInstance {
  push: (href: string) => void;
  replace: (href: string) => void;
  back: (currentPath?: string) => void;
}

let globalNavigateHandler: ((path: string) => void) | null = null;
let lastNavigationSignalCount = 0;

export function getNavigationSignalCount(): number {
  return lastNavigationSignalCount;
}

export function incrementNavigationSignalCount(): void {
  lastNavigationSignalCount += 1;
}

export function registerAppNavigateHandler(
  handler: ((path: string) => void) | null
): void {
  globalNavigateHandler = handler;
}

export function triggerAppNavigation(
  href: string,
  customNavigate?: (path: string) => void
): void {
  if (!href) return;
  incrementNavigationSignalCount();
  if (!href.startsWith("#") && !href.startsWith("/#")) {
    applyRouteSEO(href);
  }
  const activeHandler = customNavigate || globalNavigateHandler;
  if (activeHandler) {
    activeHandler(href);
    return;
  }
  if (typeof window !== "undefined") {
    window.history.pushState({}, "", href);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }
}

export function triggerSmartAppBack(
  currentPath?: string,
  customNavigate?: (path: string) => void
): void {
  const activePath =
    currentPath ||
    (typeof window !== "undefined" ? window.location.pathname || "/" : "/");
  const activeHandler =
    customNavigate ||
    globalNavigateHandler ||
    ((fallbackPath: string) => {
      if (typeof window !== "undefined") {
        window.history.replaceState({}, "", fallbackPath);
        window.dispatchEvent(new PopStateEvent("popstate"));
      }
    });
  executeSmartBackNavigation(activePath, activeHandler);
}

/**
 * Next.js-compatible `usePathname()` hook returning the normalized current route path.
 */
export function usePathname(): string {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== "undefined"
      ? normalizeRoutePath(window.location.pathname || "/")
      : "/"
  );

  useEffect(() => {
    const syncPathname = () => {
      setPathname(normalizeRoutePath(window.location.pathname || "/"));
    };
    window.addEventListener("popstate", syncPathname);
    window.addEventListener("fga-smart-nav-changed", syncPathname);
    return () => {
      window.removeEventListener("popstate", syncPathname);
      window.removeEventListener("fga-smart-nav-changed", syncPathname);
    };
  }, []);

  return pathname;
}

/**
 * Navigation hook providing `router.push(href)`, `router.replace(href)`, and `router.back()`
 * that updates browser history, triggers route transitions, and synchronizes
 * route-level SEO metadata (`<title>`, `<meta name="description">`, canonical URL, and JSON-LD).
 */
export function useRouter(onNavigate?: (path: string) => void): AppRouterInstance {
  return useMemo(
    () => ({
      push: (href: string) => {
        triggerAppNavigation(href, onNavigate);
      },
      replace: (href: string) => {
        incrementNavigationSignalCount();
        if (!href.startsWith("#") && !href.startsWith("/#")) {
          applyRouteSEO(href);
        }
        const activeHandler =
          onNavigate ||
          globalNavigateHandler ||
          ((targetPath: string) => {
            if (typeof window !== "undefined") {
              window.history.replaceState({}, "", targetPath);
              window.dispatchEvent(new PopStateEvent("popstate"));
            }
          });
        replaceSmartNavigationState(href, activeHandler);
      },
      back: (currentPath?: string) => {
        triggerSmartAppBack(currentPath, onNavigate);
      },
    }),
    [onNavigate]
  );
}

