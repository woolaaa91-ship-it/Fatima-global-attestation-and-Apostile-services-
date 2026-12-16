import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import {
  CountryDirectoryEntry,
  PRIORITY_12_COUNTRIES,
  COUNTRY_DIRECTORY,
  MEA_PROTOCOL_REFERENCE_URL,
} from "../data/countryDirectory";
import { SERVICES } from "../data/services";
import { getDedicatedPageByPath } from "../data/dedicatedPages";
import { getLanguageTranslationByPath } from "../data/languageTranslations";
import { getVisaChecklistByCountryAndType } from "../data/visaChecklists";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { applyRouteSEO } from "../utils/seo";
import { useRouter } from "../navigation/useRouter";
import { usePersistedPageState } from "../utils/smartBackNavigation";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { CountryFlag } from "./CountryFlag";
import { QuoteForm } from "./QuoteForm";
import { DisclaimerBox } from "./DisclaimerBox";
import { FAQAccordion } from "./FAQAccordion";
import { RequiredDocumentsAndHolidayNotice } from "./RequiredDocumentsAndHolidayNotice";
import { DirectWhatsAppConsultationBox } from "./DirectWhatsAppConsultationBox";
import { LiveActivityBadge } from "./LiveActivityBadge";
import { getCountryTranslationRule } from "../data/countryTranslationRules";
import { getCountryMasterProfile, getCountryFaqs } from "../data/countryMasterProfiles";
import { GermanyAdvisorySection } from "./GermanyAdvisorySection";
import {
  CountryMasterWarningCard,
  CountryQuickFactTable,
  CountryVisaPurposeLinks,
  CountryRecentActivityCard,
  CountryAuthorityGrid,
  CountryFeesTimelineCard,
  CountryOnlineVerificationBox,
  CountryStoryAndGlobalCta,
} from "./CountryMasterSections";
import {
  MobileSearchSheet,
  markMobileSheetJustClosed,
  useIsMobileViewport,
  wasMobileSheetJustClosed,
} from "./MobileSearchSheet";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
  isHiddenDropdownCountry,
} from "../utils/countryRestrictions";
import {
  ChevronRight,
  ChevronDown,
  Globe2,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Calendar,
  Compass,
  Phone,
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Users,
  Briefcase,
  Scale,
  Languages,
  Landmark,
  FileCheck2,
  ListChecks,
  Search,
  X,
  Check,
} from "lucide-react";

interface CountryDetailPageProps {
  country: CountryDirectoryEntry;
  onNavigate: (path: string) => void;
}

const DOCUMENT_TYPE_OPTIONS = [
  "Educational Document (Degree / Diploma / Marksheet / Bonafide)",
  "Personal Document (Birth / Marriage Certificate / PCC)",
  "Legal Document (Power of Attorney / Wakala / Affidavit / Legal Heir)",
  "Commercial Document (Certificate of Origin / Invoice / Board Resolution)",
  "Multiple / Other Documents",
];

const PURPOSE_OPTIONS = [
  "Employment Visa / Work Permit",
  "Higher Education / University Admission",
  "Family / Dependent Visa Sponsorship",
  "Commercial Export / Corporate Branch Setup",
  "Legal / Property / Court / Heirship Filing",
  "Permanent Residency / Civil Registration",
];

export const CountryDetailPage: React.FC<CountryDetailPageProps> = ({
  country,
  onNavigate,
}) => {
  const router = useRouter(onNavigate);
  const [selectedDocType, setSelectedDocType] = usePersistedPageState<string>(
    `country_detail_doc_type_${country.slug}`,
    DOCUMENT_TYPE_OPTIONS[0]
  );
  const [selectedPurpose, setSelectedPurpose] = usePersistedPageState<string>(
    `country_detail_purpose_${country.slug}`,
    PURPOSE_OPTIONS[0]
  );

  const [isCountryPickerOpen, setIsCountryPickerOpen] = useState(false);
  const [countrySearchQuery, setCountrySearchQuery] = useState("");
  const countryPickerContainerRef = useRef<HTMLDivElement | null>(null);
  const countrySearchInputRef = useRef<HTMLInputElement | null>(null);
  const isMobileViewport = useIsMobileViewport();

  useEffect(() => {
    applyRouteSEO(`/countries/${country.canonicalSlug}`);
    setIsCountryPickerOpen(false);
    setCountrySearchQuery("");
  }, [country.canonicalSlug]);

  useEffect(() => {
    if (!isCountryPickerOpen || isMobileViewport) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        countryPickerContainerRef.current &&
        !countryPickerContainerRef.current.contains(e.target as Node)
      ) {
        setIsCountryPickerOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCountryPickerOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCountryPickerOpen, isMobileViewport]);

  const studentVisaChecklist = getVisaChecklistByCountryAndType(
    country.slug,
    "student-visa"
  );
  const workVisaChecklist = getVisaChecklistByCountryAndType(
    country.slug,
    "work-visa"
  );
  const masterProfile = getCountryMasterProfile(country);
  const countryFaqs = getCountryFaqs(country);

  const getCompactCountryRouteTag = (
    entry: CountryDirectoryEntry
  ): { label: string; lightBadgeClass: string; darkTextClass: string } => {
    if (entry.importantLegalNotice) {
      return {
        label: entry.slug === "saudi-arabia" ? "Embassy + MOFA" : "Special Rule",
        lightBadgeClass: "bg-amber-50 text-amber-900 border-amber-200",
        darkTextClass: "text-amber-300",
      };
    }
    if (entry.isApostilleMember) {
      return {
        label: "MEA Apostille",
        lightBadgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
        darkTextClass: "text-emerald-300",
      };
    }
    return {
      label: "Embassy Legalization",
      lightBadgeClass: "bg-sky-50 text-sky-900 border-sky-200",
      darkTextClass: "text-sky-300",
    };
  };

  const activeSwitcherCountries = useMemo(
    () => COUNTRY_DIRECTORY.filter((c) => !isHiddenDropdownCountry(c)),
    []
  );

  const activePriorityCountries = useMemo(
    () => PRIORITY_12_COUNTRIES.filter((c) => !isHiddenDropdownCountry(c)),
    []
  );

  const normalizedCountryQuery = countrySearchQuery.trim().toLowerCase();
  const isQueryBlocked = isBlockedDestinationQuery(countrySearchQuery);

  const matchingCountries = useMemo(() => {
    if (isQueryBlocked) return [];
    if (!normalizedCountryQuery) return activeSwitcherCountries;
    return activeSwitcherCountries.filter((c) => {
      const haystack = [
        c.name,
        c.shortName,
        c.isoCode,
        c.continent,
        ...(c.aliases || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedCountryQuery);
    });
  }, [normalizedCountryQuery, isQueryBlocked, activeSwitcherCountries]);

  const otherCoveredCountries = useMemo(
    () => activeSwitcherCountries.filter((c) => !c.isPriority12),
    [activeSwitcherCountries]
  );

  const handleSelectCountry = (nextCountry: CountryDirectoryEntry) => {
    if (isMobileViewport) {
      markMobileSheetJustClosed();
    }
    setIsCountryPickerOpen(false);
    setCountrySearchQuery("");
    if (nextCountry.canonicalSlug !== country.canonicalSlug) {
      router.push(`/countries/${nextCountry.canonicalSlug}`);
    }
  };

  const renderCountryPickerRows = () => {
    const renderRow = (c: CountryDirectoryEntry) => {
      const isActive = c.canonicalSlug === country.canonicalSlug;
      const routeTag = getCompactCountryRouteTag(c);
      return (
        <button
          key={c.canonicalSlug}
          type="button"
          role="option"
          aria-selected={isActive}
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleSelectCountry(c);
          }}
          className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2.5 cursor-pointer transition-colors ${
            isActive ? "bg-teal-50/90" : "hover:bg-slate-50"
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <CountryFlag isoCode={c.isoCode} countryName={c.name} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-xs sm:text-sm font-bold text-[#0A192F] truncate">
                  {c.name}
                </span>
                {isActive && (
                  <Check
                    className="w-3.5 h-3.5 text-[#0F766E] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
              <span className="block text-[11px] text-slate-500 leading-tight">
                {c.continent}
              </span>
            </div>
          </div>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-md border shrink-0 ${routeTag.lightBadgeClass}`}
          >
            {routeTag.label}
          </span>
        </button>
      );
    };

    if (isQueryBlocked) {
      return (
        <div className="p-4 text-center space-y-1.5">
          <p className="text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5">
            {BLOCKED_DESTINATION_MESSAGE}
          </p>
        </div>
      );
    }

    if (normalizedCountryQuery) {
      if (matchingCountries.length === 0) {
        return (
          <div className="p-4 text-center space-y-2.5">
            <p className="text-xs font-semibold text-slate-600">
              No direct guide matched &ldquo;{countrySearchQuery.trim()}&rdquo; in our {activeSwitcherCountries.length}-country directory.
            </p>
            <a
              href={getWhatsAppUrl(
                `Hello ${BUSINESS_CONFIG.shortName}, I need document attestation / apostille guidance for ${countrySearchQuery.trim()}. Please confirm the exact route.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" />
              <span>Confirm Route for &ldquo;{countrySearchQuery.trim()}&rdquo; on WhatsApp</span>
            </a>
          </div>
        );
      }

      return <>{matchingCountries.map(renderRow)}</>;
    }

    return (
      <>
        <div className="sticky top-0 z-10 px-3.5 py-1.5 bg-slate-100/95 backdrop-blur-xs border-b border-slate-200 text-[10px] font-extrabold uppercase tracking-wider text-[#0F766E]">
          Popular Destinations ({activePriorityCountries.length})
        </div>
        {activePriorityCountries.map(renderRow)}
        <div className="sticky top-0 z-10 px-3.5 py-1.5 bg-slate-100/95 backdrop-blur-xs border-y border-slate-200 text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
          All Other Covered Countries ({otherCoveredCountries.length})
        </div>
        {otherCoveredCountries.map(renderRow)}
      </>
    );
  };

  const currentRouteTag = getCompactCountryRouteTag(country);

  const defaultQuoteServiceSlug =
    country.isApostilleMember && !country.importantLegalNotice
      ? "/services/apostille"
      : "/services/embassy-legalization";

  const canonicalRelatedServices = useMemo(() => {
    const seen = new Set<string>();
    const items: { href: string; label: string }[] = [];

    const addPath = (rawSlug: string, fallbackLabel?: string) => {
      const dedicated = getDedicatedPageByPath(rawSlug);
      const canonicalHref = dedicated?.slug || rawSlug;
      if (seen.has(canonicalHref)) return;

      const translationPage = canonicalHref.startsWith("/translation/")
        ? getLanguageTranslationByPath(canonicalHref)
        : undefined;
      const serviceMatch = SERVICES.find(
        (s) =>
          s.slug === rawSlug ||
          (getDedicatedPageByPath(s.slug)?.slug || s.slug) === canonicalHref
      );

      const label =
        fallbackLabel ||
        (canonicalHref === "/services/apostille"
          ? "MEA Apostille Services"
          : canonicalHref === "/services/embassy-legalization"
          ? "Embassy Legalization Services"
          : canonicalHref === "/services/mofa-attestation"
          ? "MOFA Attestation Services"
          : canonicalHref === "/services/commercial-document-attestation"
          ? "Commercial & Chamber Attestation"
          : translationPage
          ? `${translationPage.languageName} Document Translation`
          : serviceMatch?.shortTitle || dedicated?.h1);

      if (!label) return;
      seen.add(canonicalHref);
      items.push({ href: canonicalHref, label });
    };

    for (const slug of country.relatedServiceSlugs) {
      addPath(slug);
    }
    addPath("/services/apostille", "MEA Apostille Services");
    addPath("/services/embassy-legalization", "Embassy Legalization Services");
    return items;
  }, [country.relatedServiceSlugs]);

  // Related priority and verified countries for cross-navigation
  const relatedCountries = [
    ...PRIORITY_12_COUNTRIES.filter((c) => c.slug !== country.slug),
    ...COUNTRY_DIRECTORY.filter(
      (c) =>
        c.isIndexable &&
        !c.isPriority12 &&
        c.slug !== country.slug
    ),
  ].slice(0, 11);

  const prefilledWhatsAppMessage = [
    `Hello ${BUSINESS_CONFIG.shortName}, I need document authentication guidance and quotation:`,
    ``,
    `• Destination Country: ${country.name}`,
    `• Document Category: ${selectedDocType}`,
    `• Intended Purpose: ${selectedPurpose}`,
    `• Applicable Route: ${country.heroBadge}`,
    ``,
    `Please confirm the exact procedure and requirements for my documents.`,
  ].join("\n");

  const getStatusBadgeClasses = (
    status: CountryDirectoryEntry["verificationStatus"]
  ) => {
    if (status === "Verified") {
      return "bg-emerald-500/20 text-emerald-200 border-emerald-400/40";
    }
    if (status === "Partially Verified") {
      return "bg-teal-500/20 text-teal-200 border-teal-400/40";
    }
    return "bg-amber-500/20 text-amber-200 border-amber-400/40";
  };

  return (
    <div className="bg-slate-50 min-h-screen w-full max-w-full overflow-x-clip">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200 py-2.5">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <nav
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 min-w-0"
            aria-label="Breadcrumb"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              className="hover:text-slate-900 transition-colors"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <a
              href="/countries"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/countries");
              }}
              className="hover:text-slate-900 transition-colors"
            >
              Countries
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-900 font-semibold truncate">
              {country.name}
            </span>
          </nav>
        </div>
      </div>

      {/* SECTION 1 & 2: Country-Specific Hero Section + Country Flag & Destination Name (Flat & Wide) */}
      <header className="bg-gradient-to-br from-[#0A192F] via-[#0B2545] to-[#0F3F49] text-white border-b border-slate-800 py-6 sm:py-9">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="space-y-3.5 max-w-5xl min-w-0">
            {/* Top Status & Region Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-[#F3C969] border border-[#D49B27]/50">
                <Globe2 className="w-3.5 h-3.5 text-[#D49B27] shrink-0" />
                <span>{country.heroBadge}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-white/10 text-slate-200 border border-white/15">
                <span>Region: {country.continent}</span>
              </span>

              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border ${getStatusBadgeClasses(
                  country.verificationStatus
                )}`}
              >
                {country.verificationStatus ===
                "Route requires confirmation" ? (
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{country.verificationStatus}</span>
              </span>
            </div>

            {/* Country Flag + Destination Name & H1 */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 pt-1">
              <CountryFlag
                isoCode={country.isoCode}
                countryName={country.name}
                size="lg"
                className="border-white/30 shadow-md"
              />
              <div className="space-y-1 min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-300 block">
                  Destination Country: {country.name} ({country.isoCode})
                </span>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-serif tracking-tight leading-tight">
                  {country.h1}
                </h1>
              </div>
            </div>

            {/* Authoritative Important Legal Notice Card (e.g., Bilateral Hague Apostille Objections for Germany & China) */}
            {country.importantLegalNotice && (
              <section
                aria-label={country.importantLegalNotice.heading}
                className="bg-amber-50 border border-amber-300 text-amber-950 rounded-2xl p-4 sm:p-5 shadow-md space-y-2.5"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-amber-100 border border-amber-300 text-amber-800 shrink-0 mt-0.5">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-900">
                      {country.importantLegalNotice.badgeLabel}
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold text-amber-950 font-serif leading-snug">
                      {country.importantLegalNotice.heading}
                    </h2>
                    <p className="text-xs sm:text-sm text-amber-950/90 leading-relaxed">
                      {country.importantLegalNotice.summaryText}
                    </p>
                  </div>
                </div>

                <div className="bg-amber-100/80 border border-amber-300 rounded-xl px-3.5 py-2.5 space-y-1">
                  <p className="text-xs sm:text-sm font-extrabold text-amber-950">
                    {country.importantLegalNotice.requiredHeading}
                  </p>
                  <p className="text-xs sm:text-sm text-amber-950/90 leading-relaxed">
                    {country.importantLegalNotice.requiredText}
                  </p>
                </div>

                {country.importantLegalNotice.consultantNote && (
                  <p className="text-xs text-amber-900 font-semibold leading-relaxed">
                    {country.importantLegalNotice.consultantNote}
                  </p>
                )}
              </section>
            )}

            {/* Country-Specific Attestation & Apostille Summary */}
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {country.summary}
            </p>

            {/* Country-Wise Tailored Live Activity Block */}
            <div>
              <LiveActivityBadge
                variant="dark"
                serviceType="country"
                countryName={country.name}
                isApostilleMember={country.isApostilleMember}
              />
            </div>

            {/* Applicable Route Pills */}
            <div className="pt-1 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#F3C969]">
                Applicable Route(s) from India:
              </span>
              {country.applicableRoutes.map((route) => (
                <span
                  key={route}
                  className="px-3 py-1 rounded-lg bg-white/10 border border-white/20 text-white text-xs font-bold"
                >
                  {route}
                </span>
              ))}
            </div>

            {/* Hero Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <a
                href={getWhatsAppUrl(prefilledWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>Request Document Pre-Check for {country.shortName} Visa</span>
              </a>

              <a
                href={`tel:${BUSINESS_CONFIG.telPhone}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-xl transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F3C969]" />
                <span>Call {BUSINESS_CONFIG.displayPhone}</span>
              </a>

              <a
                href="/countries"
                onClick={(e) => {
                  e.preventDefault();
                  router.push("/countries");
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-200 bg-white/5 hover:bg-white/15 border border-white/15 rounded-xl transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Explore All Countries</span>
              </a>
            </div>

            {/* Executive 72-Country Searchable Guide Switcher & Dedicated Visa Checklists */}
            <div className="mt-3 w-full max-w-full min-w-0 box-border bg-slate-900/85 backdrop-blur-xs border border-teal-400/25 rounded-2xl p-3.5 sm:p-4 shadow-lg">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch min-w-0">
                <div
                  ref={countryPickerContainerRef}
                  className={`${
                    studentVisaChecklist || workVisaChecklist
                      ? "sm:col-span-6"
                      : "sm:col-span-12"
                  } relative min-w-0 max-w-full flex flex-col justify-between gap-1.5`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="country-guide-select"
                      className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300"
                    >
                      Select Destination Country Guide
                    </label>
                    <span className="text-[11px] font-semibold text-teal-300/90 tabular-nums">
                      All {activeSwitcherCountries.length} Countries
                    </span>
                  </div>

                  <button
                    id="country-guide-select"
                    type="button"
                    aria-expanded={isCountryPickerOpen}
                    aria-haspopup="listbox"
                    onClick={() => {
                      if (isMobileViewport) {
                        if (wasMobileSheetJustClosed()) return;
                        setCountrySearchQuery("");
                        setIsCountryPickerOpen(true);
                      } else {
                        setIsCountryPickerOpen((prev) => {
                          const next = !prev;
                          if (next) {
                            setCountrySearchQuery("");
                            setTimeout(
                              () => countrySearchInputRef.current?.focus(),
                              40
                            );
                          }
                          return next;
                        });
                      }
                    }}
                    className="group w-full min-h-[54px] px-3 py-2 rounded-xl bg-slate-950/90 hover:bg-slate-950 border border-teal-400/50 hover:border-teal-300 focus:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-400/40 flex items-center justify-between gap-2.5 text-left cursor-pointer transition-all shadow-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <CountryFlag
                        isoCode={country.isoCode}
                        countryName={country.name}
                        size="sm"
                        className="border-white/25"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-white leading-snug truncate">
                          {country.name}
                        </span>
                        <span
                          className={`block text-[11px] font-semibold leading-tight truncate ${currentRouteTag.darkTextClass}`}
                        >
                          {currentRouteTag.label} · Tap to switch country
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-500/20 group-hover:bg-teal-500/30 border border-teal-400/35 text-teal-200 text-[11px] font-bold shrink-0 transition-colors">
                      <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Switch</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                          isCountryPickerOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  {/* Desktop Inline Searchable Country Popover */}
                  {isCountryPickerOpen && !isMobileViewport && (
                    <div className="absolute left-0 right-0 top-full z-50 mt-2 rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-slate-900">
                      <div className="p-2.5 border-b border-slate-100 bg-slate-50">
                        <div className="relative flex items-center">
                          <Search
                            className="w-4 h-4 text-[#0F766E] absolute left-2.5 pointer-events-none"
                            aria-hidden="true"
                          />
                          <input
                            ref={countrySearchInputRef}
                            type="text"
                            value={countrySearchQuery}
                            onChange={(e) => setCountrySearchQuery(e.target.value)}
                            placeholder={`Search ${activeSwitcherCountries.length} countries (e.g., Germany, Japan, UAE, Poland)...`}
                            aria-label="Search destination country guide"
                            className="w-full pl-8.5 pr-8 py-2 rounded-lg bg-white border border-slate-300 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-500/20 focus:outline-none text-xs font-semibold text-[#0A192F] placeholder:text-slate-400"
                          />
                          {countrySearchQuery && (
                            <button
                              type="button"
                              aria-label="Clear country search"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                              }}
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setCountrySearchQuery("");
                                countrySearchInputRef.current?.focus();
                              }}
                              className="absolute right-1.5 p-1 rounded text-slate-400 hover:text-[#0A192F] cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                      <div
                        role="listbox"
                        aria-label="All Destination Country Guides"
                        className="max-h-72 overflow-y-auto overscroll-contain divide-y divide-slate-100"
                      >
                        {renderCountryPickerRows()}
                      </div>
                    </div>
                  )}

                  {/* Mobile Full-Viewport Keyboard-Safe Country Sheet */}
                  <MobileSearchSheet
                    isOpen={isCountryPickerOpen && isMobileViewport}
                    onClose={() => {
                      markMobileSheetJustClosed();
                      setCountrySearchQuery("");
                      setIsCountryPickerOpen(false);
                    }}
                    title={`Select Destination Country (${activeSwitcherCountries.length})`}
                    currentSelectionLabel={country.name}
                    searchValue={countrySearchQuery}
                    onSearchChange={setCountrySearchQuery}
                    onClearSearch={() => setCountrySearchQuery("")}
                    placeholder="Search country or city (e.g., Italy, UAE, Japan, Dubai)..."
                    searchAriaLabel="Search destination country guide"
                    theme="light"
                  >
                    <div
                      role="listbox"
                      aria-label="All Destination Country Guides"
                      className="divide-y divide-slate-100"
                    >
                      {renderCountryPickerRows()}
                    </div>
                  </MobileSearchSheet>
                </div>

                {(studentVisaChecklist || workVisaChecklist) && (
                  <div className="sm:col-span-6 min-w-0 max-w-full flex flex-col justify-between gap-1.5 sm:border-l sm:border-white/10 sm:pl-4">
                    <span className="block text-[11px] font-extrabold uppercase tracking-wider text-teal-300">
                      Dedicated Visa Checklists for {country.shortName}
                    </span>
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      {studentVisaChecklist && (
                        <Link
                          href={studentVisaChecklist.slug}
                          onClick={() => onNavigate(studentVisaChecklist.slug)}
                          className="inline-flex items-center gap-1.5 max-w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition-colors cursor-pointer shadow-2xs"
                        >
                          <GraduationCap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{country.shortName} Student Visa</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </Link>
                      )}
                      {workVisaChecklist && (
                        <Link
                          href={workVisaChecklist.slug}
                          onClick={() => onNavigate(workVisaChecklist.slug)}
                          className="inline-flex items-center gap-1.5 max-w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/18 border border-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Briefcase className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                          <span>{country.shortName} Work Visa</span>
                          <ArrowRight className="w-3.5 h-3.5 text-teal-300 shrink-0" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content & Sidebar */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-5 sm:mb-6">
          <DisclaimerBox />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
          {/* Left 8 Columns: All 13 Structured Country Content Sections (Wider & Flatter) */}
          <main className="lg:col-span-8 min-w-0 space-y-5">
            {/* Unique Country Warning / Expert Note (skipped when Hero already displays an authoritative importantLegalNotice to prevent duplication) */}
            {!country.importantLegalNotice && (
              <CountryMasterWarningCard profile={masterProfile} />
            )}

            {/* Verified Quick Fact Table (Hague Status, MEA Apostille Validity, Official Fees & Timelines) */}
            <CountryQuickFactTable
              countryName={country.name}
              countryShortName={country.shortName}
              profile={masterProfile}
            />

            {/* Visa-Specific Quick Links ("Select Your Visa Purpose for [Country]") */}
            <CountryVisaPurposeLinks
              countryShortName={country.shortName}
              profile={masterProfile}
              onNavigate={onNavigate}
            />

            {/* Subtle Anonymized Recent Activity from New Delhi Desk */}
            <CountryRecentActivityCard profile={masterProfile} />

            {/* Senior Consultant Expert Tip / Country Authority Info Card */}
            {country.expertTip && (
              <section
                aria-label={country.expertTip.heading}
                className="bg-teal-50/70 rounded-2xl border border-teal-200 px-4 py-4 sm:px-6 sm:py-5 space-y-3 shadow-2xs"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-teal-100 border border-teal-200 text-[#0F766E] shrink-0 mt-0.5">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                        {country.expertTip.badgeLabel}
                      </span>
                      {country.expertTip.authorityReference && (
                        <span className="text-[11px] font-semibold text-slate-600 bg-white px-2.5 py-0.5 rounded-md border border-teal-200">
                          {country.expertTip.authorityReference}
                        </span>
                      )}
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-serif leading-snug">
                      {country.expertTip.heading}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                      {country.expertTip.keyTakeaway}
                    </p>
                  </div>
                </div>

                {country.expertTip.notes && country.expertTip.notes.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {country.expertTip.notes.map((note) => (
                      <div
                        key={note.title}
                        className="bg-white rounded-xl border border-teal-200/90 px-3.5 py-2.5 space-y-1 shadow-2xs"
                      >
                        <h3 className="text-xs sm:text-sm font-extrabold text-[#0A192F]">
                          {note.title}
                        </h3>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {note.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="bg-white/90 border border-teal-200/90 rounded-xl px-3.5 py-2.5 space-y-1">
                  <p className="text-xs font-extrabold text-[#0A192F]">
                    Senior Consultant Advice:
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {country.expertTip.consultantInsight}
                  </p>
                </div>
              </section>
            )}

            {/* SECTION 3 & 4: Country-Specific Attestation/Apostille Information & Applicable Route from India */}
            <section className="bg-white rounded-2xl border border-slate-200 px-4 py-3.5 sm:px-6 sm:py-4.5 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                  Treaty Status &amp; Official Procedure from India
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${
                    country.isApostilleMember && !country.importantLegalNotice
                      ? "bg-teal-50 text-[#0F766E] border-teal-200"
                      : "bg-amber-50 text-[#92600A] border-amber-200"
                  }`}
                >
                  {country.slug === "germany"
                    ? "Hague Member · Article 12 Exception"
                    : country.slug === "china"
                    ? "Special Bilateral Rule · Consular Legalization"
                    : country.slug === "saudi-arabia"
                    ? "Non-Bilateral · Full Saudi Embassy & MOFA"
                    : country.importantLegalNotice
                    ? "Special Treaty Exception"
                    : country.isApostilleMember
                    ? "Hague Apostille Member Country"
                    : "Embassy Legalization & MOFA Route"}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-serif">
                Applicable Authentication Route for {country.name} from India
              </h2>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {country.routeOverview}
              </p>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 leading-relaxed">
                <strong className="text-[#0A192F]">
                  Important Route Dependency Note:
                </strong>{" "}
                The exact authentication sequence depends on the document category, the issuing Indian state or university, and the instructions of the receiving employer, university, ministry, or embassy in {country.name}.
              </div>
            </section>

            {/* Interactive Pre-filled WhatsApp Enquiry CTA (Moved near top for immediate conversion & UX) */}
            <DirectWhatsAppConsultationBox
              subjectName={country.name}
              shortName={country.shortName}
              countryIsoCode={country.isoCode}
              routeBadge={country.heroBadge}
              kickerText="Direct Country Desk Consultation"
            />

            {/* Germany-Specific Interactive APS vs. HRD/Apostille, ZAB, Standesamt & Translation Advisory */}
            {country.slug === "germany" && (
              <GermanyAdvisorySection onNavigate={onNavigate} />
            )}

            {/* SECTION 10: Step-by-Step Authentication Process from India */}
            <section className="bg-white rounded-2xl border border-slate-200 px-4 py-3.5 sm:px-6 sm:py-4.5 space-y-3 shadow-2xs">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                  Step-by-Step Workflow
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-serif">
                  {country.slug === "saudi-arabia"
                    ? "Complete Attestation Route for Indian Documents"
                    : country.slug === "germany"
                    ? "Step-by-Step Process for Germany Document Verification & APS"
                    : `Step-by-Step Process for ${country.shortName} ${
                        country.isApostilleMember && !country.importantLegalNotice
                          ? "Apostille & Attestation"
                          : "Certificate Attestation"
                      }`}
                </h2>
              </div>

              <div className="space-y-2.5">
                {country.stepByStepProcess.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-slate-50/90 border border-slate-200/90 flex items-start gap-3"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#0A192F] text-[#F3C969] font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#D49B27]/50">
                      {step.stepNumber}
                    </div>
                    <div className="space-y-0.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <h3 className="text-sm font-bold text-[#0A192F]">
                          {step.title}
                        </h3>
                        <span className="text-[10px] font-bold text-[#0F766E] bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                          {step.authority}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Why Documents Get Rejected + Destination Embassy & Authority Details */}
            <CountryAuthorityGrid
              countryShortName={country.shortName}
              profile={masterProfile}
            />

            {/* Official Government Fees vs. Service Charges & Realistic Timelines */}
            <CountryFeesTimelineCard
              countryShortName={country.shortName}
              profile={masterProfile}
            />

            {/* SECTIONS 5, 6, 7, 8: Educational, Personal, Commercial & Legal Document Requirements */}
            <section className="bg-white rounded-2xl border border-slate-200 px-4 py-3.5 sm:px-6 sm:py-4.5 space-y-3 shadow-2xs">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                  Document Category Requirements
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-serif">
                  Educational, Personal, Commercial &amp; Legal Document Requirements for{" "}
                  {country.shortName}
                </h2>
              </div>

              <div className="space-y-2.5">
                {/* 5. Educational Documents */}
                <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A192F]">
                    <GraduationCap className="w-4 h-4 text-[#0F766E] shrink-0" />
                    <span>
                      Educational Documents (Degrees, Diplomas, Marksheets, Transcripts, School Certificates)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {country.categoryGuidance.educational}
                  </p>
                </div>

                {/* 6. Personal Documents */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A192F]">
                    <Users className="w-4 h-4 text-[#0F766E] shrink-0" />
                    <span>
                      Personal &amp; Civil Documents (Birth, Marriage, PCC, Medical, Divorce, Death Certificates)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {country.categoryGuidance.personal}
                  </p>
                </div>

                {/* 7. Commercial Documents */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A192F]">
                    <Briefcase className="w-4 h-4 text-[#0F766E] shrink-0" />
                    <span>
                      Commercial &amp; Export Documents (Certificate of Origin, Commercial Invoices, Packing Lists, Board Resolutions)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {country.categoryGuidance.commercial}
                  </p>
                </div>

                {/* 8. Legal Documents */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A192F]">
                    <Scale className="w-4 h-4 text-[#0F766E] shrink-0" />
                    <span>
                      Legal Documents (Power of Attorney / Wakala, Affidavits, Single Status, Legal Heirship, Court Documents)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {country.categoryGuidance.legal}
                  </p>
                </div>

                {/* Translation Guidance (Supporting Step after/with Attestation) */}
                {(() => {
                  const transRule = getCountryTranslationRule(
                    country.canonicalSlug || country.slug,
                    country.name
                  );
                  return (
                    <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200/80 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-teal-950">
                          <Languages className="w-4 h-4 text-[#0F766E] shrink-0" />
                          <span>
                            Supporting Language Rule ({transRule.officialLanguage} •{" "}
                            {transRule.swornTerm})
                          </span>
                        </div>
                        <Link
                          href="/services/document-translation"
                          onClick={() => onNavigate("/services/document-translation")}
                          className="text-[11px] font-bold text-[#0F766E] hover:text-[#0A192F] underline underline-offset-2 cursor-pointer"
                        >
                          Open Translation Guide →
                        </Link>
                      </div>
                      <p className="text-xs text-teal-900/90 leading-relaxed">
                        {country.translationRequirement}{" "}
                        <span className="font-semibold text-teal-950">
                          ({transRule.requirementRule})
                        </span>
                      </p>
                    </div>
                  );
                })()}
              </div>
            </section>

            {/* SECTION 9: Supporting Documents & Special Conditions */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-2xs">
              <div className="flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-[#0F766E] shrink-0" />
                <h2 className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-serif">
                  Supporting Documents &amp; Special Conditions for{" "}
                  {country.shortName}
                </h2>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {country.supportingDocuments.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <FileCheck2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              {country.itemsRequiringConfirmation.length > 0 && (
                <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 mt-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-950">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>Case-Specific Points Confirmed Before Submission</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-amber-950/90 leading-relaxed">
                    {country.itemsRequiringConfirmation.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-bold text-amber-700">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* Official Online Verification Box (e-Sanad, MEA, HCCH & Destination Portals) */}
            <CountryOnlineVerificationBox
              countryShortName={country.shortName}
              profile={masterProfile}
              onNavigate={onNavigate}
            />

            {/* Standard Required Documents & MEA/Embassy Working-Days Holiday Notice */}
            <RequiredDocumentsAndHolidayNotice
              variant="country"
              contextLabel={`${country.name} Attestation & Apostille`}
              onNavigate={onNavigate}
            />

            {/* SECTION 11: Country-Specific FAQs (All 72 Countries + Dynamic FAQPage JSON-LD) */}
            {countryFaqs.length > 0 && (
              <FAQAccordion
                title={`Frequently Asked Questions — ${country.name}`}
                subtitle={`Common questions regarding document attestation, MEA Hague Apostille, and consular legalization for ${country.shortName}.`}
                items={countryFaqs}
              />
            )}

            {/* Human-Touching Story Quote + Peace of Mind Promise + Global Sales CTA */}
            <CountryStoryAndGlobalCta
              countryName={country.name}
              countryShortName={country.shortName}
              profile={masterProfile}
            />

            {/* Official Diplomatic & Treaty Reference Links */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-2xs">
              <div className="space-y-1">
                <h2 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-serif flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-[#0F766E] shrink-0" />
                  <span>Official Diplomatic &amp; Treaty Reference Links</span>
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {country.missionNote}
                </p>
              </div>

              <div className="space-y-2.5">
                {country.officialLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-slate-50 hover:bg-teal-50/60 border border-slate-200 hover:border-teal-300 flex items-center justify-between gap-3 transition-colors group"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-bold text-slate-900 group-hover:text-teal-900 block break-words">
                        {link.title}
                      </span>
                      <span className="text-[11px] text-slate-500 block mt-0.5 break-all">
                        {link.authority} • {link.url}
                      </span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#0F766E] shrink-0" />
                  </a>
                ))}
              </div>
            </section>

            {/* SECTION 13: Related Services and Related Country Links */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-2xs">
              <div className="space-y-3">
                <h2 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-serif">
                  Related Authentication Services for {country.name}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {canonicalRelatedServices.map((rel) => (
                    <a
                      key={rel.href}
                      href={rel.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(rel.href);
                      }}
                      className="p-3.5 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200/80 hover:border-teal-200 transition-colors group flex items-center justify-between gap-2"
                    >
                      <span className="text-xs font-bold text-slate-900 group-hover:text-teal-950">
                        {rel.label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Other Country Landing Pages */}
              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <span className="text-xs font-bold text-[#0A192F] block">
                  Explore Other Destination Country Guides:
                </span>
                <div className="flex flex-wrap gap-2">
                  {relatedCountries.map((other) => {
                    const otherPath = `/countries/${other.canonicalSlug}`;
                    return (
                      <a
                        key={other.slug}
                        href={otherPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(otherPath);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-900 border border-slate-200/80 hover:border-teal-200 text-xs font-semibold transition-colors"
                      >
                        <CountryFlag
                          isoCode={other.isoCode}
                          countryName={other.shortName}
                          size="sm"
                        />
                        <span>{other.shortName}</span>
                      </a>
                    );
                  })}
                  <a
                    href="/countries"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/countries");
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0A192F] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors"
                  >
                    <span>Explore All Countries →</span>
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <a
                  href="/#route-finder"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/#route-finder");
                  }}
                  className="p-4 rounded-xl bg-[#0A192F] text-white hover:bg-slate-900 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Compass className="w-5 h-5 text-[#D49B27] shrink-0" />
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-bold block">
                        Interactive Document Route Finder
                      </span>
                      <span className="text-[11px] text-slate-300 block">
                        Compare document-specific verification pathways on our homepage
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#D49B27] shrink-0" />
                </a>
              </div>
            </section>
          </main>

          {/* Right 4 Columns: Quotation Form */}
          <aside className="lg:col-span-4 min-w-0">
            <QuoteForm
              initialServiceSlug={defaultQuoteServiceSlug}
              prefillDetails={{
                serviceSlug: defaultQuoteServiceSlug,
                destinationCountry: country.name,
              }}
              title={`Request Route Assessment for ${country.shortName}`}
              subtitle="Provide your document type and purpose below. Our documentation desk will confirm the exact authentication route."
            />
          </aside>
        </div>
      </div>
    </div>
  );
};
