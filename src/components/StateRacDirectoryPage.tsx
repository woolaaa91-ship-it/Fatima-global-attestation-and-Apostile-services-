import React, { useMemo, useState } from "react";
import {
  Search,
  X,
  Building2,
  Clock,
  ArrowRight,
  PhoneCall,
  MapPin,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import {
  STATE_RAC_DIRECTORY,
  STATE_RAC_DIRECTORY_FAQS,
  type IndiaRegion,
  type StateRacEntry,
} from "../data/stateRacDirectory";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { RequiredDocumentsAndHolidayNotice } from "./RequiredDocumentsAndHolidayNotice";
import { FAQAccordion } from "./FAQAccordion";
import { QuoteForm } from "./QuoteForm";
import { DisclaimerBox } from "./DisclaimerBox";
import {
  isBlockedDestinationQuery,
  BLOCKED_DESTINATION_MESSAGE,
} from "../utils/countryRestrictions";

interface StateRacDirectoryPageProps {
  onNavigate: (path: string) => void;
}

const REGION_TABS: ReadonlyArray<"All" | IndiaRegion> = [
  "All",
  "North India",
  "West India",
  "South India",
  "East & Central India",
];

export const StateRacDirectoryPage: React.FC<StateRacDirectoryPageProps> = ({
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<"All" | IndiaRegion>(
    "All"
  );
  const [expandedStateId, setExpandedStateId] = useState<string | null>(
    "maharashtra"
  );

  const matchesSearch = (entry: StateRacEntry, q: string) => {
    if (!q) return true;
    const haystack = [
      entry.stateName,
      entry.deskCity,
      entry.region,
      entry.hrdAuthority,
      entry.homeDeptRacAuthority,
      entry.practicalDeskNote,
      ...entry.keyPrerequisites,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  };

  const filteredStates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STATE_RAC_DIRECTORY.filter((entry) => {
      if (selectedRegion !== "All" && entry.region !== selectedRegion) {
        return false;
      }
      return matchesSearch(entry, q);
    });
  }, [searchQuery, selectedRegion]);

  const otherRegionMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || selectedRegion === "All" || filteredStates.length > 0) return [];
    return STATE_RAC_DIRECTORY.filter(
      (entry) => entry.region !== selectedRegion && matchesSearch(entry, q)
    );
  }, [searchQuery, selectedRegion, filteredStates.length]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const renderStateCard = (entry: StateRacEntry) => {
    const isExpanded = expandedStateId === entry.id;
    const stateWhatsAppHref = getWhatsAppUrl(
      `Hello ${BUSINESS_CONFIG.shortName}, I need ${entry.stateName} State HRD / RAC pre-authentication guidance (or Delhi SDM alternative) for my document. Please confirm the exact process and timeline.`
    );

    return (
      <article
        key={entry.id}
        className="rounded-xl bg-white border border-slate-200 transition-colors hover:border-slate-300 overflow-hidden"
      >
        <div className="p-5 sm:p-6 space-y-4">
          {/* Card Header */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                <span className="font-semibold text-[#0F766E]">
                  {entry.region}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{entry.deskCity}</span>
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-[#0A192F] font-display tracking-tight">
                {entry.stateName}
              </h3>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <span className="block text-[11px] font-semibold text-slate-500">
                Typical State HRD Timeline
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0A192F] tabular-nums mt-0.5">
                <Clock
                  className="w-3.5 h-3.5 text-[#0F766E] shrink-0"
                  aria-hidden="true"
                />
                <span>{entry.typicalHrdTimeline}</span>
              </span>
            </div>
          </div>

          {/* Core Authorities Grid */}
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs sm:text-[13.5px]">
            <div className="space-y-1">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Educational HRD Authority
              </dt>
              <dd className="font-semibold text-[#0A192F] leading-relaxed">
                {entry.hrdAuthority}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Personal Home Dept / RAC
              </dt>
              <dd className="font-semibold text-[#0A192F] leading-relaxed">
                {entry.homeDeptRacAuthority}
              </dd>
            </div>
          </dl>

          {/* Delhi SDM Alternative Note */}
          <div className="pt-3 border-t border-slate-100 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
              State HRD vs. Faster Delhi SDM Option
            </p>
            <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
              {entry.sdmAlternativeNote}
            </p>
          </div>

          {/* Expandable Prerequisites & Ground Note */}
          {isExpanded && (
            <div className="pt-3.5 border-t border-slate-200/80 space-y-3.5">
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Key State Prerequisites
                </p>
                <ul className="space-y-1.5 text-xs sm:text-[13.5px] text-slate-700">
                  {entry.keyPrerequisites.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#0F766E] font-bold tabular-nums shrink-0">
                        {idx + 1}.
                      </span>
                      <span className="leading-relaxed">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-xs text-slate-600 leading-relaxed">
                <strong className="text-[#0A192F] font-semibold">
                  Delhi Desk Field Note:{" "}
                </strong>
                {entry.practicalDeskNote}
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={stateWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-label={`RAC Directory WhatsApp - ${entry.stateName}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon
                  className="w-3.5 h-3.5 text-white shrink-0"
                  aria-hidden="true"
                />
                <span>Check {entry.stateName} Route</span>
              </a>

              {entry.locationSlug && (
                <a
                  href={entry.locationSlug}
                  onClick={(e) => handleLink(e, entry.locationSlug!)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A192F] hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{entry.stateName} Service Page</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                setExpandedStateId(isExpanded ? null : entry.id)
              }
              aria-expanded={isExpanded}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#0A192F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{isExpanded ? "Hide Checklist" : "Prerequisites & Note"}</span>
              {isExpanded ? (
                <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <main className="bg-white min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 py-2.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap"
          >
            <a
              href="/"
              onClick={(e) => handleLink(e, "/")}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Home
            </a>
            <span aria-hidden="true" className="text-slate-400 shrink-0">
              /
            </span>
            <a
              href="/services/state-hrd-home-department-attestation"
              onClick={(e) =>
                handleLink(e, "/services/state-hrd-home-department-attestation")
              }
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              State HRD &amp; Home Dept
            </a>
            <span aria-hidden="true" className="text-slate-400 shrink-0">
              /
            </span>
            <span
              aria-current="page"
              className="text-[#0A192F] font-semibold shrink-0"
            >
              State-Wise RAC &amp; HRD Directory
            </span>
          </nav>
        </div>
      </div>

      {/* Editorial Hero Section */}
      <header className="bg-gradient-to-b from-[#0A192F] to-[#0E2642] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-teal-300 font-semibold">
            <span>India Pre-Authentication Reference</span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="text-slate-300">
              22 States &amp; Union Territories Covered
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="text-slate-300">Updated for 2026 MEA Rules</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-white max-w-4xl leading-tight [text-wrap:balance]">
            India State-Wise RAC (Regional Authentication Centre) &amp; HRD Directory
          </h1>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
            Before the Ministry of External Affairs (MEA) applies an Apostille
            sticker or Normal Attestation stamp, Indian documents must be
            pre-authenticated by the issuing State HRD Department, State Home
            Department (RAC), or Delhi SDM (where accepted). Use this directory
            to verify your state&apos;s designated department, realistic
            working-day timeline, and whether the faster Delhi SDM route applies
            to your visa.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={getWhatsAppUrl(
                `Hello ${BUSINESS_CONFIG.shortName}, please check whether my document needs State HRD / RAC or can be processed via Delhi SDM + MEA.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-label="RAC Directory Hero WhatsApp"
              className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold text-center leading-snug whitespace-normal sm:whitespace-nowrap transition-colors"
            >
              <WhatsAppIcon
                className="w-4.5 h-4.5 text-white shrink-0"
                aria-hidden="true"
              />
              <span>Confirm My State HRD vs. SDM Route</span>
            </a>

            <a
              href={`tel:${BUSINESS_CONFIG.telPhone}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <PhoneCall className="w-4 h-4 text-teal-300 shrink-0" aria-hidden="true" />
              <span>Call {BUSINESS_CONFIG.displayPhone}</span>
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">
        {/* 01. Quick Comparison: 3 Pre-Authentication Pathways */}
        <section aria-label="Three Pre-Authentication Pathways in India" className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight">
              How State Pre-Authentication Works Before MEA
            </h2>
            <p className="text-sm text-slate-600 max-w-3xl">
              MEA New Delhi never authenticates raw certificates directly. Your
              document always follows one of these three official pre-MEA tracks:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-slate-50/80 border border-slate-200 p-5 space-y-2">
              <span className="text-xs font-bold text-[#0F766E] tabular-nums block">
                01. Educational Certificates
              </span>
              <h3 className="text-base font-extrabold text-[#0A192F] font-display">
                State HRD Department
              </h3>
              <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                Degrees, Diplomas, and Marksheets are authenticated by the
                Higher Education Department of the state where the university is
                located (typically 15–40 working days). Mandatory for Saudi
                Cultural Attaché, Qatar Embassy, Kuwait Embassy, and Italy DOV.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50/80 border border-slate-200 p-5 space-y-2">
              <span className="text-xs font-bold text-[#0F766E] tabular-nums block">
                02. Personal Certificates
              </span>
              <h3 className="text-base font-extrabold text-[#0A192F] font-display">
                State Home Dept / RAC
              </h3>
              <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                Birth, Marriage, Death, and Police Clearance certificates are
                pre-authenticated by the State Home Department / General
                Administration Department (GAD / RAC) of the issuing state when
                state-level authentication is required.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50/80 border border-slate-200 p-5 space-y-2">
              <span className="text-xs font-bold text-[#0F766E] tabular-nums block">
                03. Faster Alternative
              </span>
              <h3 className="text-base font-extrabold text-[#0A192F] font-display">
                Delhi SDM + MEA (2–4 Days)
              </h3>
              <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                For most Hague Apostille countries (USA, UK, France, Spain,
                Netherlands, Australia, Portugal) and standard UAE visas,
                Notary + Delhi SDM + MEA completes significantly faster without
                waiting on slow university archives.
              </p>
            </div>
          </div>
        </section>

        {/* 02. Interactive State-Wise RAC & HRD Directory */}
        <section
          id="state-directory"
          aria-label="Searchable State-Wise RAC and HRD Directory"
          className="space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight flex items-center gap-2">
                <Building2
                  className="w-5 h-5 text-[#0F766E] shrink-0"
                  aria-hidden="true"
                />
                <span>State-Wise RAC &amp; HRD Authorities</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Search by state, city, university (e.g., VTU, Anna, DU, PTU,
                AKTU, MAKAUT), or agency (NORKA, Mantralaya).
              </p>
            </div>

            <p className="text-xs font-semibold text-slate-500 tabular-nums shrink-0">
              Showing{" "}
              <strong className="text-[#0A192F]">{filteredStates.length}</strong>{" "}
              of {STATE_RAC_DIRECTORY.length} states &amp; UTs
            </p>
          </div>

          {/* Search Input & Region Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search state, city, NORKA, Mantralaya, VTU, Anna, AKTU..."
                aria-label="Search Indian states and RAC or HRD authorities"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0A192F] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-[#0F766E]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear state search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter states by region"
              className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200/80"
            >
              {REGION_TABS.map((region) => {
                const isActive = selectedRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedRegion(region)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? "bg-[#0A192F] text-white shadow-2xs"
                        : "text-slate-600 hover:text-[#0A192F]"
                    }`}
                  >
                    {region === "All" ? "All Regions" : region}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Grid */}
          {filteredStates.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredStates.map(renderStateCard)}
            </div>
          ) : isBlockedDestinationQuery(searchQuery) ? (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50/70 p-8 text-center space-y-3"
            >
              <p className="text-sm font-bold text-red-800">
                {BLOCKED_DESTINATION_MESSAGE}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedRegion("All");
                }}
                className="px-4 py-2 rounded-lg bg-white border border-slate-300 text-xs font-bold text-[#0A192F] hover:bg-slate-100 cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          ) : otherRegionMatches.length > 0 ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-8 text-center space-y-3">
              <p className="text-sm font-bold text-[#0A192F]">
                &ldquo;{searchQuery.trim()}&rdquo; matched{" "}
                {otherRegionMatches.length}{" "}
                {otherRegionMatches.length === 1 ? "state" : "states"} in{" "}
                {Array.from(
                  new Set(otherRegionMatches.map((m) => m.region))
                ).join(" / ")}{" "}
                (outside {selectedRegion}).
              </p>
              <p className="text-xs text-slate-600 max-w-lg mx-auto">
                Your region filter is currently set to{" "}
                <strong className="text-[#0A192F]">{selectedRegion}</strong>.
                Switch to All Regions to view the matching State HRD &amp; RAC
                details immediately.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedRegion("All")}
                  className="px-4 py-2 rounded-lg bg-[#0A192F] hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                >
                  Show Matching{" "}
                  {otherRegionMatches.length === 1 ? "State" : "States"} Across
                  All Regions
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center space-y-3">
              <p className="text-sm font-bold text-[#0A192F]">
                No state matched &ldquo;{searchQuery.trim()}&rdquo; in{" "}
                {selectedRegion === "All" ? "this directory" : selectedRegion}.
              </p>
              <p className="text-xs text-slate-600 max-w-lg mx-auto">
                We coordinate pre-authentication across all 28 Indian States and
                8 Union Territories (including Jammu &amp; Kashmir, Chhattisgarh,
                Tripura, Manipur, Meghalaya, Puducherry, and Andaman &amp;
                Nicobar).
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedRegion("All");
                  }}
                  className="px-4 py-2 rounded-lg bg-white border border-slate-300 text-xs font-bold text-[#0A192F] hover:bg-slate-100 cursor-pointer"
                >
                  Reset Filters
                </button>
                <a
                  href={getWhatsAppUrl(
                    `Hello ${BUSINESS_CONFIG.shortName}, please confirm the State HRD / RAC process for ${searchQuery.trim() || "my Indian state"}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" />
                  <span>Ask Delhi Desk on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </section>

        {/* 03. Standard Documents Required & MEA/Embassy Holiday Notice */}
        <RequiredDocumentsAndHolidayNotice
          variant="educational"
          contextLabel="State HRD, RAC & MEA Pre-Authentication"
          onNavigate={onNavigate}
          showRacLink={false}
        />

        {/* 04. Official Government Reference Links */}
        <section
          aria-label="Official Government Verification Portals"
          className="rounded-xl bg-slate-50 border border-slate-200 p-5 sm:p-6 space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#0A192F]">
            <BookOpen className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
            <span>Official Government Authorities &amp; Verification Portals</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            State RAC and HRD rules are governed by the respective State
            Secretariats and the Ministry of External Affairs (Government of
            India). Always confirm official updates through primary portals:
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold">
            <a
              href="https://www.mea.gov.in/apostille-and-attestation.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#0F766E] hover:underline"
            >
              <span>MEA Apostille &amp; Attestation Portal (mea.gov.in)</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="https://esanad.nic.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#0F766E] hover:underline"
            >
              <span>e-Sanad Digital Verification Portal (esanad.nic.in)</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="/services/state-hrd-home-department-attestation"
              onClick={(e) =>
                handleLink(e, "/services/state-hrd-home-department-attestation")
              }
              className="inline-flex items-center gap-1 text-[#0A192F] hover:text-[#0F766E]"
            >
              <span>State HRD vs. Delhi SDM Service Guide</span>
              <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* 05. FAQs */}
        <section aria-label="State RAC and HRD Frequently Asked Questions">
          <FAQAccordion
            items={STATE_RAC_DIRECTORY_FAQS}
            title="State RAC & HRD Pre-Authentication — Frequently Asked Questions"
          />
        </section>

        {/* 06. Tailored Quotation Form */}
        <section id="rac-quote-form" className="scroll-mt-24">
          <QuoteForm
            initialServiceSlug="/services/state-hrd-home-department-attestation"
            title="Confirm Your State HRD / RAC Requirement & Fee Quote"
            subtitle="Mention your issuing state, university name, and destination country so our New Delhi desk confirms whether State HRD is mandatory or Delhi SDM saves weeks."
          />
        </section>

        {/* 07. Independent Consultancy Disclaimer */}
        <DisclaimerBox />
      </div>
    </main>
  );
};
