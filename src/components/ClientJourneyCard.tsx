import React from "react";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

export interface ClientJourneyItem {
  id: string;
  tag: string;
  title: string;
  originDestination: string;
  story: string;
  resolutionRoute: string;
  outcomeBadge: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export const REAL_CLIENT_JOURNEYS: ClientJourneyItem[] = [
  {
    id: "lamination-germany-munich",
    tag: "The Lamination Rescue",
    title: "From Rejected Laminated Degree in Punjab to University in Munich",
    originDestination: "Punjab → New Delhi Desk → Munich, Germany",
    story:
      "A student from Punjab almost lost his Germany admission because his original degree was heavily laminated, blocking official verification and translation. Our Delhi desk safely thermally de-laminated it without a scratch, audited his marksheets and name match, and guided his APS India & Sworn German Translation submission. Today, he is studying in Munich.",
    resolutionRoute: "Thermal Delamination → Academic & Name Audit → APS India & Sworn German Translation",
    outcomeBadge: "Zero Paper Damage · Munich Admission Saved",
    relatedHref: "/guides/remove-lamination",
    relatedLabel: "Safe Delamination Guide",
  },
  {
    id: "saudi-death-claim-hyderabad",
    tag: "The Saudi Death Claim",
    title: "Helping a Grieving Hyderabad Family Reach Financial Closure in Saudi Arabia",
    originDestination: "Hyderabad → New Delhi Desk → Riyadh, Saudi Arabia",
    story:
      "A family from Hyderabad felt completely helpless after losing their father in Saudi Arabia. Between Sharia Power of Attorney (Wakala), Legal Heirship (Warisana), and Arabic embassy rules, the legal paperwork felt overwhelming. Our Delhi desk coordinated the Arabic translations, State Home, MEA Normal Attestation, and Royal Saudi Embassy legalization step by step—helping them secure rightful financial closure.",
    resolutionRoute: "Arabic Translation → State Home Dept → MEA Normal → Royal Saudi Embassy → Saudi MOFA",
    outcomeBadge: "Compassionate Legal Support · Closure Achieved",
    relatedHref: "/services/saudi-arabia-death-claim",
    relatedLabel: "Saudi Death Claim Support",
  },
  {
    id: "fast-track-uae-bangalore",
    tag: "The Fast-Track Work Visa",
    title: "Urgent UAE Work Visa Attestation Completed Without Leaving Bangalore",
    originDestination: "Bangalore → New Delhi Desk → Dubai, UAE",
    story:
      "An IT professional in Bangalore received an urgent Dubai offer letter with a strict joining date and couldn't afford to take leave to fly to Delhi. Our New Delhi desk picked up his original degree from home, sent the CCTV unboxing video on WhatsApp, and completed the Delhi SDM fast-track → MEA Normal Attestation → UAE Embassy & MOFA chain start to finish without him ever leaving his house.",
    resolutionRoute: "Home Pickup → CCTV Unboxing → Delhi SDM → MEA Normal → UAE Embassy → UAE MOFA",
    outcomeBadge: "Door-to-Door Insured · Joined Dubai On Time",
    relatedHref: "/countries/uae-mofa-attestation",
    relatedLabel: "UAE Attestation Route",
  },
];

interface ClientJourneyCardProps {
  journey: ClientJourneyItem;
  onNavigate?: (path: string) => void;
}

export const ClientJourneyCard: React.FC<ClientJourneyCardProps> = ({
  journey,
  onNavigate,
}) => {
  return (
    <article className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs flex flex-col justify-between space-y-4 hover:border-teal-300 transition-colors">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#0A192F] text-teal-300 text-[10.5px] font-bold uppercase tracking-wider">
            {journey.tag}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
            <MapPin className="w-3 h-3 text-[#0F766E] shrink-0" />
            <span>{journey.originDestination}</span>
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-serif leading-snug">
          {journey.title}
        </h3>

        <p className="text-xs sm:text-[13.5px] text-slate-700 font-serif leading-relaxed">
          &ldquo;{journey.story}&rdquo;
        </p>
      </div>

      <div className="pt-3 border-t border-slate-100 space-y-2.5">
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
            Verified Delhi Desk Route
          </span>
          <span className="text-[11.5px] font-bold text-[#0A192F] block mt-0.5 leading-snug">
            {journey.resolutionRoute}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0F766E]">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{journey.outcomeBadge}</span>
          </span>

          {journey.relatedHref && journey.relatedLabel && (
            <a
              href={journey.relatedHref}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(journey.relatedHref!);
                }
              }}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0A192F] hover:text-[#0F766E] transition-colors"
            >
              <span>{journey.relatedLabel}</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

interface RealClientJourneysSectionProps {
  onNavigate?: (path: string) => void;
}

export const RealClientJourneysSection: React.FC<
  RealClientJourneysSectionProps
> = ({ onNavigate }) => {
  return (
    <section
      id="real-client-journeys"
      aria-label="Real Client Journeys — Anonymized Case Studies"
      className="py-10 sm:py-14 bg-[#F8FAFC] border-y border-slate-200/90"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Real Client Journeys • Anonymized Delhi Desk Cases</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-extrabold text-[#0A192F] font-serif tracking-tight leading-tight">
            Behind Every Certificate Is a Dream, a Family, or a Deadline
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Real-world documentation challenges solved from our Mayur Vihar Phase 1, New Delhi desk—shared anonymously to respect client privacy while showing how we protect your originals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          {REAL_CLIENT_JOURNEYS.map((journey) => (
            <ClientJourneyCard
              key={journey.id}
              journey={journey}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        <div className="rounded-2xl bg-[#0A192F] text-white px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-800">
          <div className="space-y-1 max-w-2xl">
            <p className="text-sm sm:text-base font-serif italic text-teal-100">
              &ldquo;Your original documents are your life&apos;s hard work. We treat them like our own. 100% Secure. 100% Tracked.&rdquo;
            </p>
            <p className="text-xs text-slate-300">
              Facing lamination, tight joining dates, or confusing Embassy rules? Share a photo of your document on WhatsApp for a pre-submission audit.
            </p>
          </div>
          <a
            href={getWhatsAppUrl(
              "Hello Fatima Global Attestation, I read your client journeys and would like a pre-submission audit for my document before sending originals."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold shrink-0 shadow-sm transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
            <span>Request Document Pre-Check</span>
          </a>
        </div>
      </div>
    </section>
  );
};
