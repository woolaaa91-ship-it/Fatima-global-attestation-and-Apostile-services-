import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { RouteFinder } from "./RouteFinder";
import { QuoteForm, type QuotePrefillDetails } from "./QuoteForm";

interface DocumentRouteFinderPageProps {
  onNavigate: (path: string) => void;
}

export const DocumentRouteFinderPage: React.FC<DocumentRouteFinderPageProps> =
  React.memo(({ onNavigate }) => {
    const [quotePrefill, setQuotePrefill] =
      useState<QuotePrefillDetails | null>(null);

    const handleLinkClick = (
      e: React.MouseEvent<HTMLAnchorElement>,
      path: string
    ) => {
      e.preventDefault();
      onNavigate(path);
    };

    return (
      <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-slate-50 text-slate-800">
        {/* Clean Breadcrumb Bar matching Track My Document */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 min-w-0"
            >
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, "/")}
                className="hover:text-[#0B2545] transition-colors shrink-0"
              >
                Home
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-[#0B2545] font-semibold truncate">
                Document Route Finder
              </span>
            </nav>
          </div>
        </div>

        {/* Immediate Standalone Document Route Finder */}
        <main>
          <RouteFinder
            isStandalonePage={true}
            onSelectService={onNavigate}
            onRequestQuoteWithDetails={(details) => setQuotePrefill(details)}
          />

          {/* Linked Quotation Form so "Request Quotation" inside Route Finder lands smoothly right below */}
          <section
            id="home-quote"
            className="py-8 sm:py-12 bg-white border-b border-slate-200 overflow-x-clip scroll-mt-20"
          >
            <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8 box-border">
              <QuoteForm
                title="Request a Detailed Quotation & Guidance"
                subtitle="Provide your document details and destination country. We check the official rules and respond with transparent procedural estimates."
                prefillDetails={quotePrefill}
              />
            </div>
          </section>
        </main>
      </div>
    );
  });

DocumentRouteFinderPage.displayName = "DocumentRouteFinderPage";

export default DocumentRouteFinderPage;
