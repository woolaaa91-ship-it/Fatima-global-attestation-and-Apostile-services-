import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Search,
  X,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import type { DocumentCategory } from "../data/knowledgeBase";
import { INITIAL_KNOWLEDGE_RECORDS } from "../data/knowledgeBase";
import {
  getAllRouteFinderCountryOptions,
  resolveDestinationRoute,
  type ResolvedRouteMatch,
  type RouteFinderCountryOption,
} from "../utils/routeFinderResolver";
import {
  COUNTRY_NOT_RECOGNIZED_ERROR,
  filterCountrySuggestions,
  validateCustomCountryInput,
  type CustomCountryValidationResult,
} from "../utils/routeInputValidation";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
} from "../utils/countryRestrictions";
import { useMobileComboboxPositioning } from "../utils/mobileKeyboardScroll";
import { useOverlayBackHandler } from "../utils/overlayBackStack";
import {
  MobileSearchSheet,
  markMobileSheetJustClosed,
  useIsMobileViewport,
  wasMobileSheetJustClosed,
} from "./MobileSearchSheet";

export const SMART_OTHER_COUNTRY_VALUE = "__OTHER_COUNTRY__";
export const SMART_DOMESTIC_INDIA_VALUE =
  "Domestic Use in India (Courts, Banks, Passport Office, FRRO)";

export type SmartDestinationMode = "all" | "hague-first" | "embassy-first";

export interface SmartDestinationState {
  selectedCountry: string;
  customCountry: string;
  isOtherSelected: boolean;
  isDomesticIndia: boolean;
  isUnselected: boolean;
  effectiveCountryName: string;
  isCustomInvalid: boolean;
  isCustomEmpty: boolean;
  isBlocked: boolean;
  validation: CustomCountryValidationResult | null;
  resolvedRoute: ResolvedRouteMatch | null;
}

export function useSmartDestinationState(params: {
  initialCountry?: string;
  docCategory: DocumentCategory;
  docType?: string;
}) {
  const [selectedCountry, setSelectedCountry] = useState<string>(
    params.initialCountry ?? ""
  );
  const [customCountry, setCustomCountry] = useState<string>("");

  const isOtherSelected = selectedCountry === SMART_OTHER_COUNTRY_VALUE;
  const isDomesticIndia = selectedCountry === SMART_DOMESTIC_INDIA_VALUE;
  const isUnselected =
    !selectedCountry.trim() && !customCountry.trim();

  const validation = useMemo<CustomCountryValidationResult | null>(() => {
    if (!isOtherSelected) return null;
    return validateCustomCountryInput(
      customCountry,
      params.docCategory,
      params.docType
    );
  }, [isOtherSelected, customCountry, params.docCategory, params.docType]);

  const isCustomInvalid = Boolean(
    isOtherSelected && validation && validation.status === "invalid"
  );
  const isCustomEmpty = Boolean(
    isOtherSelected && (!validation || validation.status === "empty")
  );
  const isBlocked = isUnselected || isCustomInvalid || isCustomEmpty;

  const effectiveCountryName = useMemo(() => {
    if (isDomesticIndia) return SMART_DOMESTIC_INDIA_VALUE;
    if (isOtherSelected) {
      if (validation?.status === "valid" && validation.canonicalCountryName) {
        return validation.canonicalCountryName;
      }
      return customCountry.trim();
    }
    return selectedCountry.trim();
  }, [
    isDomesticIndia,
    isOtherSelected,
    validation,
    customCountry,
    selectedCountry,
  ]);

  const resolvedRoute = useMemo<ResolvedRouteMatch | null>(() => {
    if (isDomesticIndia || !effectiveCountryName || isBlocked) return null;
    if (isOtherSelected && validation?.resolvedRoute) {
      return validation.resolvedRoute;
    }
    return resolveDestinationRoute({
      rawCountry: effectiveCountryName,
      docCategory: params.docCategory,
      docType: params.docType,
      knowledgeRecords: INITIAL_KNOWLEDGE_RECORDS,
    });
  }, [
    isDomesticIndia,
    effectiveCountryName,
    isBlocked,
    isOtherSelected,
    validation,
    params.docCategory,
    params.docType,
  ]);

  return {
    selectedCountry,
    setSelectedCountry,
    customCountry,
    setCustomCountry,
    isOtherSelected,
    isDomesticIndia,
    isUnselected,
    effectiveCountryName,
    isCustomInvalid,
    isCustomEmpty,
    isBlocked,
    validation,
    resolvedRoute,
  };
}

interface SmartDestinationSelectorProps {
  id: string;
  label?: string;
  hideLabel?: boolean;
  theme?: "dark" | "light";
  shineActive?: boolean;
  shineHintText?: string;
  mode?: SmartDestinationMode;
  includeDomesticIndia?: boolean;
  selectedCountry: string;
  customCountry: string;
  onSelectCountry: (value: string) => void;
  onCustomCountryChange: (value: string) => void;
  onFocus?: () => void;
  validation: CustomCountryValidationResult | null;
  contextLabel?: string;
  inputRefExternal?: React.RefObject<HTMLInputElement | null>;
}

function isOptionHague(opt: RouteFinderCountryOption): boolean {
  const lbl = opt.isHagueLabel.toLowerCase();
  return lbl.includes("hague apostille") && !lbl.includes("no mea apostille");
}

function getCleanBadge(opt: RouteFinderCountryOption): {
  text: string;
  tone: "teal" | "amber" | "indigo";
} {
  const lbl = opt.isHagueLabel.toLowerCase();
  if (
    lbl.includes("exception") ||
    lbl.includes("no mea apostille") ||
    lbl.includes("aps") ||
    lbl.includes("objection")
  ) {
    return { text: "Special Rule", tone: "amber" };
  }
  if (lbl.includes("hague apostille")) {
    return { text: "Hague Apostille", tone: "teal" };
  }
  return { text: "Embassy & MOFA", tone: "indigo" };
}

/**
 * Unified Searchable Destination Country Combobox (125+ Countries)
 * - Nothing auto-selected when `selectedCountry` is empty.
 * - Instant search by country name or alias (UAE, Dubai, UK, USA, KSA, etc.)
 *   plus clean grouped browsing (Hague vs. Embassy/MOFA).
 * - Built-in anti-gibberish validation & Delhi Desk WhatsApp fallback.
 */
export const SmartDestinationSelector: React.FC<SmartDestinationSelectorProps> = ({
  id,
  label,
  hideLabel = false,
  theme = "dark",
  shineActive = false,
  shineHintText = "Select country",
  mode = "all",
  includeDomesticIndia = false,
  selectedCountry,
  customCountry,
  onSelectCountry,
  onCustomCountryChange,
  onFocus,
  validation,
  contextLabel = "attestation / apostille",
  inputRefExternal,
}) => {
  const isLight = theme === "light";
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState<string>(
    selectedCountry === SMART_OTHER_COUNTRY_VALUE
      ? customCountry
      : selectedCountry
  );
  // Dedicated mobile search query so MobileSearchSheet opens with clean placeholder & full country list,
  // and X clears ONLY the search query without erasing the selected country.
  const [mobileQuery, setMobileQuery] = useState<string>("");
  const [blockedMessage, setBlockedMessage] = useState<string>("");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const internalInputRef = useRef<HTMLInputElement | null>(null);
  const inputRef = inputRefExternal || internalInputRef;

  const currentDisplayCountry =
    selectedCountry === SMART_OTHER_COUNTRY_VALUE
      ? customCountry
      : selectedCountry;

  // Sync displayed text whenever parent updates selection programmatically
  useEffect(() => {
    if (selectedCountry === SMART_OTHER_COUNTRY_VALUE) {
      setSearchText(customCountry);
    } else {
      setSearchText(selectedCountry);
    }
  }, [selectedCountry, customCountry]);

  const isMobileViewport = useIsMobileViewport();

  const closeDesktopDropdown = useCallback(() => {
    setIsOpen(false);
    setSearchText(currentDisplayCountry);
  }, [currentDisplayCountry]);

  // Register desktop inline dropdown in global Back/Escape stack (level: dropdown)
  useOverlayBackHandler(isOpen && !isMobileViewport, closeDesktopDropdown, {
    id: `smart-dest-dropdown-${id}`,
    level: "dropdown",
  });

  // Close dropdown on outside click (desktop inline popover only)
  useEffect(() => {
    if (!isOpen || isMobileViewport) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        closeDesktopDropdown();
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isOpen, isMobileViewport, closeDesktopDropdown]);

  const { dropdownMaxHeight, realignToTop } = useMobileComboboxPositioning(
    isOpen && !isMobileViewport,
    containerRef,
    inputRef
  );

  const isOtherSelected = selectedCountry === SMART_OTHER_COUNTRY_VALUE;
  const isInvalid = Boolean(
    isOtherSelected && validation && validation.status === "invalid"
  );
  const isValid = Boolean(
    (selectedCountry &&
      selectedCountry !== SMART_OTHER_COUNTRY_VALUE) ||
      (isOtherSelected && validation && validation.status === "valid")
  );

  const allOptions = useMemo(() => getAllRouteFinderCountryOptions(), []);

  const {
    primaryGroupLabel,
    primaryGroup,
    secondaryGroupLabel,
    secondaryGroup,
  } = useMemo(() => {
    if (mode === "hague-first") {
      const hagueList = allOptions.filter((o) => isOptionHague(o));
      const nonHagueList = allOptions.filter((o) => !isOptionHague(o));
      return {
        primaryGroupLabel: `Hague Apostille Member Countries (${hagueList.length})`,
        primaryGroup: hagueList,
        secondaryGroupLabel: `Non-Hague / Embassy & Special Rule Countries (${nonHagueList.length})`,
        secondaryGroup: nonHagueList,
      };
    }

    if (mode === "embassy-first") {
      const embassyList = allOptions.filter((o) => !isOptionHague(o));
      const hagueList = allOptions.filter((o) => isOptionHague(o));
      return {
        primaryGroupLabel: `Embassy Legalization, MOFA & Special Protocol (${embassyList.length})`,
        primaryGroup: embassyList,
        secondaryGroupLabel: `Hague Apostille Member Countries (${hagueList.length})`,
        secondaryGroup: hagueList,
      };
    }

    const popular = allOptions.slice(0, 23);
    const rest = allOptions.slice(23);
    return {
      primaryGroupLabel: "Popular Destinations",
      primaryGroup: popular,
      secondaryGroupLabel: `All Other Countries Worldwide (${rest.length}+)`,
      secondaryGroup: rest,
    };
  }, [allOptions, mode]);

  const activeSearchText =
    isMobileViewport && isOpen ? mobileQuery : searchText;

  // Determine whether the user is actively typing a filter query
  const isQueryFiltering =
    isMobileViewport && isOpen
      ? Boolean(mobileQuery.trim())
      : Boolean(searchText.trim()) && searchText.trim() !== selectedCountry;

  const filteredMatches = useMemo(() => {
    const q = activeSearchText.trim();
    if (!q || !isQueryFiltering) return [];
    const byValidator = filterCountrySuggestions(q, 18);
    const seen = new Set(byValidator.map((o) => o.label));
    const qLower = q.toLowerCase();
    const extra = allOptions.filter(
      (o) =>
        !seen.has(o.label) &&
        (o.label.toLowerCase().includes(qLower) ||
          o.isHagueLabel.toLowerCase().includes(qLower))
    );
    return [...byValidator, ...extra].slice(0, 25);
  }, [activeSearchText, isQueryFiltering, allOptions]);

  const domesticMatchesQuery =
    includeDomesticIndia &&
    (!isQueryFiltering ||
      "domestic use in india courts banks passport office frro".includes(
        activeSearchText.trim().toLowerCase()
      ));

  const handlePickOption = (labelValue: string) => {
    markMobileSheetJustClosed();
    setBlockedMessage("");
    setMobileQuery("");
    setSearchText(labelValue);
    onCustomCountryChange("");
    onSelectCountry(labelValue);
    setIsOpen(false);
    // Dismiss mobile soft keyboard cleanly after country selection so Check Route CTA is clearly visible
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      inputRef.current?.blur();
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBlockedMessage("");
    // If actively filtering inside open desktop dropdown, clear ONLY search text and preserve selection
    if (!isMobileViewport && isOpen && isQueryFiltering) {
      setSearchText("");
      inputRef.current?.focus();
      return;
    }
    setSearchText("");
    setMobileQuery("");
    onCustomCountryChange("");
    onSelectCountry("");
    if (!isMobileViewport) {
      setIsOpen(true);
      inputRef.current?.focus();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;

    if (isBlockedDestinationQuery(val)) {
      setSearchText("");
      setMobileQuery("");
      onCustomCountryChange("");
      onSelectCountry("");
      setBlockedMessage(BLOCKED_DESTINATION_MESSAGE);
      setIsOpen(false);
      return;
    }

    if (blockedMessage) {
      setBlockedMessage("");
    }

    setSearchText(val);
    setIsOpen(true);

    const trimmed = val.trim();
    if (!trimmed) {
      onCustomCountryChange("");
      onSelectCountry("");
      return;
    }

    // Check for an exact case-insensitive match with a known option
    const exactOption = allOptions.find(
      (o) => o.label.toLowerCase() === trimmed.toLowerCase()
    );
    if (exactOption) {
      onCustomCountryChange("");
      onSelectCountry(exactOption.label);
      return;
    }

    // Otherwise store via validated custom country path so gibberish is caught cleanly
    if (selectedCountry !== SMART_OTHER_COUNTRY_VALUE) {
      onSelectCountry(SMART_OTHER_COUNTRY_VALUE);
    }
    onCustomCountryChange(val);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsOpen(false);
    } else if (e.key === "Enter" && isOpen) {
      if (isQueryFiltering && filteredMatches.length > 0) {
        e.preventDefault();
        handlePickOption(filteredMatches[0].label);
      }
    }
  };

  const renderOptionRow = (opt: RouteFinderCountryOption) => {
    const badge = getCleanBadge(opt);
    const isSelected = selectedCountry === opt.label;
    return (
      <button
        key={opt.label}
        type="button"
        role="option"
        aria-selected={isSelected}
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handlePickOption(opt.label);
        }}
        className={`w-full max-w-full min-w-0 box-border px-3 py-2 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors touch-manipulation ${
          isSelected ? "bg-teal-50" : "hover:bg-slate-50"
        }`}
      >
        <span className="text-xs font-bold text-[#0A192F] truncate">
          {opt.label}
        </span>
        <span
          className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
            badge.tone === "teal"
              ? "bg-teal-50 text-[#0F766E] border border-teal-200/80"
              : badge.tone === "amber"
              ? "bg-amber-50 text-amber-800 border border-amber-200/80"
              : "bg-indigo-50 text-indigo-800 border border-indigo-200/80"
          }`}
        >
          {badge.text}
        </span>
      </button>
    );
  };

  const openMobileSheet = () => {
    if (wasMobileSheetJustClosed()) return;
    onFocus?.();
    // Always start mobile search clean so full list & placeholder appear cleanly
    setMobileQuery("");
    setIsOpen(true);
  };

  const closeMobileSheet = () => {
    markMobileSheetJustClosed();
    setMobileQuery("");
    setIsOpen(false);
    setSearchText(currentDisplayCountry);
  };

  const renderCountryListContent = () => (
    <>
      {blockedMessage && (
        <div
          role="alert"
          className="m-2.5 rounded-lg bg-red-50 border border-red-200 px-3 py-2.5 flex items-start gap-2 text-xs font-semibold text-red-700"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{blockedMessage}</span>
        </div>
      )}
      {isQueryFiltering ? (
      filteredMatches.length > 0 || domesticMatchesQuery ? (
        <>
          <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 sticky top-0 z-10">
            Matching Countries (
            {filteredMatches.length + (domesticMatchesQuery ? 1 : 0)})
          </div>
          {domesticMatchesQuery && (
            <button
              type="button"
              role="option"
              aria-selected={selectedCountry === SMART_DOMESTIC_INDIA_VALUE}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handlePickOption(SMART_DOMESTIC_INDIA_VALUE)}
              className="w-full px-3 py-2 text-left hover:bg-slate-50 flex items-center justify-between gap-2 cursor-pointer"
            >
              <span className="text-xs font-bold text-[#0A192F] truncate">
                {SMART_DOMESTIC_INDIA_VALUE}
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 shrink-0">
                Domestic
              </span>
            </button>
          )}
          {filteredMatches.map(renderOptionRow)}
        </>
      ) : (
        <div className="p-3.5 text-center space-y-2">
          <p className="text-xs text-slate-600">
            No exact country match for{" "}
            <strong className="text-[#0A192F]">
              &ldquo;{activeSearchText.trim()}&rdquo;
            </strong>
            .
          </p>
          <a
            href={getWhatsAppUrl(
              `Hello ${BUSINESS_CONFIG.shortName}, I want to verify the ${contextLabel} route for "${activeSearchText.trim()}". Please confirm the exact official requirement.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#0F766E] hover:underline"
          >
            Ask our Delhi Desk on WhatsApp →
          </a>
        </div>
      )
    ) : (
      <>
        {includeDomesticIndia && (
          <>
            <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 sticky top-0 z-10">
              Domestic India
            </div>
            <button
              type="button"
              role="option"
              aria-selected={selectedCountry === SMART_DOMESTIC_INDIA_VALUE}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handlePickOption(SMART_DOMESTIC_INDIA_VALUE)}
              className="w-full px-3 py-2 text-left hover:bg-slate-50 flex items-center justify-between gap-2 cursor-pointer"
            >
              <span className="text-xs font-bold text-[#0A192F] truncate">
                {SMART_DOMESTIC_INDIA_VALUE}
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 shrink-0">
                Domestic
              </span>
            </button>
          </>
        )}

        <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-[#0F766E] sticky top-0 z-10">
          {primaryGroupLabel}
        </div>
        {primaryGroup.map(renderOptionRow)}

        <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-600 sticky top-0 z-10">
          {secondaryGroupLabel}
        </div>
        {secondaryGroup.map(renderOptionRow)}
      </>
    )}
    </>
  );

  return (
    <div
      ref={containerRef}
      className={`w-full max-w-full min-w-0 box-border space-y-1.5 relative ${
        isOpen && !isMobileViewport ? "z-40" : "z-10"
      }`}
    >
      {!hideLabel && label && (
        <div className="flex items-center justify-between gap-1.5">
          <label
            htmlFor={id}
            className={`block text-xs font-bold transition-colors ${
              isLight
                ? shineActive
                  ? "text-amber-700"
                  : "text-[#0A192F]"
                : shineActive
                ? "text-amber-300"
                : "text-teal-200"
            }`}
          >
            {label}
          </label>
          {shineActive && !isOpen && (
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${
                isLight
                  ? "bg-amber-100 border border-amber-300 text-amber-900"
                  : "bg-amber-400/20 border border-amber-300/60 text-amber-200"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full animate-ping ${
                  isLight ? "bg-amber-600" : "bg-amber-300"
                }`}
              />
              <span>{shineHintText}</span>
            </span>
          )}
        </div>
      )}

      {/* IMPORTANT: Keep shine overflow-hidden strictly on input trigger wrapper, NEVER around the desktop listbox */}
      <div className="relative w-full max-w-full min-w-0 box-border">
        <div
          className={`relative w-full max-w-full min-w-0 box-border rounded-xl transition-all duration-300 ${
            shineActive && !isOpen
              ? isLight
                ? "fga-inner-select-shine"
                : "fga-finder-box-shine"
              : ""
          }`}
        >
          <Search
            className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
              isInvalid
                ? "text-red-500"
                : isValid
                ? "text-emerald-600"
                : "text-slate-400"
            }`}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id={id}
            type="text"
            role="combobox"
            readOnly={isMobileViewport}
            inputMode={isMobileViewport ? "none" : "search"}
            enterKeyHint="search"
            data-keyboard-scroll-handled="true"
            aria-expanded={isOpen}
            aria-autocomplete="list"
            aria-invalid={isInvalid}
            autoComplete="off"
            value={isMobileViewport ? currentDisplayCountry : searchText}
            onFocus={(e) => {
              if (isMobileViewport) {
                inputRef.current?.blur();
                return;
              }
              onFocus?.();
              if (searchText && searchText === currentDisplayCountry) {
                const inputEl = e.currentTarget;
                requestAnimationFrame(() => inputEl.select());
              }
              if (isOpen) {
                realignToTop();
              } else {
                setIsOpen(true);
              }
            }}
            onClick={(e) => {
              if (isMobileViewport) {
                e.preventDefault();
                e.stopPropagation();
                inputRef.current?.blur();
                openMobileSheet();
                return;
              }
              if (isOpen) {
                realignToTop();
              } else {
                onFocus?.();
                setIsOpen(true);
              }
            }}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Search or select country (e.g., Italy, UAE, UK)..."
            className={`w-full max-w-full min-w-0 box-border truncate pl-8 pr-14 py-2.5 rounded-xl bg-white text-[#0A192F] text-xs sm:text-sm font-bold placeholder:text-slate-400 placeholder:font-medium focus:outline-none focus:ring-2 transition-colors border ${
              isMobileViewport ? "cursor-pointer" : ""
            } ${
              isInvalid
                ? "border-red-500 focus:ring-red-400/60 bg-red-50/40"
                : isValid
                ? "border-emerald-400 focus:ring-teal-400"
                : "border-slate-300 focus:ring-teal-400"
            }`}
          />

          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
            {currentDisplayCountry && (
              <button
                type="button"
                aria-label="Clear selected country"
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleClear}
                className="p-1 rounded-md text-slate-400 hover:text-[#0A192F] hover:bg-slate-100 cursor-pointer transition-colors"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              aria-label={isOpen ? "Close country list" : "Open country list"}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                if (isMobileViewport) {
                  if (isOpen) {
                    closeMobileSheet();
                  } else {
                    openMobileSheet();
                  }
                  return;
                }
                onFocus?.();
                setIsOpen((prev) => !prev);
                if (!isOpen) inputRef.current?.focus();
              }}
              className="p-1 rounded-md text-slate-500 hover:text-[#0A192F] hover:bg-slate-100 cursor-pointer transition-colors"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Desktop Inline Searchable Grouped Country Dropdown */}
        {isOpen && !isMobileViewport && (
          <div
            role="listbox"
            aria-label="Destination countries"
            style={
              dropdownMaxHeight
                ? { maxHeight: `${dropdownMaxHeight}px` }
                : undefined
            }
            className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-72 overflow-y-auto overscroll-contain rounded-xl bg-white border border-slate-200 shadow-2xl divide-y divide-slate-100 text-left"
          >
            {renderCountryListContent()}
          </div>
        )}

        {/* Mobile Full-Viewport Keyboard-Safe Country Search Sheet */}
        <MobileSearchSheet
          isOpen={isOpen && isMobileViewport}
          onClose={closeMobileSheet}
          title={label || "Destination Country (125+)"}
          currentSelectionLabel={currentDisplayCountry || undefined}
          searchValue={mobileQuery}
          onSearchChange={(val) => {
            if (isBlockedDestinationQuery(val)) {
              setMobileQuery("");
              setSearchText("");
              onCustomCountryChange("");
              onSelectCountry("");
              setBlockedMessage(BLOCKED_DESTINATION_MESSAGE);
              return;
            }
            if (blockedMessage) setBlockedMessage("");
            setMobileQuery(val);
          }}
          onClearSearch={() => {
            setMobileQuery("");
            setBlockedMessage("");
          }}
          placeholder="Search country (e.g., China, Italy, UAE, UK)..."
          searchAriaLabel={label || "Search Destination Country"}
          theme="light"
        >
          {renderCountryListContent()}
        </MobileSearchSheet>
      </div>

      {/* Blocked Destination Policy Alert */}
      {blockedMessage && !isOpen && (
        <div
          role="alert"
          className={`rounded-lg px-2.5 py-2 border flex items-start gap-1.5 text-[11px] font-semibold leading-snug ${
            isLight
              ? "bg-red-50 border-red-200 text-red-700"
              : "bg-red-500/20 border-red-400/60 text-red-100"
          }`}
        >
          <AlertCircle
            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
              isLight ? "text-red-600" : "text-red-300"
            }`}
          />
          <span>{blockedMessage}</span>
        </div>
      )}

      {/* Anti-Gibberish Error Alert (when typed input is unrecognized & dropdown closed or user kept typing) */}
      {isInvalid && !isOpen && !blockedMessage && (
        <div
          role="alert"
          className={`rounded-lg px-2.5 py-2 space-y-1.5 border ${
            isLight
              ? "bg-red-50 border-red-200"
              : "bg-red-500/20 border-red-400/60"
          }`}
        >
          <div
            className={`flex items-start gap-1.5 text-[11px] font-semibold leading-snug ${
              isLight ? "text-red-700" : "text-red-100"
            }`}
          >
            <AlertCircle
              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                isLight ? "text-red-600" : "text-red-300"
              }`}
            />
            <span>
              {validation?.errorMessage || COUNTRY_NOT_RECOGNIZED_ERROR}
            </span>
          </div>

          {validation && validation.suggestions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1 pt-0.5">
              <span
                className={`text-[10px] font-semibold ${
                  isLight ? "text-red-700" : "text-red-200"
                }`}
              >
                Did you mean:
              </span>
              {validation.suggestions.slice(0, 3).map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => handlePickOption(s.label)}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer border ${
                    isLight
                      ? "bg-white hover:border-teal-500 border-red-200 text-[#0A192F]"
                      : "bg-white/15 hover:bg-white/25 border-white/25 text-white"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}

          <a
            href={getWhatsAppUrl(
              `Hello ${BUSINESS_CONFIG.shortName}, I want to verify the ${contextLabel} route for "${customCountry.trim()}". Please confirm the exact official requirement.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 text-[10px] font-bold underline underline-offset-2 ${
              isLight
                ? "text-[#0F766E] hover:text-[#0A192F]"
                : "text-amber-200 hover:text-white"
            }`}
          >
            Ask our Delhi Desk on WhatsApp →
          </a>
        </div>
      )}

      {/* Valid Match Confirmation when typed manually */}
      {isOtherSelected &&
        validation?.status === "valid" &&
        validation.canonicalCountryName && (
          <p
            className={`text-[11px] font-bold rounded-lg px-2.5 py-1 flex items-center gap-1.5 border ${
              isLight
                ? "text-emerald-800 bg-emerald-50 border-emerald-200"
                : "text-emerald-200 bg-emerald-500/20 border-emerald-400/40"
            }`}
          >
            <CheckCircle2
              className={`w-3.5 h-3.5 shrink-0 ${
                isLight ? "text-emerald-600" : "text-emerald-300"
              }`}
            />
            <span className="truncate">
              Verified: {validation.canonicalCountryName}
            </span>
          </p>
        )}
    </div>
  );
};
