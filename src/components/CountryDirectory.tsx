import React, { useState, useMemo, useEffect, useCallback, useRef } from "react";
import {
  COUNTRY_DIRECTORY,
  PRIORITY_12_COUNTRIES,
  CountryDirectoryEntry,
  CountryContinent,
  MEA_PROTOCOL_REFERENCE_URL,
} from "../data/countryDirectory";
import { getRotatingPopularItems } from "../data/visaChecklists";
import { getWhatsAppUrl, BUSINESS_CONFIG } from "../config/business";
import { syncCurrentHistoryUrlSearch } from "../utils/smartBackNavigation";
import {
  anchorElementAfterCollapse,
  dismissKeyboardAndScrollToResults,
} from "../utils/scrollAnchor";
import { saveScrollPositionForUrl } from "../hooks/useScrollRestoration";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
  isHiddenDropdownCountry,
} from "../utils/countryRestrictions";
import { scoreCountryFuzzyMatch } from "../utils/fuzzyCountrySearch";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { CountryFlag } from "./CountryFlag";
import {
  Search,
  Globe2,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Compass,
  RotateCcw,
  X,
  ShieldAlert,
  Stamp,
  Landmark,
} from "lucide-react";

interface CountryDirectoryProps {
  onNavigate: (path: string) => void;
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const CONTINENT_OPTIONS: Array<"All" | CountryContinent> = [
  "All",
  "Middle East & GCC",
  "Europe",
  "North America",
  "Asia-Pacific",
  "Africa",
  "South America",
];

const CONTINENT_TO_SLUG: Record<CountryContinent, string> = {
  "Middle East & GCC": "middle-east",
  Europe: "europe",
  "North America": "north-america",
  "Asia-Pacific": "asia-pacific",
  Africa: "africa",
  "South America": "south-america",
};

const SLUG_TO_CONTINENT: Record<string, CountryContinent> = {
  "middle-east": "Middle East & GCC",
  "middle-east-gcc": "Middle East & GCC",
  gcc: "Middle East & GCC",
  europe: "Europe",
  "north-america": "North America",
  "asia-pacific": "Asia-Pacific",
  asia: "Asia-Pacific",
  africa: "Africa",
  "south-america": "South America",
};

interface DirectoryUrlState {
  searchQuery: string;
  selectedContinent: "All" | CountryContinent;
  selectedRouteType: "all" | "apostille" | "embassy";
  selectedLetter: string;
  showAllCountries: boolean;
  showConfirmationCountries: boolean;
}

function parseDirectoryStateFromUrl(): DirectoryUrlState {
  if (typeof window === "undefined") {
    return {
      searchQuery: "",
      selectedContinent: "All",
      selectedRouteType: "all",
      selectedLetter: "ALL",
      showAllCountries: false,
      showConfirmationCountries: true,
    };
  }

  const params = new URLSearchParams(window.location.search);
  const rawSearch = params.get("search") || params.get("q") || "";
  const rawFilter = (params.get("filter") || params.get("continent") || "")
    .trim()
    .toLowerCase();

  let selectedContinent: "All" | CountryContinent = "All";
  if (rawFilter) {
    if (SLUG_TO_CONTINENT[rawFilter]) {
      selectedContinent = SLUG_TO_CONTINENT[rawFilter];
    } else {
      const exact = CONTINENT_OPTIONS.find(
        (c) => c !== "All" && c.toLowerCase() === rawFilter
      );
      if (exact && exact !== "All") {
        selectedContinent = exact;
      }
    }
  }

  const rawRoute = (params.get("route") || "").trim().toLowerCase();
  const selectedRouteType: "all" | "apostille" | "embassy" =
    rawRoute === "apostille" || rawRoute === "embassy" ? rawRoute : "all";

  const rawLetter = (params.get("letter") || "").trim().toUpperCase();
  const selectedLetter =
    rawLetter.length === 1 && /^[A-Z]$/.test(rawLetter) ? rawLetter : "ALL";

  const showAllCountries = params.get("all") === "1";
  const showConfirmationCountries = params.get("confirm") !== "0";

  return {
    searchQuery: rawSearch,
    selectedContinent,
    selectedRouteType,
    selectedLetter,
    showAllCountries,
    showConfirmationCountries,
  };
}

function serializeDirectoryStateToSearch(state: DirectoryUrlState): string {
  const params = new URLSearchParams();
  const trimmedSearch = state.searchQuery.trim();
  if (trimmedSearch) {
    params.set("search", trimmedSearch);
  }
  if (state.selectedContinent !== "All") {
    params.set("filter", CONTINENT_TO_SLUG[state.selectedContinent]);
  }
  if (state.selectedRouteType !== "all") {
    params.set("route", state.selectedRouteType);
  }
  if (state.selectedLetter !== "ALL") {
    params.set("letter", state.selectedLetter);
  }
  if (state.showAllCountries) {
    params.set("all", "1");
  }
  if (!state.showConfirmationCountries) {
    params.set("confirm", "0");
  }
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export const CountryDirectory: React.FC<CountryDirectoryProps> = React.memo(({
  onNavigate,
}) => {
  const initialStateRef = useRef<DirectoryUrlState | null>(null);
  if (initialStateRef.current === null) {
    initialStateRef.current = parseDirectoryStateFromUrl();
  }

  const [searchQuery, setSearchQuery] = useState<string>(() =>
    isBlockedDestinationQuery(initialStateRef.current?.searchQuery || "")
      ? ""
      : initialStateRef.current?.searchQuery || ""
  );
  const [blockedSearchNotice, setBlockedSearchNotice] = useState<string>(() =>
    isBlockedDestinationQuery(initialStateRef.current?.searchQuery || "")
      ? BLOCKED_DESTINATION_MESSAGE
      : ""
  );
  const [selectedLetter, setSelectedLetter] = useState<string>(
    initialStateRef.current.selectedLetter
  );
  const [selectedContinent, setSelectedContinent] = useState<
    "All" | CountryContinent
  >(initialStateRef.current.selectedContinent);
  const [selectedRouteType, setSelectedRouteType] = useState<
    "all" | "apostille" | "embassy"
  >(initialStateRef.current.selectedRouteType);
  // Default to including countries requiring confirmation so full global missions are browsable by default
  const [showConfirmationCountries, setShowConfirmationCountries] =
    useState<boolean>(initialStateRef.current.showConfirmationCountries);
  const [showAllCountries, setShowAllCountries] = useState<boolean>(
    initialStateRef.current.showAllCountries
  );

  const isSyncingFromPopStateRef = useRef<boolean>(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const resultsSectionRef = useRef<HTMLDivElement | null>(null);

  // Persist current search & filter state into URL query parameters (e.g. ?search=UAE&filter=middle-east)
  // Uses history.replaceState so Back returns cleanly to the previous page while preserving filters
  useEffect(() => {
    if (isSyncingFromPopStateRef.current) {
      isSyncingFromPopStateRef.current = false;
      return;
    }
    const nextSearch = serializeDirectoryStateToSearch({
      searchQuery,
      selectedContinent,
      selectedRouteType,
      selectedLetter,
      showAllCountries,
      showConfirmationCountries,
    });
    syncCurrentHistoryUrlSearch(nextSearch);
  }, [
    searchQuery,
    selectedContinent,
    selectedRouteType,
    selectedLetter,
    showAllCountries,
    showConfirmationCountries,
  ]);

  // Restore search & filters automatically from URL on browser Back / Forward (popstate)
  useEffect(() => {
    const handlePopStateSync = () => {
      const restored = parseDirectoryStateFromUrl();
      isSyncingFromPopStateRef.current = true;
      setSearchQuery(restored.searchQuery);
      setSelectedContinent(restored.selectedContinent);
      setSelectedRouteType(restored.selectedRouteType);
      setSelectedLetter(restored.selectedLetter);
      setShowAllCountries(restored.showAllCountries);
      setShowConfirmationCountries(restored.showConfirmationCountries);
    };
    window.addEventListener("popstate", handlePopStateSync);
    return () => window.removeEventListener("popstate", handlePopStateSync);
  }, []);

  // Save exact scroll position against current filtered URL before opening any Country Detail page
  const handleNavigateToCountry = useCallback(
    (targetPath: string) => {
      const nextSearch = serializeDirectoryStateToSearch({
        searchQuery,
        selectedContinent,
        selectedRouteType,
        selectedLetter,
        showAllCountries,
        showConfirmationCountries,
      });
      syncCurrentHistoryUrlSearch(nextSearch);
      saveScrollPositionForUrl();
      onNavigate(targetPath);
    },
    [
      onNavigate,
      searchQuery,
      selectedContinent,
      selectedRouteType,
      selectedLetter,
      showAllCountries,
      showConfirmationCountries,
    ]
  );

  const handleCardKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLElement>, action: () => void) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        e.stopPropagation();
        action();
      }
    },
    []
  );

  // Base pool of countries (excludes operationally restricted regions & hidden destinations)
  const activeCountryPool = useMemo(() => {
    const visibleDirectory = COUNTRY_DIRECTORY.filter(
      (c) =>
        !isHiddenDropdownCountry({
          slug: c.slug,
          canonicalSlug: c.canonicalSlug,
          name: c.name,
          shortName: c.shortName,
          isoCode: c.isoCode,
        })
    );
    if (showConfirmationCountries) {
      return visibleDirectory;
    }
    return visibleDirectory.filter(
      (c) => c.verificationStatus !== "Route requires confirmation"
    );
  }, [showConfirmationCountries]);

  // Compute which letters exist in the active pool
  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const country of activeCountryPool) {
      set.add(country.firstLetter.toUpperCase());
    }
    return set;
  }, [activeCountryPool]);

  const { filteredCountries, isFuzzyFallbackSearch } = useMemo(() => {
    const rawQ = searchQuery.trim();
    const isSearching = rawQ.length > 0;

    if (isSearching) {
      const exactOrDirect: Array<{ country: CountryDirectoryEntry; score: number }> = [];
      const fuzzyOnly: Array<{ country: CountryDirectoryEntry; score: number }> = [];

      for (const country of activeCountryPool) {
        const res = scoreCountryFuzzyMatch(rawQ, {
          name: country.name,
          shortName: country.shortName,
          isoCode: country.isoCode,
          continent: country.continent,
          routeBadge: country.routeBadge,
          aliases: country.aliases,
        });
        if (!res.matched) continue;
        if (res.isFuzzyOnly) {
          fuzzyOnly.push({ country, score: res.score });
        } else {
          exactOrDirect.push({ country, score: res.score });
        }
      }

      if (exactOrDirect.length > 0) {
        exactOrDirect.sort(
          (a, b) =>
            b.score - a.score ||
            (a.country.priorityOrder || 99) - (b.country.priorityOrder || 99) ||
            a.country.name.localeCompare(b.country.name)
        );
        return {
          filteredCountries: exactOrDirect.map((item) => item.country),
          isFuzzyFallbackSearch: false,
        };
      }

      fuzzyOnly.sort(
        (a, b) =>
          b.score - a.score ||
          (a.country.priorityOrder || 99) - (b.country.priorityOrder || 99) ||
          a.country.name.localeCompare(b.country.name)
      );
      return {
        filteredCountries: fuzzyOnly.slice(0, 8).map((item) => item.country),
        isFuzzyFallbackSearch: fuzzyOnly.length > 0,
      };
    }

    const list = activeCountryPool.filter((country) => {
      if (
        selectedLetter !== "ALL" &&
        country.firstLetter.toUpperCase() !== selectedLetter
      ) {
        return false;
      }
      if (
        selectedContinent !== "All" &&
        country.continent !== selectedContinent
      ) {
        return false;
      }
      if (selectedRouteType === "apostille" && !country.isApostilleMember) {
        return false;
      }
      if (selectedRouteType === "embassy" && country.isApostilleMember) {
        return false;
      }
      return true;
    });

    if (selectedLetter === "ALL") {
      return {
        filteredCountries: [...list].sort((a, b) => {
          if (a.isPriority12 && b.isPriority12) {
            return (a.priorityOrder || 99) - (b.priorityOrder || 99);
          }
          if (a.isPriority12) return -1;
          if (b.isPriority12) return 1;
          return a.name.localeCompare(b.name);
        }),
        isFuzzyFallbackSearch: false,
      };
    }
    return { filteredCountries: list, isFuzzyFallbackSearch: false };
  }, [
    activeCountryPool,
    searchQuery,
    selectedLetter,
    selectedContinent,
    selectedRouteType,
  ]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedLetter("ALL");
    setSelectedContinent("All");
    setSelectedRouteType("all");
    setShowConfirmationCountries(true);
  };

  const dismissSearchKeyboard = useCallback(() => {
    searchInputRef.current?.blur();
  }, []);

  const handleSearchSubmit = useCallback(
    (e?: React.FormEvent) => {
      if (e) e.preventDefault();
      dismissKeyboardAndScrollToResults(
        resultsSectionRef.current,
        searchInputRef.current,
        96
      );
    },
    []
  );

  const getStatusBadgeClasses = (
    status: CountryDirectoryEntry["verificationStatus"]
  ) => {
    if (status === "Verified") {
      return "bg-emerald-50 text-emerald-800 border-emerald-200";
    }
    if (status === "Partially Verified") {
      return "bg-teal-50 text-teal-800 border-teal-200";
    }
    return "bg-amber-50 text-amber-900 border-amber-200";
  };

  const isSearchingDestinations = searchQuery.trim().length > 0;

  const destinationFilterControls = (
    <>
      {/* Segmented Authentication Route Switcher */}
      <div
        role="group"
        aria-label="Filter by authentication route"
        className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100/90 border border-slate-200/80"
      >
        <button
          type="button"
          aria-pressed={selectedRouteType === "all"}
          onClick={() => {
            dismissSearchKeyboard();
            setSelectedRouteType("all");
          }}
          className={`min-h-[38px] inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1 ${
            selectedRouteType === "all"
              ? "bg-[#0A192F] text-white shadow-xs"
              : "text-slate-600 hover:text-[#0A192F] hover:bg-white/70"
          }`}
        >
          <Globe2 aria-hidden="true" className="w-3.5 h-3.5 shrink-0 hidden sm:inline-block" />
          <span>All Routes</span>
        </button>

        <button
          type="button"
          aria-pressed={selectedRouteType === "apostille"}
          onClick={() => {
            dismissSearchKeyboard();
            setSelectedRouteType("apostille");
          }}
          className={`min-h-[38px] inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1 ${
            selectedRouteType === "apostille"
              ? "bg-[#0F766E] text-white shadow-xs"
              : "text-[#0F766E] hover:bg-teal-50/90"
          }`}
        >
          <Stamp aria-hidden="true" className="w-3.5 h-3.5 shrink-0 hidden sm:inline-block" />
          <span className="sm:hidden">Apostille</span>
          <span className="hidden sm:inline">Hague Apostille</span>
        </button>

        <button
          type="button"
          aria-pressed={selectedRouteType === "embassy"}
          onClick={() => {
            dismissSearchKeyboard();
            setSelectedRouteType("embassy");
          }}
          className={`min-h-[38px] inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1 ${
            selectedRouteType === "embassy"
              ? "bg-[#92600A] text-white shadow-xs"
              : "text-[#92600A] hover:bg-amber-50/90"
          }`}
        >
          <Landmark aria-hidden="true" className="w-3.5 h-3.5 shrink-0 hidden sm:inline-block" />
          <span className="sm:hidden">Embassy</span>
          <span className="hidden sm:inline">Embassy / MOFA</span>
        </button>
      </div>

      {/* Single-Row Horizontal Scrollable Region Filter */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500 shrink-0">
            Region
          </span>
          <div className="h-px flex-1 bg-slate-200/70" aria-hidden="true" />
        </div>

        <div
          role="group"
          aria-label="Filter by region"
          className="fga-horizontal-scroll flex items-center gap-1.5 overflow-x-auto pb-0.5 pr-6 sm:pr-0"
        >
          {CONTINENT_OPTIONS.map((cont) => {
            const active = selectedContinent === cont;
            return (
              <button
                key={cont}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  dismissSearchKeyboard();
                  setSelectedContinent(cont);
                }}
                className={`whitespace-nowrap shrink-0 min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer border focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1 ${
                  active
                    ? "bg-[#0A192F] text-white border-[#0A192F] shadow-2xs"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-teal-50/80 hover:text-[#0F766E] hover:border-teal-200"
                }`}
              >
                {cont === "All" ? "All Regions" : cont}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Single-Row Horizontal Scrollable A–Z Quick-Jump Ribbon */}
      <div className="space-y-1.5 pt-0.5 border-t border-slate-200/70">
        <div className="flex items-center justify-between gap-2 pt-2">
          <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">
            Quick Jump (A–Z)
          </span>
          <span className="text-[10.5px] font-medium text-slate-400 sm:hidden">
            Swipe →
          </span>
        </div>

        <div
          role="group"
          aria-label="Alphabetical country filter"
          className="fga-horizontal-scroll flex items-center gap-1 overflow-x-auto pb-0.5 pr-12 sm:pr-0"
        >
          <button
            type="button"
            aria-pressed={selectedLetter === "ALL"}
            onClick={() => {
              dismissSearchKeyboard();
              setSelectedLetter("ALL");
            }}
            className={`shrink-0 h-8 px-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1 ${
              selectedLetter === "ALL"
                ? "bg-[#0A192F] text-white shadow-2xs"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
            }`}
          >
            All ({activeCountryPool.length})
          </button>
          {ALPHABET.map((letter) => {
            const hasCountries = availableLetters.has(letter);
            const isSelected = selectedLetter === letter;
            return (
              <button
                key={letter}
                type="button"
                disabled={!hasCountries}
                aria-pressed={isSelected}
                aria-label={`Filter countries starting with ${letter}`}
                onClick={() => {
                  dismissSearchKeyboard();
                  setSelectedLetter(isSelected ? "ALL" : letter);
                }}
                className={`shrink-0 w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1 ${
                  isSelected
                    ? "bg-[#0F766E] text-white shadow-2xs cursor-pointer"
                    : hasCountries
                    ? "bg-white text-slate-700 border border-slate-200/90 hover:bg-teal-50 hover:text-teal-900 hover:border-teal-200 cursor-pointer"
                    : "bg-slate-50 text-slate-300 border border-slate-100 cursor-not-allowed"
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  return (
    <section
      id="country-directory"
      aria-labelledby="country-directory-heading"
      className="w-full max-w-7xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-xs px-4 py-4 sm:px-7 sm:py-5 space-y-5 scroll-mt-24"
    >
      {/* Directory Header & Priority 12 Quick Access */}
      <div className="space-y-4 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200/80">
          <Globe2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
          <span>Country-Wise Apostille &amp; Embassy Legalization Directory</span>
        </div>

        <h2
          id="country-directory-heading"
          className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-serif tracking-tight"
        >
          Explore Attestation &amp; Apostille Services by Destination Country
        </h2>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
          Search by country name, filter by continent or authentication route (Hague Apostille Convention vs. Embassy Legalization &amp; MOFA Attestation), or browse alphabetically (A–Z). Select any supported country to open its dedicated step-by-step requirements page.
        </p>

        {/* Priority 12 Destination Countries Quick Bar */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A192F]">
              12 Priority Destination Countries
            </span>
            <span className="text-[11px] text-[#0F766E] font-semibold">
              Direct Country Landing Pages
            </span>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 list-none m-0 p-0">
            {PRIORITY_12_COUNTRIES.map((country) => {
              const targetUrl = `/countries/${country.canonicalSlug}`;
              return (
                <li key={country.slug} className="flex min-w-0">
                  <a
                    href={targetUrl}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigateToCountry(targetUrl);
                    }}
                    onKeyDown={(e) =>
                      handleCardKeyDown(e, () =>
                        handleNavigateToCountry(targetUrl)
                      )
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-white hover:bg-teal-50/80 active:bg-teal-100/80 active:scale-[0.97] border border-slate-200 hover:border-[#0F766E] transition-all duration-150 flex items-center justify-between gap-1.5 group shadow-2xs cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <CountryFlag
                        isoCode={country.isoCode}
                        countryName={country.shortName}
                        size="sm"
                      />
                      <span className="text-xs font-bold text-[#0A192F] group-hover:text-[#0F766E] truncate">
                        {country.shortName}
                      </span>
                    </div>
                    <ArrowRight aria-hidden="true" className="w-3 h-3 text-slate-400 group-hover:text-[#0F766E] shrink-0" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Executive Search, Route Switcher, Region Strip & Compact A–Z Console */}
      <div
        data-keyboard-scroll-target="true"
        className="rounded-2xl bg-gradient-to-br from-[#0A192F]/[0.03] via-white to-teal-50/40 border border-slate-200/90 p-3.5 sm:p-5 shadow-xs space-y-3.5"
      >
        {/* Primary Spotlight Search Form */}
        <form
          role="search"
          onSubmit={handleSearchSubmit}
          className="space-y-2"
        >
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="country-directory-search"
              className="text-[11px] font-extrabold uppercase tracking-wider text-[#0A192F] flex items-center gap-1.5 min-w-0"
            >
              <Globe2 aria-hidden="true" className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
              <span className="truncate">Search Destinations</span>
            </label>

            <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
              <span
                role="status"
                aria-live="polite"
                className="text-[11px] font-semibold text-slate-500"
              >
                <strong className="text-[#0A192F] font-extrabold">
                  {filteredCountries.length}
                </strong>{" "}
                {filteredCountries.length === 1 ? "country" : "countries"}
              </span>

              {(searchQuery ||
                selectedLetter !== "ALL" ||
                selectedContinent !== "All" ||
                selectedRouteType !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    dismissSearchKeyboard();
                    handleResetFilters();
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors cursor-pointer rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                >
                  <RotateCcw aria-hidden="true" className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <div className="relative flex items-center rounded-xl bg-white border-2 border-[#0A192F]/15 hover:border-slate-300 focus-within:border-[#0F766E] focus-within:ring-4 focus-within:ring-teal-500/12 shadow-sm transition-all duration-200 p-1.5 gap-1.5">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-slate-400 ml-2 shrink-0 pointer-events-none"
            />

            <input
              ref={searchInputRef}
              id="country-directory-search"
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              value={searchQuery}
              onChange={(e) => {
                const nextVal = e.target.value;
                if (isBlockedDestinationQuery(nextVal)) {
                  setSearchQuery("");
                  setBlockedSearchNotice(BLOCKED_DESTINATION_MESSAGE);
                  return;
                }
                if (blockedSearchNotice) setBlockedSearchNotice("");
                setSearchQuery(nextVal);
                if (nextVal.trim() !== "" && selectedLetter !== "ALL") {
                  setSelectedLetter("ALL");
                }
              }}
              placeholder="Search country (UAE, UK, China...)"
              className="w-full min-w-0 py-2 sm:py-2.5 px-1 bg-transparent text-sm sm:text-[15px] font-medium text-[#0A192F] placeholder:text-slate-400 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setBlockedSearchNotice("");
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-[#0A192F] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <X aria-hidden="true" className="w-4 h-4" />
              </button>
            )}

            <button
              type="submit"
              aria-label="Search destination countries"
              className={`h-9 sm:h-10 px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 shrink-0 transition-all duration-150 cursor-pointer shadow-2xs focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1 ${
                searchQuery.trim().length > 0
                  ? "bg-[#0F766E] hover:bg-[#0d655e] text-white"
                  : "bg-[#0A192F] hover:bg-[#0F766E] text-white"
              }`}
            >
              <Search aria-hidden="true" className="w-3.5 h-3.5 text-[#F3C969]" />
              <span>Search</span>
            </button>
          </div>

          {blockedSearchNotice && (
            <div
              role="alert"
              className="mt-2 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-bold text-red-700"
            >
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{blockedSearchNotice}</span>
            </div>
          )}
        </form>

        {!isSearchingDestinations && destinationFilterControls}
      </div>

      {/* Country Cards Grid */}
      <div ref={resultsSectionRef} className="scroll-mt-24 space-y-3">
        {searchQuery.trim() !== "" && (
          <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-teal-50/80 border border-teal-200/80 text-xs">
            <span className="font-semibold text-[#0A192F] truncate">
              {isFuzzyFallbackSearch ? "Closest matches for " : "Results for "}
              <strong className="text-[#0F766E]">
                &ldquo;{searchQuery.trim()}&rdquo;
              </strong>{" "}
              ({filteredCountries.length}{" "}
              {filteredCountries.length === 1 ? "match" : "matches"})
            </span>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                searchInputRef.current?.focus();
              }}
              className="text-[11px] font-bold text-[#0F766E] hover:text-[#0A192F] underline underline-offset-2 shrink-0 cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}

      {filteredCountries.length === 0 ? (
        <div className="p-8 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-3">
          <p className="text-sm font-bold text-slate-800">
            No matching documents or countries found.
          </p>
          <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
            Check the spelling or clear your current search and filters to browse all recognized destination countries.
          </p>
          <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleResetFilters}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[#0A192F] text-white text-xs sm:text-sm font-bold hover:bg-slate-800 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
            >
              Clear Search &amp; Reset Filters
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <ul className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 transition-all duration-300 ease-in-out list-none m-0 p-0">
            {(searchQuery.trim() !== "" ||
            selectedLetter !== "ALL" ||
            selectedContinent !== "All" ||
            selectedRouteType !== "all" ||
            showAllCountries
              ? filteredCountries
              : getRotatingPopularItems(filteredCountries, 4, 24)
            ).map((country) => {
              const detailPath = `/countries/${country.canonicalSlug}`;
              const isApostille = country.isApostilleMember;
              const waText = `Hello ${BUSINESS_CONFIG.shortName}, I need document attestation / apostille guidance for ${country.name}. Please confirm the required procedure and documents.`;

              return (
                <li key={country.slug} className="flex min-w-0">
                <article
                  onClick={() => handleNavigateToCountry(detailPath)}
                  className="rounded-2xl border border-slate-200/90 hover:border-[#0F766E] active:border-[#0F766E] bg-white hover:bg-teal-50/20 active:bg-gray-50 shadow-xs hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.985] transition-all duration-300 ease-out flex flex-col justify-between overflow-hidden group cursor-pointer select-none focus-within:ring-2 focus-within:ring-teal-500 focus-within:ring-offset-2 w-full"
                >
                  <a
                    href={detailPath}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleNavigateToCountry(detailPath);
                    }}
                    onKeyDown={(e) =>
                      handleCardKeyDown(e, () =>
                        handleNavigateToCountry(detailPath)
                      )
                    }
                    aria-label={`${country.name} — ${country.routeBadge}`}
                    className="p-4 sm:p-5.5 space-y-2 flex-1 block text-left rounded-t-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-inset"
                  >
                    {/* Top Row: Flag + Route Distinction Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <CountryFlag
                          isoCode={country.isoCode}
                          countryName={country.name}
                          size="md"
                          className="!w-11 !h-7 sm:!w-14 sm:!h-9 rounded-lg shadow-xs border border-slate-200/90 shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="hidden sm:inline text-[11px] font-semibold text-slate-500 truncate">
                          {country.continent}
                        </span>
                      </div>

                      <span
                        className={`px-2 sm:px-2.5 py-0.5 rounded-md text-[9px] sm:text-[10px] font-bold uppercase tracking-wider border shrink-0 ${
                          isApostille && !country.importantLegalNotice
                            ? "bg-teal-50 text-[#0F766E] border-teal-200"
                            : "bg-amber-50/90 text-[#92600A] border-amber-200"
                        }`}
                      >
                        {country.importantLegalNotice &&
                        country.slug !== "saudi-arabia"
                          ? "Special Rule"
                          : isApostille
                          ? "Apostille"
                          : "Embassy"}
                      </span>
                    </div>

                    {/* Country Name & Route Subtitle */}
                    <div>
                      <h3 className="text-[13px] sm:text-[16.5px] font-extrabold text-[#0B2545] group-hover:text-[#0F766E] transition-colors font-display leading-tight flex items-center justify-between gap-1.5 break-normal hyphens-none">
                        <span>{country.name}</span>
                      </h3>
                      <span className="text-[10.5px] sm:text-xs font-bold text-[#0F766E] block mt-0.5 leading-snug">
                        {country.routeBadge}
                      </span>
                    </div>

                    <p className="text-[10.5px] sm:text-xs text-slate-600 leading-snug line-clamp-2">
                      {country.summary}
                    </p>
                  </a>

                  {/* Card Footer: Compact Open Guide CTA + Pre-filled WhatsApp */}
                  <div className="px-4 sm:px-5.5 py-1.5 sm:py-2 bg-slate-50/90 border-t border-slate-100 flex items-center justify-between gap-2">
                    <a
                      href={detailPath}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleNavigateToCountry(detailPath);
                      }}
                      onKeyDown={(e) =>
                        handleCardKeyDown(e, () =>
                          handleNavigateToCountry(detailPath)
                        )
                      }
                      className="inline-flex items-center justify-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-md bg-[#0A192F] group-hover:bg-[#0F766E] group-active:bg-[#0F766E] text-white text-[9px] sm:text-[9.5px] font-semibold shadow-2xs active:opacity-70 active:scale-95 transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                    >
                      <span>Open Guide</span>
                      <ArrowRight aria-hidden="true" className="w-2.5 h-2.5 text-[#F3C969] group-hover:text-white group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </a>

                    <a
                      href={getWhatsAppUrl(waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Chat on WhatsApp about ${country.name} document attestation`}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 active:bg-emerald-200 text-emerald-900 border border-emerald-200 text-[10px] sm:text-[11px] font-bold active:opacity-70 active:scale-95 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                      title={`Enquire on WhatsApp for ${country.name}`}
                    >
                      <WhatsAppIcon aria-hidden="true" className="w-3.5 h-3.5 text-[#25D366]" />
                      <span className="hidden sm:inline">WhatsApp</span>
                    </a>
                  </div>
                </article>
                </li>
              );
            })}
          </ul>

          {searchQuery.trim() === "" &&
            selectedLetter === "ALL" &&
            selectedContinent === "All" &&
            selectedRouteType === "all" &&
            filteredCountries.length > 4 && (
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
                <span className="text-xs text-slate-500 font-medium">
                  Showing{" "}
                  <strong className="text-[#0A192F]">
                    {showAllCountries ? filteredCountries.length : 4}
                  </strong>{" "}
                  of{" "}
                  <strong className="text-[#0A192F]">
                    {filteredCountries.length}
                  </strong>{" "}
                  popular destination countries
                </span>

                <button
                  type="button"
                  aria-expanded={showAllCountries}
                  onClick={(e) => {
                    if (showAllCountries) {
                      anchorElementAfterCollapse(e.currentTarget);
                    }
                    setShowAllCountries((prev) => !prev);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A192F] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold shadow-xs transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  <span>
                    {showAllCountries
                      ? "Show 4 Popular Countries (Hide List)"
                      : `See All ${filteredCountries.length} Supported Countries`}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-[#F3C969] transition-transform duration-300 ${
                      showAllCountries ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            )}
        </div>
      )}
      </div>

      {/* Optional Reference Toggle for Additional Foreign Missions Requiring Case-by-Case Confirmation */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-700">
        <div className="space-y-1">
          <span className="font-bold text-[#0A192F] flex items-center gap-1.5">
            <ShieldAlert aria-hidden="true" className="w-4 h-4 text-[#0F766E] shrink-0" />
            <span>
              Looking for a destination country not shown in the verified list?
            </span>
          </span>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            {showConfirmationCountries
              ? "All supported destinations — including countries requiring prior consular confirmation — are included above."
              : "Currently showing only countries with verified Hague Apostille or established Embassy Legalization procedures above."}{" "}
            Referencing the{" "}
            <a
              href={MEA_PROTOCOL_REFERENCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0F766E] underline underline-offset-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              MEA Protocol Division Directory
            </a>
            , you can toggle between all missions and verified standard routes anytime.
          </p>
        </div>
        <button
          type="button"
          aria-pressed={showConfirmationCountries}
          onClick={(e) => {
            if (showConfirmationCountries) {
              anchorElementAfterCollapse(e.currentTarget);
            }
            setShowConfirmationCountries((prev) => !prev);
          }}
          className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-[#0A192F] text-xs font-bold shrink-0 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
        >
          {showConfirmationCountries
            ? "Show Only Verified Supported Countries"
            : "Include Countries Requiring Confirmation"}
        </button>
      </div>

      {/* Bottom Internal Link Bar to Document Route Finder */}
      <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#0A192F] text-white p-4 sm:p-5 rounded-xl">
        <div className="space-y-0.5">
          <p className="text-xs sm:text-sm font-bold text-white">
            Want to check step-by-step requirements by document type?
          </p>
          <p className="text-[11px] sm:text-xs text-slate-300">
            Use our interactive Document Route Finder or browse dedicated service pages for Apostille, Educational, Personal, and Commercial documents.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="/#route-finder"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/#route-finder");
            }}
            onKeyDown={(e) =>
              handleCardKeyDown(e, () => onNavigate("/#route-finder"))
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0F766E] hover:bg-teal-600 text-white text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A192F]"
          >
            <Compass aria-hidden="true" className="w-3.5 h-3.5 text-[#D49B27]" />
            <span>Open Document Route Finder</span>
          </a>
        </div>
      </div>
    </section>
  );
});

CountryDirectory.displayName = "CountryDirectory";
export default CountryDirectory;

