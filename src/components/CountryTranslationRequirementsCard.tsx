import React, { useState } from "react";
import {
  Languages,
  AlertTriangle,
  ShieldCheck,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Globe2,
  FileCheck2,
} from "lucide-react";
import {
  getCountryTranslationRule,
  FEATURED_COUNTRY_TRANSLATION_RULES,
  COUNTRY_TRANSLATION_MANDATORY_NOTE,
  buildTranslationWhatsAppUrl,
  CountryTranslationRule,
} from "../data/countryTranslationRules";
import { getWhatsAppUrl } from "../config/business";

interface CountryTranslationRequirementsCardProps {
  countrySlug: string;
  countryName: string;
  shortName?: string;
  onNavigate?: (path: string) => void;
}

export const CountryTranslationRequirementsCard: React.FC<
  CountryTranslationRequirementsCardProps
> = ({ countrySlug, countryName, shortName, onNavigate }) => {
  const rule = getCountryTranslationRule(countrySlug, countryName);
  const displayCountry = shortName || rule.shortName || countryName;
  const whatsappUrl = buildTranslationWhatsAppUrl(displayCountry);

  return (
    <section
      id="language-translation-requirements"
      aria-labelledby="translation-requirements-heading"
      className="my-8 rounded-2xl border-2 border-[#0A192F]/12 bg-gradient-to-br from-white via-[#F8FAFC] to-[#F0FDF9] p-6 sm:p-8 shadow-md relative overflow-hidden"
    >
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0A192F] via-[#00A88F] to-[#D97706]" />

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="flex-1">
          {/* Kicker & Badge */}
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0A192F] text-[#00A88F] text-xs font-bold uppercase tracking-wider">
              <Languages className="w-3.5 h-3.5" />
              Language &amp; Translation Requirements
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#00A88F]/12 text-[#007F6B] border border-[#00A88F]/25 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              {rule.certificationTypeBadge}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold">
              <Globe2 className="w-3.5 h-3.5 text-[#0A192F]" />
              Language: {rule.officialLanguage}
            </span>
          </div>

          {/* Mandatory Heading */}
          <h2
            id="translation-requirements-heading"
            className="text-2xl sm:text-3xl font-serif font-bold text-[#0A192F] tracking-tight mb-3"
          >
            Translation Requirements for {displayCountry}
          </h2>

          {/* Core Rule Highlight Box */}
          <div className="rounded-xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs mb-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#00A88F]/10 border border-[#00A88F]/25 flex items-center justify-center shrink-0 mt-0.5">
                <FileCheck2 className="w-5 h-5 text-[#00A88F]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Official Standard •{" "}
                  <span className="text-[#0A192F]">{rule.swornTerm}</span>
                </div>
                <p className="text-base sm:text-lg font-bold text-[#0A192F] leading-snug">
                  {rule.requirementRule}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {rule.authorityDetails}
                </p>
              </div>
            </div>
          </div>

          {/* Mandatory Rejection Warning Note */}
          <div className="rounded-xl bg-amber-50/90 border border-amber-300/80 p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm font-medium text-amber-950 leading-relaxed">
              <strong className="font-bold text-amber-900">Important: </strong>
              {COUNTRY_TRANSLATION_MANDATORY_NOTE}
            </p>
          </div>
        </div>

        {/* Right Column CTA Box */}
        <div className="lg:w-80 xl:w-96 shrink-0 rounded-xl bg-[#0A192F] text-white p-5 sm:p-6 flex flex-col justify-between border border-slate-800 shadow-lg">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00E5C3] mb-2">
              <CheckCircle2 className="w-4 h-4" />
              Authorized Desk Coordination
            </div>
            <h3 className="text-lg font-bold text-white leading-snug mb-2">
              {rule.swornTerm} Desk for {displayCountry}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
              Share a clear scan of your apostilled or attested document on
              WhatsApp. We verify whether your {displayCountry} visa category
              requires a sworn, embassy-legalized, or affidavit-certified
              translation before you pay.
            </p>
          </div>

          <div className="space-y-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#062112] font-bold text-sm shadow-md transition-all cursor-pointer text-center leading-snug"
            >
              <MessageCircle className="w-5 h-5 shrink-0 fill-current" />
              <span>
                Need a Sworn Translator for {displayCountry}? Chat with us.
              </span>
            </a>

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate("/services/document-translation")}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>View All Country Translation Rules</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

interface GlobalTranslationRequirementsGridProps {
  onNavigate?: (path: string) => void;
}

export const GlobalTranslationRequirementsGrid: React.FC<
  GlobalTranslationRequirementsGridProps
> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<
    "all" | "sworn-eu" | "gcc-arabic" | "english-affidavit"
  >("all");

  const filteredRules: CountryTranslationRule[] =
    activeFilter === "all"
      ? FEATURED_COUNTRY_TRANSLATION_RULES
      : FEATURED_COUNTRY_TRANSLATION_RULES.filter(
          (r) => r.category === activeFilter
        );

  return (
    <section
      id="country-translation-requirements-grid"
      className="py-16 bg-gradient-to-b from-slate-50 to-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0A192F] text-[#00E5C3] text-xs font-bold uppercase tracking-wider mb-3">
            <Languages className="w-3.5 h-3.5" />
            Sworn vs. Certified Translation Matrix
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0A192F] tracking-tight mb-3">
            Language &amp; Translation Requirements by Destination Country
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Every embassy and ministry enforces strict rules on who is legally
            permitted to translate your documents. Check whether your
            destination requires a court-appointed{" "}
            <strong className="text-[#0A192F]">
              Sworn Translator (Traducteur Assermenté, Beeidigter Übersetzer,
              Traduttore Giurato, Traductor Jurado)
            </strong>
            , an{" "}
            <strong className="text-[#0A192F]">
              Approved Arabic Legal Translator
            </strong>
            , or a{" "}
            <strong className="text-[#0A192F]">
              Certified Translation with Translator&apos;s Affidavit
            </strong>
            .
          </p>
        </div>

        {/* Mandatory Global Warning Banner */}
        <div className="mb-8 rounded-2xl bg-amber-50 border-2 border-amber-300/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start gap-3.5">
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-amber-950 uppercase tracking-wide mb-0.5">
                Critical Visa &amp; Embassy Compliance Rule
              </h3>
              <p className="text-sm text-amber-900 font-medium leading-relaxed">
                {COUNTRY_TRANSLATION_MANDATORY_NOTE}
              </p>
            </div>
          </div>
          <a
            href={getWhatsAppUrl(
              "Hi, I need a certified or sworn translation for my documents"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A192F] hover:bg-slate-800 text-white text-xs font-bold shrink-0 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            Verify Translator Requirement
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {[
            {
              id: "all",
              label: `All Key Destinations (${FEATURED_COUNTRY_TRANSLATION_RULES.length})`,
            },
            {
              id: "sworn-eu",
              label:
                "European Sworn Translators (France, Germany, Italy, Spain, Portugal, Poland, Greece)",
            },
            {
              id: "gcc-arabic",
              label: "GCC Approved Arabic Legal (UAE, Saudi, Qatar)",
            },
            {
              id: "english-affidavit",
              label: "English Certified + Affidavit (USA, UK, Australia)",
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setActiveFilter(
                  tab.id as
                    | "all"
                    | "sworn-eu"
                    | "gcc-arabic"
                    | "english-affidavit"
                )
              }
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                activeFilter === tab.id
                  ? "bg-[#0A192F] text-white border-[#0A192F] shadow-xs"
                  : "bg-white text-slate-700 border-slate-200 hover:border-[#00A88F]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Country Rules Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRules.map((item) => {
            const waUrl = buildTranslationWhatsAppUrl(item.shortName);
            return (
              <div
                key={item.countryKey}
                className="rounded-2xl bg-white border border-slate-200 hover:border-[#00A88F] shadow-xs hover:shadow-md transition-all p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-[#0A192F] text-xs font-bold">
                      <Globe2 className="w-3.5 h-3.5 text-[#00A88F]" />
                      {item.officialLanguage}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#00A88F]/10 text-[#007F6B] border border-[#00A88F]/20">
                      {item.certificationTypeBadge}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-[#0A192F] mb-1">
                    Translation Requirements for {item.shortName}
                  </h3>
                  <div className="text-xs font-bold text-[#007F6B] mb-3">
                    Official Designation: {item.swornTerm}
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 mb-3">
                    <p className="text-sm font-bold text-[#0A192F] leading-snug">
                      {item.requirementRule}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {item.authorityDetails}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#062112] font-bold text-xs shadow-xs transition-all cursor-pointer text-center"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0 fill-current" />
                    <span>
                      Need a Sworn Translator for {item.shortName}? Chat with
                      us.
                    </span>
                  </a>

                  {onNavigate && item.countryPageSlug && (
                    <a
                      href={`/countries/${item.countryPageSlug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/countries/${item.countryPageSlug}`);
                      }}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#0A192F] hover:text-[#00A88F] hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span>View {item.shortName} Attestation Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
