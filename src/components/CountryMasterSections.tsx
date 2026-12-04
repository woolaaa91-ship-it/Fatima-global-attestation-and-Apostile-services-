import React from "react";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  GraduationCap,
  IndianRupee,
  Languages,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TableProperties,
  Users,
  Briefcase,
} from "lucide-react";
import type { CountryMasterProfile } from "../data/countryMasterProfiles";
import { getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { PeaceOfMindPromise, StoryQuote } from "./StoryQuote";

interface CountryMasterWarningCardProps {
  profile: CountryMasterProfile;
}

/**
 * 1. Unique Country Warning / Expert Note (rendered below Hero when the country
 * does not already display a dedicated Hero importantLegalNotice card).
 */
export const CountryMasterWarningCard: React.FC<
  CountryMasterWarningCardProps
> = ({ profile }) => {
  const { warning } = profile;
  const isAmber = warning.tone === "amber";

  return (
    <section
      aria-label={warning.heading}
      className={`rounded-2xl border p-4 sm:p-5 shadow-2xs space-y-2.5 ${
        isAmber
          ? "bg-amber-50 border-amber-300 text-amber-950"
          : "bg-teal-50/75 border-teal-200 text-[#0A192F]"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`p-2 rounded-xl border shrink-0 mt-0.5 ${
            isAmber
              ? "bg-amber-100 border-amber-300 text-amber-800"
              : "bg-teal-100 border-teal-200 text-[#0F766E]"
          }`}
        >
          {isAmber ? (
            <AlertTriangle className="w-5 h-5" />
          ) : (
            <Compass className="w-5 h-5" />
          )}
        </div>
        <div className="space-y-1 min-w-0 flex-1">
          <span
            className={`inline-block text-[11px] font-bold uppercase tracking-wider ${
              isAmber ? "text-amber-900" : "text-[#0F766E]"
            }`}
          >
            {warning.badge}
          </span>
          <h2 className="text-base sm:text-lg font-extrabold font-serif leading-snug">
            {warning.heading}
          </h2>
          <p
            className={`text-xs sm:text-sm leading-relaxed ${
              isAmber ? "text-amber-950/90" : "text-slate-700"
            }`}
          >
            {warning.text}
          </p>
        </div>
      </div>

      <div
        className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed font-medium border ${
          isAmber
            ? "bg-amber-100/80 border-amber-300 text-amber-950"
            : "bg-white/90 border-teal-200/80 text-slate-700"
        }`}
      >
        <strong>Senior Desk Tip:</strong> {warning.tip}
      </div>
    </section>
  );
};

interface CountryQuickFactTableProps {
  countryName: string;
  countryShortName: string;
  profile: CountryMasterProfile;
}

/**
 * 1B. Verified Quick Fact Table (Hague Status, MEA Apostille Validity, Embassy Need,
 * Pre-Verification, Official Government Fees & Realistic Timeline) for Featured Snippets & AI Citations.
 */
export const CountryQuickFactTable: React.FC<CountryQuickFactTableProps> = ({
  countryName,
  countryShortName,
  profile,
}) => {
  const { quickFacts } = profile;
  const isAccepted = quickFacts.meaApostilleStatus === "accepted";

  const rows: Array<{
    label: string;
    value: string;
    highlight?: "accepted" | "rejected";
  }> = [
    {
      label: "1961 Hague Convention Member",
      value: quickFacts.hagueMember,
    },
    {
      label: "Indian MEA Apostille Accepted?",
      value: quickFacts.meaApostilleAccepted,
      highlight: isAccepted ? "accepted" : "rejected",
    },
    {
      label: "Embassy Legalization Required?",
      value: quickFacts.embassyRequired,
    },
    {
      label: "Mandatory Pre-Verification",
      value: quickFacts.mandatoryPreVerification,
    },
    {
      label: "Official Government / Body Fees",
      value: quickFacts.officialFeeSummary,
    },
    {
      label: "Realistic Processing Timeline",
      value: quickFacts.realisticTimeline,
    },
  ];

  return (
    <section
      aria-label={`Verified Quick Facts for ${countryName} Attestation`}
      className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden"
    >
      <div className="bg-[#0A192F] text-white px-4 py-3.5 sm:px-6 sm:py-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-400/40 text-teal-300 flex items-center justify-center shrink-0">
            <TableProperties className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-teal-300 block">
              Fact-Checked Compliance Summary
            </span>
            <h2 className="text-sm sm:text-base font-extrabold text-white font-serif leading-snug">
              {countryShortName} Attestation Quick Facts &amp; Official Fees
            </h2>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 text-[11px] font-bold shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
          <span>Verified: {quickFacts.verifiedDate}</span>
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <caption className="sr-only">
            Verified document attestation and apostille quick facts for {countryName} from India
          </caption>
          <tbody className="divide-y divide-slate-200/80 text-xs sm:text-[13px]">
            {rows.map((row) => (
              <tr
                key={row.label}
                className="flex flex-col sm:table-row odd:bg-white even:bg-slate-50/70"
              >
                <th
                  scope="row"
                  className="px-4 pt-2.5 pb-0.5 sm:py-3 sm:px-6 font-bold text-[#0A192F] sm:w-[34%] align-top"
                >
                  {row.label}
                </th>
                <td className="px-4 pb-2.5 pt-0.5 sm:py-3 sm:px-6 text-slate-700 leading-relaxed align-top">
                  {row.highlight ? (
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-extrabold border ${
                        row.highlight === "accepted"
                          ? "bg-teal-50 text-[#0F766E] border-teal-200"
                          : "bg-amber-50 text-amber-900 border-amber-300"
                      }`}
                    >
                      {row.highlight === "accepted" ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{row.value}</span>
                    </span>
                  ) : (
                    <span className="font-medium text-slate-800">{row.value}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

interface CountryOnlineVerificationBoxProps {
  countryShortName: string;
  profile: CountryMasterProfile;
  onNavigate?: (path: string) => void;
}

/**
 * 6B. Official Online Verification Box (Links directly to e-Sanad, MEA India, HCCH,
 * and Destination MOFA / Evaluation Portals for instant applicant & AI verification).
 */
export const CountryOnlineVerificationBox: React.FC<
  CountryOnlineVerificationBoxProps
> = ({ countryShortName, profile, onNavigate }) => {
  const { verificationBox } = profile;

  return (
    <section
      aria-label={verificationBox.heading}
      className="bg-white rounded-2xl border-2 border-[#0F766E]/30 px-4 py-4 sm:px-6 sm:py-5 space-y-4 shadow-2xs"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#0A192F] text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="space-y-1 min-w-0 flex-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
            Official Government Verification Portals • {countryShortName}
          </span>
          <h2 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-serif leading-snug">
            {verificationBox.heading}
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {verificationBox.summary}
          </p>
        </div>
      </div>

      {/* Step-by-step verification checklist */}
      <ol className="space-y-2 rounded-xl bg-slate-50 border border-slate-200/90 p-3.5 sm:p-4">
        {verificationBox.howToVerifySteps.map((stepText, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed"
          >
            <span className="w-5 h-5 rounded-full bg-[#0F766E] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
              {idx + 1}
            </span>
            <span>{stepText}</span>
          </li>
        ))}
      </ol>

      {/* Direct Official & Guide Portal Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {verificationBox.links.map((link) => {
          if (link.isInternal) {
            return (
              <a
                key={link.url}
                href={link.url}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(link.url);
                  }
                }}
                className="group rounded-xl bg-teal-50/70 hover:bg-teal-100/70 border border-teal-200 hover:border-[#0F766E] p-3.5 transition-colors flex items-start justify-between gap-2.5"
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#0F766E] block">
                    {link.authority}
                  </span>
                  <span className="text-xs sm:text-[13px] font-extrabold text-[#0A192F] group-hover:text-[#0F766E] block leading-snug">
                    {link.label}
                  </span>
                  <span className="text-[11.5px] text-slate-600 block leading-snug">
                    {link.description}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" />
              </a>
            );
          }

          return (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl bg-slate-50 hover:bg-[#0A192F] border border-slate-200 hover:border-[#0A192F] p-3.5 transition-colors flex items-start justify-between gap-2.5"
            >
              <div className="min-w-0 flex-1 space-y-0.5">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#0F766E] group-hover:text-teal-300 block">
                  {link.authority}
                </span>
                <span className="text-xs sm:text-[13px] font-extrabold text-[#0A192F] group-hover:text-white block leading-snug">
                  {link.label}
                </span>
                <span className="text-[11.5px] text-slate-600 group-hover:text-slate-300 block leading-snug">
                  {link.description}
                </span>
              </div>
              <ExternalLink className="w-4 h-4 text-[#0F766E] group-hover:text-teal-300 shrink-0 mt-1" />
            </a>
          );
        })}
      </div>
    </section>
  );
};

interface CountryVisaPurposeLinksProps {
  countryShortName: string;
  profile: CountryMasterProfile;
  onNavigate?: (path: string) => void;
}

/**
 * 2. Visa-Specific Quick Links ("Select Your Visa Purpose for [Country]")
 */
export const CountryVisaPurposeLinks: React.FC<
  CountryVisaPurposeLinksProps
> = ({ countryShortName, profile, onNavigate }) => {
  const getIcon = (category: string) => {
    if (category === "Study Visa") return GraduationCap;
    if (category === "Work Visa") return Briefcase;
    return Users;
  };

  return (
    <section
      aria-label={`Select Your Visa Purpose for ${countryShortName}`}
      className="bg-white rounded-2xl border border-slate-200 px-4 py-4 sm:px-6 sm:py-5 space-y-3 shadow-2xs"
    >
      <div className="space-y-0.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
          Quick Visa Checklist Navigation
        </span>
        <h2 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-serif">
          Select Your Visa Purpose for {countryShortName}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {profile.visaLinks.map((item) => {
          const IconComp = getIcon(item.visaCategory);
          return (
            <a
              key={item.visaCategory}
              href={item.href}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(item.href);
                }
              }}
              className="group rounded-xl bg-slate-50 hover:bg-teal-50/80 border border-slate-200 hover:border-teal-300 p-3.5 transition-all flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#0A192F] text-teal-300 flex items-center justify-center shrink-0">
                  <IconComp className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F766E] bg-white px-2 py-0.5 rounded border border-teal-200">
                  {item.badge}
                </span>
              </div>
              <div>
                <span className="text-sm font-extrabold text-[#0A192F] group-hover:text-[#0F766E] flex items-center justify-between gap-1">
                  <span>{item.visaCategory}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </span>
                <span className="text-[11.5px] text-slate-600 block mt-0.5 leading-snug">
                  {item.subtitle}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};

interface CountryRecentActivityCardProps {
  profile: CountryMasterProfile;
}

/**
 * 3. Subtle Anonymized Recent Activity Card from our Delhi Desk
 */
export const CountryRecentActivityCard: React.FC<
  CountryRecentActivityCardProps
> = ({ profile }) => {
  const { recentActivity } = profile;
  return (
    <div className="rounded-xl bg-[#0A192F] text-white border border-slate-800 px-4 py-3 sm:px-5 sm:py-3.5 flex items-start gap-3 shadow-2xs">
      <div className="w-7 h-7 rounded-lg bg-teal-500/20 border border-teal-400/40 text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
        <Sparkles className="w-3.5 h-3.5" />
      </div>
      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-teal-300">
            Recently Processed • Delhi Desk
          </span>
          <span className="text-[10.5px] text-slate-400">
            (Anonymized Case Record)
          </span>
        </div>
        <p className="text-xs sm:text-[13px] text-slate-100 leading-relaxed">
          <strong className="text-white">{recentActivity.documentType}</strong> for{" "}
          <strong className="text-amber-300">{recentActivity.visaType}</strong>{" "}
          <span className="text-slate-300">
            (Route: {recentActivity.routeSummary}). {recentActivity.note}
          </span>
        </p>
      </div>
    </div>
  );
};

interface CountryAuthorityGridProps {
  countryShortName: string;
  profile: CountryMasterProfile;
}

/**
 * 4 & 5. Side-by-side Authority Cards:
 * - Why Documents Get Rejected (Psychology & Pre-Check Trust)
 * - Destination Embassy / High Commission & Authority Details
 */
export const CountryAuthorityGrid: React.FC<CountryAuthorityGridProps> = ({
  countryShortName,
  profile,
}) => {
  const { rejectionReasons, embassyInfo } = profile;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Why Documents Get Rejected */}
      <section
        aria-label={`Why Documents Get Rejected for ${countryShortName}`}
        className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3 shadow-2xs flex flex-col justify-between"
      >
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-rose-700 block">
                Avoid Costly Delays
              </span>
              <h2 className="text-sm sm:text-base font-extrabold text-[#0A192F] font-serif leading-snug">
                Why Documents Get Rejected for {countryShortName}
              </h2>
            </div>
          </div>

          <ul className="space-y-2.5">
            {rejectionReasons.items.map((item, idx) => (
              <li
                key={idx}
                className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 space-y-1"
              >
                <p className="text-xs font-extrabold text-[#0A192F] leading-snug">
                  • {item.reason}
                </p>
                <p className="text-[11.5px] text-slate-600 leading-relaxed">
                  <strong className="text-[#0F766E]">How we prevent it:</strong>{" "}
                  {item.howWePrevent}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-[11.5px] font-semibold text-[#0F766E] bg-teal-50/70 border border-teal-200/80 rounded-xl px-3 py-2 flex items-start gap-2">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{rejectionReasons.subtext}</span>
        </p>
      </section>

      {/* Embassy / Authority Info Card */}
      <section
        aria-label={`${countryShortName} Embassy & Authority Details`}
        className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3 shadow-2xs flex flex-col justify-between"
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#0A192F] text-amber-300 flex items-center justify-center shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#0F766E] block">
                Diplomatic &amp; Authority Reference
              </span>
              <h2 className="text-sm sm:text-base font-extrabold text-[#0A192F] font-serif leading-snug">
                Embassy / Authority Details ({countryShortName})
              </h2>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 space-y-1">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 block">
                Embassy / High Commission in New Delhi
              </span>
              <p className="font-extrabold text-[#0A192F] text-xs sm:text-[13px]">
                {embassyInfo.embassyName}
              </p>
              <p className="text-[11.5px] text-slate-600 flex items-start gap-1.5 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                <span>{embassyInfo.location}</span>
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 space-y-1">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 block">
                Specific Local Rule
              </span>
              <p className="text-slate-700 leading-relaxed">
                {embassyInfo.localRule}
              </p>
            </div>

            <div className="rounded-xl bg-teal-50/60 border border-teal-200/80 p-3 space-y-1">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5 shrink-0" />
                <span>Translation Language Needed</span>
              </span>
              <p className="font-semibold text-[#0A192F] leading-relaxed">
                {embassyInfo.translationLang}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

interface CountryFeesTimelineCardProps {
  countryShortName: string;
  profile: CountryMasterProfile;
}

/**
 * 6. Official Government Fees vs. Service Charges & Realistic Timelines
 */
export const CountryFeesTimelineCard: React.FC<
  CountryFeesTimelineCardProps
> = ({ countryShortName, profile }) => {
  const { feeTimeline } = profile;

  return (
    <section
      aria-label={`Official Fees and Timelines for ${countryShortName}`}
      className="bg-white rounded-2xl border border-slate-200 px-4 py-4 sm:px-6 sm:py-5 space-y-4 shadow-2xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
            Sales Transparency • Zero Hidden Fees
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-serif">
            Official Government Fees &amp; Realistic Timelines for {countryShortName}
          </h2>
        </div>
      </div>

      {/* Statutory Fee Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {feeTimeline.officialFees.map((fee, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-slate-50 border border-slate-200/90 p-3.5 space-y-1"
          >
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0F766E]">
              <IndianRupee className="w-3.5 h-3.5 shrink-0" />
              <span>{fee.stage}</span>
            </div>
            <p className="text-xs sm:text-sm font-extrabold text-[#0A192F]">
              {fee.officialFee}
            </p>
            <p className="text-[11.5px] text-slate-600 leading-snug">
              {fee.note}
            </p>
          </div>
        ))}
      </div>

      {/* Realistic Timelines */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-teal-50/60 border border-teal-200/80 p-3.5 flex items-start gap-2.5">
          <Clock className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold text-[#0A192F] block">
              India-Side Processing Timeline
            </span>
            <p className="text-slate-700 mt-0.5 leading-relaxed">
              {feeTimeline.indianTimeline}
            </p>
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-3.5 flex items-start gap-2.5">
          <Clock className="w-4 h-4 text-[#0A192F] shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold text-[#0A192F] block">
              Destination-Side Processing
            </span>
            <p className="text-slate-700 mt-0.5 leading-relaxed">
              {feeTimeline.destinationTimeline}
            </p>
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5 leading-relaxed">
        <strong className="text-[#0A192F]">Service Charge Transparency:</strong>{" "}
        {feeTimeline.serviceChargeNote}
      </p>
    </section>
  );
};

interface CountryStoryAndGlobalCtaProps {
  countryName: string;
  countryShortName: string;
  profile: CountryMasterProfile;
}

/**
 * 7. Human-Touching Story Quote + Peace of Mind Promise + Global Sales CTA
 * ("Request Document Pre-Check for [Country] Visa")
 */
export const CountryStoryAndGlobalCta: React.FC<
  CountryStoryAndGlobalCtaProps
> = ({ countryName, countryShortName, profile }) => {
  const whatsappUrl = getWhatsAppUrl(
    `Hello Fatima Global Attestation, I would like a Pre-Submission Document Check for my ${countryName} Visa.\n\nPlease confirm the exact route, government fees, and timeline before I send originals.`
  );

  return (
    <div className="space-y-4">
      <StoryQuote
        contextLabel={profile.storyQuote.contextLabel}
        quote={profile.storyQuote.quote}
      />

      <section className="rounded-2xl bg-[#0A192F] text-white p-5 sm:p-7 space-y-4 shadow-sm border border-slate-800 text-center">
        <div className="space-y-1.5 max-w-2xl mx-auto">
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300 block">
            Pre-Submission Scan Audit • New Delhi Desk
          </span>
          <h2 className="text-lg sm:text-2xl font-extrabold text-white font-serif leading-snug">
            Ready to Verify Your Documents for {countryShortName}?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Send a clear photo of your degree, birth, marriage, or commercial certificate on WhatsApp first. We check every seal, spelling, and route before you pay or courier originals.
          </p>
        </div>

        <PeaceOfMindPromise dark={true} className="max-w-2xl mx-auto" />

        <div className="pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm sm:text-base font-bold shadow-md transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5 text-white shrink-0" />
            <span>Request Document Pre-Check for {countryShortName} Visa</span>
          </a>
        </div>
      </section>
    </div>
  );
};
