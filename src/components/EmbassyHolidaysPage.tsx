import React, { useState, useMemo, useEffect } from "react";
import {
  Calendar,
  Clock,
  Landmark,
  AlertTriangle,
  Search,
  MessageCircle,
  ChevronRight,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { EMBASSY_HOLIDAYS_FAQS } from "../data/newPagesFaqData";
import { FAQAccordion } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";
import {
  isBlockedDestinationQuery,
  BLOCKED_DESTINATION_MESSAGE,
} from "../utils/countryRestrictions";

interface EmbassyHolidaysPageProps {
  onNavigate: (path: string) => void;
}

type AuthorityFilter = "all" | "mea" | "gulf" | "schengen";

interface HolidayEntry {
  date: string;
  isoStart: string;
  isoEnd: string;
  day: string;
  occasion: string;
  authorities: AuthorityFilter[];
  impact: string;
}

function getIstTodayIso(): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function diffIsoDays(fromIso: string, toIso: string): number {
  const a = Date.parse(`${fromIso}T00:00:00Z`);
  const b = Date.parse(`${toIso}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.round((b - a) / 86_400_000);
}

const HOLIDAYS_2026: HolidayEntry[] = [
  {
    date: "Jan 01, 2026",
    isoStart: "2026-01-01",
    isoEnd: "2026-01-01",
    day: "Thursday",
    occasion: "New Year's Day",
    authorities: ["gulf", "schengen"],
    impact: "UAE, Saudi, Qatar, Kuwait & European Embassies closed; MEA Patiala House open.",
  },
  {
    date: "Jan 26, 2026",
    isoStart: "2026-01-26",
    isoEnd: "2026-01-26",
    day: "Monday",
    occasion: "Republic Day (India)",
    authorities: ["mea", "gulf", "schengen"],
    impact: "MEA, State HRD, Delhi SDM & all New Delhi Embassies closed.",
  },
  {
    date: "Feb 22, 2026",
    isoStart: "2026-02-22",
    isoEnd: "2026-02-22",
    day: "Sunday",
    occasion: "Saudi Founding Day",
    authorities: ["gulf"],
    impact: "Royal Saudi Embassy New Delhi & Cultural Attaché observe closure (check adjacent working day notice).",
  },
  {
    date: "Feb 25–26, 2026",
    isoStart: "2026-02-25",
    isoEnd: "2026-02-26",
    day: "Wed–Thu",
    occasion: "Kuwait National Day & Liberation Day",
    authorities: ["gulf"],
    impact: "Embassy of Kuwait (New Delhi) closed for attestation & visa stamping.",
  },
  {
    date: "Mar 04, 2026",
    isoStart: "2026-03-04",
    isoEnd: "2026-03-04",
    day: "Wednesday",
    occasion: "Holi (Gazetted Indian Holiday)",
    authorities: ["mea", "gulf", "schengen"],
    impact: "MEA, Delhi SDM, State HRD & most Delhi Embassies closed.",
  },
  {
    date: "Mar 20–21, 2026",
    isoStart: "2026-03-20",
    isoEnd: "2026-03-21",
    day: "Fri–Sat*",
    occasion: "Eid-ul-Fitr (Subject to Moon Sighting)",
    authorities: ["mea", "gulf"],
    impact: "MEA closed (1 day); UAE, Saudi, Qatar, Kuwait & Oman Embassies observe 2–4 days Eid break.",
  },
  {
    date: "Mar 26, 2026",
    isoStart: "2026-03-26",
    isoEnd: "2026-03-26",
    day: "Thursday",
    occasion: "Ram Navami",
    authorities: ["mea"],
    impact: "MEA Patiala House & Indian State HRD/SDM offices closed.",
  },
  {
    date: "Mar 31, 2026",
    isoStart: "2026-03-31",
    isoEnd: "2026-03-31",
    day: "Tuesday",
    occasion: "Mahavir Jayanti",
    authorities: ["mea"],
    impact: "MEA Patiala House, Delhi SDM & Central/State Government offices closed (DoPT Gazetted Holiday).",
  },
  {
    date: "Apr 03, 2026",
    isoStart: "2026-04-03",
    isoEnd: "2026-04-03",
    day: "Friday",
    occasion: "Good Friday",
    authorities: ["mea", "schengen"],
    impact: "MEA & European/Western Embassies closed (Easter Monday Apr 06 also observed by select EU missions).",
  },
  {
    date: "May 01, 2026",
    isoStart: "2026-05-01",
    isoEnd: "2026-05-01",
    day: "Friday",
    occasion: "Labour Day / Buddha Purnima",
    authorities: ["mea", "schengen"],
    impact: "MEA & several European embassies closed.",
  },
  {
    date: "May 27–28, 2026",
    isoStart: "2026-05-27",
    isoEnd: "2026-05-28",
    day: "Wed–Thu*",
    occasion: "Eid-ul-Adha / Bakrid (Subject to Moon Sighting)",
    authorities: ["mea", "gulf"],
    impact: "MEA closed; Gulf Embassies (UAE, Saudi, Qatar, Kuwait) observe multi-day Eid closure.",
  },
  {
    date: "Jun 26, 2026",
    isoStart: "2026-06-26",
    isoEnd: "2026-06-26",
    day: "Friday*",
    occasion: "Muharram (Subject to Moon Sighting)",
    authorities: ["mea", "gulf"],
    impact: "MEA & select Gulf consular desks closed.",
  },
  {
    date: "Aug 15, 2026",
    isoStart: "2026-08-15",
    isoEnd: "2026-08-15",
    day: "Saturday",
    occasion: "Independence Day (India)",
    authorities: ["mea", "gulf", "schengen"],
    impact: "All Indian Government offices & New Delhi foreign missions closed.",
  },
  {
    date: "Aug 26, 2026",
    isoStart: "2026-08-26",
    isoEnd: "2026-08-26",
    day: "Wednesday*",
    occasion: "Milad-un-Nabi / Id-e-Milad (Subject to Moon Sighting)",
    authorities: ["mea", "gulf"],
    impact: "MEA Patiala House & Central Government offices closed (DoPT Gazetted Holiday); select Gulf missions also observe closure.",
  },
  {
    date: "Sep 04, 2026",
    isoStart: "2026-09-04",
    isoEnd: "2026-09-04",
    day: "Friday",
    occasion: "Janmashtami (Vaishnava)",
    authorities: ["mea"],
    impact: "MEA Patiala House, Delhi SDM & Indian State HRD offices closed (DoPT Gazetted Holiday).",
  },
  {
    date: "Sep 23, 2026",
    isoStart: "2026-09-23",
    isoEnd: "2026-09-23",
    day: "Wednesday",
    occasion: "Saudi National Day",
    authorities: ["gulf"],
    impact: "Royal Saudi Embassy & Cultural Attaché (New Delhi) closed.",
  },
  {
    date: "Oct 02, 2026",
    isoStart: "2026-10-02",
    isoEnd: "2026-10-02",
    day: "Friday",
    occasion: "Mahatma Gandhi Jayanti",
    authorities: ["mea", "gulf", "schengen"],
    impact: "MEA, State HRD, SDM & most New Delhi Embassies closed.",
  },
  {
    date: "Oct 20, 2026",
    isoStart: "2026-10-20",
    isoEnd: "2026-10-20",
    day: "Tuesday",
    occasion: "Dussehra (Vijayadashami)",
    authorities: ["mea", "gulf", "schengen"],
    impact: "MEA, Delhi SDM, State HRD & most Delhi Embassies closed.",
  },
  {
    date: "Nov 08–09, 2026",
    isoStart: "2026-11-08",
    isoEnd: "2026-11-09",
    day: "Sun–Mon",
    occasion: "Diwali / Deepavali",
    authorities: ["mea", "gulf", "schengen"],
    impact: "MEA & Indian State offices closed; plan urgent visa filings 1 week ahead.",
  },
  {
    date: "Nov 24, 2026",
    isoStart: "2026-11-24",
    isoEnd: "2026-11-24",
    day: "Tuesday",
    occasion: "Guru Nanak Jayanti",
    authorities: ["mea"],
    impact: "MEA Patiala House & North India State HRD offices closed.",
  },
  {
    date: "Dec 02–03, 2026",
    isoStart: "2026-12-02",
    isoEnd: "2026-12-03",
    day: "Wed–Thu",
    occasion: "UAE National Day (Eid Al Etihad)",
    authorities: ["gulf"],
    impact: "UAE Embassy New Delhi & UAE MOFA offices closed.",
  },
  {
    date: "Dec 18, 2026",
    isoStart: "2026-12-18",
    isoEnd: "2026-12-18",
    day: "Friday",
    occasion: "Qatar National Day",
    authorities: ["gulf"],
    impact: "Embassy of Qatar (New Delhi) closed.",
  },
  {
    date: "Dec 25, 2026",
    isoStart: "2026-12-25",
    isoEnd: "2026-12-25",
    day: "Friday",
    occasion: "Christmas Day",
    authorities: ["mea", "gulf", "schengen"],
    impact: "MEA & Western/European Embassies closed (many EU consulates operate reduced staff Dec 24–Jan 1).",
  },
  {
    date: "Jan 01, 2027",
    isoStart: "2027-01-01",
    isoEnd: "2027-01-01",
    day: "Friday",
    occasion: "New Year's Day (2027)",
    authorities: ["gulf", "schengen"],
    impact: "UAE, Saudi, Qatar, Kuwait & European Embassies closed; MEA Patiala House open with post-holiday backlog.",
  },
  {
    date: "Jan 26, 2027",
    isoStart: "2027-01-26",
    isoEnd: "2027-01-26",
    day: "Tuesday",
    occasion: "Republic Day (India — 2027)",
    authorities: ["mea", "gulf", "schengen"],
    impact: "MEA Patiala House, State HRD, Delhi SDM & all New Delhi Foreign Embassies closed.",
  },
  {
    date: "Feb 22, 2027",
    isoStart: "2027-02-22",
    isoEnd: "2027-02-22",
    day: "Monday",
    occasion: "Saudi Founding Day (2027)",
    authorities: ["gulf"],
    impact: "Royal Saudi Embassy New Delhi & Cultural Attaché observe closure.",
  },
  {
    date: "Feb 25–26, 2027",
    isoStart: "2027-02-25",
    isoEnd: "2027-02-26",
    day: "Thu–Fri",
    occasion: "Kuwait National Day & Liberation Day (2027)",
    authorities: ["gulf"],
    impact: "Embassy of Kuwait (New Delhi) closed for attestation & visa stamping.",
  },
];

const WORKING_HOURS = [
  {
    office: "MEA Patiala House / CPV Division (New Delhi)",
    days: "Monday – Friday",
    weeklyOff: "Saturday & Sunday",
    notes: "Physical Apostille & Normal Attestation routed via MEA outsourced agencies; no direct walk-in submission.",
  },
  {
    office: "UAE Embassy & VFS / Consular Desk (New Delhi)",
    days: "Monday – Friday",
    weeklyOff: "Saturday & Sunday",
    notes: "Observes both Indian Gazetted holidays and UAE National / Islamic holidays.",
  },
  {
    office: "Royal Saudi Embassy & Cultural Attaché (New Delhi)",
    days: "Monday – Friday",
    weeklyOff: "Saturday & Sunday",
    notes: "Strict slot/agency submission windows; multi-day closures during Eid-ul-Fitr & Eid-ul-Adha.",
  },
  {
    office: "Qatar, Kuwait & Oman Embassies (Chanakyapuri)",
    days: "Monday – Friday",
    weeklyOff: "Saturday & Sunday",
    notes: "Morning submission cutoffs (typically 9:30 AM – 12:00 PM); National Days observed strictly. Note: Standard personal/educational documents for Oman use MEA Hague Apostille without Embassy stamping.",
  },
  {
    office: "Fatima Global Attestation Desk (Mayur Vihar Phase 1)",
    days: "Monday – Saturday",
    weeklyOff: "Sunday",
    notes: "9:30 AM – 6:30 PM IST. Saturday intake ensures your file enters the Monday morning MEA/Embassy queue first.",
  },
];

export const EmbassyHolidaysPage: React.FC<EmbassyHolidaysPageProps> = ({
  onNavigate,
}) => {
  const [filter, setFilter] = useState<AuthorityFilter>("all");
  const [query, setQuery] = useState("");
  const [todayIstIso, setTodayIstIso] = useState<string>("");
  const [upcomingOnly, setUpcomingOnly] = useState<boolean>(false);

  useEffect(() => {
    setTodayIstIso(getIstTodayIso());
  }, []);

  const nextUpcomingHoliday = useMemo(() => {
    if (!todayIstIso) return null;
    return (
      HOLIDAYS_2026.find((entry) => entry.isoEnd >= todayIstIso) || null
    );
  }, [todayIstIso]);

  const upcomingCount = useMemo(() => {
    if (!todayIstIso) return 0;
    return HOLIDAYS_2026.filter((entry) => entry.isoEnd >= todayIstIso).length;
  }, [todayIstIso]);

  const filteredHolidays = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOLIDAYS_2026.filter((entry) => {
      const matchesFilter =
        filter === "all" || entry.authorities.includes(filter);
      const matchesUpcoming =
        !upcomingOnly || !todayIstIso || entry.isoEnd >= todayIstIso;
      const matchesQuery =
        !q ||
        entry.occasion.toLowerCase().includes(q) ||
        entry.date.toLowerCase().includes(q) ||
        entry.impact.toLowerCase().includes(q);
      return matchesFilter && matchesUpcoming && matchesQuery;
    });
  }, [filter, query, upcomingOnly, todayIstIso]);

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200 py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span aria-current="page" className="text-[#0A192F] font-semibold shrink-0">
              MEA &amp; Foreign Embassy Holidays (2026)
            </span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-[#0A192F] text-white py-10 sm:py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
              New Delhi Consular Planning Reference · 2026 Schedule
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-tight text-balance">
              MEA &amp; Foreign Embassy Holiday Calendar &amp; Working Hours (2026)
            </h1>
            <p className="text-sm sm:text-lg text-slate-200 leading-relaxed">
              Plan your Apostille, HRD, and Embassy attestation safely around Indian Gazetted holidays, Eid breaks, and foreign National Days in New Delhi so tight visa appointments never get caught off guard.
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Advisory Callout */}
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 sm:p-5 flex items-start gap-3 text-amber-950 text-xs sm:text-sm">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Important Calendar Note:</strong> Islamic holidays (*marked with asterisk) depend on lunar sighting and may shift by ±1 day. Foreign Embassies in Chanakyapuri occasionally announce sudden consular closures—always confirm live cutoff windows with our Delhi desk before booking urgent flight or VFS slots.
          </p>
        </div>

        {/* Working Hours Grid */}
        <section className="space-y-4" aria-labelledby="working-hours-heading">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#0F766E]" aria-hidden="true" />
            <h2
              id="working-hours-heading"
              className="text-xl sm:text-2xl font-extrabold font-display text-[#0A192F]"
            >
              Standard New Delhi Submission &amp; Working Days
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WORKING_HOURS.map((item) => (
              <div
                key={item.office}
                className="bg-white rounded-xl border border-slate-200 p-5 space-y-2"
              >
                <div className="flex items-start gap-2">
                  <Landmark className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                  <h3 className="text-sm font-extrabold font-display text-[#0A192F]">
                    {item.office}
                  </h3>
                </div>
                <p className="text-xs font-bold text-teal-800">
                  Open: {item.days} · Closed: {item.weeklyOff}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.notes}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Filterable 2026 Holiday Table */}
        <section
          aria-labelledby="holiday-table-heading"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-5"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>2026 Consular Closures</span>
              </div>
              <h2
                id="holiday-table-heading"
                className="text-xl sm:text-2xl font-extrabold font-display text-[#0A192F]"
              >
                Filter Holidays by Authority / Mission
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Diwali, Eid, Saudi, UAE..."
                aria-label="Search 2026 MEA and Embassy holidays"
                className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </div>
          </div>

          {nextUpcomingHoliday && (
            <div className="rounded-xl bg-teal-50/80 border border-teal-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                  Next Upcoming Consular Closure (IST)
                </p>
                <p className="text-sm font-extrabold text-[#0A192F]">
                  {nextUpcomingHoliday.date} — {nextUpcomingHoliday.occasion}
                  {(() => {
                    const daysLeft = diffIsoDays(
                      todayIstIso,
                      nextUpcomingHoliday.isoStart
                    );
                    if (daysLeft <= 0) return " (Active Today)";
                    if (daysLeft === 1) return " (Tomorrow)";
                    return ` (in ${daysLeft} days)`;
                  })()}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {nextUpcomingHoliday.impact}
                </p>
              </div>
              <a
                href={getWhatsAppUrl(
                  `Hi Fatima Global Attestation, I saw the upcoming ${nextUpcomingHoliday.occasion} (${nextUpcomingHoliday.date}) closure on your holiday calendar. Please confirm the safest submission cutoff for my documents.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0A192F] hover:bg-slate-800 text-white text-xs font-bold shrink-0 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-teal-300 shrink-0" aria-hidden="true" />
                <span>Confirm Submission Cutoff</span>
              </a>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "all", label: "All Missions & MEA" },
                  { id: "mea", label: "MEA Patiala House (India)" },
                  { id: "gulf", label: "Gulf Embassies (UAE, Saudi, Qatar, Kuwait)" },
                  { id: "schengen", label: "European / Western Embassies" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    filter === tab.id
                      ? "bg-[#0A192F] border-[#0A192F] text-white"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {todayIstIso && upcomingCount > 0 && (
              <button
                type="button"
                onClick={() => setUpcomingOnly((prev) => !prev)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  upcomingOnly
                    ? "bg-[#0F766E] border-[#0F766E] text-white"
                    : "bg-teal-50/70 border-teal-200 text-[#0F766E] hover:bg-teal-100/70"
                }`}
              >
                {upcomingOnly
                  ? `Showing Upcoming Only (${upcomingCount})`
                  : `Filter Upcoming Only (${upcomingCount})`}
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[#0A192F]">
                  <th className="py-3 px-3.5 font-extrabold whitespace-nowrap">Date</th>
                  <th className="py-3 px-3.5 font-extrabold whitespace-nowrap">Day</th>
                  <th className="py-3 px-3.5 font-extrabold">Holiday / Occasion</th>
                  <th className="py-3 px-3.5 font-extrabold">Processing Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredHolidays.map((h) => {
                  const isPast = Boolean(todayIstIso && h.isoEnd < todayIstIso);
                  const isNext = nextUpcomingHoliday?.date === h.date && nextUpcomingHoliday?.occasion === h.occasion;
                  return (
                    <tr
                      key={`${h.date}-${h.occasion}`}
                      className={
                        isNext
                          ? "bg-teal-50/60 hover:bg-teal-50"
                          : isPast
                          ? "opacity-65 hover:opacity-100 hover:bg-slate-50/70 transition-opacity"
                          : "hover:bg-slate-50/70"
                      }
                    >
                      <td className="py-3 px-3.5 font-mono font-bold text-[#0A192F] whitespace-nowrap">
                        <div>{h.date}</div>
                        {todayIstIso && (
                          <span
                            className={`text-[10px] font-sans font-bold uppercase tracking-wider ${
                              isNext
                                ? "text-[#0F766E]"
                                : isPast
                                ? "text-slate-400"
                                : "text-amber-700"
                            }`}
                          >
                            {isNext ? "Next Up" : isPast ? "Passed" : "Upcoming"}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3.5 text-slate-600 whitespace-nowrap">
                        {h.day}
                      </td>
                      <td className="py-3 px-3.5 font-bold text-[#0A192F]">
                        {h.occasion}
                      </td>
                      <td className="py-3 px-3.5 text-slate-600 leading-relaxed">
                        {h.impact}
                      </td>
                    </tr>
                  );
                })}
                {filteredHolidays.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className={`py-8 text-center ${
                        isBlockedDestinationQuery(query)
                          ? "text-red-700 font-semibold"
                          : "text-slate-500"
                      }`}
                    >
                      {isBlockedDestinationQuery(query)
                        ? BLOCKED_DESTINATION_MESSAGE
                        : "No matching holidays found for your search filter."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <a
              href="https://www.mea.gov.in/apostille-menu.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline"
            >
              <span>Official MEA Apostille &amp; Attestation Portal (mea.gov.in)</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={getWhatsAppUrl(
                "Hi Fatima Global Attestation, I checked your 2026 MEA & Embassy Holiday Calendar and have an upcoming deadline. Please confirm the live submission cutoff for my destination country."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-xs sm:text-sm font-extrabold transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Check Live Embassy Cutoff on WhatsApp</span>
            </a>
          </div>
        </section>

        {/* Fast-Track Reminder */}
        <section className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F766E]">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Beat Holiday Queues with Saturday Intake</span>
            </div>
            <p className="text-sm font-bold text-[#0A192F]">
              Our Mayur Vihar Phase 1 desk stays open on Saturdays so your file enters Monday morning&apos;s first MEA/Embassy batch.
            </p>
          </div>
          <a
            href="/book-pickup"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/book-pickup");
            }}
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#0A192F] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
          >
            Schedule Pickup Now
          </a>
        </section>

        <section className="space-y-6" aria-label="MEA and Embassy Holiday FAQs">
          <FAQAccordion
            title="MEA &amp; Embassy Holiday Calendar FAQs"
            subtitle="Answers on Saturday MEA status, Gulf Embassy holiday closures, and planning around Diwali, Eid, and Christmas backlogs."
            items={EMBASSY_HOLIDAYS_FAQS}
          />
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-600">
            <a
              href="/apostille-attestation-cost-calculator"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/apostille-attestation-cost-calculator");
              }}
              className="font-bold text-[#0F766E] hover:underline"
            >
              Estimate Processing Working Days →
            </a>
            <a
              href="/downloads"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/downloads");
              }}
              className="font-bold text-[#0F766E] hover:underline"
            >
              Download Authorization Letter &amp; Packing Slip →
            </a>
            <a
              href="/nri-services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/nri-services");
              }}
              className="font-bold text-[#0F766E] hover:underline"
            >
              NRI Remote Services →
            </a>
          </div>
          <p className="text-xs text-slate-500 text-center">
            Reviewed by <strong className="text-slate-700">{BUSINESS_CONFIG.founderName}</strong> ({BUSINESS_CONFIG.founderTitle}, Mayur Vihar Phase 1, New Delhi) · Last Verified: Dec 2026
          </p>
          <DisclaimerBox />
        </section>
      </main>
    </div>
  );
};

export default EmbassyHolidaysPage;
