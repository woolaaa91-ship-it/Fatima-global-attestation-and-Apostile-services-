import React from "react";
import Link from "next/link";
import {
  ShieldAlert,
  Lock,
  FileText,
  RefreshCcw,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowLeft,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import {
  LEGAL_POLICIES,
  LEGAL_POLICY_LIST,
  type LegalPolicyKey,
} from "../data/legalPolicies";
import { trackWhatsAppClick, trackPhoneClick } from "../utils/analytics";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface LegalPageProps {
  policyKey: LegalPolicyKey;
  onNavigate: (path: string) => void;
}

function getPolicyIcon(key: LegalPolicyKey) {
  switch (key) {
    case "privacy":
      return <Lock aria-hidden="true" className="w-5 h-5 text-teal-300 shrink-0" />;
    case "terms":
      return <FileText aria-hidden="true" className="w-5 h-5 text-teal-300 shrink-0" />;
    case "disclaimer":
      return <ShieldAlert aria-hidden="true" className="w-5 h-5 text-amber-300 shrink-0" />;
    case "refund":
      return <RefreshCcw aria-hidden="true" className="w-5 h-5 text-sky-300 shrink-0" />;
  }
}

export const LegalPage: React.FC<LegalPageProps> = ({
  policyKey,
  onNavigate,
}) => {
  const policy = LEGAL_POLICIES[policyKey];
  const whatsappUrl = getWhatsAppUrl(
    `Hello ${BUSINESS_CONFIG.shortName}, I have a question regarding your ${policy.shortTitle}.`
  );

  return (
    <main className="bg-slate-50 min-h-screen pb-16">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 py-2.5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap"
          >
            <Link
              href="/"
              onClick={() => onNavigate("/")}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Home
            </Link>
            <ChevronRight aria-hidden="true" className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span aria-current="page" className="text-[#0A192F] font-semibold shrink-0">
              {policy.shortTitle}
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-[#0A192F] text-white py-10 sm:py-12 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300">
            {getPolicyIcon(policy.key)}
            <span>Official Policy &amp; Compliance Disclosure</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight leading-tight text-white">
            {policy.h1}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {policy.intro}
          </p>
          <p className="text-xs text-slate-400 font-medium">
            Last reviewed: <time dateTime={policy.lastUpdated}>{policy.lastUpdated}</time> · Supervised by {BUSINESS_CONFIG.founderName} ({BUSINESS_CONFIG.founderTitle}, New Delhi)
          </p>
        </div>
      </section>

      {/* Main Content + Legal Policy Switcher */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <article className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 sm:p-8 space-y-6">
          {policy.highlightNotice && (
            <div className="p-4 sm:p-5 bg-amber-50 rounded-xl border border-amber-200 text-amber-950 font-medium text-xs sm:text-sm leading-relaxed flex items-start gap-3">
              <ShieldAlert aria-hidden="true" className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <p>{policy.highlightNotice}</p>
            </div>
          )}

          {policy.sections.map((section) => (
            <section key={section.heading} className="space-y-2.5">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-display">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm text-slate-700 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed pt-1">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              onClick={() => onNavigate("/")}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors"
            >
              <ArrowLeft aria-hidden="true" className="w-4 h-4" />
              <span>Return to Homepage</span>
            </Link>
            <Link
              href="/contact-us"
              onClick={() => onNavigate("/contact-us")}
              className="text-xs sm:text-sm font-bold text-slate-700 hover:text-[#0F766E] transition-colors"
            >
              Visit New Delhi Office &amp; Contact Page →
            </Link>
          </div>
        </article>

        {/* Sidebar: All Legal Policies + Verified Entity Contact */}
        <aside className="lg:col-span-4 space-y-5">
          <nav
            aria-label="Legal and compliance pages"
            className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 space-y-3"
          >
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              All Compliance Policies
            </h2>
            <ul className="space-y-1.5 list-none m-0 p-0">
              {LEGAL_POLICY_LIST.map((item) => {
                const isActive = item.key === policy.key;
                return (
                  <li key={item.slug}>
                    <Link
                      href={item.slug}
                      onClick={() => onNavigate(item.slug)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                        isActive
                          ? "bg-[#0A192F] text-white"
                          : "bg-slate-50 hover:bg-teal-50 text-slate-800 hover:text-[#0F766E]"
                      }`}
                    >
                      <span>{item.shortTitle}</span>
                      <ChevronRight aria-hidden="true" className="w-4 h-4 shrink-0 opacity-75" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 space-y-4">
            <h2 className="text-sm font-extrabold text-[#0A192F] font-display">
              Verified New Delhi Office
            </h2>
            <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone aria-hidden="true" className="w-4 h-4 text-[#0F766E] shrink-0" />
                <a
                  href={`tel:${BUSINESS_CONFIG.telPhone}`}
                  onClick={() =>
                    trackPhoneClick(
                      policy.slug,
                      BUSINESS_CONFIG.displayPhone,
                      `Legal Page Call (${policy.shortTitle})`
                    )
                  }
                  className="font-semibold text-[#0A192F] hover:text-[#0F766E] transition-colors"
                >
                  {BUSINESS_CONFIG.displayPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail aria-hidden="true" className="w-4 h-4 text-[#0F766E] shrink-0" />
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="font-semibold text-[#0A192F] hover:text-[#0F766E] break-all transition-colors"
                >
                  {BUSINESS_CONFIG.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock aria-hidden="true" className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.businessHours}</span>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick(
                  policy.slug,
                  `WhatsApp Compliance Help (${policy.shortTitle})`,
                  whatsappUrl
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
            >
              <WhatsAppIcon aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
              <span>Ask Compliance Desk on WhatsApp</span>
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default LegalPage;
