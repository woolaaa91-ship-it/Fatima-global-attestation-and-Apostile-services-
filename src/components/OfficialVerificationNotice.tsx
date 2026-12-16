import React from "react";
import { ShieldCheck, Phone, Mail, Globe, MapPin, AlertCircle } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";

interface OfficialVerificationNoticeProps {
  variant?: "card" | "footer";
  className?: string;
}

const OFFICIAL_DOMAIN = BUSINESS_CONFIG.siteUrl.replace(/^https?:\/\//i, "");

export const OfficialVerificationNotice: React.FC<OfficialVerificationNoticeProps> = ({
  variant = "card",
  className = "",
}) => {
  if (variant === "footer") {
    return (
      <div
        role="note"
        aria-label="Official Contact and Payment Verification Notice"
        className={`mt-8 rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3 text-xs text-slate-400 ${className}`}
      >
        <div className="flex flex-col sm:flex-row sm:items-start gap-2.5">
          <ShieldCheck
            aria-hidden="true"
            className="w-4 h-4 text-teal-400 shrink-0 mt-0.5"
          />
          <p className="leading-relaxed">
            <strong className="text-slate-200 font-semibold">
              Official Channel &amp; Anti-Fraud Notice:
            </strong>{" "}
            {BUSINESS_CONFIG.shortName} operates exclusively through{" "}
            <span className="text-slate-200 font-medium">{OFFICIAL_DOMAIN}</span>,
            official phone/WhatsApp{" "}
            <a
              href={`tel:${BUSINESS_CONFIG.telPhone}`}
              className="text-teal-300 hover:text-teal-200 font-medium tabular-nums underline-offset-2 hover:underline"
            >
              {BUSINESS_CONFIG.displayPhone}
            </a>
            , and{" "}
            <a
              href={`mailto:${BUSINESS_CONFIG.email}`}
              className="text-teal-300 hover:text-teal-200 font-medium underline-offset-2 hover:underline"
            >
              {BUSINESS_CONFIG.email}
            </a>
            . Do not pay or send original certificates to unverified personal numbers, lookalike sites, or third-party links claiming to represent us.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="official-verification-notice-heading"
      className={`bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-xs ${className}`}
    >
      <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
        <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0 mt-0.5">
          <ShieldCheck aria-hidden="true" className="w-4 h-4 text-teal-300" />
        </div>
        <div className="min-w-0 space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-800 block">
            Applicant Protection &amp; Anti-Fraud Advisory
          </span>
          <h2
            id="official-verification-notice-heading"
            className="text-base sm:text-lg font-bold text-slate-950 font-display tracking-tight"
          >
            Official Contact &amp; Payment Verification Notice
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Before transferring any payment or dispatching original certificates by courier, verify that you are communicating strictly with our official New Delhi channels listed below.
          </p>
        </div>
      </div>

      {/* Verified Official Channels Grid */}
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 py-4 border-b border-slate-100 text-xs">
        <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3 flex items-start gap-2.5 min-w-0">
          <Globe aria-hidden="true" className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Official Website
            </dt>
            <dd className="text-slate-900 font-semibold mt-0.5 break-all">
              {OFFICIAL_DOMAIN}
            </dd>
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3 flex items-start gap-2.5 min-w-0">
          <Phone aria-hidden="true" className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Official Phone &amp; WhatsApp
            </dt>
            <dd className="text-slate-900 font-semibold mt-0.5 tabular-nums">
              <a
                href={`tel:${BUSINESS_CONFIG.telPhone}`}
                className="hover:text-teal-700 transition-colors"
              >
                {BUSINESS_CONFIG.displayPhone}
              </a>
            </dd>
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3 flex items-start gap-2.5 min-w-0">
          <Mail aria-hidden="true" className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Official Email
            </dt>
            <dd className="text-slate-900 font-semibold mt-0.5 break-all">
              <a
                href={`mailto:${BUSINESS_CONFIG.email}`}
                className="hover:text-teal-700 transition-colors"
              >
                {BUSINESS_CONFIG.email}
              </a>
            </dd>
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3 flex items-start gap-2.5 min-w-0">
          <MapPin aria-hidden="true" className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Verified New Delhi Desk
            </dt>
            <dd className="text-slate-800 font-medium mt-0.5 leading-snug">
              Mayur Vihar Phase 1, New Delhi – 110091
            </dd>
          </div>
        </div>
      </dl>

      {/* Payment & Impersonation Safeguards */}
      <div className="pt-4 space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
          <AlertCircle aria-hidden="true" className="w-4 h-4 text-amber-700 shrink-0" />
          <span>Payment &amp; Fraud Prevention Guidelines</span>
        </div>
        <ul className="space-y-2 text-xs text-slate-600 leading-relaxed list-disc pl-5">
          <li>
            <strong className="text-slate-800">No Unsolicited Advance Links:</strong>{" "}
            We never request upfront payments through unknown personal mobile numbers, random SMS payment links, or unauthorized third-party agents.
          </li>
          <li>
            <strong className="text-slate-800">Written Breakdown Before Payment:</strong>{" "}
            Every engagement starts with a documented fee breakdown (separating Government/Embassy charges from service fees) and an official FGA Tracking ID once your file is logged.
          </li>
          <li>
            <strong className="text-slate-800">Verify Any Suspicious Contact:</strong>{" "}
            If someone contacts you claiming to represent {BUSINESS_CONFIG.shortName} from a different number, email, or lookalike domain, verify directly on{" "}
            <a
              href={`tel:${BUSINESS_CONFIG.telPhone}`}
              className="text-teal-800 font-semibold hover:underline tabular-nums"
            >
              {BUSINESS_CONFIG.displayPhone}
            </a>{" "}
            before sharing documents or transferring funds.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default OfficialVerificationNotice;
