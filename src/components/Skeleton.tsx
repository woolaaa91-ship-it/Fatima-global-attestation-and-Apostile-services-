import React from "react";

export interface SkeletonProps {
  className?: string;
  variant?: "rect" | "card" | "circle" | "pill" | "text";
}

/**
 * Reusable high-fidelity Skeleton primitive using Tailwind CSS pulse animation.
 * Mimics the exact border radius and surface tone of cards, badges, and text blocks
 * to eliminate Cumulative Layout Shift (CLS = 0).
 */
export const Skeleton: React.FC<SkeletonProps> = ({
  className = "",
  variant = "rect",
}) => {
  const variantClasses = {
    rect: "rounded-xl bg-slate-200/80",
    card: "rounded-2xl bg-slate-100 border border-slate-200/90 shadow-2xs",
    circle: "rounded-full bg-slate-200/80",
    pill: "rounded-full bg-slate-200/75",
    text: "rounded-md bg-slate-200/80",
  }[variant];

  return (
    <div
      aria-hidden="true"
      className={`animate-pulse select-none pointer-events-none box-border ${variantClasses} ${className}`}
    />
  );
};

/**
 * Single Country Card Skeleton matching the exact dimensions, padding, border,
 * flag box, route badge, title, description lines, and footer bar of our Country Cards.
 */
export const CountryCardSkeletonItem: React.FC = () => (
  <div
    aria-hidden="true"
    className="p-3 sm:p-5 rounded-2xl bg-white border border-slate-200/90 flex flex-col justify-between gap-2.5 sm:gap-3.5 shadow-xs min-w-0 min-h-[168px] sm:min-h-[208px] box-border"
  >
    <div className="space-y-2 min-w-0">
      {/* Top row: Flag + Route Type Badge */}
      <div className="flex items-center justify-between gap-1.5">
        <Skeleton className="w-8 h-5.5 sm:w-12 sm:h-8 rounded-md shrink-0" />
        <Skeleton
          variant="pill"
          className="w-14 sm:w-18 h-4.5 sm:h-5 rounded-md shrink-0"
        />
      </div>

      {/* Country Name & Route Subtitle */}
      <div className="space-y-1.5 pt-0.5 min-w-0">
        <Skeleton variant="text" className="h-4 sm:h-5 w-3/4" />
        <Skeleton variant="text" className="h-3 sm:h-3.5 w-1/2 bg-teal-100/80" />
      </div>

      {/* 2-3 Line Service Description */}
      <div className="space-y-1.5 pt-0.5">
        <Skeleton variant="text" className="h-2.5 sm:h-3 w-full bg-slate-200/70" />
        <Skeleton variant="text" className="h-2.5 sm:h-3 w-5/6 bg-slate-200/70" />
      </div>
    </div>

    {/* Card Footer Button */}
    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
      <Skeleton className="w-20 sm:w-24 h-6 sm:h-7 rounded-lg bg-slate-300/80" />
      <Skeleton variant="text" className="hidden sm:block w-7 h-3.5" />
    </div>
  </div>
);

/**
 * Requirement 2: Country Cards Section Skeleton showing 4 skeleton cards while loading.
 * Matches the exact header, grid spacing, and card dimensions of the Country Cards section.
 */
export const CountryCardsSkeleton: React.FC<{ count?: number }> = ({
  count = 4,
}) => (
  <div
    aria-hidden="true"
    className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 box-border"
  >
    <div className="flex flex-wrap items-end justify-between gap-3 mb-5 sm:mb-6">
      <div className="space-y-2 max-w-2xl w-full">
        <Skeleton variant="text" className="h-3 w-56 bg-teal-100/90" />
        <Skeleton variant="text" className="h-7 sm:h-8 w-72 sm:w-96" />
        <Skeleton variant="text" className="h-3.5 sm:h-4 w-full max-w-xl bg-slate-200/70" />
      </div>
      <Skeleton className="h-5 w-36 rounded-lg shrink-0" />
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
      {Array.from({ length: count }).map((_, idx) => (
        <CountryCardSkeletonItem key={idx} />
      ))}
    </div>
  </div>
);

/**
 * Requirement 3: Visa Checklist Section Skeleton showing a structured skeleton table/list
 * with search bar, Student/Work Visa toggle tabs, and checklist table rows.
 */
export const VisaChecklistSkeleton: React.FC<{ rows?: number }> = ({
  rows = 6,
}) => (
  <div
    aria-hidden="true"
    className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 box-border"
  >
    {/* Section Header + Tabs */}
    <div className="flex flex-wrap items-end justify-between gap-3 mb-4 sm:mb-5">
      <div className="space-y-2 max-w-2xl w-full">
        <Skeleton variant="text" className="h-3 w-full max-w-64 bg-teal-100/90" />
        <Skeleton variant="text" className="h-7 sm:h-8 w-full max-w-80 sm:max-w-[420px]" />
        <Skeleton variant="text" className="h-3.5 sm:h-4 w-full max-w-xl bg-slate-200/70" />
      </div>
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <Skeleton className="h-9 w-44 rounded-xl bg-teal-100/80" />
        <Skeleton className="h-9 w-56 rounded-xl bg-slate-200/80" />
      </div>
    </div>

    {/* Search Bar + Filter Button Skeleton */}
    <div className="mb-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
      <Skeleton className="h-10 flex-1 rounded-xl bg-slate-100 border border-slate-200/90" />
      <Skeleton className="h-10 w-full sm:w-44 rounded-xl bg-teal-50/80 border border-teal-200/60 shrink-0" />
    </div>

    {/* High-Fidelity Skeleton Table / Structured List */}
    <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden divide-y divide-slate-200/80">
      {/* Table Header Bar */}
      <div className="hidden sm:grid sm:grid-cols-12 gap-4 px-5 py-3 bg-slate-50/90 items-center">
        <div className="col-span-4">
          <Skeleton variant="text" className="h-3 w-36 bg-slate-300/80" />
        </div>
        <div className="col-span-3">
          <Skeleton variant="text" className="h-3 w-28 bg-slate-300/80" />
        </div>
        <div className="col-span-3">
          <Skeleton variant="text" className="h-3 w-32 bg-slate-300/80" />
        </div>
        <div className="col-span-2 flex justify-end">
          <Skeleton variant="text" className="h-3 w-20 bg-slate-300/80" />
        </div>
      </div>

      {/* Table / List Rows */}
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="p-3.5 sm:px-5 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-center bg-white"
        >
          {/* Country Flag + Checklist Title */}
          <div className="sm:col-span-4 flex items-center gap-3 min-w-0">
            <Skeleton className="w-9 h-6 sm:w-10 sm:h-7 rounded-md shrink-0" />
            <div className="space-y-1.5 min-w-0 flex-1">
              <Skeleton variant="text" className="h-4 w-3/4" />
              <Skeleton variant="text" className="h-3 w-1/2 bg-teal-100/80" />
            </div>
          </div>

          {/* Visa Subtype / Submission Channel */}
          <div className="sm:col-span-3 space-y-1.5">
            <Skeleton variant="text" className="h-3.5 w-4/5 bg-slate-200/75" />
            <Skeleton variant="text" className="h-2.5 w-3/5 bg-slate-100" />
          </div>

          {/* Legalization & Translation Rule */}
          <div className="sm:col-span-3 flex items-center gap-2">
            <Skeleton
              variant="pill"
              className="h-5 w-24 rounded-md bg-teal-50 border border-teal-200/60"
            />
            <Skeleton variant="pill" className="h-5 w-20 rounded-md bg-slate-100" />
          </div>

          {/* Action CTA */}
          <div className="sm:col-span-2 flex sm:justify-end">
            <Skeleton className="h-8 w-28 sm:w-24 rounded-lg bg-slate-300/80" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

/**
 * Full ServicesGrid Composite Skeleton (#services) matching:
 * 1. Dedicated Service Cards Grid
 * 2. Country Cards Section (4 skeleton cards)
 * 3. Visa Checklists Section (skeleton table/list)
 * 4. New Delhi Office Banner
 */
export const ServicesGridSkeleton: React.FC = () => (
  <section
    aria-hidden="true"
    className="py-7 sm:py-12 bg-white border-b border-slate-200 overflow-x-hidden"
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 box-border space-y-10 sm:space-y-12">
      {/* 1. Dedicated Core Service Cards */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-6">
          <div className="space-y-2">
            <Skeleton variant="text" className="h-3 w-40 bg-teal-100/90" />
            <Skeleton variant="text" className="h-7 sm:h-8 w-64 sm:w-80" />
          </div>
          <Skeleton className="h-5 w-32 rounded-lg" />
        </div>

        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl p-4 border border-slate-200/90 bg-white flex flex-col justify-between gap-3 shadow-2xs min-h-[168px] sm:min-h-[184px] box-border"
            >
              <div className="space-y-2.5">
                <Skeleton
                  variant="circle"
                  className="w-10 h-10 sm:w-11 sm:h-11"
                />
                <Skeleton variant="text" className="h-4 sm:h-5 w-3/4" />
                <div className="space-y-1.5">
                  <Skeleton
                    variant="text"
                    className="h-3 w-full bg-slate-200/70"
                  />
                  <Skeleton
                    variant="text"
                    className="h-3 w-4/5 bg-slate-200/70"
                  />
                </div>
              </div>
              <div className="pt-1 flex items-center justify-between">
                <Skeleton variant="text" className="h-3.5 w-16 bg-teal-100/90" />
                <Skeleton variant="circle" className="w-7 h-7" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Country Cards Section (4 Skeleton Cards) */}
      <div className="pt-8 border-t border-slate-200/80">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5 sm:mb-6">
          <div className="space-y-2 max-w-2xl w-full">
            <Skeleton variant="text" className="h-3 w-56 bg-teal-100/90" />
            <Skeleton variant="text" className="h-7 sm:h-8 w-72 sm:w-96" />
            <Skeleton
              variant="text"
              className="h-3.5 sm:h-4 w-full max-w-xl bg-slate-200/70"
            />
          </div>
          <Skeleton className="h-5 w-36 rounded-lg shrink-0" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <CountryCardSkeletonItem key={idx} />
          ))}
        </div>
      </div>

      {/* 3. Visa Checklist Section (Skeleton Table/List) */}
      <div className="pt-8 border-t border-slate-200/80">
        <div className="mx-[-1rem] sm:mx-[-1.5rem] lg:mx-[-2rem]">
          <VisaChecklistSkeleton rows={6} />
        </div>
      </div>

      {/* 4. Local SEO Banner Card */}
      <div className="rounded-2xl bg-[#0A192F] p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 min-h-[124px] box-border">
        <div className="space-y-2 max-w-2xl w-full">
          <Skeleton variant="text" className="h-3 w-64 bg-teal-400/30" />
          <Skeleton variant="text" className="h-5 sm:h-6 w-3/4 bg-slate-700" />
          <Skeleton variant="text" className="h-3.5 w-full bg-slate-800" />
        </div>
        <Skeleton className="h-10 w-44 rounded-xl bg-teal-700/60 shrink-0" />
      </div>
    </div>
  </section>
);

/**
 * Document Safety Protocol Section Skeleton (#document-safety-protocol)
 */
export const DocumentSafetySkeleton: React.FC = () => (
  <section
    aria-hidden="true"
    className="py-6 sm:py-11 bg-slate-50 border-b border-slate-200 overflow-x-hidden"
  >
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6">
      <div className="max-w-2xl mx-auto text-center space-y-2">
        <Skeleton variant="pill" className="h-5 w-48 mx-auto bg-teal-100/80" />
        <Skeleton variant="text" className="h-7 sm:h-8 w-72 sm:w-96 mx-auto" />
        <Skeleton
          variant="text"
          className="h-3.5 sm:h-4 w-full max-w-lg mx-auto bg-slate-200/70"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 space-y-3 min-h-[210px] shadow-2xs box-border"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="w-10 h-10 rounded-xl" />
              <Skeleton variant="pill" className="w-20 h-5" />
            </div>
            <Skeleton variant="text" className="h-5 w-3/4" />
            <Skeleton variant="text" className="h-3 w-full bg-slate-200/70" />
            <Skeleton variant="text" className="h-3 w-5/6 bg-slate-200/70" />
            <Skeleton className="h-11 w-full rounded-lg bg-teal-50/70 mt-2" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

/**
 * Interactive Document Route Finder Skeleton (#route-finder)
 */
export const RouteFinderSkeleton: React.FC = () => (
  <section
    aria-hidden="true"
    className="py-6 sm:py-12 bg-slate-50 border-b border-slate-200 overflow-x-hidden"
  >
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-5">
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <Skeleton variant="pill" className="h-5 w-44 mx-auto bg-teal-100/80" />
        <Skeleton variant="text" className="h-7 sm:h-8 w-72 sm:w-96 mx-auto" />
        <Skeleton
          variant="text"
          className="h-3.5 sm:h-4 w-full max-w-lg mx-auto bg-slate-200/70"
        />
      </div>
      <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-6 shadow-xs space-y-5 min-h-[370px] sm:min-h-[400px] box-border">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="space-y-2">
              <Skeleton variant="text" className="h-3.5 w-28" />
              <Skeleton className="h-11 w-full rounded-xl bg-slate-100 border border-slate-200/80" />
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 sm:p-5 space-y-3 min-h-[210px]">
          <Skeleton variant="text" className="h-5 w-64" />
          <Skeleton variant="text" className="h-3.5 w-full bg-slate-200/70" />
          <Skeleton variant="text" className="h-3.5 w-5/6 bg-slate-200/70" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <Skeleton className="h-20 rounded-xl bg-white border border-slate-200/70" />
            <Skeleton className="h-20 rounded-xl bg-white border border-slate-200/70" />
            <Skeleton className="h-20 rounded-xl bg-white border border-slate-200/70" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

/**
 * Sample Evidence Gallery Skeleton (#proof-gallery)
 */
export const SampleGallerySkeleton: React.FC = () => (
  <section
    aria-hidden="true"
    className="py-7 sm:py-12 bg-white border-b border-slate-200 overflow-x-hidden"
  >
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-5">
      <div className="max-w-2xl mx-auto text-center space-y-2">
        <Skeleton variant="pill" className="h-5 w-48 mx-auto bg-teal-100/80" />
        <Skeleton variant="text" className="h-7 sm:h-8 w-72 sm:w-96 mx-auto" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl border border-slate-200/90 overflow-hidden flex flex-col justify-between shadow-2xs box-border"
          >
            <div className="aspect-[3/3.6] bg-slate-100 p-2">
              <Skeleton className="w-full h-full rounded-lg" />
            </div>
            <div className="p-3 space-y-2">
              <Skeleton variant="text" className="h-4 w-5/6" />
              <Skeleton variant="text" className="h-3 w-2/3 bg-slate-200/70" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/**
 * 4-Step Process Skeleton (#how-it-works)
 */
export const ProcessStepsSkeleton: React.FC = () => (
  <section
    aria-hidden="true"
    className="py-6 sm:py-12 bg-white border-b border-slate-200 overflow-x-hidden"
  >
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center space-y-2 mb-4 sm:mb-8">
        <Skeleton variant="text" className="h-3 w-52 mx-auto bg-teal-100/90" />
        <Skeleton variant="text" className="h-7 sm:h-8 w-72 sm:w-96 mx-auto" />
        <Skeleton
          variant="text"
          className="h-3.5 w-full max-w-md mx-auto bg-slate-200/70"
        />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="bg-slate-50 rounded-xl border border-slate-200 p-3 sm:p-5 flex flex-col justify-between min-h-[172px] sm:min-h-[196px] box-border"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Skeleton className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg" />
                <Skeleton variant="pill" className="w-14 h-5 rounded" />
              </div>
              <Skeleton variant="text" className="h-4 w-4/5" />
              <Skeleton variant="text" className="h-3 w-full bg-slate-200/70" />
              <Skeleton variant="text" className="h-3 w-3/4 bg-slate-200/70" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/**
 * Why Choose Us / Testimonials Skeleton (#why-choose-us)
 */
export const TestimonialsSkeleton: React.FC = () => (
  <section
    aria-hidden="true"
    className="py-7 sm:py-12 bg-slate-50 border-b border-slate-200 overflow-x-hidden"
  >
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6">
      <div className="max-w-2xl mx-auto text-center space-y-2">
        <Skeleton variant="pill" className="h-5 w-full max-w-52 mx-auto bg-teal-100/80" />
        <Skeleton variant="text" className="h-7 sm:h-8 w-full max-w-80 sm:max-w-[440px] mx-auto" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 space-y-3 min-h-[164px] shadow-2xs box-border"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="w-10 h-10 rounded-xl shrink-0" />
              <div className="space-y-1.5 flex-1">
                <Skeleton variant="text" className="h-4 w-3/4" />
                <Skeleton variant="text" className="h-3 w-1/2 bg-teal-100/80" />
              </div>
            </div>
            <Skeleton variant="text" className="h-3 w-full bg-slate-200/70" />
            <Skeleton variant="text" className="h-3 w-5/6 bg-slate-200/70" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

/**
 * Quote Form Skeleton (#home-quote)
 */
export const QuoteFormSkeleton: React.FC = () => (
  <div
    aria-hidden="true"
    className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-8 shadow-xs space-y-4 min-h-[380px] sm:min-h-[420px] box-border"
  >
    <div className="space-y-2">
      <Skeleton variant="text" className="h-6 sm:h-7 w-72" />
      <Skeleton variant="text" className="h-3.5 w-full max-w-lg bg-slate-200/70" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
      <Skeleton className="h-11 rounded-xl bg-slate-100 border border-slate-200/80" />
      <Skeleton className="h-11 rounded-xl bg-slate-100 border border-slate-200/80" />
      <Skeleton className="h-11 rounded-xl bg-slate-100 border border-slate-200/80" />
      <Skeleton className="h-11 rounded-xl bg-slate-100 border border-slate-200/80" />
    </div>
    <Skeleton className="h-24 w-full rounded-xl bg-slate-100 border border-slate-200/80" />
    <Skeleton className="h-12 w-full sm:w-64 rounded-xl bg-emerald-200/70" />
  </div>
);

/**
 * FAQ Section Skeleton (#faqs)
 */
export const FaqSectionSkeleton: React.FC = () => (
  <section
    aria-hidden="true"
    className="py-8 sm:py-14 bg-white border-b border-slate-200 overflow-x-hidden"
  >
    <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-5">
      <div className="text-center space-y-2">
        <Skeleton variant="text" className="h-3 w-48 mx-auto bg-teal-100/90" />
        <Skeleton variant="text" className="h-7 sm:h-8 w-72 sm:w-96 mx-auto" />
      </div>
      <Skeleton className="h-10 w-full rounded-xl bg-slate-100 border border-slate-200/90" />
      <div className="space-y-2.5">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-14 rounded-xl bg-slate-50 border border-slate-200/90 px-4 flex items-center justify-between"
          >
            <Skeleton variant="text" className="h-4 w-3/4" />
            <Skeleton variant="circle" className="w-5 h-5" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

/**
 * Footer Skeleton matching the exact dark navy footer geometry
 */
export const FooterSkeleton: React.FC = () => (
  <footer
    aria-hidden="true"
    className="bg-[#061224] border-t border-slate-800/80 py-10 sm:py-14 px-4 sm:px-6 lg:px-8 min-h-[540px] box-border"
  >
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {Array.from({ length: 4 }).map((_, colIdx) => (
        <div key={colIdx} className="space-y-3">
          <Skeleton className="h-5 w-40 bg-slate-800" />
          <Skeleton className="h-3.5 w-full bg-slate-800/70" />
          <Skeleton className="h-3.5 w-5/6 bg-slate-800/70" />
          <Skeleton className="h-3.5 w-4/5 bg-slate-800/70" />
          <Skeleton className="h-3.5 w-3/4 bg-slate-800/70" />
        </div>
      ))}
    </div>
  </footer>
);

/**
 * Full-Page Route Skeleton for deep pages (Countries, Visas, Services, Locations)
 * Includes Hero Banner Skeleton + 4 Country Cards Skeleton + Visa Checklist Table Skeleton
 * so page navigation has zero layout shift.
 */
export const PageSkeleton: React.FC = () => (
  <div
    aria-hidden="true"
    className="min-h-screen w-full bg-white pb-12 overflow-x-hidden box-border"
  >
    {/* Breadcrumb Bar Skeleton */}
    <div className="bg-white border-b border-slate-200 py-2.5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
        <Skeleton variant="text" className="h-3.5 w-14" />
        <Skeleton variant="text" className="h-3.5 w-24" />
        <Skeleton variant="text" className="h-3.5 w-40 bg-teal-100/80" />
      </div>
    </div>

    {/* Clean Light Surface Hero Skeleton (Zero dark/black flash) */}
    <div className="bg-[#F3F4F6] border-b border-slate-200 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton
            variant="pill"
            className="h-6 w-44 bg-teal-100/90 border border-teal-200/70"
          />
          <Skeleton variant="pill" className="h-6 w-32 bg-slate-200/80" />
        </div>
        <Skeleton className="h-9 sm:h-11 w-4/5 max-w-2xl bg-slate-200/90 rounded-xl" />
        <Skeleton className="h-4 sm:h-5 w-full max-w-xl bg-slate-200/75 rounded-lg" />
        <Skeleton className="h-4 sm:h-5 w-3/4 max-w-lg bg-slate-200/75 rounded-lg" />
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Skeleton className="h-11 w-48 rounded-xl bg-teal-200/70" />
          <Skeleton className="h-11 w-40 rounded-xl bg-slate-200/80" />
        </div>
      </div>
    </div>

    {/* Body Content: 4 Country Cards Skeleton + Visa Checklist Table/List Skeleton */}
    <CountryCardsSkeleton count={4} />
    <VisaChecklistSkeleton rows={5} />
  </div>
);

export default Skeleton;
