import React, { Component, Suspense, useCallback, type ErrorInfo, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { triggerAppNavigation } from "../../../navigation/useRouter";
import { resolveRouteSEO } from "../../../utils/seo";

/**
 * Static SEO metadata for `/admin/tracking-manage` (strictly non-indexable).
 */
export const metadata = {
  title: "Document Tracking Management | Admin Console | Fatima Global Attestation",
  description:
    "Authorized internal console for Fatima Global Attestation staff to view document tracking orders and update processing statuses.",
  robots: "noindex, nofollow",
};

export function generateMetadata() {
  const seo = resolveRouteSEO("/admin/tracking-manage");
  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: seo.canonicalUrl,
    },
    robots: "noindex, nofollow",
  };
}

/**
 * Lightweight zero-CLS skeleton shown while the lazy-loaded tracking console chunk downloads.
 */
function TrackingManageSkeleton() {
  return (
    <div
      className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8"
      aria-busy="true"
      aria-label="Loading Document Tracking Management Console"
    >
      <div className="max-w-7xl mx-auto space-y-6 animate-pulse">
        <div className="rounded-2xl bg-[#0B2545] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2.5">
            <div className="h-3.5 w-44 rounded bg-teal-400/30" />
            <div className="h-7 w-72 sm:w-96 rounded bg-white/20" />
            <div className="h-3.5 w-64 rounded bg-white/15" />
          </div>
          <div className="flex gap-2.5">
            <div className="h-10 w-32 rounded-lg bg-white/15" />
            <div className="h-10 w-28 rounded-lg bg-teal-500/30" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="h-24 rounded-xl bg-white border border-slate-200 p-4 space-y-2">
            <div className="h-3 w-24 rounded bg-slate-200" />
            <div className="h-7 w-16 rounded bg-slate-300" />
          </div>
          <div className="h-24 rounded-xl bg-white border border-slate-200 p-4 space-y-2">
            <div className="h-3 w-28 rounded bg-slate-200" />
            <div className="h-7 w-20 rounded bg-slate-300" />
          </div>
          <div className="h-24 rounded-xl bg-white border border-slate-200 p-4 space-y-2">
            <div className="h-3 w-32 rounded bg-slate-200" />
            <div className="h-7 w-24 rounded bg-slate-300" />
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="h-11 flex-1 rounded-xl bg-slate-100" />
            <div className="h-11 w-full sm:w-48 rounded-xl bg-slate-100" />
          </div>
          <div className="space-y-3 pt-2">
            {[0, 1, 2, 3].map((row) => (
              <div
                key={row}
                className="h-16 rounded-xl bg-slate-100/80 border border-slate-200/70"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Lazy-loaded Document Tracking & Status Update Console.
 * Code-split out of the main bundle via `next/dynamic` so public pages incur zero admin JS overhead.
 */
const LazyTrackingAdminConsole = dynamic(
  () =>
    import("../../../components/TrackingAdminPage").then((mod) => ({
      default: mod.TrackingAdminPage,
    })),
  {
    ssr: false,
    loading: () => <TrackingManageSkeleton />,
  }
);

interface TrackingManageBoundaryState {
  hasError: boolean;
}

class TrackingManageChunkBoundary extends Component<
  { children: ReactNode; onNavigate: (path: string) => void },
  TrackingManageBoundaryState
> {
  public state: TrackingManageBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): TrackingManageBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[AdminTrackingManagePage] Chunk/render error:", error, info);
    }
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center bg-slate-50 px-4 py-12">
          <div className="max-w-md w-full rounded-2xl bg-white border border-slate-200 shadow-sm p-6 text-center space-y-4">
            <h1 className="text-lg font-extrabold text-[#0B2545]">
              Unable to load Tracking Management Console
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              The admin console module failed to load. Please retry or return to the Admin Portal.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={this.handleRetry}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B2545] hover:bg-[#0F766E] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Retry Loading
              </button>
              <button
                type="button"
                onClick={() => this.props.onNavigate("/admin")}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold transition-colors cursor-pointer"
              >
                Back to Admin Portal
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export interface AdminTrackingManagePageProps {
  onNavigate?: (path: string) => void;
}

/**
 * Dedicated route page for `/admin/tracking-manage`.
 * Allows authorized admins to search, view, create, and update document tracking statuses,
 * remarks, audit trails, and QR verification receipts with all heavy UI components lazy-loaded.
 */
export default function AdminTrackingManagePage({
  onNavigate,
}: AdminTrackingManagePageProps) {
  const handleNavigate = useCallback(
    (nextPath: string) => {
      triggerAppNavigation(nextPath, onNavigate);
    },
    [onNavigate]
  );

  return (
    <TrackingManageChunkBoundary onNavigate={handleNavigate}>
      <Suspense fallback={<TrackingManageSkeleton />}>
        <LazyTrackingAdminConsole onNavigate={handleNavigate} />
      </Suspense>
    </TrackingManageChunkBoundary>
  );
}
