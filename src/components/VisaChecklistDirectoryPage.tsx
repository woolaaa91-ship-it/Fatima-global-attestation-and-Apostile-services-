import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronRight,
  ChevronDown,
  Search,
  Stamp,
  Landmark,
  GraduationCap,
  Briefcase,
  ArrowRight,
  Phone,
  CheckCircle2,
  Globe2,
  FileCheck2,
  Languages,
  ShieldCheck,
} from "lucide-react";
import {
  VISA_CHECKLIST_COUNTRIES,
  VISA_CHECKLIST_PAGES,
  VISA_COUNTRY_SEARCH_ALIASES,
  getRotatingPopularItems,
  getVisaCountryRouteLabel,
  getVisaCountryRouteTone,
  type VisaTypeSlug,
} from "../data/visaChecklists";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { VISA_HUB_FAQS } from "../data/consultantFaqs";
import { applyRouteSEO } from "../utils/seo";
import { trackWhatsAppClick, trackPhoneClick } from "../utils/analytics";
import { usePersistedPageState } from "../utils/smartBackNavigation";
import { ResponsiveComparisonTable } from "./ResponsiveComparisonTable";
import {
  anchorElementAfterCollapse,
  dismissKeyboardAndScrollToResults,
} from "../utils/scrollAnchor";
import { CountryFlag } from "./CountryFlag";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { LiveActivityBadge } from "./LiveActivityBadge";
import { ServicePathwaySwitcher } from "./ServicePathwaySwitcher";
import { StickyPageTabs } from "./StickyPageTabs";
import { DirectWhatsAppConsultationBox } from "./DirectWhatsAppConsultationBox";
import { QuoteForm } from "./QuoteForm";
import { FAQAccordion, type FAQItem } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";
import { VisaCountryCombobox } from "./VisaCountryCombobox";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
} from "../utils/countryRestrictions";

interface VisaChecklistDirectoryPageProps {
  onNavigate: (path: string) => void;
}

const PRIORITY_COUNTRY_SLUGS: string[] = [
  "italy",
  "germany",
  "uae",
  "saudi-arabia",
  "uk",
  "usa",
  "canada",
  "australia",
  "portugal",
  "spain",
  "france",
  "poland",
  "israel",
  "qatar",
  "kuwait",
  "oman",
  "netherlands",
  "ireland",
  "malta",
  "lithuania",
  "austria",
  "belgium",
  "switzerland",
  "sweden",
  "denmark",
  "finland",
  "norway",
  "new-zealand",
  "japan",
  "south-korea",
  "singapore",
  "malaysia",
  "bahrain",
  "russia",
  "china",
  "vietnam",
];

const FEATURED_CHECKLIST_SLUGS: string[] = [
  "/visa-checklist/italy-student-visa",
  "/visa-checklist/germany-work-visa",
  "/visa-checklist/uae-work-visa",
  "/visa-checklist/saudi-arabia-work-visa",
  "/visa-checklist/portugal-work-visa",
  "/visa-checklist/germany-student-visa",
  "/visa-checklist/uk-student-visa",
  "/visa-checklist/israel-work-visa",
  "/visa-checklist/qatar-work-visa",
  "/visa-checklist/spain-student-visa",
  "/visa-checklist/poland-work-visa",
  "/visa-checklist/kuwait-work-visa",
];

export const VisaChecklistDirectoryPage: React.FC<
  VisaChecklistDirectoryPageProps
> = React.memo(({ onNavigate }) => {
  const router = useRouter(onNavigate);
  const [selectedCountrySlug, setSelectedCountrySlug] =
    usePersistedPageState<string>("visa_hub_selected_country", "italy");
  const [selectedVisaType, setSelectedVisaType] =
    usePersistedPageState<VisaTypeSlug>("visa_hub_selected_type", "student-visa");
  const [directorySearch, setDirectorySearch] = usePersistedPageState<string>(
    "visa_hub_directory_search",
    ""
  );
  const [directoryFilter, setDirectoryFilter] = usePersistedPageState<
    "all" | VisaTypeSlug | "hague" | "embassy"
  >("visa_hub_directory_filter", "all");

  useEffect(() => {
    applyRouteSEO("/visa-checklist");
  }, []);

  // Sort countries so priority destinations appear first in dropdown and directory
  const sortedCountries = useMemo(() => {
    return [...VISA_CHECKLIST_COUNTRIES].sort((a, b) => {
      const idxA = PRIORITY_COUNTRY_SLUGS.indexOf(a.countrySlug);
      const idxB = PRIORITY_COUNTRY_SLUGS.indexOf(b.countrySlug);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.countryName.localeCompare(b.countryName);
    });
  }, []);

  // Sort all 128 Visa Checklist pages with priority countries first
  const sortedChecklistPages = useMemo(() => {
    return [...VISA_CHECKLIST_PAGES].sort((a, b) => {
      const idxA = PRIORITY_COUNTRY_SLUGS.indexOf(a.countrySlug);
      const idxB = PRIORITY_COUNTRY_SLUGS.indexOf(b.countrySlug);
      if (idxA !== -1 && idxB !== -1) {
        if (idxA !== idxB) return idxA - idxB;
        return a.visaType === "student-visa" ? -1 : 1;
      }
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      const nameCmp = a.countryName.localeCompare(b.countryName);
      if (nameCmp !== 0) return nameCmp;
      return a.visaType === "student-visa" ? -1 : 1;
    });
  }, []);

  const selectedCountryMeta = useMemo(
    () =>
      VISA_CHECKLIST_COUNTRIES.find(
        (c) => c.countrySlug === selectedCountrySlug
      ) || VISA_CHECKLIST_COUNTRIES[0],
    [selectedCountrySlug]
  );

  const filteredDirectoryPages = useMemo(() => {
    const query = directorySearch.trim().toLowerCase();
    return sortedChecklistPages.filter((item) => {
      if (
        (directoryFilter === "student-visa" ||
          directoryFilter === "work-visa") &&
        item.visaType !== directoryFilter
      ) {
        return false;
      }
      if (directoryFilter === "hague" && !item.isHagueMember) {
        return false;
      }
      if (directoryFilter === "embassy" && item.isHagueMember) {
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
        item.importantInfoText.toLowerCase().includes(query) ||
        getVisaCountryRouteLabel(item.countrySlug, item.isHagueMember)
          .toLowerCase()
          .includes(query) ||
        aliases.some((alias) => alias.includes(query))
      );
    });
  }, [sortedChecklistPages, directorySearch, directoryFilter]);

  const [showAllDirectory, setShowAllDirectory] =
    usePersistedPageState<boolean>("visa_hub_show_all_directory", false);
  const [showAllFeatured, setShowAllFeatured] =
    usePersistedPageState<boolean>("visa_hub_show_all_featured", false);
  const directoryResultsRef = useRef<HTMLDivElement | null>(null);

  const visibleDirectoryPages = useMemo(() => {
    if (directorySearch.trim() !== "" || showAllDirectory) {
      return filteredDirectoryPages;
    }
    return getRotatingPopularItems(filteredDirectoryPages, 4, 28);
  }, [filteredDirectoryPages, directorySearch, showAllDirectory]);

  const featuredChecklists = useMemo(() => {
    return FEATURED_CHECKLIST_SLUGS.map((slug) =>
      VISA_CHECKLIST_PAGES.find((p) => p.slug === slug)
    ).filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, []);

  const visibleFeaturedChecklists = useMemo(() => {
    if (showAllFeatured) {
      return featuredChecklists;
    }
    return getRotatingPopularItems(featuredChecklists, 4, 12);
  }, [featuredChecklists, showAllFeatured]);

  const hagueCount = useMemo(
    () => VISA_CHECKLIST_PAGES.filter((p) => p.isHagueMember).length,
    []
  );
  const embassyCount = useMemo(
    () => VISA_CHECKLIST_PAGES.filter((p) => !p.isHagueMember).length,
    []
  );

  const handleOpenSelectedChecklist = () => {
    const targetPath = `/visa-checklist/${selectedCountrySlug}-${selectedVisaType}`;
    router.push(targetPath);
  };

  const handleCardNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPath: string
  ) => {
    e.preventDefault();
    router.push(targetPath);
  };

  return (
    <div className="bg-slate-50 min-h-screen w-full max-w-full overflow-x-clip pb-16 sm:pb-12 text-left">
      {/* Sleek Horizontal Service Navigation Bar */}
      <ServicePathwaySwitcher
        currentPath="/visa-checklist"
        onNavigate={onNavigate}
        variant="light"
      />

      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <nav
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
            aria-label="Breadcrumb"
          >
            <Link
              href="/"
              onClick={(e) => handleCardNavigation(e, "/")}
              className="hover:text-slate-900 transition-colors shrink-0"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              aria-current="page"
              className="text-slate-900 font-semibold shrink-0"
            >
              Visa Checklist Directory
            </span>
          </nav>
        </div>
      </div>

      {/* =====================================================================
          1. HERO SECTION (Matching the Authoritative Navy-Teal-Gold Country Hub)
         ===================================================================== */}
      <header className="bg-gradient-to-br from-[#0A192F] via-[#0B2545] to-[#0F3F49] text-white py-9 sm:py-13 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="max-w-5xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#D49B27]/55 text-[#F3C969] text-[11px] sm:text-xs font-bold uppercase tracking-wider">
              <Globe2 className="w-3.5 h-3.5 text-[#D49B27] shrink-0" />
              <span>
                Country-Wise Student &amp; Work Visa Checklist Directory ({VISA_CHECKLIST_COUNTRIES.length} Countries · {VISA_CHECKLIST_PAGES.length} Guides)
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif tracking-tight leading-tight">
              Student &amp; Work Visa Document Checklists by Destination Country
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-4xl">
              Compare official VFS and Embassy document checklists from India for{" "}
              <strong className="text-white">
                Student Visas (Study Permits, DOV/CIMEA, APS, Uni-Assist, Campus France)
              </strong>{" "}
              and{" "}
              <strong className="text-white">
                Overseas Work Visas (EU Blue Card, Opportunity Card, Skilled Worker, UAE/Saudi/Qatar/Kuwait Employment Permits)
              </strong>
              . Click any country below to open its dedicated checklist page with exact State HRD, Delhi SDM, MEA Hague Apostille, Embassy Legalization, and Certified Translation rules.
            </p>

            {/* Live Social Proof Activity Badge (Visa Assistance: 40–50 Students) */}
            <div>
              <LiveActivityBadge variant="dark" serviceType="visa-assistance" />
            </div>

            {/* 2 Route Comparison Cards inside Hero (Matching /countries design) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="p-4 sm:p-5 rounded-xl bg-white/10 border border-teal-400/35 backdrop-blur-xs space-y-1.5">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-teal-300">
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>1. Student Visa Document Legalization Route ({VISA_CHECKLIST_COUNTRIES.length} Countries)</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  For overseas university admissions in Italy (DOV/CIMEA), Germany (APS &amp; Uni-Assist), UK, USA, Canada, France, Spain, Australia, Kyrgyzstan/MBBS destinations &amp; more. Covers Degree/Diploma, Marksheets, Transcripts, Birth Certificate, and Bank Sponsorship legalization via State HRD or Delhi SDM + MEA Hague Apostille.
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-white/10 border border-[#D49B27]/45 backdrop-blur-xs space-y-1.5">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#F3C969]">
                  <Briefcase className="w-4 h-4 shrink-0" />
                  <span>2. Work &amp; Employment Visa Legalization Route ({VISA_CHECKLIST_COUNTRIES.length} Countries)</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  For work permits in UAE, Saudi Arabia (QVP), Qatar, Kuwait, Germany (Opportunity Card / EU Blue Card), Portugal, Poland, Israel (B/1) &amp; more. Covers Degree/Diploma, Police Clearance Certificate (PCC), Experience Letters, MEA Apostille, or Foreign Embassy + MOFA attestation.
                </p>
              </div>
            </div>

            {/* Instant Country + Visa Type Quick Jump Selector Box */}
            <div className="rounded-2xl bg-slate-900/90 border border-teal-400/35 p-4 sm:p-5 shadow-lg space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  Quick Jump: Open Dedicated Country Visa Checklist Page
                </span>
                <span className="text-[11px] text-teal-300 font-semibold">
                  {VISA_CHECKLIST_PAGES.length} Indexable Country × Visa URLs
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-5">
                  <label
                    htmlFor="hub-country-select"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    1. Choose Destination Country ({VISA_CHECKLIST_COUNTRIES.length} Countries)
                  </label>
                  <VisaCountryCombobox
                    id="hub-country-select"
                    value={selectedCountrySlug}
                    onChange={setSelectedCountrySlug}
                    countries={sortedCountries}
                    theme="dark"
                    ariaLabel={`Choose Destination Country (${VISA_CHECKLIST_COUNTRIES.length} Countries)`}
                  />
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="hub-visa-type-select"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    2. Choose Visa Category
                  </label>
                  <div className="relative">
                    <select
                      id="hub-visa-type-select"
                      value={selectedVisaType}
                      onChange={(e) =>
                        setSelectedVisaType(e.target.value as VisaTypeSlug)
                      }
                      className="w-full appearance-none rounded-xl bg-slate-950 border border-teal-500/50 hover:border-teal-400 focus:border-teal-300 text-white text-xs sm:text-sm font-bold px-3.5 py-3 pr-10 min-h-[46px] focus:outline-none focus:ring-2 focus:ring-teal-500/40 cursor-pointer"
                    >
                      <option value="student-visa">
                        Student Visa / Study Permit
                      </option>
                      <option value="work-visa">
                        Work Visa / Employment Permit
                      </option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-teal-300 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <button
                    type="button"
                    onClick={handleOpenSelectedChecklist}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#0F766E] to-[#0D9488] hover:from-[#0D9488] hover:to-[#14B8A6] text-white text-xs sm:text-sm font-extrabold shadow-md transition-all cursor-pointer"
                  >
                    <span>Open Checklist</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>

              {/* Instant Live Route Preview Strip (reduces uncertainty before clicking) */}
              {selectedCountryMeta && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-800/90 text-xs text-slate-300">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <CountryFlag
                      isoCode={selectedCountryMeta.isoCode}
                      countryName={selectedCountryMeta.countryName}
                      size="sm"
                      className="!w-4 !h-3 rounded-xs shrink-0"
                    />
                    <span className="font-bold text-white">
                      {selectedCountryMeta.countryName}:
                    </span>
                    <span className="text-teal-300 font-semibold">
                      {selectedCountryMeta.routeLabel}
                    </span>
                    <span className="text-slate-500 hidden sm:inline">•</span>
                    <span className="text-slate-300 truncate max-w-md">
                      {selectedVisaType === "student-visa"
                        ? selectedCountryMeta.studentVisaCode
                        : selectedCountryMeta.workVisaCode}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    Type city or code (e.g. Dubai, KSA, APS, MBBS) to filter
                  </span>
                </div>
              )}
            </div>

            {/* Hero Primary Action Buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl(
                  `Hello ${BUSINESS_CONFIG.shortName}, I want to send a scan of my documents for a Student/Work Visa checklist and attestation audit.`
                )}
                onClick={() =>
                  trackWhatsAppClick(
                    "/visa-checklist",
                    "Send Scan for Pre-Check"
                  )
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>Send Scan for Pre-Check</span>
              </a>

              <a
                href={`tel:${BUSINESS_CONFIG.telPhone}`}
                onClick={() =>
                  trackPhoneClick("/visa-checklist", BUSINESS_CONFIG.displayPhone)
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F3C969] shrink-0" />
                <span>Talk to a Delhi Specialist</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky On-Page Navigation Tabs (Document Safety is 2nd) */}
      <StickyPageTabs
        tabs={[
          {
            id: "all-visa-checklists",
            label: `All ${VISA_CHECKLIST_PAGES.length} Checklists`,
            icon: "finder",
          },
          {
            id: "document-safety-protocol",
            label: "Document Safety",
            icon: "safety",
          },
          {
            id: "featured-visa-guides",
            label: "Top Priority Visas",
            icon: "services",
          },
          {
            id: "student-vs-work-comparison",
            label: "Student vs. Work Route",
            icon: "process",
          },
          {
            id: "visa-hub-faqs",
            label: "FAQs & Quote",
            icon: "faqs",
          },
        ]}
      />

      {/* =====================================================================
          MAIN CONTENT CONTAINER
         ===================================================================== */}
      <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-11 space-y-10 sm:space-y-12">
        {/* ===================================================================
            SECTION 1: COMPLETE GLOBAL VISA CHECKLIST DIRECTORY (64 COUNTRIES · 128 GUIDES)
           =================================================================== */}
        <section
          id="all-visa-checklists"
          className="w-full bg-white rounded-2xl border border-slate-200 px-4 py-4 sm:px-7 sm:py-5 shadow-xs space-y-5 scroll-mt-28"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="space-y-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#0F766E] block">
                Complete Global Visa Checklist Directory ({VISA_CHECKLIST_COUNTRIES.length} Countries · {VISA_CHECKLIST_PAGES.length} Guides)
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold text-[#0B2545] font-display tracking-tight">
                Browse Student &amp; Work Visa Checklists for All Countries
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
                Click on any country card below (for example,{" "}
                <strong className="text-[#0B2545]">Italy Student Visa</strong>,{" "}
                <strong className="text-[#0B2545]">Germany Work Visa</strong>,{" "}
                <strong className="text-[#0B2545]">UAE Work Visa</strong>, or{" "}
                <strong className="text-[#0B2545]">Portugal Work Visa</strong>)
                to open its dedicated URL with complete document requirements.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setDirectoryFilter("all")}
                className={`px-3.5 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
                  directoryFilter === "all"
                    ? "bg-[#0B2545] text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                All ({VISA_CHECKLIST_PAGES.length})
              </button>
              <button
                type="button"
                onClick={() => setDirectoryFilter("student-visa")}
                className={`px-3.5 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
                  directoryFilter === "student-visa"
                    ? "bg-[#0F766E] text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Student Visas ({VISA_CHECKLIST_COUNTRIES.length})
              </button>
              <button
                type="button"
                onClick={() => setDirectoryFilter("work-visa")}
                className={`px-3.5 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
                  directoryFilter === "work-visa"
                    ? "bg-[#0F766E] text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Work Visas ({VISA_CHECKLIST_COUNTRIES.length})
              </button>
              <button
                type="button"
                onClick={() => setDirectoryFilter("hague")}
                className={`px-3.5 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
                  directoryFilter === "hague"
                    ? "bg-teal-800 text-white shadow-xs"
                    : "bg-teal-50 text-teal-900 border border-teal-200 hover:bg-teal-100"
                }`}
              >
                Hague Apostille ({hagueCount})
              </button>
              <button
                type="button"
                onClick={() => setDirectoryFilter("embassy")}
                className={`px-3.5 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
                  directoryFilter === "embassy"
                    ? "bg-amber-700 text-white shadow-xs"
                    : "bg-amber-50 text-amber-950 border border-amber-200 hover:bg-amber-100"
                }`}
              >
                Embassy &amp; MOFA ({embassyCount})
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              const input = e.currentTarget.querySelector(
                'input[type="search"]'
              ) as HTMLInputElement | null;
              dismissKeyboardAndScrollToResults(
                directoryResultsRef.current,
                input,
                96
              );
            }}
            className="relative flex items-center rounded-xl bg-slate-50 border border-slate-200 focus-within:border-[#0F766E] focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-500/20 p-1.5 gap-1.5 transition-all"
          >
            <Search aria-hidden="true" className="w-4 h-4 text-slate-400 ml-2.5 shrink-0 pointer-events-none" />
            <input
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              value={directorySearch}
              onChange={(e) => setDirectorySearch(e.target.value)}
              placeholder="Search country or visa (Italy Student, UAE Work...)"
              aria-label="Search country visa checklists"
              className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-slate-800 px-1 py-2 focus:outline-none"
            />
            <button
              type="submit"
              className="h-9 px-3 sm:px-4 rounded-lg bg-[#0B2545] hover:bg-[#0F766E] text-white text-xs font-bold shrink-0 cursor-pointer transition-colors"
            >
              Search
            </button>
          </form>

          {/* Country + Visa Cards Grid (4 Rotating Popular by Default in Matching Grid, Smoothly Expands on "See All") */}
          <div ref={directoryResultsRef} className="scroll-mt-24">
          {filteredDirectoryPages.length > 0 ? (
            <div className="space-y-4">
              <ul className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 transition-all duration-300 ease-in-out list-none m-0 p-0">
                {visibleDirectoryPages.map((item) => (
                  <li key={item.slug} className="flex min-w-0">
                    <Link
                      href={item.slug}
                      onClick={(e) => handleCardNavigation(e, item.slug)}
                      feedbackVariant="card"
                      className="group flex flex-col justify-between gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-white hover:bg-teal-50/40 active:bg-gray-50 border border-slate-200/90 hover:border-[#0F766E] shadow-2xs hover:shadow-md active:scale-[0.98] transition-all duration-150 w-full"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <CountryFlag
                            isoCode={item.isoCode}
                            countryName={item.countryName}
                            size="sm"
                            className="!w-7 !h-5 sm:!w-8 sm:!h-5.5 rounded-xs shrink-0 border border-slate-200"
                          />
                          <span className="text-xs sm:text-sm font-extrabold text-[#0B2545] group-hover:text-[#0F766E] truncate">
                            {item.countryName}{" "}
                            {item.visaType === "student-visa"
                              ? "Student Visa"
                              : "Work Visa"}
                          </span>
                        </div>
                        <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0F766E] group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5" />
                      </div>

                      <div className="flex items-center justify-between gap-1.5 pt-1 border-t border-slate-100">
                        <span
                          className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded text-[9.5px] sm:text-[10px] font-bold ${
                            getVisaCountryRouteTone(
                              item.countrySlug,
                              item.isHagueMember
                            ) === "teal"
                              ? "bg-teal-50 text-teal-900 border border-teal-200/80"
                              : getVisaCountryRouteTone(
                                  item.countrySlug,
                                  item.isHagueMember
                                ) === "navy"
                              ? "bg-slate-100 text-[#0B2545] border border-slate-300/80"
                              : "bg-amber-50 text-amber-950 border border-amber-200/80"
                          }`}
                        >
                          {item.isHagueMember ? (
                            <Stamp aria-hidden="true" className="w-2.5 h-2.5 text-teal-700 shrink-0" />
                          ) : (
                            <Landmark aria-hidden="true" className="w-2.5 h-2.5 text-amber-700 shrink-0" />
                          )}
                          <span className="truncate">
                            {getVisaCountryRouteLabel(
                              item.countrySlug,
                              item.isHagueMember
                            )}
                          </span>
                        </span>

                        <span className="hidden sm:inline text-[10px] font-semibold text-slate-500 truncate">
                          {item.visaType === "student-visa"
                            ? "Study Guide"
                            : "Work Guide"}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>

              {directorySearch.trim() === "" &&
                filteredDirectoryPages.length > 4 && (
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
                    <span className="text-xs text-slate-500 font-medium">
                      Showing{" "}
                      <strong className="text-[#0B2545]">
                        {visibleDirectoryPages.length}
                      </strong>{" "}
                      of{" "}
                      <strong className="text-[#0B2545]">
                        {filteredDirectoryPages.length}
                      </strong>{" "}
                      popular country visa checklists
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        if (showAllDirectory) {
                          anchorElementAfterCollapse(e.currentTarget);
                        }
                        setShowAllDirectory((prev) => !prev);
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold shadow-xs transition-all duration-200 cursor-pointer"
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
                  </div>
                )}
            </div>
          ) : (
            <div className="p-6 sm:p-8 text-center rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <p className="text-sm font-bold text-[#0B2545]">
                {isBlockedDestinationQuery(directorySearch)
                  ? BLOCKED_DESTINATION_MESSAGE
                  : `No matching country or visa checklist found for “${directorySearch}”.`}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {!isBlockedDestinationQuery(directorySearch) && (
                  <a
                    href={getWhatsAppUrl(
                      directorySearch.trim()
                        ? `Hello ${BUSINESS_CONFIG.shortName},\n\nI am looking for visa document attestation requirements for "${directorySearch.trim()}".\n\nPlease share the required checklist and process.\n\nThank you.`
                        : `Hello ${BUSINESS_CONFIG.shortName},\n\nI need visa document checklist guidance. Please assist.\n\nThank you.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold shadow-2xs transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>Ask on WhatsApp</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setDirectorySearch("");
                    setDirectoryFilter("all");
                  }}
                  className="px-4 py-2 rounded-lg bg-[#0B2545] text-white text-xs font-bold cursor-pointer"
                >
                  Show All {VISA_CHECKLIST_PAGES.length} Visa Checklists
                </button>
              </div>
            </div>
          )}
          </div>
        </section>

        {/* ===================================================================
            SECTION 2: TOP HIGH-DEMAND STUDENT & WORK VISA CHECKLISTS
           =================================================================== */}
        <section
          id="featured-visa-guides"
          className="space-y-5 scroll-mt-28"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#0F766E] block">
                Most Requested by Indian Applicants
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold text-[#0B2545] font-display tracking-tight">
                Featured Country Visa Checklists &amp; Legalization Routes
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              Click any guide to view VFS document groups &amp; translation rules
            </span>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 transition-all duration-300 ease-in-out list-none m-0 p-0">
            {visibleFeaturedChecklists.map((guide) => (
              <li key={guide.slug} className="flex min-w-0">
                <Link
                  href={guide.slug}
                  onClick={(e) => handleCardNavigation(e, guide.slug)}
                  feedbackVariant="card"
                  className="group bg-white hover:bg-teal-50/20 active:bg-gray-50 rounded-xl border border-slate-200/90 hover:border-[#0F766E] px-3.5 py-2.5 sm:px-5 sm:py-3 shadow-2xs hover:shadow-md active:scale-[0.98] transition-all duration-150 flex flex-col justify-between gap-2 w-full"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start sm:items-center justify-between gap-1.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <CountryFlag
                          isoCode={guide.isoCode}
                          countryName={guide.countryName}
                          size="md"
                          className="!w-8 !h-5.5 sm:!w-10 sm:!h-7 rounded shadow-2xs border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-[#0F766E] block truncate">
                            {guide.visaTypeDisplay}
                          </span>
                          <h3 className="text-xs sm:text-[15.5px] font-extrabold text-[#0B2545] group-hover:text-[#0F766E] font-display leading-tight">
                            {guide.countryName} {guide.visaTypeDisplay}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${
                          getVisaCountryRouteTone(
                            guide.countrySlug,
                            guide.isHagueMember
                          ) === "teal"
                            ? "bg-teal-50 text-teal-900 border border-teal-200"
                            : getVisaCountryRouteTone(
                                guide.countrySlug,
                                guide.isHagueMember
                              ) === "navy"
                            ? "bg-slate-100 text-[#0B2545] border border-slate-300"
                            : "bg-amber-50 text-amber-950 border border-amber-200"
                        }`}
                      >
                        {getVisaCountryRouteLabel(
                          guide.countrySlug,
                          guide.isHagueMember
                        )}
                      </span>
                    </div>

                    <p className="text-[10.5px] sm:text-xs text-slate-600 leading-snug line-clamp-1 sm:line-clamp-2">
                      {guide.importantInfoText}
                    </p>
                  </div>

                  <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between">
                    <span className="inline-flex items-center justify-center gap-1.5 px-3 py-0.5 sm:px-4 sm:py-0.5 rounded-md bg-[#0A192F] group-hover:bg-[#0F766E] text-white text-[9.5px] sm:text-[10.5px] font-semibold transition-colors">
                      <span className="truncate">Open Checklist</span>
                      <ArrowRight aria-hidden="true" className="w-2.5 h-2.5 text-[#F3C969] group-hover:text-white shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={(e) => {
                if (showAllFeatured) {
                  anchorElementAfterCollapse(e.currentTarget);
                }
                setShowAllFeatured((prev) => !prev);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-teal-50 text-[#0B2545] border border-slate-300 hover:border-[#0F766E] text-xs sm:text-sm font-bold shadow-2xs transition-all duration-200 cursor-pointer"
            >
              <span>
                {showAllFeatured
                  ? "Show 4 Popular Featured Guides"
                  : `See All ${featuredChecklists.length} Featured Visa Checklists`}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#0F766E] transition-transform duration-300 ${
                  showAllFeatured ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </section>

        {/* ===================================================================
            SECTION 3: STUDENT VISA VS. WORK VISA AUTHENTICATION MATRIX (SEO)
           =================================================================== */}
        <section
          id="student-vs-work-comparison"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-6 scroll-mt-28"
        >
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0F766E] block">
              Official Indian Document Authentication Matrix
            </span>
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#0B2545] font-display tracking-tight">
              Which Visa Documents Need Apostille, HRD, Embassy Attestation &amp; Translation?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
              Before booking your VFS Global or Embassy appointment, verify the required authentication chain for your specific document category:
            </p>
          </div>

          <ResponsiveComparisonTable
            caption="Official Indian document authentication matrix by visa document category"
            columns={[
              { header: "Document Category" },
              { header: "Hague Countries (Italy, Austria, UK, Portugal, Spain, Oman, Bahrain)" },
              { header: "Embassy & Special Routes (UAE, Saudi Arabia, Qatar, Kuwait, China; Germany APS/Consular)" },
              { header: "Certified Translation Rule" },
            ]}
            rows={[
              {
                id: "edu-visa",
                title: "Degree, Diploma & Marksheets (Student & Work Visas)",
                mobileSummary: "State HRD / SDM → MEA Apostille or Embassy + MOFA",
                cells: [
                  {
                    content: (
                      <>
                        State HRD (mandatory for Italy DOV &amp; select EU universities) OR Delhi SDM →{" "}
                        <strong className="text-[#0F766E]">MEA Hague Apostille Sticker</strong>
                      </>
                    ),
                  },
                  {
                    content: (
                      <>
                        State HRD / Delhi SDM → MEA Normal Attestation →{" "}
                        <strong className="text-amber-900">Embassy Legalization in New Delhi → Destination MOFA</strong>
                      </>
                    ),
                  },
                  {
                    content:
                      "Italian, German, Spanish, French, or Arabic translation after Apostille/MEA stamp",
                  },
                ],
              },
              {
                id: "pcc-visa",
                title: "Police Clearance Certificate (PCC) for Work & Long-Stay Visas",
                mobileSummary: "RPO / SDM → MEA Apostille or Embassy (90–180 days)",
                cells: [
                  {
                    content: (
                      <>
                        Delhi SDM / RPO Verification →{" "}
                        <strong className="text-[#0F766E]">MEA Hague Apostille Sticker</strong>{" "}
                        (Valid 90–180 days)
                      </>
                    ),
                  },
                  {
                    content: (
                      <>
                        Delhi SDM → MEA Attestation →{" "}
                        <strong className="text-amber-900">Foreign Embassy Attestation</strong>
                      </>
                    ),
                  },
                  {
                    content:
                      "Required for Portugal, Spain, Italy, Germany & Gulf work permits",
                  },
                ],
              },
              {
                id: "civil-visa",
                title: "Birth, Marriage & Single Status Certificates (Family / Dependent / Study)",
                mobileSummary: "Notary + SDM / Home Dept → MEA Apostille or MOFA",
                cells: [
                  {
                    content: (
                      <>
                        Notary + Delhi SDM (or State Home Dept) →{" "}
                        <strong className="text-[#0F766E]">MEA Hague Apostille Sticker</strong>
                      </>
                    ),
                  },
                  {
                    content: (
                      <>
                        Notary + SDM / Home Dept → MEA →{" "}
                        <strong className="text-amber-900">Embassy Stamp → Destination MOFA</strong>
                      </>
                    ),
                  },
                  {
                    content:
                      "Hindi/Regional certificates must be translated into English first, plus target language",
                  },
                ],
              },
              {
                id: "exp-visa",
                title: "Experience Certificates, Sponsorship Affidavits & Bank Statements",
                mobileSummary: "Notary + Delhi SDM → MEA Apostille or Embassy",
                cells: [
                  {
                    content: (
                      <>
                        Notary + Delhi SDM →{" "}
                        <strong className="text-[#0F766E]">MEA Hague Apostille Sticker</strong>
                      </>
                    ),
                  },
                  {
                    content: (
                      <>
                        Notary + SDM → MEA →{" "}
                        <strong className="text-amber-900">Embassy Attestation</strong>
                      </>
                    ),
                  },
                  {
                    content:
                      "Translated into destination embassy language where required (e.g. Italy DOV financial docs)",
                  },
                ],
              },
            ]}
          />

          {/* Direct Links to Core Services */}
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 list-none m-0 p-0">
            <li className="flex min-w-0">
              <Link
                href="/services/apostille"
                onClick={(e) => handleCardNavigation(e, "/services/apostille")}
                className="w-full p-4 rounded-xl bg-teal-50/70 hover:bg-teal-100/70 border border-teal-200 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileCheck2 aria-hidden="true" className="w-5 h-5 text-[#0F766E] shrink-0" />
                  <div className="min-w-0">
                    <span className="text-xs sm:text-sm font-extrabold text-[#0B2545] block leading-snug">
                      MEA Apostille Services
                    </span>
                    <span className="text-[11px] text-slate-600 block leading-snug">
                      2–3 Days SDM &amp; State HRD Routes
                    </span>
                  </div>
                </div>
                <ArrowRight aria-hidden="true" className="w-4 h-4 text-[#0F766E] shrink-0" />
              </Link>
            </li>

            <li className="flex min-w-0">
              <Link
                href="/services/embassy-legalization"
                onClick={(e) =>
                  handleCardNavigation(e, "/services/embassy-legalization")
                }
                className="w-full p-4 rounded-xl bg-amber-50/70 hover:bg-amber-100/70 border border-amber-200 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Landmark aria-hidden="true" className="w-5 h-5 text-amber-800 shrink-0" />
                  <div className="min-w-0">
                    <span className="text-xs sm:text-sm font-extrabold text-[#0B2545] block leading-snug">
                      Embassy &amp; MOFA Attestation
                    </span>
                    <span className="text-[11px] text-slate-600 block leading-snug">
                      UAE, Qatar, Kuwait, Saudi &amp; China
                    </span>
                  </div>
                </div>
                <ArrowRight aria-hidden="true" className="w-4 h-4 text-amber-800 shrink-0" />
              </Link>
            </li>

            <li className="flex min-w-0">
              <Link
                href="/services/document-translation"
                onClick={(e) =>
                  handleCardNavigation(e, "/services/document-translation")
                }
                className="w-full p-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-300 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Languages aria-hidden="true" className="w-5 h-5 text-[#0B2545] shrink-0" />
                  <div className="min-w-0">
                    <span className="text-xs sm:text-sm font-extrabold text-[#0B2545] block leading-snug">
                      Certified Visa Translation
                    </span>
                    <span className="text-[11px] text-slate-600 block leading-snug">
                      Italian, German, Spanish, Greek, Arabic &amp; 27 Languages
                    </span>
                  </div>
                </div>
                <ArrowRight aria-hidden="true" className="w-4 h-4 text-[#0B2545] shrink-0" />
              </Link>
            </li>
          </ul>
        </section>

        {/* ===================================================================
            SECTION 4: ALL-IN-ONE PRE-VISA CHECKLIST & DOCUMENT PREPARATION HUB
           =================================================================== */}
        <section
          id="document-safety-protocol"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-8 scroll-mt-28"
        >
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0F766E] text-xs font-extrabold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>One-Place Visa Checklist &amp; Pre-Visa Authentication Hub</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#0B2545] font-display tracking-tight">
              We Do Not Issue Visas — We Prepare &amp; Legalize Your Complete Checklist in One Place
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Applicants often lose weeks searching scattered VFS PDFs and embassy portals. Our hub brings all{" "}
              <strong className="text-[#0B2545]">{VISA_CHECKLIST_COUNTRIES.length} countries&apos; Student &amp; Work Visa checklists into one place</strong>{" "}
              and completes the mandatory Indian pre-visa authentication (MEA Apostille, State HRD/SDM, Foreign Embassy Attestation &amp; Certified Translation) so your file is 100% ready before your VFS appointment.
            </p>
          </div>

          {/* Grid 1: What Our All-in-One Checklist & Pre-Visa Hub Provides */}
          <div className="space-y-3.5">
            <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#0F766E]">
              1. Why Use Our One-Stop Pre-Visa Checklist &amp; Legalization Desk
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-4 space-y-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#0B2545] text-[#F3C969] text-xs font-extrabold">
                  01
                </span>
                <h4 className="text-sm font-extrabold text-[#0B2545] font-display">
                  {VISA_CHECKLIST_COUNTRIES.length} Country Checklists in One Place
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Structured Academic, Employment, PCC, Financial, and Civil document checklists for Student &amp; Work Visas without confusing embassy jargon.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-4 space-y-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#0B2545] text-[#F3C969] text-xs font-extrabold">
                  02
                </span>
                <h4 className="text-sm font-extrabold text-[#0B2545] font-display">
                  MEA Apostille &amp; State HRD / SDM
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Complete Hague Convention QR Apostille stickers, State HRD verification (for Italy DOV, Saudi/Qatar degrees, EU), and fast-track Delhi SDM routing.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-4 space-y-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#0B2545] text-[#F3C969] text-xs font-extrabold">
                  03
                </span>
                <h4 className="text-sm font-extrabold text-[#0B2545] font-display">
                  Embassy &amp; MOFA Legalization
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct submission to Foreign Embassies in New Delhi for Non-Hague &amp; Embassy-Required work &amp; study destinations (UAE, Saudi Arabia, Qatar, Kuwait, China, Thailand, Malaysia).
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-4 space-y-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#0B2545] text-[#F3C969] text-xs font-extrabold">
                  04
                </span>
                <h4 className="text-sm font-extrabold text-[#0B2545] font-display">
                  Certified Embassy Translations
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Sworn &amp; certified translations in Italian, German, Spanish, French, Portuguese, Greek, Arabic, and 27 languages formatted for VFS submission.
                </p>
              </div>
            </div>
          </div>

          {/* Grid 2: Document Safety & VFS-Ready Return Protocol */}
          <div id="zero-risk-process" className="space-y-3.5 pt-2 border-t border-slate-100 scroll-mt-28">
            <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#0B2545]">
              2. Document Safety &amp; How We Deliver Your VFS-Ready Checklist Pack
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              <div className="rounded-xl bg-teal-50/50 border border-teal-200/80 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                    Step 1 · Pre-Audit
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E]" />
                </div>
                <h4 className="text-sm font-extrabold text-[#0B2545] font-display">
                  WhatsApp Checklist Audit
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Share PDF scans on WhatsApp first. We verify which certificates on your checklist require original Apostille vs. simple photocopies.
                </p>
              </div>

              <div className="rounded-xl bg-teal-50/50 border border-teal-200/80 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                    Step 2 · Safe Handling
                  </span>
                  <ShieldCheck className="w-4 h-4 text-[#0F766E]" />
                </div>
                <h4 className="text-sm font-extrabold text-[#0B2545] font-display">
                  Reverse-Side Sticker &amp; Zero Damage
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Your original degree and certificates are kept in rigid acid-free sleeves. All MEA stickers and Embassy stamps are applied strictly on the back.
                </p>
              </div>

              <div className="rounded-xl bg-teal-50/50 border border-teal-200/80 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                    Step 3 · Digital Proof
                  </span>
                  <FileCheck2 className="w-4 h-4 text-[#0F766E]" />
                </div>
                <h4 className="text-sm font-extrabold text-[#0B2545] font-display">
                  WhatsApp Scan Proof Before Return
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  As soon as MEA Apostille, Embassy stamping, or translation is completed, we send high-resolution scan proofs so you can book your VFS slot immediately.
                </p>
              </div>

              <div className="rounded-xl bg-teal-50/50 border border-teal-200/80 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                    Step 4 · Express Return
                  </span>
                  <Globe2 className="w-4 h-4 text-[#0F766E]" />
                </div>
                <h4 className="text-sm font-extrabold text-[#0B2545] font-display">
                  Insured Courier Return (India &amp; Abroad)
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Dispatched in tamper-evident, waterproof hardboard envelopes via Blue Dart, DTDC Plus, or DHL Express with live FGA &amp; AWB tracking.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 5: DIRECT WHATSAPP CONSULTATION & QUOTE FORM
           =================================================================== */}
        <div
          id="visa-hub-quote"
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-start scroll-mt-28"
        >
          <div className="lg:col-span-7">
            <DirectWhatsAppConsultationBox
              subjectName="Student & Work Visa Document Legalization"
              shortName="Visa Checklist"
              routeBadge={`${VISA_CHECKLIST_COUNTRIES.length} Countries · Apostille, Embassy & Translation`}
              kickerText="Direct Visa Documentation Desk"
            />
          </div>

          <div className="lg:col-span-5">
            <QuoteForm
              initialServiceSlug="/services/apostille"
              title="Request Transparent Visa Document Quote"
              subtitle="Share your destination country and visa type for an exact written breakdown of HRD/SDM, MEA Apostille, Embassy, and Translation timelines."
            />
          </div>
        </div>

        {/* ===================================================================
            SECTION 6: FREQUENTLY ASKED QUESTIONS (FAQPage Schema)
           =================================================================== */}
        <div id="visa-hub-faqs" className="scroll-mt-28">
          <FAQAccordion
            title="Frequently Asked Questions — Student & Work Visa Document Checklists"
            subtitle="Clear guidance on State HRD vs. Delhi SDM, PCC validity, certified translations, and pan-India courier handling."
            items={VISA_HUB_FAQS}
          />
        </div>

        {/* Subtle Private Agency Disclaimer at Bottom */}
        <DisclaimerBox />
      </main>
    </div>
  );
});

VisaChecklistDirectoryPage.displayName = "VisaChecklistDirectoryPage";
export default VisaChecklistDirectoryPage;

