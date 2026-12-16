import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  Building2,
  Globe2,
  Phone,
  ShieldCheck,
  Stamp,
  ExternalLink,
  Compass,
  Search,
  X,
} from "lucide-react";
import {
  getDocumentsByCategory,
  getKnowledgeBaseFallbackCategory,
  DOCUMENT_CATEGORY_MAP,
  type DocumentOption,
} from "../data/documentCatalog";
import {
  COUNTRY_DIRECTORY,
  type CountryDirectoryEntry,
} from "../data/countryDirectory";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { LiveActivityBadge } from "./LiveActivityBadge";
import { CountryFlag } from "./CountryFlag";
import { DisclaimerBox } from "./DisclaimerBox";
import { DocumentWhatsAppCTA } from "./DocumentWhatsAppCTA";
import { FAQAccordion } from "./FAQAccordion";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useMobileComboboxPositioning } from "../utils/mobileKeyboardScroll";
import {
  MobileSearchSheet,
  markMobileSheetJustClosed,
  useIsMobileViewport,
  wasMobileSheetJustClosed,
} from "./MobileSearchSheet";
import { useOverlayBackHandler } from "../utils/overlayBackStack";
import { buildContextWhatsAppCtaLabel } from "../utils/whatsappCta";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
  isHiddenDropdownCountry,
} from "../utils/countryRestrictions";

interface DocumentDetailPageProps {
  document: DocumentOption;
  onNavigate: (path: string) => void;
}

const POPULAR_ISO_CODES = ["AE", "SA", "IT", "DE", "GB", "US", "QA", "CA"] as const;
const TOP_MATRIX_ISO_CODES = [
  "AE",
  "SA",
  "QA",
  "KW",
  "OM",
  "IT",
  "DE",
  "GB",
  "US",
  "CA",
  "AU",
  "FR",
] as const;

function getRouteKindLabel(country: CountryDirectoryEntry): {
  label: string;
  tone: "teal" | "indigo" | "amber";
} {
  if (country.importantLegalNotice && !country.isApostilleMember) {
    const isArt12 =
      country.isoCode.toUpperCase() === "DE" ||
      country.routeBadge.toLowerCase().includes("treaty exception");
    if (isArt12) {
      return { label: "Special Treaty Rule", tone: "amber" };
    }
  }
  if (country.isApostilleMember) {
    return { label: "Hague Apostille", tone: "teal" };
  }
  return { label: "Embassy & MOFA", tone: "indigo" };
}

export const DocumentDetailPage: React.FC<DocumentDetailPageProps> = ({
  document: doc,
  onNavigate,
}) => {
  const [selectedCountrySlug, setSelectedCountrySlug] = useState<string | null>(null);
  const [countrySearch, setCountrySearch] = useState<string>("");
  const [mobileCountryQuery, setMobileCountryQuery] = useState<string>("");
  const [blockedCountryNotice, setBlockedCountryNotice] = useState<string>("");
  const isMobileViewport = useIsMobileViewport();
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const {
    dropdownMaxHeight: countryDropdownMaxHeight,
    realignToTop: realignCountrySearchToTop,
  } = useMobileComboboxPositioning(
    isSearchOpen && !isMobileViewport,
    searchBoxRef,
    searchInputRef
  );

  // Reset country selection whenever user navigates to a different document page
  useEffect(() => {
    setSelectedCountrySlug(null);
    setCountrySearch("");
    setMobileCountryQuery("");
    setIsSearchOpen(false);
  }, [doc.id]);

  const closeDesktopCountryDropdown = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  // Register desktop country dropdown in global overlay back/Escape stack
  useOverlayBackHandler(
    isSearchOpen && !isMobileViewport,
    closeDesktopCountryDropdown,
    { id: "doc-detail-country-dropdown", level: "dropdown" }
  );

  // Close search dropdown on outside click (desktop inline popover only)
  useEffect(() => {
    if (!isSearchOpen || isMobileViewport) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isSearchOpen, isMobileViewport]);

  const activeCountryPool = useMemo(() => {
    return COUNTRY_DIRECTORY.filter(
      (c) =>
        !isHiddenDropdownCountry({
          slug: c.slug,
          canonicalSlug: c.canonicalSlug,
          name: c.name,
          shortName: c.shortName,
          isoCode: c.isoCode,
        })
    );
  }, []);

  const popularCountries = useMemo(() => {
    return POPULAR_ISO_CODES.map((iso) =>
      activeCountryPool.find((c) => c.isoCode.toUpperCase() === iso)
    ).filter((c): c is CountryDirectoryEntry => Boolean(c));
  }, [activeCountryPool]);

  const countryMatrixEntries = useMemo(() => {
    return TOP_MATRIX_ISO_CODES.map((iso) =>
      activeCountryPool.find((c) => c.isoCode.toUpperCase() === iso)
    ).filter((c): c is CountryDirectoryEntry => Boolean(c));
  }, [activeCountryPool]);

  const activeCountry = useMemo(() => {
    if (!selectedCountrySlug) return null;
    return (
      activeCountryPool.find((c) => c.canonicalSlug === selectedCountrySlug) ||
      null
    );
  }, [selectedCountrySlug, activeCountryPool]);

  const activeCountrySearch =
    isMobileViewport && isSearchOpen ? mobileCountryQuery : countrySearch;

  const filteredCountries = useMemo(() => {
    const q = activeCountrySearch.trim().toLowerCase();
    if (!q) {
      // Popular countries first, then alphabetical list of all active covered countries
      const popularSet = new Set(popularCountries.map((c) => c.canonicalSlug));
      const rest = activeCountryPool
        .filter((c) => !popularSet.has(c.canonicalSlug))
        .sort((a, b) => a.name.localeCompare(b.name));
      return [...popularCountries, ...rest];
    }

    const scored = activeCountryPool.map((c) => {
      const nameL = c.name.toLowerCase();
      const shortL = c.shortName.toLowerCase();
      const isoL = c.isoCode.toLowerCase();
      const aliasList = (c.aliases || []).map((a) => a.toLowerCase());

      let score = 0;
      if (shortL === q || nameL === q || isoL === q || aliasList.includes(q)) {
        score = 100;
      } else if (
        shortL.startsWith(q) ||
        nameL.startsWith(q) ||
        aliasList.some((a) => a.startsWith(q))
      ) {
        score = 70;
      } else if (
        shortL.includes(q) ||
        nameL.includes(q) ||
        aliasList.some((a) => a.includes(q)) ||
        c.routeBadge.toLowerCase().includes(q)
      ) {
        score = 40;
      }
      return { country: c, score };
    })
      .filter((item) => item.score > 0)
      .sort(
        (a, b) =>
          b.score - a.score || a.country.name.localeCompare(b.country.name)
      );

    return scored.map((item) => item.country);
  }, [activeCountrySearch, popularCountries]);

  const siblingDocs = useMemo(
    () =>
      getDocumentsByCategory(doc.category)
        .filter((d) => d.id !== doc.id)
        .slice(0, 8),
    [doc.category, doc.id]
  );

  const categoryMeta = DOCUMENT_CATEGORY_MAP[doc.category];
  const fallbackCategory = getKnowledgeBaseFallbackCategory(doc.category);

  const activeRouteMeta = useMemo(() => {
    if (!activeCountry) return null;
    const routeKind = getRouteKindLabel(activeCountry);
    const categorySpecificRule =
      activeCountry.categoryGuidance?.[fallbackCategory] ||
      activeCountry.routeOverview;

    let documentRouteSummary: string;
    if (
      activeCountry.importantLegalNotice &&
      !activeCountry.isApostilleMember &&
      activeCountry.routeBadge.toLowerCase().includes("treaty exception")
    ) {
      documentRouteSummary =
        activeCountry.importantLegalNotice.summaryText ||
        doc.specialRuleNote ||
        doc.nonHagueRouteSummary;
    } else if (activeCountry.isApostilleMember) {
      documentRouteSummary = doc.hagueRouteSummary;
    } else {
      documentRouteSummary = doc.nonHagueRouteSummary;
    }

    return {
      routeKind,
      categorySpecificRule,
      documentRouteSummary,
      countryPath: `/countries/${activeCountry.canonicalSlug}`,
    };
  }, [activeCountry, doc, fallbackCategory]);

  const handleSelectCountry = (country: CountryDirectoryEntry) => {
    markMobileSheetJustClosed();
    setSelectedCountrySlug(country.canonicalSlug);
    setCountrySearch(country.shortName);
    setMobileCountryQuery("");
    setIsSearchOpen(false);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      searchInputRef.current?.blur();
    }
  };

  const handleClearCountry = () => {
    setSelectedCountrySlug(null);
    setCountrySearch("");
    setMobileCountryQuery("");
    setIsSearchOpen(false);
  };

  const handleDesktopSearchClearClick = () => {
    if (
      !isMobileViewport &&
      isSearchOpen &&
      countrySearch.trim() &&
      countrySearch.trim() !== (activeCountry?.shortName || "")
    ) {
      setCountrySearch("");
      searchInputRef.current?.focus();
      return;
    }
    handleClearCountry();
  };

  const scrollToRoutePreview = () => {
    const el = document.getElementById("doc-route-preview");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-[#F3F4F6] min-h-screen w-full max-w-full overflow-x-clip pb-16 sm:pb-12">
      {/* Breadcrumb Strip */}
      <div className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
            aria-label="Breadcrumb"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <a
              href="/document-route-finder"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/document-route-finder");
              }}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              {doc.categoryLabel}
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              aria-current="page"
              className="text-[#0A192F] font-semibold shrink-0"
            >
              {doc.shortChipLabel}
            </span>
          </nav>
        </div>
      </div>

      {/* Navy Hero Section (Learned from Homepage & Flagship Country/Service Pages) */}
      <header className="bg-gradient-to-br from-[#0A192F] via-[#0B2240] to-[#0D2C4F] text-white border-b border-slate-800 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold uppercase tracking-wider text-teal-300">
              <span>{doc.kicker}</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="text-amber-300">{doc.categoryLabel}</span>
            </div>

            <h1 className="text-[28px] sm:text-4xl lg:text-[42px] font-extrabold font-display tracking-tight leading-[1.14] text-white text-balance">
              {doc.h1}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
              {doc.humanStoryLead}
            </p>

            {/* Quick Facts Strip (Scannable & Tabular) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
              <div className="rounded-xl bg-white/8 border border-white/12 px-3.5 py-2.5">
                <span className="text-[10.5px] font-semibold uppercase tracking-wider text-teal-300 block">
                  Typical Processing Window
                </span>
                <span className="font-bold text-white mt-0.5 block tabular-nums">
                  {doc.typicalTimeline}
                </span>
              </div>
              <div className="rounded-xl bg-white/8 border border-white/12 px-3.5 py-2.5">
                <span className="text-[10.5px] font-semibold uppercase tracking-wider text-teal-300 block">
                  Original vs. Copy Rule
                </span>
                <span className="font-semibold text-slate-100 mt-0.5 block line-clamp-2">
                  {doc.originalVsCopyRule}
                </span>
              </div>
              <div className="rounded-xl bg-white/8 border border-white/12 px-3.5 py-2.5">
                <span className="text-[10.5px] font-semibold uppercase tracking-wider text-teal-300 block">
                  Handling Desk
                </span>
                <span className="font-bold text-white mt-0.5 block">
                  Mayur Vihar Ph-1, New Delhi · Pan-India
                </span>
              </div>
            </div>

            <div className="pt-1">
              <LiveActivityBadge variant="dark" />
            </div>

            {/* Hero Actions */}
            <div className="pt-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={scrollToRoutePreview}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-[#0F766E] hover:bg-teal-700 rounded-xl shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Compass className="w-4 h-4 text-teal-200 shrink-0" />
                <span>Check Destination Country Route</span>
              </button>

              <a
                href={`tel:${BUSINESS_CONFIG.telPhone}`}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs sm:text-sm font-bold text-white bg-white/10 hover:bg-white/18 border border-white/20 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                <span>Call {BUSINESS_CONFIG.displayPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
        <div className="mb-6 sm:mb-8">
          <DisclaimerBox />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 items-start">
          {/* Left 8-Column Primary Guide */}
          <main className="lg:col-span-8 min-w-0 space-y-6 sm:space-y-7">
            {/* Direct Answer Box (Optimized for Google AI Overviews, ChatGPT, Perplexity & Fast Reading) */}
            <section
              id="doc-direct-answer"
              aria-label={`Quick Summary: ${doc.name} Apostille, Attestation & Translation from India`}
              className="bg-white rounded-2xl border border-teal-200/90 p-5 sm:p-6 space-y-2.5 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Direct Route Answer · Verified New Delhi Desk</span>
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  Official MEA Stamp Fee: ₹50/doc (Service Fee Separate)
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                <strong>{doc.name}</strong> issued in India requires{" "}
                <strong>MEA Hague Apostille</strong> for 125+ Hague member countries (such as Italy, USA, UK, France, Australia, and Netherlands) or{" "}
                <strong>MEA Attestation + Destination Embassy &amp; MOFA Legalization</strong> for non-Hague nations (such as UAE, Saudi Arabia, Qatar, and Kuwait), following mandatory State HRD, Home Department, Chamber of Commerce, or Delhi SDM pre-authentication.
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Fatima Global Attestation coordinates pre-submission scan checks, safe lamination opening, State HRD/SDM, MEA Apostille, Embassy legalization, and certified translation from our Mayur Vihar Phase 1, New Delhi desk with pan-India doorstep courier pickup.
              </p>
            </section>

            {/* Interactive Destination Country Selector (Searchable, Nothing Auto-Selected) */}
            <section
              id="doc-route-preview"
              aria-label={`Check Destination Country Route for ${doc.shortChipLabel}`}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-2xs scroll-mt-24"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                  Interactive Route Preview · {activeCountryPool.length} Countries Covered
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-[#0A192F] font-display">
                  Check Destination Country Route for {doc.shortChipLabel}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Search any destination country or tap a popular country below to see whether your {doc.name} requires a Hague Apostille, Embassy Legalization, or a Special Treaty Protocol.
                </p>
              </div>

              {/* Systematic Country Search Box */}
              <div ref={searchBoxRef} className="relative">
                <label htmlFor="doc-country-search" className="sr-only">
                  Search destination country for {doc.name}
                </label>
                <div className="relative flex items-center">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    id="doc-country-search"
                    type="text"
                    role="combobox"
                    readOnly={isMobileViewport}
                    inputMode={isMobileViewport ? "none" : "search"}
                    enterKeyHint="search"
                    aria-expanded={isSearchOpen}
                    data-keyboard-scroll-handled="true"
                    value={
                      isMobileViewport
                        ? activeCountry?.shortName || ""
                        : countrySearch
                    }
                    onFocus={() => {
                      if (isMobileViewport) {
                        searchInputRef.current?.blur();
                        return;
                      }
                      if (isSearchOpen) {
                        realignCountrySearchToTop();
                      } else {
                        setIsSearchOpen(true);
                      }
                    }}
                    onClick={() => {
                      if (isMobileViewport) {
                        if (wasMobileSheetJustClosed()) return;
                        setMobileCountryQuery("");
                        setIsSearchOpen(true);
                        return;
                      }
                      if (isSearchOpen) {
                        realignCountrySearchToTop();
                      } else {
                        setIsSearchOpen(true);
                      }
                    }}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (isBlockedDestinationQuery(val)) {
                        setCountrySearch("");
                        setMobileCountryQuery("");
                        setSelectedCountrySlug(null);
                        setBlockedCountryNotice(BLOCKED_DESTINATION_MESSAGE);
                        setIsSearchOpen(false);
                        return;
                      }
                      if (blockedCountryNotice) setBlockedCountryNotice("");
                      setCountrySearch(val);
                      setIsSearchOpen(true);
                      if (!val.trim()) {
                        setSelectedCountrySlug(null);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        setIsSearchOpen(false);
                      } else if (e.key === "Enter" && filteredCountries.length > 0) {
                        e.preventDefault();
                        handleSelectCountry(filteredCountries[0]);
                      }
                    }}
                    placeholder="Search country (e.g., UAE, Italy, UK)..."
                    autoComplete="off"
                    className={`w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-300 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-500/20 text-base sm:text-sm text-[#0A192F] font-medium placeholder:text-slate-400 outline-none bg-white transition-all ${
                      isMobileViewport ? "cursor-pointer" : ""
                    }`}
                  />
                  {(countrySearch || selectedCountrySlug) && (
                    <button
                      type="button"
                      onPointerDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onClick={handleDesktopSearchClearClick}
                      aria-label={
                        !isMobileViewport && isSearchOpen && countrySearch
                          ? "Clear search text"
                          : "Clear selected country"
                      }
                      className="absolute right-2.5 w-7 h-7 rounded-md text-slate-400 hover:text-[#0A192F] hover:bg-slate-100 flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {(() => {
                  const countryRows =
                    filteredCountries.length > 0 ? (
                      filteredCountries.map((country) => {
                        const kind = getRouteKindLabel(country);
                        const isSelected =
                          country.canonicalSlug === selectedCountrySlug;
                        return (
                          <button
                            key={country.canonicalSlug}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleSelectCountry(country);
                            }}
                            className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-teal-50/80"
                                : "hover:bg-slate-50"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <CountryFlag
                                isoCode={country.isoCode}
                                countryName={country.name}
                                size="sm"
                              />
                              <span className="text-xs sm:text-sm font-bold text-[#0A192F] truncate">
                                {country.name}
                              </span>
                            </div>
                            <span
                              className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md shrink-0 ${
                                kind.tone === "teal"
                                  ? "bg-teal-50 text-[#0F766E] border border-teal-200"
                                  : kind.tone === "amber"
                                  ? "bg-amber-50 text-amber-800 border border-amber-200"
                                  : "bg-indigo-50 text-indigo-800 border border-indigo-200"
                              }`}
                            >
                              {kind.label}
                            </span>
                          </button>
                        );
                      })
                    ) : (
                      <div className="p-4 text-center space-y-2.5">
                        <p className="text-xs text-slate-600">
                          No directory match for{" "}
                          <strong className="text-[#0A192F]">
                            &ldquo;{activeCountrySearch.trim()}&rdquo;
                          </strong>
                          . Our desk handles 120+ Hague &amp; non-Hague destinations.
                        </p>
                        <a
                          href={getWhatsAppUrl(
                            `Hello ${BUSINESS_CONFIG.shortName}, I need ${doc.name} attestation/apostille for ${activeCountrySearch.trim()}. Please confirm the exact route and requirements.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-colors"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" />
                          <span>Confirm Route for {activeCountrySearch.trim()} on WhatsApp</span>
                        </a>
                      </div>
                    );

                  return (
                    <>
                      {/* Desktop Inline Search Results Dropdown */}
                      {isSearchOpen && !isMobileViewport && (
                        <div
                          role="listbox"
                          aria-label="Matching destination countries"
                          style={
                            countryDropdownMaxHeight
                              ? { maxHeight: `${countryDropdownMaxHeight}px` }
                              : undefined
                          }
                          className="absolute z-30 left-0 right-0 mt-1.5 rounded-xl bg-white border border-slate-200 shadow-lg max-h-64 overflow-y-auto overscroll-contain divide-y divide-slate-100"
                        >
                          {countryRows}
                        </div>
                      )}

                      {/* Mobile Full-Viewport Keyboard-Safe Country Search Sheet */}
                      <MobileSearchSheet
                        isOpen={isSearchOpen && isMobileViewport}
                        onClose={() => {
                          markMobileSheetJustClosed();
                          setIsSearchOpen(false);
                          setMobileCountryQuery("");
                        }}
                        title={`Destination Country for ${doc.shortChipLabel}`}
                        currentSelectionLabel={activeCountry?.name || undefined}
                        searchValue={mobileCountryQuery}
                        onSearchChange={(val) => {
                          if (isBlockedDestinationQuery(val)) {
                            setMobileCountryQuery("");
                            setCountrySearch("");
                            setSelectedCountrySlug(null);
                            setBlockedCountryNotice(BLOCKED_DESTINATION_MESSAGE);
                            return;
                          }
                          if (blockedCountryNotice) setBlockedCountryNotice("");
                          setMobileCountryQuery(val);
                        }}
                        onClearSearch={() => {
                          setMobileCountryQuery("");
                          setBlockedCountryNotice("");
                        }}
                        placeholder="Search country (e.g., China, UAE, Australia, Poland...)"
                        searchAriaLabel={`Search destination country for ${doc.name}`}
                        theme="light"
                      >
                        {blockedCountryNotice && (
                          <div
                            role="alert"
                            className="m-3 rounded-lg bg-red-50 border border-red-200 px-3 py-2.5 flex items-start gap-2 text-xs font-bold text-red-700"
                          >
                            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                            <span>{blockedCountryNotice}</span>
                          </div>
                        )}
                        {countryRows}
                      </MobileSearchSheet>
                    </>
                  );
                })()}

                {blockedCountryNotice && !isSearchOpen && (
                  <div
                    role="alert"
                    className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 flex items-start gap-2 text-xs font-bold text-red-700"
                  >
                    <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{blockedCountryNotice}</span>
                  </div>
                )}
              </div>

              {/* Quick Popular Destination Shortcuts — smoothly collapses when searching or viewing a selected country so the result rises directly under the search bar */}
              {(() => {
                const hidePopularDestinations = Boolean(
                  activeCountry ||
                    countrySearch.trim().length > 0 ||
                    isSearchOpen
                );
                return (
                  <div
                    aria-hidden={hidePopularDestinations}
                    className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      hidePopularDestinations
                        ? "grid-rows-[0fr] opacity-0 !my-0 pointer-events-none"
                        : "grid-rows-[1fr] opacity-100"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-2 pt-0.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                          Popular Destinations — Tap to Preview
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {popularCountries.map((country) => {
                            const isSelected =
                              country.canonicalSlug === selectedCountrySlug;
                            return (
                              <button
                                key={country.canonicalSlug}
                                type="button"
                                tabIndex={hidePopularDestinations ? -1 : 0}
                                aria-pressed={isSelected}
                                onClick={() =>
                                  isSelected
                                    ? handleClearCountry()
                                    : handleSelectCountry(country)
                                }
                                className={`px-2.5 py-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 cursor-pointer text-left min-w-0 ${
                                  isSelected
                                    ? "bg-[#0A192F] text-white border-[#0A192F] shadow-xs"
                                    : "bg-slate-50 hover:bg-teal-50/70 text-[#0A192F] border-slate-200 hover:border-[#0F766E]/50"
                                }`}
                              >
                                <CountryFlag
                                  isoCode={country.isoCode}
                                  countryName={country.name}
                                  size="sm"
                                />
                                <span className="truncate">
                                  {country.shortName}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Prompt State (Nothing Auto-Selected) vs. Selected Country Route Card */}
              {!activeCountry || !activeRouteMeta ? (
                <div className="rounded-xl bg-slate-50/90 border border-dashed border-slate-300 p-4 sm:p-5 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0 mt-0.5">
                    <Globe2 className="w-4.5 h-4.5 text-[#0F766E]" aria-hidden="true" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-[#0A192F]">
                      Select or search your destination country above
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Every destination country follows a different verification rule. Search from {activeCountryPool.length} covered countries or tap a popular country above to preview the exact process, translation requirement, and full guide for your {doc.shortChipLabel}.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-bold text-[#0A192F] text-sm min-w-0">
                      <CountryFlag
                        isoCode={activeCountry.isoCode}
                        countryName={activeCountry.name}
                        size="sm"
                      />
                      <span className="leading-snug">
                        {doc.shortChipLabel} for {activeCountry.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-[10.5px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                          activeRouteMeta.routeKind.tone === "teal"
                            ? "bg-teal-50 text-[#0F766E] border border-teal-200"
                            : activeRouteMeta.routeKind.tone === "amber"
                            ? "bg-amber-50 text-amber-800 border border-amber-200"
                            : "bg-indigo-50 text-indigo-800 border border-indigo-200"
                        }`}
                      >
                        {activeRouteMeta.routeKind.label}
                      </span>
                      <button
                        type="button"
                        onClick={handleClearCountry}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-[#0A192F] cursor-pointer transition-colors"
                      >
                        <X className="w-3 h-3" aria-hidden="true" />
                        <span>Change</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-slate-800 bg-white border border-slate-200/90 rounded-lg p-3 leading-relaxed">
                    {activeRouteMeta.documentRouteSummary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                    <div>
                      <strong className="text-[#0A192F] block mb-0.5">
                        {activeCountry.shortName} Protocol ({doc.categoryLabel}):
                      </strong>
                      <span className="leading-relaxed">
                        {activeRouteMeta.categorySpecificRule}
                      </span>
                    </div>
                    <div>
                      <strong className="text-[#0A192F] block mb-0.5">
                        Translation &amp; Mission Requirement:
                      </strong>
                      <span className="leading-relaxed">
                        {activeCountry.translationRequirement}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2.5 text-xs">
                    <a
                      href={activeRouteMeta.countryPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(activeRouteMeta.countryPath);
                      }}
                      className="inline-flex items-center gap-1 font-bold text-[#0F766E] hover:underline"
                    >
                      <span>Open Full {activeCountry.shortName} Guide</span>
                      <ArrowRight className="w-3 h-3 shrink-0" />
                    </a>

                    <a
                      href={getWhatsAppUrl(
                        `Hello ${BUSINESS_CONFIG.shortName},\n\nI need ${doc.name}${
                          /\b(attestation|apostille|legalization)\b/i.test(doc.name)
                            ? ""
                            : " attestation/apostille"
                        } for ${activeCountry.name}.\n\nPlease share the process, required documents and charges.\n\nThank you.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold shadow-2xs transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" />
                      <span>
                        {buildContextWhatsAppCtaLabel({
                          country: activeCountry.shortName,
                        })}
                      </span>
                    </a>
                  </div>
                </div>
              )}
            </section>

            {/* Official Issuing Authorities + Hague vs Non-Hague Route Comparison */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-2xs">
              <div className="space-y-1.5">
                <h2 className="text-lg sm:text-xl font-bold text-[#0A192F] font-display">
                  Issuing Authorities &amp; Legalization Pathways
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong>Recognized Issuing Authorities in India:</strong>{" "}
                  {doc.issuingAuthorities}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-xl bg-teal-50/60 border border-teal-200/80 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0F766E]">
                    <Stamp className="w-3.5 h-3.5 shrink-0" />
                    <span>Hague Apostille Pathway</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                    {doc.hagueRouteSummary}
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-50/50 border border-indigo-200/80 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-800">
                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Non-Hague Embassy Pathway</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                    {doc.nonHagueRouteSummary}
                  </p>
                </div>
              </div>

              {doc.specialRuleNote && (
                <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-amber-900">
                    <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>Important Compliance Note</span>
                  </div>
                  <p className="leading-relaxed">{doc.specialRuleNote}</p>
                </div>
              )}

              {/* End-to-End Service Coverage Strip (Apostille, Embassy, State HRD/SDM & Certified Translation) */}
              <div className="pt-2 border-t border-slate-100 space-y-2.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                  Complete Services Available for {doc.shortChipLabel}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {[
                    {
                      title: `${doc.shortChipLabel} MEA Apostille`,
                      desc: "Hague Convention QR-coded MEA Apostille sticker for Europe, UK, USA & 125+ nations.",
                      path: "/services/apostille",
                    },
                    {
                      title: `${doc.shortChipLabel} Embassy & MOFA Attestation`,
                      desc: "MEA normal stamp + New Delhi Embassy legalization & MOFA for UAE, Saudi, Qatar, Kuwait.",
                      path: "/services/embassy-legalization",
                    },
                    {
                      title: "State HRD / Home Dept / Delhi SDM",
                      desc: "Correct issuing-state authentication across all 36 Indian States & UTs before MEA.",
                      path: "/services/state-hrd-home-department-attestation",
                    },
                    {
                      title: `Certified ${doc.shortChipLabel} Translation`,
                      desc: "Sworn & embassy-accepted translation in Arabic, German, Italian, French, Spanish, Greek & 27+ languages.",
                      path: "/services/document-translation",
                    },
                  ].map((srv) => (
                    <a
                      key={srv.path}
                      href={srv.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(srv.path);
                      }}
                      className="rounded-xl bg-slate-50 hover:bg-teal-50/60 border border-slate-200 hover:border-[#0F766E]/50 p-3 transition-colors group flex flex-col justify-between gap-1"
                    >
                      <span className="font-bold text-[#0A192F] group-hover:text-[#0F766E] inline-flex items-center justify-between gap-2">
                        <span>{srv.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                      </span>
                      <span className="text-[11.5px] text-slate-600 leading-relaxed">
                        {srv.desc}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </section>

            {/* Crawlable Country-Wise Attestation, Apostille & Translation Matrix (Top 12 Destinations) */}
            {countryMatrixEntries.length > 0 && (
              <section
                aria-labelledby="doc-country-matrix-heading"
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs"
              >
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                    Country-Wise Route &amp; Translation Guide
                  </span>
                  <h2
                    id="doc-country-matrix-heading"
                    className="text-lg sm:text-xl font-bold text-[#0A192F] font-display"
                  >
                    {doc.shortChipLabel} Apostille &amp; Attestation by Destination Country
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Compare whether your Indian {doc.name} needs a Hague MEA Apostille, Embassy &amp; MOFA legalization, or special treaty verification plus certified translation for top international destinations:
                  </p>
                </div>

                {/* Mobile Zero-Slide Compact Country Accordion (< md) */}
                <MobileCountryMatrixAccordion
                  docShortLabel={doc.shortChipLabel}
                  entries={countryMatrixEntries}
                  fallbackCategory={fallbackCategory}
                  onNavigate={onNavigate}
                />

                {/* Desktop Full Comparison Table (md and up) */}
                <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#0A192F] text-white">
                        <th className="py-2.5 px-3 font-bold w-[22%]">Destination Country</th>
                        <th className="py-2.5 px-3 font-bold w-[15%]">Required Pathway</th>
                        <th className="py-2.5 px-3 font-bold w-[38%]">Verified Route for {doc.shortChipLabel}</th>
                        <th className="py-2.5 px-3 font-bold w-[25%]">Translation Rule</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {countryMatrixEntries.map((country) => {
                        const kind = getRouteKindLabel(country);
                        const actionWord = country.isApostilleMember
                          ? "Apostille"
                          : "Attestation";
                        const guidanceText =
                          country.categoryGuidance?.[fallbackCategory] ||
                          country.routeOverview;
                        return (
                          <tr key={country.canonicalSlug} className="hover:bg-slate-50/80">
                            <td className="py-3 px-3 align-top">
                              <a
                                href={`/countries/${country.canonicalSlug}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  onNavigate(`/countries/${country.canonicalSlug}`);
                                }}
                                className="inline-flex items-start gap-2 font-bold text-[#0A192F] hover:text-[#0F766E] hover:underline leading-snug"
                              >
                                <span className="mt-0.5 shrink-0">
                                  <CountryFlag
                                    isoCode={country.isoCode}
                                    countryName={country.name}
                                    size="sm"
                                  />
                                </span>
                                <span>
                                  {doc.shortChipLabel} {actionWord} for {country.shortName}
                                </span>
                              </a>
                            </td>
                            <td className="py-3 px-3 align-top whitespace-nowrap">
                              <span
                                className={`inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                                  kind.tone === "teal"
                                    ? "bg-teal-50 text-[#0F766E] border border-teal-200"
                                    : kind.tone === "amber"
                                    ? "bg-amber-50 text-amber-800 border border-amber-200"
                                    : "bg-indigo-50 text-indigo-800 border border-indigo-200"
                                }`}
                              >
                                {kind.label}
                              </span>
                            </td>
                            <td className="py-3 px-3 align-top text-slate-700 leading-relaxed">
                              {guidanceText}
                            </td>
                            <td className="py-3 px-3 align-top text-slate-600 leading-relaxed">
                              {country.translationRequirement}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Destination Country Example Scenarios */}
            {doc.destinationExamples && doc.destinationExamples.length > 0 && (
              <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs">
                <div className="space-y-1">
                  <h2 className="text-lg sm:text-xl font-bold text-[#0A192F] font-display">
                    Real-World Country Requirements for {doc.shortChipLabel}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    How foreign embassies, universities, and immigration authorities review this exact document:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {doc.destinationExamples.map((scenario, idx) => (
                    <a
                      key={idx}
                      href={scenario.countrySlug}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(scenario.countrySlug);
                      }}
                      className="rounded-xl bg-[#F3F4F6]/80 hover:bg-teal-50/60 border border-slate-200 hover:border-[#0F766E]/50 p-4 transition-all group flex flex-col justify-between gap-2"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#0A192F] group-hover:text-[#0F766E]">
                            {scenario.country}
                          </span>
                          <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#0F766E] shrink-0">
                            {scenario.treatyType}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-slate-800">
                          {scenario.pathwaySummary}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {scenario.notes}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F766E] pt-1">
                        <span>Open {scenario.country} Guide</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* Required Supporting Documents Checklist */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-xl font-bold text-[#0A192F] font-display">
                  Documents Required for {doc.shortChipLabel} Authentication
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Keep these items ready before courier dispatch or counter submission in New Delhi:
                </p>
              </div>
              <ul className="space-y-2.5">
                {doc.requiredSupportingDocs.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Common Rejection Pitfalls */}
            <section className="bg-white rounded-2xl border border-amber-200/90 p-5 sm:p-7 space-y-4 shadow-2xs">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                <h2 className="text-lg sm:text-xl font-bold text-[#0A192F] font-display">
                  Common Rejection Reasons &amp; How We Prevent Them
                </h2>
              </div>
              <ul className="space-y-2.5">
                {doc.commonRejectionPitfalls.map((pitfall, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed bg-amber-50/50 border border-amber-100 rounded-xl p-3"
                  >
                    <span className="font-bold text-amber-700 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{pitfall}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 4-Step Authentication Process */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs">
              <div className="space-y-1">
                <h2
                  id="doc-process-heading"
                  className="text-lg sm:text-xl font-bold text-[#0A192F] font-display"
                >
                  Step-by-Step Process for {doc.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  From pre-submission WhatsApp audit to insured return delivery across India and overseas:
                </p>
              </div>
              <div className="space-y-3">
                {doc.steps.map((st) => (
                  <div
                    key={st.stepNumber}
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F3F4F6]/80 border border-slate-200/90"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#0A192F] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                      {st.stepNumber}
                    </div>
                    <div className="space-y-1 min-w-0">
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
            </section>

            {/* Clean Single Document WhatsApp Call-to-Action */}
            <DocumentWhatsAppCTA
              documentName={doc.name}
              documentCategory={doc.category}
              slug={doc.slug}
            />

            {/* Unique Document FAQs */}
            <FAQAccordion
              title={`Frequently Asked Questions — ${doc.name}`}
              items={doc.faqs}
            />

            {/* Other Documents in the Same Category */}
            {siblingDocs.length > 0 && (
              <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#0A192F] font-display">
                      More {categoryMeta?.label || doc.categoryLabel} Guides
                    </h2>
                    <p className="text-xs text-slate-500">
                      Explore dedicated attestation guides for other documents in this category:
                    </p>
                  </div>
                  <a
                    href="/#route-finder"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/#route-finder");
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] hover:underline"
                  >
                    <Compass className="w-3.5 h-3.5 shrink-0" />
                    <span>Open Route Finder</span>
                  </a>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {siblingDocs.map((sib) => (
                    <a
                      key={sib.id}
                      href={sib.slug}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(sib.slug);
                      }}
                      className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-teal-50/70 border border-slate-200 hover:border-[#0F766E]/50 transition-colors flex items-center justify-between gap-2 text-xs font-bold text-[#0A192F] hover:text-[#0F766E]"
                    >
                      <span className="leading-snug">{sib.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  ))}
                </div>
              </section>
            )}
          </main>

          {/* Right 4-Column Sticky Authority & References Sidebar */}
          <aside className="lg:col-span-4 min-w-0 space-y-5 lg:sticky lg:top-20">
            {/* Physical Custody & Live Tracking Summary Card */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Original Document Handling</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Every physical certificate received at our Mayur Vihar Phase 1, New Delhi desk is logged on CCTV, sleeved in waterproof rigid folders, and tracked live with an FGA Tracking ID.
              </p>
              <div className="pt-1 flex flex-col gap-2 text-xs">
                <a
                  href="/document-safety"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/document-safety");
                  }}
                  className="font-bold text-[#0A192F] hover:text-[#0F766E] inline-flex items-center justify-between py-1.5 border-b border-slate-100"
                >
                  <span>Document Safety &amp; Lamination Protocol</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                </a>
                <a
                  href="/track-document"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/track-document");
                  }}
                  className="font-bold text-[#0A192F] hover:text-[#0F766E] inline-flex items-center justify-between py-1.5"
                >
                  <span>Track Existing Order Status</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                </a>
              </div>
            </div>

            {/* Related Guides & Official Government Citations */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-2xs">
              {doc.relatedLinks && doc.relatedLinks.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#0A192F] font-display">
                    Related Service &amp; Authority Guides
                  </h3>
                  <div className="space-y-2">
                    {doc.relatedLinks.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.slug}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(link.slug);
                        }}
                        className="p-3 rounded-xl bg-slate-50 hover:bg-teal-50/60 border border-slate-200 hover:border-[#0F766E]/40 transition-colors flex items-center justify-between gap-2 group"
                      >
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F766E] block">
                            {link.tag}
                          </span>
                          <span className="text-xs font-bold text-[#0A192F] group-hover:text-[#0F766E] block leading-snug">
                            {link.title}
                          </span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {doc.officialCitations && doc.officialCitations.length > 0 && (
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0A192F]">
                    <Globe2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                    <span>Official Sources &amp; Treaty References</span>
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    {doc.officialCitations.map((src, idx) => (
                      <li key={idx}>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#0F766E] hover:underline font-medium break-all"
                        >
                          <span>{src.label}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

interface MobileCountryMatrixAccordionProps {
  docShortLabel: string;
  entries: CountryDirectoryEntry[];
  fallbackCategory: "educational" | "personal" | "commercial";
  onNavigate: (path: string) => void;
}

const MobileCountryMatrixAccordion: React.FC<MobileCountryMatrixAccordionProps> = ({
  docShortLabel,
  entries,
  fallbackCategory,
  onNavigate,
}) => {
  const [expandedSlugs, setExpandedSlugs] = useState<string[]>(() =>
    entries[0] ? [entries[0].canonicalSlug] : []
  );

  const allExpanded = entries.length > 0 && expandedSlugs.length === entries.length;

  const toggleCountry = (slug: string) => {
    setExpandedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const toggleAll = () => {
    setExpandedSlugs(
      allExpanded
        ? entries[0]
          ? [entries[0].canonicalSlug]
          : []
        : entries.map((c) => c.canonicalSlug)
    );
  };

  return (
    <div className="md:hidden space-y-2">
      <div className="flex items-center justify-between gap-2 px-0.5">
        <span className="text-[11px] font-medium text-slate-500">
          Tap any country to view full route &amp; translation rule
        </span>
        <button
          type="button"
          onClick={toggleAll}
          className="text-[11px] font-semibold text-[#0F766E] hover:text-[#0A192F] cursor-pointer shrink-0 transition-colors"
        >
          {allExpanded ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-200 overflow-hidden">
        {entries.map((country) => {
          const isOpen = expandedSlugs.includes(country.canonicalSlug);
          const kind = getRouteKindLabel(country);
          const actionWord = country.isApostilleMember ? "Apostille" : "Attestation";
          const guidanceText =
            country.categoryGuidance?.[fallbackCategory] || country.routeOverview;

          return (
            <div key={country.canonicalSlug} className="bg-white">
              <button
                type="button"
                onClick={() => toggleCountry(country.canonicalSlug)}
                aria-expanded={isOpen}
                className="w-full px-3.5 py-3 flex items-center justify-between gap-2.5 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <CountryFlag
                    isoCode={country.isoCode}
                    countryName={country.name}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold text-[#0A192F] leading-snug block truncate">
                      {country.shortName}
                    </span>
                    <span
                      className={`text-[10.5px] font-semibold block leading-tight mt-0.5 ${
                        kind.tone === "teal"
                          ? "text-[#0F766E]"
                          : kind.tone === "amber"
                          ? "text-amber-800"
                          : "text-indigo-700"
                      }`}
                    >
                      {kind.label}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                    isOpen ? "rotate-180 text-[#0F766E]" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-3.5 pb-3.5 pt-2 bg-slate-50/70 border-t border-slate-100 space-y-2.5 text-xs">
                  <div className="space-y-0.5">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 block">
                      Verified Route for {docShortLabel}
                    </span>
                    <p className="text-slate-700 leading-relaxed">{guidanceText}</p>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 block">
                      Translation Rule
                    </span>
                    <p className="text-slate-600 leading-relaxed">
                      {country.translationRequirement}
                    </p>
                  </div>

                  <div className="pt-1">
                    <a
                      href={`/countries/${country.canonicalSlug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/countries/${country.canonicalSlug}`);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:text-[#0A192F] hover:underline"
                    >
                      <span>
                        {docShortLabel} {actionWord} for {country.shortName} — Full Guide
                      </span>
                      <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

