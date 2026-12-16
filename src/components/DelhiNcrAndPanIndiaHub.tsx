import React from "react";
import {
  MapPin,
  ArrowRight,
  Truck,
  Clock,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface DelhiNcrAndPanIndiaHubProps {
  onNavigate: (path: string) => void;
}

const DELHI_NCR_HUBS: ReadonlyArray<{
  name: string;
  href: string;
  detail: string;
}> = [
  {
    name: "Delhi (South, East, North & West)",
    href: "/locations/delhi",
    detail: "Mayur Vihar HQ · Saket, Nehru Place, Dwarka, Rohini, CP",
  },
  {
    name: "Noida & Greater Noida",
    href: "/locations/noida",
    detail: "15–25 min from HQ · Sectors 18, 62, 63, 125, 135 & Ext.",
  },
  {
    name: "Gurugram (Gurgaon)",
    href: "/locations/gurugram",
    detail: "Same-day NCR pickup · Cyber City, DLF 1–5, Golf Course Rd",
  },
  {
    name: "Faridabad",
    href: "/locations/faridabad",
    detail: "Doorstep pickup · NIT, Sector 15–21, Neharpar & YMCA",
  },
  {
    name: "Ghaziabad",
    href: "/locations/ghaziabad",
    detail: "20–30 min from HQ · Indirapuram, Vaishali, Vasundhara",
  },
];

const PAN_INDIA_METROS: ReadonlyArray<{ name: string; href: string }> = [
  { name: "Mumbai", href: "/locations/mumbai" },
  { name: "Bengaluru", href: "/locations/bangalore" },
  { name: "Hyderabad", href: "/locations/hyderabad" },
  { name: "Chennai", href: "/locations/chennai" },
  { name: "Pune", href: "/locations/pune" },
  { name: "Kerala", href: "/locations/kerala" },
  { name: "Punjab", href: "/locations/punjab" },
  { name: "Gujarat", href: "/locations/gujarat" },
  { name: "Kolkata", href: "/locations/kolkata" },
  { name: "Jaipur", href: "/locations/jaipur" },
  { name: "Lucknow", href: "/locations/lucknow" },
  { name: "Goa", href: "/locations/goa" },
];

export const DelhiNcrAndPanIndiaHub: React.FC<DelhiNcrAndPanIndiaHubProps> = ({
  onNavigate,
}) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      id="delhi-ncr-pan-india-hub"
      className="py-10 sm:py-14 bg-slate-50 border-y border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#0F766E]">
            <span>Verified New Delhi Headquarters</span>
            <span aria-hidden="true">·</span>
            <span>Same-Day Delhi NCR Pickup</span>
            <span aria-hidden="true">·</span>
            <span>All 28 States &amp; 8 UTs</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight [text-wrap:balance]">
            Direct New Delhi MEA &amp; Embassy Processing — Serving Delhi NCR
            &amp; All of India
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
            Every Indian MEA Apostille sticker and Foreign Embassy legalization
            ultimately passes through New Delhi. Because our single verified
            headquarters sits in{" "}
            <strong className="text-[#0A192F]">
              Mayur Vihar Phase 1, New Delhi (110091)
            </strong>
            —minutes from Patiala House MEA and the Chanakyapuri Embassy
            corridor—your originals go straight to our New Delhi desk without
            unnecessary broker hops.
          </p>
        </div>

        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Column 1: Delhi NCR Local Power Hub */}
          <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Delhi NCR Local Desk &amp; Same-Day Pickup</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-display">
                    Mayur Vihar Phase 1, New Delhi (110091)
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {BUSINESS_CONFIG.address}
                  </p>
                </div>
                <a
                  href={BUSINESS_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="divide-y divide-slate-100">
                {DELHI_NCR_HUBS.map((hub) => (
                  <a
                    key={hub.href}
                    href={hub.href}
                    onClick={(e) => handleLink(e, hub.href)}
                    className="py-3 flex items-center justify-between gap-3 group hover:bg-slate-50/80 -mx-2 px-2 rounded-lg transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="block text-sm font-bold text-[#0A192F] group-hover:text-[#0F766E] transition-colors">
                        {hub.name}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5">
                        {hub.detail}
                      </span>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-slate-400 group-hover:text-[#0F766E] shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <Clock
                  className="w-3.5 h-3.5 text-[#0F766E] shrink-0"
                  aria-hidden="true"
                />
                <span>{BUSINESS_CONFIG.businessHours}</span>
              </div>
              <a
                href={getWhatsAppUrl(
                  `Hello ${BUSINESS_CONFIG.shortName}, I am in Delhi NCR and would like to arrange same-day document pickup or walk-in submission at your Mayur Vihar Phase 1, New Delhi office.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0A192F] hover:bg-slate-800 text-white text-xs font-bold transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                <span>Book Delhi NCR Pickup</span>
              </a>
            </div>
          </div>

          {/* Column 2: Pan-India Insured Courier & State HRD Coverage */}
          <div className="lg:col-span-5 rounded-xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="space-y-1 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                  <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Pan-India Insured Collection &amp; State HRD</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-display">
                  One Verified HQ — Zero Fake Branch Offices
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Whether your degree was issued in Mumbai, Bengaluru, Kerala,
                  Punjab, Hyderabad, or Chennai, you never need to fly to Delhi.
                  We arrange tracked doorstep pickup, CCTV-logged unboxing,
                  issuing-state HRD or Delhi SDM, MEA/Embassy stamping, and
                  insured return delivery.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                {PAN_INDIA_METROS.map((city) => (
                  <a
                    key={city.href}
                    href={city.href}
                    onClick={(e) => handleLink(e, city.href)}
                    className="px-3 py-2 rounded-lg border border-slate-200 hover:border-[#0F766E] text-xs font-semibold text-[#0A192F] hover:text-[#0F766E] flex items-center justify-between gap-1.5 transition-colors"
                  >
                    <span className="truncate">{city.name}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2.5">
              <div className="flex items-start gap-2 text-xs text-slate-600">
                <ShieldCheck
                  className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  High-resolution WhatsApp scan proof of every MEA Apostille &amp;
                  Embassy stamp shared before return courier dispatch.
                </span>
              </div>
              <a
                href="/guides/state-rac-hrd-directory"
                onClick={(e) => handleLink(e, "/guides/state-rac-hrd-directory")}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline"
              >
                <span>Explore 22-State India RAC &amp; HRD Directory</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
