import React, { useState } from "react";
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  Clock,
  Landmark,
  ReceiptText,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { getWhatsAppUrl } from "../config/business";
import {
  FEE_TRANSPARENCY_ROWS,
  type FeeTransparencyRow,
} from "../data/pricingTransparency";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface FeeTransparencyMatrixProps {
  variant?: "full" | "compact";
  onNavigate?: (path: string) => void;
}

type CategoryFilter =
  | "All"
  | "Hague Apostille"
  | "Gulf Embassy & MOFA"
  | "Commercial & Special";

const CATEGORY_TABS: CategoryFilter[] = [
  "All",
  "Hague Apostille",
  "Gulf Embassy & MOFA",
  "Commercial & Special",
];

export const FeeTransparencyMatrix: React.FC<FeeTransparencyMatrixProps> = ({
  variant = "full",
  onNavigate,
}) => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const isCompact = variant === "compact";

  const visibleRows: FeeTransparencyRow[] = isCompact
    ? FEE_TRANSPARENCY_ROWS.filter((row) => row.featuredOnHome)
    : activeCategory === "All"
    ? FEE_TRANSPARENCY_ROWS
    : FEE_TRANSPARENCY_ROWS.filter((row) => row.category === activeCategory);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id={isCompact ? "fee-transparency" : "fee-transparency-matrix"}
      aria-labelledby="fee-matrix-heading"
      className={`${
        isCompact
          ? "py-10 sm:py-14 bg-slate-50 border-y border-slate-200"
          : "py-8 sm:py-12"
      } overflow-x-clip`}
    >
      <div
        className={`${
          isCompact ? "max-w-7xl" : "max-w-6xl"
        } mx-auto px-4 sm:px-6 lg:px-8`}
      >
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>4-Layer Fee Transparency Matrix · Updated 2026</span>
            </p>
            <h2
              id="fee-matrix-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight leading-tight"
            >
              {isCompact
                ? "Know Exactly Where Every Rupee Goes — Zero Hidden Fees"
                : "Official Government Fees vs. Fatima Global Coordination Fee"}
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              Unlike opaque lump-sum quotes, we separate statutory{" "}
              <strong className="text-[#0A192F]">Government fees</strong>,{" "}
              <strong className="text-[#0A192F]">University / HRD charges</strong>,{" "}
              <strong className="text-[#0A192F]">Embassy / MOFA levies</strong>, and{" "}
              <strong className="text-[#0A192F]">our flat service fee</strong> in writing before you dispatch any original certificate.
            </p>
          </div>

          {isCompact ? (
            <div className="flex flex-wrap items-center gap-2 self-start lg:self-end shrink-0">
              <a
                href="/apostille-attestation-cost-calculator"
                onClick={(e) =>
                  handleLinkClick(e, "/apostille-attestation-cost-calculator")
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0d625b] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <Calculator className="w-4 h-4 text-teal-100 shrink-0" aria-hidden="true" />
                <span>Cost &amp; Days Calculator</span>
              </a>
              <a
                href="/pricing"
                onClick={(e) => handleLinkClick(e, "/pricing")}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A192F] hover:bg-[#0B2545] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Full Fee Matrix</span>
                <ArrowRight className="w-4 h-4 text-teal-300 shrink-0" />
              </a>
            </div>
          ) : (
            <div
              role="tablist"
              aria-label="Filter fee matrix by legalization category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {CATEGORY_TABS.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer border ${
                      isSelected
                        ? "bg-[#0A192F] text-white border-[#0A192F]"
                        : "bg-white text-slate-700 border-slate-200 hover:border-[#0F766E] hover:text-[#0F766E]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 4-Layer Visual Legend Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-5">
          <div className="bg-white rounded-xl border border-slate-200 p-3.5 flex items-start gap-2.5 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-[#0A192F]/8 text-[#0A192F] flex items-center justify-center shrink-0 mt-0.5">
              <Landmark className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-[#0A192F] leading-snug">
                1. Government (MEA) Fee
              </p>
              <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                MEA Apostille ₹50 · MEA Normal ₹0 (+ ~₹84–90 center fee)
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-3.5 flex items-start gap-2.5 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-800 flex items-center justify-center shrink-0 mt-0.5">
              <Building2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-[#0A192F] leading-snug">
                2. University / HRD Fee
              </p>
              <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                Paid at actuals with university receipt (N/A on SDM route)
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-3.5 flex items-start gap-2.5 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
              <ReceiptText className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-[#0A192F] leading-snug">
                3. Embassy / MOFA Fee
              </p>
              <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                Official foreign mission fee (Not required for Hague nations)
              </p>
            </div>
          </div>

          <div className="bg-teal-50/80 rounded-xl border border-teal-200 p-3.5 flex items-start gap-2.5 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-[#0F766E] text-white flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-[#0A192F] leading-snug">
                4. Fatima Global Fee
              </p>
              <p className="text-[11px] text-[#0F766E] font-semibold leading-snug mt-0.5">
                Flat written coordination quote before pickup
              </p>
            </div>
          </div>
        </div>

        {/* Desktop & Tablet Responsive Table */}
        <div className="hidden md:block bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0A192F] text-white text-xs uppercase tracking-wider">
                  <th
                    scope="col"
                    className="py-3.5 px-4 font-bold w-[26%]"
                  >
                    Service / Route
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 font-bold w-[18%] border-l border-white/10"
                  >
                    Government Fee
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 font-bold w-[18%] border-l border-white/10"
                  >
                    University / HRD Verification Fee
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 font-bold w-[19%] border-l border-white/10"
                  >
                    Embassy / MOFA Fee
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 font-bold w-[19%] border-l border-teal-400/30 bg-[#0B2545] text-teal-200"
                  >
                    Fatima Global Service Fee
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-[13px]">
                {visibleRows.map((row, idx) => (
                  <tr
                    key={row.id}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/60"}
                  >
                    <th scope="row" className="py-4 px-4 align-top font-normal">
                      <div className="space-y-1">
                        {row.relatedHref ? (
                          <a
                            href={row.relatedHref}
                            onClick={(e) =>
                              handleLinkClick(e, row.relatedHref!)
                            }
                            className="font-extrabold text-[#0A192F] hover:text-[#0F766E] transition-colors leading-snug block"
                          >
                            {row.routeTitle}
                          </a>
                        ) : (
                          <p className="font-extrabold text-[#0A192F] leading-snug">
                            {row.routeTitle}
                          </p>
                        )}
                        <p className="text-[11.5px] text-slate-500 leading-relaxed">
                          {row.routeSubtitle}
                        </p>
                        <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 pt-0.5">
                          <Clock
                            className="w-3 h-3 text-[#0F766E] shrink-0"
                            aria-hidden="true"
                          />
                          <span>Est. {row.timeline}</span>
                        </p>
                      </div>
                    </th>

                    <td className="py-4 px-4 align-top border-l border-slate-200/70">
                      <p className="font-bold text-[#0A192F] leading-snug">
                        {row.governmentFee.headline}
                      </p>
                      <p className="text-[11.5px] text-slate-600 leading-relaxed mt-1">
                        {row.governmentFee.detail}
                      </p>
                    </td>

                    <td className="py-4 px-4 align-top border-l border-slate-200/70">
                      <p className="font-bold text-[#0A192F] leading-snug">
                        {row.universityHrdFee.headline}
                      </p>
                      <p className="text-[11.5px] text-slate-600 leading-relaxed mt-1">
                        {row.universityHrdFee.detail}
                      </p>
                    </td>

                    <td className="py-4 px-4 align-top border-l border-slate-200/70">
                      <p className="font-bold text-[#0A192F] leading-snug">
                        {row.embassyMofaFee.headline}
                      </p>
                      <p className="text-[11.5px] text-slate-600 leading-relaxed mt-1">
                        {row.embassyMofaFee.detail}
                      </p>
                    </td>

                    <td className="py-4 px-4 align-top border-l border-teal-200/70 bg-teal-50/40">
                      <p className="font-extrabold text-[#0F766E] leading-snug">
                        {row.serviceFee.headline}
                      </p>
                      <p className="text-[11.5px] text-slate-700 leading-relaxed mt-1">
                        {row.serviceFee.detail}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Stacked Cards (Zero horizontal table clipping on phones) */}
        <div className="md:hidden space-y-3.5">
          {visibleRows.map((row) => (
            <article
              key={row.id}
              className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden"
            >
              <div className="bg-[#0A192F] text-white px-4 py-3 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-extrabold leading-snug">
                    {row.routeTitle}
                  </h3>
                </div>
                <p className="text-[11.5px] text-slate-300 leading-snug">
                  {row.routeSubtitle}
                </p>
                <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-300 pt-0.5">
                  <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>Est. {row.timeline}</span>
                </p>
              </div>

              <dl className="divide-y divide-slate-100 text-xs">
                <div className="px-4 py-2.5 flex flex-col gap-0.5">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Government Fee
                  </dt>
                  <dd className="font-bold text-[#0A192F]">
                    {row.governmentFee.headline}
                  </dd>
                  <dd className="text-[11.5px] text-slate-600 leading-snug">
                    {row.governmentFee.detail}
                  </dd>
                </div>

                <div className="px-4 py-2.5 flex flex-col gap-0.5">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    University / HRD Verification Fee
                  </dt>
                  <dd className="font-bold text-[#0A192F]">
                    {row.universityHrdFee.headline}
                  </dd>
                  <dd className="text-[11.5px] text-slate-600 leading-snug">
                    {row.universityHrdFee.detail}
                  </dd>
                </div>

                <div className="px-4 py-2.5 flex flex-col gap-0.5">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Embassy / MOFA Fee
                  </dt>
                  <dd className="font-bold text-[#0A192F]">
                    {row.embassyMofaFee.headline}
                  </dd>
                  <dd className="text-[11.5px] text-slate-600 leading-snug">
                    {row.embassyMofaFee.detail}
                  </dd>
                </div>

                <div className="px-4 py-2.5 bg-teal-50/50 flex flex-col gap-0.5">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                    Fatima Global Service Fee
                  </dt>
                  <dd className="font-extrabold text-[#0F766E]">
                    {row.serviceFee.headline}
                  </dd>
                  <dd className="text-[11.5px] text-slate-700 leading-snug">
                    {row.serviceFee.detail}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        {/* Clear Statutory University & HRD Fee Clarification Note */}
        <div className="mt-4 rounded-xl bg-amber-50/75 border border-amber-200/90 px-4 py-3 text-xs text-slate-700 leading-relaxed flex items-start gap-2.5">
          <Building2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#0A192F]">About University &amp; State HRD Fees:</strong>{" "}
            Every Indian university and state board sets its own official verification fee (typically ₹500 – ₹3,500+, payable via Demand Draft, university portal, or e-Sanad). When State HRD is mandatory, you pay the university fee strictly at actuals with the official receipt—never marked up. When Delhi SDM is accepted by your destination country, State HRD is bypassed.
          </p>
        </div>

        {/* Transparent Trust Strip & Instant Quote Action */}
        <div className="mt-4 bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-0.5">
              <p className="text-xs sm:text-sm font-bold text-[#0A192F]">
                Want an exact itemized quote for your specific document &amp; country?
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Send a clear photo of your certificate on WhatsApp. Our Mayur Vihar Phase 1, New Delhi desk confirms exact government fees, university/HRD requirement, and total timeline in writing before you courier any original.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={getWhatsAppUrl(
                "Hello Fatima Global Attestation, I reviewed your Fee Transparency Matrix and would like an itemized quote (Government + HRD/Embassy + Service fee) for my document."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon
                aria-hidden="true"
                className="w-4 h-4 text-white shrink-0"
              />
              <span>Get Itemized WhatsApp Quote</span>
            </a>

            {isCompact && (
              <a
                href="/pricing"
                onClick={(e) => handleLinkClick(e, "/pricing")}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:border-[#0A192F] text-[#0A192F] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
              >
                <span>See All {FEE_TRANSPARENCY_ROWS.length} Routes</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
