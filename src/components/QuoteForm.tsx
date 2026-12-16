import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
  Send,
  CheckCircle2,
  ShieldCheck,
  Mail,
  Phone,
  AlertCircle,
  Plus,
  X,
  Search,
  ChevronDown,
  Check,
  Globe,
  Layers,
  Clock,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { useDelhiDeskStatus } from "../utils/deskHours";
import { SERVICES } from "../data/services";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  trackFormSubmit,
  trackWhatsAppClick,
  trackPhoneClick,
} from "../utils/analytics";
import { submitQuoteLeadToFirestore } from "../services/firestoreDataService";
import {
  useClickThrottle,
  isBotSubmission,
  openWhatsAppSingleTab,
} from "../utils/botProtection";
import { InvisibleTurnstile } from "./InvisibleTurnstile";
import {
  saveEnquiryReceipt,
  dispatchAppNavigate,
} from "../utils/enquiryReceipt";
import { usePersistedPageState } from "../utils/smartBackNavigation";
import { getAllRouteFinderCountryOptions } from "../utils/routeFinderResolver";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
} from "../utils/countryRestrictions";
import {
  MAX_CUSTOM_LOCATION_CHARS,
  MAX_CUSTOM_LOCATION_WORDS,
  MAX_FORM_DETAILS_CHARS,
  MAX_FORM_DETAILS_WORDS,
  countWords,
  validateCustomLocationInput,
  validateCustomTextInput,
} from "../utils/routeInputValidation";
import { useMobileComboboxPositioning } from "../utils/mobileKeyboardScroll";
import { useOverlayBackHandler } from "../utils/overlayBackStack";
import {
  MobileSearchSheet,
  markMobileSheetJustClosed,
  useIsMobileViewport,
  wasMobileSheetJustClosed,
} from "./MobileSearchSheet";

const OTHER_CITY_STATE_VALUE = "__OTHER_CITY_STATE__";

const INDIAN_STATES: readonly string[] = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const INDIAN_UNION_TERRITORIES: readonly string[] = [
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

const INDIA_STATE_UT_NAME_LOOKUP = new Map<string, string>(
  [...INDIAN_STATES, ...INDIAN_UNION_TERRITORIES].map((name) => [
    name.toLowerCase(),
    name,
  ])
);

interface DestinationCountryOption {
  name: string;
  type: string;
  searchKeywords: string[];
  isoCode: string;
}

const MASTER_DESTINATION_COUNTRIES: DestinationCountryOption[] =
  getAllRouteFinderCountryOptions().map((option) => ({
    name: option.label,
    type: option.isHagueLabel,
    searchKeywords: option.searchKeywords,
    isoCode: option.isoCode || "",
  }));

interface RouteBadgeInfo {
  badgeText: string;
  helperText: string;
  tone: "teal" | "amber" | "slate";
}

function getCountryRouteBadge(
  countryObj: DestinationCountryOption | undefined,
  selectedCountryName: string
): RouteBadgeInfo | null {
  if (!selectedCountryName) return null;
  if (selectedCountryName === "Other Country" || !countryObj) {
    return {
      badgeText: "Custom Destination",
      helperText: "Delhi Desk will confirm Hague or Embassy route",
      tone: "slate",
    };
  }

  const lowerType = countryObj.type.toLowerCase();
  const lowerName = countryObj.name.toLowerCase();

  // HCCH Article 12 treaty exceptions (Germany & Mainland China)
  if (
    lowerType.includes("not accepted") ||
    lowerType.includes("objection") ||
    lowerType.includes("article 12") ||
    lowerName === "germany" ||
    lowerName === "china" ||
    lowerName.includes("mainland china")
  ) {
    return {
      badgeText: "Special Treaty Rule",
      helperText:
        lowerName === "germany"
          ? "APS India / Anabin / ZAB / Amtshilfe (Article 12)"
          : "MEA Normal Attestation + Chinese Embassy / CVASC (Article 12)",
      tone: "amber",
    };
  }

  // Non-Hague Embassy + MOFA destinations (UAE, Saudi Arabia, Qatar, Kuwait, Thailand, etc.)
  if (
    lowerType.includes("no mea apostille") ||
    lowerType.includes("mofa") ||
    lowerType.includes("embassy") ||
    lowerType.includes("non-hague") ||
    lowerType.includes("attestation")
  ) {
    const isSaudi = lowerName.includes("saudi");
    const isMofa =
      lowerType.includes("mofa") ||
      lowerName.includes("emirates") ||
      isSaudi ||
      lowerName.includes("qatar") ||
      lowerName.includes("kuwait") ||
      lowerName.includes("egypt");
    return {
      badgeText: isMofa ? "Embassy + MOFA" : "Embassy Legalization",
      helperText: isSaudi
        ? "NO MEA Apostille • State HRD + MEA + Saudi Embassy & MOFA"
        : isMofa
          ? "MEA Normal Attestation + Embassy & MOFA"
          : "MEA Normal Attestation + Destination Embassy",
      tone: "amber",
    };
  }

  // Non-Hague / consular countries requiring Delhi Desk route confirmation (e.g., Nepal, Jordan, Kenya, Maldives, Iran, Iraq)
  if (
    lowerType.includes("confirmation") ||
    (!lowerType.includes("hague") && !lowerType.includes("apostille"))
  ) {
    return {
      badgeText: "Embassy / Confirm Route",
      helperText: "Non-Hague destination • Delhi Desk confirms exact Embassy route",
      tone: "slate",
    };
  }

  // Standard Hague Apostille Member Countries
  return {
    badgeText: "Hague Apostille",
    helperText: "MEA Apostille Sticker • No Embassy Needed",
    tone: "teal",
  };
}

interface ComboboxOptionItem {
  value: string;
  label: string;
  searchKeywords: string[];
}

interface SearchableComboboxProps {
  id: string;
  options: ComboboxOptionItem[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  emptyMessage?: string;
  ariaLabel?: string;
  fallbackOption?: ComboboxOptionItem;
  blockRestrictedDestinations?: boolean;
}

/**
 * Lightweight, mobile-friendly Searchable Combobox (Type-to-Search).
 * Displays ONLY clean option names inside the listbox, handles keyboard navigation,
 * and scrolls comfortably into view on mobile so the dropdown stays above the soft keyboard.
 */
const SearchableCombobox: React.FC<SearchableComboboxProps> = ({
  id,
  options,
  value,
  onChange,
  placeholder,
  emptyMessage = "No matching option found.",
  ariaLabel,
  fallbackOption,
  blockRestrictedDestinations = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const selectedItem = useMemo(() => {
    if (!value) return undefined;
    if (fallbackOption && fallbackOption.value === value) return fallbackOption;
    return options.find((opt) => opt.value === value);
  }, [options, value, fallbackOption]);

  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState(selectedItem?.label || "");
  const [mobileQuery, setMobileQuery] = useState("");
  const [isFiltering, setIsFiltering] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [blockedNotice, setBlockedNotice] = useState("");

  const isMobileViewport = useIsMobileViewport();

  // Sync displayed label whenever external value (e.g. prefillDetails or initialServiceSlug) changes
  useEffect(() => {
    if (!isOpen) {
      setInputText(selectedItem?.label || "");
      setIsFiltering(false);
    }
  }, [selectedItem?.label, isOpen]);

  const activeQuery =
    isMobileViewport && isOpen
      ? mobileQuery.trim().toLowerCase()
      : isFiltering
      ? inputText.trim().toLowerCase()
      : "";

  const filteredOptions = useMemo(() => {
    const query = activeQuery;
    if (!query) {
      return fallbackOption ? [...options, fallbackOption] : options;
    }

    const startsWithMatches: ComboboxOptionItem[] = [];
    const containsMatches: ComboboxOptionItem[] = [];

    for (const opt of options) {
      const labelLower = opt.label.toLowerCase();
      if (labelLower.startsWith(query)) {
        startsWithMatches.push(opt);
      } else if (
        labelLower.includes(query) ||
        opt.searchKeywords.some((kw) => kw.includes(query))
      ) {
        containsMatches.push(opt);
      }
    }

    const combined = [...startsWithMatches, ...containsMatches];
    if (
      fallbackOption &&
      (combined.length === 0 ||
        fallbackOption.label.toLowerCase().includes(query) ||
        fallbackOption.searchKeywords.some((kw) => kw.includes(query)))
    ) {
      combined.push(fallbackOption);
    }
    return combined;
  }, [options, activeQuery, fallbackOption]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [activeQuery, isOpen]);

  const closeDesktopDropdown = useCallback(() => {
    setIsOpen(false);
    setIsFiltering(false);
    setInputText(selectedItem?.label || "");
  }, [selectedItem?.label]);

  // Global Back & Escape registration for desktop inline dropdown
  useOverlayBackHandler(isOpen && !isMobileViewport, closeDesktopDropdown, {
    id: `quote-combobox-${id}`,
    level: "dropdown",
  });

  // Close dropdown when clicking/tapping outside (desktop inline popover only)
  useEffect(() => {
    if (!isOpen || isMobileViewport) return;
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        closeDesktopDropdown();
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen, isMobileViewport, closeDesktopDropdown]);

  // Keep active highlighted item scrolled into view during keyboard navigation
  useEffect(() => {
    if (!isOpen || isMobileViewport || !listRef.current) return;
    const activeEl = listRef.current.children[highlightedIndex] as
      | HTMLElement
      | undefined;
    if (activeEl && typeof activeEl.scrollIntoView === "function") {
      activeEl.scrollIntoView({ block: "nearest" });
    }
  }, [highlightedIndex, isOpen, isMobileViewport]);

  const { dropdownMaxHeight, realignToTop } = useMobileComboboxPositioning(
    isOpen && !isMobileViewport,
    containerRef,
    inputRef
  );

  const handleOpenAndScrollMobile = useCallback(() => {
    if (isMobileViewport) {
      if (wasMobileSheetJustClosed()) return;
      // Always start mobile search sheet clean so placeholder & full list are shown
      setMobileQuery("");
      setIsOpen(true);
      return;
    }
    if (isOpen) {
      realignToTop();
    } else {
      setIsOpen(true);
    }
  }, [isOpen, isMobileViewport, realignToTop]);

  const handleSelectOption = (opt: ComboboxOptionItem) => {
    markMobileSheetJustClosed();
    setMobileQuery("");
    onChange(opt.value);
    setInputText(opt.label);
    setIsFiltering(false);
    setIsOpen(false);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      inputRef.current?.blur();
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // On desktop when actively typing a search query in an open dropdown,
    // clear ONLY the search query and keep the dropdown open + preserve selection.
    if (
      !isMobileViewport &&
      isOpen &&
      isFiltering &&
      inputText.trim() !== (selectedItem?.label || "")
    ) {
      setInputText("");
      setIsFiltering(false);
      inputRef.current?.focus();
      return;
    }
    onChange("");
    setInputText("");
    setMobileQuery("");
    setIsFiltering(false);
    if (!isMobileViewport) {
      setIsOpen(true);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isOpen) {
        handleOpenAndScrollMobile();
      } else if (filteredOptions.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % filteredOptions.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (isOpen && filteredOptions.length > 0) {
        setHighlightedIndex(
          (prev) => (prev - 1 + filteredOptions.length) % filteredOptions.length
        );
      }
    } else if (e.key === "Enter") {
      if (isOpen && filteredOptions.length > 0) {
        e.preventDefault();
        const picked =
          filteredOptions[highlightedIndex] || filteredOptions[0];
        if (picked) {
          handleSelectOption(picked);
        }
      }
    } else if (e.key === "Escape") {
      if (isOpen) {
        e.preventDefault();
        setIsOpen(false);
        setIsFiltering(false);
        setInputText(selectedItem?.label || "");
      }
    }
  };

  const listboxId = `${id}-listbox`;

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative flex items-center">
        <Search
          aria-hidden="true"
          className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none shrink-0"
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
          aria-label={ariaLabel}
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-autocomplete="list"
          autoComplete="off"
          value={isMobileViewport ? selectedItem?.label || "" : inputText}
          placeholder={placeholder}
          onFocus={() => {
            if (isMobileViewport) {
              inputRef.current?.blur();
              return;
            }
            handleOpenAndScrollMobile();
            setIsFiltering(false);
          }}
          onClick={(e) => {
            if (isMobileViewport) {
              e.preventDefault();
              e.stopPropagation();
              inputRef.current?.blur();
            }
            handleOpenAndScrollMobile();
          }}
          onChange={(e) => {
            const nextVal = e.target.value;
            if (blockRestrictedDestinations && isBlockedDestinationQuery(nextVal)) {
              setInputText("");
              setMobileQuery("");
              setIsFiltering(false);
              setIsOpen(false);
              if (value) onChange("");
              setBlockedNotice(BLOCKED_DESTINATION_MESSAGE);
              return;
            }
            if (blockedNotice) setBlockedNotice("");
            setInputText(nextVal);
            setIsFiltering(true);
            if (!isOpen) handleOpenAndScrollMobile();
            if (nextVal.trim() === "" && value) {
              onChange("");
            }
          }}
          onKeyDown={handleKeyDown}
          className={`w-full max-w-full box-border pl-9 pr-14 py-2.5 rounded-xl border text-slate-900 text-sm transition-all focus:outline-none focus:ring-2 ${
            isMobileViewport ? "cursor-pointer" : ""
          } ${
            isOpen
              ? "border-[#0F766E] bg-white ring-2 ring-teal-500/20"
              : "border-slate-300 bg-slate-50/50 hover:border-slate-400 focus:ring-amber-500 focus:border-amber-500"
          }`}
        />
        <div className="absolute right-2 flex items-center gap-0.5">
          {(inputText || value) && (
            <button
              type="button"
              onClick={handleClear}
              aria-label={`Clear ${ariaLabel || "selection"}`}
              className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            tabIndex={-1}
            aria-label={`Toggle ${ariaLabel || "options"}`}
            onClick={() => {
              if (isOpen) {
                setIsOpen(false);
                setIsFiltering(false);
                setInputText(selectedItem?.label || "");
              } else {
                handleOpenAndScrollMobile();
                if (!isMobileViewport) {
                  inputRef.current?.focus();
                }
              }
            }}
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-150 ${
                isOpen ? "rotate-180 text-[#0F766E]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {isOpen && !isMobileViewport && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          style={
            dropdownMaxHeight
              ? { maxHeight: `${dropdownMaxHeight}px` }
              : undefined
          }
          className="absolute left-0 right-0 z-40 mt-1.5 max-h-56 sm:max-h-64 overflow-y-auto overscroll-contain rounded-xl bg-white border border-slate-200 shadow-xl py-1.5 list-none m-0"
        >
          {filteredOptions.length > 0 ? (
            filteredOptions.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === highlightedIndex;
              return (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onMouseDown={(e) => {
                    // Prevent input blur before selection fires on desktop/mobile
                    e.preventDefault();
                    handleSelectOption(opt);
                  }}
                  className={`px-3.5 py-2.5 min-h-[40px] flex items-center justify-between gap-2 text-sm cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-teal-50/90 text-[#0B2545] font-semibold"
                      : isHighlighted
                      ? "bg-slate-100 text-slate-900"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && (
                    <Check
                      aria-hidden="true"
                      className="w-4 h-4 text-[#0F766E] shrink-0"
                    />
                  )}
                </li>
              );
            })
          ) : (
            <li className="px-3.5 py-3 text-xs text-slate-500 text-center">
              {emptyMessage}
            </li>
          )}
        </ul>
      )}

      <MobileSearchSheet
        isOpen={isOpen && isMobileViewport}
        onClose={() => {
          markMobileSheetJustClosed();
          setMobileQuery("");
          setIsOpen(false);
          setIsFiltering(false);
          setInputText(selectedItem?.label || "");
        }}
        title={ariaLabel || "Select Option"}
        currentSelectionLabel={selectedItem?.label || undefined}
        searchValue={mobileQuery}
        onSearchChange={(nextVal) => {
          if (blockRestrictedDestinations && isBlockedDestinationQuery(nextVal)) {
            setMobileQuery("");
            setInputText("");
            if (value) onChange("");
            setBlockedNotice(BLOCKED_DESTINATION_MESSAGE);
            return;
          }
          if (blockedNotice) setBlockedNotice("");
          setMobileQuery(nextVal);
        }}
        onClearSearch={() => {
          setMobileQuery("");
          setBlockedNotice("");
        }}
        placeholder={placeholder}
        searchAriaLabel={ariaLabel}
        theme="light"
      >
        {blockedNotice && (
          <div
            role="alert"
            className="m-2.5 rounded-lg bg-red-50 border border-red-200 px-3 py-2.5 text-xs font-bold text-red-700"
          >
            {blockedNotice}
          </div>
        )}
        {filteredOptions.length > 0 ? (
          filteredOptions.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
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
                  handleSelectOption(opt);
                }}
                className={`w-full px-3.5 py-3 min-h-[46px] flex items-center justify-between gap-2 text-left text-sm cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-teal-50 text-[#0B2545] font-bold"
                    : "text-slate-800 hover:bg-slate-50 font-medium"
                }`}
              >
                <span className="whitespace-normal break-words leading-snug">
                  {opt.label}
                </span>
                {isSelected && (
                  <Check
                    aria-hidden="true"
                    className="w-4 h-4 text-[#0F766E] shrink-0"
                  />
                )}
              </button>
            );
          })
        ) : (
          <div className="px-4 py-6 text-xs text-slate-500 text-center">
            {emptyMessage}
          </div>
        )}
      </MobileSearchSheet>

      {blockedNotice && !isOpen && (
        <div
          role="alert"
          className="mt-1.5 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700"
        >
          {blockedNotice}
        </div>
      )}
    </div>
  );
};

const PURPOSE_OPTIONS = [
  "Employment Visa / Work Permit",
  "Higher Education / University Admission",
  "Family Reunification / Dependent Visa",
  "Permanent Residency / Citizenship",
  "Commercial Export & Trade",
  "Overseas Company Branch Setup / POA",
  "Saudi Arabia Death Claim Assistance",
  "Other Purpose",
];

const LEGACY_SERVICE_SLUG_MAP: Record<string, string> = {
  "/services/apostille": "/apostille-services-india",
  "/services/degree-certificate-apostille": "/educational-document-attestation",
  "/services/state-hrd-home-department-attestation":
    "/educational-document-attestation",
  "/services/dataflow-wes-transcript-verification":
    "/educational-document-attestation",
  "/services/commercial-document-attestation": "/chamber-of-commerce-apostille",
  "/services/embassy-legalization": "/embassy-legalization-services",
  "/services/mofa-attestation": "/embassy-legalization-services",
  "/services/document-translation": "/document-translation-services",
  "/services/notary-public": "/sdm-mea-attestation",
  "/services/pcc-apostille": "/personal-document-attestation",
  "/services/birth-certificate-apostille": "/personal-document-attestation",
  "/services/marriage-certificate-apostille": "/personal-document-attestation",
  "/services/experience-medical-certificate-apostille":
    "/personal-document-attestation",
  "/services/affidavit-single-status-magistrate":
    "/personal-document-attestation",
  "/services/saudi-arabia-death-claim": "/saudi-arabia-death-claim-assistance",
  "/services/saudi-visa-stamping-wakala": "/saudi-arabia-attestation-services",
  "/guides/e-sanad": "/e-sanad-paper-documents",
  "/countries/uae-mofa-attestation": "/uae-attestation-services",
  "/countries/saudi-arabia-attestation": "/saudi-arabia-attestation-services",
};

export function normalizeServiceSlug(rawSlug?: string): string {
  const cleaned = (rawSlug || "").trim();
  if (!cleaned) return "";
  return LEGACY_SERVICE_SLUG_MAP[cleaned] || cleaned;
}

export function resolveServiceDisplayName(rawSlug?: string): string {
  const normalized = normalizeServiceSlug(rawSlug);
  if (!normalized || normalized === "other") return "";
  const matched = SERVICES.find((s) => s.slug === normalized);
  if (matched) return matched.shortTitle;
  if (normalized.startsWith("/")) return "";
  return normalized;
}

function formatServiceList(services: string[]): string {
  if (services.length === 0) return "";
  if (services.length === 1) return services[0];
  if (services.length === 2) return `${services[0]} and ${services[1]}`;
  return `${services.slice(0, -1).join(", ")} and ${services[services.length - 1]}`;
}

const MAX_DOC_DETAILS_CHARS = MAX_FORM_DETAILS_CHARS;
const MAX_DOC_DETAILS_WORDS = MAX_FORM_DETAILS_WORDS;
const MAX_DOC_DETAILS_LINES = 4;

function clampDocumentDetails(raw: string): string {
  const normalized = raw.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  const boundedLines =
    lines.length > MAX_DOC_DETAILS_LINES
      ? [
          ...lines.slice(0, MAX_DOC_DETAILS_LINES - 1),
          lines.slice(MAX_DOC_DETAILS_LINES - 1).join(" "),
        ]
      : lines;
  return boundedLines.join("\n").slice(0, MAX_DOC_DETAILS_CHARS);
}

export interface WhatsAppEnquiryParams {
  services?: Array<string | null | undefined>;
  destinationCountry?: string | null;
  destinationRoute?: string | null;
  documentDetails?: string | null;
  customerName?: string | null;
  customerCity?: string | null;
}

/**
 * Generates a short, natural, and professional WhatsApp enquiry message
 * from selected services, destination country (with route context), document details,
 * and customer location while safely omitting empty or unselected fields.
 */
export function buildWhatsAppEnquiryMessage({
  services = [],
  destinationCountry,
  destinationRoute,
  documentDetails,
  customerName,
  customerCity,
}: WhatsAppEnquiryParams): string {
  const cleanServices: string[] = [];
  const seenServices = new Set<string>();

  for (const item of services) {
    const label = resolveServiceDisplayName(item ?? undefined);
    if (!label) continue;
    const key = label.toLowerCase();
    if (seenServices.has(key)) continue;
    seenServices.add(key);
    cleanServices.push(label);
  }

  const rawCountry = (destinationCountry || "").trim();
  const cleanCountry =
    rawCountry &&
    rawCountry.toLowerCase() !== "other country" &&
    rawCountry.toLowerCase() !== "undefined" &&
    rawCountry.toLowerCase() !== "null"
      ? rawCountry
      : "";

  const cleanRoute = (destinationRoute || "").trim();
  const countryWithRoute =
    cleanCountry && cleanRoute
      ? `${cleanCountry} (${cleanRoute})`
      : cleanCountry;

  const cleanDocDetails = (documentDetails || "")
    .replace(/\s*\n+\s*/g, ", ")
    .replace(/\s{2,}/g, " ")
    .trim();

  const cleanName = (customerName || "").trim();
  const cleanCity = (customerCity || "").trim();

  let requestLine: string;
  if (cleanServices.length > 0 && countryWithRoute) {
    requestLine = `I need ${formatServiceList(cleanServices)} for ${countryWithRoute}.`;
  } else if (cleanServices.length > 0) {
    requestLine = `I need ${formatServiceList(cleanServices)}.`;
  } else if (countryWithRoute) {
    requestLine = `I need document attestation / apostille for ${countryWithRoute}.`;
  } else {
    requestLine = `I need document attestation / apostille assistance.`;
  }

  const signOffName =
    cleanName && cleanCity
      ? `${cleanName} (${cleanCity})`
      : cleanName || (cleanCity ? `Location: ${cleanCity}` : "");
  const signOff = signOffName ? `Thank you,\n${signOffName}` : `Thank you.`;

  return [
    `Hello Fatima Global,`,
    requestLine,
    cleanDocDetails ? `Documents / Issuing State: ${cleanDocDetails}` : null,
    `Please share the process, required documents and charges.`,
    signOff,
  ]
    .filter(Boolean)
    .join("\n\n");
}

export interface QuotePrefillDetails {
  serviceSlug?: string;
  destinationCountry?: string;
  purpose?: string;
  documentDetails?: string;
  timestamp?: number;
}

interface QuoteFormProps {
  title?: string;
  subtitle?: string;
  initialServiceSlug?: string;
  prefillDetails?: QuotePrefillDetails | null;
  className?: string;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({
  title = "Request an Attestation Assessment",
  subtitle = "Share your document details below to receive an accurate process route, requirement checklist, and transparent fee quotation.",
  initialServiceSlug = "",
  prefillDetails = null,
  className = "",
}) => {
  const normalizedInitialService = normalizeServiceSlug(initialServiceSlug);
  const deskStatus = useDelhiDeskStatus();

  const [fullName, setFullName] = usePersistedPageState<string>(
    "quote_form_full_name",
    ""
  );
  const [serviceSlug, setServiceSlug] = usePersistedPageState<string>(
    "quote_form_service_slug",
    normalizedInitialService
  );
  const [extraServiceSlugs, setExtraServiceSlugs] = usePersistedPageState<string[]>(
    "quote_form_extra_services",
    []
  );
  const [destinationCountry, setDestinationCountry] =
    usePersistedPageState<string>("quote_form_dest_country", "");
  const [purpose, setPurpose] = usePersistedPageState<string>(
    "quote_form_purpose",
    ""
  );
  const [documentDetails, setDocumentDetails] =
    usePersistedPageState<string>("quote_form_doc_details", "");
  const [city, setCity] = usePersistedPageState<string>(
    "quote_form_city",
    ""
  );
  const [isManualCityMode, setIsManualCityMode] = useState<boolean>(() => {
    const trimmed = city.trim();
    return Boolean(
      trimmed && !INDIA_STATE_UT_NAME_LOOKUP.has(trimmed.toLowerCase())
    );
  });
  const manualCityInputRef = useRef<HTMLInputElement | null>(null);
  const docDetailsRef = useRef<HTMLTextAreaElement | null>(null);
  const [showAddService, setShowAddService] = useState(false);

  useEffect(() => {
    const el = docDetailsRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(el.scrollHeight, 68)}px`;
  }, [documentDetails]);

  // 1. Invisible Honeypot state (Humans never see or fill this; bots auto-fill it)
  const [websiteUrlHoneypot, setWebsiteUrlHoneypot] = useState("");
  // 3. Invisible Cloudflare Turnstile token (Runs in background with zero checkbox)
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileStatus, setTurnstileStatus] = useState<
    "idle" | "verified" | "rejected"
  >("idle");
  const [validationError, setValidationError] = useState("");
  const [preparedChannel, setPreparedChannel] = useState<"whatsapp" | "email" | null>(null);

  // Verify Turnstile token asynchronously with backend when configured in production
  useEffect(() => {
    if (!turnstileToken) {
      setTurnstileStatus("idle");
      return;
    }
    let cancelled = false;
    void fetch("/api/security/verify-turnstile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: turnstileToken }),
    })
      .then((res) => res.json())
      .then((data: { verified?: boolean; enforced?: boolean }) => {
        if (cancelled) return;
        if (data?.enforced && !data?.verified) {
          setTurnstileStatus("rejected");
        } else {
          setTurnstileStatus("verified");
        }
      })
      .catch(() => {
        if (!cancelled) {
          // Never block genuine customers if the verification probe times out
          setTurnstileStatus("verified");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [turnstileToken]);

  // 2. Click Throttling (2000ms cooldown via React useRef)
  const { allowClick } = useClickThrottle(2000);
  const formMountedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    if (normalizedInitialService) {
      setServiceSlug(normalizedInitialService);
      setExtraServiceSlugs((prev) =>
        prev.filter((s) => s !== normalizedInitialService)
      );
    }
  }, [normalizedInitialService]);

  useEffect(() => {
    if (!prefillDetails) return;
    if (prefillDetails.serviceSlug) {
      const nextSlug = normalizeServiceSlug(prefillDetails.serviceSlug);
      setServiceSlug(nextSlug);
      setExtraServiceSlugs((prev) => prev.filter((s) => s !== nextSlug));
    }
    if (prefillDetails.destinationCountry) {
      const targetLower = prefillDetails.destinationCountry.trim().toLowerCase();
      const matchedCountry = MASTER_DESTINATION_COUNTRIES.find(
        (c) =>
          c.name.toLowerCase() === targetLower ||
          c.searchKeywords.some((kw) => kw.toLowerCase() === targetLower)
      );
      setDestinationCountry(matchedCountry ? matchedCountry.name : "Other Country");
    }
    if (prefillDetails.purpose) {
      const matchedPurpose = PURPOSE_OPTIONS.find(
        (p) => p.toLowerCase() === prefillDetails.purpose?.toLowerCase()
      );
      setPurpose(matchedPurpose || "Other Purpose");
    }
    if (prefillDetails.documentDetails) {
      setDocumentDetails(clampDocumentDetails(prefillDetails.documentDetails));
    }
    setValidationError("");
  }, [prefillDetails]);

  const normalizedPrimarySlug = normalizeServiceSlug(serviceSlug);

  const selectedServiceSlugs = useMemo(() => {
    const list: string[] = [];
    if (normalizedPrimarySlug && normalizedPrimarySlug !== "other") {
      list.push(normalizedPrimarySlug);
    }
    for (const extra of extraServiceSlugs) {
      const cleanExtra = normalizeServiceSlug(extra);
      if (cleanExtra && cleanExtra !== "other" && !list.includes(cleanExtra)) {
        list.push(cleanExtra);
      }
    }
    return list;
  }, [normalizedPrimarySlug, extraServiceSlugs]);

  const availableExtraServices = useMemo(
    () => SERVICES.filter((s) => !selectedServiceSlugs.includes(s.slug)),
    [selectedServiceSlugs]
  );

  const selectedServicesSummary =
    selectedServiceSlugs
      .map((slug) => resolveServiceDisplayName(slug))
      .filter(Boolean)
      .join(", ") ||
    (normalizedPrimarySlug === "other"
      ? "Other / Multiple Documents"
      : "General Attestation / Apostille Inquiry");

  const selectedCountryObj = useMemo(
    () =>
      MASTER_DESTINATION_COUNTRIES.find(
        (c) => c.name === destinationCountry
      ),
    [destinationCountry]
  );

  const selectedCountryRouteBadge = useMemo(
    () => getCountryRouteBadge(selectedCountryObj, destinationCountry),
    [selectedCountryObj, destinationCountry]
  );

  const selectedServiceObj = useMemo(
    () => SERVICES.find((s) => s.slug === normalizedPrimarySlug),
    [normalizedPrimarySlug]
  );

  const countryComboboxOptions = useMemo<ComboboxOptionItem[]>(
    () =>
      MASTER_DESTINATION_COUNTRIES.map((c) => ({
        value: c.name,
        label: c.name,
        searchKeywords: c.searchKeywords,
      })),
    []
  );

  const matchedStateUtName = useMemo(() => {
    const trimmed = city.trim();
    if (!trimmed) return "";
    return INDIA_STATE_UT_NAME_LOOKUP.get(trimmed.toLowerCase()) || "";
  }, [city]);

  const selectedCityDropdownValue = isManualCityMode
    ? OTHER_CITY_STATE_VALUE
    : matchedStateUtName;

  const cityValidation = useMemo(() => {
    if (isManualCityMode) {
      return validateCustomLocationInput(city);
    }
    if (!matchedStateUtName) {
      return {
        status: "empty" as const,
        cleanedValue: "",
        errorMessage: null,
      };
    }
    return {
      status: "valid" as const,
      cleanedValue: matchedStateUtName,
      errorMessage: null,
    };
  }, [isManualCityMode, city, matchedStateUtName]);

  const effectiveCity =
    cityValidation.status === "valid"
      ? cityValidation.cleanedValue
      : city.trim();

  const manualCityWordCount = useMemo(
    () => (isManualCityMode ? countWords(city) : 0),
    [isManualCityMode, city]
  );

  const whatsAppMessage = useMemo(
    () =>
      buildWhatsAppEnquiryMessage({
        services: selectedServiceSlugs,
        destinationCountry,
        destinationRoute: selectedCountryObj?.type || null,
        documentDetails,
        customerName: fullName,
        customerCity: effectiveCity,
      }),
    [
      selectedServiceSlugs,
      destinationCountry,
      selectedCountryObj?.type,
      documentDetails,
      fullName,
      effectiveCity,
    ]
  );

  const whatsAppUrl = useMemo(
    () => getWhatsAppUrl(whatsAppMessage),
    [whatsAppMessage]
  );

  const fullNameValidation = useMemo(
    () => validateCustomTextInput(fullName, "name"),
    [fullName]
  );
  const documentDetailsValidation = useMemo(
    () => validateCustomTextInput(documentDetails, "details"),
    [documentDetails]
  );
  const documentDetailsWordCount = useMemo(
    () => countWords(documentDetails),
    [documentDetails]
  );
  const isDocDetailsOverLimit =
    documentDetails.length > MAX_DOC_DETAILS_CHARS ||
    documentDetailsWordCount > MAX_DOC_DETAILS_WORDS;

  const hasInvalidCustomInput =
    fullNameValidation.status === "invalid" ||
    cityValidation.status === "invalid" ||
    documentDetailsValidation.status === "invalid" ||
    isDocDetailsOverLimit;

  const focusFieldById = (elementId: string) => {
    if (typeof document === "undefined") return;
    const el = document.getElementById(elementId);
    if (!el) return;
    if (typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.setTimeout(() => {
      if (typeof (el as HTMLElement).focus === "function") {
        (el as HTMLElement).focus({ preventScroll: true });
      }
    }, 180);
  };

  const validateForm = (): boolean => {
    if (fullNameValidation.status === "empty") {
      setValidationError(
        "Please enter your name so our documentation desk can address your quotation."
      );
      focusFieldById("quote-full-name");
      return false;
    }
    if (fullNameValidation.status === "invalid") {
      setValidationError(
        fullNameValidation.errorMessage ||
          "Please enter a valid full name (avoid random or repeated characters)."
      );
      focusFieldById("quote-full-name");
      return false;
    }
    if (cityValidation.status === "empty") {
      setValidationError(
        isManualCityMode
          ? "Please enter your current city or location (up to 5 words / 50 characters)."
          : "Please select your current state/UT or choose 'Other / Enter City Manually'."
      );
      focusFieldById(isManualCityMode ? "quote-city-manual" : "quote-city");
      return false;
    }
    if (cityValidation.status === "invalid") {
      setValidationError(
        cityValidation.errorMessage ||
          "Please enter a valid city or location name (max 5 words, 50 characters)."
      );
      focusFieldById(isManualCityMode ? "quote-city-manual" : "quote-city");
      return false;
    }
    if (!normalizedPrimarySlug) {
      setValidationError("Please select the required service category.");
      focusFieldById("quote-service-category");
      return false;
    }
    if (!destinationCountry) {
      setValidationError("Please select your destination country.");
      focusFieldById("quote-dest-country");
      return false;
    }
    if (isBlockedDestinationQuery(destinationCountry)) {
      setValidationError(BLOCKED_DESTINATION_MESSAGE);
      focusFieldById("quote-dest-country");
      return false;
    }
    if (!purpose) {
      setValidationError(
        "Please select the primary purpose of submission (e.g., Employment, Education, Family Visa)."
      );
      focusFieldById("quote-purpose");
      return false;
    }
    if (documentDetailsValidation.status === "empty") {
      setValidationError(
        "Please enter your document type and issuing state or university (e.g., B.Tech Degree, Delhi University)."
      );
      focusFieldById("quote-doc-details");
      return false;
    }
    if (documentDetailsValidation.status === "invalid") {
      setValidationError(
        documentDetailsValidation.errorMessage ||
          "Please enter valid document details (avoid random characters)."
      );
      focusFieldById("quote-doc-details");
      return false;
    }
    if (isBlockedDestinationQuery(documentDetails)) {
      setValidationError(BLOCKED_DESTINATION_MESSAGE);
      focusFieldById("quote-doc-details");
      return false;
    }
    setValidationError("");
    return true;
  };

  const buildEmailInquiryMessage = () => {
    const lines = [
      `Hello ${BUSINESS_CONFIG.shortName}, I would like a quotation and process assessment:`,
      ``,
      `• Name: ${fullName.trim()}`,
      effectiveCity ? `• Current City / State: ${effectiveCity}` : null,
      `• Service Required: ${selectedServicesSummary}`,
      destinationCountry
        ? `• Destination Country: ${destinationCountry}${
            selectedCountryObj?.type ? ` (${selectedCountryObj.type})` : ""
          }`
        : null,
      purpose ? `• Purpose of Submission: ${purpose}` : null,
      documentDetails.trim()
        ? `• Document Details: ${documentDetails.trim()}`
        : null,
      ``,
      `Please guide me on the required authentication route, timeline, and fee breakdown.`,
    ].filter(Boolean);

    return lines.join("\n");
  };

  const getMailtoHref = () => {
    const subject = encodeURIComponent(
      `Attestation Quotation Request - ${selectedServicesSummary}${
        destinationCountry ? ` (${destinationCountry})` : ""
      }`
    );
    const body = encodeURIComponent(buildEmailInquiryMessage());
    return `mailto:${BUSINESS_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleAddExtraService = (slugToAdd: string) => {
    const clean = normalizeServiceSlug(slugToAdd);
    if (!clean || clean === "other") return;
    if (!selectedServiceSlugs.includes(clean)) {
      setExtraServiceSlugs((prev) => [...prev, clean]);
    }
    setShowAddService(false);
  };

  const handleRemoveExtraService = (slugToRemove: string) => {
    setExtraServiceSlugs((prev) => prev.filter((s) => s !== slugToRemove));
  };

  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 2. Click Throttling: Ignore repeat clicks within 2 seconds silently
    if (!allowClick(e)) {
      return;
    }

    // 1. Invisible Honeypot check: If website_url has any value, reject silently
    if (isBotSubmission(websiteUrlHoneypot, formMountedAtRef.current)) {
      setValidationError("");
      setPreparedChannel("whatsapp");
      return;
    }

    if (turnstileStatus === "rejected") {
      setValidationError(
        "Automated submission check failed. Please refresh the page or call our Delhi Desk directly."
      );
      setPreparedChannel(null);
      return;
    }

    if (!validateForm()) {
      setPreparedChannel(null);
      return;
    }

    const sourcePage =
      typeof window !== "undefined" ? window.location.pathname : "/";

    setPreparedChannel("whatsapp");
    trackFormSubmit("quote_enquiry_form", sourcePage, {
      service: selectedServicesSummary,
      destinationCountry,
      channel: "whatsapp",
    });
    trackWhatsAppClick(sourcePage, "Enquire on WhatsApp", whatsAppUrl);

    saveEnquiryReceipt({
      leadType: "quote_whatsapp",
      sourcePage,
      customerName: fullName.trim(),
      cityState: effectiveCity || "India",
      servicesSummary: selectedServicesSummary,
      destinationCountry,
      purpose,
      documentDetails: documentDetails.trim(),
      whatsappUrl: whatsAppUrl,
    });

    // 3. Persist lead to Firebase Firestore (zero lead loss even if user closes WhatsApp)
    void submitQuoteLeadToFirestore({
      fullName: fullName.trim(),
      cityState: effectiveCity || "India",
      services: selectedServicesSummary,
      destinationCountry,
      purpose,
      documentDetails: documentDetails.trim(),
      channel: "whatsapp",
      sourcePage,
    }).catch(() => {
      // Non-blocking: WhatsApp handoff still proceeds smoothly
    });

    // 4. Open WhatsApp in a single new tab (`target="_blank"`, `rel="noopener noreferrer"`)
    openWhatsAppSingleTab(whatsAppUrl);
    dispatchAppNavigate("/thank-you");
  };

  const handleEmailSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    // 2. Click Throttling: Ignore repeat clicks within 2 seconds silently
    if (!allowClick(e)) {
      return;
    }

    // 1. Invisible Honeypot check: If website_url has any value, reject silently
    if (isBotSubmission(websiteUrlHoneypot, formMountedAtRef.current)) {
      setValidationError("");
      setPreparedChannel("email");
      return;
    }

    if (turnstileStatus === "rejected") {
      setValidationError(
        "Automated submission check failed. Please refresh the page or call our Delhi Desk directly."
      );
      setPreparedChannel(null);
      return;
    }

    if (!validateForm()) {
      setPreparedChannel(null);
      return;
    }
    const sourcePage =
      typeof window !== "undefined" ? window.location.pathname : "/";
    const mailtoHref = getMailtoHref();

    setPreparedChannel("email");
    trackFormSubmit("quote_email_form", sourcePage, {
      service: selectedServicesSummary,
      destinationCountry,
      channel: "email",
    });

    saveEnquiryReceipt({
      leadType: "quote_email",
      sourcePage,
      customerName: fullName.trim(),
      cityState: effectiveCity || "India",
      servicesSummary: selectedServicesSummary,
      destinationCountry,
      purpose,
      documentDetails: documentDetails.trim(),
      whatsappUrl: whatsAppUrl,
      mailtoHref,
    });

    // Persist lead to Firebase Firestore for zero lead loss
    void submitQuoteLeadToFirestore({
      fullName: fullName.trim(),
      cityState: effectiveCity || "India",
      services: selectedServicesSummary,
      destinationCountry,
      purpose,
      documentDetails: documentDetails.trim(),
      channel: "email",
      sourcePage,
    }).catch(() => {});

    window.location.href = mailtoHref;
    dispatchAppNavigate("/thank-you");
  };

  return (
    <div
      data-fga-hide-quick-enquiry="true"
      className={`w-full max-w-full box-border bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 sm:p-7 overflow-visible ${className}`}
    >
      <div className="mb-4 sm:mb-6">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200/60 mb-2">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          Direct Specialist Review
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      <form onSubmit={handleWhatsAppSubmit} noValidate className="space-y-3.5 sm:space-y-4">
        {/* 1. INVISIBLE HONEYPOT FIELD (Humans will not see it; bots auto-fill it) */}
        <input
          type="text"
          name="website_url"
          value={websiteUrlHoneypot}
          onChange={(e) => setWebsiteUrlHoneypot(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        {/* 3. INVISIBLE CLOUDFLARE TURNSTILE (Zero visible checkbox) */}
        <InvisibleTurnstile onVerify={setTurnstileToken} />
        <input
          type="hidden"
          name="cf-turnstile-response"
          value={turnstileToken}
          readOnly
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          <div className="min-w-0">
            <label
              htmlFor="quote-full-name"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="quote-full-name"
              type="text"
              required
              value={fullName}
              aria-invalid={fullNameValidation.status === "invalid"}
              onChange={(e) => {
                setFullName(e.target.value);
                if (validationError) setValidationError("");
              }}
              placeholder="e.g. Mohammed Tariq"
              className={`w-full max-w-full box-border px-3.5 py-2.5 rounded-xl border text-slate-900 text-sm focus:outline-none focus:ring-2 ${
                fullNameValidation.status === "invalid"
                  ? "border-red-400 bg-red-50/60 focus:ring-red-500 focus:border-red-500"
                  : "border-slate-300 bg-slate-50/50 focus:ring-amber-500 focus:border-amber-500"
              }`}
            />
            {fullNameValidation.status === "invalid" && (
              <p
                role="alert"
                className="mt-1 flex items-start gap-1 text-[11px] font-medium text-red-700 leading-snug"
              >
                <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                <span>{fullNameValidation.errorMessage}</span>
              </p>
            )}
          </div>

          <div className="min-w-0 space-y-2">
            <div>
              <label
                htmlFor="quote-city"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Your Current City / State <span className="text-red-500">*</span>
              </label>
              <select
                id="quote-city"
                required
                value={selectedCityDropdownValue}
                onChange={(e) => {
                  const nextVal = e.target.value;
                  if (nextVal === OTHER_CITY_STATE_VALUE) {
                    setIsManualCityMode(true);
                    if (
                      INDIA_STATE_UT_NAME_LOOKUP.has(city.trim().toLowerCase())
                    ) {
                      setCity("");
                    }
                    setTimeout(() => manualCityInputRef.current?.focus(), 60);
                  } else if (!nextVal) {
                    setIsManualCityMode(false);
                    setCity("");
                  } else {
                    setIsManualCityMode(false);
                    setCity(nextVal);
                  }
                  if (validationError) setValidationError("");
                }}
                className="w-full max-w-full box-border px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50/50"
              >
                <option value="">Select Your State / City...</option>
                <optgroup label="Indian States (28)">
                  {INDIAN_STATES.map((stateName) => (
                    <option key={stateName} value={stateName}>
                      {stateName}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Union Territories (8)">
                  {INDIAN_UNION_TERRITORIES.map((utName) => (
                    <option key={utName} value={utName}>
                      {utName}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Other / Outside India">
                  <option value={OTHER_CITY_STATE_VALUE}>
                    Other / Enter City Manually
                  </option>
                </optgroup>
              </select>
            </div>

            {isManualCityMode && (
              <div className="space-y-1">
                <div className="relative">
                  <input
                    ref={manualCityInputRef}
                    id="quote-city-manual"
                    type="text"
                    required
                    maxLength={MAX_CUSTOM_LOCATION_CHARS}
                    value={city}
                    aria-label="Enter your city or location manually"
                    aria-invalid={cityValidation.status === "invalid"}
                    onChange={(e) => {
                      const nextVal = e.target.value.slice(
                        0,
                        MAX_CUSTOM_LOCATION_CHARS
                      );
                      setCity(nextVal);
                      if (validationError) setValidationError("");
                    }}
                    placeholder="e.g. Noida, UP · Navi Mumbai · Dubai"
                    className={`w-full max-w-full box-border px-3.5 py-2.5 rounded-xl border text-slate-900 text-sm focus:outline-none focus:ring-2 ${
                      cityValidation.status === "invalid"
                        ? "border-red-400 bg-red-50/60 focus:ring-red-500 focus:border-red-500"
                        : cityValidation.status === "valid"
                        ? "border-emerald-500 bg-white focus:ring-teal-500/25 focus:border-[#0F766E]"
                        : "border-teal-300 bg-teal-50/30 focus:bg-white focus:ring-teal-500/25 focus:border-[#0F766E]"
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between gap-2 text-[10.5px] text-slate-500 px-0.5">
                  <span>Enter city / location manually</span>
                  <span
                    className={`font-semibold tabular-nums ${
                      cityValidation.status === "invalid"
                        ? "text-red-600"
                        : city.length >= MAX_CUSTOM_LOCATION_CHARS ||
                          manualCityWordCount >= MAX_CUSTOM_LOCATION_WORDS
                        ? "text-amber-700"
                        : "text-slate-500"
                    }`}
                  >
                    {city.length}/{MAX_CUSTOM_LOCATION_CHARS} chars ·{" "}
                    {manualCityWordCount}/{MAX_CUSTOM_LOCATION_WORDS} words
                  </span>
                </div>
                {cityValidation.status === "invalid" && (
                  <p
                    role="alert"
                    className="flex items-start gap-1 text-[11px] font-medium text-red-700 leading-snug"
                  >
                    <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                    <span>{cityValidation.errorMessage}</span>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <label
                htmlFor="quote-service-category"
                className="block text-xs font-semibold text-slate-700"
              >
                Service Category <span className="text-red-500">*</span>
              </label>
              {normalizedPrimarySlug &&
                normalizedPrimarySlug !== "other" &&
                availableExtraServices.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowAddService((prev) => !prev)}
                    className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-amber-700 hover:text-amber-900 cursor-pointer shrink-0"
                  >
                    <Plus className="w-3 h-3" />
                    <span>{showAddService ? "Close" : "Add service"}</span>
                  </button>
                )}
            </div>
            <select
              id="quote-service-category"
              required
              value={normalizedPrimarySlug}
              onChange={(e) => {
                const nextSlug = e.target.value;
                setServiceSlug(nextSlug);
                if (nextSlug === "other" || !nextSlug) {
                  setExtraServiceSlugs([]);
                  setShowAddService(false);
                } else {
                  setExtraServiceSlugs((prev) =>
                    prev.filter((s) => s !== nextSlug)
                  );
                }
                if (validationError) setValidationError("");
              }}
              className="w-full max-w-full box-border px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50/50"
            >
              <option value="">Select Required Service...</option>
              {SERVICES.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.shortTitle}
                </option>
              ))}
              <option value="other">Other / Multiple Documents</option>
            </select>

            {selectedServiceObj && (
              <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-600">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200/90 text-[#0B2545] font-semibold">
                  <Layers aria-hidden="true" className="w-3 h-3 text-[#008DA8] shrink-0" />
                  <span>{selectedServiceObj.badge}</span>
                </span>
              </div>
            )}

            {showAddService && availableExtraServices.length > 0 && (
              <select
                aria-label="Add another service"
                value=""
                onChange={(e) => handleAddExtraService(e.target.value)}
                className="mt-2 w-full max-w-full box-border px-3 py-2 rounded-xl border border-amber-300 text-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50/40"
              >
                <option value="">Select an additional service...</option>
                {availableExtraServices.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    + {service.shortTitle}
                  </option>
                ))}
              </select>
            )}

            {extraServiceSlugs.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {extraServiceSlugs.map((slug) => {
                  const label = resolveServiceDisplayName(slug);
                  if (!label) return null;
                  return (
                    <span
                      key={slug}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200/80 text-[11px] font-medium text-amber-900 max-w-full"
                    >
                      <span className="truncate">{label}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveExtraService(slug)}
                        aria-label={`Remove ${label}`}
                        className="text-amber-700 hover:text-amber-950 p-0.5 cursor-pointer shrink-0"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          <div className="min-w-0">
            <label
              htmlFor="quote-dest-country"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Destination Country <span className="text-red-500">*</span>
            </label>
            <SearchableCombobox
              id="quote-dest-country"
              ariaLabel="Destination Country"
              options={countryComboboxOptions}
              value={destinationCountry}
              blockRestrictedDestinations
              placeholder="Type country (e.g. Italy, UAE, Saudi Arabia)..."
              emptyMessage="No matching country found. Select 'Other Destination Country' below."
              fallbackOption={{
                value: "Other Country",
                label: "Other Destination Country",
                searchKeywords: ["other", "custom", "unlisted", "not listed"],
              }}
              onChange={(nextCountry) => {
                setDestinationCountry(nextCountry);
                if (validationError) setValidationError("");
              }}
            />

            {selectedCountryRouteBadge && (
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-bold ${
                    selectedCountryRouteBadge.tone === "teal"
                      ? "bg-teal-50 text-[#0F766E] border-teal-200/90"
                      : selectedCountryRouteBadge.tone === "amber"
                      ? "bg-amber-50 text-amber-900 border-amber-200/90"
                      : "bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  <Globe aria-hidden="true" className="w-3 h-3 shrink-0" />
                  <span>{selectedCountryRouteBadge.badgeText}</span>
                </span>
                <span className="text-slate-500 font-medium">
                  {selectedCountryRouteBadge.helperText}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          <div className="min-w-0">
            <label
              htmlFor="quote-purpose"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Purpose of Submission <span className="text-red-500">*</span>
            </label>
            <select
              id="quote-purpose"
              required
              value={purpose}
              onChange={(e) => {
                setPurpose(e.target.value);
                if (validationError) setValidationError("");
              }}
              className="w-full max-w-full box-border px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50/50"
            >
              <option value="">Select Purpose of Submission...</option>
              {PURPOSE_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <label
                htmlFor="quote-doc-details"
                className="block text-xs font-semibold text-slate-700"
              >
                Document Type &amp; Issuing State / University{" "}
                <span className="text-red-500">*</span>
              </label>
              <span
                className={`text-[10.5px] font-semibold tabular-nums shrink-0 ${
                  isDocDetailsOverLimit || documentDetailsValidation.status === "invalid"
                    ? "text-red-600"
                    : documentDetails.length >= MAX_DOC_DETAILS_CHARS ||
                      documentDetailsWordCount >= MAX_DOC_DETAILS_WORDS
                    ? "text-amber-700"
                    : "text-slate-400"
                }`}
              >
                {documentDetails.length}/{MAX_DOC_DETAILS_CHARS} chars · {documentDetailsWordCount}/{MAX_DOC_DETAILS_WORDS} words
              </span>
            </div>
            <textarea
              ref={docDetailsRef}
              id="quote-doc-details"
              rows={2}
              required
              maxLength={MAX_DOC_DETAILS_CHARS}
              value={documentDetails}
              aria-invalid={
                documentDetailsValidation.status === "invalid" || isDocDetailsOverLimit
              }
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  documentDetails.split("\n").length >= MAX_DOC_DETAILS_LINES
                ) {
                  e.preventDefault();
                }
              }}
              onChange={(e) => {
                setDocumentDetails(clampDocumentDetails(e.target.value));
                if (validationError) setValidationError("");
              }}
              placeholder="e.g., B.Tech Degree (DU) + Birth Certificate"
              className={`w-full max-w-full box-border px-3.5 py-2.5 rounded-xl border text-slate-900 text-sm focus:outline-none focus:ring-2 resize-none overflow-hidden leading-snug ${
                documentDetailsValidation.status === "invalid" || isDocDetailsOverLimit
                  ? "border-red-400 bg-red-50/60 focus:ring-red-500 focus:border-red-500"
                  : "border-slate-300 bg-slate-50/50 focus:ring-amber-500 focus:border-amber-500"
              }`}
            />
            {documentDetailsValidation.status === "invalid" || isDocDetailsOverLimit ? (
              <p
                role="alert"
                className="mt-1 flex items-start gap-1 text-[11px] font-medium text-red-700 leading-snug"
              >
                <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                <span>
                  {documentDetailsValidation.errorMessage ||
                    `Please keep your message within ${MAX_DOC_DETAILS_WORDS} words and ${MAX_DOC_DETAILS_CHARS} characters.`}
                </span>
              </p>
            ) : (
              <p className="mt-1 text-[10.5px] text-slate-500">
                Keep it brief: max {MAX_DOC_DETAILS_WORDS} words · {MAX_DOC_DETAILS_CHARS} characters.
              </p>
            )}
          </div>
        </div>

        {validationError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs font-medium leading-relaxed"
          >
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{validationError}</span>
          </div>
        )}

        {preparedChannel && !validationError && (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col gap-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs leading-relaxed"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Enquiry Details Prepared!</span>{" "}
                {preparedChannel === "whatsapp"
                  ? "We have opened WhatsApp with your pre-filled enquiry. Please review the message and press Send inside WhatsApp."
                  : "We have opened your email client with your pre-filled enquiry details. Please press Send inside your email app to transmit your request."}
              </div>
            </div>
            <div className="pl-6 flex flex-wrap items-center gap-3 pt-0.5">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
              >
                Click here if WhatsApp did not open automatically →
              </a>
            </div>
          </div>
        )}

        {/* Zero-Risk & Real IST Desk Expectation Strip directly above Submit CTAs */}
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 space-y-1 text-[11px] sm:text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-[#0A192F]">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
              <span>No original documents needed yet</span>
            </span>
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">•</span>
            <span>Free WhatsApp scan check first</span>
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">•</span>
            <span>Itemized govt + service fee split</span>
          </div>
          {deskStatus && (
            <div className="flex items-start gap-1.5 text-[11px] text-slate-600">
              <Clock
                className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                  deskStatus.isOpen ? "text-[#0F766E]" : "text-slate-400"
                }`}
                aria-hidden="true"
              />
              <span>
                <strong className="text-slate-800">{deskStatus.shortLabel}:</strong>{" "}
                {deskStatus.detailLine}
              </span>
            </div>
          )}
        </div>

        <div className="pt-0.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <button
            type="submit"
            disabled={hasInvalidCustomInput}
            className={`flex-1 inline-flex items-center justify-center gap-2 font-bold px-5 py-3 rounded-xl text-sm shadow-sm transition-all ${
              hasInvalidCustomInput
                ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                : "bg-[#25D366] hover:bg-[#20bd5a] text-white cursor-pointer"
            }`}
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Enquire on WhatsApp</span>
            <Send className="w-3.5 h-3.5 shrink-0 opacity-90" />
          </button>

          <button
            type="button"
            disabled={hasInvalidCustomInput}
            onClick={handleEmailSubmit}
            className={`inline-flex items-center justify-center gap-2 font-semibold px-4 py-3 rounded-xl text-xs sm:text-sm border transition-colors ${
              hasInvalidCustomInput
                ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                : "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200/80 cursor-pointer"
            }`}
          >
            <Mail className="w-4 h-4 text-slate-600 shrink-0" />
            <span>Send via Email</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
          <span>
            No obligation • Review your pre-filled message before sending
          </span>
          <a
            href={`tel:${BUSINESS_CONFIG.telPhone}`}
            onClick={() => trackPhoneClick(undefined, BUSINESS_CONFIG.displayPhone)}
            className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-amber-700"
          >
            <Phone className="w-3 h-3 text-amber-600" />
            Talk to a Delhi Specialist ({BUSINESS_CONFIG.displayPhone})
          </a>
        </div>
      </form>
    </div>
  );
};


