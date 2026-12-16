import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ChevronRight,
  CheckCircle2,
  FileCheck2,
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
  Stamp,
  GraduationCap,
  FileText,
  Landmark,
  Info,
  ChevronDown,
  Search,
  Building2,
  Lightbulb,
  Phone,
  Globe2,
} from "lucide-react";
import {
  VISA_CHECKLIST_COUNTRIES,
  VISA_CHECKLIST_PAGES,
  VISA_COUNTRY_SEARCH_ALIASES,
  getRotatingPopularItems,
  getVisaCountryRouteLabel,
  type VisaChecklistData,
  type VisaTypeSlug,
} from "../data/visaChecklists";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { applyRouteSEO } from "../utils/seo";
import { useRouter } from "next/navigation";
import { usePersistedPageState } from "../utils/smartBackNavigation";
import {
  anchorElementAfterCollapse,
  dismissKeyboardAndScrollToResults,
} from "../utils/scrollAnchor";
import { FAQAccordion } from "./FAQAccordion";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { CountryFlag } from "./CountryFlag";
import { LiveActivityBadge } from "./LiveActivityBadge";
import { ServicePathwaySwitcher } from "./ServicePathwaySwitcher";
import { StickyPageTabs, type PageTabItem } from "./StickyPageTabs";
import { DocumentSafetyTrustSection } from "./DocumentSafetyTrustSection";
import { DirectWhatsAppConsultationBox } from "./DirectWhatsAppConsultationBox";
import { QuoteForm } from "./QuoteForm";
import { VisaCountryCombobox } from "./VisaCountryCombobox";
import {
  isBlockedDestinationQuery,
  BLOCKED_DESTINATION_MESSAGE,
} from "../utils/countryRestrictions";

interface VisaChecklistPageProps {
  checklist: VisaChecklistData;
  onNavigate: (path: string) => void;
}

const POPULAR_QUICK_LINKS: { label: string; slug: string; isoCode: string }[] = [
  { label: "Italy Student Visa", slug: "/visa-checklist/italy-student-visa", isoCode: "IT" },
  { label: "Germany Work Visa", slug: "/visa-checklist/germany-work-visa", isoCode: "DE" },
  { label: "UAE Work Visa", slug: "/visa-checklist/uae-work-visa", isoCode: "AE" },
  { label: "Saudi Work Visa", slug: "/visa-checklist/saudi-arabia-work-visa", isoCode: "SA" },
  { label: "UK Student Visa", slug: "/visa-checklist/uk-student-visa", isoCode: "GB" },
  { label: "Israel Work Visa (B/1)", slug: "/visa-checklist/israel-work-visa", isoCode: "IL" },
  { label: "Portugal Work Visa", slug: "/visa-checklist/portugal-work-visa", isoCode: "PT" },
  { label: "Canada Study Permit", slug: "/visa-checklist/canada-student-visa", isoCode: "CA" },
];

const VISA_PAGE_TABS: PageTabItem[] = [
  { id: "visa-checklist-cards-section", label: "1. Visa Checklist", icon: "services" },
  { id: "document-safety-section", label: "2. Document Safety", icon: "safety" },
  { id: "visa-human-tips-section", label: "3. VFS & Embassy Tips", icon: "process" },
  {
    id: "all-visa-directory-section",
    label: `4. All ${VISA_CHECKLIST_COUNTRIES.length} Countries`,
    icon: "finder",
  },
  { id: "visa-checklist-faq-section", label: "5. FAQs", icon: "faqs" },
];

export const VisaChecklistPage: React.FC<VisaChecklistPageProps> = React.memo(({
  checklist,
  onNavigate,
}) => {
  const router = useRouter(onNavigate);
  const [directorySearch, setDirectorySearch] = usePersistedPageState<string>(
    `visa_page_search_${checklist.slugParam}`,
    ""
  );
  const [directoryFilter, setDirectoryFilter] = usePersistedPageState<
    "all" | VisaTypeSlug
  >(`visa_page_filter_${checklist.slugParam}`, "all");
  const [showAllDirectory, setShowAllDirectory] =
    usePersistedPageState<boolean>(
      `visa_page_show_all_${checklist.slugParam}`,
      false
    );
  const directoryGridRef = useRef<HTMLDivElement | null>(null);

  // Sync static SEO metadata (Title, Meta Description, Canonical URL & JSON-LD) for this dedicated URL
  useEffect(() => {
    applyRouteSEO(checklist.slug);
  }, [checklist.slug]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    e.preventDefault();
    router.push(path);
  };

  const handleCountrySelect = (nextCountrySlug: string) => {
    const nextPath = `/visa-checklist/${nextCountrySlug}-${checklist.visaType}`;
    router.push(nextPath);
  };

  const handleVisaTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextVisaType = e.target.value as VisaTypeSlug;
    const nextPath = `/visa-checklist/${checklist.countrySlug}-${nextVisaType}`;
    router.push(nextPath);
  };

  const getCategoryIcon = (index: number) => {
    if (index === 0) {
      return <GraduationCap className="w-5 h-5 text-[#0F766E]" />;
    }
    if (index === 1) {
      return <FileText className="w-5 h-5 text-[#0F766E]" />;
    }
    return <Landmark className="w-5 h-5 text-amber-700" />;
  };

  const filteredDirectoryPages = useMemo(() => {
    const query = directorySearch.trim().toLowerCase();
    return VISA_CHECKLIST_PAGES.filter((item) => {
      if (directoryFilter !== "all" && item.visaType !== directoryFilter) {
        return false;
      }
      if (!query) return true;
      const aliases = VISA_COUNTRY_SEARCH_ALIASES[item.countrySlug] || [];
      return (
        item.countryName.toLowerCase().includes(query) ||
        item.countrySlug.toLowerCase().includes(query) ||
        item.visaSubtypeNote.toLowerCase().includes(query) ||
        item.visaTypeDisplay.toLowerCase().includes(query) ||
        item.isoCode.toLowerCase().includes(query) ||
        getVisaCountryRouteLabel(item.countrySlug, item.isHagueMember)
          .toLowerCase()
          .includes(query) ||
        aliases.some((alias) => alias.includes(query))
      );
    });
  }, [directorySearch, directoryFilter]);

  const visibleDirectoryPages = useMemo(() => {
    if (directorySearch.trim() !== "" || showAllDirectory) {
      return filteredDirectoryPages;
    }
    return getRotatingPopularItems(filteredDirectoryPages, 4, 28);
  }, [filteredDirectoryPages, directorySearch, showAllDirectory]);

  return (
    <div className="bg-slate-50 min-h-screen w-full max-w-full overflow-x-clip pb-16 sm:pb-14 text-left">
      {/* Cross-Navigation Service Pathway Switcher */}
      <ServicePathwaySwitcher
        currentPath="/visa-checklist"
        onNavigate={onNavigate}
        variant="light"
      />

      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 py-2.5">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
          >
            <Link
              href="/"
              onClick={() => onNavigate("/")}
              className="hover:text-[#0B2545] transition-colors shrink-0"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <Link
              href="/visa-checklist"
              onClick={() => onNavigate("/visa-checklist")}
              className="hover:text-[#0B2545] font-medium transition-colors shrink-0"
            >
              Visa Checklist
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              aria-current="page"
              className="text-[#0B2545] font-semibold shrink-0"
            >
              {checklist.countryName} {checklist.visaTypeDisplay} Checklist
            </span>
          </nav>

          <a
            href="/visa-checklist"
            onClick={(e) => handleLinkClick(e, "/visa-checklist")}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:text-[#0B2545] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span>
              View All {VISA_CHECKLIST_COUNTRIES.length} Countries ({VISA_CHECKLIST_PAGES.length} Visa Checklists)
            </span>
          </a>
        </div>
      </div>

      {/* 1. HERO SECTION (Dedicated Static Page per Country & Visa Type - Flat & Wide) */}
      <header className="bg-gradient-to-br from-[#0A192F] via-[#0B2545] to-[#0F3F49] text-white py-6 sm:py-9 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <CountryFlag
                isoCode={checklist.isoCode}
                countryName={checklist.countryName}
                size="md"
                className="!w-10 !h-7 rounded shadow-xs border border-white/20"
              />
              <span className="text-xs font-semibold tracking-wider uppercase text-teal-300">
                Visa Checklist · {checklist.visaSubtypeNote}
              </span>
            </div>

            <a
              href="/visa-checklist"
              onClick={(e) => handleLinkClick(e, "/visa-checklist")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-bold text-[#F3C969] transition-colors"
            >
              <Globe2 className="w-3.5 h-3.5 shrink-0" />
              <span>Browse All {VISA_CHECKLIST_COUNTRIES.length} Countries Directory</span>
            </a>
          </div>

          {/* Live Activity Badge (Country-Specific Visa Assistance without Student Numbers) */}
          <div>
            <LiveActivityBadge
              variant="dark"
              serviceType="visa-assistance"
              countryName={checklist.countryName}
              countrySlug={checklist.countrySlug}
              visaType={checklist.visaType}
              visaSubtypeNote={checklist.visaSubtypeNote}
              isApostilleMember={checklist.isHagueMember}
            />
          </div>

          <div className="space-y-3">
            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold font-display tracking-tight leading-tight text-white max-w-4xl">
              {checklist.h1}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-200 max-w-3xl leading-relaxed">
              {checklist.subtitle}
            </p>
          </div>

          {/* URL-Driven Country & Visa Type Dropdowns (Flat & Wide) */}
          <div className="bg-slate-900/90 border border-slate-700/90 rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 shadow-md space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Switch Country ({VISA_CHECKLIST_COUNTRIES.length} Countries) or Visa Category
              </span>
              <a
                href="/visa-checklist"
                onClick={(e) => handleLinkClick(e, "/visa-checklist")}
                className="text-xs font-bold text-teal-300 hover:text-white underline underline-offset-4 transition-colors"
              >
                Open Full {VISA_CHECKLIST_COUNTRIES.length}-Country Visa Checklist Hub →
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Dropdown 1: Searchable Select Country */}
              <div>
                <label
                  htmlFor="visa-checklist-country-select"
                  className="block text-xs font-semibold text-slate-300 mb-1.5"
                >
                  1. Select Country ({VISA_CHECKLIST_COUNTRIES.length} Countries Available)
                </label>
                <VisaCountryCombobox
                  id="visa-checklist-country-select"
                  value={checklist.countrySlug}
                  onChange={handleCountrySelect}
                  theme="dark"
                  ariaLabel={`Select Country (${VISA_CHECKLIST_COUNTRIES.length} Countries Available)`}
                />
              </div>

              {/* Dropdown 2: Select Visa Type */}
              <div>
                <label
                  htmlFor="visa-checklist-type-select"
                  className="block text-xs font-semibold text-slate-300 mb-1.5"
                >
                  2. Select Visa Type
                </label>
                <div className="relative">
                  <select
                    id="visa-checklist-type-select"
                    value={checklist.visaType}
                    onChange={handleVisaTypeChange}
                    className="w-full appearance-none rounded-xl bg-slate-950 border border-teal-500/50 hover:border-teal-400 focus:border-teal-300 text-white text-sm font-semibold px-3.5 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-teal-500/40 cursor-pointer"
                  >
                    <option value="student-visa">
                      Student Visa
                    </option>
                    <option value="work-visa">
                      Work Visa
                    </option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-teal-300 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Direct URL Links Between Student Visa & Work Visa for Current Country */}
            <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold text-slate-400">
                  Dedicated Pages for {checklist.countryName}:
                </span>
                <Link
                  href={`/visa-checklist/${checklist.countrySlug}-student-visa`}
                  onClick={() =>
                    router.push(
                      `/visa-checklist/${checklist.countrySlug}-student-visa`
                    )
                  }
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    checklist.visaType === "student-visa"
                      ? "bg-teal-600 text-white"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {checklist.countryName} Student Visa
                </Link>
                <Link
                  href={`/visa-checklist/${checklist.countrySlug}-work-visa`}
                  onClick={() =>
                    router.push(
                      `/visa-checklist/${checklist.countrySlug}-work-visa`
                    )
                  }
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    checklist.visaType === "work-visa"
                      ? "bg-teal-600 text-white"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {checklist.countryName} Work Visa
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={getWhatsAppUrl(checklist.ctaWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                  <span>Send Scan for Pre-Check</span>
                </a>
                <a
                  href={`tel:${BUSINESS_CONFIG.telPhone}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F3C969] shrink-0" />
                  <span>Talk to a Delhi Specialist</span>
                </a>
              </div>
            </div>

            {/* Popular Checklists Bar */}
            <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold text-slate-400 mr-1">
                Popular Checklists:
              </span>
              {POPULAR_QUICK_LINKS.map((q) => (
                <a
                  key={q.slug}
                  href={q.slug}
                  onClick={(e) => handleLinkClick(e, q.slug)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                    checklist.slug === q.slug
                      ? "bg-amber-400/20 text-amber-300 border-amber-400/50"
                      : "bg-slate-800/80 text-slate-300 border-slate-700 hover:border-teal-400 hover:text-white"
                  }`}
                >
                  <CountryFlag
                    isoCode={q.isoCode}
                    countryName={q.label}
                    size="sm"
                    className="!w-3.5 !h-2.5 rounded-xs shrink-0"
                  />
                  <span>{q.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Section Navigation Tabs */}
      <StickyPageTabs tabs={VISA_PAGE_TABS} />

      {/* Main Content Container (Expanded Width max-w-7xl & Compact Spacing) */}
      <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-7 sm:space-y-9">
        {/* 2. IMPORTANT INFO BOX (Dynamic per country - Flat & Wide) */}
        <section
          aria-labelledby="important-visa-rule-heading"
          className="bg-white rounded-2xl border border-teal-200 px-4 py-3.5 sm:px-6 sm:py-4.5 shadow-xs space-y-3.5"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0F766E] shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5" />
            </div>
            <div className="space-y-1 min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                Official VFS / Embassy Convention &amp; Legalization Summary
              </span>
              <h2
                id="important-visa-rule-heading"
                className="text-base sm:text-xl font-extrabold text-[#0B2545] font-display"
              >
                {checklist.importantInfoTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                {checklist.importantInfoText}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-0.5">
            {checklist.importantHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 space-y-0.5"
              >
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 block">
                  {item.label}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0B2545] block leading-snug">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-slate-900 text-slate-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-teal-400 shrink-0" />
              <span>
                <strong className="text-white">Official Visa Submission Channel in India:</strong>{" "}
                {checklist.submissionChannel}
              </span>
            </div>
            <span className="text-amber-300 font-semibold">
              {checklist.visaSubtypeNote}
            </span>
          </div>
        </section>

        {/* 3. THE CHECKLIST (Cards with "Apostille Required" badges & Service Call-to-Action - Flat & Wide) */}
        <section
          id="visa-checklist-cards-section"
          aria-labelledby="visa-checklist-cards-heading"
          className="space-y-4 scroll-mt-24"
        >
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] block">
              Document-by-Document Checklist &amp; Legalization Guide
            </span>
            <h2
              id="visa-checklist-cards-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#0B2545] font-display tracking-tight"
            >
              {checklist.countryName} {checklist.visaTypeDisplay} Checklist
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-4xl leading-relaxed">
              Below are the three core document groups required for your {checklist.countryName}{" "}
              {checklist.visaTypeDisplay.toLowerCase()} application, along with the exact authentication and translation services we provide at Fatima Global Attestation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {checklist.requirementCards.map((card, idx) => {
              const isTeal = card.badgeTone === "teal";
              return (
                <article
                  key={card.id}
                  className="bg-white rounded-2xl border border-slate-200/90 px-4 py-3.5 sm:px-5 sm:py-4 shadow-xs flex flex-col justify-between gap-3.5 w-full"
                >
                  <div className="space-y-2.5">
                    {/* Prominent Apostille / Attestation Badge */}
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold tracking-wide border shadow-2xs ${
                          isTeal
                            ? "bg-[#0F766E] text-white border-[#0F766E]"
                            : "bg-amber-100 text-amber-950 border-amber-300"
                        }`}
                      >
                        {isTeal ? (
                          <FileCheck2 className="w-3.5 h-3.5 text-teal-200 shrink-0" />
                        ) : (
                          <Stamp className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                        )}
                        <span>{card.badgeText}</span>
                      </span>
                    </div>

                    {/* Category Title */}
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                          isTeal
                            ? "bg-teal-50 border-teal-100"
                            : "bg-amber-50 border-amber-200"
                        }`}
                      >
                        {getCategoryIcon(idx)}
                      </div>
                      <div>
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                          0{idx + 1}. Document Group
                        </span>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#0B2545] font-display leading-snug">
                          {card.categoryTitle}
                        </h3>
                      </div>
                    </div>

                    {/* Core Documents Included */}
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 rounded-xl p-3 border border-slate-200/80 leading-relaxed">
                      {card.documentsText}
                    </p>

                    {/* Detailed Points */}
                    <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                      {card.helperPoints.map((pt, pointIdx) => (
                        <li key={pointIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* "We Provide This Service" Call-to-Action Footer */}
                  {card.weProvideService && (
                    <div className="pt-4 border-t border-slate-100 space-y-3">
                      <div className="rounded-xl bg-teal-50/70 border border-teal-200/80 p-3 space-y-1">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0F766E] block">
                          Service Provided by Fatima Global Attestation
                        </span>
                        <p className="text-xs text-slate-700 font-medium leading-snug">
                          {card.ourServiceSummary}
                        </p>
                      </div>

                      <div className="flex flex-col gap-2">
                        <a
                          href={getWhatsAppUrl(
                            `Hi, I need help with ${card.categoryTitle} (${card.badgeText}) for my ${checklist.countryName} ${checklist.visaTypeDisplay}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors shadow-2xs"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                          <span>{card.whatsappCtaLabel}</span>
                        </a>

                        <a
                          href={card.ourServiceLinkPath}
                          onClick={(e) =>
                            handleLinkClick(e, card.ourServiceLinkPath)
                          }
                          className="inline-flex items-center justify-center gap-1 text-xs font-bold text-[#0F766E] hover:text-[#0B2545] transition-colors py-1"
                        >
                          <span>{card.ourServiceLinkLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* 3B. PRACTICAL VFS / EMBASSY SUBMISSION TIPS (Human-First Guidance) */}
        <section
          id="visa-human-tips-section"
          aria-labelledby="visa-human-tips-heading"
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 scroll-mt-24"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0 mt-0.5">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] block">
                Practical Indian Applicant Guidance · Avoid Common VFS Queries
              </span>
              <h2
                id="visa-human-tips-heading"
                className="text-lg sm:text-2xl font-extrabold text-[#0B2545] font-display"
              >
                4 Important Things to Check Before Your {checklist.countryName}{" "}
                {checklist.visaTypeDisplay} Appointment
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
            {checklist.humanTips.map((tip, i) => (
              <div
                key={i}
                className="rounded-xl bg-slate-50/90 border border-slate-200/80 p-3 sm:p-4 flex flex-col justify-between gap-2"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start sm:items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#0B2545] text-white text-[10px] sm:text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                      {i + 1}
                    </span>
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#0B2545] leading-snug">
                      {tip.title}
                    </h3>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                    {tip.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3C. DOCUMENT SAFETY PROTOCOL + ZERO-RISK SENDING + RETURN DELIVERY CLARITY */}
        <div id="document-safety-section" className="scroll-mt-24">
          <DocumentSafetyTrustSection
            onNavigate={onNavigate}
            isEmbedded={true}
          />
        </div>

        {/* Related Services & All Country Visa Checklists Directory */}
        <section
          id="all-visa-directory-section"
          className="bg-white rounded-2xl border border-slate-200 px-4 py-4 sm:px-6 sm:py-5 shadow-xs space-y-5 scroll-mt-24"
        >
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] block">
              Our Services for {checklist.countryName} Applicants
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#0B2545] font-display">
              Apostille, Attestation &amp; Certified Translation Links
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {checklist.relatedServiceLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLinkClick(e, link.path)}
                className="group rounded-xl border border-slate-200 hover:border-[#0F766E] bg-slate-50/70 hover:bg-teal-50/30 p-4 transition-colors flex flex-col justify-between gap-2"
              >
                <div className="space-y-1">
                  <h3 className="text-xs sm:text-sm font-bold text-[#0B2545] group-hover:text-[#0F766E] transition-colors flex items-center justify-between gap-1.5">
                    <span>{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {link.description}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Searchable Directory of All Countries (Priority-Sorted, No Nested Mobile Scroll Trap) */}
          <div className="pt-6 border-t border-slate-200/80 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] block">
                  Complete Global Visa Checklist Directory ({VISA_CHECKLIST_COUNTRIES.length} Countries · {VISA_CHECKLIST_PAGES.length} Guides)
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0B2545] font-display">
                  Browse Student &amp; Work Visa Checklists for All Countries
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setDirectoryFilter("all")}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    directoryFilter === "all"
                      ? "bg-[#0B2545] text-white"
                      : "bg-slate-100 text-slate-600 hover:text-[#0B2545]"
                  }`}
                >
                  All ({VISA_CHECKLIST_PAGES.length})
                </button>
                <button
                  type="button"
                  onClick={() => setDirectoryFilter("student-visa")}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    directoryFilter === "student-visa"
                      ? "bg-[#0F766E] text-white"
                      : "bg-slate-100 text-slate-600 hover:text-[#0B2545]"
                  }`}
                >
                  Student Visas ({VISA_CHECKLIST_COUNTRIES.length})
                </button>
                <button
                  type="button"
                  onClick={() => setDirectoryFilter("work-visa")}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    directoryFilter === "work-visa"
                      ? "bg-[#0F766E] text-white"
                      : "bg-slate-100 text-slate-600 hover:text-[#0B2545]"
                  }`}
                >
                  Work Visas ({VISA_CHECKLIST_COUNTRIES.length})
                </button>
              </div>
            </div>

            {/* Search Input */}
            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                const input = e.currentTarget.querySelector(
                  'input[type="search"]'
                ) as HTMLInputElement | null;
                dismissKeyboardAndScrollToResults(
                  directoryGridRef.current,
                  input,
                  96
                );
              }}
              className="relative flex items-center rounded-xl bg-slate-50 border border-slate-200 focus-within:border-[#0F766E] focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-500/20 p-1 gap-1.5 transition-all"
            >
              <Search aria-hidden="true" className="w-4 h-4 text-slate-400 ml-2.5 shrink-0 pointer-events-none" />
              <input
                type="search"
                enterKeyHint="search"
                autoComplete="off"
                value={directorySearch}
                onChange={(e) => setDirectorySearch(e.target.value)}
                placeholder="Search country or visa (Italy, Germany, UAE...)"
                aria-label="Search country visa checklists"
                className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-slate-800 px-1 py-1.5 focus:outline-none"
              />
              <button
                type="submit"
                className="h-8 px-3 rounded-lg bg-[#0B2545] hover:bg-[#0F766E] text-white text-xs font-bold shrink-0 cursor-pointer transition-colors"
              >
                Search
              </button>
            </form>

            {visibleDirectoryPages.length > 0 ? (
              <div ref={directoryGridRef} className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 transition-all duration-300 ease-in-out scroll-mt-24">
                {visibleDirectoryPages.map((item) => {
                  const isActive = item.slug === checklist.slug;
                  return (
                    <a
                      key={item.slug}
                      href={item.slug}
                      onClick={(e) => handleLinkClick(e, item.slug)}
                      className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                        isActive
                          ? "bg-[#0B2545] text-white border-[#0B2545]"
                          : "bg-slate-50/80 text-slate-700 border-slate-200 hover:border-[#0F766E] hover:text-[#0F766E]"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <CountryFlag
                          isoCode={item.isoCode}
                          countryName={item.countryName}
                          size="sm"
                          className="!w-4 !h-3 rounded-xs shrink-0"
                        />
                        <span className="truncate">
                          {item.countryName}{" "}
                          {item.visaType === "student-visa" ? "Student Visa" : "Work Visa"}
                        </span>
                      </div>
                      <ArrowRight className="w-3 h-3 shrink-0 opacity-60" />
                    </a>
                  );
                })}
              </div>
            ) : (
              <div
                ref={directoryGridRef}
                role={isBlockedDestinationQuery(directorySearch) ? "alert" : "status"}
                className={`rounded-xl border p-6 text-center space-y-2.5 scroll-mt-24 ${
                  isBlockedDestinationQuery(directorySearch)
                    ? "bg-red-50/70 border-red-200 text-red-800"
                    : "bg-slate-50 border-slate-200 text-slate-600"
                }`}
              >
                <p className="text-xs sm:text-sm font-bold">
                  {isBlockedDestinationQuery(directorySearch)
                    ? BLOCKED_DESTINATION_MESSAGE
                    : `No country visa checklist matched "${directorySearch.trim()}".`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDirectorySearch("");
                    setDirectoryFilter("all");
                  }}
                  className="px-4 py-2 rounded-lg bg-white border border-slate-300 text-xs font-bold text-[#0B2545] hover:bg-slate-100 cursor-pointer"
                >
                  Reset Search
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {directorySearch.trim() === "" &&
                filteredDirectoryPages.length > 4 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      if (showAllDirectory) {
                        anchorElementAfterCollapse(e.currentTarget);
                      }
                      setShowAllDirectory((prev) => !prev);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold shadow-2xs transition-all duration-200 cursor-pointer"
                  >
                    <span>
                      {showAllDirectory
                        ? "Show 4 Popular Checklists (Hide List)"
                        : `See All ${filteredDirectoryPages.length} Country Checklists`}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#F3C969] transition-transform duration-300 ${
                        showAllDirectory ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}

              <a
                href="/visa-checklist"
                onClick={(e) => handleLinkClick(e, "/visa-checklist")}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:text-[#0B2545] transition-colors"
              >
                <span>Open Full Visa Checklist Directory Hub</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </section>

        {/* Direct WhatsApp Consultation Box + Quote Form */}
        <section className="space-y-8">
          <DirectWhatsAppConsultationBox
            subjectName={`${checklist.countryName} ${checklist.visaTypeDisplay}`}
            shortName={checklist.countryName}
            countryIsoCode={checklist.isoCode}
            routeBadge={getVisaCountryRouteLabel(
              checklist.countrySlug,
              checklist.isHagueMember
            )}
          />

          <QuoteForm
            initialServiceSlug={
              checklist.isHagueMember
                ? "/services/apostille"
                : "/services/embassy-legalization"
            }
            prefillDetails={{
              destinationCountry: checklist.countryName,
              purpose:
                checklist.visaType === "student-visa"
                  ? "Higher Education / University Admission"
                  : "Employment Visa / Work Permit",
            }}
            title={`Request Your ${checklist.countryName} ${checklist.visaTypeDisplay} Fee Breakdown`}
            subtitle={`Share your issuing state and document list for ${checklist.countryName}. Our New Delhi desk will reply within 30 minutes with the exact authentication route, fee, and timeline.`}
          />
        </section>

        {/* 5. FAQS (Accordion) */}
        <section
          id="visa-checklist-faq-section"
          aria-labelledby="visa-checklist-faq-heading"
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6 scroll-mt-24"
        >
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] block">
              Frequently Asked Questions
            </span>
            <h2
              id="visa-checklist-faq-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#0B2545] font-display tracking-tight"
            >
              {checklist.countryName} {checklist.visaTypeDisplay} FAQs
            </h2>
          </div>

          <FAQAccordion items={checklist.faqs} />
        </section>

        {/* 6. CTA SECTION */}
        <section
          aria-labelledby="visa-checklist-cta-heading"
          className="rounded-2xl bg-[#0B2545] text-white p-6 sm:p-10 border border-slate-800 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-300 block">
              Mayur Vihar Phase 1, New Delhi Office · Pan-India Courier Support
            </span>
            <h2
              id="visa-checklist-cta-heading"
              className="text-xl sm:text-3xl font-extrabold text-white font-display tracking-tight"
            >
              Need Help Preparing Your {checklist.countryName}{" "}
              {checklist.visaTypeDisplay} Documents?
            </h2>
            <p className="text-xs sm:text-sm text-amber-300 font-semibold leading-relaxed">
              We provide Apostille, Attestation, and Translation services for this visa.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Share your document list or scan on WhatsApp and our team will guide you on the exact authentication route and timeline.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href={getWhatsAppUrl(checklist.ctaWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold shadow-md transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
              <span>Get Exact Quote on WhatsApp</span>
            </a>

            <a
              href={`tel:${BUSINESS_CONFIG.telPhone}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-[#F3C969] shrink-0" />
              <span>Talk to a Delhi Specialist</span>
            </a>
          </div>
        </section>

        {/* 7. DISCLAIMER (Moved to bottom of page for clean UX & full transparency) */}
        <section aria-label="Official Visa Checklist Disclaimer">
          <div className="rounded-2xl bg-amber-50/90 border border-amber-300 p-5 sm:p-6 flex items-start gap-3.5 text-amber-950 shadow-2xs">
            <ShieldAlert className="w-5 h-5 sm:w-6 sm:h-6 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900 block">
                Important Advisory &amp; Private Agency Disclaimer
              </span>
              <p className="text-xs sm:text-sm leading-relaxed font-medium text-amber-950">
                {checklist.disclaimerText}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
});

VisaChecklistPage.displayName = "VisaChecklistPage";
export default VisaChecklistPage;

