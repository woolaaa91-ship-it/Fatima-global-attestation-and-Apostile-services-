import React from "react";
import { ArrowRight, CheckCircle2, Info, Phone } from "lucide-react";
import type { DedicatedSeoPageData } from "../data/dedicatedPages";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  PageLayout,
  ContentCard,
  OfficialLinksCard,
} from "./PageLayout";
import { FAQAccordion } from "./FAQAccordion";
import { StateHrdRouteSelector } from "./StateHrdRouteSelector";
import { StateHrdSpecimenShowcase } from "./StateHrdSpecimenShowcase";
import {
  RequiredDocumentsAndHolidayNotice,
  type ChecklistVariant,
} from "./RequiredDocumentsAndHolidayNotice";

interface DedicatedSeoPageProps {
  page: DedicatedSeoPageData;
  onNavigate: (path: string) => void;
}

const INDIVIDUAL_DOCUMENT_PAGE_SLUGS = new Set<string>([
  "/services/pcc-apostille",
  "/services/birth-certificate-apostille",
  "/services/marriage-certificate-apostille",
  "/services/single-status-certificate-apostille",
  "/services/power-of-attorney-apostille",
  "/services/death-certificate-apostille",
  "/services/experience-medical-certificate-apostille",
]);

export const DedicatedSeoPage: React.FC<DedicatedSeoPageProps> = ({
  page,
  onNavigate,
}) => {
  const isIndividualDocumentPage = INDIVIDUAL_DOCUMENT_PAGE_SLUGS.has(
    page.slug
  );
  const isStateHrdPage =
    page.slug === "/services/state-hrd-home-department-attestation";

  const scrollToForm = () => {
    const el = document.getElementById("page-enquiry-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      onNavigate("/contact-us");
    }
  };

  return (
    <PageLayout
      breadcrumbs={page.breadcrumbs}
      kicker={page.kicker}
      title={page.h1}
      intro={page.intro}
      whatsappMessage={page.whatsappMessage}
      primaryCtaText={page.ctaConfig?.primaryButtonText}
      sidebarCtaBadge={page.ctaConfig?.badge}
      sidebarCtaHeadline={page.ctaConfig?.headline}
      sidebarCtaDescription={page.ctaConfig?.description}
      sidebarCtaButtonText={page.ctaConfig?.primaryButtonText}
      consultationRouteBadge={page.ctaConfig?.routeBadge}
      targetKeywords={page.targetKeywords}
      quoteServiceSlug={page.slug}
      quoteTitle={`Enquire About ${page.h1}`}
      relatedLinks={page.relatedLinks}
      isIndividualDocumentPage={isIndividualDocumentPage}
      hideRepetitiveForms={isStateHrdPage}
      documentCtaName={page.h1}
      onNavigate={onNavigate}
    >
      {/* Intuitive Document + Issuing State -> WhatsApp Selection Flow on State HRD Page */}
      {isStateHrdPage && <StateHrdRouteSelector />}

      {/* Verified Maharashtra State HRD & Home Department (Mantralaya, Mumbai) Real Specimen */}
      {isStateHrdPage && <StateHrdSpecimenShowcase />}

      {/* Render Official Government / Authority Portals if present */}
      {page.officialLinks && page.officialLinks.length > 0 && (
        <OfficialLinksCard links={page.officialLinks} />
      )}

      {/* Render Structured Content Sections */}
      {page.sections.map((sec, idx) => (
        <ContentCard key={idx} title={sec.title} subtitle={sec.subtitle}>
          {sec.paragraphs &&
            sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {p}
              </p>
            ))}

          {sec.steps && sec.steps.length > 0 && (
            <div className="space-y-3 pt-1">
              {sec.steps.map((st) => (
                <div
                  key={st.stepNumber}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F3F4F6]/80 border border-slate-200/90"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#0A192F] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                    {st.stepNumber}
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-[#0A192F] font-display">
                      {st.heading}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {st.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {sec.comparisonTable && (
            <>
              <div className="md:hidden space-y-3 mt-2">
                {sec.comparisonTable.rows.map((row, rIdx) => (
                  <div
                    key={rIdx}
                    className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
                  >
                    <div className="bg-[#0A192F] text-white px-4 py-2.5 space-y-0.5">
                      {sec.comparisonTable?.headers[0] && (
                        <p className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
                          {sec.comparisonTable.headers[0]}
                        </p>
                      )}
                      <p className="text-xs sm:text-sm font-extrabold leading-snug">
                        {row[0]}
                      </p>
                    </div>
                    <div className="p-3.5 space-y-2.5 text-xs sm:text-sm divide-y divide-slate-100">
                      <div className="space-y-0.5">
                        {sec.comparisonTable?.headers[1] && (
                          <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                            {sec.comparisonTable.headers[1]}
                          </p>
                        )}
                        <p className="text-slate-700 leading-relaxed">{row[1]}</p>
                      </div>
                      <div className="pt-2.5 space-y-0.5">
                        {sec.comparisonTable?.headers[2] && (
                          <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                            {sec.comparisonTable.headers[2]}
                          </p>
                        )}
                        <p className="text-slate-600 leading-relaxed">{row[2]}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 mt-2">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#0A192F] text-white">
                      {sec.comparisonTable.headers.map((th, hIdx) => (
                        <th
                          key={hIdx}
                          className="py-3 px-3.5 font-bold border-b border-slate-800"
                        >
                          {th}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {sec.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/80">
                        <td className="py-3 px-3.5 font-bold text-[#0A192F] align-top">
                          {row[0]}
                        </td>
                        <td className="py-3 px-3.5 text-slate-700 align-top">
                          {row[1]}
                        </td>
                        <td className="py-3 px-3.5 text-slate-600 align-top">
                          {row[2]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {sec.bullets && sec.bullets.length > 0 && (
            <ul className="space-y-2.5 pt-1">
              {sec.bullets.map((bullet, bIdx) => (
                <li
                  key={bIdx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          {sec.highlightNote && (
            <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 text-xs sm:text-sm text-[#0A192F] space-y-1 mt-2">
              <div className="flex items-center gap-2 font-bold text-[#0F766E]">
                <Info className="w-4 h-4 shrink-0" />
                <span>{sec.highlightNote.title}</span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                {sec.highlightNote.body}
              </p>
            </div>
          )}
        </ContentCard>
      ))}

      {/* Service-Specific SEO Call-to-Action Card (Hidden on individual document pages & State HRD page which already has the dedicated Document + State selector CTA) */}
      {!isIndividualDocumentPage && !isStateHrdPage && page.ctaConfig && (
        <section
          aria-label={`${page.h1} Call to Action`}
          className="rounded-2xl bg-gradient-to-br from-[#0A192F] via-[#0E2442] to-[#0F5257] text-white p-5 sm:p-7 border border-teal-500/30 shadow-md space-y-4"
        >
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/15 border border-amber-300/30 px-2.5 py-1 rounded-full">
              {page.ctaConfig.badge}
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold font-display leading-snug text-white">
              {page.ctaConfig.headline}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {page.ctaConfig.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={getWhatsAppUrl(page.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
              <span>{page.ctaConfig.primaryButtonText}</span>
            </a>

            <button
              type="button"
              onClick={scrollToForm}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <span>Request Formal Quote</span>
              <ArrowRight className="w-3.5 h-3.5 text-teal-300 shrink-0" />
            </button>

            <a
              href={`tel:${BUSINESS_CONFIG.telPhone}`}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-xl bg-slate-900/50 hover:bg-slate-900 text-teal-200 border border-slate-700 text-xs font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{BUSINESS_CONFIG.displayPhone}</span>
            </a>
          </div>
        </section>
      )}

      {/* Standard Required Documents & MEA/Embassy Working-Days Holiday Notice */}
      <RequiredDocumentsAndHolidayNotice
        variant={
          (isStateHrdPage
            ? "educational"
            : isIndividualDocumentPage
            ? "personal"
            : "general") as ChecklistVariant
        }
        contextLabel={page.h1}
        onNavigate={onNavigate}
      />

      {/* Render Page FAQs */}
      <FAQAccordion
        title={`Frequently Asked Questions — ${page.h1}`}
        items={page.faqs}
      />
    </PageLayout>
  );
};
