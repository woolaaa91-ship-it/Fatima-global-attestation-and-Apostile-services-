import React from "react";
import {
  Skeleton,
  CountryCardsSkeleton,
  VisaChecklistSkeleton,
  ServicesGridSkeleton,
  DocumentSafetySkeleton,
  RouteFinderSkeleton,
  SampleGallerySkeleton,
  ProcessStepsSkeleton,
  TestimonialsSkeleton,
  QuoteFormSkeleton,
  FaqSectionSkeleton,
  FooterSkeleton,
  PageSkeleton,
} from "./Skeleton";

export type LoadingFallbackVariant =
  | "section"
  | "page"
  | "card"
  | "services-grid"
  | "countries"
  | "visa-checklist"
  | "safety"
  | "route-finder"
  | "gallery"
  | "process"
  | "testimonials"
  | "quote-form"
  | "faq"
  | "footer";

export interface LoadingFallbackProps {
  type?: LoadingFallbackVariant;
  title?: string;
}

/**
 * Zero-CLS High-Fidelity Skeleton Loader system replacing plain "Loading..." text.
 * Matches final component bounding-box dimensions across all dynamic sections and pages.
 */
export const LoadingFallback: React.FC<LoadingFallbackProps> = ({
  type = "section",
  title,
}) => {
  const renderSkeleton = () => {
    switch (type) {
      case "page":
        return <PageSkeleton />;
      case "services-grid":
        return <ServicesGridSkeleton />;
      case "countries":
        return <CountryCardsSkeleton count={4} />;
      case "visa-checklist":
        return <VisaChecklistSkeleton rows={6} />;
      case "safety":
        return <DocumentSafetySkeleton />;
      case "route-finder":
        return <RouteFinderSkeleton />;
      case "gallery":
        return <SampleGallerySkeleton />;
      case "process":
        return <ProcessStepsSkeleton />;
      case "testimonials":
        return <TestimonialsSkeleton />;
      case "quote-form":
        return <QuoteFormSkeleton />;
      case "faq":
        return <FaqSectionSkeleton />;
      case "footer":
        return <FooterSkeleton />;
      case "card":
        return (
          <div
            aria-hidden="true"
            className="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-3 min-h-[168px]"
          >
            <Skeleton className="w-10 h-10 rounded-xl" />
            <Skeleton variant="text" className="h-5 w-3/4" />
            <Skeleton variant="text" className="h-3 w-full" />
            <Skeleton variant="text" className="h-3 w-5/6" />
          </div>
        );
      case "section":
      default:
        return <CountryCardsSkeleton count={4} />;
    }
  };

  return (
    <div role="status" aria-live="polite" className="contents">
      <span className="sr-only">{title ? `Loading ${title}...` : "Loading content..."}</span>
      {renderSkeleton()}
    </div>
  );
};

export {
  Skeleton,
  CountryCardsSkeleton,
  VisaChecklistSkeleton,
  ServicesGridSkeleton,
  DocumentSafetySkeleton,
  RouteFinderSkeleton,
  SampleGallerySkeleton,
  ProcessStepsSkeleton,
  TestimonialsSkeleton,
  QuoteFormSkeleton,
  FaqSectionSkeleton,
  FooterSkeleton,
  PageSkeleton,
};
