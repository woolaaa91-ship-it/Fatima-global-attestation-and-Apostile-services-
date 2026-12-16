import React from "react";
import {
  Zap,
  Clock,
  CalendarClock,
  Briefcase,
  Plane,
  Truck,
  MessageCircle,
  Phone,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { useDelhiDeskStatus } from "../utils/deskHours";

interface UrgentAttestationSectionProps {
  onNavigate: (path: string) => void;
}

const URGENT_CASES = [
  {
    icon: CalendarClock,
    title: "Upcoming Visa & VFS Appointments",
    timeline: "2–3 Working Days (Delhi SDM + MEA)",
    detail:
      "Priority Delhi-desk filing when your VFS, BLS, or Embassy slot is days away and standard state HRD queues cannot meet the deadline.",
  },
  {
    icon: Briefcase,
    title: "Fixed Overseas Job Joining Dates",
    timeline: "Priority Embassy & MOFA Tracking",
    detail:
      "Fast-tracked UAE MOFA, Saudi QVP/Embassy, Qatar, and Kuwait attestation chains for engineers, IT staff, and healthcare professionals.",
  },
  {
    icon: Plane,
    title: "Flight & University Intake Deadlines",
    timeline: "Same-Day Delhi NCR Pickup",
    detail:
      "Direct submission near Patiala House MEA and the Chanakyapuri Embassy corridor with insured express return dispatch across India or abroad.",
  },
];

export const UrgentAttestationSection: React.FC<UrgentAttestationSectionProps> = ({
  onNavigate,
}) => {
  const deskStatus = useDelhiDeskStatus();
  const urgentWhatsAppUrl = getWhatsAppUrl(
    "Hi Fatima Global Attestation, I need Urgent / Fast-Track Document Attestation for an upcoming deadline. Please share same-day pickup and fastest Delhi desk processing options."
  );

  return (
    <section
      id="urgent-fast-track"
      aria-labelledby="urgent-attestation-heading"
      className="py-10 sm:py-14 bg-[#0A192F] text-white border-y border-slate-800 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Headline, Description, Primary Urgent CTA */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Priority New Delhi Desk · Expedited Processing</span>
            </div>

            <h2
              id="urgent-attestation-heading"
              className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white leading-tight text-balance"
            >
              Urgent Document Attestation (Fast-Track Service)
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Facing a tight visa appointment, international job joining date, or university enrollment cutoff? Because our processing desk operates directly in{" "}
              <strong className="text-white">Mayur Vihar Phase 1, New Delhi</strong>—minutes from MEA Patiala House and the Embassy corridor—we offer expedited physical filing with zero middleman handoffs.
            </p>

            <div className="rounded-xl bg-slate-900/90 border border-slate-700/80 p-4 space-y-2.5">
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                <Truck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-white">Same-Day Pickup in Delhi NCR:</strong>{" "}
                  Executive doorstep pickup across Delhi, Noida, Gurugram, Faridabad &amp; Ghaziabad, plus priority BlueDart Air Express from all Indian states.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-white">100% Genuine Government Channels Only:</strong>{" "}
                  Fast-track scheduling accelerates logistics and queue priority—never bypassing official MEA or Embassy verification.
                </span>
              </div>
            </div>

            <div className="pt-1 space-y-3">
              <a
                href={urgentWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-extrabold text-sm shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Need it urgently? Chat with our Delhi desk for same-day pickup options.
                </span>
              </a>

              {deskStatus && (
                <p className="flex items-start gap-2 text-xs text-teal-200/95 leading-snug">
                  <Clock className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{deskStatus.pickupWindowNote}</span>
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
                <a
                  href={`tel:${BUSINESS_CONFIG.telPhone}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-teal-300 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-teal-400 shrink-0" aria-hidden="true" />
                  <span>Priority Desk: {BUSINESS_CONFIG.displayPhone}</span>
                </a>
                <a
                  href="/corporate-hr-services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/corporate-hr-services");
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-teal-300 hover:text-white transition-colors"
                >
                  <span>Bulk HR / Urgent Employee Batch?</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Deadline-Sensitive Fast-Track Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {URGENT_CASES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-slate-900/75 border border-slate-800 hover:border-teal-500/50 p-5 transition-colors flex flex-col sm:flex-col lg:flex-row lg:items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-extrabold font-display text-white">
                        {item.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 font-mono">
                        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.timeline}</span>
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UrgentAttestationSection;
