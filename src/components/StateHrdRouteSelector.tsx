import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  GraduationCap,
  Users,
  FileCheck2,
  FileText,
  MapPin,
  ArrowRight,
  Phone,
  ShieldCheck,
  Info,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Search,
  X,
  ChevronDown,
  CalendarClock,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { trackWhatsAppClick } from "../utils/analytics";
import { useClickThrottle } from "../utils/botProtection";
import {
  CUSTOM_DOCUMENT_INVALID_ERROR,
  MAX_CUSTOM_DOCUMENT_CHARS,
  filterUniversitySuggestions,
  validateCustomTextInput,
  validateCustomUniversityOrState,
} from "../utils/routeInputValidation";
import { useMobileComboboxPositioning } from "../utils/mobileKeyboardScroll";
import { useOverlayBackHandler } from "../utils/overlayBackStack";
import { openGlobalPriorityCallModal } from "../utils/priorityCallBus";
import {
  formatDocumentRef,
  formatPriorityCallStateNote,
  isNonPossessiveDocument,
} from "../utils/documentPhrase";
import {
  MobileSearchSheet,
  markMobileSheetJustClosed,
  useIsMobileViewport,
  wasMobileSheetJustClosed,
} from "./MobileSearchSheet";

type HrdDocumentCategoryId =
  | "educational"
  | "personal"
  | "already-stamped"
  | "other";

interface HrdDocumentOption {
  id: HrdDocumentCategoryId;
  label: string;
  shortLabel: string;
  examples: string;
  authorityType: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface StateAuthorityProfile {
  id: string;
  name: string;
  type: "State" | "Union Territory" | "Other";
  hrdOffice: string;
  homeDeptOffice: string;
  popular?: boolean;
}

const DOCUMENT_OPTIONS: HrdDocumentOption[] = [
  {
    id: "educational",
    label: "Educational Certificate",
    shortLabel: "University Degree / Diploma / Marksheet",
    examples: "Degree, Marksheet, Diploma, Provisional, Nursing",
    authorityType: "State HRD (Education Dept) or Delhi SDM",
    icon: GraduationCap,
  },
  {
    id: "personal",
    label: "Personal / Civil Document",
    shortLabel: "Birth, Marriage, PCC or Death Certificate",
    examples: "Birth, Marriage, PCC, Death, Single Status",
    authorityType: "State Home Dept / GAD (Not HRD) or Delhi SDM",
    icon: Users,
  },
  {
    id: "already-stamped",
    label: "Already HRD / Home Stamped",
    shortLabel: "Already State Stamped → Need MEA / Embassy",
    examples: "MEA Apostille on HRD Behalf or Embassy Stamp",
    authorityType: "Direct MEA Apostille / Foreign Embassy in Delhi",
    icon: FileCheck2,
  },
  {
    id: "other",
    label: "Other Document",
    shortLabel: "Other / Unlisted Document",
    examples: "Specify Transfer Cert, Commercial Paper, etc.",
    authorityType: "Route verified on WhatsApp",
    icon: FileText,
  },
];

/**
 * Complete directory of ALL 36 Indian States (28) and Union Territories (8)
 * plus a dedicated "Other (Specific Board / University / Authority)" option.
 */
const STATE_AUTHORITIES: StateAuthorityProfile[] = [
  // === 28 INDIAN STATES ===
  {
    id: "andhra-pradesh",
    name: "Andhra Pradesh",
    type: "State",
    hrdOffice:
      "General Administration Department (GAD NRI Cell), Velagapudi / Amaravati Secretariat",
    homeDeptOffice:
      "Andhra Pradesh GAD NRI Cell / Home Department, Amaravati Secretariat",
  },
  {
    id: "arunachal-pradesh",
    name: "Arunachal Pradesh",
    type: "State",
    hrdOffice:
      "Directorate of Higher & Technical Education, Civil Secretariat, Itanagar",
    homeDeptOffice:
      "Home / General Administration Department, Civil Secretariat, Itanagar",
  },
  {
    id: "assam",
    name: "Assam",
    type: "State",
    hrdOffice:
      "Higher Education Department, Assam Secretariat (Janata Bhawan), Dispur, Guwahati",
    homeDeptOffice:
      "Home & Political Department, Assam Secretariat, Dispur, Guwahati",
  },
  {
    id: "bihar",
    name: "Bihar",
    type: "State",
    hrdOffice:
      "Education Department, Vikas Bhawan, New Secretariat, Patna",
    homeDeptOffice:
      "Bihar Home Department, Main Secretariat, Patna",
  },
  {
    id: "chhattisgarh",
    name: "Chhattisgarh",
    type: "State",
    hrdOffice:
      "Higher Education Department, Mantralaya (Mahanadi Bhawan), Nava Raipur",
    homeDeptOffice:
      "Chhattisgarh Home Department, Mantralaya, Nava Raipur",
  },
  {
    id: "goa",
    name: "Goa",
    type: "State",
    hrdOffice:
      "Directorate of Higher Education / NRI Affairs Cell, Secretariat, Porvorim",
    homeDeptOffice:
      "Home Department (Foreigners & Attestation Cell), Secretariat, Porvorim, Panaji",
  },
  {
    id: "gujarat",
    name: "Gujarat",
    type: "State",
    hrdOffice:
      "Education Department, Sachivalaya, Gandhinagar",
    homeDeptOffice:
      "Gujarat Home Department / GAD, Sachivalaya, Gandhinagar",
    popular: true,
  },
  {
    id: "haryana",
    name: "Haryana",
    type: "State",
    hrdOffice:
      "Department of Higher Education, Shiksha Sadan, Sector 5, Panchkula / Chandigarh Secretariat",
    homeDeptOffice:
      "Haryana Home Department, Civil Secretariat, Sector 1, Chandigarh",
  },
  {
    id: "himachal-pradesh",
    name: "Himachal Pradesh",
    type: "State",
    hrdOffice:
      "Directorate of Higher Education, Lalpani / HP Secretariat, Shimla",
    homeDeptOffice:
      "Himachal Pradesh Home Department, Armsdale Secretariat, Shimla",
  },
  {
    id: "jharkhand",
    name: "Jharkhand",
    type: "State",
    hrdOffice:
      "Department of Higher & Technical Education, Nepal House / Project Building, Ranchi",
    homeDeptOffice:
      "Jharkhand Home, Prison & Disaster Management Dept, Project Building, Ranchi",
  },
  {
    id: "karnataka",
    name: "Karnataka",
    type: "State",
    hrdOffice:
      "Regional Commissioner (RAC) / Higher Education Dept, Shantinagar, Bengaluru",
    homeDeptOffice:
      "Karnataka Home Department / Regional Commissioner Office, Bengaluru",
    popular: true,
  },
  {
    id: "kerala",
    name: "Kerala",
    type: "State",
    hrdOffice:
      "NORKA-Roots Regional Centres (Thiruvananthapuram, Ernakulam / Kochi, Kozhikode) & Issuing University Registrar",
    homeDeptOffice:
      "Kerala Home Department / NORKA-Roots Authentication Cell",
    popular: true,
  },
  {
    id: "madhya-pradesh",
    name: "Madhya Pradesh",
    type: "State",
    hrdOffice:
      "Department of Higher Education, Vallabh Bhawan (Mantralaya), Bhopal",
    homeDeptOffice:
      "Madhya Pradesh Home Department, Vallabh Bhawan, Bhopal",
  },
  {
    id: "maharashtra",
    name: "Maharashtra",
    type: "State",
    hrdOffice:
      "Department of Higher & Technical Education, Mantralaya, Mumbai",
    homeDeptOffice:
      "Home Department / General Administration Dept, Mantralaya, Mumbai",
    popular: true,
  },
  {
    id: "manipur",
    name: "Manipur",
    type: "State",
    hrdOffice:
      "Department of Higher & Technical Education, Manipur Secretariat, Imphal",
    homeDeptOffice:
      "Home Department, Manipur Secretariat, South Block, Imphal",
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    type: "State",
    hrdOffice:
      "Education Department, Meghalaya Main Secretariat, Shillong",
    homeDeptOffice:
      "Home (Political) Department, Meghalaya Secretariat, Shillong",
  },
  {
    id: "mizoram",
    name: "Mizoram",
    type: "State",
    hrdOffice:
      "Higher & Technical Education Department, MINECO Secretariat, Aizawl",
    homeDeptOffice:
      "Home Department, Mizoram Civil Secretariat, Aizawl",
  },
  {
    id: "nagaland",
    name: "Nagaland",
    type: "State",
    hrdOffice:
      "Department of Higher & Technical Education, Civil Secretariat, Kohima",
    homeDeptOffice:
      "Home Department (General Administration Branch), Civil Secretariat, Kohima",
  },
  {
    id: "odisha",
    name: "Odisha",
    type: "State",
    hrdOffice:
      "Higher Education Department, Lok Seva Bhawan (Secretariat), Bhubaneswar",
    homeDeptOffice:
      "Odisha Home Department, Lok Seva Bhawan, Bhubaneswar",
  },
  {
    id: "punjab",
    name: "Punjab",
    type: "State",
    hrdOffice:
      "Directorate of Higher Education / Punjab Civil Secretariat, Sector 1 & 17, Chandigarh",
    homeDeptOffice:
      "Punjab Home Affairs & NRI Department, Civil Secretariat, Chandigarh",
    popular: true,
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    type: "State",
    hrdOffice:
      "Higher Education Dept, Shiksha Sankul / Government Secretariat, Jaipur",
    homeDeptOffice:
      "Rajasthan Home Department, Government Secretariat, Jaipur",
  },
  {
    id: "sikkim",
    name: "Sikkim",
    type: "State",
    hrdOffice:
      "Education Department, Tashiling Secretariat, Gangtok",
    homeDeptOffice:
      "Home Department (Protocol & Attestation Cell), Tashiling Secretariat, Gangtok",
  },
  {
    id: "tamil-nadu",
    name: "Tamil Nadu",
    type: "State",
    hrdOffice:
      "Higher Education Department, Secretariat, Fort St. George, Chennai",
    homeDeptOffice:
      "Public (Foreigners) / Home Department, Fort St. George, Chennai",
    popular: true,
  },
  {
    id: "telangana",
    name: "Telangana",
    type: "State",
    hrdOffice:
      "General Administration Department (GAD NRI Cell), Dr. B.R. Ambedkar Secretariat, Hyderabad",
    homeDeptOffice:
      "Telangana GAD NRI Cell / Home Department, Hyderabad Secretariat",
    popular: true,
  },
  {
    id: "tripura",
    name: "Tripura",
    type: "State",
    hrdOffice:
      "Directorate of Higher Education, Shiksha Bhavan / Civil Secretariat, Agartala",
    homeDeptOffice:
      "Home Department, New Capital Complex Secretariat, Agartala",
  },
  {
    id: "uttar-pradesh",
    name: "Uttar Pradesh",
    type: "State",
    hrdOffice:
      "Higher Education / HRD Department, Vidhan Bhawan Secretariat, Lucknow",
    homeDeptOffice:
      "Uttar Pradesh Home Department, Vidhan Bhawan, Lucknow",
    popular: true,
  },
  {
    id: "uttarakhand",
    name: "Uttarakhand",
    type: "State",
    hrdOffice:
      "Higher Education Department, Uttarakhand Secretariat, Subhash Road, Dehradun",
    homeDeptOffice:
      "Uttarakhand Home Department, Secretariat, Dehradun",
  },
  {
    id: "west-bengal",
    name: "West Bengal",
    type: "State",
    hrdOffice:
      "Higher Education Department, Bikash Bhavan, Salt Lake, Kolkata",
    homeDeptOffice:
      "West Bengal Home Department, Nabanna / Writers' Buildings, Kolkata",
  },

  // === 8 UNION TERRITORIES ===
  {
    id: "andaman-nicobar",
    name: "Andaman and Nicobar Islands",
    type: "Union Territory",
    hrdOffice:
      "Directorate of Education / UT Secretariat, Port Blair (Sri Vijaya Puram)",
    homeDeptOffice:
      "Home / General Administration Dept, A&N Administration Secretariat, Port Blair",
  },
  {
    id: "chandigarh",
    name: "Chandigarh",
    type: "Union Territory",
    hrdOffice:
      "Directorate of Higher Education, UT Secretariat, Sector 9, Chandigarh",
    homeDeptOffice:
      "Home Department, Chandigarh Administration Secretariat, Sector 9, Chandigarh",
  },
  {
    id: "dadra-nagar-haveli-daman-diu",
    name: "Dadra and Nagar Haveli and Daman and Diu",
    type: "Union Territory",
    hrdOffice:
      "Directorate of Higher & Technical Education, Secretariat, Moti Daman / Silvassa",
    homeDeptOffice:
      "Home / General Administration Department, UT Secretariat, Daman",
  },
  {
    id: "delhi-ncr",
    name: "Delhi (NCT)",
    type: "Union Territory",
    hrdOffice:
      "Directorate of Higher Education, Pitampura / Delhi Secretariat (IP Estate)",
    homeDeptOffice:
      "Delhi Home Department (Delhi Secretariat) or Delhi SDM (ITO / Sham Nath Marg)",
    popular: true,
  },
  {
    id: "jammu-kashmir",
    name: "Jammu and Kashmir",
    type: "Union Territory",
    hrdOffice:
      "Higher Education Department, Civil Secretariat, Srinagar / Jammu",
    homeDeptOffice:
      "Home Department (Attestation Cell), Civil Secretariat, Srinagar / Jammu",
  },
  {
    id: "ladakh",
    name: "Ladakh",
    type: "Union Territory",
    hrdOffice:
      "Higher Education Department, UT Administration Secretariat, Leh",
    homeDeptOffice:
      "Home / General Administration Department, UT Secretariat, Leh / Kargil",
  },
  {
    id: "lakshadweep",
    name: "Lakshadweep",
    type: "Union Territory",
    hrdOffice:
      "Department of Education, UT Administration Secretariat, Kavaratti",
    homeDeptOffice:
      "General Administration & Protocol Dept, UT Secretariat, Kavaratti",
  },
  {
    id: "puducherry",
    name: "Puducherry",
    type: "Union Territory",
    hrdOffice:
      "Directorate of Higher & Technical Education, Chief Secretariat, Puducherry",
    homeDeptOffice:
      "Home Department (Attestation Wing), Chief Secretariat, Puducherry",
  },

  // === OTHER (SPECIFIC UNIVERSITY / BOARD / AUTHORITY) ===
  {
    id: "other-state",
    name: "Other (Specific University / Central Board / Authority)",
    type: "Other",
    hrdOffice:
      "Issuing University Registrar / Central Board (CBSE, CISCE, IGNOU, Autonomous Institute) & Designated State HRD",
    homeDeptOffice:
      "Issuing State Home Department / GAD or Delhi SDM",
  },
];

export const StateHrdRouteSelector: React.FC = () => {
  const [selectedDocId, setSelectedDocId] = useState<HrdDocumentCategoryId | "">(
    ""
  );
  const [customDocName, setCustomDocName] = useState("");
  const [selectedStateId, setSelectedStateId] = useState<string>("");
  const [customStateName, setCustomStateName] = useState("");
  const [isStateDropdownOpen, setIsStateDropdownOpen] = useState(false);
  const [stateSearchQuery, setStateSearchQuery] = useState("");
  const [isUniComboboxOpen, setIsUniComboboxOpen] = useState(false);
  const stateComboboxContainerRef = useRef<HTMLDivElement | null>(null);
  const stateSearchInputRef = useRef<HTMLInputElement | null>(null);
  const customUniContainerRef = useRef<HTMLDivElement | null>(null);
  const customStateInputRef = useRef<HTMLInputElement | null>(null);
  const isMobileViewport = useIsMobileViewport();

  const closeStateDropdown = useCallback(() => {
    setIsStateDropdownOpen(false);
    setStateSearchQuery("");
  }, []);

  const closeUniDropdown = useCallback(() => {
    setIsUniComboboxOpen(false);
  }, []);

  // Register desktop state combobox & university suggestions in global Back/Escape stack
  useOverlayBackHandler(
    isStateDropdownOpen && !isMobileViewport,
    closeStateDropdown,
    { id: "state-hrd-state-dropdown", level: "dropdown" }
  );

  useEffect(() => {
    if (!isStateDropdownOpen || isMobileViewport) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        stateComboboxContainerRef.current &&
        !stateComboboxContainerRef.current.contains(e.target as Node)
      ) {
        closeStateDropdown();
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isStateDropdownOpen, isMobileViewport, closeStateDropdown]);

  const {
    dropdownMaxHeight: uniDropdownMaxHeight,
    realignToTop: realignUniComboboxToTop,
  } = useMobileComboboxPositioning(
    isUniComboboxOpen,
    customUniContainerRef,
    customStateInputRef
  );
  const { allowClick } = useClickThrottle(1500);

  const selectedDoc = DOCUMENT_OPTIONS.find((d) => d.id === selectedDocId);
  const selectedState = STATE_AUTHORITIES.find((s) => s.id === selectedStateId);

  // Strict Anti-Gibberish Validations for "Other" inputs
  const customDocValidation = useMemo(() => {
    if (selectedDocId !== "other") return null;
    return validateCustomTextInput(customDocName, "document");
  }, [selectedDocId, customDocName]);

  const customStateValidation = useMemo(() => {
    if (selectedStateId !== "other-state") return null;
    return validateCustomUniversityOrState(customStateName);
  }, [selectedStateId, customStateName]);

  const uniSuggestions = useMemo(() => {
    if (selectedStateId !== "other-state") return [];
    return filterUniversitySuggestions(customStateName, 6);
  }, [selectedStateId, customStateName]);

  useOverlayBackHandler(
    isUniComboboxOpen &&
      uniSuggestions.length > 0 &&
      customStateValidation?.status !== "matched_known",
    closeUniDropdown,
    { id: "state-hrd-uni-dropdown", level: "dropdown" }
  );

  const isCustomDocInvalid = Boolean(
    selectedDocId === "other" &&
      customDocValidation &&
      customDocValidation.status === "invalid"
  );
  const isCustomDocMissing = Boolean(
    selectedDocId === "other" &&
      (!customDocValidation || customDocValidation.status !== "valid")
  );

  const isCustomStateInvalid = Boolean(
    selectedStateId === "other-state" &&
      customStateValidation &&
      customStateValidation.status === "invalid"
  );
  const isCustomStateMissing = Boolean(
    selectedStateId === "other-state" &&
      (!customStateValidation ||
        (customStateValidation.status !== "matched_known" &&
          customStateValidation.status !== "valid_custom_unlisted"))
  );

  const isSubmitBlocked = isCustomDocMissing || isCustomStateMissing;

  const resolvedDocText =
    selectedDocId === "other"
      ? customDocValidation?.status === "valid"
        ? customDocValidation.cleanedValue
        : ""
      : selectedDoc?.shortLabel || "";

  const resolvedStateText =
    selectedStateId === "other-state"
      ? customStateValidation &&
        (customStateValidation.status === "matched_known" ||
          customStateValidation.status === "valid_custom_unlisted")
        ? customStateValidation.cleanedValue
        : ""
      : selectedState?.name || "";

  const isCommercialMismatch =
    selectedDocId === "other" &&
    customDocValidation?.status === "valid" &&
    /\b(invoice|coo|certificate of origin|coi|incorporation|board resolution|moa|aoa|packing list|commercial|export|gst|agency agreement)\b/i.test(
      customDocName
    );

  const hasDoc = Boolean(selectedDocId) && !isCustomDocMissing;
  const hasState = Boolean(selectedStateId) && !isCustomStateMissing;
  const isComplete = hasDoc && hasState;

  const buildWhatsAppMessage = () => {
    if (isComplete) {
      if (selectedDocId === "already-stamped") {
        const docPhrase = isNonPossessiveDocument(resolvedDocText)
          ? formatDocumentRef(resolvedDocText)
          : `my document (${resolvedDocText})`;
        return `Hello ${BUSINESS_CONFIG.shortName}, ${docPhrase} already has State HRD / Home Dept authentication from ${resolvedStateText}. I want to arrange the next MEA Apostille / Embassy attestation step. Please share timeline and quotation.`;
      }
      if (isCommercialMismatch) {
        return `Hello ${BUSINESS_CONFIG.shortName}, I want to enquire about "${resolvedDocText}" (issued/registered in ${resolvedStateText}). Please confirm the Chamber of Commerce + MEA route instead of State HRD.`;
      }
      return `Hello ${BUSINESS_CONFIG.shortName}, I need guidance for "${resolvedDocText}" issued in ${resolvedStateText}. Please confirm whether State HRD / Home Department is strictly mandatory for my destination or if faster Delhi SDM + MEA is officially accepted, along with timeline and charges.`;
    }

    if (hasDoc) {
      return `Hello ${BUSINESS_CONFIG.shortName}, I need State HRD / Home Dept vs. Delhi SDM guidance for "${resolvedDocText}". Please check which route is accepted for my destination.`;
    }

    if (hasState) {
      return `Hello ${BUSINESS_CONFIG.shortName}, my certificate was issued in ${resolvedStateText}. Please confirm whether State HRD / Home Department (GAD) or Delhi SDM + MEA is required for my document.`;
    }

    return `Hello ${BUSINESS_CONFIG.shortName}, I want to check whether my document requires State HRD / Home Department (GAD) authentication or if Delhi SDM + MEA is accepted.`;
  };

  const whatsappHref = getWhatsAppUrl(buildWhatsAppMessage());

  const getPrimaryRouteExplanation = () => {
    if (!selectedDoc || !selectedState || isSubmitBlocked) return null;

    const displayStateTitle =
      selectedState.id === "other-state" ? resolvedStateText : selectedState.name;

    if (isCommercialMismatch) {
      return {
        tone: "warning" as const,
        heading: "Commercial Papers Use Chamber of Commerce — Not State HRD",
        authorityLabel:
          "Chamber of Commerce (FIEO / PHDCCI / State Chamber) → MEA Apostille or Embassy",
        detail:
          "As per Ministry of External Affairs (MEA) rules, commercial invoices, COOs, incorporation papers, and corporate POAs are never stamped by State HRD or Home Departments. Send a photo on WhatsApp for exact Chamber + MEA guidance.",
      };
    }

    if (selectedDoc.id === "educational") {
      return {
        tone: "teal" as const,
        heading: `${displayStateTitle} Educational Verification: State HRD vs. Delhi SDM`,
        authorityLabel: selectedState.hrdOffice,
        detail:
          "State HRD verifies your degree with the university registrar (typically 2–6 weeks depending on university response). Note: For most corporate work visas and private universities, Delhi SDM + MEA (2–3 working days) is officially accepted—share your offer letter or visa checklist on WhatsApp first so you don't wait weeks unnecessarily.",
      };
    }

    if (selectedDoc.id === "personal") {
      return {
        tone: "teal" as const,
        heading: `${displayStateTitle} Civil Records: State Home Dept / GAD vs. Delhi SDM`,
        authorityLabel: selectedState.homeDeptOffice,
        detail:
          "Important rule: State HRD only handles Educational degrees—personal documents (Birth, Marriage, PCC, Death, Single Status) fall under State Home Department / GAD. Where your foreign embassy does not explicitly require issuing-state Home Dept endorsement, Delhi SDM + MEA (2–3 working days) is accepted.",
      };
    }

    if (selectedDoc.id === "already-stamped") {
      return {
        tone: "emerald" as const,
        heading: `Apostille / Attestation on ${displayStateTitle} HRD Behalf`,
        authorityLabel:
          "Ministry of External Affairs (MEA), New Delhi → Foreign Embassy (if Non-Hague)",
        detail:
          "Since your certificate already bears the State HRD or Home Department officer's stamp and signature, you do not repeat state verification. MEA in New Delhi verifies the state signatory specimen and affixes the Hague Apostille QR sticker (or MEA Normal Stamp for Embassy countries).",
      };
    }

    return {
      tone: "teal" as const,
      heading: `${displayStateTitle} Authority & Route Check`,
      authorityLabel: `${selectedState.hrdOffice} / ${selectedState.homeDeptOffice}`,
      detail:
        "Depending on whether your paper is academic, civil/personal, or corporate, MEA requires State HRD, State Home Dept/GAD, Delhi SDM, or Chamber of Commerce before final stamping. Share a photo on WhatsApp for instant confirmation.",
    };
  };

  const guidance = getPrimaryRouteExplanation();
  const statesOnly = STATE_AUTHORITIES.filter((s) => s.type === "State");
  const utsOnly = STATE_AUTHORITIES.filter((s) => s.type === "Union Territory");
  const otherStateOption = STATE_AUTHORITIES.find((s) => s.id === "other-state");

  const filteredStateAuthorities = useMemo(() => {
    const q = stateSearchQuery.trim().toLowerCase();
    if (!q) return [];
    return STATE_AUTHORITIES.filter(
      (s) =>
        s.id !== "other-state" &&
        (s.name.toLowerCase().includes(q) ||
          s.hrdOffice.toLowerCase().includes(q) ||
          s.homeDeptOffice.toLowerCase().includes(q))
    );
  }, [stateSearchQuery]);

  const handleSelectStateId = (nextId: string) => {
    markMobileSheetJustClosed();
    setSelectedStateId(nextId);
    setStateSearchQuery("");
    setIsStateDropdownOpen(false);
    if (nextId !== "other-state") {
      setCustomStateName("");
      setIsUniComboboxOpen(false);
    } else {
      setTimeout(() => customStateInputRef.current?.focus(), 60);
    }
  };

  const renderStatePickerList = () => {
    const q = stateSearchQuery.trim();
    if (q) {
      return (
        <>
          {filteredStateAuthorities.length > 0 ? (
            <>
              <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 sticky top-0 z-10">
                Matching States &amp; UTs ({filteredStateAuthorities.length})
              </div>
              {filteredStateAuthorities.map((st) => {
                const isSelected = selectedStateId === st.id;
                return (
                  <button
                    key={st.id}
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
                      handleSelectStateId(st.id);
                    }}
                    className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      isSelected ? "bg-teal-50" : "hover:bg-slate-50"
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-bold text-[#0A192F]">
                      {st.name}
                    </span>
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                      {st.type === "Union Territory" ? "UT" : "State"}
                    </span>
                  </button>
                );
              })}
            </>
          ) : (
            <div className="px-4 py-3 text-xs text-slate-600">
              No state/UT match for &ldquo;<strong>{q}</strong>&rdquo;. Choose Other below to enter a specific university or board.
            </div>
          )}
          {otherStateOption && (
            <button
              type="button"
              role="option"
              aria-selected={selectedStateId === "other-state"}
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleSelectStateId("other-state");
              }}
              className="w-full px-3.5 py-2.5 text-left bg-teal-50/70 hover:bg-teal-50 flex items-center justify-between gap-2 cursor-pointer"
            >
              <span className="text-xs font-extrabold text-[#0F766E]">
                Other (Enter Specific University, Board or Authority)
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-teal-200 text-[#0F766E] shrink-0">
                Custom
              </span>
            </button>
          )}
        </>
      );
    }

    return (
      <>
        <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-[#0F766E] sticky top-0 z-10">
          All 28 Indian States ({statesOnly.length})
        </div>
        {statesOnly.map((st) => {
          const isSelected = selectedStateId === st.id;
          return (
            <button
              key={st.id}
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
                handleSelectStateId(st.id);
              }}
              className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                isSelected ? "bg-teal-50" : "hover:bg-slate-50"
              }`}
            >
              <span className="text-xs sm:text-sm font-bold text-[#0A192F]">
                {st.name}
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-teal-50 text-[#0F766E] border border-teal-200/70 shrink-0">
                State
              </span>
            </button>
          );
        })}

        <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-600 sticky top-0 z-10">
          All 8 Union Territories ({utsOnly.length})
        </div>
        {utsOnly.map((ut) => {
          const isSelected = selectedStateId === ut.id;
          return (
            <button
              key={ut.id}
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
                handleSelectStateId(ut.id);
              }}
              className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                isSelected ? "bg-teal-50" : "hover:bg-slate-50"
              }`}
            >
              <span className="text-xs sm:text-sm font-bold text-[#0A192F]">
                {ut.name}
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                UT
              </span>
            </button>
          );
        })}

        {otherStateOption && (
          <>
            <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 sticky top-0 z-10">
              Specific Board / Central University / Unlisted Authority
            </div>
            <button
              type="button"
              role="option"
              aria-selected={selectedStateId === "other-state"}
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleSelectStateId("other-state");
              }}
              className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                selectedStateId === "other-state" ? "bg-teal-50" : "hover:bg-slate-50"
              }`}
            >
              <span className="text-xs sm:text-sm font-bold text-[#0A192F]">
                Other (Enter Specific University, Board or Authority)
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 shrink-0">
                Custom
              </span>
            </button>
          </>
        )}
      </>
    );
  };

  return (
    <section
      data-fga-hide-quick-enquiry="true"
      aria-label="State HRD & Home Department Interactive Route Selector"
      className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-6"
    >
      {/* Header */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
          2-Step Pan-India Authority &amp; Route Finder (All 36 States &amp; UTs)
        </span>
        <h2 className="text-lg sm:text-2xl font-extrabold text-[#0A192F] font-display leading-snug text-balance">
          Pick Your Document &amp; Issuing State to Confirm the Right Route
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
          Avoid weeks of unnecessary waiting. Select your document category and any of India&apos;s 28 States or 8 Union Territories to view the designated state secretariat and confirm directly on WhatsApp.
        </p>
      </div>

      {/* Step 1: Pick Your Document */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <label className="text-xs sm:text-sm font-bold text-[#0A192F] flex items-center gap-2">
            <span className="w-5 h-5 rounded-md bg-[#0A192F] text-white text-[11px] font-bold inline-flex items-center justify-center tabular-nums shrink-0">
              1
            </span>
            <span>Select Your Document Category</span>
          </label>
          {selectedDoc && (
            <span className="text-[11px] font-semibold text-[#0F766E]">
              Selected: {selectedDoc.label}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {DOCUMENT_OPTIONS.map((opt) => {
            const IconComp = opt.icon;
            const active = selectedDocId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedDocId((prev) => (prev === opt.id ? "" : opt.id));
                  if (opt.id !== "other") setCustomDocName("");
                }}
                className={`text-left p-3.5 rounded-xl border-2 transition-all flex items-start gap-3 cursor-pointer min-h-[56px] ${
                  active
                    ? "bg-[#0A192F] text-white border-[#0F766E] ring-2 ring-[#0F766E]/25 shadow-sm"
                    : "bg-slate-50/70 hover:bg-teal-50/50 text-[#0A192F] border-slate-200 hover:border-[#0F766E]/60"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    active
                      ? "bg-teal-500/20 text-teal-300 border border-teal-400/30"
                      : "bg-white text-[#0F766E] border border-slate-200"
                  }`}
                >
                  <IconComp className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold leading-snug">
                      {opt.label}
                    </span>
                    {active && (
                      <CheckCircle2 className="w-4 h-4 text-teal-300 shrink-0" />
                    )}
                  </div>
                  <p
                    className={`text-[11px] mt-0.5 leading-snug ${
                      active ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {opt.examples}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {selectedDocId === "other" && (
          <div className="pt-1 space-y-1.5">
            <div className="relative">
              <input
                type="text"
                maxLength={MAX_CUSTOM_DOCUMENT_CHARS}
                value={customDocName}
                aria-invalid={isCustomDocInvalid}
                onChange={(e) => setCustomDocName(e.target.value)}
                placeholder="Enter document name (max 30 chars)..."
                aria-label="Specify your document name"
                className={`w-full pl-3.5 pr-14 py-2.5 rounded-xl bg-white border-2 focus:outline-none text-xs sm:text-sm text-[#0A192F] font-semibold placeholder:text-slate-400 transition-colors ${
                  isCustomDocInvalid
                    ? "border-red-500 bg-red-50/40 focus:ring-2 focus:ring-red-400/40"
                    : customDocValidation?.status === "valid"
                    ? "border-emerald-500 focus:ring-2 focus:ring-emerald-400/30"
                    : "border-slate-300 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-500/20"
                }`}
              />
              <span
                className={`absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold tabular-nums pointer-events-none ${
                  customDocName.length >= MAX_CUSTOM_DOCUMENT_CHARS
                    ? "text-amber-700"
                    : "text-slate-400"
                }`}
              >
                {customDocName.length}/{MAX_CUSTOM_DOCUMENT_CHARS}
              </span>
            </div>
            {isCustomDocInvalid && (
              <p
                role="alert"
                className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5 flex items-start gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                <span>
                  {customDocValidation?.errorMessage || CUSTOM_DOCUMENT_INVALID_ERROR}
                </span>
              </p>
            )}
            {!customDocName.trim() && (
              <p className="text-[11px] font-medium text-amber-800">
                Please enter a valid document name (letters &amp; spaces only, max {MAX_CUSTOM_DOCUMENT_CHARS} chars) to enable confirmation.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Step 2: Pick Issuing Indian State (ALL 36 States & UTs + Other Board/University) */}
      <div className="space-y-2.5 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="hrd-state-select"
            className="text-xs sm:text-sm font-bold text-[#0A192F] flex items-center gap-2"
          >
            <span className="w-5 h-5 rounded-md bg-[#0A192F] text-white text-[11px] font-bold inline-flex items-center justify-center tabular-nums shrink-0">
              2
            </span>
            <span>Select Your Issuing Indian State / UT (All 36 Covered)</span>
          </label>
          {resolvedStateText && (
            <span className="text-[11px] font-semibold text-[#0F766E] truncate max-w-[180px]">
              {resolvedStateText}
            </span>
          )}
        </div>

        {/* Popular State Quick Pills (Toggleable, neutral by default) */}
        <div className="flex flex-wrap gap-1.5">
          {STATE_AUTHORITIES.filter((s) => s.popular).map((st) => {
            const active = selectedStateId === st.id;
            return (
              <button
                key={st.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedStateId((prev) => (prev === st.id ? "" : st.id));
                  setCustomStateName("");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  active
                    ? "bg-[#0F766E] text-white border-[#0F766E] shadow-2xs"
                    : "bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-[#0A192F] border-slate-200"
                }`}
              >
                <MapPin className="w-3 h-3 shrink-0" />
                <span>{st.name}</span>
              </button>
            );
          })}
        </div>

        {/* Full 36 States & Union Territories Searchable Combobox + Other University / Board */}
        <div ref={stateComboboxContainerRef} className="relative">
          <button
            id="hrd-state-select"
            type="button"
            aria-expanded={isStateDropdownOpen}
            aria-haspopup="listbox"
            onClick={() => {
              if (isMobileViewport) {
                if (wasMobileSheetJustClosed()) return;
                setStateSearchQuery("");
                setIsStateDropdownOpen(true);
              } else {
                setIsStateDropdownOpen((prev) => {
                  const next = !prev;
                  if (next) {
                    setStateSearchQuery("");
                    setTimeout(() => stateSearchInputRef.current?.focus(), 40);
                  }
                  return next;
                });
              }
            }}
            className={`group w-full px-3.5 py-3 min-h-[58px] rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-teal-500/30 cursor-pointer flex items-center justify-between gap-3 text-left transition-all ${
              selectedState
                ? "bg-[#0A192F] border-[#0F766E] text-white shadow-sm ring-2 ring-[#0F766E]/20"
                : "bg-gradient-to-r from-teal-50/90 via-white to-teal-50/50 hover:from-teal-50 hover:to-teal-50/80 border-[#0F766E]/55 hover:border-[#0F766E] text-[#0A192F] shadow-sm hover:shadow-md"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <span
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  selectedState
                    ? "bg-teal-500/20 text-teal-300 border border-teal-400/30"
                    : "bg-[#0F766E] text-white shadow-2xs group-hover:bg-[#0D625B]"
                }`}
                aria-hidden="true"
              >
                {selectedState ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
              </span>
              <span className="min-w-0 flex-1 flex flex-col">
                <span
                  className={`text-xs sm:text-sm font-extrabold leading-snug whitespace-normal ${
                    selectedState ? "text-white" : "text-[#0A192F]"
                  }`}
                >
                  {selectedState
                    ? selectedState.id === "other-state"
                      ? "Other (Specific University, Board or Authority)"
                      : selectedState.name
                    : "Search All 28 States & 8 Union Territories"}
                </span>
                <span
                  className={`text-[11px] font-semibold leading-tight whitespace-normal mt-0.5 ${
                    selectedState ? "text-teal-200" : "text-[#0F766E]"
                  }`}
                >
                  {selectedState
                    ? "Tap to change state or union territory"
                    : "Tap to browse or type your issuing state, UT, or board"}
                </span>
              </span>
            </div>
            <span
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                selectedState
                  ? "bg-white/10 text-teal-300"
                  : "bg-[#0F766E]/10 text-[#0F766E] group-hover:bg-[#0F766E]/15"
              }`}
              aria-hidden="true"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  isStateDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </span>
          </button>

          {/* Desktop Inline Searchable Dropdown */}
          {isStateDropdownOpen && !isMobileViewport && (
            <div className="absolute left-0 right-0 z-40 mt-1.5 rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
              <div className="p-2 border-b border-slate-100 bg-slate-50">
                <div className="relative flex items-center">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
                  <input
                    ref={stateSearchInputRef}
                    type="text"
                    value={stateSearchQuery}
                    onChange={(e) => setStateSearchQuery(e.target.value)}
                    placeholder="Search Indian state or union territory..."
                    aria-label="Search issuing Indian state or union territory"
                    className="w-full pl-8 pr-8 py-1.5 rounded-lg bg-white border border-slate-300 focus:border-[#0F766E] focus:outline-none text-xs font-semibold text-[#0A192F]"
                  />
                  {stateSearchQuery && (
                    <button
                      type="button"
                      aria-label="Clear state search text"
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
                        setStateSearchQuery("");
                        stateSearchInputRef.current?.focus();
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
                aria-label="Indian States and Union Territories"
                className="max-h-60 overflow-y-auto overscroll-contain divide-y divide-slate-100"
              >
                {renderStatePickerList()}
              </div>
            </div>
          )}

          {/* Mobile Full-Viewport Keyboard-Safe Sheet */}
          <MobileSearchSheet
            isOpen={isStateDropdownOpen && isMobileViewport}
            onClose={() => {
              markMobileSheetJustClosed();
              setStateSearchQuery("");
              setIsStateDropdownOpen(false);
            }}
            title="Select Issuing State / UT (All 36)"
            currentSelectionLabel={selectedState ? selectedState.name : undefined}
            searchValue={stateSearchQuery}
            onSearchChange={setStateSearchQuery}
            onClearSearch={() => setStateSearchQuery("")}
            placeholder="Search state or UT (e.g., Delhi, UP, Kerala)..."
            searchAriaLabel="Search issuing Indian state or union territory"
            theme="light"
          >
            {renderStatePickerList()}
          </MobileSearchSheet>
        </div>

        {selectedStateId === "other-state" && (
          <div ref={customUniContainerRef} className="relative space-y-1.5 pt-0.5">
            <div className="relative">
              <Search
                className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
                  isCustomStateInvalid
                    ? "text-red-500"
                    : customStateValidation &&
                      (customStateValidation.status === "matched_known" ||
                        customStateValidation.status === "valid_custom_unlisted")
                    ? "text-emerald-600"
                    : "text-slate-400"
                }`}
              />
              <input
                ref={customStateInputRef}
                type="text"
                role="combobox"
                enterKeyHint="search"
                data-keyboard-scroll-handled="true"
                aria-expanded={isUniComboboxOpen && uniSuggestions.length > 0}
                aria-invalid={isCustomStateInvalid}
                value={customStateName}
                onFocus={() => {
                  if (isUniComboboxOpen) {
                    realignUniComboboxToTop();
                  } else {
                    setIsUniComboboxOpen(true);
                  }
                }}
                onClick={() => {
                  if (isUniComboboxOpen) {
                    realignUniComboboxToTop();
                  } else {
                    setIsUniComboboxOpen(true);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    e.currentTarget.blur();
                  } else if (e.key === "Escape") {
                    setIsUniComboboxOpen(false);
                  }
                }}
                onBlur={() => setTimeout(() => setIsUniComboboxOpen(false), 160)}
                onChange={(e) => {
                  setCustomStateName(e.target.value);
                  setIsUniComboboxOpen(true);
                }}
                placeholder="Search University / Board (e.g., CBSE, IGNOU, DU)..."
                aria-label="Specify issuing university, board, or authority"
                className={`w-full pl-9 pr-9 py-2.5 rounded-xl bg-white border-2 focus:outline-none text-base sm:text-sm font-semibold text-[#0A192F] placeholder:text-slate-400 transition-colors ${
                  isCustomStateInvalid
                    ? "border-red-500 bg-red-50/40 focus:ring-2 focus:ring-red-400/40"
                    : customStateValidation &&
                      (customStateValidation.status === "matched_known" ||
                        customStateValidation.status === "valid_custom_unlisted")
                    ? "border-emerald-500 focus:ring-2 focus:ring-emerald-400/30"
                    : "border-teal-400 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-500/20"
                }`}
              />
              {customStateName && (
                <button
                  type="button"
                  aria-label="Clear custom university or board"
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
                    setCustomStateName("");
                    setIsUniComboboxOpen(true);
                    customStateInputRef.current?.focus();
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {isUniComboboxOpen &&
              uniSuggestions.length > 0 &&
              customStateValidation?.status !== "matched_known" && (
                <div
                  role="listbox"
                  style={
                    uniDropdownMaxHeight
                      ? { maxHeight: `${uniDropdownMaxHeight}px` }
                      : undefined
                  }
                  className="absolute left-0 right-0 z-20 mt-1 max-h-52 overflow-y-auto overscroll-contain rounded-xl bg-white border border-slate-200 shadow-lg divide-y divide-slate-100"
                >
                  {uniSuggestions.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      role="option"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setCustomStateName(item.label);
                        setIsUniComboboxOpen(false);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-teal-50 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span className="text-xs font-bold text-[#0A192F] truncate">
                        {item.label}
                      </span>
                      <span className="text-[10px] font-semibold text-[#0F766E] bg-teal-50 border border-teal-200 px-1.5 py-0.5 rounded shrink-0">
                        {item.category}
                      </span>
                    </button>
                  ))}
                </div>
              )}

            {isCustomStateInvalid && customStateValidation?.errorMessage && (
              <p
                role="alert"
                className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5 flex items-start gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                <span>{customStateValidation.errorMessage}</span>
              </p>
            )}

            {!customStateName.trim() && (
              <p className="text-[11px] font-medium text-amber-800">
                Enter at least 4 letters for your University, Board, or Issuing Authority.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Live Authority Readout + Single Direct WhatsApp CTA */}
      <div className="rounded-xl bg-[#0A192F] text-white p-4 sm:p-6 space-y-4">
        {guidance ? (
          <div className="space-y-2.5">
            <div className="flex items-start gap-2.5">
              {guidance.tone === "warning" ? (
                <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              ) : (
                <Info className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1 min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                  {guidance.heading}
                </h3>
                <p className="text-xs font-semibold text-teal-300 leading-snug">
                  Designated Office: {guidance.authorityLabel}
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {guidance.detail}
            </p>
          </div>
        ) : (
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Instant WhatsApp Verification Desk</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {isSubmitBlocked
                ? "Please enter a valid document / university name above (no random characters or symbols) to unlock your customized WhatsApp confirmation."
                : hasDoc && !hasState
                ? `Document selected (${resolvedDocText}). Choose your issuing state above—or message us directly on WhatsApp for immediate guidance.`
                : !hasDoc && hasState
                ? `State selected (${resolvedStateText}). Choose your document type above—or message us directly on WhatsApp to confirm HRD vs. SDM.`
                : "Select your document category and issuing state above to view the exact state secretariat details, or click below to confirm directly with our New Delhi desk."}
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-1">
          {isSubmitBlocked ? (
            <button
              type="button"
              disabled
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-700 text-slate-400 border border-slate-600 text-xs sm:text-sm font-bold cursor-not-allowed opacity-80"
            >
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>Enter Valid Details Above to Continue</span>
            </button>
          ) : (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (!allowClick(e)) return;
                trackWhatsAppClick(
                  undefined,
                  `State HRD Selector (${resolvedDocText || "General"} · ${
                    resolvedStateText || "Any State"
                  })`
                );
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
              <span>
                {isComplete
                  ? `Confirm ${selectedDoc?.label} (${resolvedStateText}) on WhatsApp`
                  : "Confirm HRD vs. SDM Eligibility on WhatsApp"}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          )}

          <button
            type="button"
            onClick={() =>
              openGlobalPriorityCallModal({
                defaultDocument: resolvedDocText || "State HRD / Home Dept Verification",
                defaultNote: resolvedStateText
                  ? formatPriorityCallStateNote(resolvedDocText, resolvedStateText)
                  : "",
              })
            }
            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0A192F] border border-amber-300 text-xs font-extrabold transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap cursor-pointer"
          >
            <CalendarClock className="w-3.5 h-3.5 shrink-0" />
            <span>Book Priority Call</span>
          </button>

          <a
            href={`tel:${BUSINESS_CONFIG.telPhone}`}
            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs font-semibold transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-teal-300 shrink-0" />
            <span>Call {BUSINESS_CONFIG.displayPhone}</span>
          </a>
        </div>

        <p className="text-[11px] text-slate-300 leading-relaxed">
          Honest Guidance Note: We never push slow 2–6 week State HRD if your destination embassy or employer officially accepts faster Delhi SDM + MEA (2–3 working days). Send a clear scan first—no upfront dispatch needed.
        </p>
      </div>
    </section>
  );
};
