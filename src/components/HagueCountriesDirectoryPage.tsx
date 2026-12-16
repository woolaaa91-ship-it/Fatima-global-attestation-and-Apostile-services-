import React, { useMemo, useState } from "react";
import {
  Search,
  X,
  Globe2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Building2,
} from "lucide-react";
import {
  HAGUE_COUNTRIES_DIRECTORY,
  HAGUE_COUNTRIES_FAQS,
  type CountryRegion,
  type TreatyStatus,
} from "../data/hagueCountriesDirectory";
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

interface HagueCountriesDirectoryPageProps {
  onNavigate: (path: string) => void;
}

type StatusFilter = "all" | TreatyStatus;

const REGION_FILTERS: ReadonlyArray<"All" | CountryRegion> = [
  "All",
  "Europe",
  "Middle East & GCC",
  "Asia-Pacific",
  "North & South America",
  "Africa",
];

export const HagueCountriesDirectoryPage: React.FC<
  HagueCountriesDirectoryPageProps
> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [regionFilter, setRegionFilter] = useState<"All" | CountryRegion>(
    "All"
  );
  const [expandedCountry, setExpandedCountry] = useState<string | null>(
    "United Arab Emirates (UAE)"
  );

  const stats = useMemo(() => {
    const hagueCount = HAGUE_COUNTRIES_DIRECTORY.filter(
      (c) => c.status === "hague-apostille"
    ).length;
    const nonHagueCount = HAGUE_COUNTRIES_DIRECTORY.filter(
      (c) => c.status === "embassy-mofa"
    ).length;
    const specialCount = HAGUE_COUNTRIES_DIRECTORY.filter(
      (c) => c.status === "hague-special-note"
    ).length;
    return {
      total: HAGUE_COUNTRIES_DIRECTORY.length,
      hagueCount,
      nonHagueCount,
      specialCount,
    };
  }, []);

  const matchesCountryQuery = (
    entry: (typeof HAGUE_COUNTRIES_DIRECTORY)[number],
    q: string
  ) => {
    if (!q) return true;
    return `${entry.name} ${entry.region} ${entry.pathwayLabel} ${entry.effectiveNote} ${entry.practicalIndiaRule}`
      .toLowerCase()
      .includes(q);
  };

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HAGUE_COUNTRIES_DIRECTORY.filter((entry) => {
      if (statusFilter !== "all" && entry.status !== statusFilter) {
        return false;
      }
      if (regionFilter !== "All" && entry.region !== regionFilter) {
        return false;
      }
      return matchesCountryQuery(entry, q);
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [searchQuery, statusFilter, regionFilter]);

  const matchesOutsideFilters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (
      !q ||
      filteredCountries.length > 0 ||
      (statusFilter === "all" && regionFilter === "All")
    ) {
      return [];
    }
    return HAGUE_COUNTRIES_DIRECTORY.filter((entry) =>
      matchesCountryQuery(entry, q)
    );
  }, [searchQuery, statusFilter, regionFilter, filteredCountries.length]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#0A192F] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-teal-300">
              <span>1961 Hague Convention Reference</span>
              <span aria-hidden="true">·</span>
              <span>Updated Dec 2026 (Includes Vietnam, Algeria, Canada, Saudi, Bangladesh &amp; China Art. 12 Rule)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight font-display leading-tight [text-wrap:balance]">
              Hague Apostille Countries List vs. Non-Hague Embassy Countries
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Instantly check whether your destination country accepts an Indian
              Ministry of External Affairs (MEA) QR Apostille sticker or
              requires full Embassy &amp; MOFA legalization — updated with
              recent Hague accessions including Vietnam (Sep 2026), Algeria (Jul
              2026), Bangladesh (2025), Canada (2024), and Thailand (effective
              Feb 28, 2027), plus HCCH Article 12 objection rules for Mainland
              China and Germany.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl(
                  `Hello ${BUSINESS_CONFIG.shortName}, please confirm whether my destination country requires MEA Apostille or Embassy + MOFA attestation.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0F766E] hover:bg-teal-700 text-white text-sm font-bold text-center leading-snug whitespace-normal sm:whitespace-nowrap transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Verify My Country Route on WhatsApp</span>
              </a>
              <a
                href="/services/apostille"
                onClick={(e) => handleLink(e, "/services/apostille")}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg border border-slate-600 hover:border-slate-400 text-slate-200 hover:text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>MEA Apostille Process</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
        {/* Key Rule Summary Strip */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 text-[#0F766E] font-bold text-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Hague Apostille Countries</span>
            </div>
            <p className="text-2xl font-extrabold text-[#0A192F] font-display tabular-nums">
              {stats.hagueCount} Listed
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              State HRD/SDM &rarr; MEA QR Apostille. No Embassy stamping needed
              (e.g., USA, UK, Canada, Italy, France, Oman, Bahrain, Vietnam,
              Australia).
            </p>
          </div>
          <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
              <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Non-Hague Embassy Countries</span>
            </div>
            <p className="text-2xl font-extrabold text-[#0A192F] font-display tabular-nums">
              {stats.nonHagueCount} Listed
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              State HRD/SDM &rarr; MEA Normal Attestation &rarr; Destination
              Embassy &rarr; MOFA (e.g., UAE, Qatar, Kuwait, Malaysia, Thailand,
              Egypt, Taiwan).
            </p>
          </div>
          <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-700 font-bold text-sm">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Special Bilateral &amp; Art. 12 Rules ({stats.specialCount})</span>
            </div>
            <p className="text-sm font-bold text-[#0A192F] pt-1">
              Mainland China, Germany &amp; Bangladesh
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              HCCH Article 12 objections (Mainland China &amp; Germany do not
              accept Indian MEA Apostille) plus Bangladesh new-member checks.
              Saudi Arabia is listed under Embassy + MOFA for practical visa
              filings.
            </p>
          </div>
        </section>

        {/* Interactive Search & Filter Directory */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display">
                Search Destination Country (A–Z)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Showing{" "}
                <strong className="text-[#0A192F] tabular-nums">
                  {filteredCountries.length}
                </strong>{" "}
                of {stats.total} major Indian immigration, study, and trade
                destinations.
              </p>
            </div>
            <a
              href="https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] hover:underline whitespace-nowrap"
            >
              <span>Official HCCH Hague Status Table</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Filter Controls */}
          <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 space-y-4">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search country (e.g. UAE, Canada, Saudi Arabia, Italy, Qatar, China, Kuwait)..."
                aria-label="Search destination country"
                className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E] text-[#0A192F]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Treaty Status Segmented Control */}
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
                role="tablist"
                aria-label="Filter by treaty status"
              >
                {(
                  [
                    { id: "all", label: "All Countries" },
                    { id: "hague-apostille", label: "Hague Apostille" },
                    { id: "embassy-mofa", label: "Non-Hague (Embassy)" },
                    { id: "hague-special-note", label: "Special Nuance" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={statusFilter === tab.id}
                    onClick={() => setStatusFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      statusFilter === tab.id
                        ? "bg-white text-[#0A192F] shadow-2xs"
                        : "text-slate-600 hover:text-[#0A192F]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Region Filter */}
              <div className="flex flex-wrap items-center gap-1.5">
                {REGION_FILTERS.map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setRegionFilter(region)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                      regionFilter === region
                        ? "bg-[#0A192F] text-white border-[#0A192F]"
                        : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results — Zero-Slide Mobile Accordion + Clean Desktop Table */}
          {isBlockedDestinationQuery(searchQuery) ? (
            <div
              role="alert"
              className="p-8 rounded-xl bg-red-50/70 border border-red-200 text-center space-y-2"
            >
              <AlertTriangle
                className="w-8 h-8 text-red-600 mx-auto"
                aria-hidden="true"
              />
              <p className="text-sm font-bold text-red-900">
                {BLOCKED_DESTINATION_MESSAGE}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("all");
                  setRegionFilter("All");
                }}
                className="mt-2 px-4 py-2 text-xs font-bold rounded-lg bg-[#0A192F] text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          ) : filteredCountries.length === 0 && matchesOutsideFilters.length > 0 ? (
            <div className="p-8 rounded-xl bg-amber-50/70 border border-amber-200 text-center space-y-2.5">
              <AlertTriangle
                className="w-7 h-7 text-amber-600 mx-auto"
                aria-hidden="true"
              />
              <p className="text-sm font-bold text-[#0A192F]">
                &ldquo;{searchQuery.trim()}&rdquo; matched{" "}
                {matchesOutsideFilters.length}{" "}
                {matchesOutsideFilters.length === 1 ? "country" : "countries"}{" "}
                under a different treaty status or region filter.
              </p>
              <p className="text-xs text-slate-600 max-w-lg mx-auto">
                Found:{" "}
                <strong className="text-[#0A192F]">
                  {matchesOutsideFilters
                    .slice(0, 3)
                    .map((m) => `${m.name} (${m.pathwayLabel})`)
                    .join(" · ")}
                </strong>
                . Clear active tab filters to view full legalization rules.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter("all");
                  setRegionFilter("All");
                }}
                className="mt-1 px-4 py-2 text-xs font-bold rounded-lg bg-[#0A192F] text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Show Matching{" "}
                {matchesOutsideFilters.length === 1 ? "Country" : "Countries"}
              </button>
            </div>
          ) : filteredCountries.length === 0 ? (
            <div className="p-8 rounded-xl bg-white border border-slate-200 text-center space-y-2.5">
              <Globe2
                className="w-8 h-8 text-slate-400 mx-auto"
                aria-hidden="true"
              />
              <p className="text-sm font-bold text-[#0A192F]">
                No country matched &ldquo;{searchQuery.trim()}&rdquo;
              </p>
              <p className="text-xs text-slate-600">
                Try searching by country name or clear your filters, or ask our
                New Delhi desk directly on WhatsApp for any unlisted territory.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setStatusFilter("all");
                    setRegionFilter("All");
                  }}
                  className="px-4 py-2 text-xs font-bold rounded-lg bg-white border border-slate-300 text-[#0A192F] hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
                <a
                  href={getWhatsAppUrl(
                    `Hello ${BUSINESS_CONFIG.shortName}, please confirm whether ${searchQuery.trim() || "my destination country"} requires Indian MEA Apostille or Embassy Legalization.`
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
          ) : (
            <>
              {/* Mobile Compact Expandable List (Zero Slide) */}
              <div className="md:hidden rounded-xl border border-slate-200 bg-white overflow-hidden divide-y divide-slate-200">
                <div className="px-4 py-2.5 bg-[#0A192F] text-white flex items-center justify-between">
                  <span className="text-xs font-bold">
                    Destination Country ({filteredCountries.length})
                  </span>
                  <span className="text-[11px] text-teal-200">
                    Tap country to view rule
                  </span>
                </div>
                {filteredCountries.map((entry) => {
                  const isOpen = expandedCountry === entry.name;
                  return (
                    <div key={entry.name} className="bg-white">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setExpandedCountry(isOpen ? null : entry.name)
                        }
                        className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#0A192F] leading-snug">
                            {entry.name}
                          </p>
                          <p
                            className={`text-xs font-semibold mt-0.5 ${
                              entry.status === "embassy-mofa"
                                ? "text-indigo-700"
                                : entry.status === "hague-special-note"
                                ? "text-amber-700"
                                : "text-[#0F766E]"
                            }`}
                          >
                            {entry.pathwayLabel} · {entry.region}
                          </p>
                        </div>
                        {isOpen ? (
                          <ChevronUp
                            className="w-4 h-4 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronDown
                            className="w-4 h-4 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50/70 space-y-2.5 text-xs">
                          <div>
                            <span className="block font-bold text-slate-500">
                              Treaty Status
                            </span>
                            <span className="font-semibold text-[#0A192F]">
                              {entry.effectiveNote}
                            </span>
                          </div>
                          <div>
                            <span className="block font-bold text-slate-500">
                              Practical Legalization Rule from India
                            </span>
                            <p className="text-slate-700 leading-relaxed mt-0.5">
                              {entry.practicalIndiaRule}
                            </p>
                          </div>
                          {entry.countryGuidePath && (
                            <a
                              href={entry.countryGuidePath}
                              onClick={(e) =>
                                handleLink(e, entry.countryGuidePath!)
                              }
                              className="inline-flex items-center gap-1 font-bold text-[#0F766E] hover:underline pt-1"
                            >
                              <span>Open Detailed {entry.name} Guide</span>
                              <ArrowRight
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Desktop Semantic Table */}
              <div className="hidden md:block rounded-xl border border-slate-200 bg-white overflow-hidden">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-[#0A192F] text-white">
                    <tr>
                      <th className="py-3.5 px-4 font-bold w-[22%]">
                        Country &amp; Region
                      </th>
                      <th className="py-3.5 px-4 font-bold w-[24%]">
                        Required Pathway &amp; Treaty Status
                      </th>
                      <th className="py-3.5 px-4 font-bold">
                        Practical Legalization Rule from India
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredCountries.map((entry, idx) => (
                      <tr
                        key={entry.name}
                        className={
                          idx % 2 === 1 ? "bg-slate-50/60" : "bg-white"
                        }
                      >
                        <td className="py-3.5 px-4 align-top">
                          <div className="font-bold text-[#0A192F]">
                            {entry.name}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {entry.region}
                          </div>
                          {entry.countryGuidePath && (
                            <a
                              href={entry.countryGuidePath}
                              onClick={(e) =>
                                handleLink(e, entry.countryGuidePath!)
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline mt-1.5"
                            >
                              <span>Country Guide</span>
                              <ArrowRight
                                className="w-3 h-3"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </td>
                        <td className="py-3.5 px-4 align-top">
                          <div
                            className={`text-xs font-bold ${
                              entry.status === "embassy-mofa"
                                ? "text-indigo-700"
                                : entry.status === "hague-special-note"
                                ? "text-amber-700"
                                : "text-[#0F766E]"
                            }`}
                          >
                            {entry.pathwayLabel}
                          </div>
                          <div className="text-xs text-slate-500 mt-1 tabular-nums">
                            {entry.effectiveNote}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 align-top text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                          {entry.practicalIndiaRule}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>

        {/* Cross-Links */}
        <section className="p-5 sm:p-6 rounded-xl bg-white border border-slate-200 space-y-3">
          <h2 className="text-lg font-extrabold text-[#0A192F] font-display">
            Related Legalization &amp; Verification Directories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
            <a
              href="/guides/state-rac-hrd-directory"
              onClick={(e) => handleLink(e, "/guides/state-rac-hrd-directory")}
              className="p-3.5 rounded-lg border border-slate-200 hover:border-[#0F766E] transition-colors flex items-center justify-between gap-2 font-semibold text-[#0A192F]"
            >
              <span>India 22-State RAC &amp; HRD Directory</span>
              <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0" />
            </a>
            <a
              href="/guides/ugc-fake-universities-hrd-attestation-india"
              onClick={(e) =>
                handleLink(
                  e,
                  "/guides/ugc-fake-universities-hrd-attestation-india"
                )
              }
              className="p-3.5 rounded-lg border border-slate-200 hover:border-[#0F766E] transition-colors flex items-center justify-between gap-2 font-semibold text-[#0A192F]"
            >
              <span>UGC Fake Universities &amp; HRD Eligibility</span>
              <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0" />
            </a>
            <a
              href="/guides/gulf-pcc-and-kuwait-visa-stamping-india"
              onClick={(e) =>
                handleLink(e, "/guides/gulf-pcc-and-kuwait-visa-stamping-india")
              }
              className="p-3.5 rounded-lg border border-slate-200 hover:border-[#0F766E] transition-colors flex items-center justify-between gap-2 font-semibold text-[#0A192F]"
            >
              <span>Gulf PCC &amp; Kuwait Visa Stamping</span>
              <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0" />
            </a>
          </div>
        </section>

        <RequiredDocumentsAndHolidayNotice
          variant="country"
          onNavigate={onNavigate}
          contextLabel="Hague Apostille & Non-Hague Embassy Legalization"
        />

        {/* FAQs */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display">
            Hague Convention vs. Embassy Attestation — FAQs
          </h2>
          <FAQAccordion
            items={HAGUE_COUNTRIES_FAQS.map((f) => ({
              question: f.question,
              answer: f.answer,
            }))}
          />
        </section>

        {/* Quote Form & Disclaimer */}
        <QuoteForm />
        <DisclaimerBox />
      </div>
    </div>
  );
};
