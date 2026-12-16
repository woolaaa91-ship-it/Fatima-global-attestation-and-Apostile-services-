import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Globe2, MessageCircle, Search, ShieldAlert, X } from "lucide-react";
import {
  CALCULATOR_COUNTRIES,
  getCalculatorCountryAliases,
  getCalculatorCountryIso,
  type CalculatorCountryGroup,
  type CalculatorCountryOption,
} from "../data/costTimelineCalculator";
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

const GROUP_ORDER: CalculatorCountryGroup[] = [
  "Gulf Embassy & MOFA",
  "Hague Apostille",
  "Special Treaty / Non-Hague",
];

function getCountryBadge(country: CalculatorCountryOption): {
  label: string;
  className: string;
} {
  if (country.treatyType === "germany_art12") {
    return {
      label: "Art. 12 · No Apostille",
      className: "bg-[#0F172A]/8 text-[#0F172A] border-[#0F172A]/20",
    };
  }
  if (country.treatyType === "china_art12") {
    return {
      label: "Art. 12 · CVASC",
      className: "bg-amber-50 text-amber-900 border-amber-200",
    };
  }
  if (country.treatyType === "hague") {
    return {
      label: "Hague Apostille",
      className: "bg-teal-50 text-teal-800 border-teal-200",
    };
  }
  if (country.group === "Gulf Embassy & MOFA") {
    return {
      label: "Embassy + MOFA",
      className: "bg-amber-50 text-amber-900 border-amber-200",
    };
  }
  return {
    label: "Embassy Route",
    className: "bg-amber-50 text-amber-900 border-amber-200",
  };
}

export interface CalculatorCountryComboboxProps {
  id?: string;
  value: string;
  onChange: (countryId: string) => void;
}

export const CalculatorCountryCombobox: React.FC<
  CalculatorCountryComboboxProps
> = ({ id, value, onChange }) => {
  const autoId = useId();
  const controlId = id || autoId;
  const isMobileViewport = useIsMobileViewport();

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const desktopInputRef = useRef<HTMLInputElement | null>(null);

  const selectedCountry = useMemo(
    () =>
      CALCULATOR_COUNTRIES.find((c) => c.id === value) ||
      CALCULATOR_COUNTRIES[0],
    [value]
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

    const scored: Array<{ country: CalculatorCountryOption; score: number }> = [];
    for (const c of CALCULATOR_COUNTRIES) {
      const name = c.name.toLowerCase();
      const shortName = c.shortName.toLowerCase();
      const idLower = c.id.toLowerCase();
      const aliases = getCalculatorCountryAliases(c);

      let score = 0;
      if (
        name === normalizedQuery ||
        shortName === normalizedQuery ||
        idLower === normalizedQuery
      ) {
        score = 100;
      } else if (
        name.startsWith(normalizedQuery) ||
        shortName.startsWith(normalizedQuery)
      ) {
        score = 80;
      } else if (aliases.some((a) => a === normalizedQuery)) {
        score = 75;
      } else if (aliases.some((a) => a.startsWith(normalizedQuery))) {
        score = 65;
      } else if (name.includes(normalizedQuery)) {
        score = 50;
      } else if (aliases.some((a) => a.includes(normalizedQuery))) {
        score = 40;
      } else if (c.group.toLowerCase().includes(normalizedQuery)) {
        score = 20;
      }

      if (score > 0) {
        scored.push({ country: c, score });
      }
    }

    return scored
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return a.country.name.localeCompare(b.country.name);
      })
      .map((item) => item.country);
  }, [normalizedQuery, isBlockedQuery]);

  const groupedCountries = useMemo(
    () =>
      GROUP_ORDER.map((group) => ({
        group,
        items: CALCULATOR_COUNTRIES.filter((c) => c.group === group),
      })),
    []
  );

  const flatNavigableItems = useMemo(() => {
    if (normalizedQuery) return filteredCountries;
    return groupedCountries.flatMap((g) => g.items);
  }, [normalizedQuery, filteredCountries, groupedCountries]);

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

  const handleSelect = (countryId: string) => {
    if (isMobileViewport) {
      markMobileSheetJustClosed();
    }
    onChange(countryId);
    setIsOpen(false);
    setSearchQuery("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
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
        handleSelect(chosen.id);
      }
    }
  };

  const renderRow = (country: CalculatorCountryOption, flatIndex: number) => {
    const isSelected = country.id === value;
    const isHighlighted = !isMobileViewport && flatIndex === highlightedIndex;
    const badge = getCountryBadge(country);

    return (
      <button
        key={country.id}
        type="button"
        role="option"
        aria-selected={isSelected}
        onClick={() => handleSelect(country.id)}
        onMouseEnter={() => {
          if (!isMobileViewport) setHighlightedIndex(flatIndex);
        }}
        className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
          isSelected
            ? "bg-teal-50/90 text-[#0A192F] ring-1 ring-inset ring-teal-200"
            : isHighlighted
            ? "bg-slate-100 text-[#0A192F]"
            : "text-slate-700 hover:bg-slate-50"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {country.id === "other_hague" || country.id === "other_non_hague" ? (
            <span className="inline-flex items-center justify-center w-5 h-3.5 rounded-xs bg-slate-100 border border-slate-200 shrink-0">
              <Globe2 className="w-3 h-3 text-[#0F766E]" aria-hidden="true" />
            </span>
          ) : (
            <CountryFlag
              isoCode={getCalculatorCountryIso(country)}
              countryName={country.shortName}
              size="sm"
              className="!w-5 !h-3.5 rounded-xs shrink-0"
            />
          )}
          <span className="text-sm font-semibold text-[#0A192F] truncate">
            {country.name}
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-semibold whitespace-nowrap ${badge.className}`}
          >
            {badge.label}
          </span>
          {isSelected && <Check className="w-4 h-4 text-[#0F766E] shrink-0" />}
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
            <p className="text-sm font-semibold text-[#0A192F]">
              No exact match for &ldquo;{searchQuery.trim()}&rdquo;
            </p>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
              Select &ldquo;Other Hague Country&rdquo; or &ldquo;Other Non-Hague Destination&rdquo; below, or ask our New Delhi desk directly.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handleSelect("other_hague")}
                className="px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 text-xs font-bold cursor-pointer hover:bg-teal-100"
              >
                Use Other Hague
              </button>
              <button
                type="button"
                onClick={() => handleSelect("other_non_hague")}
                className="px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold cursor-pointer hover:bg-amber-100"
              >
                Use Other Non-Hague
              </button>
              <a
                href={getWhatsAppUrl(
                  `Hi, I need an attestation/apostille fee & timeline estimate for ${searchQuery.trim()} from India.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A192F] text-white text-xs font-semibold hover:bg-slate-800"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Ask Desk
              </a>
            </div>
          </div>
        );
      }

      return (
        <div className="p-1.5 space-y-0.5">
          <div className="px-2.5 pt-1 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Matching Destinations ({filteredCountries.length})
          </div>
          {filteredCountries.map((country, idx) => renderRow(country, idx))}
        </div>
      );
    }

    let runningIndex = 0;
    return (
      <div className="p-1.5 space-y-3">
        {groupedCountries.map((section, sectionIdx) => {
          const startIdx = runningIndex;
          runningIndex += section.items.length;
          return (
            <div
              key={section.group}
              className={sectionIdx > 0 ? "border-t border-slate-100 pt-2" : ""}
            >
              <div className="px-2.5 pt-1 pb-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <span>{section.group}</span>
                <span className="text-slate-400 font-semibold normal-case">
                  {section.items.length}
                </span>
              </div>
              <div className="space-y-0.5">
                {section.items.map((country, idx) =>
                  renderRow(country, startIdx + idx)
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const selectedBadge = getCountryBadge(selectedCountry);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id={controlId}
        type="button"
        aria-label="Destination Country"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => (isOpen ? handleClose() : handleOpen())}
        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-slate-300 hover:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] bg-white flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {selectedCountry.id === "other_hague" ||
          selectedCountry.id === "other_non_hague" ? (
            <span className="inline-flex items-center justify-center w-5 h-3.5 rounded-xs bg-slate-100 border border-slate-200 shrink-0">
              <Globe2 className="w-3 h-3 text-[#0F766E]" aria-hidden="true" />
            </span>
          ) : (
            <CountryFlag
              isoCode={getCalculatorCountryIso(selectedCountry)}
              countryName={selectedCountry.shortName}
              size="sm"
              className="!w-5 !h-3.5 rounded-xs shrink-0"
            />
          )}
          <span className="text-sm font-semibold text-[#0A192F] truncate">
            {selectedCountry.name}
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-semibold whitespace-nowrap ${selectedBadge.className}`}
          >
            {selectedBadge.label}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform ${
              isOpen ? "rotate-180 text-[#0F766E]" : ""
            }`}
          />
        </div>
      </button>

      {isOpen && !isMobileViewport && (
        <div
          role="listbox"
          aria-label="Destination Country"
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
                onKeyDown={handleKeyDown}
                placeholder="Type country or city (Dubai, KSA, Poland, MBBS, APS)..."
                aria-label="Search destination country"
                className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-lg text-sm text-[#0A192F] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
          <div className="max-h-80 overflow-y-auto overscroll-contain">
            {renderOptionsBody()}
          </div>
        </div>
      )}

      {isMobileViewport && (
        <MobileSearchSheet
          isOpen={isOpen}
          onClose={handleClose}
          title={`Destination Country (${CALCULATOR_COUNTRIES.length} Routes)`}
          currentSelectionLabel={`${selectedCountry.shortName} · ${selectedBadge.label}`}
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          onClearSearch={() => setSearchQuery("")}
          placeholder="Search country or city (Dubai, KSA, Italy, MBBS)..."
          searchAriaLabel="Search destination country"
          theme="light"
        >
          {renderOptionsBody()}
        </MobileSearchSheet>
      )}
    </div>
  );
};
