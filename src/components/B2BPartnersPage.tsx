import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  FileCheck2,
  GraduationCap,
  Handshake,
  Lock,
  MapPin,
  Phone,
  Plane,
  RotateCcw,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import {
  B2B_CORRIDOR_OPTIONS,
  B2B_FAQS,
  B2B_OPERATIONAL_PILLARS,
  B2B_PARTNER_SEGMENTS,
  B2B_PARTNERS_META,
  B2B_TRIAL_STEPS,
  B2B_URGENCY_OPTIONS,
  B2B_URGENT_PROTOCOL,
  B2B_VOLUME_OPTIONS,
} from "../data/b2bPartners";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { FAQAccordion } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";
import { sendGAEvent, trackPhoneClick, trackWhatsAppClick } from "../utils/analytics";
import { triggerCheckboxHaptic } from "../utils/haptics";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
} from "../utils/countryRestrictions";

interface B2BPartnersPageProps {
  onNavigate: (path: string) => void;
}

type UrgencyMode = "standard" | "urgent";

function getSegmentIcon(id: string) {
  switch (id) {
    case "study-abroad":
      return GraduationCap;
    case "travel-visa-agents":
      return Plane;
    case "manpower-recruitment":
      return Users;
    case "corporate-hr":
      return Building2;
    case "exporters-ca-cs":
    default:
      return Briefcase;
  }
}

export const B2BPartnersPage: React.FC<B2BPartnersPageProps> = React.memo(
  ({ onNavigate }) => {
    const [activeSegmentId, setActiveSegmentId] = useState<string>(
      B2B_PARTNER_SEGMENTS[0].id
    );

    // Interactive B2B Onboarding & Confidential Rate Card Form State
    const [urgencyMode, setUrgencyMode] = useState<UrgencyMode>("standard");
    const [targetDeadline, setTargetDeadline] = useState<string>("");
    const [partnerType, setPartnerType] = useState<string>(
      B2B_PARTNER_SEGMENTS[0].label
    );
    const [companyName, setCompanyName] = useState<string>("");
    const [cityState, setCityState] = useState<string>("");
    const [monthlyVolume, setMonthlyVolume] = useState<string>(
      B2B_VOLUME_OPTIONS[0]
    );
    const [selectedCorridors, setSelectedCorridors] = useState<string[]>([
      B2B_CORRIDOR_OPTIONS[0],
    ]);
    const [requireWhiteLabel, setRequireWhiteLabel] = useState<boolean>(true);
    const [additionalNotes, setAdditionalNotes] = useState<string>("");
    const additionalNotesRef = useRef<HTMLTextAreaElement | null>(null);
    const [formError, setFormError] = useState<string>("");
    const [submittedSummary, setSubmittedSummary] = useState<{
      whatsappUrl: string;
      company: string;
      city: string;
      isUrgent: boolean;
    } | null>(null);

    useEffect(() => {
      const el = additionalNotesRef.current;
      if (!el) return;
      el.style.height = "auto";
      if (!additionalNotes) {
        el.style.height = "";
        return;
      }
      el.style.height = `${el.scrollHeight}px`;
    }, [additionalNotes]);

    const activeSegment = useMemo(
      () =>
        B2B_PARTNER_SEGMENTS.find((seg) => seg.id === activeSegmentId) ||
        B2B_PARTNER_SEGMENTS[0],
      [activeSegmentId]
    );

    const urgentDirectWhatsappUrl = useMemo(
      () =>
        getWhatsAppUrl(
          `Hello ${BUSINESS_CONFIG.founderName} (${BUSINESS_CONFIG.shortName} Urgent B2B Cutoff Desk),\n\nWe have an URGENT B2B partner document requirement with a tight deadline. Sharing agency details & certificate scans now for immediate Delhi SDM/MEA/Embassy cutoff confirmation.`
        ),
      []
    );

    const handleInternalLink = useCallback(
      (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        onNavigate(href);
      },
      [onNavigate]
    );

    const scrollToSection = useCallback((id: string) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, []);

    const jumpToUrgentForm = useCallback(() => {
      triggerCheckboxHaptic(true);
      setUrgencyMode("urgent");
      scrollToSection("b2b-rate-card-form");
    }, [scrollToSection]);

    const handleSelectUrgency = useCallback((mode: UrgencyMode) => {
      triggerCheckboxHaptic(true);
      setUrgencyMode(mode);
      if (mode === "standard") {
        setTargetDeadline("");
      }
    }, []);

    const toggleCorridor = useCallback(
      (corridor: string) => {
        const isCurrentlySelected = selectedCorridors.includes(corridor);
        triggerCheckboxHaptic(!isCurrentlySelected);
        setSelectedCorridors((prev) =>
          isCurrentlySelected
            ? prev.filter((item) => item !== corridor)
            : [...prev, corridor]
        );
        if (formError) setFormError("");
      },
      [selectedCorridors, formError]
    );

    const handleToggleWhiteLabel = useCallback(() => {
      setRequireWhiteLabel((prev) => {
        const nextVal = !prev;
        triggerCheckboxHaptic(nextVal);
        return nextVal;
      });
    }, []);

    const handleResetForm = useCallback(() => {
      triggerCheckboxHaptic(false);
      setUrgencyMode("standard");
      setTargetDeadline("");
      setPartnerType(B2B_PARTNER_SEGMENTS[0].label);
      setCompanyName("");
      setCityState("");
      setMonthlyVolume(B2B_VOLUME_OPTIONS[0]);
      setSelectedCorridors([B2B_CORRIDOR_OPTIONS[0]]);
      setRequireWhiteLabel(true);
      setAdditionalNotes("");
      setFormError("");
      setSubmittedSummary(null);
    }, []);

    const handleB2BFormSubmit = useCallback(
      (e: React.FormEvent) => {
        e.preventDefault();
        const cleanCompany = companyName.trim();
        const cleanCity = cityState.trim();
        const cleanDeadline = targetDeadline.trim();
        const isUrgent = urgencyMode === "urgent";

        if (cleanCompany.length < 2) {
          setFormError(
            "Please enter your agency, consultancy, or company name so our B2B desk can verify your profile."
          );
          return;
        }

        if (cleanCity.length < 2) {
          setFormError(
            "Please enter your city and state (for example: Kochi, Kerala or Mumbai, Maharashtra)."
          );
          return;
        }

        if (selectedCorridors.length === 0) {
          setFormError(
            "Please select at least one destination corridor or service you handle."
          );
          return;
        }

        if (
          isBlockedDestinationQuery(cleanCompany) ||
          isBlockedDestinationQuery(cleanCity) ||
          isBlockedDestinationQuery(cleanDeadline) ||
          isBlockedDestinationQuery(additionalNotes)
        ) {
          setFormError(BLOCKED_DESTINATION_MESSAGE);
          return;
        }

        setFormError("");

        const messageLines = [
          `Hello ${BUSINESS_CONFIG.founderName} (${BUSINESS_CONFIG.shortName} B2B Desk),`,
          "",
          isUrgent
            ? "URGENT B2B PARTNER REQUIREMENT — Priority Cutoff Check & Rate Card Request:"
            : "Confidential B2B Partner Rate Card & Trial Batch Request:",
          `• Priority Level: ${
            isUrgent
              ? `URGENT / TIGHT CUTOFF${cleanDeadline ? ` (Target Date: ${cleanDeadline})` : ""}`
              : "Standard B2B Inquiry"
          }`,
          `• Business Category: ${partnerType}`,
          `• Agency / Company Name: ${cleanCompany}`,
          `• City / State: ${cleanCity}`,
          `• Expected Volume: ${monthlyVolume}`,
          `• Services / Corridors Needed: ${selectedCorridors.join(" | ")}`,
          `• White-Label / Unbranded Return Needed: ${
            requireWhiteLabel
              ? "Yes (Strictly unbranded, zero client contact)"
              : "Standard Corporate Billing"
          }`,
        ];

        if (additionalNotes.trim()) {
          messageLines.push(`• Additional Note: ${additionalNotes.trim()}`);
        }

        messageLines.push(
          "",
          isUrgent
            ? "Please confirm today's Delhi counter cutoff and confidential B2B slab so we can dispatch immediately."
            : "Please share the confidential B2B wholesale slab and next steps to start with 1–2 trial files."
        );

        const whatsappUrl = getWhatsAppUrl(messageLines.join("\n"));

        sendGAEvent("b2b_partner_rate_card_request", {
          partner_type: partnerType,
          urgency_mode: urgencyMode,
          volume: monthlyVolume,
          white_label: requireWhiteLabel,
          corridors_count: selectedCorridors.length,
        });
        trackWhatsAppClick(
          undefined,
          `B2B ${isUrgent ? "Urgent " : ""}Rate Card Request (${partnerType})`,
          whatsappUrl
        );

        setSubmittedSummary({
          whatsappUrl,
          company: cleanCompany,
          city: cleanCity,
          isUrgent,
        });

        // Safe anchor navigation compatible with iframe/preview environments
        const anchor = document.createElement("a");
        anchor.href = whatsappUrl;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
      },
      [
        companyName,
        cityState,
        targetDeadline,
        urgencyMode,
        partnerType,
        monthlyVolume,
        selectedCorridors,
        requireWhiteLabel,
        additionalNotes,
      ]
    );

    return (
      <div className="bg-slate-50 min-h-screen w-full max-w-full overflow-x-clip text-slate-800 pb-16">
        {/* Breadcrumb Navigation */}
        <div className="bg-white border-b border-slate-200 py-2.5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
              aria-label="Breadcrumb"
            >
              <a
                href="/"
                onClick={(e) => handleInternalLink(e, "/")}
                className="hover:text-[#0A192F] transition-colors shrink-0"
              >
                Home
              </a>
              <ChevronRight
                className="w-3.5 h-3.5 text-slate-400 shrink-0"
                aria-hidden="true"
              />
              <span
                aria-current="page"
                className="text-[#0A192F] font-semibold shrink-0"
              >
                {B2B_PARTNERS_META.breadcrumbLabel}
              </span>
            </nav>
          </div>
        </div>

        {/* HERO SECTION — Executive, Crisp, High-Trust B2B Authority */}
        <header className="bg-[#0A192F] text-white border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
              <div className="lg:col-span-7 xl:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-semibold text-teal-300">
                  <Handshake className="w-4 h-4 text-teal-300 shrink-0" aria-hidden="true" />
                  <span>
                    B2B Agency &amp; Corporate Desk · Mayur Vihar Phase 1, New Delhi
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-extrabold text-white font-display tracking-tight leading-[1.15] [text-wrap:balance]">
                  {B2B_PARTNERS_META.h1}
                </h1>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  {B2B_PARTNERS_META.subtitle}
                </p>

                {/* Primary & Secondary Actions */}
                <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection("b2b-rate-card-form")}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                    <span>Get Confidential B2B Rate Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={jumpToUrgentForm}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-300/45 text-amber-200 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Zap className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                    <span>Urgent Batch / Tight Cutoff</span>
                  </button>
                </div>

                {/* Clean 3-Point Quick Facts Bar */}
                <div className="pt-3 border-t border-slate-800/90 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <p className="font-bold text-white">100% White-Label</p>
                    <p className="text-slate-400">Zero client contact</p>
                  </div>
                  <div>
                    <p className="font-bold text-white">2–3 Working Days</p>
                    <p className="text-slate-400">Delhi SDM + MEA</p>
                  </div>
                  <div>
                    <p className="font-bold text-white">CCTV Batch Intake</p>
                    <p className="text-slate-400">Individual FGA IDs</p>
                  </div>
                  <div>
                    <p className="font-bold text-white">1–2 Trial Files</p>
                    <p className="text-slate-400">Zero lock-in start</p>
                  </div>
                </div>
              </div>

              {/* Right Executive Commitment Card */}
              <aside className="lg:col-span-5 xl:col-span-4 rounded-2xl bg-slate-900/90 border border-slate-700/80 p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-3.5">
                  <div className="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-400/35 flex items-center justify-center text-teal-300 shrink-0">
                    <Lock className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-teal-300 uppercase tracking-wider">
                      Partner Protection Guarantee
                    </p>
                    <p className="text-sm font-extrabold text-white">
                      Built to Protect Your Margin
                    </p>
                  </div>
                </div>

                <ul className="space-y-3 text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-teal-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-white">Zero Client Poaching:</strong>{" "}
                      We never phone, email, or WhatsApp your end-clients.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-teal-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-white">Plain Unbranded Packing:</strong>{" "}
                      Zero flyers, brand stickers, or cards inside return parcels.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-teal-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-white">Private Wholesale Slabs:</strong>{" "}
                      B2B rates are never displayed on public retail pages.
                    </span>
                  </li>
                </ul>

                <div className="pt-3.5 border-t border-slate-800 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-400">Direct B2B Desk ({BUSINESS_CONFIG.founderName})</span>
                    <a
                      href={`tel:${BUSINESS_CONFIG.telPhone}`}
                      onClick={() =>
                        trackPhoneClick(
                          undefined,
                          BUSINESS_CONFIG.displayPhone,
                          "B2B Hero Phone"
                        )
                      }
                      className="inline-flex items-center gap-1.5 font-bold text-teal-300 hover:text-white transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{BUSINESS_CONFIG.displayPhone}</span>
                    </a>
                  </div>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                    <span>Mon–Sat: 9:30 AM – 6:30 PM IST (Counter Cutoff Support)</span>
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-11 sm:space-y-14">
          {/* SECTION 1: INTERACTIVE 5 B2B PARTNER SEGMENTS */}
          <section aria-labelledby="b2b-segments-heading" className="space-y-5">
            <div className="max-w-3xl space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                01 · Workflows by Business Category
              </p>
              <h2
                id="b2b-segments-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight [text-wrap:balance]"
              >
                Who Partners with Our New Delhi Desk?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Tap your category below to see exact documents handled, destination corridors, and how our desk supports your staff.
              </p>
            </div>

            {/* Responsive Segmented Tab Bar */}
            <div
              role="tablist"
              aria-label="B2B partner categories"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 p-1.5 rounded-2xl bg-slate-200/80 border border-slate-200"
            >
              {B2B_PARTNER_SEGMENTS.map((segment) => {
                const IconComp = getSegmentIcon(segment.id);
                const isActive = segment.id === activeSegment.id;
                return (
                  <button
                    key={segment.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      triggerCheckboxHaptic(true);
                      setActiveSegmentId(segment.id);
                      setPartnerType(segment.label);
                    }}
                    className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-[13px] font-bold transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#0A192F] text-white shadow-xs"
                        : "bg-white/60 text-slate-700 hover:bg-white hover:text-[#0A192F]"
                    }`}
                  >
                    <IconComp
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-teal-300" : "text-[#0F766E]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{segment.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Segment Detail Card */}
            <div
              role="tabpanel"
              className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-7 shadow-2xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#0F766E]">
                      {activeSegment.label} · {activeSegment.turnaroundNote}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display leading-snug">
                      {activeSegment.headline}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-3 text-sm leading-relaxed">
                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                        The Daily Bottleneck
                      </p>
                      <p className="text-slate-700">{activeSegment.painPoint}</p>
                    </div>
                    <div className="rounded-xl bg-teal-50/50 border border-teal-200/70 p-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] mb-1">
                        How Our New Delhi Desk Solves It
                      </p>
                      <p className="text-slate-800">{activeSegment.howWeHelp}</p>
                    </div>
                  </div>

                  <div className="pt-1 text-xs sm:text-[13px] text-slate-600">
                    <span className="font-bold text-[#0A192F]">Active Corridors: </span>
                    <span>{activeSegment.popularCorridors}</span>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-xl bg-slate-50 border border-slate-200/90 p-5 space-y-4">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0A192F]">
                    Common Documents Handled in Bulk
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-700">
                    {activeSegment.typicalDocuments.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <FileCheck2
                          className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPartnerType(activeSegment.label);
                        scrollToSection("b2b-rate-card-form");
                      }}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A192F] hover:bg-slate-900 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      <span>Get {activeSegment.shortTitle} Rate Card</span>
                      <ArrowRight
                        className="w-4 h-4 text-teal-300 shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                    <a
                      href={getWhatsAppUrl(activeSegment.whatsappSamplePrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick(
                          undefined,
                          `B2B Segment Direct WhatsApp (${activeSegment.shortTitle})`
                        )
                      }
                      className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-teal-50/70 border border-slate-300 text-[#0A192F] text-xs font-bold transition-colors"
                    >
                      <WhatsAppIcon
                        className="w-3.5 h-3.5 text-[#25D366] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Message Azad K&apos;s Desk Directly</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: URGENT / TIGHT-DEADLINE B2B CUTOFF DESK */}
          <section
            id="b2b-urgent-desk"
            aria-labelledby="b2b-urgent-heading"
            className="rounded-2xl bg-white border-2 border-amber-300/90 overflow-hidden shadow-2xs"
          >
            <div className="bg-amber-50/90 border-b border-amber-200/80 px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-400/50 flex items-center justify-center text-amber-800 shrink-0 mt-0.5 sm:mt-0">
                  <Zap className="w-4.5 h-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
                    Priority Cutoff Desk · Flight, VFS, Intake &amp; Urgent Claims
                  </p>
                  <h2
                    id="b2b-urgent-heading"
                    className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-display leading-snug"
                  >
                    Have an Urgent B2B Requirement or Tight Client Deadline?
                  </h2>
                </div>
              </div>
              <span className="text-xs font-bold text-amber-900 bg-white border border-amber-300/80 rounded-lg px-3 py-1.5 self-start sm:self-center shrink-0">
                Same-Day Morning Counter Triage
              </span>
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {B2B_URGENT_PROTOCOL.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl bg-slate-50 border border-slate-200/90 p-4 space-y-1.5"
                  >
                    <span className="text-[11px] font-mono font-bold text-amber-700 tabular-nums block">
                      STEP {item.step}
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0A192F] font-display">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                  <strong className="text-[#0A192F]">Covers Urgent Cases:</strong>{" "}
                  Fast-track Delhi SDM + MEA Apostille (2–3 working days), urgent Gulf Embassy/MOFA batches, and time-sensitive Saudi Arabia Death Claim (Warisa / Wakala / GOSI) dossiers.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={jumpToUrgentForm}
                    className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#0A192F] hover:bg-slate-900 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                    <span>Mark Urgent in Form</span>
                  </button>
                  <a
                    href={urgentDirectWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick(
                        undefined,
                        "B2B Urgent Cutoff Direct WhatsApp",
                        urgentDirectWhatsappUrl
                      )
                    }
                    className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" aria-hidden="true" />
                    <span>Urgent WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: 6 OPERATIONAL PROTECTIONS FOR B2B PARTNERS */}
          <section aria-labelledby="b2b-pillars-heading" className="space-y-5">
            <div className="max-w-3xl space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                02 · Operational Standards in New Delhi
              </p>
              <h2
                id="b2b-pillars-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight [text-wrap:balance]"
              >
                Why Agencies &amp; HR Teams Switch to Our Desk
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {B2B_OPERATIONAL_PILLARS.map((pillar) => (
                <article
                  key={pillar.id}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 space-y-2 hover:border-teal-300 transition-colors"
                >
                  <span className="text-xs font-mono font-bold text-[#0F766E] tabular-nums block">
                    {pillar.number}
                  </span>
                  <h3 className="text-base font-extrabold text-[#0A192F] font-display leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {pillar.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 4: ZERO-RISK 1-2 FILE TRIAL PROTOCOL */}
          <section
            id="b2b-trial-protocol"
            aria-labelledby="b2b-trial-heading"
            className="rounded-2xl bg-[#0A192F] text-white border border-slate-800 p-6 sm:p-8 space-y-6 scroll-mt-24"
          >
            <div className="max-w-3xl space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
                03 · Zero-Risk Onboarding
              </p>
              <h2
                id="b2b-trial-heading"
                className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight [text-wrap:balance]"
              >
                Start with 1–2 Trial Files Before Shifting Monthly Volume
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                No blind lock-in contracts. Test our real Mayur Vihar Phase 1 speed, CCTV unboxing, and plain unbranded return packing on 1 or 2 live files first.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {B2B_TRIAL_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl bg-slate-900/90 border border-slate-800 p-5 space-y-2"
                >
                  <span className="text-xs font-mono font-bold text-amber-300 tabular-nums block">
                    {item.step}
                  </span>
                  <h3 className="text-base font-extrabold text-white font-display leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 5: INTERACTIVE B2B ONBOARDING & CONFIDENTIAL RATE CARD FORM */}
          <section
            id="b2b-rate-card-form"
            aria-labelledby="b2b-form-heading"
            className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-8 shadow-2xs space-y-6 scroll-mt-24"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
              <div className="max-w-2xl space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                  04 · Confidential Partner Desk Form
                </p>
                <h2
                  id="b2b-form-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight"
                >
                  Request B2B Rate Card or Flag an Urgent Batch
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Takes 30 seconds. Opens directly on {BUSINESS_CONFIG.founderName}&apos;s New Delhi B2B WhatsApp desk — wholesale slabs are shared privately only with verified agencies and companies.
                </p>
              </div>
              <div className="text-xs text-slate-500 flex items-center gap-1.5 shrink-0">
                <MapPin
                  className="w-3.5 h-3.5 text-[#0F766E] shrink-0"
                  aria-hidden="true"
                />
                <span>Mayur Vihar Phase 1, New Delhi · Mon–Sat</span>
              </div>
            </div>

            <form onSubmit={handleB2BFormSubmit} className="space-y-6" noValidate>
              {/* STEP A: Request Urgency Toggle */}
              <fieldset className="space-y-2.5">
                <legend className="text-xs font-bold text-[#0A192F]">
                  1. Select Request Priority *
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {B2B_URGENCY_OPTIONS.map((opt) => {
                    const isSelected = urgencyMode === opt.id;
                    const isUrgentCard = opt.id === "urgent";
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectUrgency(opt.id)}
                        className={`text-left p-3.5 rounded-xl border-2 transition-colors cursor-pointer flex items-start gap-3 ${
                          isSelected
                            ? isUrgentCard
                              ? "bg-amber-50/90 border-amber-500 text-[#0A192F]"
                              : "bg-teal-50/70 border-[#0F766E] text-[#0A192F]"
                            : "bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 border-2 ${
                            isSelected
                              ? isUrgentCard
                                ? "border-amber-600 bg-amber-500 text-white"
                                : "border-[#0F766E] bg-[#0F766E] text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </span>
                        <span className="space-y-0.5 min-w-0">
                          <span className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#0A192F]">
                            {isUrgentCard && (
                              <Zap
                                className="w-3.5 h-3.5 text-amber-600 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            <span>{opt.label}</span>
                          </span>
                          <span className="block text-[11px] sm:text-xs text-slate-600 leading-snug">
                            {opt.detail}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Conditional Target Deadline Field when Urgent is active */}
                {urgencyMode === "urgent" && (
                  <div className="rounded-xl bg-amber-50/70 border border-amber-300/80 p-3.5 sm:p-4 space-y-2">
                    <label
                      htmlFor="b2b-target-deadline"
                      className="block text-xs font-extrabold text-amber-950"
                    >
                      Target Deadline / Flight / VFS / Intake Date (Optional)
                    </label>
                    <input
                      id="b2b-target-deadline"
                      type="text"
                      maxLength={80}
                      value={targetDeadline}
                      onChange={(e) => setTargetDeadline(e.target.value)}
                      placeholder="e.g., Needed before Friday / urgent flight"
                      className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-white border border-amber-300 focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 text-sm text-[#0A192F] placeholder:text-slate-400 outline-none"
                    />
                  </div>
                )}
              </fieldset>

              {/* STEP B: Agency / Company Profile */}
              <div className="space-y-3">
                <p className="text-xs font-bold text-[#0A192F]">
                  2. Your Agency / Company Profile *
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Partner Category */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="b2b-partner-type"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Business / Agency Category *
                    </label>
                    <select
                      id="b2b-partner-type"
                      value={partnerType}
                      onChange={(e) => setPartnerType(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-teal-500/20 text-sm font-medium text-[#0A192F] outline-none"
                    >
                      {B2B_PARTNER_SEGMENTS.map((seg) => (
                        <option key={seg.id} value={seg.label}>
                          {seg.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Monthly Volume */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="b2b-monthly-volume"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Estimated Monthly Document Volume *
                    </label>
                    <select
                      id="b2b-monthly-volume"
                      value={monthlyVolume}
                      onChange={(e) => setMonthlyVolume(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-teal-500/20 text-sm font-medium text-[#0A192F] outline-none"
                    >
                      {B2B_VOLUME_OPTIONS.map((vol) => (
                        <option key={vol} value={vol}>
                          {vol}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Agency / Company Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="b2b-company-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Agency / Consultancy / Company Name *
                    </label>
                    <input
                      id="b2b-company-name"
                      type="text"
                      maxLength={90}
                      value={companyName}
                      onChange={(e) => {
                        setCompanyName(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder="e.g., Global Horizon Overseas Education Pvt. Ltd."
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-teal-500/20 text-sm font-medium text-[#0A192F] placeholder:text-slate-400 outline-none"
                    />
                  </div>

                  {/* City / State */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="b2b-city-state"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Office City &amp; State *
                    </label>
                    <input
                      id="b2b-city-state"
                      type="text"
                      maxLength={70}
                      value={cityState}
                      onChange={(e) => {
                        setCityState(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder="e.g., Kochi, Kerala / Chandigarh / Mumbai"
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-teal-500/20 text-sm font-medium text-[#0A192F] placeholder:text-slate-400 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* STEP C: Primary Corridors & Services Multi-Select (8 Balanced Options incl. Apostille & Saudi Death Claim) */}
              <fieldset className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <legend className="text-xs font-bold text-[#0A192F]">
                    3. Primary Destination Corridors / Services Needed *
                  </legend>
                  <span className="text-[11px] font-bold text-[#0F766E] tabular-nums">
                    {selectedCorridors.length} selected
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {B2B_CORRIDOR_OPTIONS.map((corridor) => {
                    const isChecked = selectedCorridors.includes(corridor);
                    return (
                      <button
                        key={corridor}
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        onClick={() => toggleCorridor(corridor)}
                        className={`min-h-[48px] text-left px-3.5 py-3 rounded-xl border text-xs sm:text-[13px] font-semibold flex items-start gap-2.5 transition-colors cursor-pointer ${
                          isChecked
                            ? "bg-teal-50/80 border-[#0F766E] text-[#0A192F]"
                            : "bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                            isChecked
                              ? "bg-[#0F766E] border-[#0F766E] text-white"
                              : "bg-white border-slate-300"
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <span className="leading-snug">{corridor}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* White-Label Preference Checkbox */}
              <div>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={requireWhiteLabel}
                  onClick={handleToggleWhiteLabel}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                    requireWhiteLabel
                      ? "bg-[#0A192F] text-white border-slate-800"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 w-4.5 h-4.5 rounded flex items-center justify-center shrink-0 border ${
                      requireWhiteLabel
                        ? "bg-[#14B8A6] border-[#14B8A6] text-[#0A192F]"
                        : "bg-white border-slate-300"
                    }`}
                  >
                    {requireWhiteLabel && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span className="space-y-0.5">
                    <span className="block text-xs sm:text-sm font-bold">
                      Require 100% White-Label / Unbranded Return Dispatch
                    </span>
                    <span
                      className={`block text-[11px] sm:text-xs ${
                        requireWhiteLabel ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      Plain unbranded sleeves and courier packaging with zero direct contact with your end-clients.
                    </span>
                  </span>
                </button>
              </div>

              {/* Optional Note */}
              <div className="space-y-1.5">
                <label
                  htmlFor="b2b-additional-notes"
                  className="block text-xs font-bold text-[#0A192F]"
                >
                  Optional Note (Specific State HRD, Urgent File Details, or Billing Question)
                </label>
                <textarea
                  ref={additionalNotesRef}
                  id="b2b-additional-notes"
                  rows={3}
                  maxLength={260}
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="e.g., 4 urgent MEA degrees + 1 Kerala HRD file this week"
                  className="w-full min-h-[82px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-teal-500/20 text-sm text-[#0A192F] placeholder:text-slate-400 leading-snug outline-none resize-none overflow-hidden"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="flex items-start gap-2 text-xs font-semibold text-red-800 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
                >
                  <AlertCircle
                    className="w-4 h-4 text-red-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{formError}</span>
                </p>
              )}

              {submittedSummary && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2"
                >
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-900">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {submittedSummary.isUrgent
                        ? `Urgent B2B Cutoff Request Prepared for ${submittedSummary.company} (${submittedSummary.city})`
                        : `B2B Rate Card Request Prepared for ${submittedSummary.company} (${submittedSummary.city})`}
                    </span>
                  </div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    If WhatsApp did not open automatically, tap the link below or call our New Delhi desk at{" "}
                    <strong className="tabular-nums">
                      {BUSINESS_CONFIG.displayPhone}
                    </strong>
                    .
                  </p>
                  <a
                    href={submittedSummary.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-900 underline underline-offset-2 hover:text-[#0A192F]"
                  >
                    <span>Open WhatsApp B2B Message Again</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  className={`flex-1 min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl text-white text-sm sm:text-base font-extrabold shadow-xs transition-colors cursor-pointer ${
                    urgencyMode === "urgent"
                      ? "bg-[#0A192F] hover:bg-slate-900"
                      : "bg-[#25D366] hover:bg-[#20bd5a]"
                  }`}
                >
                  <WhatsAppIcon
                    className={`w-5 h-5 shrink-0 ${
                      urgencyMode === "urgent" ? "text-[#25D366]" : "text-white"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {urgencyMode === "urgent"
                      ? "Send Urgent B2B Request on WhatsApp"
                      : "Send Request & Get B2B Rate Card on WhatsApp"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleResetForm}
                  className="min-h-[50px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </form>
          </section>

          {/* B2B OPERATIONAL PLAYBOOKS (HUB-AND-SPOKE SEO TOPIC CLUSTER) */}
          <section
            aria-labelledby="b2b-playbooks-heading"
            className="space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>05 · B2B Operational Playbooks &amp; SOPs</span>
                </p>
                <h2
                  id="b2b-playbooks-heading"
                  className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight"
                >
                  Practical Guides for Agency Owners, Counselors &amp; HR Teams
                </h2>
              </div>
              <a
                href="/blog"
                onClick={(e) => handleInternalLink(e, "/blog")}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors shrink-0"
              >
                <span>Browse Knowledge Centre</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  tag: "Travel & Visa Agencies",
                  title: "Bulk MEA Apostille Without Opening a Delhi Office",
                  desc: "White-label SOP, CCTV batch intake, and how to prevent client poaching when outsourcing from outside Delhi.",
                  href: "/blog/non-delhi-travel-visa-agents-bulk-mea-apostille-guide",
                },
                {
                  tag: "Study Abroad Consultants",
                  title: "Managing 20–100 Student Apostille & HRD Files in Peak Intake",
                  desc: "3-track triage (Delhi SDM vs. Italy DOV State HRD vs. Germany APS) and counselor pre-dispatch checks.",
                  href: "/blog/study-abroad-consultants-intake-season-bulk-hrd-apostille-playbook",
                },
                {
                  tag: "Manpower & Corporate HR",
                  title: "Bulk Gulf Attestation, Urgent Cutoffs & Itemized Billing SOP",
                  desc: "UAE, Saudi, Qatar 3-document bundles, realistic morning counter cutoffs, and Saudi Death Claim coordination.",
                  href: "/blog/manpower-agencies-corporate-hr-bulk-gulf-embassy-attestation-sop",
                },
              ].map((guide) => (
                <a
                  key={guide.href}
                  href={guide.href}
                  onClick={(e) => handleInternalLink(e, guide.href)}
                  className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#0F766E] p-5 flex flex-col justify-between gap-4 transition-colors shadow-2xs"
                >
                  <div className="space-y-2">
                    <span className="inline-block text-[10.5px] font-bold uppercase tracking-wider text-[#0F766E]">
                      {guide.tag}
                    </span>
                    <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0A192F] group-hover:text-[#0F766E] font-display leading-snug transition-colors">
                      {guide.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {guide.desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A192F] group-hover:text-[#0F766E]">
                    <span>Read Playbook</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* SECTION 6: B2B FREQUENTLY ASKED QUESTIONS */}
          <section aria-labelledby="b2b-faq-heading" className="space-y-5">
            <div className="max-w-3xl space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                06 · Agency &amp; Corporate Desk Questions
              </p>
              <h2
                id="b2b-faq-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight"
              >
                Frequently Asked Questions for B2B Partners
              </h2>
            </div>

            <FAQAccordion items={B2B_FAQS} />
          </section>

          {/* CALM RETAIL CUSTOMER REDIRECT — Zero Confusion If an Individual Applicant Lands Here */}
          <section
            aria-label="Individual Applicant Guidance"
            className="rounded-2xl bg-slate-100 border border-slate-200 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1 max-w-2xl">
              <p className="text-sm font-extrabold text-[#0A192F]">
                Looking for attestation for your own personal or student certificate?
              </p>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                This page is designed for agencies, consultancies, and corporate HR teams sending regular batches. Individual applicants can check their exact document route and transparent 4-layer fee breakdown directly below.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="/document-route-finder"
                onClick={(e) => handleInternalLink(e, "/document-route-finder")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A192F] hover:bg-slate-900 text-white text-xs font-bold transition-colors whitespace-nowrap"
              >
                <Compass
                  className="w-3.5 h-3.5 text-teal-300 shrink-0"
                  aria-hidden="true"
                />
                <span>Open Route Finder</span>
              </a>
              <a
                href="/pricing"
                onClick={(e) => handleInternalLink(e, "/pricing")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#0A192F] text-xs font-bold transition-colors whitespace-nowrap"
              >
                <ShieldCheck
                  className="w-3.5 h-3.5 text-[#0F766E] shrink-0"
                  aria-hidden="true"
                />
                <span>View Transparent Fees</span>
              </a>
            </div>
          </section>

          {/* Independent Consultancy Regulatory Disclaimer */}
          <DisclaimerBox />
        </main>
      </div>
    );
  }
);

B2BPartnersPage.displayName = "B2BPartnersPage";
export default B2BPartnersPage;
