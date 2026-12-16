import React, { useMemo, useState } from "react";
import {
  Search,
  X,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import {
  UGC_FAKE_UNIVERSITIES_LIST,
  HRD_ELIGIBILITY_RULES,
  UGC_FAKE_UNIVERSITIES_FAQS,
} from "../data/ugcFakeUniversities";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { ResponsiveComparisonTable } from "./ResponsiveComparisonTable";
import { RequiredDocumentsAndHolidayNotice } from "./RequiredDocumentsAndHolidayNotice";
import { FAQAccordion } from "./FAQAccordion";
import { QuoteForm } from "./QuoteForm";
import { DisclaimerBox } from "./DisclaimerBox";

interface UgcFakeUniversitiesPageProps {
  onNavigate: (path: string) => void;
}

export const UgcFakeUniversitiesPage: React.FC<UgcFakeUniversitiesPageProps> = ({
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState("All States");

  const statesList = useMemo(() => {
    const unique = Array.from(
      new Set(UGC_FAKE_UNIVERSITIES_LIST.map((u) => u.state))
    ).sort();
    return ["All States", ...unique];
  }, []);

  const allStateMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return UGC_FAKE_UNIVERSITIES_LIST;
    return UGC_FAKE_UNIVERSITIES_LIST.filter((entry) =>
      `${entry.name} ${entry.state} ${entry.address}`
        .toLowerCase()
        .includes(q)
    );
  }, [searchQuery]);

  const filteredUniversities = useMemo(() => {
    return allStateMatches.filter((entry) => {
      if (selectedState !== "All States" && entry.state !== selectedState) {
        return false;
      }
      return true;
    });
  }, [allStateMatches, selectedState]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="bg-[#0A192F] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-teal-300">
              <span>UGC Section 22 Verification Reference</span>
              <span aria-hidden="true">·</span>
              <span>32 Unrecognised Institutions Across 12 States</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight font-display leading-tight [text-wrap:balance]">
              UGC Fake Universities List in India &amp; HRD Attestation
              Eligibility Checker
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Check whether an Indian university appears on the official
              University Grants Commission (UGC) Fake Universities list before
              paying for State HRD, MEA Apostille, Saudi Mosadaqa/QVP, WES, or
              Gulf Embassy attestation.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl(
                  `Hello ${BUSINESS_CONFIG.shortName}, I want a free pre-check of my Indian degree/university eligibility for State HRD, MEA Apostille, or Gulf Embassy attestation.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F766E] hover:bg-teal-700 text-white text-sm font-bold transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Free Degree Eligibility Pre-Check</span>
              </a>
              <a
                href="https://www.ugc.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg border border-slate-600 hover:border-slate-400 text-slate-200 hover:text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Official UGC Portal (ugc.gov.in)</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
        {/* Legal Advisory Banner (No thick left border — clean all-around hairline border) */}
        <section className="p-5 sm:p-6 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm sm:text-base">
            <ShieldAlert className="w-5 h-5 shrink-0 text-amber-700" aria-hidden="true" />
            <span>Section 22 of the UGC Act, 1956 — Why Attestation Fails</span>
          </div>
          <p className="text-xs sm:text-sm text-amber-950/90 leading-relaxed">
            Only universities established under a Central, State, or Provincial
            Act—or institutions deemed to be universities under Section 3 of the
            UGC Act—are legally authorized to award degrees in India. Certificates
            from self-styled institutions below are strictly rejected by State
            HRD departments, MEA New Delhi, Saudi Mosadaqa/QVP, Qatar/UAE
            Embassies, and international credential evaluators like WES.
          </p>
        </section>

        {/* Interactive Checker */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display">
                Search UGC Fake Universities List (State-Wise)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Type a university name, city, or state to check against the{" "}
                <strong className="text-[#0A192F] tabular-nums">
                  {UGC_FAKE_UNIVERSITIES_LIST.length}
                </strong>{" "}
                UGC-listed unrecognised institutions.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              Source: Official UGC Registry (ugc.gov.in)
            </span>
          </div>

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
                placeholder="Type your university name or city (e.g. Delhi, Noida, Prayagraj, Kolkata, Bengaluru)..."
                aria-label="Search UGC fake universities list"
                className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E] text-[#0A192F]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear university search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {statesList.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSelectedState(st)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                    selectedState === st
                      ? "bg-[#0A192F] text-white border-[#0A192F]"
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Search Verdict Feedback */}
          {searchQuery.trim().length >= 3 &&
          filteredUniversities.length === 0 &&
          selectedState !== "All States" &&
          allStateMatches.length > 0 ? (
            <div className="p-6 rounded-xl bg-rose-50/90 border border-rose-300 space-y-3">
              <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
                <AlertTriangle className="w-5 h-5 shrink-0 text-rose-700" aria-hidden="true" />
                <span>
                  Warning: {allStateMatches.length} UGC Fake Universit
                  {allStateMatches.length === 1 ? "y" : "ies"} matched &ldquo;
                  {searchQuery.trim()}&rdquo; outside {selectedState}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-rose-950/90 leading-relaxed">
                Your active state filter ({selectedState}) is hiding matching
                unrecognised institution(s) located in{" "}
                <strong>
                  {Array.from(new Set(allStateMatches.map((m) => m.state))).join(
                    ", "
                  )}
                </strong>
                . Switch to All States to inspect the exact match before paying
                for HRD or Embassy attestation.
              </p>
              <button
                type="button"
                onClick={() => setSelectedState("All States")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span>Show Matching Result(s) Across All States</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          ) : searchQuery.trim().length >= 3 && allStateMatches.length === 0 ? (
            <div className="p-6 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-3">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>
                  Not found on the UGC Fake Universities List (&ldquo;{searchQuery.trim()}&rdquo;)
                </span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-950/90 leading-relaxed">
                This name does not match the {UGC_FAKE_UNIVERSITIES_LIST.length}{" "}
                officially declared UGC fake universities. As a final
                precaution, confirm your institution&apos;s Section 2(f)/Section
                3 recognition and UGC-DEB distance status (if applicable) on{" "}
                <a
                  href="https://www.ugc.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline"
                >
                  ugc.gov.in
                </a>{" "}
                or share a photo on WhatsApp for a free HRD route verification.
              </p>
              <a
                href={getWhatsAppUrl(
                  `Hello ${BUSINESS_CONFIG.shortName}, I checked "${searchQuery.trim()}" on your UGC Fake Universities Checker (not listed). Please confirm State HRD / SDM / MEA Apostille eligibility for my degree.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F766E] hover:bg-teal-700 text-white text-xs font-bold transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                <span>Verify &ldquo;{searchQuery.trim()}&rdquo; Route on WhatsApp</span>
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredUniversities.map((uni, index) => (
                <article
                  key={uni.id}
                  className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-rose-700">
                      {uni.state} · Unrecognised (UGC Sec. 22)
                    </span>
                    <span className="tabular-nums font-mono text-[11px] text-slate-400">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0A192F] leading-snug">
                    {uni.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {uni.address}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* HRD & Embassy Eligibility Matrix */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display">
              Degree Type vs. HRD, MEA Apostille &amp; Gulf Embassy Acceptance
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Not every HRD rejection means a fake university — distance mode,
              autonomous diplomas, and state-specific registrar rules follow
              strict verification criteria.
            </p>
          </div>
          <ResponsiveComparisonTable
            caption="Degree Type HRD and Embassy Eligibility Matrix"
            columns={[
              { header: "Institution / Degree Category" },
              { header: "State HRD Eligibility" },
              { header: "MEA Apostille Status" },
              { header: "Gulf Embassy & Employer Rule" },
            ]}
            rows={HRD_ELIGIBILITY_RULES.map((r, idx) => ({
              id: `hrd-rule-${idx}`,
              title: r.category,
              mobileSummary: r.hrdEligible,
              cells: [
                { content: r.hrdEligible },
                { content: r.meaApostille },
                { content: r.gulfNote },
              ],
            }))}
          />
        </section>

        {/* Practical Verification Checklist */}
        <section className="p-5 sm:p-6 rounded-xl bg-white border border-slate-200 space-y-4">
          <div className="flex items-center gap-2 text-[#0A192F]">
            <AlertTriangle className="w-5 h-5 text-[#0F766E] shrink-0" aria-hidden="true" />
            <h2 className="text-lg sm:text-xl font-extrabold font-display">
              4 Checks Before Paying Any Agent for Degree Attestation
            </h2>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700">
            <li className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1">
              <strong className="text-[#0A192F] block">
                01. Verify UGC / AICTE / State Board Listing
              </strong>
              <span>
                Confirm your university appears under UGC Central, State,
                Private, or Deemed lists on ugc.gov.in for the exact years you
                studied.
              </span>
            </li>
            <li className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1">
              <strong className="text-[#0A192F] block">
                02. Check Regular vs. Distance Mode Rules
              </strong>
              <span>
                Qatar and Saudi employment visas routinely demand regular
                full-time mode plus a college bona fide letter; confirm before
                starting HRD.
              </span>
            </li>
            <li className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1">
              <strong className="text-[#0A192F] block">
                03. Check Issuing State HRD vs. Delhi SDM
              </strong>
              <span>
                Many European &amp; UAE routes accept faster Delhi SDM + MEA,
                while Qatar, Saudi Mosadaqa/QVP, and Italian DOV require State
                HRD.
              </span>
            </li>
            <li className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1">
              <strong className="text-[#0A192F] block">
                04. Never Pay for "Guaranteed Fake-University Stamping"
              </strong>
              <span>
                Any agent promising to clear a UGC-blacklisted certificate is
                selling counterfeit stamps that fail online MEA QR &amp; embassy
                checks.
              </span>
            </li>
          </ol>
          <div className="pt-2 flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
            <a
              href="/guides/state-rac-hrd-directory"
              onClick={(e) => handleLink(e, "/guides/state-rac-hrd-directory")}
              className="inline-flex items-center gap-1 text-[#0F766E] hover:underline"
            >
              <span>Check State-Wise HRD Authorities</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <a
              href="/services/degree-certificate-apostille"
              onClick={(e) =>
                handleLink(e, "/services/degree-certificate-apostille")
              }
              className="inline-flex items-center gap-1 text-[#0F766E] hover:underline"
            >
              <span>Degree Certificate Apostille &amp; HRD Guide</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        <RequiredDocumentsAndHolidayNotice
          variant="educational"
          onNavigate={onNavigate}
          contextLabel="Degree Verification, State HRD & MEA Attestation"
        />

        {/* FAQs */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display">
            UGC Recognition &amp; HRD Attestation — FAQs
          </h2>
          <FAQAccordion
            items={UGC_FAKE_UNIVERSITIES_FAQS.map((f) => ({
              question: f.question,
              answer: f.answer,
            }))}
          />
        </section>

        <QuoteForm />
        <DisclaimerBox />
      </div>
    </div>
  );
};
