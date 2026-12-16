import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, MessageCircle, Search, ShieldAlert, X } from "lucide-react";
import {
  POPULAR_VISA_COUNTRY_SLUGS,
  VISA_CHECKLIST_COUNTRIES,
  type VisaCountryMeta,
  type VisaRouteTone,
} from "../data/visaChecklists";
import { CountryFlag } from "./CountryFlag";
import {
  MobileSearchSheet,
  markMobileSheetJustClosed,
  useIsMobileViewport,
  wasMobileSheetJustClosed,
} from "./MobileSearchSheet";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
} from "../utils/countryRestrictions";
import { getWhatsAppUrl } from "../config/business";

export interface VisaCountryComboboxProps {
  id?: string;
  value: string;
  onChange: (countrySlug: string) => void;
  countries?: VisaCountryMeta[];
  placeholder?: string;
  ariaLabel?: string;
  compact?: boolean;
  theme?: "light" | "dark";
}

function getToneClasses(tone: VisaRouteTone, isDark = false): string {
  if (isDark) {
    if (tone === "teal") {
      return "bg-teal-500/15 text-teal-200 border-teal-400/35";
    }
    if (tone === "navy") {
      return "bg-sky-500/15 text-sky-200 border-sky-400/35";
    }
    return "bg-amber-500/15 text-amber-200 border-amber-400/35";
  }
  if (tone === "teal") {
    return "bg-teal-50 text-teal-800 border-teal-200";
  }
  if (tone === "navy") {
    return "bg-[#0F172A]/5 text-[#0F172A] border-[#0F172A]/20";
  }
  return "bg-amber-50 text-amber-800 border-amber-200";
}

export const VisaCountryCombobox: React.FC<VisaCountryComboboxProps> = ({
  id,
  value,
  onChange,
  countries = VISA_CHECKLIST_COUNTRIES,
  placeholder = "Search country, city, or visa (e.g., Italy, Dubai, KSA, MBBS)...",
  ariaLabel = "Choose Destination Country",
  compact = false,
  theme = "light",
}) => {
  const isDark = theme === "dark";
  const autoId = useId();
  const controlId = id || autoId;
  const isMobileViewport = useIsMobileViewport();

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const desktopInputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const selectedCountry = useMemo(
    () =>
      countries.find((c) => c.countrySlug === value) ||
      countries[0],
    [countries, value]
  );

  const popularCountries = useMemo(() => {
    const bySlug = new Map(countries.map((c) => [c.countrySlug, c]));
    return POPULAR_VISA_COUNTRY_SLUGS.map((slug) => bySlug.get(slug)).filter(
      (item): item is VisaCountryMeta => Boolean(item)
    );
  }, [countries]);

  const alphabeticalCountries = useMemo(
    () =>
      [...countries].sort((a, b) =>
        a.countryName.localeCompare(b.countryName)
      ),
    [countries]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isBlockedQuery = useMemo(
    () =>
      normalizedQuery.length >= 2 &&
      isBlockedDestinationQuery(normalizedQuery),
    [normalizedQuery]
  );

  const filteredCountries = useMemo(() => {
    if (!normalizedQuery) return [];
    if (isBlockedQuery) return [];

    const scored: Array<{ country: VisaCountryMeta; score: number }> = [];
    for (const c of countries) {
      const name = c.countryName.toLowerCase();
      const slug = c.countrySlug.toLowerCase();
      const route = c.routeLabel.toLowerCase();
      const aliases = c.searchAliases;

      let score = 0;
      if (name === normalizedQuery || slug === normalizedQuery) {
        score = 100;
      } else if (name.startsWith(normalizedQuery) || slug.startsWith(normalizedQuery)) {
        score = 80;
      } else if (aliases.some((a) => a === normalizedQuery)) {
        score = 75;
      } else if (aliases.some((a) => a.startsWith(normalizedQuery))) {
        score = 65;
      } else if (name.includes(normalizedQuery)) {
        score = 50;
      } else if (aliases.some((a) => a.includes(normalizedQuery))) {
        score = 40;
      } else if (
        route.includes(normalizedQuery) ||
        c.primaryLanguage.toLowerCase().includes(normalizedQuery)
      ) {
        score = 25;
      }

      if (score > 0) {
        scored.push({ country: c, score });
      }
    }

    return scored
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return a.country.countryName.localeCompare(b.country.countryName);
      })
      .map((item) => item.country);
  }, [countries, normalizedQuery, isBlockedQuery]);

  // Flat list of currently displayed items for desktop keyboard navigation
  const flatNavigableItems = useMemo(() => {
    if (normalizedQuery) return filteredCountries;
    return [...popularCountries, ...alphabeticalCountries];
  }, [normalizedQuery, filteredCountries, popularCountries, alphabeticalCountries]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [normalizedQuery, isOpen]);

  useEffect(() => {
    if (!isOpen || isMobileViewport) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isOpen, isMobileViewport]);

  useEffect(() => {
    if (isOpen && !isMobileViewport) {
      requestAnimationFrame(() => {
        desktopInputRef.current?.focus();
      });
    }
  }, [isOpen, isMobileViewport]);

  const handleOpen = () => {
    if (wasMobileSheetJustClosed()) return;
    setSearchQuery("");
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setSearchQuery("");
  };

  const handleSelect = (countrySlug: string) => {
    if (isMobileViewport) {
      markMobileSheetJustClosed();
    }
    onChange(countrySlug);
    setIsOpen(false);
    setSearchQuery("");
  };

  const handleDesktopKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      handleClose();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (flatNavigableItems.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % flatNavigableItems.length);
      }
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (flatNavigableItems.length > 0) {
        setHighlightedIndex(
          (prev) =>
            (prev - 1 + flatNavigableItems.length) % flatNavigableItems.length
        );
      }
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const chosen = flatNavigableItems[highlightedIndex];
      if (chosen) {
        handleSelect(chosen.countrySlug);
      }
    }
  };

  const renderOptionRow = (
    country: VisaCountryMeta,
    flatIdx: number,
    keyPrefix: string
  ) => {
    const isSelected = country.countrySlug === value;
    const isHighlighted = !isMobileViewport && flatIdx === highlightedIndex;
    return (
      <button
        key={`${keyPrefix}-${country.countrySlug}`}
        type="button"
        role="option"
        aria-selected={isSelected}
        onClick={() => handleSelect(country.countrySlug)}
        onMouseEnter={() => {
          if (!isMobileViewport) setHighlightedIndex(flatIdx);
        }}
        className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors ${
          isSelected
            ? "bg-teal-50/90 text-[#0F172A] ring-1 ring-inset ring-teal-200"
            : isHighlighted
            ? "bg-slate-100 text-[#0F172A]"
            : "text-slate-700 hover:bg-slate-50"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <CountryFlag
            isoCode={country.isoCode}
            countryName={country.countryName}
            size="sm"
            className="!w-5 !h-3.5 rounded-xs shrink-0"
          />
          <span className="font-semibold text-sm text-[#0F172A] truncate">
            {country.countryName}
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-semibold whitespace-nowrap ${getToneClasses(
              country.routeTone
            )}`}
          >
            {country.routeLabel}
          </span>
          {isSelected && <Check className="w-4 h-4 text-teal-600 shrink-0" />}
        </div>
      </button>
    );
  };

  const renderOptionsBody = () => {
    if (isBlockedQuery) {
      return (
        <div className="p-4 text-left bg-amber-50 border border-amber-200 rounded-xl m-2">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-amber-900 leading-relaxed font-medium">
              {BLOCKED_DESTINATION_MESSAGE}
            </p>
          </div>
        </div>
      );
    }

    if (normalizedQuery) {
      if (filteredCountries.length === 0) {
        return (
          <div className="p-5 text-center space-y-3">
            <p className="text-sm font-semibold text-[#0F172A]">
              No checklist found for &ldquo;{searchQuery.trim()}&rdquo;
            </p>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
              We handle MEA Apostille &amp; Embassy Attestation for 125+ countries from our New Delhi desk.
            </p>
            <a
              href={getWhatsAppUrl(
                `Hi, I need visa document attestation guidance for ${searchQuery.trim()} from India.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Ask New Delhi Desk on WhatsApp
            </a>
          </div>
        );
      }

      return (
        <div className="p-1.5 space-y-0.5">
          <div className="px-2.5 pt-1 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Matching Destinations ({filteredCountries.length})
          </div>
          {filteredCountries.map((country, idx) =>
            renderOptionRow(country, idx, "search")
          )}
        </div>
      );
    }

    return (
      <div className="p-1.5 space-y-3">
        <div>
          <div className="px-2.5 pt-1 pb-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-teal-700">
            <span>Popular Visa Destinations</span>
            <span className="text-slate-400 font-semibold normal-case">
              Top {popularCountries.length}
            </span>
          </div>
          <div className="space-y-0.5">
            {popularCountries.map((country, idx) =>
              renderOptionRow(country, idx, "popular")
            )}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-2">
          <div className="px-2.5 pt-1 pb-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <span>All Countries (A–Z)</span>
            <span className="text-slate-400 font-semibold normal-case">
              {alphabeticalCountries.length} Countries
            </span>
          </div>
          <div className="space-y-0.5">
            {alphabeticalCountries.map((country, idx) =>
              renderOptionRow(
                country,
                popularCountries.length + idx,
                "alpha"
              )
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id={controlId}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => (isOpen ? handleClose() : handleOpen())}
        className={`w-full flex items-center justify-between gap-2 rounded-xl text-left transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-500/40 ${
          isDark
            ? "bg-slate-950 border border-teal-500/50 hover:border-teal-400 focus:border-teal-300 text-white"
            : "bg-white border border-slate-300 hover:border-teal-500 focus:border-teal-500 text-[#0F172A]"
        } ${compact ? "px-3 py-2.5 min-h-[44px]" : "px-3.5 py-2.5 min-h-[46px]"}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {selectedCountry && (
            <CountryFlag
              isoCode={selectedCountry.isoCode}
              countryName={selectedCountry.countryName}
              size="sm"
              className="!w-5 !h-3.5 rounded-xs shrink-0"
            />
          )}
          <span
            className={`text-sm font-bold truncate ${
              isDark ? "text-white" : "text-[#0F172A]"
            }`}
          >
            {selectedCountry ? selectedCountry.countryName : "Select Country"}
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {selectedCountry && (
            <span
              className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-semibold whitespace-nowrap ${getToneClasses(
                selectedCountry.routeTone,
                isDark
              )}`}
            >
              {selectedCountry.routeLabel}
            </span>
          )}
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              isDark ? "text-teal-300" : "text-slate-400"
            } ${isOpen ? "rotate-180" : ""}`}
          />
        </div>
      </button>

      {/* Desktop Inline Searchable Popover */}
      {isOpen && !isMobileViewport && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden"
        >
          <div className="p-2.5 border-b border-slate-100 bg-slate-50/70">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={desktopInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleDesktopKeyDown}
                placeholder={placeholder}
                aria-label="Filter destination countries"
                className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-lg text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear country search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
          <div
            ref={listRef}
            className="max-h-80 overflow-y-auto overscroll-contain"
          >
            {renderOptionsBody()}
          </div>
        </div>
      )}

      {/* Mobile Full-Viewport Keyboard-Safe Sheet */}
      {isMobileViewport && (
        <MobileSearchSheet
          isOpen={isOpen}
          onClose={handleClose}
          title={`Choose Destination (${countries.length} Countries)`}
          currentSelectionLabel={
            selectedCountry
              ? `${selectedCountry.countryName} · ${selectedCountry.routeLabel}`
              : undefined
          }
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          onClearSearch={() => setSearchQuery("")}
          placeholder={placeholder}
          searchAriaLabel="Search destination country"
          theme="light"
        >
          {renderOptionsBody()}
        </MobileSearchSheet>
      )}
    </div>
  );
};
