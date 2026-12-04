import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Search,
  X,
} from "lucide-react";
import type { DocumentCategory } from "../data/knowledgeBase";
import {
  DOCUMENT_CATEGORIES,
  DOCUMENT_OPTION_GROUPS,
  DOCUMENT_OPTIONS,
  getDocumentByNameOrId,
  type DocumentOption,
} from "../data/documentCatalog";
import {
  CUSTOM_DOCUMENT_INVALID_ERROR,
  MAX_CUSTOM_DOCUMENT_CHARS,
  validateCustomTextInput,
  type CustomTextFieldKind,
  type CustomTextValidationResult,
} from "../utils/routeInputValidation";
import { useMobileComboboxPositioning } from "../utils/mobileKeyboardScroll";
import { useOverlayBackHandler } from "../utils/overlayBackStack";
import {
  MobileSearchSheet,
  markMobileSheetJustClosed,
  useIsMobileViewport,
  wasMobileSheetJustClosed,
} from "./MobileSearchSheet";

export const SMART_OTHER_DOC_VALUE = "__OTHER_DOCUMENT__";
export const SMART_MULTIPLE_DOCS_VALUE =
  "Multiple / Combined Document Set";

export interface SmartSelectableOption {
  label: string;
  value: string;
  shortTag?: string;
  group?: string;
  badge?: string;
  badgeTone?: "teal" | "amber" | "indigo" | "slate" | "emerald";
  keywords?: string[];
}

export type SmartDocumentMode =
  | "catalog-all"
  | "catalog-category"
  | "custom-list";

const CATEGORY_BADGE_MAP: Record<
  DocumentCategory,
  { text: string; tone: "teal" | "amber" | "indigo" | "slate" | "emerald" }
> = {
  educational: { text: "Educational", tone: "indigo" },
  personal: { text: "Personal", tone: "teal" },
  commercial: { text: "Commercial", tone: "amber" },
  medical_religious: { text: "Medical / Religious", tone: "emerald" },
  specialized: { text: "Specialized", tone: "slate" },
};

const DOC_SYNONYM_MAP: Record<string, string[]> = {
  "degree certificate": ["btech", "b.tech", "bachelor", "master", "mba", "phd", "bsc", "bcom", "ba", "university", "graduation"],
  "diploma certificate": ["polytechnic", "iti", "technical", "pg diploma"],
  "mark sheet": ["marksheet", "transcript", "grade card", "semester", "consolidated"],
  "birth certificate": ["dob", "municipal", "crs", "born", "child"],
  "marriage certificate": ["nikahnama", "nikah", "spouse", "wedding", "shaadi", "husband", "wife"],
  "police clearance certificate": ["pcc", "psk", "rpo", "passport office", "criminal record"],
  "single status": ["bachelorhood", "unmarried", "cenomar", "non-marriage", "bachelor"],
  "power of attorney": ["poa", "wakala", "attorney", "property", "litigation"],
  "death certificate": ["demise", "deceased", "claim", "inheritance", "legal heir"],
  "experience certificate": ["relieving", "employment", "work experience", "salary", "hr letter"],
  "medical fitness": ["doctor", "hospital", "health", "mbbs", "vaccination"],
  "certificate of origin": ["coo", "export", "customs", "chamber"],
  "commercial invoice": ["export", "packing list", "shipment", "bill"],
  "affidavit": ["declaration", "name change", "one and the same", "notary", "noc"],
};

function getKeywordsForCatalogDoc(doc: DocumentOption): string[] {
  const lower = `${doc.name} ${doc.shortChipLabel}`.toLowerCase();
  const extra: string[] = [doc.category, doc.shortChipLabel.toLowerCase()];
  for (const [needle, syns] of Object.entries(DOC_SYNONYM_MAP)) {
    if (lower.includes(needle)) {
      extra.push(...syns);
    }
  }
  return extra;
}

export function useSmartDocumentState(params?: {
  initialValue?: string;
  customKind?: CustomTextFieldKind;
}) {
  const customKind = params?.customKind ?? "document";
  const [selectedValue, setSelectedValue] = useState<string>(
    params?.initialValue ?? ""
  );
  const [customValue, setCustomValue] = useState<string>("");

  const isOtherSelected = selectedValue === SMART_OTHER_DOC_VALUE;
  const isUnselected = !selectedValue.trim() && !customValue.trim();

  const validation = useMemo<CustomTextValidationResult | null>(() => {
    if (!isOtherSelected) return null;
    return validateCustomTextInput(customValue, customKind);
  }, [isOtherSelected, customValue, customKind]);

  const isCustomInvalid = Boolean(
    isOtherSelected && validation && validation.status === "invalid"
  );
  const isCustomEmpty = Boolean(
    isOtherSelected && (!validation || validation.status === "empty")
  );
  const isBlocked = isUnselected || isCustomInvalid || isCustomEmpty;

  const effectiveLabel = useMemo(() => {
    if (isOtherSelected) {
      if (validation?.status === "valid" && validation.cleanedValue) {
        return validation.cleanedValue;
      }
      return customValue.trim();
    }
    return selectedValue.trim();
  }, [isOtherSelected, validation, customValue, selectedValue]);

  const matchedCatalogDoc = useMemo<DocumentOption | undefined>(() => {
    if (!effectiveLabel || isOtherSelected) return undefined;
    return getDocumentByNameOrId(effectiveLabel);
  }, [effectiveLabel, isOtherSelected]);

  const inferredCategory = useMemo<DocumentCategory>(() => {
    if (matchedCatalogDoc) return matchedCatalogDoc.category;
    const lower = effectiveLabel.toLowerCase();
    if (
      lower.includes("degree") ||
      lower.includes("diploma") ||
      lower.includes("marksheet") ||
      lower.includes("transcript") ||
      lower.includes("school") ||
      lower.includes("bonafide") ||
      lower.includes("hrd")
    ) {
      return "educational";
    }
    if (
      lower.includes("commercial") ||
      lower.includes("invoice") ||
      lower.includes("origin") ||
      lower.includes("incorporation") ||
      lower.includes("board resolution") ||
      lower.includes("chamber") ||
      lower.includes("export") ||
      lower.includes("moa") ||
      lower.includes("aoa")
    ) {
      return "commercial";
    }
    if (
      lower.includes("medical") ||
      lower.includes("vaccination") ||
      lower.includes("baptism") ||
      lower.includes("nikah")
    ) {
      return "medical_religious";
    }
    return "personal";
  }, [matchedCatalogDoc, effectiveLabel]);

  return {
    selectedValue,
    setSelectedValue,
    customValue,
    setCustomValue,
    isOtherSelected,
    isUnselected,
    effectiveLabel,
    isCustomInvalid,
    isCustomEmpty,
    isBlocked,
    validation,
    matchedCatalogDoc,
    inferredCategory,
  };
}

interface SmartDocumentSelectorProps {
  id: string;
  label?: string;
  hideLabel?: boolean;
  placeholder?: string;
  theme?: "dark" | "light";
  shineActive?: boolean;
  shineHintText?: string;
  mode: SmartDocumentMode;
  priorityCategory?: DocumentCategory;
  customOptions?: SmartSelectableOption[];
  includeMultipleOption?: boolean;
  includeOtherOption?: boolean;
  multipleOptionLabel?: string;
  otherOptionLabel?: string;
  customPlaceholder?: string;
  customKind?: CustomTextFieldKind;
  selectedValue: string;
  customValue: string;
  onSelectValue: (value: string) => void;
  onCustomValueChange: (value: string) => void;
  onFocus?: () => void;
  validation?: CustomTextValidationResult | null;
  inputRefExternal?: React.RefObject<HTMLInputElement | null>;
}

/**
 * Unified Searchable Document / Option Combobox (Twin to SmartDestinationSelector)
 * - Starts cleanly unselected (`""`) — never auto-picks the first item.
 * - Supports all 69+ Indian documents grouped cleanly, category-prioritized browsing,
 *   or curated page-specific searchable options.
 * - "Other (Specify)" is ALWAYS strictly last, with 1-tap custom use & anti-gibberish validation.
 */
export const SmartDocumentSelector: React.FC<SmartDocumentSelectorProps> = ({
  id,
  label,
  hideLabel = false,
  placeholder = "Search or select document (e.g., Degree, Birth, Marriage)...",
  theme = "dark",
  shineActive = false,
  shineHintText = "Select document",
  mode,
  priorityCategory,
  customOptions = [],
  includeMultipleOption = true,
  includeOtherOption = true,
  multipleOptionLabel = SMART_MULTIPLE_DOCS_VALUE,
  otherOptionLabel = "Other (Specify Document Name)",
  customPlaceholder = "Type valid document name (e.g., Adoption Deed, Bonafide)...",
  customKind = "document",
  selectedValue,
  customValue,
  onSelectValue,
  onCustomValueChange,
  onFocus,
  validation: externalValidation,
  inputRefExternal,
}) => {
  const isLight = theme === "light";
  const isMobileViewport = useIsMobileViewport();
  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const internalInputRef = useRef<HTMLInputElement | null>(null);
  const customInputRef = useRef<HTMLInputElement | null>(null);
  const inputRef = inputRefExternal || internalInputRef;

  // Smoothly scroll combobox on desktop/inline popover only (mobile uses MobileSearchSheet)
  const { dropdownMaxHeight, realignToTop } = useMobileComboboxPositioning(
    isOpen && !isMobileViewport,
    containerRef,
    inputRef
  );

  // Build normalized grouped option list
  const { groupedSections, flatOptions, otherOptionItem } = useMemo(() => {
    const sections: Array<{ title: string; items: SmartSelectableOption[] }> =
      [];

    if (mode === "custom-list") {
      // Partition out any "Other" entry so it is strictly last
      const regular: SmartSelectableOption[] = [];
      let explicitOther: SmartSelectableOption | null = null;
      for (const opt of customOptions) {
        if (
          opt.value === "Other" ||
          opt.value === SMART_OTHER_DOC_VALUE ||
          opt.label.toLowerCase().startsWith("other")
        ) {
          explicitOther = {
            ...opt,
            value: SMART_OTHER_DOC_VALUE,
            badge: "Custom",
            badgeTone: "slate",
          };
        } else {
          regular.push(opt);
        }
      }

      // Group by opt.group if provided
      const groupMap = new Map<string, SmartSelectableOption[]>();
      for (const item of regular) {
        const g = item.group || "Available Options";
        if (!groupMap.has(g)) groupMap.set(g, []);
        groupMap.get(g)!.push(item);
      }
      groupMap.forEach((items, title) => {
        sections.push({ title, items });
      });

      const finalOther: SmartSelectableOption = explicitOther || {
        label: otherOptionLabel,
        value: SMART_OTHER_DOC_VALUE,
        shortTag: "Other",
        badge: "Custom",
        badgeTone: "slate",
      };
      return {
        groupedSections: sections,
        flatOptions: regular,
        otherOptionItem: finalOther,
      };
    }

    // Catalog mode ("catalog-all" or "catalog-category")
    const orderedGroups = [...DOCUMENT_OPTION_GROUPS];
    if (mode === "catalog-category" && priorityCategory) {
      orderedGroups.sort((a, b) => {
        if (a.category.id === priorityCategory) return -1;
        if (b.category.id === priorityCategory) return 1;
        return 0;
      });
    }

    const flat: SmartSelectableOption[] = [];
    for (const grp of orderedGroups) {
      const catBadge = CATEGORY_BADGE_MAP[grp.category.id] || {
        text: grp.category.shortLabel,
        tone: "slate" as const,
      };
      const items: SmartSelectableOption[] = grp.options.map((doc) => ({
        label: doc.name,
        value: doc.name,
        shortTag: doc.shortChipLabel,
        group: grp.category.label,
        badge: catBadge.text,
        badgeTone: catBadge.tone,
        keywords: getKeywordsForCatalogDoc(doc),
      }));

      // If this is the prioritized category and multiple option is requested, add Multiple right at end of priority group or in combined section
      sections.push({
        title:
          mode === "catalog-category" && grp.category.id === priorityCategory
            ? `Recommended: ${grp.category.label} (${items.length})`
            : `${grp.category.label} (${items.length})`,
        items,
      });
      flat.push(...items);
    }

    if (includeMultipleOption) {
      const multiItem: SmartSelectableOption = {
        label: multipleOptionLabel,
        value: multipleOptionLabel,
        shortTag: "Multiple Documents",
        group: "Combined Set",
        badge: "Bundle",
        badgeTone: "emerald",
        keywords: ["multiple", "combined", "bundle", "set", "all", "several"],
      };
      sections.push({
        title: "Multiple / Combined Documents",
        items: [multiItem],
      });
      flat.push(multiItem);
    }

    const finalOther: SmartSelectableOption = {
      label: otherOptionLabel,
      value: SMART_OTHER_DOC_VALUE,
      shortTag: "Other",
      badge: "Custom",
      badgeTone: "slate",
    };

    return {
      groupedSections: sections,
      flatOptions: flat,
      otherOptionItem: finalOther,
    };
  }, [
    mode,
    priorityCategory,
    customOptions,
    includeMultipleOption,
    multipleOptionLabel,
    otherOptionLabel,
  ]);

  const selectedOptionObj = useMemo(
    () => flatOptions.find((o) => o.value === selectedValue) || null,
    [flatOptions, selectedValue]
  );

  const resolvedDisplayText = useMemo(() => {
    if (selectedValue === SMART_OTHER_DOC_VALUE) {
      return customValue || "";
    }
    if (selectedOptionObj) return selectedOptionObj.label;
    return selectedValue || "";
  }, [selectedValue, customValue, selectedOptionObj]);

  const [searchText, setSearchText] = useState<string>(resolvedDisplayText);
  // Dedicated mobile search query so MobileSearchSheet always opens clean with full list,
  // never shows clipped selected labels inside the search box, and X clears ONLY the search query.
  const [mobileQuery, setMobileQuery] = useState<string>("");

  // Sync displayed text whenever parent changes selection programmatically
  useEffect(() => {
    if (selectedValue === SMART_OTHER_DOC_VALUE) {
      setSearchText(customValue);
    } else if (selectedOptionObj) {
      setSearchText(selectedOptionObj.label);
    } else {
      setSearchText(selectedValue);
    }
  }, [selectedValue, customValue, selectedOptionObj]);

  const closeDesktopDropdown = useCallback(() => {
    setIsOpen(false);
    setSearchText(resolvedDisplayText);
  }, [resolvedDisplayText]);

  // Register desktop inline dropdown in global Back/Escape stack (level: dropdown)
  useOverlayBackHandler(isOpen && !isMobileViewport, closeDesktopDropdown, {
    id: `smart-doc-dropdown-${id}`,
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

  const isOtherSelected = selectedValue === SMART_OTHER_DOC_VALUE;

  const computedValidation = useMemo<CustomTextValidationResult | null>(() => {
    if (externalValidation !== undefined) return externalValidation;
    if (!isOtherSelected) return null;
    return validateCustomTextInput(customValue, customKind);
  }, [externalValidation, isOtherSelected, customValue, customKind]);

  const isInvalid = Boolean(
    isOtherSelected &&
      computedValidation &&
      computedValidation.status === "invalid"
  );
  const isCustomEmpty = Boolean(
    isOtherSelected &&
      (!computedValidation || computedValidation.status === "empty")
  );
  const isValid = Boolean(
    (selectedValue && selectedValue !== SMART_OTHER_DOC_VALUE) ||
      (isOtherSelected && computedValidation?.status === "valid")
  );

  const activeSearchText =
    isMobileViewport && isOpen ? mobileQuery : searchText;

  const isQueryFiltering =
    isMobileViewport && isOpen
      ? Boolean(mobileQuery.trim())
      : Boolean(searchText.trim()) &&
        searchText.trim() !== resolvedDisplayText &&
        !isOtherSelected;

  const filteredMatches = useMemo(() => {
    const q = activeSearchText.trim().toLowerCase();
    if (!q || !isQueryFiltering) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return flatOptions
      .filter((opt) => {
        const haystack = [
          opt.label,
          opt.shortTag || "",
          opt.group || "",
          opt.badge || "",
          ...(opt.keywords || []),
        ]
          .join(" ")
          .toLowerCase();
        return tokens.every((t) => haystack.includes(t));
      })
      .slice(0, 30);
  }, [activeSearchText, isQueryFiltering, flatOptions]);

  const handlePickOption = (opt: SmartSelectableOption) => {
    markMobileSheetJustClosed();
    setMobileQuery("");
    if (opt.value === SMART_OTHER_DOC_VALUE) {
      onSelectValue(SMART_OTHER_DOC_VALUE);
      setIsOpen(false);
      setTimeout(() => customInputRef.current?.focus(), 60);
      return;
    }
    setSearchText(opt.label);
    onCustomValueChange("");
    onSelectValue(opt.value);
    setIsOpen(false);
    // Dismiss mobile soft keyboard cleanly after preset selection so next step / CTA is immediately visible
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      inputRef.current?.blur();
    }
  };

  const handleUseTypedAsCustom = (typed: string) => {
    markMobileSheetJustClosed();
    setMobileQuery("");
    const clean = typed.trim().slice(0, MAX_CUSTOM_DOCUMENT_CHARS);
    onSelectValue(SMART_OTHER_DOC_VALUE);
    onCustomValueChange(clean);
    setSearchText(clean);
    setIsOpen(false);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      inputRef.current?.blur();
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // If user is actively typing a search query inside an open desktop dropdown,
    // clear ONLY the search query and keep the dropdown open + preserve current selection.
    if (!isMobileViewport && isOpen && isQueryFiltering) {
      setSearchText("");
      inputRef.current?.focus();
      return;
    }
    setSearchText("");
    setMobileQuery("");
    onCustomValueChange("");
    onSelectValue("");
    if (!isMobileViewport) {
      setIsOpen(true);
      inputRef.current?.focus();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchText(val);
    setIsOpen(true);

    const trimmed = val.trim();
    if (!trimmed) {
      onCustomValueChange("");
      onSelectValue("");
      return;
    }

    // Check exact match against presets
    const exact = flatOptions.find(
      (o) =>
        o.label.toLowerCase() === trimmed.toLowerCase() ||
        o.value.toLowerCase() === trimmed.toLowerCase()
    );
    if (exact) {
      onCustomValueChange("");
      onSelectValue(exact.value);
      return;
    }

    // If user is currently editing custom "Other" text directly inside combobox
    if (isOtherSelected) {
      onCustomValueChange(val);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsOpen(false);
    } else if (e.key === "Enter" && isOpen) {
      if (isQueryFiltering && filteredMatches.length > 0) {
        e.preventDefault();
        handlePickOption(filteredMatches[0]);
      } else if (isQueryFiltering && searchText.trim().length >= 3) {
        e.preventDefault();
        handleUseTypedAsCustom(searchText);
      }
    }
  };

  const renderBadgeClass = (
    tone: SmartSelectableOption["badgeTone"] = "slate"
  ) => {
    if (tone === "teal")
      return "bg-teal-50 text-[#0F766E] border border-teal-200/80";
    if (tone === "amber")
      return "bg-amber-50 text-amber-800 border border-amber-200/80";
    if (tone === "indigo")
      return "bg-indigo-50 text-indigo-800 border border-indigo-200/80";
    if (tone === "emerald")
      return "bg-emerald-50 text-emerald-800 border border-emerald-200/80";
    return "bg-slate-100 text-slate-700 border border-slate-200/80";
  };

  const renderOptionRow = (opt: SmartSelectableOption) => {
    const isSelected = selectedValue === opt.value;
    return (
      <button
        key={`${opt.group || "g"}-${opt.value}`}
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
          handlePickOption(opt);
        }}
        className={`w-full max-w-full min-w-0 box-border px-3 py-2.5 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors touch-manipulation ${
          isSelected ? "bg-teal-50" : "hover:bg-slate-50"
        }`}
      >
        <span className="flex-1 min-w-0 text-xs font-bold text-[#0A192F] leading-snug line-clamp-2 break-words">
          {opt.label}
        </span>
        {opt.badge && (
          <span
            className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${renderBadgeClass(
              opt.badgeTone
            )}`}
          >
            {opt.badge}
          </span>
        )}
      </button>
    );
  };

  // Expose total catalog count cleanly for accessibility
  const listboxAriaLabel = label || "Select document or option";

  const openMobileSheet = () => {
    if (wasMobileSheetJustClosed()) return;
    onFocus?.();
    // Always open mobile search clean with empty query so full list & placeholder appear cleanly
    setMobileQuery("");
    setIsOpen(true);
  };

  const closeMobileSheet = () => {
    markMobileSheetJustClosed();
    setMobileQuery("");
    setIsOpen(false);
    setSearchText(resolvedDisplayText);
  };

  const renderListboxContent = () =>
    isQueryFiltering ? (
      <>
        {filteredMatches.length > 0 ? (
          <>
            <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 sticky top-0 z-10">
              Matching Options ({filteredMatches.length})
            </div>
            {filteredMatches.map(renderOptionRow)}
          </>
        ) : (
          <div className="px-3.5 py-3 text-xs text-slate-600">
            No preset match for{" "}
            <strong className="text-[#0A192F]">
              &ldquo;{activeSearchText.trim()}&rdquo;
            </strong>
            .
          </div>
        )}

        {/* Offer 1-tap Custom Option at the bottom when typing (if enabled) */}
        {includeOtherOption && activeSearchText.trim().length >= 2 && (
          <button
            type="button"
            role="option"
            aria-selected={false}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => handleUseTypedAsCustom(activeSearchText)}
            className="w-full max-w-full min-w-0 box-border px-3 py-2.5 text-left bg-teal-50/70 hover:bg-teal-50 flex items-center justify-between gap-2 cursor-pointer"
          >
            <span className="flex-1 min-w-0 text-xs font-extrabold text-[#0F766E] truncate">
              Use custom: &ldquo;{activeSearchText.trim()}&rdquo;
            </span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-teal-200 text-[#0F766E] shrink-0">
              Other
            </span>
          </button>
        )}
      </>
    ) : (
      <>
        {groupedSections.map((sec) => (
          <React.Fragment key={sec.title}>
            <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-[#0F766E] sticky top-0 z-10">
              {sec.title}
            </div>
            {sec.items.map(renderOptionRow)}
          </React.Fragment>
        ))}

        {/* "Other (Specify)" ALWAYS strictly LAST when enabled */}
        {includeOtherOption && (
          <>
            <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 sticky top-0 z-10">
              Not Listed Above?
            </div>
            {renderOptionRow(otherOptionItem)}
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
        <div className="flex items-center justify-between gap-1.5 min-w-0 max-w-full">
          <label
            htmlFor={id}
            className={`block min-w-0 flex-1 break-words text-xs font-bold transition-colors ${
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
            value={
              isOtherSelected && !isOpen
                ? customValue.trim()
                  ? `Other: ${customValue.trim()}`
                  : otherOptionItem.label
                : isMobileViewport
                ? resolvedDisplayText
                : searchText
            }
            onFocus={(e) => {
              if (isMobileViewport) {
                inputRef.current?.blur();
                return;
              }
              onFocus?.();
              if (isOtherSelected) {
                setSearchText(customValue);
              } else if (searchText && searchText === resolvedDisplayText) {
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
            placeholder={placeholder}
            className={`w-full max-w-full min-w-0 box-border truncate pl-8 pr-16 py-2.5 rounded-xl bg-white text-[#0A192F] text-xs sm:text-sm font-bold placeholder:text-slate-400 placeholder:font-medium focus:outline-none focus:ring-2 transition-colors border ${
              isMobileViewport ? "cursor-pointer" : ""
            } ${
              isInvalid
                ? "border-red-500 focus:ring-red-400/50 bg-red-50/40"
                : isValid
                ? isLight
                  ? "border-emerald-500 focus:ring-[#0F766E]/25"
                  : "border-emerald-400 focus:ring-teal-400"
                : isLight
                ? "border-slate-300 hover:border-[#0F766E]/60 focus:border-[#0F766E] focus:ring-[#0F766E]/20"
                : "border-slate-300 focus:ring-teal-400"
            }`}
          />

          <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
            {(searchText || selectedValue) && (
              <button
                type="button"
                aria-label="Clear selection"
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleClear}
                className="p-1.5 rounded-md text-slate-400 hover:text-[#0A192F] hover:bg-slate-100 cursor-pointer transition-colors"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              aria-label={isOpen ? "Close options" : "Open options"}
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
              className="p-1.5 rounded-md text-slate-500 hover:text-[#0A192F] hover:bg-slate-100 cursor-pointer transition-colors"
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

        {/* Desktop Inline Searchable Grouped Dropdown Listbox */}
        {isOpen && !isMobileViewport && (
          <div
            role="listbox"
            aria-label={listboxAriaLabel}
            style={
              dropdownMaxHeight
                ? { maxHeight: `${dropdownMaxHeight}px` }
                : undefined
            }
            className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-72 overflow-y-auto overscroll-contain rounded-xl bg-white border border-slate-200 shadow-2xl divide-y divide-slate-100 text-left"
          >
            {renderListboxContent()}
          </div>
        )}

        {/* Mobile Full-Viewport Keyboard-Safe Search Sheet */}
        <MobileSearchSheet
          isOpen={isOpen && isMobileViewport}
          onClose={closeMobileSheet}
          title={listboxAriaLabel}
          currentSelectionLabel={
            isOtherSelected
              ? customValue.trim()
                ? `Other: ${customValue.trim()}`
                : otherOptionItem.label
              : resolvedDisplayText || undefined
          }
          searchValue={mobileQuery}
          onSearchChange={(val) => setMobileQuery(val)}
          onClearSearch={() => setMobileQuery("")}
          placeholder={placeholder}
          searchAriaLabel={listboxAriaLabel}
          theme="light"
        >
          {renderListboxContent()}
        </MobileSearchSheet>
      </div>

      {/* Inline Custom "Other" Input when user explicitly chooses Other */}
      {isOtherSelected && (
        <div className="space-y-1.5 pt-0.5">
          <div className="relative">
            <input
              ref={customInputRef}
              type="text"
              maxLength={MAX_CUSTOM_DOCUMENT_CHARS}
              enterKeyHint="done"
              value={customValue}
              onChange={(e) => {
                const nextVal = e.target.value.slice(0, MAX_CUSTOM_DOCUMENT_CHARS);
                onCustomValueChange(nextVal);
                setSearchText(nextVal);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  e.currentTarget.blur();
                }
              }}
              aria-invalid={isInvalid}
              placeholder={customPlaceholder}
              aria-label={otherOptionItem.label}
              className={`w-full max-w-full min-w-0 box-border pl-3 pr-12 py-2 rounded-lg text-base sm:text-xs font-semibold placeholder:text-slate-400 focus:outline-none transition-colors border-2 ${
                isInvalid
                  ? "border-red-500 bg-red-50 text-[#0A192F] focus:ring-2 focus:ring-red-400/30"
                  : computedValidation?.status === "valid"
                  ? "border-emerald-500 bg-white text-[#0A192F] focus:ring-2 focus:ring-emerald-400/25"
                  : isLight
                  ? "border-teal-300 bg-teal-50/35 text-[#0A192F] focus:bg-white focus:border-[#0F766E]"
                  : "border-amber-300/80 bg-white text-[#0A192F] focus:border-teal-400"
              }`}
            />
            <span
              className={`absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-bold tabular-nums pointer-events-none ${
                isInvalid
                  ? "text-red-600"
                  : customValue.length >= MAX_CUSTOM_DOCUMENT_CHARS
                  ? "text-amber-700"
                  : "text-slate-400"
              }`}
            >
              {customValue.length}/{MAX_CUSTOM_DOCUMENT_CHARS}
            </span>
          </div>

          {isInvalid && (
            <p
              role="alert"
              className={`text-[11px] font-bold rounded-lg px-2.5 py-1.5 flex items-start gap-1.5 leading-snug ${
                isLight
                  ? "text-red-700 bg-red-50 border border-red-200"
                  : "text-red-100 bg-red-500/20 border border-red-400/60"
              }`}
            >
              <AlertCircle
                className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                  isLight ? "text-red-600" : "text-red-300"
                }`}
              />
              <span>
                {computedValidation?.errorMessage ||
                  CUSTOM_DOCUMENT_INVALID_ERROR}
              </span>
            </p>
          )}

          {isCustomEmpty && (
            <p
              className={`text-[11px] font-semibold flex items-center gap-1 ${
                isLight ? "text-amber-700" : "text-amber-200"
              }`}
            >
              <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
              <span>Letters &amp; spaces only (max {MAX_CUSTOM_DOCUMENT_CHARS} chars).</span>
            </p>
          )}

          {computedValidation?.status === "valid" && (
            <p
              className={`text-[11px] font-bold flex items-center gap-1 ${
                isLight ? "text-emerald-700" : "text-emerald-200"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                Ready: {computedValidation.cleanedValue}
              </span>
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export { DOCUMENT_CATEGORIES, DOCUMENT_OPTIONS };
