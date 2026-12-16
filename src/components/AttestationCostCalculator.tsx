import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Building2,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck2,
  Info,
  Landmark,
  Link2,
  Lock,
  MapPin,
  Minus,
  Plus,
  ReceiptText,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getWhatsAppUrl } from "../config/business";
import {
  CALCULATOR_COUNTRIES,
  CALCULATOR_DOC_TYPES,
  CALCULATOR_PICKUP_ZONES,
  CALCULATOR_QUICK_PRESETS,
  calculateAttestationEstimate,
  type CalculatorDocType,
  type CalculatorPickupZone,
  type CalculatorQuickPreset,
  type CalculatorTimelineStage,
} from "../data/costTimelineCalculator";
import { useDelhiDeskStatus } from "../utils/deskHours";
import { CalculatorCountryCombobox } from "./CalculatorCountryCombobox";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface AttestationCostCalculatorProps {
  variant?: "standalone" | "embedded";
  onNavigate?: (path: string) => void;
  defaultCountryId?: string;
  externalCountrySelection?: { countryId: string; nonce: number } | null;
}

const VALID_DOC_TYPES: CalculatorDocType[] = [
  "degree",
  "personal",
  "pcc",
  "commercial_export",
  "commercial_legal",
];

const VALID_PICKUP_ZONES: CalculatorPickupZone[] = [
  "delhi_ncr",
  "pan_india",
  "nri_abroad",
];

function classifyStageSegment(stage: CalculatorTimelineStage): {
  label: string;
  barClass: string;
  dotClass: string;
} {
  const title = stage.title.toLowerCase();
  if (title.includes("mea")) {
    return {
      label: "MEA Delhi",
      barClass: "bg-[#0F766E]",
      dotClass: "bg-[#0F766E]",
    };
  }
  if (
    title.includes("embassy") ||
    title.includes("mofa") ||
    title.includes("sacm") ||
    title.includes("cvasc") ||
    title.includes("consular")
  ) {
    return {
      label: "Embassy / MOFA",
      barClass: "bg-amber-500",
      dotClass: "bg-amber-500",
    };
  }
  if (
    title.includes("sdm") ||
    title.includes("hrd") ||
    title.includes("chamber") ||
    title.includes("aps")
  ) {
    return {
      label: title.includes("hrd")
        ? "State HRD"
        : title.includes("chamber")
        ? "Chamber"
        : "Pre-Auth (SDM)",
      barClass: "bg-[#0A192F]",
      dotClass: "bg-[#0A192F]",
    };
  }
  if (title.includes("courier") || title.includes("pickup")) {
    return {
      label: "Courier Transit",
      barClass: "bg-sky-500",
      dotClass: "bg-sky-500",
    };
  }
  return {
    label: title.includes("translation") ? "Translation" : "Prep",
    barClass: "bg-slate-400",
    dotClass: "bg-slate-400",
  };
}

export const AttestationCostCalculator: React.FC<
  AttestationCostCalculatorProps
> = ({
  variant = "standalone",
  onNavigate,
  defaultCountryId = "uae",
  externalCountrySelection,
}) => {
  const [countryId, setCountryId] = useState<string>(defaultCountryId);
  const [docType, setDocType] = useState<CalculatorDocType>("degree");
  const [requestedPreAuth, setRequestedPreAuth] = useState<"sdm" | "hrd">(
    "sdm"
  );
  const [pickupZone, setPickupZone] =
    useState<CalculatorPickupZone>("delhi_ncr");
  const [docCount, setDocCount] = useState<number>(1);
  const [needsTranslation, setNeedsTranslation] = useState<boolean>(false);
  const [isLaminated, setIsLaminated] = useState<boolean>(false);
  const [targetDeadlineIso, setTargetDeadlineIso] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [linkCopied, setLinkCopied] = useState<boolean>(false);
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const deskStatus = useDelhiDeskStatus();

  // Sync external country selection (e.g. clicking any row in the 2026 Quick Reference Table, even repeatedly)
  useEffect(() => {
    if (
      externalCountrySelection &&
      CALCULATOR_COUNTRIES.some(
        (c) => c.id === externalCountrySelection.countryId
      )
    ) {
      setCountryId(externalCountrySelection.countryId);
    }
  }, [externalCountrySelection]);

  // Read optional pre-fill URL params (?country=saudi&doc=degree&route=hrd&pickup=pan_india&qty=2&translation=1&laminated=1) on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    const qCountry = sp.get("country")?.toLowerCase().trim();
    const qDoc = sp.get("doc")?.toLowerCase().trim() as
      | CalculatorDocType
      | undefined;
    const qRoute = sp.get("route")?.toLowerCase().trim();
    const qPickup = sp.get("pickup")?.toLowerCase().trim() as
      | CalculatorPickupZone
      | undefined;
    const qQty = Number(sp.get("qty"));
    const qTranslation = sp.get("translation");
    const qLaminated = sp.get("laminated");

    if (qCountry && CALCULATOR_COUNTRIES.some((c) => c.id === qCountry)) {
      setCountryId(qCountry);
    }
    if (qDoc && VALID_DOC_TYPES.includes(qDoc)) {
      setDocType(qDoc);
    }
    if (qRoute === "sdm" || qRoute === "hrd") {
      setRequestedPreAuth(qRoute);
    }
    if (qPickup && VALID_PICKUP_ZONES.includes(qPickup)) {
      setPickupZone(qPickup);
    }
    if (!Number.isNaN(qQty) && qQty >= 1 && qQty <= 10) {
      setDocCount(Math.floor(qQty));
    }
    if (qTranslation === "1" || qTranslation === "true") {
      setNeedsTranslation(true);
    }
    if (qLaminated === "1" || qLaminated === "true") {
      setIsLaminated(true);
    }
  }, []);

  const estimate = useMemo(
    () =>
      calculateAttestationEstimate({
        countryId,
        docType,
        requestedPreAuth,
        pickupZone,
        docCount,
        needsTranslation,
        isLaminated,
      }),
    [
      countryId,
      docType,
      requestedPreAuth,
      pickupZone,
      docCount,
      needsTranslation,
      isLaminated,
    ]
  );

  // Honest deadline feasibility check against the user's flight / VFS / joining date
  const deadlineVerdict = useMemo(() => {
    if (!targetDeadlineIso) return null;
    if (targetDeadlineIso >= estimate.readyMaxDateIso) {
      return {
        tone: "comfortable" as const,
        label: "Comfortable Buffer",
        detail: `Your target date gives enough working days to complete all ${estimate.stages.length} stages smoothly if you submit within 1–2 days.`,
      };
    }
    if (targetDeadlineIso >= estimate.readyMinDateIso) {
      return {
        tone: "tight" as const,
        label: "Tight Window — Start Immediately",
        detail:
          "Feasible on the faster end of processing, provided scans are verified today with zero name mismatch or lamination delays.",
      };
    }
    return {
      tone: "urgent" as const,
      label: "Urgent Deadline — Confirm Live Counter Queue First",
      detail:
        "Standard processing may exceed your target date. Message our Mayur Vihar New Delhi desk on WhatsApp right away to check same-day filing feasibility.",
    };
  }, [
    targetDeadlineIso,
    estimate.readyMinDateIso,
    estimate.readyMaxDateIso,
    estimate.stages.length,
  ]);

  const applyPreset = (preset: CalculatorQuickPreset) => {
    setCountryId(preset.countryId);
    setDocType(preset.docType);
    setRequestedPreAuth(preset.requestedPreAuth);
    setPickupZone(preset.pickupZone);
    setNeedsTranslation(preset.needsTranslation);
    setIsLaminated(false);
    setDocCount(1);
  };

  const handleReset = () => {
    setCountryId(defaultCountryId);
    setDocType("degree");
    setRequestedPreAuth("sdm");
    setPickupZone("delhi_ncr");
    setDocCount(1);
    setNeedsTranslation(false);
    setIsLaminated(false);
    setTargetDeadlineIso("");
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(estimate.copyableSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = estimate.copyableSummary;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2200);
        }
      } catch {
        setCopied(false);
      }
    }
  };

  const handleCopyShareLink = async () => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams({
      country: countryId,
      doc: docType,
      route: requestedPreAuth,
      pickup: pickupZone,
      qty: String(docCount),
    });
    if (needsTranslation) params.set("translation", "1");
    if (isLaminated) params.set("laminated", "1");
    const shareUrl = `${window.location.origin}/apostille-attestation-cost-calculator?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = shareUrl;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) {
          setLinkCopied(true);
          window.setTimeout(() => setLinkCopied(false), 2200);
        }
      } catch {
        setLinkCopied(false);
      }
    }
  };

  const timelineSegments = useMemo(() => {
    const activeStages = estimate.stages.filter((s) => s.maxDays > 0);
    const totalMax = activeStages.reduce((sum, s) => sum + s.maxDays, 0);
    if (totalMax <= 0) return [];
    return activeStages.map((stage) => {
      const meta = classifyStageSegment(stage);
      const pct = Math.max(8, Math.round((stage.maxDays / totalMax) * 100));
      return {
        key: `${stage.stageNumber}-${stage.title}`,
        label: meta.label,
        daysLabel: stage.daysLabel,
        barClass: meta.barClass,
        dotClass: meta.dotClass,
        pct,
      };
    });
  }, [estimate.stages]);

  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(href);
  };

  const isEmbedded = variant === "embedded";
  const todayIso = useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getDate()).padStart(2, "0")}`;
  }, []);

  const whatsappMessageWithDeadline = targetDeadlineIso
    ? `${estimate.whatsappMessage}\n• My Target Flight / VFS / Joining Date: ${targetDeadlineIso}`
    : estimate.whatsappMessage;

  return (
    <section
      id="cost-timeline-calculator"
      aria-labelledby="cost-calculator-heading"
      className={
        isEmbedded
          ? "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-2"
          : "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
      }
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-semibold text-[#0F766E] flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              Interactive Estimator · Official 2026 MEA, HRD &amp; Embassy
              Schedules
            </span>
          </p>
          <h2
            id="cost-calculator-heading"
            className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-[#0A192F] font-display tracking-tight leading-tight text-balance"
          >
            {isEmbedded
              ? "Calculate Your Official Statutory Fees & Exact Processing Days"
              : "Configure Your Document Details for an Instant Breakdown"}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Pick a common scenario below or customize your country, document
            category, and pickup city. Official bilateral treaty rules (Hague,
            Saudi SACM, Qatar State HRD, and Germany/China Article 12) apply
            automatically.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-slate-200 bg-white hover:border-slate-300 text-xs font-semibold text-slate-700 hover:text-[#0A192F] transition-colors cursor-pointer whitespace-nowrap self-start md:self-end shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Reset Estimator</span>
        </button>
      </div>

      {/* 6 One-Tap Real-Life Presets (Instant Cognitive Relief for First-Time Visitors) */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6"
        aria-label="Common attestation presets"
      >
        {CALCULATOR_QUICK_PRESETS.map((preset) => {
          const isActive =
            countryId === preset.countryId &&
            docType === preset.docType &&
            pickupZone === preset.pickupZone;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`text-left px-3.5 py-2.5 min-h-[54px] rounded-xl border transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#0A192F] text-white border-[#0A192F]"
                  : "bg-white text-[#0A192F] border-slate-200 hover:border-[#0F766E]"
              }`}
            >
              <p className="text-xs sm:text-[13px] font-extrabold leading-snug">
                {preset.label}
              </p>
              <p
                className={`text-[11px] leading-snug mt-0.5 truncate ${
                  isActive ? "text-teal-200" : "text-slate-500"
                }`}
              >
                {preset.sublabel}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main 2-Column Calculator Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (6 cols): 4-Step Input Controls */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-6">
          {/* Step 1: Destination Country */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="calc-country-select"
                className="text-sm font-extrabold text-[#0A192F] flex items-center gap-2"
              >
                <span className="text-xs font-bold text-[#0F766E] tabular-nums">
                  01.
                </span>
                <span>Destination Country</span>
              </label>
              <span className="text-xs text-slate-500">
                {estimate.country.group}
              </span>
            </div>

            <CalculatorCountryCombobox
              id="calc-country-select"
              value={countryId}
              onChange={setCountryId}
            />

            {/* Quick-Tap Popular Country Shortcuts */}
            <div
              className="flex flex-wrap gap-1.5 pt-0.5"
              aria-label="Popular destination shortcuts"
            >
              {[
                { id: "uae", label: "UAE" },
                { id: "saudi", label: "Saudi Arabia" },
                { id: "qatar", label: "Qatar" },
                { id: "italy", label: "Italy" },
                { id: "uk", label: "UK" },
                { id: "canada", label: "Canada" },
                { id: "germany", label: "Germany" },
                { id: "china", label: "China" },
                { id: "vietnam", label: "Vietnam" },
              ].map((quick) => {
                const active = countryId === quick.id;
                return (
                  <button
                    key={quick.id}
                    type="button"
                    onClick={() => setCountryId(quick.id)}
                    className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                      active
                        ? "bg-[#0A192F] text-white border-[#0A192F]"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0F766E] hover:text-[#0F766E]"
                    }`}
                  >
                    {quick.label}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Step 2: Document Type */}
          <div className="space-y-2.5">
            <p className="text-sm font-extrabold text-[#0A192F] flex items-center gap-2">
              <span className="text-xs font-bold text-[#0F766E] tabular-nums">
                02.
              </span>
              <span>Document Category</span>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CALCULATOR_DOC_TYPES.map((doc) => {
                const selected = docType === doc.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setDocType(doc.id)}
                    className={`text-left p-3 min-h-[58px] rounded-xl border transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#0A192F] text-white border-[#0A192F]"
                        : "bg-white text-slate-800 border-slate-200 hover:border-[#0F766E] hover:bg-slate-50/60"
                    }`}
                  >
                    <p className="text-xs sm:text-[13px] font-bold leading-snug">
                      {doc.shortLabel}
                    </p>
                    <p
                      className={`text-[11px] leading-snug mt-0.5 line-clamp-1 ${
                        selected ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {doc.examples}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Step 3: Pre-Authentication Route (Smart Auto-Lock for Mandatory Rules) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-[#0A192F] flex items-center gap-2">
                <span className="text-xs font-bold text-[#0F766E] tabular-nums">
                  03.
                </span>
                <span>Pre-Authentication Route</span>
              </p>
              {estimate.routeWasLocked && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800">
                  <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>Auto-Applied by Official Rule</span>
                </span>
              )}
            </div>

            {estimate.routeWasLocked ? (
              <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3.5 text-xs text-slate-800 leading-relaxed flex items-start gap-2.5">
                <Info
                  className="w-4 h-4 text-amber-800 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-0.5">
                  <p className="font-bold text-[#0A192F]">
                    {estimate.effectiveRoute === "hrd"
                      ? "Issuing-State HRD Locked (Mandatory)"
                      : estimate.effectiveRoute === "chamber"
                      ? "Chamber of Commerce Locked (Commercial Route)"
                      : estimate.effectiveRoute === "rpo_direct"
                      ? "Direct RPO / PSK PCC → MEA (SDM Bypassed)"
                      : estimate.effectiveRoute === "germany_civil"
                      ? "German Mission / Standesamt Route (No MEA Apostille)"
                      : "Germany APS India / Anabin H+ Route (No MEA Apostille)"}
                  </p>
                  <p className="text-slate-700">{estimate.routeLockReason}</p>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                  role="radiogroup"
                  aria-label="Choose pre-authentication route"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={requestedPreAuth === "sdm"}
                    onClick={() => setRequestedPreAuth("sdm")}
                    className={`text-left p-3.5 min-h-[64px] rounded-xl border transition-colors cursor-pointer ${
                      requestedPreAuth === "sdm"
                        ? "bg-teal-50/70 border-[#0F766E] text-[#0A192F]"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-[13px] font-extrabold">
                        Delhi SDM Fast-Track
                      </span>
                      <span className="text-[11px] font-bold text-[#0F766E] tabular-nums">
                        1–2 Days
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                      Fastest pan-India route; bypasses university HRD wait
                      where accepted.
                    </p>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={requestedPreAuth === "hrd"}
                    onClick={() => setRequestedPreAuth("hrd")}
                    className={`text-left p-3.5 min-h-[64px] rounded-xl border transition-colors cursor-pointer ${
                      requestedPreAuth === "hrd"
                        ? "bg-teal-50/70 border-[#0F766E] text-[#0A192F]"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-[13px] font-extrabold">
                        Issuing-State HRD / Home
                      </span>
                      <span className="text-[11px] font-bold text-slate-600 tabular-nums">
                        7–18 Days
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                      Required when employer, consulate, or DOV strictly
                      mandates State HRD.
                    </p>
                  </button>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-3 space-y-1.5 text-[11.5px] leading-snug text-slate-700">
                  <p className="font-bold text-[#0A192F] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
                    <span>
                      {requestedPreAuth === "sdm"
                        ? "Fastest Route Selected: Saves 6–16 Working Days vs. State HRD"
                        : "Official Issuing-State HRD Selected (Charged Strictly at Actuals)"}
                    </span>
                  </p>
                  <p>
                    {requestedPreAuth === "sdm"
                      ? "Delhi SDM bypasses university verification fees (₹500–₹3,500+) wherever accepted. Note: India's online e-Sanad portal takes 15–20 working days (and requires digital university records), whereas our physical Delhi SDM + MEA desk completes in 2–4 working days."
                      : "Official university/HRD receipts are shared directly with you. If your employer or consulate accepts Delhi SDM instead, switching to SDM above saves 6–16 working days."}
                  </p>
                </div>
              </div>
            )}
          </div>

          <hr className="border-slate-100" />

          {/* Step 4: Pickup Location, Quantity & Practical Conditions */}
          <div className="space-y-4">
            <p className="text-sm font-extrabold text-[#0A192F] flex items-center gap-2">
              <span className="text-xs font-bold text-[#0F766E] tabular-nums">
                04.
              </span>
              <span>Pickup Location, Quantity &amp; Document Condition</span>
            </p>

            {/* Pickup Zones */}
            <div className="space-y-2">
              {CALCULATOR_PICKUP_ZONES.map((zone) => {
                const selected = pickupZone === zone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setPickupZone(zone.id)}
                    className={`w-full text-left px-3.5 py-2.5 min-h-[52px] rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      selected
                        ? "bg-teal-50/70 border-[#0F766E] text-[#0A192F]"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <MapPin
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          selected ? "text-[#0F766E]" : "text-slate-400"
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-xs sm:text-[13px] font-bold leading-snug">
                          {zone.label}
                        </p>
                        <p className="text-[11px] text-slate-500 leading-snug truncate">
                          {zone.sublabel}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-[#0F766E] tabular-nums whitespace-nowrap shrink-0">
                      {zone.maxTransitDays === 0
                        ? "+0 Days"
                        : `+${zone.minTransitDays}–${zone.maxTransitDays} Days`}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Document Quantity + Checkboxes Row */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
              {/* Quantity Stepper */}
              <div className="sm:col-span-5 rounded-xl border border-slate-200 px-3.5 py-2.5 flex items-center justify-between gap-2 bg-slate-50/50">
                <div>
                  <p className="text-xs font-bold text-[#0A192F]">Documents</p>
                  <p className="text-[11px] text-slate-500">Quantity</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Decrease document count"
                    disabled={docCount <= 1}
                    onClick={() => setDocCount((c) => Math.max(1, c - 1))}
                    className="w-9 h-9 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-40 flex items-center justify-center text-[#0A192F] cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-7 text-center text-sm font-extrabold text-[#0A192F] tabular-nums">
                    {docCount}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase document count"
                    disabled={docCount >= 10}
                    onClick={() => setDocCount((c) => Math.min(10, c + 1))}
                    className="w-9 h-9 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-40 flex items-center justify-center text-[#0A192F] cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Practical Condition Toggles */}
              <div className="sm:col-span-7 flex flex-col justify-center gap-2">
                <label className="flex items-center gap-2.5 px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 hover:border-slate-300 bg-white cursor-pointer text-xs font-semibold text-slate-800 select-none">
                  <input
                    type="checkbox"
                    checked={needsTranslation}
                    onChange={(e) => setNeedsTranslation(e.target.checked)}
                    className="w-4 h-4 accent-[#0F766E] rounded cursor-pointer"
                  />
                  <span>Add Certified / Sworn Translation (+1–2 days)</span>
                </label>

                <label className="flex items-center gap-2.5 px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 hover:border-slate-300 bg-white cursor-pointer text-xs font-semibold text-slate-800 select-none">
                  <input
                    type="checkbox"
                    checked={isLaminated}
                    onChange={(e) => setIsLaminated(e.target.checked)}
                    className="w-4 h-4 accent-[#0F766E] rounded cursor-pointer"
                  />
                  <span>
                    Certificate back side is plastic-laminated (+1 day)
                  </span>
                </label>
              </div>
            </div>

            {/* Optional Target Flight / VFS / Joining Date Feasibility Checker */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <label
                  htmlFor="calc-deadline-input"
                  className="text-xs font-bold text-[#0A192F] flex items-center gap-1.5"
                >
                  <Calendar
                    className="w-3.5 h-3.5 text-[#0F766E] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Optional: Your Target Flight / VFS / Joining Date</span>
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    id="calc-deadline-input"
                    type="date"
                    min={todayIso}
                    value={targetDeadlineIso}
                    onChange={(e) => setTargetDeadlineIso(e.target.value)}
                    className="min-h-[38px] px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#0A192F] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                  />
                  {targetDeadlineIso && (
                    <button
                      type="button"
                      onClick={() => setTargetDeadlineIso("")}
                      className="text-[11px] font-semibold text-slate-500 hover:text-[#0A192F] px-1.5 py-1 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {deadlineVerdict && (
                <div
                  className={`rounded-lg px-3 py-2 text-xs leading-relaxed flex items-start gap-2 border ${
                    deadlineVerdict.tone === "comfortable"
                      ? "bg-teal-50/80 border-teal-200 text-slate-800"
                      : deadlineVerdict.tone === "tight"
                      ? "bg-amber-50/80 border-amber-200 text-slate-800"
                      : "bg-rose-50/80 border-rose-200 text-slate-800"
                  }`}
                >
                  {deadlineVerdict.tone === "comfortable" ? (
                    <CheckCircle2
                      className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertTriangle
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        deadlineVerdict.tone === "tight"
                          ? "text-amber-700"
                          : "text-rose-700"
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p className="font-bold text-[#0A192F]">
                      {deadlineVerdict.label}
                    </p>
                    <p className="text-slate-700">{deadlineVerdict.detail}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile-only smooth jump to live results ledger */}
            <button
              type="button"
              onClick={() =>
                resultsRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
              }
              className="lg:hidden w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0A192F] text-xs font-bold transition-colors cursor-pointer"
            >
              <span>
                View Your Estimate (
                {estimate.customTimelineHeadline ||
                  `${estimate.totalMinDays}–${estimate.totalMaxDays} Working Days`}
                )
              </span>
              <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN (6 cols): Instant Live Results Ledger */}
        <div
          ref={resultsRef}
          aria-live="polite"
          className="lg:col-span-6 lg:sticky lg:top-24 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs scroll-mt-24"
        >
          {/* Top Verdict Band */}
          <div className="bg-[#0A192F] text-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-teal-300">
                {estimate.country.name} · {estimate.docOption.shortLabel}
              </span>
              <span className="text-slate-300 tabular-nums">
                {docCount} {docCount === 1 ? "Document" : "Documents"}
              </span>
            </div>

            <div className="flex items-start gap-2.5 text-xs sm:text-[13px] font-semibold">
              {estimate.routeTone === "amber" ? (
                <AlertTriangle
                  className="w-4 h-4 text-amber-300 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <CheckCircle2
                  className="w-4 h-4 text-teal-300 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
              <span
                className={
                  estimate.routeTone === "amber"
                    ? "text-amber-200"
                    : "text-white"
                }
              >
                {estimate.routeBadgeLabel}
              </span>
            </div>

            {/* 2 Dominant Headline Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl bg-white/8 border border-white/15 p-3.5">
                <p className="text-[11px] font-medium text-slate-300 flex items-center gap-1.5">
                  <Clock
                    className="w-3.5 h-3.5 text-teal-300"
                    aria-hidden="true"
                  />
                  <span>Estimated Total Timeline</span>
                </p>
                {estimate.customTimelineHeadline ? (
                  <p className="text-base sm:text-lg font-extrabold text-white font-display tabular-nums mt-1 leading-snug">
                    {estimate.customTimelineHeadline}
                  </p>
                ) : (
                  <p className="text-xl sm:text-2xl font-extrabold text-white font-display tabular-nums mt-1">
                    {estimate.totalMinDays} – {estimate.totalMaxDays}{" "}
                    <span className="text-sm font-semibold text-slate-200">
                      Working Days
                    </span>
                  </p>
                )}
                <p className="text-[11px] text-teal-200 font-medium mt-1 tabular-nums">
                  {estimate.effectiveRoute === "aps_direct"
                    ? "Direct APS India / Anabin process"
                    : `Est. Ready: ${estimate.readyDateRangeLabel} (Mon–Fri)`}
                </p>
              </div>

              <div className="rounded-xl bg-white/8 border border-white/15 p-3.5">
                <p className="text-[11px] font-medium text-slate-300 flex items-center gap-1.5">
                  <Landmark
                    className="w-3.5 h-3.5 text-teal-300"
                    aria-hidden="true"
                  />
                  <span>Official MEA Statutory Fee</span>
                </p>
                <p className="text-base sm:text-lg font-extrabold text-white font-display tabular-nums mt-1 leading-snug">
                  {estimate.meaGovernmentFeeHeadline}
                </p>
                <p className="text-[11px] text-slate-300 mt-1">
                  Plus HRD / Embassy at actuals &amp; flat desk fee
                </p>
              </div>
            </div>
          </div>

          {/* 4-Layer Official Breakdown & Stage-by-Stage Timeline */}
          <div className="p-5 sm:p-6 space-y-5">
            {/* Visual Proportional Timeline Breakdown Bar (Instant Clarity on Where the Days Go) */}
            {timelineSegments.length > 0 && (
              <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-extrabold text-[#0A192F] uppercase tracking-wider">
                    Where the Working Days Go
                  </span>
                  <span className="font-semibold text-slate-500 tabular-nums">
                    {estimate.totalMinDays}–{estimate.totalMaxDays} Working Days Total
                  </span>
                </div>
                <div
                  className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden flex gap-0.5"
                  role="img"
                  aria-label={`Timeline breakdown across ${timelineSegments.length} processing stages`}
                >
                  {timelineSegments.map((seg) => (
                    <div
                      key={seg.key}
                      style={{ flexGrow: seg.pct }}
                      title={`${seg.label}: ${seg.daysLabel}`}
                      className={`${seg.barClass} h-full first:rounded-l-full last:rounded-r-full transition-all duration-300`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] text-slate-700">
                  {timelineSegments.map((seg) => (
                    <span key={seg.key} className="inline-flex items-center gap-1.5">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${seg.dotClass}`}
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-[#0A192F]">
                        {seg.label}
                      </span>
                      <span className="text-slate-500 tabular-nums">
                        ({seg.daysLabel.replace(" Working Days", "d").replace(" Working Day", "d")})
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Step-by-Step Timeline & Official Fee Rows */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold text-[#0A192F] tracking-wide">
                  Stage-by-Stage Official Fees &amp; Timeline
                </h3>
                <span className="text-[11px] text-slate-500 tabular-nums">
                  {estimate.stages.length} Stages · Excl. Govt Holidays
                </span>
              </div>

              <ol className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                {estimate.stages.map((stage) => (
                  <li
                    key={`${stage.stageNumber}-${stage.title}`}
                    className="p-3.5 bg-white hover:bg-slate-50/60 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-xs sm:text-[13px] font-extrabold text-[#0A192F] leading-snug">
                          <span className="text-[#0F766E] tabular-nums mr-1.5">
                            0{stage.stageNumber}.
                          </span>
                          {stage.title}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {stage.authority}
                        </p>
                      </div>
                      <span className="text-[11px] font-bold text-[#0A192F] tabular-nums whitespace-nowrap shrink-0">
                        {stage.daysLabel}
                      </span>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 text-[11.5px]">
                      <span className="font-bold text-[#0F766E] tabular-nums">
                        {stage.officialFeeHeadline}
                      </span>
                      <span className="text-slate-600 sm:text-right leading-snug max-w-sm">
                        {stage.officialFeeDetail}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Layer 4 Transparency Box (Zero Hidden Fees Promise) */}
            <div className="rounded-xl bg-teal-50/70 border border-teal-200/90 p-3.5 flex items-start gap-2.5">
              <ShieldCheck
                className="w-4.5 h-4.5 text-[#0F766E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-xs text-slate-700 leading-relaxed space-y-0.5">
                <p className="font-extrabold text-[#0A192F]">
                  Layer 4 · Fatima Global Coordination Fee (Confirmed in
                  Writing)
                </p>
                <p>
                  Includes free WhatsApp scan audit, CCTV unboxing at our Mayur
                  Vihar Phase 1 New Delhi desk, acid-free protective sleeves
                  &amp; live FGA tracking.{" "}
                  <strong className="text-[#0A192F]">
                    100% refund of unspent govt fees
                  </strong>{" "}
                  if cancelled before submission.
                </p>
              </div>
            </div>

            {/* Smart Dynamic Rejection-Prevention Alerts */}
            {estimate.importantAlerts.length > 0 && (
              <div className="space-y-2">
                {estimate.importantAlerts.map((alert) => (
                  <div
                    key={alert}
                    className="rounded-xl bg-amber-50/70 border border-amber-200/80 px-3.5 py-2.5 text-xs text-slate-800 leading-relaxed flex items-start gap-2"
                  >
                    <AlertTriangle
                      className="w-4 h-4 text-amber-800 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{alert}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Real-Time New Delhi IST Desk Status + Zero-Risk Reassurance */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-[11.5px]">
              <div className="flex items-center gap-2 font-semibold text-[#0A192F]">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    deskStatus?.isOpen ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {deskStatus
                    ? deskStatus.shortLabel
                    : "New Delhi Desk · Mon–Sat 9:30 AM–6:30 PM IST"}
                </span>
              </div>
              <span className="text-slate-600">
                No originals needed to quote — send a phone scan first
              </span>
            </div>

            {/* Primary Conversion Action + Copy Breakdown + Copy Share Link */}
            <div className="pt-1 space-y-2.5">
              <a
                href={getWhatsAppUrl(whatsappMessageWithDeadline)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-4 sm:px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold text-center leading-snug transition-colors shadow-xs"
              >
                <WhatsAppIcon
                  aria-hidden="true"
                  className="w-4.5 h-4.5 text-white shrink-0"
                />
                <span>Get Exact Written Total on WhatsApp</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0"
                  aria-hidden="true"
                />
              </a>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 bg-white hover:border-[#0A192F] text-[#0A192F] text-xs font-bold transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-[#0F766E] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Copy Breakdown</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 bg-white hover:border-[#0A192F] text-[#0A192F] text-xs font-bold transition-colors cursor-pointer"
                >
                  {linkCopied ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-[#0F766E] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Copy Share Link</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                <a
                  href={estimate.recommendedGuideHref}
                  onClick={(e) =>
                    handleInternalLink(e, estimate.recommendedGuideHref)
                  }
                  className="inline-flex items-center gap-1 font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors"
                >
                  <FileCheck2
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{estimate.recommendedGuideLabel}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </a>

                {!isEmbedded ? (
                  <a
                    href="/pricing"
                    onClick={(e) => handleInternalLink(e, "/pricing")}
                    className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-[#0A192F] transition-colors"
                  >
                    <ReceiptText
                      className="w-3.5 h-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Compare Full 8-Route Matrix</span>
                  </a>
                ) : (
                  <a
                    href="/apostille-attestation-cost-calculator"
                    onClick={(e) =>
                      handleInternalLink(
                        e,
                        "/apostille-attestation-cost-calculator"
                      )
                    }
                    className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-[#0A192F] transition-colors"
                  >
                    <Building2
                      className="w-3.5 h-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Open Dedicated Calculator Page</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
