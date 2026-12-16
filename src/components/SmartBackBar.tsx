import React from "react";
import { ArrowLeft, Home } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import {
  executeSmartBackNavigation,
  resetSmartNavigationToHome,
  useSmartBackStatus,
  normalizeRoutePath,
} from "../utils/smartBackNavigation";
import { triggerHaptic } from "../utils/haptics";

export interface SmartBackBarProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

/**
 * Universal "Smart Back" Navigation Bar (`SmartBackBar`) for deep pages (Countries, Services, Visa Checklists, Translation, Guides):
 * 1. Checks Internal History: Determines whether the user navigated from another internal page within our website.
 * 2. If Internal History Exists: Calls `executeSmartBackNavigation(activePath, ...)` which uses native Back with an automatic fail-safe fallback.
 * 3. If Direct Entry (No Internal History): Prevents bouncing back to Google and instead routes up the website hierarchy
 *    using `router.replace(parentFallback.path)` (e.g., `/countries/france` -> `/countries` -> `/`).
 * 4. Loop Prevention: Replaces history entries when stepping up the hierarchy and defaults to Homepage (`/`) when no parent exists.
 */
export const SmartBackBar: React.FC<SmartBackBarProps> = React.memo(
  ({ currentPath, onNavigate }) => {
    const router = useRouter(onNavigate);
    const hookedPathname = usePathname();
    const activePath = normalizeRoutePath(currentPath || hookedPathname || "/");

    const { hasInternalBack, targetLabel, targetHref, parentFallback } =
      useSmartBackStatus(activePath);

    // Do not render on the Homepage
    if (!activePath || activePath === "/") {
      return null;
    }

    const resolveNavigateHandler = (): ((path: string) => void) => {
      if (onNavigate) return onNavigate;
      return (nextPath: string) => router.replace(nextPath);
    };

    const handleSmartBackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      triggerHaptic();
      if (
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      e.preventDefault();

      // 1 & 2. If the visitor has verified internal browsing history within our site,
      // invoke fail-safe smart back with explicit activePath so it NEVER silently stalls.
      if (hasInternalBack) {
        executeSmartBackNavigation(activePath, resolveNavigateHandler());
        return;
      }

      // 3 & 4. Direct Entry from Google / External Link (or top of stack):
      // Guide the user up the logical hierarchy (e.g. /countries/france -> /countries -> /) using router.replace() to prevent loops
      const nextHierarchyPath = parentFallback?.path || "/";
      if (nextHierarchyPath === "/" && onNavigate) {
        resetSmartNavigationToHome(onNavigate);
      } else {
        router.replace(nextHierarchyPath);
      }
    };

    const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      triggerHaptic();
      if (
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      e.preventDefault();
      if (onNavigate) {
        resetSmartNavigationToHome(onNavigate);
      } else {
        router.replace("/");
      }
    };

    return (
      <nav
        aria-label="Back navigation"
        className="print:hidden bg-[#F3F4F6] border-b border-slate-200/90"
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-2">
          <a
            href={targetHref}
            onClick={handleSmartBackClick}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg bg-white hover:bg-teal-50/80 border border-slate-200/90 hover:border-[#0F766E]/40 text-xs font-bold text-[#0B2545] hover:text-[#0F766E] shadow-2xs transition-colors duration-100 cursor-pointer select-none min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            aria-label={`Go back to ${targetLabel}`}
          >
            <ArrowLeft aria-hidden="true" className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
            <span className="truncate">{`Back to ${targetLabel}`}</span>
          </a>

          {targetHref !== "/" && (
            <a
              href="/"
              onClick={handleHomeClick}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-[#0B2545]/30 text-[11px] sm:text-xs font-bold text-slate-700 hover:text-[#0B2545] shadow-2xs transition-colors duration-100 shrink-0 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              aria-label="Go back to Homepage"
            >
              <Home aria-hidden="true" className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
              <span>Back to Home</span>
            </a>
          )}
        </div>
      </nav>
    );
  }
);

SmartBackBar.displayName = "SmartBackBar";
export default SmartBackBar;
