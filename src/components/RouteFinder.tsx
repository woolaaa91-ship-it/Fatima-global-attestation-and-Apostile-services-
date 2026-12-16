import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { scrollToSectionById, scrollToRouteResult } from "../utils/modalHistory";
import { usePersistedPageState } from "../utils/smartBackNavigation";
import { useOverlayBackHandler } from "../utils/overlayBackStack";
import { openGlobalPriorityCallModal } from "../utils/priorityCallBus";
import { buildContextWhatsAppCtaLabel } from "../utils/whatsappCta";
import {
  formatDocumentRef,
  formatGenericDocumentNoun,
  formatPriorityCallCountryNote,
  isPluralDocumentLabel,
} from "../utils/documentPhrase";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  DocumentCategory,
  KnowledgeRecord,
  INITIAL_KNOWLEDGE_RECORDS,
} from "../data/knowledgeBase";
import {
  ALL_36_INDIAN_STATES_AND_UTS,
  getStateHrdAuthorityProfile,
} from "../data/indianStatesHrd";
import {
  DOCUMENT_CATEGORIES,
  DOCUMENT_CATEGORY_MAP,
  DOCUMENT_OPTION_GROUPS,
  DOCUMENT_OPTIONS,
  getDocumentByNameOrId,
  type DocumentOption,
} from "../data/documentCatalog";
import {
  Compass,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  Building2,
  GraduationCap,
  Users,
  Stethoscope,
  ShieldAlert,
  Search,
  ChevronDown,
  X,
  Clock,
  BookOpen,
  Globe,
  FileText,
  MapPin,
  Truck,
  Phone,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
import { trackRouteFinderEvent } from "../utils/analytics";
import {
  resolveDestinationRoute,
  resolvePurposeGuidance,
  getAllRouteFinderCountryOptions,
} from "../utils/routeFinderResolver";
import {
  CUSTOM_DOCUMENT_INVALID_ERROR,
  MAX_CUSTOM_DOCUMENT_CHARS,
  validateCustomCountryInput,
  validateCustomTextInput,
} from "../utils/routeInputValidation";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
} from "../utils/countryRestrictions";
import { scrollElementAboveKeyboard } from "../utils/mobileKeyboardScroll";
import { RoutePaperPlaneEasterEgg } from "./MicroEasterEggs";
import {
  MobileSearchSheet,
  markMobileSheetJustClosed,
  useIsMobileViewport,
  wasMobileSheetJustClosed,
} from "./MobileSearchSheet";

export interface RouteFinderStateContext {
  cityName: string;
  isDelhi: boolean;
  stateLabel: string;
  nodalCity: string;
  hrdAuthorityName: string;
  homeDeptName: string;
  hrdTimeline: string;
  majorUniversities: string;
  quoteSectionId?: string;
}

interface RouteFinderProps {
  onSelectService?: (slug: string) => void;
  onRequestQuoteWithDetails?: (details: any) => void;
  isStandalonePage?: boolean;
  stateContext?: RouteFinderStateContext;
  sectionId?: string;
  isEmbeddedCard?: boolean;
}

const RECENT_SEARCHES_STORAGE_KEY = "fga_route_finder_recent_searches_v1";

interface RecentRouteSearch {
  id: string;
  category: DocumentCategory;
  documentType: string;
  documentSlug?: string;
  country: string;
  purpose: string;
  timestamp: number;
}

export const RouteFinder: React.FC<RouteFinderProps> = ({
  onSelectService,
  onRequestQuoteWithDetails,
  isStandalonePage = false,
  stateContext,
  sectionId = "route-finder",
  isEmbeddedCard = false,
}) => {
  const [docCategory, setDocCategory] = usePersistedPageState<
    "" | DocumentCategory
  >("route_finder_doc_category", "personal");
  const [documentType, setDocumentType] = usePersistedPageState<string>(
    "route_finder_doc_type",
    ""
  );
  const [customDocumentType, setCustomDocumentType] =
    usePersistedPageState<string>("route_finder_custom_doc_type", "");
  const [destinationCountry, setDestinationCountry] =
    usePersistedPageState<string>("route_finder_dest_country", "");
  const [customCountry, setCustomCountry] = usePersistedPageState<string>(
    "route_finder_custom_country",
    ""
  );
  const [purpose, setPurpose] = usePersistedPageState<string>(
    "route_finder_purpose",
    ""
  );
  const [customPurpose, setCustomPurpose] = usePersistedPageState<string>(
    "route_finder_custom_purpose",
    ""
  );
  const [issuingState, setIssuingState] = usePersistedPageState<string>(
    "route_finder_issuing_state",
    stateContext?.cityName || ""
  );

  useEffect(() => {
    if (stateContext?.cityName) {
      setIssuingState(stateContext.cityName);
    }
  }, [stateContext?.cityName]);

  const [documentCondition, setDocumentCondition] =
    usePersistedPageState<string>(
      "route_finder_doc_condition",
      "Original Physical"
    );
  const [validationMessage, setValidationMessage] = useState<string>("");

  // Searchable grouped 69-document & country grid combobox state
  const [isDocDropdownOpen, setIsDocDropdownOpen] = useState<boolean>(false);
  const [docSearchQuery, setDocSearchQuery] = useState<string>("");
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState<boolean>(false);
  const [countrySearchQuery, setCountrySearchQuery] = useState<string>("");
  const [blockedCountryNotice, setBlockedCountryNotice] = useState<string>("");
  const docComboboxRef = useRef<HTMLDivElement | null>(null);
  const docSearchInputRef = useRef<HTMLInputElement | null>(null);
  const customDocInputRef = useRef<HTMLInputElement | null>(null);
  const countryFieldRef = useRef<HTMLDivElement | null>(null);
  const countrySearchInputRef = useRef<HTMLInputElement | null>(null);
  const customCountryInputRef = useRef<HTMLInputElement | null>(null);
  const purposeFieldRef = useRef<HTMLDivElement | null>(null);
  const customPurposeInputRef = useRef<HTMLInputElement | null>(null);

  // Recent searches persisted in localStorage (strictly capped at last 2 items & max 20 words per search query)
  const MAX_RECENT_SEARCHES = 2;
  const MAX_RECENT_SEARCH_WORDS = 20;
  const clampToMaxWords = (raw: string, maxWords = MAX_RECENT_SEARCH_WORDS): string => {
    const tokens = raw.trim().split(/\s+/).filter(Boolean);
    return tokens.slice(0, maxWords).join(" ");
  };

  const [recentSearches, setRecentSearches] = useState<RecentRouteSearch[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(RECENT_SEARCHES_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(
          (item) =>
            item &&
            typeof item.documentType === "string" &&
            typeof item.category === "string"
        )
        .slice(0, MAX_RECENT_SEARCHES)
        .map((item) => ({
          ...item,
          documentType: clampToMaxWords(String(item.documentType || "")),
          country: clampToMaxWords(String(item.country || "")),
          purpose: clampToMaxWords(String(item.purpose || "")),
        }));
    } catch {
      return [];
    }
  });

  const saveRecentSearch = (entry: {
    category: DocumentCategory;
    documentType: string;
    documentSlug?: string;
    country: string;
    purpose: string;
  }) => {
    const cleanDoc = clampToMaxWords(entry.documentType);
    const cleanCountry = clampToMaxWords(entry.country);
    const cleanPurpose = clampToMaxWords(entry.purpose);
    if (!cleanDoc && !cleanCountry) return;

    setRecentSearches((prev) => {
      const filtered = prev.filter(
        (item) =>
          !(
            item.documentType.toLowerCase() === cleanDoc.toLowerCase() &&
            item.country.toLowerCase() === cleanCountry.toLowerCase()
          )
      );
      const next: RecentRouteSearch[] = [
        {
          id: `${entry.category}:${cleanDoc}:${cleanCountry}:${Date.now()}`,
          category: entry.category,
          documentType: cleanDoc,
          documentSlug: entry.documentSlug,
          country: cleanCountry,
          purpose: cleanPurpose,
          timestamp: Date.now(),
        },
        ...filtered,
      ].slice(0, MAX_RECENT_SEARCHES);

      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(
            RECENT_SEARCHES_STORAGE_KEY,
            JSON.stringify(next)
          );
        } catch {
          // Ignore storage quota errors
        }
      }
      return next;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(RECENT_SEARCHES_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
  };

  // Scroll-triggered one-time sequential shine state:
  // 1 = Select Document Category box, 2 = 1. Specific Document, 3 = 2. Destination Country, 4 = 3. Primary Purpose, 5 = Check Attestation Route
  const formCardRef = useRef<HTMLDivElement | null>(null);
  const hasPlayedFinderGuideRef = useRef<boolean>(false);
  const [isFinderInView, setIsFinderInView] = useState<boolean>(false);
  const [userInteractedFinder, setUserInteractedFinder] = useState<boolean>(false);
  const [activeShineBox, setActiveShineBox] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [activeCategoryBtnShine, setActiveCategoryBtnShine] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [submittedRouteSignature, setSubmittedRouteSignature] = useState<string>("");

  // Local saved knowledge records (seeded with INITIAL_KNOWLEDGE_RECORDS and synced with local server store)
  const [knowledgeRecords, setKnowledgeRecords] = useState<KnowledgeRecord[]>(
    INITIAL_KNOWLEDGE_RECORDS
  );
  const [activeRecord, setActiveRecord] =
    usePersistedPageState<KnowledgeRecord | null>(
      "route_finder_active_record",
      null
    );
  const [matchType, setMatchType] = usePersistedPageState<
    "exact" | "country_category" | "country_general" | "none"
  >("route_finder_match_type", "none");

  const isMobileViewport = useIsMobileViewport();

  const closeDesktopDocDropdown = useCallback(() => {
    setIsDocDropdownOpen(false);
    document.getElementById("finder-doc-type")?.focus();
  }, []);

  const closeDesktopCountryDropdown = useCallback(() => {
    setIsCountryDropdownOpen(false);
    document.getElementById("finder-country")?.focus();
  }, []);

  // Global Back & Escape registration for desktop inline dropdowns (mobile uses MobileSearchSheet)
  useOverlayBackHandler(
    isDocDropdownOpen && !isMobileViewport,
    closeDesktopDocDropdown,
    { id: "route-finder-doc-dropdown", level: "dropdown" }
  );

  useOverlayBackHandler(
    isCountryDropdownOpen && !isMobileViewport,
    closeDesktopCountryDropdown,
    { id: "route-finder-country-dropdown", level: "dropdown" }
  );

  // Close searchable document dropdown on outside click (desktop inline popover only)
  useEffect(() => {
    if (!isDocDropdownOpen || isMobileViewport) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        docComboboxRef.current &&
        event.target instanceof Node &&
        !docComboboxRef.current.contains(event.target)
      ) {
        setIsDocDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    // Smoothly align "1. Specific Document" + open dropdown right below sticky header & above mobile keyboard
    const cancelKeyboardScroll = scrollElementAboveKeyboard(
      docComboboxRef.current,
      {
        extraTopPadding: 10,
        alignTopOnMobile: true,
        minSpaceBelowPx: 290,
      }
    );

    const focusTimer = setTimeout(() => {
      docSearchInputRef.current?.focus({ preventScroll: true });
    }, 30);

    return () => {
      clearTimeout(focusTimer);
      cancelKeyboardScroll();
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isDocDropdownOpen, isMobileViewport]);

  // Close searchable country grid dropdown on outside click (desktop inline popover only)
  useEffect(() => {
    if (!isCountryDropdownOpen || isMobileViewport) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        countryFieldRef.current &&
        event.target instanceof Node &&
        !countryFieldRef.current.contains(event.target)
      ) {
        setIsCountryDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    const cancelKeyboardScroll = scrollElementAboveKeyboard(
      countryFieldRef.current,
      {
        extraTopPadding: 10,
        alignTopOnMobile: true,
        minSpaceBelowPx: 290,
      }
    );

    const focusTimer = setTimeout(() => {
      countrySearchInputRef.current?.focus({ preventScroll: true });
    }, 30);

    return () => {
      clearTimeout(focusTimer);
      cancelKeyboardScroll();
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isCountryDropdownOpen, isMobileViewport]);

  // Observe when user first scrolls to the Document Route Finder form card (one-time trigger)
  useEffect(() => {
    const el = formCardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsFinderInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setIsFinderInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Run sequential one-by-one inner box shine ONCE when scrolled into view
  useEffect(() => {
    if (!isFinderInView || userInteractedFinder || hasPlayedFinderGuideRef.current) {
      return;
    }

    const timers: Array<ReturnType<typeof setTimeout>> = [];

    timers.push(
      setTimeout(() => {
        // Box 1: SELECT DOCUMENT CATEGORY across all 5 categories
        setActiveShineBox(1);
        setActiveCategoryBtnShine(1);
        timers.push(setTimeout(() => setActiveCategoryBtnShine(2), 300));
        timers.push(setTimeout(() => setActiveCategoryBtnShine(3), 600));
        timers.push(setTimeout(() => setActiveCategoryBtnShine(4), 900));
        timers.push(setTimeout(() => setActiveCategoryBtnShine(5), 1200));
        timers.push(setTimeout(() => setActiveCategoryBtnShine(0), 1500));

        // Box 2: 1. Specific Document
        timers.push(
          setTimeout(() => {
            setActiveShineBox(2);
          }, 1550)
        );

        // Box 3: 2. Destination Country
        timers.push(
          setTimeout(() => {
            setActiveShineBox(3);
          }, 2850)
        );

        // Box 4: 3. Primary Purpose of Submission
        timers.push(
          setTimeout(() => {
            setActiveShineBox(4);
          }, 4150)
        );

        // Box 5: Check Attestation Route button
        timers.push(
          setTimeout(() => {
            setActiveShineBox(5);
          }, 5450)
        );

        // Settle cleanly and never repeat automatically
        timers.push(
          setTimeout(() => {
            setActiveShineBox(0);
            setActiveCategoryBtnShine(0);
            hasPlayedFinderGuideRef.current = true;
          }, 6700)
        );
      }, 180)
    );

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [isFinderInView, userInteractedFinder]);

  const triggerGuidedNextBox = (nextBox: 0 | 1 | 2 | 3 | 4 | 5) => {
    hasPlayedFinderGuideRef.current = true;
    setUserInteractedFinder(true);
    setActiveCategoryBtnShine(0);
    setActiveShineBox(nextBox);
    if (nextBox !== 0) {
      setTimeout(() => {
        setActiveShineBox((prev) => (prev === nextBox ? 0 : prev));
      }, 1500);
    }
  };

  const presetCountries = useMemo(() => getAllRouteFinderCountryOptions(), []);

  const filterCountriesByQuery = (rawQuery: string) => {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return presetCountries;

    const scored: Array<{ item: (typeof presetCountries)[number]; score: number }> = [];
    for (const c of presetCountries) {
      const labelLower = c.label.toLowerCase();
      if (labelLower === q || c.searchKeywords.some((kw) => kw === q)) {
        scored.push({ item: c, score: 0 });
      } else if (
        labelLower.startsWith(q) ||
        c.searchKeywords.some((kw) => kw.startsWith(q))
      ) {
        scored.push({ item: c, score: 1 });
      } else if (
        labelLower.includes(q) ||
        c.searchKeywords.some((kw) => kw.includes(q))
      ) {
        scored.push({ item: c, score: 2 });
      } else if ((c.isHagueLabel || "").toLowerCase().includes(q)) {
        scored.push({ item: c, score: 3 });
      }
    }

    scored.sort((a, b) => a.score - b.score);
    return scored.map((entry) => entry.item);
  };

  // Grouped and filtered 69-document options (prioritizes currently selected category when search query is empty)
  const filteredDocumentGroups = useMemo(() => {
    const q = docSearchQuery.trim().toLowerCase();
    const groups = DOCUMENT_OPTION_GROUPS.map((group) => {
      const matched = q
        ? group.options.filter((opt) => {
            if (opt.name.toLowerCase().includes(q)) return true;
            if (opt.shortChipLabel.toLowerCase().includes(q)) return true;
            if (opt.categoryLabel.toLowerCase().includes(q)) return true;
            return opt.searchKeywords.some((kw) => kw.toLowerCase().includes(q));
          })
        : group.options;
      return {
        category: group.category,
        options: matched,
      };
    }).filter((group) => group.options.length > 0);

    if (!q && docCategory) {
      groups.sort((a, b) => {
        if (a.category.id === docCategory) return -1;
        if (b.category.id === docCategory) return 1;
        return a.category.number - b.category.number;
      });
    }

    return groups;
  }, [docSearchQuery, docCategory]);

  // Filtered countries for Step 2 searchable Country grid (Countries ONLY — zero document noise)
  const filteredCountryOptions = useMemo(
    () => filterCountriesByQuery(countrySearchQuery),
    [countrySearchQuery, presetCountries]
  );

  const selectedCountryOption = useMemo(
    () => presetCountries.find((c) => c.label === destinationCountry),
    [destinationCountry, presetCountries]
  );

  const getCountryBadgeTone = (hagueLabel?: string): "amber" | "emerald" => {
    const lower = (hagueLabel || "").toLowerCase();
    if (lower.includes("no mea apostille") || lower.includes("embassy")) {
      return "amber";
    }
    return "emerald";
  };

  // Load saved records from local backend store on mount (zero external API calls)
  useEffect(() => {
    fetch("/api/knowledge/records")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.records) && data.records.length > 0) {
          setKnowledgeRecords(data.records);
        }
      })
      .catch(() => {
        // Fallback to bundled seed records
      });
  }, []);

  const customDocValidation = useMemo(() => {
    if (documentType !== "Other") return null;
    return validateCustomTextInput(customDocumentType, "document");
  }, [documentType, customDocumentType]);

  const isCustomDocInvalid = Boolean(
    documentType === "Other" &&
      customDocValidation &&
      customDocValidation.status === "invalid"
  );

  const isCustomDocIncompleteOrInvalid = Boolean(
    documentType === "Other" &&
      (!customDocValidation || customDocValidation.status !== "valid")
  );

  const effectiveDocType =
    documentType === "Other"
      ? customDocValidation?.status === "valid"
        ? customDocValidation.cleanedValue
        : ""
      : documentType;

  const customCountryValidation = useMemo(() => {
    if (destinationCountry !== "Other") return null;
    return validateCustomCountryInput(customCountry, docCategory, effectiveDocType);
  }, [destinationCountry, customCountry, docCategory, effectiveDocType]);

  const isCustomCountryInvalid = Boolean(
    destinationCountry === "Other" &&
      customCountryValidation &&
      customCountryValidation.status === "invalid"
  );

  const isCustomCountryIncompleteOrInvalid = Boolean(
    destinationCountry === "Other" &&
      (!customCountryValidation || customCountryValidation.status !== "valid")
  );

  const effectiveCountry =
    destinationCountry === "Other"
      ? customCountryValidation?.status === "valid" &&
        customCountryValidation.canonicalCountryName
        ? customCountryValidation.canonicalCountryName
        : ""
      : destinationCountry;

  const customPurposeValidation = useMemo(() => {
    if (purpose !== "Other") return null;
    return validateCustomTextInput(customPurpose, "purpose");
  }, [purpose, customPurpose]);

  const isCustomPurposeInvalid = Boolean(
    purpose === "Other" &&
      customPurposeValidation &&
      customPurposeValidation.status === "invalid"
  );

  const isCustomPurposeIncompleteOrInvalid = Boolean(
    purpose === "Other" &&
      (!customPurposeValidation || customPurposeValidation.status !== "valid")
  );

  const effectivePurpose =
    purpose === "Other"
      ? customPurposeValidation?.status === "valid"
        ? customPurposeValidation.cleanedValue
        : ""
      : purpose;

  const isCheckRouteBlocked =
    isCustomDocIncompleteOrInvalid ||
    isCustomCountryIncompleteOrInvalid ||
    isCustomPurposeIncompleteOrInvalid;

  const selectedCatalogDoc: DocumentOption | undefined = useMemo(
    () => (effectiveDocType ? getDocumentByNameOrId(effectiveDocType) : undefined),
    [effectiveDocType]
  );

  const isSelectionComplete = Boolean(
    docCategory &&
      effectiveDocType &&
      effectiveCountry &&
      !isCheckRouteBlocked &&
      effectivePurpose
  );

  const currentRouteSignature = isSelectionComplete
    ? [
        docCategory,
        effectiveDocType,
        effectiveCountry,
        effectivePurpose,
        issuingState || stateContext?.cityName || "",
        documentCondition,
      ].join("||")
    : "";

  const hasCheckedRouteOnce = submittedRouteSignature !== "";
  const isRouteResultRevealed =
    isSelectionComplete && submittedRouteSignature === currentRouteSignature;
  const isReadyToClickCheck =
    isSelectionComplete && !isCheckRouteBlocked && !isRouteResultRevealed;

  // Smart Country & Route Resolution (works for dropdown countries AND verified countries typed in "Other")
  const resolvedRoute = useMemo(
    () =>
      resolveDestinationRoute({
        rawCountry: effectiveCountry,
        docCategory,
        docType: effectiveDocType,
        knowledgeRecords,
      }),
    [effectiveCountry, docCategory, effectiveDocType, knowledgeRecords]
  );

  // Sync persisted activeRecord & matchType cleanly with smart resolver
  useEffect(() => {
    if (!docCategory || !effectiveCountry || !effectiveDocType) {
      setActiveRecord(null);
      setMatchType("none");
      return;
    }

    if (resolvedRoute.matchedRecord) {
      setActiveRecord(resolvedRoute.matchedRecord);
      if (resolvedRoute.source === "knowledge_exact") {
        setMatchType("exact");
      } else if (
        resolvedRoute.source === "knowledge_category" ||
        resolvedRoute.source === "directory" ||
        resolvedRoute.source === "supplemental"
      ) {
        setMatchType("country_category");
      } else {
        setMatchType("country_general");
      }
      return;
    }

    setActiveRecord(null);
    setMatchType("none");
  }, [docCategory, effectiveCountry, effectiveDocType, resolvedRoute]);

  // Clear validation message once required fields are selected
  useEffect(() => {
    if (isSelectionComplete && validationMessage) {
      setValidationMessage("");
    }
  }, [isSelectionComplete, validationMessage]);

  const effectiveActiveRecord = resolvedRoute.matchedRecord || activeRecord;

  // A record is displayed as a verified match if it matches the country + document category (from KnowledgeBase, 72-country Directory, or HCCH table)
  const isMatchedVerifiedRecord =
    isSelectionComplete &&
    effectiveActiveRecord !== null &&
    (resolvedRoute.source === "knowledge_exact" ||
      resolvedRoute.source === "knowledge_category" ||
      resolvedRoute.source === "directory" ||
      resolvedRoute.source === "supplemental") &&
    effectiveActiveRecord.verificationStatus === "verified";

  const displayDocType =
    documentType === "Other"
      ? customDocumentType.trim()
        ? customDocumentType.trim()
        : "Other (Unspecified Document)"
      : documentType || "Select specific document";

  const displayCountry =
    destinationCountry === "Other"
      ? customCountry.trim()
        ? resolvedRoute.recognizedCountryName &&
          resolvedRoute.source !== "custom_unknown" &&
          resolvedRoute.recognizedCountryName.toLowerCase() !==
            customCountry.trim().toLowerCase()
          ? `${resolvedRoute.recognizedCountryName} (Entered: ${customCountry.trim()})`
          : resolvedRoute.recognizedCountryName || customCountry.trim()
        : "Other (Unspecified Destination)"
      : destinationCountry || "Select destination country";

  const displayPurpose =
    purpose === "Other"
      ? customPurpose.trim()
        ? customPurpose.trim()
        : "Other (Custom Purpose)"
      : purpose || "Select purpose of submission";

  const getVerificationStatusLabel = (): string => {
    if (isMatchedVerifiedRecord) {
      return "Verified Record";
    }
    if (
      effectiveActiveRecord &&
      (matchType !== "exact" ||
        effectiveActiveRecord.verificationStatus === "partially_verified")
    ) {
      return "Partially Verified (Confirmation Required)";
    }
    return "Requires Confirmation";
  };

  const effectiveIssuingState = issuingState || stateContext?.cityName || "";

  const activeStateContext = useMemo<RouteFinderStateContext | undefined>(() => {
    if (issuingState) {
      if (
        stateContext &&
        stateContext.cityName.toLowerCase() === issuingState.toLowerCase()
      ) {
        return stateContext;
      }
      const profile = getStateHrdAuthorityProfile(issuingState);
      return {
        cityName: issuingState,
        isDelhi: issuingState.toLowerCase().includes("delhi"),
        stateLabel: profile.stateLabel,
        nodalCity: profile.nodalCity,
        hrdAuthorityName: profile.hrdAuthorityName,
        homeDeptName: profile.homeDeptName,
        hrdTimeline: profile.hrdTimeline,
        majorUniversities: profile.majorUniversities,
        quoteSectionId: stateContext?.quoteSectionId,
      };
    }
    return stateContext;
  }, [issuingState, stateContext]);

  const formatVerifiedDate = (rawDate?: string): string => {
    if (!rawDate) return "26 Nov 2026";
    const parsed = new Date(`${rawDate}T00:00:00Z`);
    if (Number.isNaN(parsed.getTime())) return rawDate;
    return parsed.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  const conditionGuidance = useMemo(() => {
    switch (documentCondition) {
      case "Laminated":
        return {
          tone: "amber" as const,
          badge: "Action Required • Lamination",
          title: "Laminated Certificate Requires Safe Back-Side Delamination First",
          detail:
            "MEA Apostille stickers, SDM seals, and Foreign Embassy stamps CANNOT be affixed over plastic lamination. Do not peel it at home—our Mayur Vihar Phase 1 desk performs controlled heat-assisted back-side lamination removal before stamping.",
          guideSlug: "/guides/remove-lamination",
          guideLabel: "See Safe Lamination Removal Proof",
        };
      case "Photocopy/Provisional":
        return {
          tone: "amber" as const,
          badge: "Strict Eligibility Check",
          title: "Photocopies Are Not Attested; Provisional Degrees Have Restrictions",
          detail:
            "MEA India and Foreign Embassies do not apostille or legalize plain photocopies. Provisional degree certificates are strictly rejected by Saudi Cultural Attaché & Qatar Embassy, and accepted only by select Hague universities—share a scan for free pre-check first.",
          guideSlug: "/guides/documentation-problems-solutions",
          guideLabel: "See Common Rejection & Original Rules",
        };
      case "Digital (DigiLocker/e-Sanad)":
        return {
          tone: "blue" as const,
          badge: "Digital / e-Sanad Format",
          title: "Digital Certificate / DigiLocker e-Sanad Routing Check",
          detail:
            "If your university or municipal registrar is integrated with NAD / DigiLocker, your document may qualify for MEA e-Sanad digital Apostille/Attestation. However, most Non-Hague Embassies (UAE, Saudi, Qatar, Kuwait) still mandate physical original certificates for embassy counter-stamping.",
          guideSlug: "/guides/e-sanad",
          guideLabel: "Open Official e-Sanad Guide",
        };
      default:
        return {
          tone: "emerald" as const,
          badge: "Ready for Physical Stamping",
          title: "Original Physical Document (Preferred Standard)",
          detail:
            "Clean, un-laminated original certificates qualify directly for Notary, State HRD / Delhi SDM, MEA Apostille sticker, and Foreign Embassy ink attestation.",
          guideSlug: "",
          guideLabel: "",
        };
    }
  }, [documentCondition]);

  const generateWhatsAppInquiry = (): string => {
    const stateLine = effectiveIssuingState
      ? `*Issuing State / UT:* ${effectiveIssuingState}${activeStateContext ? ` (${activeStateContext.stateLabel})` : ""}\n`
      : "";
    const conditionLine = documentCondition
      ? `*Document Condition / Format:* ${documentCondition}\n`
      : "";

    if (!isSelectionComplete) {
      return (
        `Hello Fatima Global Attestation, I would like to confirm the document attestation requirements:\n\n` +
        stateLine +
        conditionLine +
        `*Destination Country:* ${effectiveCountry || "Not specified yet"}\n` +
        `*Document Category:* ${docCategory ? docCategory.toUpperCase() : "Not specified yet"}\n` +
        `*Document Type:* ${effectiveDocType || "Not specified yet"}\n` +
        `*Purpose:* ${effectivePurpose || "Not specified yet"}\n\n` +
        `Please guide me with the exact attestation process for ${formatGenericDocumentNoun(
          effectiveDocType
        )}.`
      );
    }

    const routeLine =
      isMatchedVerifiedRecord && effectiveActiveRecord
        ? effectiveActiveRecord.authenticationRouteTitle
        : "Confirmation Required";
    const statusLine = getVerificationStatusLabel();

    return (
      `Hello Fatima Global Attestation, I would like to confirm the document attestation requirements:\n\n` +
      stateLine +
      conditionLine +
      `*Destination Country:* ${displayCountry}\n` +
      `*Document Type:* ${displayDocType} (${docCategory.toUpperCase()})\n` +
      `*Purpose:* ${displayPurpose}\n` +
      `*Recommended Route:* ${routeLine}\n` +
      `*Verification Status:* ${statusLine}\n\n` +
      `Please confirm the exact requirements and procedure for ${formatGenericDocumentNoun(
        displayDocType
      )}.`
    );
  };

  const isGermanySelected =
    resolvedRoute.isGermany ||
    effectiveActiveRecord?.countryCode === "DE" ||
    effectiveCountry.toLowerCase().includes("germany");

  const isChinaSelected =
    resolvedRoute.isChina ||
    effectiveActiveRecord?.countryCode === "CN";

  const isSaudiSelected =
    resolvedRoute.isSaudi ||
    effectiveActiveRecord?.countryCode === "SA" ||
    effectiveCountry.toLowerCase().includes("saudi") ||
    effectiveCountry.toLowerCase().includes("ksa");

  const isTreatyObjectionCountry =
    isGermanySelected || isChinaSelected || isSaudiSelected;

  const isKuwaitSelected =
    effectiveActiveRecord?.countryCode === "KW" ||
    effectiveCountry.toLowerCase().includes("kuwait");

  const isQatarSelected =
    effectiveActiveRecord?.countryCode === "QA" ||
    effectiveCountry.toLowerCase().includes("qatar");

  const stateLocalGuidance = useMemo(() => {
    if (!activeStateContext) return null;

    const pickupLine = activeStateContext.isDelhi
      ? "Same-day desk drop-off or pickup in Delhi NCR (Mayur Vihar Phase 1, New Delhi)"
      : `WhatsApp scan pre-check + insured doorstep courier pickup & tracked return in ${activeStateContext.cityName}`;

    if (docCategory === "commercial") {
      return {
        badge: "Chamber of Commerce Route",
        tone: "teal" as const,
        title: `${activeStateContext.cityName} Commercial Pre-Authentication`,
        summary: `Commercial documents from ${activeStateContext.cityName} are authenticated by an authorized Chamber of Commerce (${activeStateContext.isDelhi ? "New Delhi" : `${activeStateContext.cityName} / New Delhi`}) before Ministry of External Affairs (MEA) Commercial attestation.`,
        issuersLabel: "Issuing / Chamber Coverage:",
        issuersValue: `${activeStateContext.cityName} / State Chamber of Commerce, FICCI, ASSOCHAM, PHD Chamber & MCA Registrars`,
        pickupLine,
      };
    }

    if (docCategory === "educational") {
      if (isGermanySelected) {
        return {
          badge: "Art. 12 Objection • APS / Anabin Rule",
          tone: "amber" as const,
          title: `${activeStateContext.cityName} Educational Rule for Germany`,
          summary: `For Germany, do NOT apply an Indian MEA Apostille or HRD shortcut to your ${activeStateContext.cityName} degree. Students require APS India verification and work visa applicants check Anabin H+ / ZAB comparability with Sworn German Translation.`,
          issuersLabel: `${activeStateContext.cityName} Universities Covered:`,
          issuersValue: activeStateContext.majorUniversities,
          pickupLine,
        };
      }
      if (isSaudiSelected || isKuwaitSelected || isQatarSelected) {
        const missionLabel = isSaudiSelected
          ? "Saudi Arabia (SACM)"
          : isQatarSelected
          ? "Qatar Embassy (3-Document Rule)"
          : "Kuwait Embassy";
        const qatarExtra = isQatarSelected
          ? " Qatar Embassy also strictly requires the 3-Document Bundle together (Original Degree + Final/Consolidated Marksheets + Original University Bonafide Letter confirming regular full-time mode)."
          : "";
        return {
          badge: `Mandatory ${activeStateContext.nodalCity} State HRD`,
          tone: "amber" as const,
          title: `${activeStateContext.cityName} State HRD Required (No SDM Shortcut)`,
          summary: `For ${missionLabel} degree attestation, ${activeStateContext.hrdAuthorityName} (${activeStateContext.hrdTimeline}) is strictly mandatory. Fast-track Delhi SDM is NOT accepted for regular degree work visas.${qatarExtra}`,
          issuersLabel: `${activeStateContext.cityName} Universities Covered:`,
          issuersValue: activeStateContext.majorUniversities,
          pickupLine,
        };
      }
      return {
        badge: "Delhi SDM (2–3 Days) or State HRD",
        tone: "teal" as const,
        title: `${activeStateContext.cityName} Degree Pre-Authentication`,
        summary: `Most Hague Apostille & UAE/Oman employers accept the fast-track Delhi SDM route (2–3 working days). If your foreign university or visa office specifically mandates State HRD, we coordinate directly with ${activeStateContext.hrdAuthorityName} (${activeStateContext.hrdTimeline}).`,
        issuersLabel: `${activeStateContext.cityName} Universities Covered:`,
        issuersValue: activeStateContext.majorUniversities,
        pickupLine,
      };
    }

    // Personal, Medical/Religious, Legal/Immigration
    if (isGermanySelected) {
      return {
        badge: "Art. 12 Objection • No MEA Apostille",
        tone: "amber" as const,
        title: `${activeStateContext.cityName} Civil Record Rule for Germany`,
        summary: `Germany does not accept Indian MEA Apostille stickers on civil certificates issued in ${activeStateContext.cityName}. Submit clean municipal / registrar originals with Sworn German Translation (Standesamt / Embassy may initiate Urkundenüberprüfung).`,
        issuersLabel: "Local Issuing Authorities:",
        issuersValue: `${activeStateContext.cityName} Municipal Corporation, Sub-Registrar Office, Passport Seva Kendra (PSK), or District Court`,
        pickupLine,
      };
    }

    if (isSaudiSelected) {
      return {
        badge: `${activeStateContext.nodalCity} Home Dept / Embassy Chain`,
        tone: "amber" as const,
        title: `${activeStateContext.cityName} Personal / Legal Chain for Saudi Arabia`,
        summary: `Saudi Arabia does not accept Indian MEA Apostille. Your ${activeStateContext.cityName} document is processed via Notary + ${activeStateContext.homeDeptName} → MEA Normal Attestation → Royal Saudi Embassy (New Delhi) → Saudi MOFA.`,
        issuersLabel: "Local Issuing Authorities:",
        issuersValue: `${activeStateContext.cityName} Municipal / Sub-Registrar Office, ${activeStateContext.homeDeptName}, or PSK`,
        pickupLine,
      };
    }

    return {
      badge: "Delhi SDM (2–3 Days) or Home Dept",
      tone: "teal" as const,
      title: `${activeStateContext.cityName} Civil / Personal Pre-Authentication`,
      summary: `Personal, medical, and legal certificates issued in ${activeStateContext.cityName} can be fast-tracked via New Delhi SDM (2–3 working days) or authenticated through ${activeStateContext.homeDeptName} before MEA Apostille or Embassy Legalization.`,
      issuersLabel: "Local Issuing Authorities:",
      issuersValue: `${activeStateContext.cityName} Municipal Corporation, Sub-Registrar, District Court, or Passport Seva Kendra (PSK)`,
      pickupLine,
    };
  }, [
    activeStateContext,
    docCategory,
    isGermanySelected,
    isSaudiSelected,
    isKuwaitSelected,
    isQatarSelected,
  ]);

  const purposeGuidance = useMemo(
    () =>
      resolvePurposeGuidance({
        rawPurpose: effectivePurpose,
        isCustomOther: purpose === "Other",
        docCategory,
        countryName: resolvedRoute.recognizedCountryName || effectiveCountry,
        isGermany: isGermanySelected,
        isSaudi: isSaudiSelected,
        isQatar: isQatarSelected,
        isKuwait: isKuwaitSelected,
      }),
    [
      effectivePurpose,
      purpose,
      docCategory,
      resolvedRoute.recognizedCountryName,
      effectiveCountry,
      isGermanySelected,
      isSaudiSelected,
      isQatarSelected,
      isKuwaitSelected,
    ]
  );

  // Country-aware Document-Specific Guidance so Germany/China/Saudi NEVER show contradictory MEA Apostille or SDM summaries
  const getCountryAwareDocRouteSummary = (
    doc: DocumentOption,
    record: KnowledgeRecord | null
  ): string => {
    const secondPersonDocLower = formatDocumentRef(doc.shortChipLabel, {
      person: "second",
    });
    const secondPersonDocCap = formatDocumentRef(doc.shortChipLabel, {
      capitalize: true,
      person: "second",
    });
    const requireVerb = isPluralDocumentLabel(doc.shortChipLabel)
      ? "require"
      : "requires";

    if (isGermanySelected) {
      if (doc.category === "educational") {
        return `For Germany, do NOT apply an Indian MEA Apostille to ${secondPersonDocLower}. Students must complete APS India verification (aps-india.de); EU Blue Card / Chancenkarte work applicants verify university H+ status on Anabin or obtain ZAB comparability, paired with Sworn German Translation where required.`;
      }
      if (doc.category === "commercial") {
        return `For Germany, Indian MEA Apostille stickers are NOT accepted by German Commercial/Land Registries (Handelsregister/Grundbuch). Statutory POAs (Vollmacht) require direct in-person signature certification (Unterschriftsbeglaubigung) at the German Embassy/Consulate in India plus Sworn German Translation.`;
      }
      return `For Germany, Indian MEA Apostille stickers are NOT valid on civil records like ${secondPersonDocLower}. Submit clean original municipal/registrar certificates (exact passport name match) with Sworn German Translation; the German Standesamt or Visa Section initiates formal Urkundenüberprüfung when required.`;
    }
    if (isChinaSelected) {
      if (doc.category === "commercial") {
        return `For Mainland China, NEVER apply an MEA Apostille sticker (India lodged an HCCH Article 12 objection). ${secondPersonDocCap} ${requireVerb}: Chamber of Commerce → MEA Normal Attestation (ink stamp) → Chinese Embassy Legalization in New Delhi via CVASC. (Only Hong Kong & Macao SAR accept Apostille.)`;
      }
      if (doc.category === "educational") {
        return `For Mainland China, NEVER apply an MEA Apostille sticker (India lodged an HCCH Article 12 objection). ${secondPersonDocCap} ${requireVerb}: Notary + State HRD / SDM → MEA Normal Attestation (ink stamp) → Chinese Embassy Legalization in New Delhi via CVASC.`;
      }
      return `For Mainland China, NEVER apply an MEA Apostille sticker (India lodged an HCCH Article 12 objection). ${secondPersonDocCap} ${requireVerb}: Notary + SDM / State Home Dept → MEA Normal Attestation (ink stamp) → Chinese Embassy Legalization in New Delhi via CVASC.`;
    }
    if (isSaudiSelected) {
      if (doc.category === "educational") {
        return `For Saudi Arabia, NEVER apply an MEA Apostille or Delhi SDM shortcut to ${secondPersonDocLower}. Mandatory 5-step chain: State HRD Verification (regular full-time course only; distance/online degrees are rejected) → MEA Normal Attestation → Saudi Cultural Attaché → Royal Saudi Embassy (New Delhi) → Saudi MOFA (SAR 30 official fee). Typical timeline: 3–5 weeks in India + 5–10 working days in Saudi Arabia.`;
      }
      if (doc.category === "commercial") {
        return `For Saudi Arabia, Indian MEA Apostille is NOT valid. ${secondPersonDocCap} ${requireVerb}: Chamber of Commerce → MEA Normal Attestation → Royal Embassy of Saudi Arabia (New Delhi) → Saudi MOFA ratification (official fee: SAR 30 per attestation).`;
      }
      return `For Saudi Arabia, Indian MEA Apostille is NOT accepted. ${secondPersonDocCap} ${requireVerb}: Notary + State Home Department → MEA Normal Attestation → Royal Embassy of Saudi Arabia (New Delhi) → Saudi MOFA ratification (SAR 30 official fee; certified Arabic translation required for Wakala/legal/court filings).`;
    }
    if (isQatarSelected && doc.category === "educational") {
      return `For Qatar, NEVER use Delhi SDM for educational degrees. ${secondPersonDocCap} ${requireVerb}: Issuing-State HRD (mandatory 3-Document Bundle: Original Degree + Final/Consolidated Marksheets + Original University Bonafide Letter confirming full-time regular mode) → MEA Normal Attestation → Embassy of Qatar (New Delhi) → Qatar MOFA (Doha).`;
    }
    if (isKuwaitSelected && doc.category === "educational") {
      return `For Kuwait, NEVER use Delhi SDM for educational degrees. ${secondPersonDocCap} ${requireVerb}: Issuing-State HRD (mandatory; Delhi SDM is rejected) → MEA Normal Attestation → Embassy of Kuwait (New Delhi) → Kuwait MOFA.`;
    }
    if (record) {
      return record.isHagueConventionApplicable
        ? doc.hagueRouteSummary
        : doc.nonHagueRouteSummary;
    }
    return `Hague Countries: ${doc.hagueRouteSummary} | Non-Hague Countries: ${doc.nonHagueRouteSummary}`;
  };

  const getRecommendedServiceLink = (): { slug: string; label: string } => {
    const countryLower = (
      resolvedRoute.recognizedCountryName || effectiveCountry
    ).toLowerCase();
    if (isGermanySelected) {
      return {
        slug: "/countries/germany-attestation",
        label: "Open Official Germany Guide (APS & Rules)",
      };
    }
    if (isChinaSelected) {
      return {
        slug: "/countries/china-attestation",
        label: "Open Official China Legalization Guide",
      };
    }
    if (isSaudiSelected) {
      return {
        slug: "/countries/saudi-arabia-attestation",
        label: "Open Official Saudi Arabia Guide (5-Step Route)",
      };
    }
    if (countryLower.includes("austria")) {
      return {
        slug: "/countries/austria-attestation",
        label: "Open Official Austria Apostille Guide",
      };
    }
    if (resolvedRoute.recommendedGuideSlug && resolvedRoute.recommendedGuideLabel) {
      return {
        slug: resolvedRoute.recommendedGuideSlug,
        label: resolvedRoute.recommendedGuideLabel,
      };
    }
    if (selectedCatalogDoc) {
      return {
        slug: selectedCatalogDoc.slug,
        label: `Open ${selectedCatalogDoc.shortChipLabel} Guide`,
      };
    }
    if (countryLower.includes("united arab emirates") || countryLower.includes("uae")) {
      return {
        slug: "/countries/uae-mofa-attestation",
        label: "UAE Embassy & MOFA Attestation Services",
      };
    }
    if (countryLower.includes("saudi arabia") || countryLower.includes("ksa")) {
      return {
        slug: "/countries/saudi-arabia-attestation",
        label: "Open Official Saudi Arabia Guide (5-Step Route)",
      };
    }
    if (docCategory === "commercial") {
      const isNonHague =
        countryLower.includes("qatar") ||
        countryLower.includes("kuwait") ||
        countryLower.includes("egypt") ||
        countryLower.includes("china") ||
        countryLower.includes("oman");
      return isNonHague
        ? {
            slug: "/services/commercial-document-attestation",
            label: "Chamber of Commerce + MEA Embassy Attestation",
          }
        : {
            slug: "/services/commercial-document-attestation",
            label: "Chamber of Commerce + MEA Commercial Apostille",
          };
    }
    if (docCategory === "educational") {
      return {
        slug: "/services/degree-certificate-apostille",
        label: "Educational Document Attestation & Apostille",
      };
    }
    return {
      slug: "/personal-document-attestation",
      label: "Personal Document Attestation & Apostille",
    };
  };

  const recommendedService = getRecommendedServiceLink();

  const handlePrefillQuoteClick = () => {
    if (!isSelectionComplete) {
      setValidationMessage(
        "Please select a document category, specific document, destination country, and purpose first so we can pre-fill your quotation form."
      );
      return;
    }
    if (onRequestQuoteWithDetails) {
      const originSuffix = effectiveIssuingState ? ` [Origin: ${effectiveIssuingState}]` : "";
      const conditionSuffix = documentCondition ? ` [Format: ${documentCondition}]` : "";
      onRequestQuoteWithDetails({
        serviceSlug: recommendedService.slug,
        destinationCountry: displayCountry,
        purpose: displayPurpose,
        documentDetails: `${displayDocType} (${docCategory.toUpperCase()}) for ${displayCountry} — ${displayPurpose}${originSuffix}${conditionSuffix}`,
        timestamp: Date.now(),
      });
    }
    trackRouteFinderEvent("prefill_quote", {
      country: displayCountry,
      documentType: displayDocType,
      documentCategory: docCategory,
      issuingState: effectiveIssuingState,
      purpose: displayPurpose,
    });
    scrollToSectionById(stateContext?.quoteSectionId || "home-quote", "smooth");
  };

  const handleResetFinder = (scrollToSelector = false) => {
    setDocumentType("");
    setCustomDocumentType("");
    setDestinationCountry("");
    setCustomCountry("");
    setPurpose("");
    setCustomPurpose("");
    setIssuingState(stateContext?.cityName || "");
    setDocumentCondition("Original Physical");
    setDocSearchQuery("");
    setCountrySearchQuery("");
    setIsDocDropdownOpen(false);
    setIsCountryDropdownOpen(false);
    setValidationMessage("");
    setSubmittedRouteSignature("");
    triggerGuidedNextBox(2);
    if (scrollToSelector) {
      scrollToSectionById("route-finder", "smooth");
    }
  };

  const HeadingTag = isStandalonePage ? "h1" : "h2";

  const renderDocResultsContent = () => (
    <>
      {/* Grouped Document Cards Grid (Zero Text Truncation) */}
      {filteredDocumentGroups.map((group) => (
        <div key={group.category.id}>
          <div className="px-3.5 py-2 bg-slate-950/95 text-[11px] font-bold uppercase tracking-wider text-teal-300 flex items-center justify-between gap-2 sticky top-0 z-10 border-b border-slate-800/70">
            <span className="inline-flex items-center gap-1.5 whitespace-normal break-words leading-snug">
              <FileText className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span>
                Category {group.category.number}: {group.category.label}
              </span>
            </span>
            <span className="text-slate-400 tabular-nums shrink-0">
              {group.options.length}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2.5">
            {group.options.map((opt) => {
              const isSelected = documentType === opt.name;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    markMobileSheetJustClosed();
                    setDocCategory(opt.category);
                    setDocumentType(opt.name);
                    setCustomDocumentType("");
                    setIsDocDropdownOpen(false);
                    setDocSearchQuery("");
                    saveRecentSearch({
                      category: opt.category,
                      documentType: opt.name,
                      documentSlug: opt.slug,
                      country: effectiveCountry,
                      purpose: effectivePurpose,
                    });
                    triggerGuidedNextBox(3);
                  }}
                  className={`w-full min-h-[48px] px-3 py-2.5 rounded-xl border text-left transition-all flex items-start justify-between gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-900 ${
                    isSelected
                      ? "bg-teal-600/20 border-teal-400 text-teal-100 shadow-xs"
                      : "bg-slate-800/55 border-slate-700/75 hover:bg-slate-800 hover:border-teal-400/70 text-slate-100"
                  }`}
                >
                  <span className="text-xs sm:text-[13px] font-semibold whitespace-normal break-words leading-snug">
                    {opt.name}
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {filteredDocumentGroups.length === 0 && (
        <div className="p-4 text-center space-y-2.5">
          <p className="text-xs font-semibold text-slate-300 whitespace-normal break-words">
            No exact preset document match for &ldquo;{docSearchQuery.trim()}&rdquo;.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                markMobileSheetJustClosed();
                setDocumentType("Other");
                setCustomDocumentType(docSearchQuery.trim().slice(0, MAX_CUSTOM_DOCUMENT_CHARS));
                setIsDocDropdownOpen(false);
                setDocSearchQuery("");
                triggerGuidedNextBox(3);
              }}
              className="inline-flex items-center justify-center min-h-[38px] px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-xs font-bold text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-900"
            >
              Use &ldquo;{docSearchQuery.trim()}&rdquo; as Custom Document
            </button>
            <button
              type="button"
              onClick={() => setDocSearchQuery("")}
              className="inline-flex items-center justify-center min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-900"
            >
              Clear Search
            </button>
          </div>
        </div>
      )}

      {docSearchQuery.trim().length === 0 && (
        <div className="p-2.5 bg-slate-950/90">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              markMobileSheetJustClosed();
              setDocumentType("Other");
              setIsDocDropdownOpen(false);
              setDocSearchQuery("");
              triggerGuidedNextBox(3);
              setTimeout(() => {
                customDocInputRef.current?.focus({ preventScroll: true });
                scrollElementAboveKeyboard(docComboboxRef.current, {
                  extraTopPadding: 10,
                  alignTopOnMobile: true,
                  minSpaceBelowPx: 140,
                });
              }, 60);
            }}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs sm:text-sm font-semibold text-amber-300 text-left flex items-center justify-between gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-900"
          >
            <span className="whitespace-normal break-words leading-snug">
              Other (Specify Custom Document)
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      )}
    </>
  );

  const renderCountryResultsContent = () => (
    <>
      {filteredCountryOptions.length > 0 && (
        <div>
          <div className="px-3.5 py-2 bg-slate-950/95 text-[11px] font-bold uppercase tracking-wider text-teal-300 flex items-center justify-between gap-2 sticky top-0 z-10 border-b border-slate-800/70">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span>Destination Countries</span>
            </span>
            <span className="text-slate-400 tabular-nums">
              {filteredCountryOptions.length}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2.5">
            {filteredCountryOptions.map((c) => {
              const isSelected = destinationCountry === c.label;
              const tone = getCountryBadgeTone(c.isHagueLabel);
              return (
                <button
                  key={c.label}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    markMobileSheetJustClosed();
                    setDestinationCountry(c.label);
                    setCustomCountry("");
                    setIsCountryDropdownOpen(false);
                    setCountrySearchQuery("");
                    triggerGuidedNextBox(4);
                  }}
                  className={`w-full min-h-[54px] px-3 py-2.5 rounded-xl border text-left transition-all flex items-start justify-between gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-900 ${
                    isSelected
                      ? "bg-teal-600/20 border-teal-400 text-white shadow-xs"
                      : "bg-slate-800/55 border-slate-700/75 hover:bg-slate-800 hover:border-teal-400/70 text-slate-100"
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    <span className="block text-xs sm:text-[13px] font-bold text-white whitespace-normal break-words leading-snug">
                      {c.label}
                    </span>
                    {c.isHagueLabel && (
                      <span
                        className={`block text-[11px] font-medium whitespace-normal break-words leading-snug ${
                          tone === "amber" ? "text-amber-300" : "text-teal-300"
                        }`}
                      >
                        {c.isHagueLabel}
                      </span>
                    )}
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {blockedCountryNotice && (
        <div
          role="alert"
          className="m-2.5 rounded-xl bg-rose-950/90 border border-rose-500/70 px-3.5 py-2.5 text-xs font-bold text-rose-100 flex items-start gap-2"
        >
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>{blockedCountryNotice}</span>
        </div>
      )}

      {filteredCountryOptions.length === 0 && !blockedCountryNotice && (
        <div className="p-4 text-center space-y-2.5">
          <p className="text-xs font-semibold text-slate-300 whitespace-normal break-words">
            We support 190+ global destinations including &ldquo;{countrySearchQuery.trim()}&rdquo;.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                markMobileSheetJustClosed();
                setDestinationCountry("Other");
                setCustomCountry(countrySearchQuery.trim());
                setIsCountryDropdownOpen(false);
                setCountrySearchQuery("");
                triggerGuidedNextBox(4);
              }}
              className="inline-flex items-center justify-center min-h-[38px] px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-xs font-bold text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-900"
            >
              Use &ldquo;{countrySearchQuery.trim()}&rdquo; as Destination Country
            </button>
            <button
              type="button"
              onClick={() => setCountrySearchQuery("")}
              className="inline-flex items-center justify-center min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-900"
            >
              Clear Search
            </button>
          </div>
        </div>
      )}

      {countrySearchQuery.trim().length === 0 && (
        <div className="p-2.5 bg-slate-950/90">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              markMobileSheetJustClosed();
              setDestinationCountry("Other");
              setIsCountryDropdownOpen(false);
              setCountrySearchQuery("");
              triggerGuidedNextBox(4);
              setTimeout(() => {
                customCountryInputRef.current?.focus({ preventScroll: true });
                scrollElementAboveKeyboard(countryFieldRef.current, {
                  extraTopPadding: 10,
                  alignTopOnMobile: true,
                  minSpaceBelowPx: 140,
                });
              }, 60);
            }}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs sm:text-sm font-semibold text-amber-300 text-left flex items-center justify-between gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-900"
          >
            <span className="whitespace-normal break-words leading-snug">
              Other (Country Not Listed — Type Any Country)
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      )}
    </>
  );

  return (
    <section
      id={sectionId}
      data-fga-hide-quick-enquiry="true"
      className={`print:hidden ${
        isEmbeddedCard
          ? "py-6 sm:py-9 px-3.5 sm:px-6 lg:px-8 rounded-2xl sm:rounded-3xl shadow-lg border border-slate-800 scroll-mt-28"
          : isStandalonePage
          ? "pt-7 pb-10 sm:pt-10 sm:pb-14 border-b border-slate-800 scroll-mt-20"
          : "py-10 sm:py-16 border-b border-slate-800 scroll-mt-20"
      } bg-slate-900 text-white relative overflow-x-clip`}
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div
        className={
          isEmbeddedCard
            ? "relative z-10"
            : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        }
      >
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-2.5 sm:space-y-3 mb-7 sm:mb-9">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-teal-400 shrink-0" />
            <span>
              {stateContext
                ? `${stateContext.cityName} Route Checker • Easy 3-Step Process`
                : "Easy 3-Step Process Checker"}
            </span>
          </div>
          <HeadingTag className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-white font-display tracking-tight leading-snug">
            {stateContext
              ? `Find the Right ${stateContext.cityName} Attestation Route for Any Document`
              : "Find the Right Attestation Route for Your Document"}
          </HeadingTag>
          <p className="text-xs sm:text-base text-slate-300 leading-relaxed">
            {stateContext
              ? `Choose from all ${DOCUMENT_OPTIONS.length}+ Indian certificates and 190+ destinations to verify ${stateContext.hrdAuthorityName} vs. 2–3 Day Delhi SDM, MEA Apostille, Embassy Attestation & translation in seconds.`
              : "Not sure if your certificate needs Apostille, HRD, SDM, or Embassy Attestation? Select your document and country below to see the exact process in seconds."}
          </p>

          {/* Simple 3-Step Visual Strip for Instant Understanding */}
          <div className="max-w-2xl mx-auto pt-1">
            {/* Subtle 1s-delayed one-time Flying Paper Plane from Step 1 -> Step 3 */}
            <RoutePaperPlaneEasterEgg />
            <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2 sm:gap-3 text-left">
            <div className="rounded-xl bg-slate-800/80 border border-slate-700/80 px-3 py-2 sm:px-3.5 sm:py-2.5 min-w-0">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-300 block">
                Step 1
              </span>
              <span className="text-xs font-bold text-white block leading-snug">
                Choose Document
              </span>
              <span className="text-[10.5px] text-slate-300 block leading-snug">
                {stateContext ? `All ${DOCUMENT_OPTIONS.length}+ Indian Docs` : "Degree, Birth, Marriage"}
              </span>
            </div>
            <div className="rounded-xl bg-slate-800/80 border border-slate-700/80 px-3 py-2 sm:px-3.5 sm:py-2.5 min-w-0">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-300 block">
                Step 2
              </span>
              <span className="text-xs font-bold text-white block leading-snug">
                Choose Country
              </span>
              <span className="text-[10.5px] text-slate-300 block leading-snug">
                UAE, Saudi, Europe, USA
              </span>
            </div>
            <div className="rounded-xl bg-slate-800/80 border border-slate-700/80 px-3 py-2 sm:px-3.5 sm:py-2.5 min-w-0">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 block">
                Step 3
              </span>
              <span className="text-xs font-bold text-white block leading-snug">
                See Exact Stamps
              </span>
              <span className="text-[10.5px] text-slate-300 block leading-snug">
                {stateContext
                  ? `${stateContext.isDelhi ? "Delhi SDM / HRD" : `${stateContext.nodalCity} HRD / SDM`} + MEA`
                  : "Full Step-by-Step Guide"}
              </span>
            </div>
            </div>
          </div>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          {/* Left Column: Form Controls */}
          <div
            ref={formCardRef}
            className="lg:col-span-6 bg-slate-950/80 border border-slate-800 rounded-2xl p-4 sm:p-7 space-y-4 sm:space-y-5 shadow-xl backdrop-blur-sm min-w-0"
          >
            {/* Recent Searches Box (STRICTLY above Document Category selector & ONLY shown if user has performed a search) */}
            {recentSearches.length > 0 && (
              <div
                aria-label="Recent Searches"
                className="rounded-xl bg-slate-900/95 border border-teal-500/35 p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-300">
                    <Clock className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    <span>Recent Searches</span>
                  </div>
                  <button
                    type="button"
                    onClick={clearRecentSearches}
                    className="min-h-[44px] min-w-[44px] px-3 py-2 inline-flex items-center justify-center rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-900"
                  >
                    Clear
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {recentSearches.slice(0, 2).map((entry) => (
                    <div
                      key={entry.id}
                      className="inline-flex items-stretch rounded-lg bg-slate-800/90 border border-slate-700 hover:border-teal-400 transition-colors overflow-hidden max-w-full"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setUserInteractedFinder(true);
                          setDocCategory(entry.category);
                          setDocumentType(entry.documentType);
                          setCustomDocumentType("");
                          if (entry.country) {
                            const knownCountry = presetCountries.find(
                              (c) =>
                                c.label.toLowerCase() ===
                                entry.country.toLowerCase()
                            );
                            if (knownCountry) {
                              setDestinationCountry(knownCountry.label);
                              setCustomCountry("");
                            } else {
                              setDestinationCountry("Other");
                              setCustomCountry(entry.country);
                            }
                          }
                          if (entry.purpose) {
                            const presetPurposes = [
                              "Employment Visa / Work Permit",
                              "Higher Education / University Admission",
                              "Family Reunification / Dependent Visa",
                              "Permanent Residency / Citizenship",
                              "Commercial Export & Trade",
                              "Overseas Company Branch Setup / POA",
                            ];
                            if (presetPurposes.includes(entry.purpose)) {
                              setPurpose(entry.purpose);
                              setCustomPurpose("");
                            } else {
                              setPurpose("Other");
                              setCustomPurpose(entry.purpose);
                            }
                          }
                          triggerGuidedNextBox(
                            entry.country && entry.purpose ? 5 : entry.country ? 4 : 3
                          );
                        }}
                        className="min-h-[44px] px-3 py-2 text-left text-xs font-semibold text-white hover:text-teal-200 transition-colors flex flex-wrap items-center gap-x-1.5 gap-y-0.5 cursor-pointer min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-400"
                        title="Restore this search in Route Finder"
                      >
                        <span className="whitespace-normal break-words leading-snug">
                          {entry.documentType || DOCUMENT_CATEGORY_MAP[entry.category]?.shortLabel}
                        </span>
                        {entry.country && (
                          <span className="text-[11px] font-normal text-teal-300 whitespace-normal break-words">
                            · {entry.country.replace(/\s*\([^)]*\)/g, "")}
                          </span>
                        )}
                      </button>

                      {entry.documentSlug && onSelectService && (
                        <a
                          href={entry.documentSlug}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectService(entry.documentSlug!);
                          }}
                          title="Open dedicated document guide page"
                          className="min-h-[44px] px-3 py-2 bg-teal-600/25 hover:bg-teal-600 text-teal-200 hover:text-white border-l border-slate-700 text-xs font-bold inline-flex items-center gap-1 transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-300"
                        >
                          <span>Guide</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Category Selector (5 Comprehensive Indian Document Categories) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  className={`text-xs font-semibold uppercase tracking-wider block transition-colors duration-300 ${
                    activeShineBox === 1 ? "text-teal-300" : "text-slate-300"
                  }`}
                >
                  Select Document Category
                </label>
                {activeShineBox === 1 ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/50 text-[10px] font-bold text-amber-300">
                    <span>Tap category</span>
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    {DOCUMENT_OPTIONS.length} document guides
                  </span>
                )}
              </div>
              <div
                className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-xl transition-all duration-300 ${
                  activeShineBox === 1 ? "fga-dark-box-shine" : ""
                }`}
              >
                {DOCUMENT_CATEGORIES.map((cat, idx) => {
                  const isActive = docCategory === cat.id;
                  const isShine = activeCategoryBtnShine === idx + 1;
                  const CategoryIcon =
                    cat.id === "educational"
                      ? GraduationCap
                      : cat.id === "personal"
                      ? Users
                      : cat.id === "commercial"
                      ? Building2
                      : cat.id === "medical_religious"
                      ? Stethoscope
                      : ShieldAlert;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setDocCategory(cat.id);
                        setDocumentType("");
                        setCustomDocumentType("");
                        setDocSearchQuery("");
                        triggerGuidedNextBox(2);
                      }}
                      className={`min-h-[54px] flex flex-col items-center justify-center px-2 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer select-none min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-900 ${
                        isActive
                          ? "bg-teal-600 text-white shadow-xs"
                          : "text-slate-300 hover:text-white hover:bg-slate-800/70"
                      } ${
                        isShine
                          ? "ring-2 ring-amber-300/90 scale-[1.03] bg-slate-800/90 text-white"
                          : ""
                      }`}
                    >
                      <CategoryIcon className="w-4 h-4 mb-1 shrink-0" />
                      <span className="text-center whitespace-normal break-words font-bold leading-tight">
                        {cat.shortLabel}
                      </span>
                      <span className="text-[10px] opacity-80 font-normal mt-0.5 tabular-nums">
                        {DOCUMENT_OPTION_GROUPS.find((g) => g.category.id === cat.id)?.options.length || 0} docs
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 1: Searchable 5-Category Document Combobox */}
            <div
              ref={docComboboxRef}
              className={`space-y-2 relative ${isDocDropdownOpen ? "z-40" : "z-10"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="finder-doc-type"
                  className={`text-xs font-semibold block transition-colors duration-300 ${
                    activeShineBox === 2 ? "text-amber-300" : "text-slate-300"
                  }`}
                >
                  1. Specific Document (Search All {DOCUMENT_OPTIONS.length})
                </label>
                {activeShineBox === 2 && !isDocDropdownOpen && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/50 text-[10px] font-bold text-teal-200">
                    <span>Search or select document</span>
                  </span>
                )}
              </div>

              {/* IMPORTANT: Keep shine overflow-hidden strictly on trigger wrapper, NEVER around the absolute listbox */}
              <div className="relative">
                <div
                  className={`rounded-xl transition-all duration-300 ${
                    activeShineBox === 2 && !isDocDropdownOpen
                      ? "fga-dark-box-shine"
                      : ""
                  }`}
                >
                  <button
                    id="finder-doc-type"
                    type="button"
                    role="combobox"
                    aria-expanded={isDocDropdownOpen}
                    aria-haspopup="listbox"
                    onClick={() => {
                      if (wasMobileSheetJustClosed()) return;
                      setUserInteractedFinder(true);
                      setActiveShineBox(0);
                      setIsCountryDropdownOpen(false);
                      setIsDocDropdownOpen((prev) => !prev);
                    }}
                    className={`w-full min-h-[48px] px-3.5 py-2.5 text-sm bg-slate-900 border ${
                      isDocDropdownOpen ? "border-teal-400 ring-2 ring-teal-500/30" : "border-slate-700/80"
                    } rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-colors flex items-center justify-between gap-2.5 text-left cursor-pointer`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Search className="w-4 h-4 text-teal-400/90 shrink-0" />
                      <span
                        className={`whitespace-normal break-words leading-snug ${
                          documentType === "" ? "text-slate-300" : "text-white font-semibold"
                        }`}
                      >
                        {documentType === "Other"
                          ? customDocumentType.trim()
                            ? `Other: ${customDocumentType.trim()}`
                            : "Other (Custom Document)"
                          : documentType || "Search or select document (e.g. Degree, Birth, Marriage)..."}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 ${
                        isDocDropdownOpen ? "rotate-180 text-teal-300" : ""
                      }`}
                    />
                  </button>
                </div>

                {isDocDropdownOpen && !isMobileViewport && (
                  <div
                    role="listbox"
                    aria-label="Searchable Documents Grid"
                    className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl bg-slate-900 border border-teal-500/60 shadow-2xl overflow-hidden"
                  >
                    {/* High-Visibility Live Search Bar */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        docSearchInputRef.current?.blur();
                      }}
                      className="p-2.5 border-b border-slate-800 bg-slate-950/95"
                    >
                      <div className="px-3 py-0.5 rounded-xl bg-slate-900 border border-slate-700/90 focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-500/25 flex items-center gap-2 transition-all">
                        <Search className="w-4 h-4 text-teal-400 shrink-0" />
                        <input
                          ref={docSearchInputRef}
                          type="search"
                          enterKeyHint="search"
                          data-keyboard-scroll-handled="true"
                          value={docSearchQuery}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              docSearchInputRef.current?.blur();
                            }
                          }}
                          onChange={(e) => setDocSearchQuery(e.target.value)}
                          placeholder="Search 69+ Indian documents (e.g. Degree, Birth, PCC)..."
                          aria-label="Search Indian Documents"
                          className="w-full min-h-[42px] py-1.5 bg-transparent text-base sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
                        />
                        {docSearchQuery && (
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
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setDocSearchQuery("");
                              docSearchInputRef.current?.focus({ preventScroll: true });
                            }}
                            aria-label="Clear search"
                            className="w-9 h-9 inline-flex items-center justify-center rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </form>

                    {/* Clean Multi-Column Non-Truncating Results Grid (Documents ONLY) */}
                    <div className="max-h-80 overflow-y-auto overscroll-contain divide-y divide-slate-800/80">
                      {renderDocResultsContent()}
                    </div>
                  </div>
                )}

                <MobileSearchSheet
                  isOpen={isDocDropdownOpen && isMobileViewport}
                  onClose={() => {
                    markMobileSheetJustClosed();
                    setIsDocDropdownOpen(false);
                    setDocSearchQuery("");
                  }}
                  title={`1. Specific Document (Search All ${DOCUMENT_OPTIONS.length})`}
                  currentSelectionLabel={
                    documentType === "Other"
                      ? customDocumentType.trim()
                        ? `Other: ${customDocumentType.trim()}`
                        : "Other (Custom Document)"
                      : documentType || undefined
                  }
                  searchValue={docSearchQuery}
                  onSearchChange={setDocSearchQuery}
                  onClearSearch={() => setDocSearchQuery("")}
                  placeholder="Search 69+ Indian documents (e.g. Degree, Birth, PCC)..."
                  searchAriaLabel="Search Indian Documents"
                  theme="dark"
                >
                  {renderDocResultsContent()}
                </MobileSearchSheet>
              </div>

              {documentType === "Other" && (
                <div className="space-y-1.5">
                  <div className="relative">
                    <input
                      ref={customDocInputRef}
                      type="text"
                      maxLength={MAX_CUSTOM_DOCUMENT_CHARS}
                      enterKeyHint="done"
                      data-keyboard-scroll-handled="true"
                      aria-invalid={isCustomDocInvalid}
                      value={customDocumentType}
                      onFocus={() => {
                        scrollElementAboveKeyboard(docComboboxRef.current, {
                          extraTopPadding: 10,
                          alignTopOnMobile: true,
                          minSpaceBelowPx: 140,
                        });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          e.currentTarget.blur();
                        }
                      }}
                      onChange={(e) => setCustomDocumentType(e.target.value)}
                      placeholder="Enter document name (max 30 chars)..."
                      className={`w-full min-h-[44px] pl-3.5 pr-14 py-2.5 text-base sm:text-sm bg-slate-900/90 rounded-xl text-white placeholder:text-slate-400 focus:outline-none transition-colors border-2 ${
                        isCustomDocInvalid
                          ? "border-red-500 focus:ring-2 focus:ring-red-400/50 bg-red-950/30"
                          : customDocValidation?.status === "valid"
                          ? "border-emerald-500/80 focus:ring-2 focus:ring-emerald-400/40"
                          : "border-teal-500/50 focus:ring-2 focus:ring-teal-400/40"
                      }`}
                    />
                    <span
                      className={`absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold tabular-nums pointer-events-none ${
                        customDocumentType.length >= MAX_CUSTOM_DOCUMENT_CHARS
                          ? "text-amber-300"
                          : "text-slate-400"
                      }`}
                    >
                      {customDocumentType.length}/{MAX_CUSTOM_DOCUMENT_CHARS}
                    </span>
                  </div>
                  {isCustomDocInvalid && (
                    <div
                      role="alert"
                      className="rounded-lg bg-red-500/15 border border-red-400/50 px-2.5 py-1.5 flex items-start gap-1.5 text-[11px] font-semibold text-red-200 leading-snug"
                    >
                      <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                      <span>
                        {customDocValidation?.errorMessage ||
                          CUSTOM_DOCUMENT_INVALID_ERROR}
                      </span>
                    </div>
                  )}
                  {customDocValidation?.status === "valid" && (
                    <p className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1.5 px-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Document accepted: {customDocValidation.cleanedValue}</span>
                    </p>
                  )}
                  {!customDocumentType.trim() && (
                    <p className="text-[11px] text-amber-300/90 font-medium px-1">
                      Enter a valid document name (letters &amp; spaces only, max {MAX_CUSTOM_DOCUMENT_CHARS} chars) to check the route.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Step 2: Searchable Destination Country Grid Combobox */}
            <div
              ref={countryFieldRef}
              data-keyboard-scroll-target="true"
              className={`space-y-2 relative ${isCountryDropdownOpen ? "z-40" : "z-10"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="finder-country"
                  className={`text-xs font-semibold block transition-colors duration-300 ${
                    activeShineBox === 3 ? "text-amber-300" : "text-slate-300"
                  }`}
                >
                  2. Destination Country (Search All {presetCountries.length}+)
                </label>
                {activeShineBox === 3 && !isCountryDropdownOpen && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/50 text-[10px] font-bold text-teal-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-300 animate-ping" aria-hidden="true" />
                    <span>Select country</span>
                  </span>
                )}
              </div>

              <div className="relative">
                <div
                  className={`rounded-xl transition-all duration-300 ${
                    activeShineBox === 3 && !isCountryDropdownOpen
                      ? "fga-dark-box-shine"
                      : ""
                  }`}
                >
                  <button
                    id="finder-country"
                    type="button"
                    role="combobox"
                    aria-expanded={isCountryDropdownOpen}
                    aria-haspopup="listbox"
                    onClick={() => {
                      if (wasMobileSheetJustClosed()) return;
                      setUserInteractedFinder(true);
                      setActiveShineBox(0);
                      setIsDocDropdownOpen(false);
                      setIsCountryDropdownOpen((prev) => !prev);
                    }}
                    className={`w-full min-h-[48px] px-3.5 py-2.5 text-sm bg-slate-900 border ${
                      isCountryDropdownOpen
                        ? "border-teal-400 ring-2 ring-teal-500/30"
                        : "border-slate-700/80"
                    } rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-colors flex items-center justify-between gap-2.5 text-left cursor-pointer`}
                  >
                    <span className="flex items-start gap-2 min-w-0">
                      <Globe className="w-4 h-4 text-teal-400/90 shrink-0 mt-0.5" />
                      <span className="min-w-0">
                        <span
                          className={`block whitespace-normal break-words leading-snug ${
                            destinationCountry === ""
                              ? "text-slate-300"
                              : "text-white font-semibold"
                          }`}
                        >
                          {destinationCountry === "Other"
                            ? customCountry.trim()
                              ? `Other: ${customCountry.trim()}`
                              : "Other (Country Not Listed)"
                            : destinationCountry || "Search or select country (e.g. Israel, UAE, Italy)..."}
                        </span>
                        {selectedCountryOption?.isHagueLabel && (
                          <span
                            className={`block text-[11px] font-medium whitespace-normal break-words leading-snug mt-0.5 ${
                              getCountryBadgeTone(selectedCountryOption.isHagueLabel) ===
                              "amber"
                                ? "text-amber-300"
                                : "text-teal-300"
                            }`}
                          >
                            {selectedCountryOption.isHagueLabel}
                          </span>
                        )}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 ${
                        isCountryDropdownOpen ? "rotate-180 text-teal-300" : ""
                      }`}
                    />
                  </button>
                </div>

                {isCountryDropdownOpen && !isMobileViewport && (
                  <div
                    role="listbox"
                    aria-label="Searchable Destination Countries Grid"
                    className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl bg-slate-900 border border-teal-500/60 shadow-2xl overflow-hidden"
                  >
                    {/* High-Visibility Live Search Bar */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        countrySearchInputRef.current?.blur();
                      }}
                      className="p-2.5 border-b border-slate-800 bg-slate-950/95"
                    >
                      <div className="px-3 py-0.5 rounded-xl bg-slate-900 border border-slate-700/90 focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-500/25 flex items-center gap-2 transition-all">
                        <Search className="w-4 h-4 text-teal-400 shrink-0" />
                        <input
                          ref={countrySearchInputRef}
                          type="search"
                          enterKeyHint="search"
                          data-keyboard-scroll-handled="true"
                          value={countrySearchQuery}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              countrySearchInputRef.current?.blur();
                            }
                          }}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (isBlockedDestinationQuery(val)) {
                              setCountrySearchQuery("");
                              setDestinationCountry("");
                              setCustomCountry("");
                              setBlockedCountryNotice(BLOCKED_DESTINATION_MESSAGE);
                              return;
                            }
                            if (blockedCountryNotice) setBlockedCountryNotice("");
                            setCountrySearchQuery(val);
                          }}
                          placeholder="Search country (e.g. Israel, UAE, Saudi, USA, UK)..."
                          aria-label="Search Destination Country"
                          className="w-full min-h-[42px] py-1.5 bg-transparent text-base sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
                        />
                        {countrySearchQuery && (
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
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setCountrySearchQuery("");
                              setBlockedCountryNotice("");
                              countrySearchInputRef.current?.focus({ preventScroll: true });
                            }}
                            aria-label="Clear country search"
                            className="w-9 h-9 inline-flex items-center justify-center rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                          >
                            <X className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </form>

                    {/* Clean 2-Column Country Cards Grid (Countries ONLY — Zero Document Noise) */}
                    <div className="max-h-80 overflow-y-auto overscroll-contain divide-y divide-slate-800/80">
                      {renderCountryResultsContent()}
                    </div>
                  </div>
                )}

                <MobileSearchSheet
                  isOpen={isCountryDropdownOpen && isMobileViewport}
                  onClose={() => {
                    markMobileSheetJustClosed();
                    setIsCountryDropdownOpen(false);
                    setCountrySearchQuery("");
                  }}
                  title={`2. Destination Country (Search All ${presetCountries.length}+)`}
                  currentSelectionLabel={
                    destinationCountry === "Other"
                      ? customCountry.trim()
                        ? `Other: ${customCountry.trim()}`
                        : "Other (Country Not Listed)"
                      : destinationCountry || undefined
                  }
                  searchValue={countrySearchQuery}
                  onSearchChange={(val) => {
                    if (isBlockedDestinationQuery(val)) {
                      setCountrySearchQuery("");
                      setDestinationCountry("");
                      setCustomCountry("");
                      setBlockedCountryNotice(BLOCKED_DESTINATION_MESSAGE);
                      return;
                    }
                    if (blockedCountryNotice) setBlockedCountryNotice("");
                    setCountrySearchQuery(val);
                  }}
                  onClearSearch={() => {
                    setCountrySearchQuery("");
                    setBlockedCountryNotice("");
                  }}
                  placeholder="Search country (e.g. China, UAE, Saudi, USA, UK)..."
                  searchAriaLabel="Search Destination Country"
                  theme="dark"
                >
                  {renderCountryResultsContent()}
                </MobileSearchSheet>
              </div>

              {blockedCountryNotice && !isCountryDropdownOpen && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-950/90 border border-rose-500/70 px-3 py-2 text-xs font-bold text-rose-100 flex items-start gap-2"
                >
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{blockedCountryNotice}</span>
                </div>
              )}

              {destinationCountry === "Other" && (
                <div className="space-y-1.5">
                  <input
                    ref={customCountryInputRef}
                    type="text"
                    enterKeyHint="done"
                    data-keyboard-scroll-handled="true"
                    aria-invalid={isCustomCountryInvalid}
                    value={customCountry}
                    onFocus={() => {
                      scrollElementAboveKeyboard(countryFieldRef.current, {
                        extraTopPadding: 10,
                        alignTopOnMobile: true,
                        minSpaceBelowPx: 140,
                      });
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        e.currentTarget.blur();
                      }
                    }}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (isBlockedDestinationQuery(val)) {
                        setCustomCountry("");
                        setBlockedCountryNotice(BLOCKED_DESTINATION_MESSAGE);
                        return;
                      }
                      if (blockedCountryNotice) setBlockedCountryNotice("");
                      setCustomCountry(val);
                    }}
                    placeholder="Type country (e.g., Italy, UAE, Germany)..."
                    aria-label="Enter custom destination country"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                      isCustomCountryInvalid
                        ? "bg-rose-950/60 border-2 border-rose-500 ring-2 ring-rose-500/30 focus:ring-rose-400"
                        : customCountryValidation?.status === "valid"
                        ? "bg-slate-900/90 border-2 border-emerald-400/80 focus:ring-emerald-400"
                        : "bg-slate-900/90 border border-teal-500/50 focus:ring-teal-500"
                    }`}
                  />

                  {/* Clickable autocomplete matches while typing an incomplete/unrecognized country */}
                  {isCustomCountryInvalid &&
                    customCountryValidation &&
                    customCountryValidation.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {customCountryValidation.suggestions.slice(0, 4).map((s) => (
                          <button
                            key={s.label}
                            type="button"
                            onClick={() => {
                              setCustomCountry(s.label);
                              customCountryInputRef.current?.blur();
                            }}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-teal-700/70 border border-slate-700 text-[11px] font-semibold text-teal-200 transition-colors cursor-pointer"
                          >
                            Did you mean {s.label}?
                          </button>
                        ))}
                      </div>
                    )}

                  {isCustomCountryInvalid && customCountryValidation?.errorMessage ? (
                    <div
                      role="alert"
                      className="text-[11px] font-semibold px-2.5 py-2 rounded-lg border bg-rose-500/15 border-rose-400/60 text-rose-200 space-y-1"
                    >
                      <p className="flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                        <span className="whitespace-normal break-words leading-snug">
                          {customCountryValidation.errorMessage}
                        </span>
                      </p>
                      <a
                        href={getWhatsAppUrl(
                          `Hello Fatima Global Attestation,\n\nI want to check the attestation/apostille route for "${customCountry.trim()}"${
                            effectiveDocType ? ` (${effectiveDocType})` : ""
                          }.\n\nPlease confirm the exact requirement.\n\nThank you.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 hover:text-emerald-200 underline underline-offset-2 pl-5"
                      >
                        <WhatsAppIcon className="w-3 h-3 text-emerald-300 shrink-0" />
                        <span>Contact us on WhatsApp →</span>
                      </a>
                    </div>
                  ) : (
                    customCountryValidation?.status === "valid" &&
                    resolvedRoute.inlineStatusBadge && (
                      <p
                        className={`text-[11px] font-semibold px-2.5 py-1.5 rounded-lg border flex items-center gap-1.5 ${
                          resolvedRoute.inlineStatusTone === "amber"
                            ? "bg-amber-500/15 border-amber-400/40 text-amber-200"
                            : "bg-emerald-500/15 border-emerald-400/40 text-emerald-200"
                        }`}
                      >
                        {resolvedRoute.inlineStatusTone === "amber" ? (
                          <AlertCircle className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        )}
                        <span className="whitespace-normal break-words leading-snug">
                          {resolvedRoute.inlineStatusBadge}
                        </span>
                      </p>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Step 3 & Step 4: Issuing State (All 36 States/UTs) + Document Condition / Format */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-2 min-w-0">
                <label
                  htmlFor="finder-issuing-state"
                  className="text-xs font-semibold text-slate-300 flex items-center gap-1.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <span>3. Issuing State / UT (India)</span>
                </label>
                <div className="relative">
                  <select
                    id="finder-issuing-state"
                    value={issuingState}
                    onFocus={() => setUserInteractedFinder(true)}
                    onChange={(e) => setIssuingState(e.target.value)}
                    className={`w-full min-h-[46px] px-3.5 py-2.5 pr-9 text-base sm:text-sm bg-slate-900 border border-slate-700/80 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus:ring-2 focus:ring-teal-500 transition-colors ${
                      issuingState === "" ? "text-slate-400" : "text-white font-medium"
                    }`}
                  >
                    <option value="" className="bg-slate-900 text-slate-400">
                      Select Issuing State (All 36 States/UTs)
                    </option>
                    {ALL_36_INDIAN_STATES_AND_UTS.map((st) => (
                      <option key={st.name} value={st.name} className="bg-slate-900 text-white">
                        {st.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2 min-w-0">
                <label
                  htmlFor="finder-doc-condition"
                  className="text-xs font-semibold text-slate-300 flex items-center gap-1.5"
                >
                  <FileCheck2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <span>4. Document Condition / Format</span>
                </label>
                <div className="relative">
                  <select
                    id="finder-doc-condition"
                    value={documentCondition}
                    onFocus={() => setUserInteractedFinder(true)}
                    onChange={(e) => setDocumentCondition(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 py-2.5 pr-9 text-base sm:text-sm bg-slate-900 border border-slate-700/80 rounded-xl text-white font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus:ring-2 focus:ring-teal-500 transition-colors"
                  >
                    <option value="Original Physical" className="bg-slate-900 text-white">
                      Original Physical
                    </option>
                    <option value="Digital (DigiLocker/e-Sanad)" className="bg-slate-900 text-white">
                      Digital (DigiLocker/e-Sanad)
                    </option>
                    <option value="Laminated" className="bg-slate-900 text-white">
                      Laminated
                    </option>
                    <option value="Photocopy/Provisional" className="bg-slate-900 text-white">
                      Photocopy/Provisional
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* Step 5: Intended Purpose */}
            <div ref={purposeFieldRef} data-keyboard-scroll-target="true" className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="finder-purpose"
                  className={`text-xs font-semibold block transition-colors duration-300 ${
                    activeShineBox === 4 ? "text-amber-300" : "text-slate-300"
                  }`}
                >
                  5. Primary Purpose of Submission
                </label>
                {activeShineBox === 4 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/50 text-[10px] font-bold text-teal-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-300 animate-ping" aria-hidden="true" />
                    <span>Select purpose</span>
                  </span>
                )}
              </div>
              <div
                className={`relative rounded-xl transition-all duration-300 ${
                  activeShineBox === 4 ? "fga-dark-box-shine" : ""
                }`}
              >
                <select
                  id="finder-purpose"
                  value={purpose}
                  onFocus={() => setUserInteractedFinder(true)}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPurpose(val);
                    if (val !== "Other") {
                      setCustomPurpose("");
                    } else {
                      setTimeout(() => {
                        customPurposeInputRef.current?.focus({ preventScroll: true });
                        scrollElementAboveKeyboard(purposeFieldRef.current, {
                          extraTopPadding: 10,
                          alignTopOnMobile: true,
                          minSpaceBelowPx: 140,
                        });
                      }, 40);
                    }
                    if (val) {
                      triggerGuidedNextBox(5);
                    }
                  }}
                  className={`w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm bg-slate-900 border border-slate-700/80 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus:ring-2 focus:ring-teal-500 transition-colors ${
                    purpose === "" ? "text-slate-400" : "text-white"
                  }`}
                >
                  <option value="" className="bg-slate-900 text-slate-400">
                    Select purpose of submission
                  </option>
                  <option value="Employment Visa / Work Permit" className="bg-slate-900 text-white">
                    Employment Visa / Work Permit
                  </option>
                  <option value="Higher Education / University Admission" className="bg-slate-900 text-white">
                    Higher Education / University Admission
                  </option>
                  <option value="Family Reunification / Dependent Visa" className="bg-slate-900 text-white">
                    Family Reunification / Dependent Visa
                  </option>
                  <option value="Permanent Residency / Citizenship" className="bg-slate-900 text-white">
                    Permanent Residency / Citizenship
                  </option>
                  <option value="Commercial Export & Trade" className="bg-slate-900 text-white">
                    Commercial Export &amp; Trade
                  </option>
                  <option value="Overseas Company Branch Setup / POA" className="bg-slate-900 text-white">
                    Overseas Company Branch Setup / POA
                  </option>
                  <option value="Other" className="bg-slate-900 text-white">
                    Other
                  </option>
                </select>
              </div>
              {purpose === "Other" && (
                <div className="space-y-1.5">
                  <div className="relative">
                    <input
                      ref={customPurposeInputRef}
                      type="text"
                      maxLength={MAX_CUSTOM_DOCUMENT_CHARS}
                      data-keyboard-scroll-handled="true"
                      aria-invalid={isCustomPurposeInvalid}
                      value={customPurpose}
                      onFocus={() => {
                        scrollElementAboveKeyboard(purposeFieldRef.current, {
                          extraTopPadding: 10,
                          alignTopOnMobile: true,
                          minSpaceBelowPx: 140,
                        });
                      }}
                      onChange={(e) => setCustomPurpose(e.target.value)}
                      placeholder="e.g., Nursing License, Marriage, POA..."
                      aria-label="Enter custom purpose of submission"
                      className={`w-full min-h-[44px] pl-3.5 pr-14 py-2.5 text-base sm:text-sm bg-slate-900/90 rounded-xl text-white placeholder:text-slate-500 focus:outline-none transition-colors border-2 ${
                        isCustomPurposeInvalid
                          ? "border-red-500 focus:ring-2 focus:ring-red-400/50 bg-red-950/30"
                          : customPurposeValidation?.status === "valid"
                          ? "border-emerald-500/80 focus:ring-2 focus:ring-emerald-400/40"
                          : "border-teal-500/50 focus:ring-2 focus:ring-teal-400/40"
                      }`}
                    />
                    <span
                      className={`absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold tabular-nums pointer-events-none ${
                        customPurpose.length >= MAX_CUSTOM_DOCUMENT_CHARS
                          ? "text-amber-300"
                          : "text-slate-400"
                      }`}
                    >
                      {customPurpose.length}/{MAX_CUSTOM_DOCUMENT_CHARS}
                    </span>
                  </div>
                  {isCustomPurposeInvalid && (
                    <div
                      role="alert"
                      className="rounded-lg bg-red-500/15 border border-red-400/50 px-2.5 py-1.5 flex items-start gap-1.5 text-[11px] font-semibold text-red-200 leading-snug"
                    >
                      <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                      <span>
                        {customPurposeValidation?.errorMessage ||
                          "Please enter a valid submission purpose (at least 3 letters)."}
                      </span>
                    </div>
                  )}
                  {customPurposeValidation?.status === "valid" && purposeGuidance && (
                    <p className="text-[11px] font-semibold px-2.5 py-1.5 rounded-lg bg-teal-500/15 border border-teal-400/35 text-teal-200 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                      <span>Applied: {purposeGuidance.intentLabel}</span>
                    </p>
                  )}
                  {!customPurpose.trim() && (
                    <p className="text-[11px] text-amber-300/90 font-medium px-1">
                      Enter a valid submission purpose (at least 3 letters) to check the route.
                    </p>
                  )}
                </div>
              )}
            </div>

            {validationMessage && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs font-medium leading-relaxed"
              >
                {validationMessage}
              </div>
            )}

            {/* Action Buttons: Check Route & Reset */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                disabled={isCheckRouteBlocked}
                onClick={() => {
                  setUserInteractedFinder(true);
                  setActiveShineBox(0);
                  if (isCustomDocIncompleteOrInvalid) {
                    setValidationMessage(
                      customDocValidation?.errorMessage ||
                        "Please enter a valid document name (at least 3 letters)."
                    );
                    customDocInputRef.current?.focus();
                    return;
                  }
                  if (isCustomCountryIncompleteOrInvalid) {
                    setValidationMessage(
                      customCountryValidation?.errorMessage ||
                        "Country not recognized. Please check the spelling or contact us on WhatsApp."
                    );
                    customCountryInputRef.current?.focus();
                    return;
                  }
                  if (isCustomPurposeIncompleteOrInvalid) {
                    setValidationMessage(
                      customPurposeValidation?.errorMessage ||
                        "Please enter a valid submission purpose (at least 3 letters)."
                    );
                    customPurposeInputRef.current?.focus();
                    return;
                  }
                  if (docCategory && (effectiveDocType || effectiveCountry)) {
                    saveRecentSearch({
                      category: docCategory,
                      documentType: effectiveDocType,
                      documentSlug: selectedCatalogDoc?.slug,
                      country: effectiveCountry,
                      purpose: effectivePurpose,
                    });
                  }
                  if (!isSelectionComplete) {
                    setValidationMessage(
                      "Please select a document category, specific document, destination country, and purpose to check the attestation route."
                    );
                    return;
                  }
                  setValidationMessage("");
                  setSubmittedRouteSignature(currentRouteSignature);
                  if (
                    typeof document !== "undefined" &&
                    document.activeElement instanceof HTMLElement
                  ) {
                    document.activeElement.blur();
                  }
                  setTimeout(() => {
                    window.requestAnimationFrame(() => {
                      window.requestAnimationFrame(() => {
                        scrollToRouteResult(
                          document.getElementById("finder-results-card"),
                          14
                        );
                      });
                    });
                  }, 70);
                }}
                className={`w-full min-h-[48px] flex items-center justify-center gap-2 px-5 py-3 text-sm font-extrabold rounded-xl shadow-md transition-all select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
                  isCheckRouteBlocked
                    ? "bg-slate-700 text-slate-400 border border-slate-600 cursor-not-allowed opacity-75"
                    : isReadyToClickCheck
                    ? "bg-[#F59E0B] hover:bg-[#D97706] text-[#0A192F] ring-2 ring-amber-300/90 shadow-lg shadow-amber-500/25 active:scale-98 cursor-pointer"
                    : "text-white bg-teal-600 hover:bg-teal-500 active:scale-98 cursor-pointer"
                } ${
                  !isCheckRouteBlocked && activeShineBox === 5
                    ? "fga-dark-box-shine ring-2 ring-amber-300/80"
                    : ""
                }`}
              >
                {isReadyToClickCheck && (
                  <span
                    className="w-2 h-2 rounded-full bg-[#0A192F] animate-ping shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span>
                  {isReadyToClickCheck && hasCheckedRouteOnce
                    ? "Check Updated Route"
                    : "Check Attestation Route"}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => handleResetFinder(false)}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-700/80 hover:border-slate-500 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Right Column: Simple, Clean, Mobile-Friendly Result Card */}
          <div
            id="finder-results-card"
            role="region"
            aria-label="Calculated attestation route"
            aria-live="polite"
            className="lg:col-span-6 scroll-mt-24 min-w-0"
          >
            <div className="bg-white rounded-2xl p-4 sm:p-7 text-slate-900 shadow-xl border border-slate-200 space-y-4 sm:space-y-5">
              {!isSelectionComplete ? (
                /* INITIAL EMPTY / INCOMPLETE SELECTION STATE */
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                      <Compass className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                      <span>Awaiting Document Selection</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 text-xs sm:text-sm">
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Destination Country
                      </span>
                      <span className="font-bold text-slate-700 mt-0.5 block break-words">
                        {effectiveCountry || "Select destination country"}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Document Type
                      </span>
                      <span className="font-bold text-slate-700 mt-0.5 block break-words">
                        {effectiveDocType || "Select specific document"}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 space-y-2">
                    <p className="text-xs sm:text-sm font-medium leading-relaxed">
                      {stateContext
                        ? `Select any document category, specific document (all ${DOCUMENT_OPTIONS.length}+ Indian certificates), destination country, and purpose to see your exact ${stateContext.cityName} HRD/SDM + MEA/Embassy route.`
                        : "Please select your document category, specific document, destination country, and purpose of submission on the left to view the recommended attestation route."}
                    </p>
                  </div>

                  {activeStateContext && stateLocalGuidance && (
                    <div className="rounded-xl bg-teal-50/75 border border-teal-200/90 p-3.5 space-y-2 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="inline-flex items-center gap-1.5 font-extrabold text-teal-950">
                          <MapPin className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                          <span>{stateLocalGuidance.title}</span>
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-white text-teal-800 border border-teal-200">
                          {stateLocalGuidance.badge}
                        </span>
                      </div>
                      <p className="text-slate-700 leading-relaxed">
                        {stateLocalGuidance.summary}
                      </p>
                      <div className="pt-1.5 border-t border-teal-200/70 flex items-start gap-1.5 text-[11px] font-semibold text-teal-900">
                        <Truck className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                        <span>{stateLocalGuidance.pickupLine}</span>
                      </div>
                    </div>
                  )}
                </div>
              ) : !isRouteResultRevealed ? (
                /* ALL FIELDS FILLED — AWAITING INTENTIONAL CLICK ON "CHECK ATTESTATION ROUTE" */
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-extrabold bg-amber-50 text-amber-900 border border-amber-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>
                        {hasCheckedRouteOnce
                          ? "Selection Updated • Ready to Recheck"
                          : "All Details Selected • Ready"}
                      </span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 text-xs sm:text-sm">
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Specific Document
                      </span>
                      <span className="font-bold text-[#0A192F] mt-0.5 block break-words">
                        {displayDocType}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Destination Country
                      </span>
                      <span className="font-bold text-[#0A192F] mt-0.5 block break-words">
                        {displayCountry}
                      </span>
                    </div>
                    <div className="min-w-0 sm:col-span-2 pt-2 border-t border-slate-200/70">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Purpose of Submission
                      </span>
                      <span className="font-bold text-[#0A192F] mt-0.5 block break-words">
                        {displayPurpose}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-amber-50/75 border border-amber-200 text-slate-800 space-y-2">
                    <p className="text-xs sm:text-sm font-bold text-[#0A192F] leading-snug">
                      {hasCheckedRouteOnce
                        ? "Tap “Check Updated Route” to refresh your verified attestation chain."
                        : "Tap the highlighted “Check Attestation Route” button to view your exact step-by-step route."}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                      We will display the exact Indian authority sequence (Notary, SDM / State HRD, MEA Apostille or Embassy &amp; MOFA), processing timeline, and direct WhatsApp specialist guidance.
                    </p>
                  </div>
                </div>
              ) : isMatchedVerifiedRecord && effectiveActiveRecord ? (
                /* CASE 1: MATCHED VERIFIED RECORD IN SAVED KNOWLEDGE DATABASE / 72-COUNTRY DIRECTORY / GLOBAL HCCH REGISTRY */
                <div
                  key={`route-matched-${submittedRouteSignature}`}
                  className="fga-result-reveal space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border ${
                        isTreatyObjectionCountry
                          ? "bg-amber-50 text-amber-900 border-amber-300"
                          : "bg-emerald-50 text-emerald-800 border-emerald-200"
                      }`}
                    >
                      {isTreatyObjectionCountry ? (
                        <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      )}
                      <span>
                        {isSaudiSelected
                          ? "Bilateral Notice • Full Embassy & MOFA Route"
                          : isTreatyObjectionCountry
                          ? "Official Treaty Objection • Special Route"
                          : "Matched Official Route"}
                      </span>
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        isTreatyObjectionCountry
                          ? "text-amber-800"
                          : "text-slate-500"
                      }`}
                    >
                      {isGermanySelected
                        ? "NO Indian MEA Apostille (Art. 12)"
                        : isChinaSelected
                        ? "NO Indian MEA Apostille (Art. 12)"
                        : isSaudiSelected
                        ? "NO Indian MEA Apostille (Embassy + MOFA)"
                        : effectiveActiveRecord.isHagueConventionApplicable
                        ? "Hague Apostille"
                        : "Embassy Attestation"}
                    </span>
                  </div>

                  {/* Prominent Legal Warning Banner for Germany, China & Saudi Arabia */}
                  {isGermanySelected && (
                    <div className="rounded-xl bg-amber-50 border-2 border-amber-400/90 p-3.5 space-y-1.5">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <div className="space-y-1 min-w-0">
                          <p className="text-xs sm:text-sm font-extrabold text-amber-950 leading-snug">
                            Important Notice: Germany Does NOT Accept Indian MEA Apostille
                          </p>
                          <p className="text-xs text-amber-900 leading-relaxed">
                            Germany lodged an official <strong>HCCH Article 12 objection</strong> to India&apos;s Hague accession. Do not waste money applying an MEA Apostille sticker for Germany—use <strong>APS India (students)</strong>, <strong>Anabin H+ / ZAB (work)</strong>, <strong>Urkundenüberprüfung (civil)</strong>, or <strong>Consular Signature Certification (POA)</strong> + Sworn German Translation.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {isChinaSelected && (
                    <div className="rounded-xl bg-amber-50 border-2 border-amber-400/90 p-3.5 space-y-1.5">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <div className="space-y-1 min-w-0">
                          <p className="text-xs sm:text-sm font-extrabold text-amber-950 leading-snug">
                            Important Notice: Mainland China Does NOT Accept Indian MEA Apostille
                          </p>
                          <p className="text-xs text-amber-900 leading-relaxed">
                            India lodged an official <strong>HCCH Article 12 objection</strong> to China&apos;s 2023 Hague accession. Documents for Mainland China MUST follow <strong>MEA Normal Attestation + Chinese Embassy Legalization</strong> (never an Apostille sticker). <em>(Hong Kong &amp; Macao SAR accept Apostille.)</em>
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {isSaudiSelected && (
                    <div className="rounded-xl bg-amber-50 border-2 border-amber-400/90 p-3.5 space-y-1.5">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <div className="space-y-1 min-w-0">
                          <p className="text-xs sm:text-sm font-extrabold text-amber-950 leading-snug">
                            Important Notice: Full Embassy Legalization Required for Saudi Arabia Visas
                          </p>
                          <p className="text-xs text-amber-900 leading-relaxed">
                            Although Saudi Arabia acceded to the Hague Convention effective Dec 7, 2022 (with no HCCH Article 12 objection from India), in practice Saudi work/family visa filings, Cultural Attaché (Mosadaqa/QVP), Tasheer, and the Royal Saudi Embassy New Delhi still require <strong>full Embassy Legalization + Saudi MOFA (SAR 30 fee)</strong> rather than an Indian MEA Apostille. For degrees, <strong>State HRD</strong> (no SDM) and <strong>Saudi Cultural Attaché</strong> (regular full-time courses only) are mandatory.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Prominent Last Verified Date Badge from Knowledge Base */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-emerald-50/85 border border-emerald-200/90 text-[11.5px]">
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-emerald-950">
                      <span aria-hidden="true">✅</span>
                      <span>
                        Route Last Verified: {formatVerifiedDate(effectiveActiveRecord.lastVerifiedDate)}
                      </span>
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-800">
                      Reviewed by {effectiveActiveRecord.contentReviewer ? "Azad K (Lead Consular Desk)" : "New Delhi Consular Desk"}
                    </span>
                  </div>

                  {/* Destination Country, Document Type, Issuing State, Format & Purpose */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 text-xs sm:text-sm">
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Destination Country
                      </span>
                      <span className="font-bold text-slate-900 mt-0.5 block break-words">
                        {displayCountry}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Document Type
                      </span>
                      <span className="font-bold text-slate-900 mt-0.5 block break-words">
                        {displayDocType}
                      </span>
                    </div>
                    <div className="min-w-0 pt-2 border-t border-slate-200/70">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Issuing State / UT
                      </span>
                      <span className="font-bold text-slate-900 mt-0.5 block break-words">
                        {effectiveIssuingState || "All India (Select State for Local HRD)"}
                      </span>
                    </div>
                    <div className="min-w-0 pt-2 border-t border-slate-200/70">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Document Condition / Format
                      </span>
                      <span className="font-bold text-slate-900 mt-0.5 block break-words">
                        {documentCondition}
                      </span>
                    </div>
                    <div className="min-w-0 sm:col-span-2 pt-2 border-t border-slate-200/70">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Primary Purpose of Submission
                      </span>
                      <span className="font-bold text-slate-900 mt-0.5 block break-words">
                        {displayPurpose}
                      </span>
                    </div>
                  </div>

                  {/* Document Condition / Format Advisory Banner */}
                  {documentCondition !== "Original Physical" && (
                    <div
                      className={`rounded-xl p-3.5 space-y-1.5 text-xs border ${
                        conditionGuidance.tone === "amber"
                          ? "bg-amber-50/90 border-amber-300 text-amber-950"
                          : "bg-blue-50/85 border-blue-200 text-blue-950"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="font-extrabold inline-flex items-center gap-1.5">
                          <AlertCircle
                            className={`w-4 h-4 shrink-0 ${
                              conditionGuidance.tone === "amber"
                                ? "text-amber-700"
                                : "text-blue-700"
                            }`}
                          />
                          <span>{conditionGuidance.title}</span>
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-white/90 border border-current/20">
                          {conditionGuidance.badge}
                        </span>
                      </div>
                      <p className="leading-relaxed opacity-95">
                        {conditionGuidance.detail}
                      </p>
                      {conditionGuidance.guideSlug && onSelectService && (
                        <a
                          href={conditionGuidance.guideSlug}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectService(conditionGuidance.guideSlug);
                          }}
                          className="inline-flex items-center gap-1 font-bold underline underline-offset-2 pt-0.5 hover:opacity-80"
                        >
                          <span>{conditionGuidance.guideLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}

                  {/* State-Specific Pre-Authentication & Pickup Intelligence (Homepage, Standalone & State Pages) */}
                  {activeStateContext && stateLocalGuidance && (
                    <div
                      className={`rounded-xl p-3.5 space-y-2 text-xs border ${
                        stateLocalGuidance.tone === "amber"
                          ? "bg-amber-50/75 border-amber-300/90"
                          : "bg-teal-50/75 border-teal-200/90"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-900">
                          <MapPin
                            className={`w-3.5 h-3.5 shrink-0 ${
                              stateLocalGuidance.tone === "amber"
                                ? "text-amber-700"
                                : "text-teal-700"
                            }`}
                          />
                          <span>{stateLocalGuidance.title}</span>
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold border ${
                            stateLocalGuidance.tone === "amber"
                              ? "bg-amber-100 text-amber-950 border-amber-300"
                              : "bg-white text-teal-800 border-teal-200"
                          }`}
                        >
                          {stateLocalGuidance.badge}
                        </span>
                      </div>
                      <p className="text-slate-700 leading-relaxed break-words">
                        {stateLocalGuidance.summary}
                      </p>
                      <p className="text-[11px] text-slate-600 leading-relaxed break-words">
                        <strong className="text-slate-800">{stateLocalGuidance.issuersLabel}</strong>{" "}
                        {stateLocalGuidance.issuersValue}
                      </p>
                      <div className="pt-1.5 border-t border-slate-200/80 flex items-start gap-1.5 text-[11px] font-semibold text-slate-800">
                        <Truck className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                        <span>{stateLocalGuidance.pickupLine}</span>
                      </div>
                    </div>
                  )}

                  {/* Recommended Attestation Route */}
                  <div className="space-y-1.5">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider block ${
                        isTreatyObjectionCountry ? "text-amber-800" : "text-teal-700"
                      }`}
                    >
                      {isTreatyObjectionCountry
                        ? "Official Verified Alternative Route"
                        : "Recommended Attestation Route"}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-950 leading-snug break-words">
                      {effectiveActiveRecord.authenticationRouteTitle}
                    </h3>
                    {effectiveActiveRecord.stepByStepSequence.length > 0 && (
                      <div
                        className={`rounded-xl p-3 space-y-2 border ${
                          isTreatyObjectionCountry
                            ? "bg-amber-50/50 border-amber-200/90"
                            : "bg-teal-50/70 border-teal-200/70"
                        }`}
                      >
                        {effectiveActiveRecord.stepByStepSequence.map((step) => (
                          <div
                            key={step.stepNumber}
                            className="flex items-start gap-2 text-xs sm:text-sm"
                          >
                            <span
                              className={`w-5 h-5 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                                isTreatyObjectionCountry
                                  ? "bg-amber-600 text-white"
                                  : "bg-teal-700 text-white"
                              }`}
                            >
                              {step.stepNumber}
                            </span>
                            <div className="min-w-0">
                              <span className="font-bold text-slate-900 block leading-snug break-words">
                                {step.authority}
                              </span>
                              <span className="text-[11.5px] sm:text-xs text-slate-600 block leading-relaxed mt-0.5">
                                {step.description}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Short, Clear Explanation */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                      Treaty &amp; Route Summary
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed break-words">
                      {effectiveActiveRecord.treatyStatusNote}
                    </p>
                  </div>

                  {/* Purpose-Aware Guidance (Works for preset AND custom "Other" purposes) */}
                  {purposeGuidance && (
                    <div className="rounded-xl bg-blue-50/70 border border-blue-200/80 p-3.5 space-y-1.5 text-xs">
                      <span className="font-bold text-blue-950 block">
                        {purposeGuidance.intentLabel} ({displayPurpose})
                      </span>
                      <p className="text-slate-700 leading-relaxed break-words">
                        {purposeGuidance.guidanceText}
                      </p>
                      <p className="text-[11px] font-medium text-blue-900/90 leading-relaxed break-words">
                        <strong>Quick Pre-Check:</strong> {purposeGuidance.checklistFocus}
                      </p>
                    </div>
                  )}

                  {/* Required Supporting Documents from Expanded Knowledge Base */}
                  {effectiveActiveRecord.requiredSupportingDocuments &&
                    effectiveActiveRecord.requiredSupportingDocuments.length > 0 && (
                      <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-3.5 space-y-2 text-xs">
                        <span className="font-bold text-[#0A192F] flex items-center gap-1.5">
                          <FileCheck2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                          <span>Required Supporting Documents Checklist</span>
                        </span>
                        <ul className="space-y-1.5 text-slate-700">
                          {effectiveActiveRecord.requiredSupportingDocuments.map(
                            (docItem, idx) => (
                              <li key={idx} className="flex items-start gap-2 leading-relaxed">
                                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                                <span>{docItem}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}

                  {/* Translation & Country-Specific Notes */}
                  {(effectiveActiveRecord.translationRequirement?.details ||
                    effectiveActiveRecord.specialCountryRequirements.length > 0) && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-3.5 space-y-2 text-xs">
                      {effectiveActiveRecord.translationRequirement?.details && (
                        <div>
                          <span className="font-bold text-slate-800 block">
                            Translation Requirement:
                          </span>
                          <p className="text-slate-600 leading-relaxed mt-0.5">
                            {effectiveActiveRecord.translationRequirement.details}
                          </p>
                        </div>
                      )}
                      {effectiveActiveRecord.specialCountryRequirements.length > 0 && (
                        <div>
                          <span className="font-bold text-slate-800 block">
                            Important Compliance Note:
                          </span>
                          <p className="text-slate-600 leading-relaxed mt-0.5">
                            {effectiveActiveRecord.specialCountryRequirements[0]}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedCatalogDoc && (
                    <div className="rounded-xl bg-teal-50/60 border border-teal-200/80 p-3.5 space-y-2 text-xs overflow-hidden">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                        <span className="font-bold text-teal-900 inline-flex items-center gap-1.5 min-w-0">
                          <BookOpen className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                          <span className="break-words">
                            Document-Specific Guidance: {selectedCatalogDoc.shortChipLabel}
                          </span>
                        </span>
                        {!isGermanySelected && !isSaudiSelected && (
                          <span className="inline-flex items-center text-[11px] font-semibold text-teal-800 bg-white/85 border border-teal-200/80 rounded-md px-2 py-0.5 w-fit max-w-full break-words">
                            {selectedCatalogDoc.typicalTimeline}
                          </span>
                        )}
                      </div>
                      <p className="text-slate-700 leading-relaxed break-words">
                        {getCountryAwareDocRouteSummary(selectedCatalogDoc, effectiveActiveRecord)}
                      </p>
                      {selectedCatalogDoc.specialRuleNote &&
                        !isGermanySelected &&
                        !isSaudiSelected && (
                          <p className="text-[11px] font-medium text-amber-900 bg-amber-50/90 border border-amber-200/80 rounded-lg px-2.5 py-1.5 break-words">
                            {selectedCatalogDoc.specialRuleNote}
                          </p>
                        )}
                    </div>
                  )}
                </div>
              ) : (
                /* CASE 2: GENERAL COUNTRY MATCH OR CUSTOM/UNLISTED DESTINATION REQUIRING CONFIRMATION */
                <div
                  key={`route-custom-${submittedRouteSignature}`}
                  className="fga-result-reveal space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>
                        {isTreatyObjectionCountry
                          ? "Official Treaty Objection • Confirm Exact Checklist"
                          : effectiveActiveRecord
                          ? "Preliminary Route • Confirmation Recommended"
                          : "Custom Destination • Pre-Authentication Guide"}
                      </span>
                    </span>
                  </div>

                  {/* Prominent Last Verified Date Badge (Case 2) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-emerald-50/85 border border-emerald-200/90 text-[11.5px]">
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-emerald-950">
                      <span aria-hidden="true">✅</span>
                      <span>
                        Route Last Verified: {formatVerifiedDate(effectiveActiveRecord?.lastVerifiedDate || "2026-11-26")}
                      </span>
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-800">
                      Reviewed by Azad K (New Delhi Desk)
                    </span>
                  </div>

                  {/* Selected Summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 text-xs sm:text-sm">
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Destination Country
                      </span>
                      <span className="font-bold text-slate-900 mt-0.5 block break-words">
                        {displayCountry}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Document Type
                      </span>
                      <span className="font-bold text-slate-900 mt-0.5 block break-words">
                        {displayDocType}
                      </span>
                    </div>
                    <div className="min-w-0 pt-2 border-t border-slate-200/70">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Issuing State / UT
                      </span>
                      <span className="font-bold text-slate-900 mt-0.5 block break-words">
                        {effectiveIssuingState || "All India (Select State for Local HRD)"}
                      </span>
                    </div>
                    <div className="min-w-0 pt-2 border-t border-slate-200/70">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Document Condition / Format
                      </span>
                      <span className="font-bold text-slate-900 mt-0.5 block break-words">
                        {documentCondition}
                      </span>
                    </div>
                    <div className="min-w-0 sm:col-span-2 pt-2 border-t border-slate-200/70">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Primary Purpose of Submission
                      </span>
                      <span className="font-bold text-slate-900 mt-0.5 block break-words">
                        {displayPurpose}
                      </span>
                    </div>
                  </div>

                  {documentCondition !== "Original Physical" && (
                    <div
                      className={`rounded-xl p-3.5 space-y-1.5 text-xs border ${
                        conditionGuidance.tone === "amber"
                          ? "bg-amber-50/90 border-amber-300 text-amber-950"
                          : "bg-blue-50/85 border-blue-200 text-blue-950"
                      }`}
                    >
                      <span className="font-extrabold flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{conditionGuidance.title}</span>
                      </span>
                      <p className="leading-relaxed">{conditionGuidance.detail}</p>
                    </div>
                  )}

                  {/* State-Specific Pre-Authentication & Pickup Intelligence (Case 2) */}
                  {activeStateContext && stateLocalGuidance && (
                    <div
                      className={`rounded-xl p-3.5 space-y-2 text-xs border ${
                        stateLocalGuidance.tone === "amber"
                          ? "bg-amber-50/75 border-amber-300/90"
                          : "bg-teal-50/75 border-teal-200/90"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-900">
                          <MapPin
                            className={`w-3.5 h-3.5 shrink-0 ${
                              stateLocalGuidance.tone === "amber"
                                ? "text-amber-700"
                                : "text-teal-700"
                            }`}
                          />
                          <span>{stateLocalGuidance.title}</span>
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold border ${
                            stateLocalGuidance.tone === "amber"
                              ? "bg-amber-100 text-amber-950 border-amber-300"
                              : "bg-white text-teal-800 border-teal-200"
                          }`}
                        >
                          {stateLocalGuidance.badge}
                        </span>
                      </div>
                      <p className="text-slate-700 leading-relaxed break-words">
                        {stateLocalGuidance.summary}
                      </p>
                      <div className="pt-1.5 border-t border-slate-200/80 flex items-start gap-1.5 text-[11px] font-semibold text-slate-800">
                        <Truck className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                        <span>{stateLocalGuidance.pickupLine}</span>
                      </div>
                    </div>
                  )}

                  {effectiveActiveRecord ? (
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 block">
                        Standard {docCategory ? DOCUMENT_CATEGORY_MAP[docCategory]?.shortLabel || docCategory : ""} Authentication Chain
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-slate-800 bg-teal-50/70 border border-teal-200/70 rounded-xl p-3 leading-relaxed break-words">
                        {isGermanySelected
                          ? docCategory === "commercial"
                            ? "NO Indian MEA Apostille (Art. 12 Objection) → 1. Verify German Notar/Handelsregister Form → 2. Direct German Consular Signature Certification (Unterschriftsbeglaubigung) → 3. Sworn German Translation"
                            : docCategory === "educational"
                            ? "NO Indian MEA Apostille (Art. 12 Objection) → 1. APS India Verification (Students) OR Anabin H+ / ZAB Comparability (Work / Blue Card) → 2. Sworn German Translation (Where Required)"
                            : "NO Indian MEA Apostille (Art. 12 Objection) → 1. Clean Municipal / Sub-Registrar Original → 2. German Embassy / Standesamt Verification (Urkundenüberprüfung) → 3. Sworn German Translation"
                          : isChinaSelected
                          ? docCategory === "commercial"
                            ? "NO Indian MEA Apostille (Art. 12 Objection) → 1. Chamber of Commerce → 2. MEA Normal Attestation → 3. Chinese Embassy Legalization (New Delhi / CVASC)"
                            : docCategory === "educational"
                            ? "NO Indian MEA Apostille (Art. 12 Objection) → 1. State HRD / SDM Verification → 2. MEA Normal Attestation → 3. Chinese Embassy Legalization (New Delhi / CVASC)"
                            : "NO Indian MEA Apostille (Art. 12 Objection) → 1. Notary & SDM / State Home Dept → 2. MEA Normal Attestation → 3. Chinese Embassy Legalization (New Delhi / CVASC)"
                          : isSaudiSelected
                          ? docCategory === "commercial"
                            ? "NO Indian MEA Apostille → 1. Chamber of Commerce → 2. MEA Normal Attestation → 3. Royal Saudi Embassy (New Delhi) → 4. Saudi MOFA Ratification (SAR 30 fee)"
                            : docCategory === "educational"
                            ? "NO Indian MEA Apostille → 1. State HRD (SDM NOT accepted) → 2. MEA Normal Attestation → 3. Saudi Cultural Attaché (Regular full-time only) → 4. Royal Saudi Embassy → 5. Saudi MOFA (SAR 30 fee)"
                            : "NO Indian MEA Apostille → 1. Notary & State Home Dept → 2. MEA Normal Attestation → 3. Royal Saudi Embassy (New Delhi) → 4. Saudi MOFA Ratification (SAR 30 fee)"
                          : docCategory === "commercial"
                          ? effectiveActiveRecord.isHagueConventionApplicable
                            ? "1. Chamber of Commerce (India) → 2. MEA Hague Apostille Sticker → 3. Certified Translation (Where Required)"
                            : "1. Chamber of Commerce (India) → 2. MEA Normal Attestation → 3. Destination Embassy Legalization (New Delhi)"
                          : docCategory === "educational"
                          ? effectiveActiveRecord.isHagueConventionApplicable
                            ? "1. State HRD / SDM Verification → 2. MEA Hague Apostille Sticker → 3. Certified Translation (Where Required)"
                            : "1. State HRD / SDM Verification → 2. MEA Normal Attestation → 3. Destination Embassy Legalization (New Delhi)"
                          : effectiveActiveRecord.isHagueConventionApplicable
                          ? "1. Notary & SDM / State Home Dept → 2. MEA Hague Apostille Sticker → 3. Certified Translation (Where Required)"
                          : "1. Notary & SDM / State Home Dept → 2. MEA Normal Attestation → 3. Destination Embassy Legalization (New Delhi)"}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed pt-1">
                        {effectiveActiveRecord.treatyStatusNote}
                      </p>
                    </div>
                  ) : (
                    /* Truly custom/unrecognized country input (e.g. "xyz" or rare territory) */
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 block">
                        Standard Indian Legalization Pathway for &ldquo;{displayCountry}&rdquo;
                      </span>
                      <div className="rounded-xl p-3 space-y-2 border bg-teal-50/70 border-teal-200/70 text-xs sm:text-sm">
                        <div className="flex items-start gap-2">
                          <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                            1
                          </span>
                          <div className="min-w-0">
                            <span className="font-bold text-slate-900 block leading-snug">
                              {docCategory === "commercial"
                                ? "Chamber of Commerce Pre-Verification (India)"
                                : docCategory === "educational"
                                ? "State HRD or Delhi SDM Verification"
                                : "Notary + Delhi SDM / Issuing-State Home Dept"}
                            </span>
                            <span className="text-[11.5px] sm:text-xs text-slate-600 block leading-relaxed mt-0.5">
                              Every Indian document first completes issuing-authority pre-authentication before Ministry of External Affairs (MEA) submission.
                            </span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                            2
                          </span>
                          <div className="min-w-0">
                            <span className="font-bold text-slate-900 block leading-snug">
                              MEA Hague Apostille (If Hague Member) OR MEA Normal + Embassy Stamp
                            </span>
                            <span className="text-[11.5px] sm:text-xs text-slate-600 block leading-relaxed mt-0.5">
                              We verify whether &ldquo;{displayCountry}&rdquo; is under the 1961 Hague Apostille Convention (₹50 MEA QR Sticker) or requires Non-Hague Embassy Legalization (₹0 MEA Normal Stamp + Embassy).
                            </span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                            3
                          </span>
                          <div className="min-w-0">
                            <span className="font-bold text-slate-900 block leading-snug">
                              Translation &amp; Destination Verification (If Required)
                            </span>
                            <span className="text-[11.5px] sm:text-xs text-slate-600 block leading-relaxed mt-0.5">
                              Always complete MEA stamping BEFORE certified translation so official MEA seals are translated too.
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Purpose-Aware Guidance for Case 2 as well */}
                  {purposeGuidance && (
                    <div className="rounded-xl bg-blue-50/70 border border-blue-200/80 p-3.5 space-y-1.5 text-xs">
                      <span className="font-bold text-blue-950 block">
                        {purposeGuidance.intentLabel} ({displayPurpose})
                      </span>
                      <p className="text-slate-700 leading-relaxed break-words">
                        {purposeGuidance.guidanceText}
                      </p>
                      <p className="text-[11px] font-medium text-blue-900/90 leading-relaxed break-words">
                        <strong>Quick Pre-Check:</strong> {purposeGuidance.checklistFocus}
                      </p>
                    </div>
                  )}

                  {selectedCatalogDoc && (
                    <div className="rounded-xl bg-teal-50/60 border border-teal-200/80 p-3.5 space-y-2 text-xs overflow-hidden">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                        <span className="font-bold text-teal-900 inline-flex items-center gap-1.5 min-w-0">
                          <BookOpen className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                          <span className="break-words">
                            Document Note: {selectedCatalogDoc.shortChipLabel}
                          </span>
                        </span>
                        {!isGermanySelected && !isSaudiSelected && (
                          <span className="inline-flex items-center text-[11px] font-semibold text-teal-800 bg-white/85 border border-teal-200/80 rounded-md px-2 py-0.5 w-fit max-w-full break-words">
                            {selectedCatalogDoc.typicalTimeline}
                          </span>
                        )}
                      </div>
                      <p className="text-slate-700 leading-relaxed break-words">
                        {getCountryAwareDocRouteSummary(selectedCatalogDoc, effectiveActiveRecord)}
                      </p>
                      {selectedCatalogDoc.specialRuleNote &&
                        !isGermanySelected &&
                        !isSaudiSelected && (
                          <p className="text-[11px] font-medium text-amber-900 bg-amber-50/90 border border-amber-200/80 rounded-lg px-2.5 py-1.5 break-words">
                            {selectedCatalogDoc.specialRuleNote}
                          </p>
                        )}
                    </div>
                  )}

                  {/* Required Concise Message */}
                  <div className="p-3.5 rounded-xl bg-amber-50/90 border border-amber-200 text-amber-950">
                    <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                      Please share a scan of your document on WhatsApp so our New Delhi desk can confirm the exact issuing-state and receiving-authority requirements before you courier your originals.
                    </p>
                  </div>
                </div>
              )}

              {/* Prominent WhatsApp CTA Button + Pre-Fill Quote, Reset & Service Link */}
              <div className="pt-1 space-y-2.5">
                <a
                  href={getWhatsAppUrl(generateWhatsAppInquiry())}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackRouteFinderEvent("whatsapp_enquiry", {
                      country: displayCountry,
                      documentType: displayDocType,
                      documentCategory: docCategory,
                      issuingState: effectiveIssuingState,
                      purpose: displayPurpose,
                    })
                  }
                  className="w-full min-h-[48px] flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm sm:text-base font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] active:scale-98 rounded-xl shadow-md transition-all select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="w-5 h-5 text-white shrink-0" />
                  <span>
                    {buildContextWhatsAppCtaLabel({
                      country: displayCountry,
                      purpose: displayPurpose,
                      fallback: "Confirm Exact Route on WhatsApp",
                    })}
                  </span>
                </a>
                <p className="text-xs text-center text-slate-500 font-medium">
                  Pre-submission scan audit before you proceed — avoid wasting fees on wrong stamps.
                </p>

                {isSelectionComplete && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          trackRouteFinderEvent("priority_call", {
                            country: displayCountry,
                            documentType: displayDocType,
                            documentCategory: docCategory,
                            issuingState: effectiveIssuingState,
                            purpose: displayPurpose,
                          });
                          openGlobalPriorityCallModal({
                            defaultDocument: displayDocType || "",
                            defaultNote: displayCountry
                              ? formatPriorityCallCountryNote(
                                  displayDocType,
                                  displayCountry,
                                  displayPurpose
                                )
                              : "",
                          });
                        }}
                        className="w-full min-h-[44px] flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#0B2545] hover:bg-[#103563] border border-[#0B2545] rounded-xl transition-colors cursor-pointer shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                      >
                        <Phone className="w-4 h-4 text-teal-300 shrink-0" />
                        <span>Book Priority Call</span>
                      </button>

                      <button
                        type="button"
                        onClick={handlePrefillQuoteClick}
                        className="w-full min-h-[44px] flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B2545] bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                      >
                        <span>Pre-Fill Quotation Form</span>
                        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleResetFinder(true)}
                      className="w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B2545] bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                    >
                      <RotateCcw className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>Reset &amp; Check Another Route</span>
                    </button>

                    {onSelectService && (
                      <a
                        href={recommendedService.slug}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectService(recommendedService.slug);
                        }}
                        className="w-full min-h-[44px] flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-xl transition-colors text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                      >
                        <span className="truncate">{recommendedService.label}</span>
                        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0" />
                      </a>
                    )}

                    {/* High-Conversion Laminated Degree / Name Mismatch Scan Pre-Check Banner */}
                    <div className="mt-1 rounded-xl bg-gradient-to-r from-[#0A192F] to-[#0D3B4C] border border-teal-500/40 p-3.5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-0.5 min-w-0">
                        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-teal-300">
                          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                          <span>New Delhi Desk Pre-Check</span>
                        </span>
                        <p className="text-xs sm:text-[13px] font-bold text-white leading-snug">
                          Have a Laminated Degree or Name Mismatch? Send a Scan for Pre-Check.
                        </p>
                      </div>
                      <a
                        href={getWhatsAppUrl(
                          `Hello Fatima Global Attestation, I have a ${documentCondition} ${displayDocType}${
                            effectiveIssuingState ? ` (Issued in ${effectiveIssuingState})` : ""
                          } for ${displayCountry} and would like a pre-submission scan pre-check for lamination removal or name-mismatch compliance before couriering.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-extrabold shrink-0 transition-colors shadow-xs"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                        <span>Send Scan on WhatsApp</span>
                      </a>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

