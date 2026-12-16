import React from "react";
import Link from "next/link";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { PRIORITY_12_COUNTRIES } from "../data/countryDirectory";
import { scrollToPageTop } from "../utils/modalHistory";
import {
  Phone,
  Mail,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  FileBadge,
  Clock,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { CountryFlag } from "./CountryFlag";
import { WavingIndianFlag } from "./WavingIndianFlag";
import { COMPANY_IDENTITY_FAQ } from "../data/consultantFaqs";
import { trackWhatsAppClick, trackPhoneClick } from "../utils/analytics";
import { OfficialVerificationNotice } from "./OfficialVerificationNotice";

interface FooterProps {
  onNavigate: (path: string) => void;
}

const FOOTER_CORE_SERVICES = [
  { label: "Apostille Services in India", href: "/services/apostille" },
  {
    label: "Degree Certificate Apostille",
    href: "/services/degree-certificate-apostille",
  },
  {
    label: "State HRD & Home Dept Attestation",
    href: "/services/state-hrd-home-department-attestation",
  },
  {
    label: "State-Wise RAC & HRD Directory",
    href: "/guides/state-rac-hrd-directory",
  },
  {
    label: "Personal Document Attestation",
    href: "/personal-document-attestation",
  },
  { label: "PCC Apostille & Attestation", href: "/services/pcc-apostille" },
  {
    label: "Birth Certificate Apostille",
    href: "/services/birth-certificate-apostille",
  },
  {
    label: "Marriage Certificate Apostille",
    href: "/services/marriage-certificate-apostille",
  },
  {
    label: "Single Status Certificate Apostille",
    href: "/services/single-status-certificate-apostille",
  },
  {
    label: "Power of Attorney (POA) Apostille",
    href: "/services/power-of-attorney-apostille",
  },
  {
    label: "Death Certificate Apostille",
    href: "/services/death-certificate-apostille",
  },
  {
    label: "Experience & Medical Apostille",
    href: "/services/experience-medical-certificate-apostille",
  },
  {
    label: "Commercial Document Attestation",
    href: "/services/commercial-document-attestation",
  },
  {
    label: "Embassy Legalization Services",
    href: "/services/embassy-legalization",
  },
  {
    label: "Document Translation Services",
    href: "/services/document-translation",
  },
  { label: "Notary Public Attestation", href: "/services/notary-public" },
  { label: "e-Sanad Portal Guide & Status", href: "/guides/e-sanad" },
  {
    label: "Common Problems & Solutions Guide",
    href: "/guides/documentation-problems-solutions",
  },
  {
    label: "Saudi Arabia Death Claim Assistance",
    href: "/services/saudi-arabia-death-claim",
  },
  {
    label: "MOFA Attestation Services",
    href: "/services/mofa-attestation",
  },
  {
    label: "Hague Apostille Countries List",
    href: "/guides/hague-convention-apostille-countries-list",
  },
  {
    label: "UGC Fake Universities & HRD Checker",
    href: "/guides/ugc-fake-universities-hrd-attestation-india",
  },
  {
    label: "Gulf PCC & Kuwait Visa Stamping",
    href: "/guides/gulf-pcc-and-kuwait-visa-stamping-india",
  },
  {
    label: "Cost & Processing Time Calculator",
    href: "/apostille-attestation-cost-calculator",
  },
];

const FEATURED_15_INDIAN_LOCATIONS: Array<{
  name: string;
  href: string;
  subLabel: string;
}> = [
  {
    name: "Delhi NCR",
    href: "/locations/delhi",
    subLabel: "Mayur Vihar HQ · DU, JNU & SDM",
  },
  {
    name: "Noida",
    href: "/locations/noida",
    subLabel: "15-Min Pickup · Amity & Sec 62",
  },
  {
    name: "Gurugram",
    href: "/locations/gurugram",
    subLabel: "Cyber City, DLF & Golf Course Rd",
  },
  {
    name: "Faridabad",
    href: "/locations/faridabad",
    subLabel: "NIT, Sec 15–21 & YMCA HRD",
  },
  {
    name: "Ghaziabad",
    href: "/locations/ghaziabad",
    subLabel: "Indirapuram, Vaishali & AKTU",
  },
  {
    name: "Punjab",
    href: "/locations/punjab",
    subLabel: "PTU, LPU, GNDU & PU HRD",
  },
  {
    name: "Goa",
    href: "/locations/goa",
    subLabel: "Goa University & Porvorim HRD",
  },
  {
    name: "Kerala",
    href: "/locations/kerala",
    subLabel: "NORKA-Roots, KTU & MG Univ",
  },
  {
    name: "Maharashtra",
    href: "/locations/maharashtra",
    subLabel: "Mumbai Univ, SPPU & Mantralaya",
  },
  {
    name: "Karnataka",
    href: "/locations/karnataka",
    subLabel: "VTU, RGUHS, MAHE & Bengaluru",
  },
  {
    name: "Tamil Nadu",
    href: "/locations/tamil-nadu",
    subLabel: "Anna Univ, Madras Univ & HRD",
  },
  {
    name: "Uttar Pradesh",
    href: "/locations/uttar-pradesh",
    subLabel: "AKTU, BHU, AMU & Lucknow HRD",
  },
  {
    name: "Gujarat",
    href: "/locations/gujarat",
    subLabel: "GTU, Gujarat Univ & Gandhinagar",
  },
  {
    name: "Telangana",
    href: "/locations/telangana",
    subLabel: "Osmania, JNTUH & Hyderabad GAD",
  },
  {
    name: "Rajasthan",
    href: "/locations/rajasthan",
    subLabel: "RU Jaipur, RTU Kota & HRD",
  },
  {
    name: "Bihar",
    href: "/locations/bihar",
    subLabel: "Patna Univ, Magadh & Vikash Bhawan",
  },
  {
    name: "West Bengal",
    href: "/locations/west-bengal",
    subLabel: "Calcutta Univ, Jadavpur & HRD",
  },
  {
    name: "Haryana",
    href: "/locations/haryana",
    subLabel: "KUK, MDU Rohtak & Panchkula",
  },
  {
    name: "Kashmir",
    href: "/locations/kashmir",
    subLabel: "Kashmir Univ, Jammu Univ & HRD",
  },
];

const POPULAR_VISA_CHECKLISTS: Array<{
  label: string;
  href: string;
  isoCode: string;
  routeTag: string;
}> = [
  {
    label: "Italy Student Visa",
    href: "/visa-checklist/italy-student-visa",
    isoCode: "IT",
    routeTag: "Apostille + Italian",
  },
  {
    label: "Germany Work Visa",
    href: "/visa-checklist/germany-work-visa",
    isoCode: "DE",
    routeTag: "Opportunity Card / Blue Card",
  },
  {
    label: "UK Student Visa",
    href: "/visa-checklist/uk-student-visa",
    isoCode: "GB",
    routeTag: "CAS & Academic Docs",
  },
  {
    label: "Portugal Work Visa",
    href: "/visa-checklist/portugal-work-visa",
    isoCode: "PT",
    routeTag: "PCC + Portuguese",
  },
  {
    label: "Israel Work Visa (B/1)",
    href: "/visa-checklist/israel-work-visa",
    isoCode: "IL",
    routeTag: "PCC & Medical Apostille",
  },
  {
    label: "UAE Work Visa",
    href: "/visa-checklist/uae-work-visa",
    isoCode: "AE",
    routeTag: "UAE Embassy + MOFA",
  },
  {
    label: "Saudi Arabia Work Visa",
    href: "/visa-checklist/saudi-arabia-work-visa",
    isoCode: "SA",
    routeTag: "HRD + Saudi Embassy / QVP",
  },
  {
    label: "USA Student Visa (F-1)",
    href: "/visa-checklist/usa-student-visa",
    isoCode: "US",
    routeTag: "I-20 & Academic Set",
  },
  {
    label: "Canada Study Permit",
    href: "/visa-checklist/canada-student-visa",
    isoCode: "CA",
    routeTag: "IRCC, WES & Apostille",
  },
  {
    label: "France Student Visa",
    href: "/visa-checklist/france-student-visa",
    isoCode: "FR",
    routeTag: "Campus France & Apostille",
  },
  {
    label: "Australia Student Visa",
    href: "/visa-checklist/australia-student-visa",
    isoCode: "AU",
    routeTag: "Subclass 500 Docs",
  },
  {
    label: "Spain Student Visa",
    href: "/visa-checklist/spain-student-visa",
    isoCode: "ES",
    routeTag: "Apostille + Spanish",
  },
];

export const Footer: React.FC<FooterProps> = React.memo(({
  onNavigate,
}) => {
  const handleCardKeyDown = (
    e: React.KeyboardEvent<HTMLElement>,
    action: () => void
  ) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      action();
    }
  };

  return (
    <>
      {/* Pre-Footer SEO Directory Section: 1. Apostille Services Across India + 2. Popular Visa Checklists */}
      <section
        aria-label="Apostille services across India and popular visa checklists"
        className="print:hidden bg-slate-100/80 border-t border-slate-200 py-10 sm:py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* 1. Apostille Services Across India (Clean Card Grid with Location Pin Icons) */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                  <span>State HRD, SDM &amp; Doorstep Courier Network</span>
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-serif tracking-tight">
                  Apostille Services Across India
                </h2>
              </div>
              <span className="text-xs text-slate-500 font-medium">
                Select your state to view local university HRD &amp; SDM routes
              </span>
            </div>

            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3 list-none m-0 p-0">
              {FEATURED_15_INDIAN_LOCATIONS.map((loc) => (
                <li key={loc.href} className="flex min-w-0">
                  <Link
                    href={loc.href}
                    onClick={() => onNavigate(loc.href)}
                    onKeyDown={(e) => handleCardKeyDown(e, () => onNavigate(loc.href))}
                    className="group w-full p-3 rounded-xl bg-white hover:bg-teal-50/40 border border-slate-200/90 hover:border-[#0F766E] shadow-2xs hover:shadow-xs transition-all duration-150 flex items-start justify-between gap-2 min-w-0 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                  >
                    <div className="flex items-start gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#0F766E] transition-colors">
                        <MapPin aria-hidden="true" className="w-3.5 h-3.5 text-[#0F766E] group-hover:text-white transition-colors" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs sm:text-[13px] font-bold text-[#0A192F] group-hover:text-[#0F766E] transition-colors block truncate">
                          {loc.name}
                        </span>
                        <span className="text-[10.5px] text-slate-500 block truncate">
                          {loc.subLabel}
                        </span>
                      </div>
                    </div>
                    <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0F766E] group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Unlisted City Assistance Banner */}
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <p className="text-xs sm:text-sm font-semibold text-[#0A192F] leading-snug min-w-0">
                Your city isn&apos;t listed? No worries — we may still be able to assist you.
              </p>
              <Link
                href="/contact-us"
                onClick={() => onNavigate("/contact-us")}
                className="w-full lg:w-auto max-w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#0A192F] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold text-center leading-snug whitespace-normal transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
              >
                <span className="break-words">
                  Have Questions? Get in Touch for Expert Assistance.
                </span>
                <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 text-teal-300 shrink-0" />
              </Link>
            </div>
          </div>

          {/* 2. Popular Visa Checklists Section */}
          <div
            data-fga-hide-quick-enquiry="true"
            data-fga-hide-quick-enquiry-below="true"
            className="pt-8 border-t border-slate-200/90 space-y-4"
          >
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
                  <FileBadge className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                  <span>Visa Center &amp; Embassy Document Preparation</span>
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-serif tracking-tight">
                  Popular Visa Checklists
                </h2>
              </div>
              <Link
                href="/visa-checklist"
                onClick={() => onNavigate("/visa-checklist")}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
              >
                <span>View All 100 Countries</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 list-none m-0 p-0">
              {POPULAR_VISA_CHECKLISTS.map((item) => (
                <li key={item.href} className="flex min-w-0">
                  <Link
                    href={item.href}
                    onClick={() => onNavigate(item.href)}
                    onKeyDown={(e) => handleCardKeyDown(e, () => onNavigate(item.href))}
                    className="group w-full p-2.5 sm:p-3 rounded-xl bg-white hover:bg-teal-50/40 border border-slate-200/90 hover:border-[#0F766E] shadow-2xs hover:shadow-xs transition-all duration-150 flex items-center justify-between gap-2 min-w-0 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <CountryFlag
                        isoCode={item.isoCode}
                        countryName={item.label}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-[#0A192F] group-hover:text-[#0F766E] transition-colors block truncate">
                          {item.label}
                        </span>
                        <span className="text-[10px] text-slate-500 block truncate">
                          {item.routeTag}
                        </span>
                      </div>
                    </div>
                    <ArrowRight aria-hidden="true" className="w-3 h-3 text-slate-400 group-hover:text-[#0F766E] shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer
        data-fga-hide-quick-enquiry="true"
        className="print:hidden bg-slate-950 text-slate-300 border-t border-slate-800"
      >
        {/* Short Legal Disclaimer Line */}
        <div className="bg-slate-900 border-b border-slate-800 py-2.5 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-center sm:justify-start gap-2 text-[11px] sm:text-xs text-slate-300 text-center sm:text-left">
            <ShieldAlert className="w-3.5 h-3.5 text-[#DC2626] shrink-0 hidden sm:inline-block" />
            <p className="leading-snug font-medium">
              Fatima Global Attestation is a private assistance agency. We are not a government department or embassy.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
            {/* Brand & Overview */}
            <div className="lg:col-span-2 space-y-4">
              <div className="max-w-md space-y-2">
                <div className="flex items-end justify-between gap-3 sm:gap-5">
                  <Link
                    href="/"
                    onClick={() => onNavigate("/")}
                    aria-label="Fatima Global Attestation Home"
                    className="cursor-pointer inline-block min-w-0 shrink rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <img
                      src="/assets/media/logo_inverted.webp"
                      alt="Fatima Global Attestation & Apostille Services - New Delhi Brand Logo"
                      width={260}
                      height={44}
                      className="h-9 sm:h-10 md:h-11 w-auto max-w-[205px] sm:max-w-[270px] object-contain select-none"
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>

                  <WavingIndianFlag />
                </div>

                <div className="pt-2 border-t border-slate-800 text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase select-none">
                  <span>APOSTILLE</span>
                  <span className="text-[#C89D4B]" aria-hidden="true">•</span>
                  <span>ATTESTATION</span>
                  <span className="text-[#C89D4B]" aria-hidden="true">•</span>
                  <span>EMBASSY LEGALIZATION</span>
                  <span className="text-[#C89D4B]" aria-hidden="true">•</span>
                  <span>TRANSLATION</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
                Professional assistance with Apostille, SDM Attestation, MEA Verification, Chamber of Commerce processing, and Embassy Legalization for Indian documents destined for global academic, employment, and commercial purposes.
              </p>

              <p className="text-xs italic text-teal-300/90 font-medium">
                &ldquo;{BUSINESS_CONFIG.tagline}&rdquo;
              </p>

              <p className="flex items-center gap-2 text-xs text-slate-200 font-medium pt-0.5">
                <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                <span>Personally supervised by Azad K in New Delhi.</span>
              </p>

              <details className="rounded-xl bg-slate-900/80 border border-slate-800 px-3.5 py-2.5 text-xs text-slate-300 group max-w-md">
                <summary className="cursor-pointer font-semibold text-teal-300 hover:text-teal-200 list-none flex items-center justify-between gap-2 select-none rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900">
                  <span>FAQ: {COMPANY_IDENTITY_FAQ.question}</span>
                  <span className="text-[11px] text-slate-400 group-open:hidden shrink-0">
                    Read answer
                  </span>
                  <span className="text-[11px] text-slate-400 hidden group-open:inline shrink-0">
                    Hide
                  </span>
                </summary>
                <p className="mt-2 pt-2 border-t border-slate-800 text-[11px] sm:text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {COMPANY_IDENTITY_FAQ.answer}
                </p>
              </details>

              <div className="pt-2 flex flex-col gap-2 text-xs text-slate-400">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <a
                    href={`tel:${BUSINESS_CONFIG.telPhone}`}
                    onClick={() =>
                      trackPhoneClick(
                        undefined,
                        BUSINESS_CONFIG.displayPhone,
                        "Footer Phone Link"
                      )
                    }
                    className="hover:text-teal-300 transition-colors"
                  >
                    {BUSINESS_CONFIG.displayPhone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}`}
                    className="hover:text-teal-300 transition-colors break-all"
                  >
                    {BUSINESS_CONFIG.email}
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block">{BUSINESS_CONFIG.address}</span>
                    <span className="block text-[11px] text-teal-300/90 mt-0.5 font-medium">
                      {BUSINESS_CONFIG.walkInNote}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 pt-1 border-t border-slate-800/80">
                  <Clock className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider font-bold text-teal-300">
                      Office Timings (Collection &amp; Delivery)
                    </span>
                    <span className="block text-xs font-semibold text-white">
                      Monday to Saturday: 9:30 AM to 6:30 PM
                    </span>
                    <span className="block text-[11px] text-amber-400/90 font-medium">
                      Sunday &amp; Gazetted Holidays Closed
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Services Column 1 */}
            <nav aria-label="Dedicated Service Pages">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Dedicated Service Pages
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-400">
                {FOOTER_CORE_SERVICES.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => onNavigate(item.href)}
                      className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 group rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    >
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Destination Countries & Checklists Column 2 */}
            <nav aria-label="Countries and Visa Checklists">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Countries &amp; Visa Checklists
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-400">
                {PRIORITY_12_COUNTRIES.slice(0, 8).map((c) => {
                  const href = `/countries/${c.canonicalSlug}`;
                  return (
                    <li key={c.slug}>
                      <Link
                        href={href}
                        onClick={() => onNavigate(href)}
                        className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 group rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                      >
                        <span className="group-hover:translate-x-0.5 transition-transform">
                          {c.featuredCardTitle} ({c.isApostilleMember ? "Apostille" : "Attestation"})
                        </span>
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href="/visa-checklist"
                    onClick={() => onNavigate("/visa-checklist")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>Visa Checklists (All 100 Countries)</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/visa-checklist/italy-student-visa"
                    onClick={() => onNavigate("/visa-checklist/italy-student-visa")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>Italy Student Visa Checklist</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/visa-checklist/germany-work-visa"
                    onClick={() => onNavigate("/visa-checklist/germany-work-visa")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>Germany Work Visa Checklist</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/ignou-distance-degree-attestation"
                    onClick={() => onNavigate("/guides/ignou-distance-degree-attestation")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>IGNOU &amp; Distance Degree Guide</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/name-mismatch-affidavit-apostille"
                    onClick={() => onNavigate("/guides/name-mismatch-affidavit-apostille")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>Name Mismatch &amp; Affidavit Guide</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/canada-pr-wes-iqas-vs-apostille"
                    onClick={() => onNavigate("/guides/canada-pr-wes-iqas-vs-apostille")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>Canada PR: WES vs. Apostille</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/nursing-dataflow-scfhs-attestation"
                    onClick={() => onNavigate("/guides/nursing-dataflow-scfhs-attestation")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>Nursing DataFlow &amp; SCFHS Guide</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/pcc-apostille-rpo-vs-local-police"
                    onClick={() => onNavigate("/guides/pcc-apostille-rpo-vs-local-police")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>PCC Apostille: RPO vs. Local Police</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/old-handwritten-birth-marriage-certificate"
                    onClick={() => onNavigate("/guides/old-handwritten-birth-marriage-certificate")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>Old Handwritten Certificates Guide</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/italy-dov-cimea-hrd-guide"
                    onClick={() => onNavigate("/guides/italy-dov-cimea-hrd-guide")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>Italy DoV &amp; CIMEA HRD Guide</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/nri-attest-indian-documents-from-abroad"
                    onClick={() => onNavigate("/guides/nri-attest-indian-documents-from-abroad")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>NRI Attestation From Abroad</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/kerala-hrd-norka-roots-attestation"
                    onClick={() => onNavigate("/guides/kerala-hrd-norka-roots-attestation")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>Kerala HRD &amp; NORKA Roots Guide</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/nikahnama-muslim-marriage-certificate-apostille"
                    onClick={() => onNavigate("/guides/nikahnama-muslim-marriage-certificate-apostille")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>Nikahnama &amp; Marriage Registration</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/non-availability-birth-certificate-nabc"
                    onClick={() => onNavigate("/guides/non-availability-birth-certificate-nabc")}
                    className="hover:text-teal-300 transition-colors text-left flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>NABC &amp; Unnamed Birth Cert Guide</span>
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Quick Links & WhatsApp */}
            <nav aria-label="Company and Help">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Company &amp; Help
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-400 mb-6">
                <li>
                  <Link
                    href="/"
                    onClick={() => onNavigate("/")}
                    className="hover:text-teal-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/countries"
                    onClick={() => onNavigate("/countries")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Explore All Countries (A–Z)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/visa-checklist"
                    onClick={() => onNavigate("/visa-checklist")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Visa Checklists (Student &amp; Work)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/document-route-finder"
                    onClick={() => onNavigate("/document-route-finder")}
                    className="hover:text-teal-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Document Route Finder
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#proof-gallery"
                    onClick={() => onNavigate("/#proof-gallery")}
                    className="hover:text-teal-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Real Proof &amp; Specimens
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    onClick={() => onNavigate("/blog")}
                    className="hover:text-teal-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Knowledge Centre &amp; Guides
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    onClick={() => onNavigate("/pricing")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Pricing &amp; Fee Transparency Matrix
                  </Link>
                </li>
                <li>
                  <Link
                    href="/book-pickup"
                    onClick={() => onNavigate("/book-pickup")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Schedule Doorstep Pickup
                  </Link>
                </li>
                <li>
                  <Link
                    href="/nri-services"
                    onClick={() => onNavigate("/nri-services")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    NRI Document Services (From Abroad)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/corporate-hr-services"
                    onClick={() => onNavigate("/corporate-hr-services")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Corporate &amp; B2B HR Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mea-embassy-holidays"
                    onClick={() => onNavigate("/mea-embassy-holidays")}
                    className="hover:text-teal-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    2026 MEA &amp; Embassy Holidays
                  </Link>
                </li>
                <li>
                  <Link
                    href="/downloads"
                    onClick={() => onNavigate("/downloads")}
                    className="hover:text-teal-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Downloads, Forms &amp; Templates
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/dataflow-wes-transcript-verification"
                    onClick={() =>
                      onNavigate("/services/dataflow-wes-transcript-verification")
                    }
                    className="hover:text-teal-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    DataFlow PSV &amp; WES Transcripts
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/affidavit-single-status-magistrate"
                    onClick={() =>
                      onNavigate("/services/affidavit-single-status-magistrate")
                    }
                    className="hover:text-teal-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Single Status &amp; Magistrate Affidavits
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/saudi-visa-stamping-wakala"
                    onClick={() =>
                      onNavigate("/services/saudi-visa-stamping-wakala")
                    }
                    className="hover:text-teal-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Saudi Visa Stamping &amp; Wakala
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#urgent-fast-track"
                    onClick={() => onNavigate("/#urgent-fast-track")}
                    className="hover:text-teal-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Urgent / Fast-Track Attestation
                  </Link>
                </li>
                <li>
                  <Link
                    href="/b2b-partners"
                    onClick={() => onNavigate("/b2b-partners")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    B2B &amp; Agency Partners Desk
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about-us"
                    onClick={() => onNavigate("/about-us")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    About Us &amp; Why Choose Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faqs"
                    onClick={() => onNavigate("/faqs")}
                    className="hover:text-teal-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Frequently Asked Questions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/track-and-verify"
                    onClick={() => onNavigate("/track-and-verify")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Track &amp; Verify Hub
                  </Link>
                </li>
                <li>
                  <Link
                    href="/track-document"
                    onClick={() => onNavigate("/track-document")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Track My Document (FGA Order)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/verify/apostille-certificate"
                    onClick={() => onNavigate("/verify/apostille-certificate")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Apostille Certificate Verification
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mofa-verification"
                    onClick={() => onNavigate("/mofa-verification")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    UAE MOFA Verification
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers"
                    onClick={() => onNavigate("/careers")}
                    className="hover:text-teal-300 transition-colors font-semibold text-teal-300/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Careers (Jobs in Delhi)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact-us"
                    onClick={() => onNavigate("/contact-us")}
                    className="hover:text-teal-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    Contact &amp; Location
                  </Link>
                </li>
              </ul>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick(
                    undefined,
                    "Footer Direct WhatsApp Help",
                    getWhatsAppUrl()
                  )
                }
                aria-label="Chat with Fatima Global Attestation on WhatsApp for direct help"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-lg transition-colors shadow-xs select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <WhatsAppIcon aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
                <span>Direct WhatsApp Help</span>
                <ArrowUpRight aria-hidden="true" className="w-3 h-3 text-white/80 shrink-0" />
              </a>
            </nav>
          </div>

          {/* MEA Compliance: Suggestions & Complaints (Grievance Officer) + What We Do Not Do */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 rounded-xl bg-slate-900/80 border border-slate-800 p-4 sm:p-5 text-xs">
            <div className="lg:col-span-6 space-y-1.5">
              <div className="flex items-center gap-2 text-amber-300 font-bold uppercase tracking-wider text-[11px]">
                <ShieldAlert aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                <span>Suggestions &amp; Complaints · Grievance Officer (MEA Guidelines)</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                For formal service feedback, escalations, or complaints regarding document handling, write directly to our designated Grievance Officer at{" "}
                <a
                  href="mailto:grievance@fatimaglobalattestation.com?subject=Suggestions%20%26%20Complaints%20%E2%80%94%20Fatima%20Global%20Attestation"
                  className="font-semibold text-teal-300 hover:text-white underline underline-offset-2 break-all"
                >
                  grievance@fatimaglobalattestation.com
                </a>
                . All escalations are acknowledged within 1 working day.
              </p>
            </div>

            <div className="lg:col-span-6 lg:border-l lg:border-slate-800 lg:pl-5 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-200 font-bold uppercase tracking-wider text-[11px]">
                  Compliance Boundaries · What We Do NOT Do
                </span>
                <Link
                  href="/about-us#what-we-do-not-do"
                  onClick={() => onNavigate("/about-us#what-we-do-not-do")}
                  className="text-teal-300 hover:text-white font-semibold whitespace-nowrap"
                >
                  Read full policy →
                </Link>
              </div>
              <p className="text-slate-400 leading-relaxed">
                We are <strong className="text-slate-200">NOT</strong> a government department or embassy. We do{" "}
                <strong className="text-slate-200">NOT</strong> guarantee visa approval. We do{" "}
                <strong className="text-slate-200">NOT</strong> process fake or unverifiable documents.
              </p>
            </div>
          </div>

          {/* Official Channel & Anti-Fraud Verification Strip */}
          <OfficialVerificationNotice variant="footer" />

          {/* Bottom Bar: Copyright & Legal */}
          <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 pr-12 sm:pr-0">
            <p className="text-center md:text-left">
              © {new Date().getFullYear()} FATIMA GLOBAL ATTESTATION. All rights reserved.
            </p>

            <ul
              aria-label="Legal policies and utilities"
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 list-none m-0 p-0"
            >
              <li>
                <Link
                  href="/privacy-policy"
                  onClick={() => onNavigate("/privacy-policy")}
                  className="hover:text-slate-300 transition-colors cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Privacy Policy
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-700">·</li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  onClick={() => onNavigate("/terms-and-conditions")}
                  className="hover:text-slate-300 transition-colors cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-700">·</li>
              <li>
                <Link
                  href="/disclaimer"
                  onClick={() => onNavigate("/disclaimer")}
                  className="hover:text-slate-300 transition-colors cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Disclaimer
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-700">·</li>
              <li>
                <Link
                  href="/refund-policy"
                  onClick={() => onNavigate("/refund-policy")}
                  className="hover:text-slate-300 transition-colors cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Refund Policy
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-700">·</li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToPageTop("smooth")}
                  className="inline-flex items-center gap-1 hover:text-teal-300 text-slate-300 font-semibold transition-colors cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  aria-label="Scroll back to top"
                >
                  <span>Back to Top</span>
                  <ArrowUp aria-hidden="true" className="w-3 h-3 text-teal-400" />
                </button>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
});

Footer.displayName = "Footer";
export default Footer;
