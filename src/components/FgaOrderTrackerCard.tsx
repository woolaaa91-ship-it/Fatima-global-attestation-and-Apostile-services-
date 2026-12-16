import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Search,
  Clock,
  AlertTriangle,
  Phone,
  RefreshCw,
  FileText,
  CheckCircle2,
  Send,
  HelpCircle,
  X,
  Stamp,
  Landmark,
  Building2,
  User,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  type FgaOrderRecord,
  type FgaMasterStage,
  FGA_ID_MAX_LENGTH,
  FGA_MASTER_TIMELINE_STAGES,
  FGA_MASTER_STAGE_INFO,
  mapStatusToMasterStage,
  lookupFgaOrderById,
  normalizeFgaIdInput,
  isValidFgaIdFormat,
  sanitizeFgaIdInputField,
} from "../utils/fgaTrackingStorage";
import { useClickThrottle, isBotSubmission } from "../utils/botProtection";
import { InvisibleTurnstile } from "./InvisibleTurnstile";
import { useOverlayBackHandler } from "../utils/overlayBackStack";

const MASTER_STAGE_ICONS: Record<
  FgaMasterStage,
  React.FC<{ className?: string }>
> = {
  Received: FileText,
  "Pre-Auth": Building2,
  MEA: Stamp,
  "Post-MEA": Landmark,
  Dispatched: Send,
};

interface FgaOrderTrackerCardProps {
  /** Optional callback triggered when URL query-param tracking auto-populates */
  onInitialLookup?: (hasQueryId: boolean) => void;
  /** Optional subtitle text shown above the 5-stage preview */
  timelineLabel?: string;
  /** Optional H2 heading displayed above the tracking input */
  heading?: string;
  /** Optional eyebrow label above the H2 heading */
  eyebrow?: string;
  /** Optional Tailwind classes for the outer section wrapper */
  containerClassName?: string;
}

export const FgaOrderTrackerCard: React.FC<FgaOrderTrackerCardProps> = ({
  onInitialLookup,
  timelineLabel = "5-Stage Document Authentication Timeline",
  heading = "Enter Your FGA Tracking ID to Check Live Status",
  eyebrow = "Fatima Global Attestation • Live Order Tracker",
  containerClassName = "lg:col-span-6",
}) => {
  const [fgaIdInput, setFgaIdInput] = useState<string>("");
  const [showRefHelpPopover, setShowRefHelpPopover] = useState<boolean>(false);
  const [websiteUrlHoneypot, setWebsiteUrlHoneypot] = useState<string>("");
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const { allowClick } = useClickThrottle(2000);
  const formMountedAtRef = useRef<number>(Date.now());
  const refHelpContainerRef = useRef<HTMLDivElement | null>(null);

  const [isLoadingOrder, setIsLoadingOrder] = useState<boolean>(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [trackedOrder, setTrackedOrder] = useState<FgaOrderRecord | null>(null);

  const closeRefHelpPopover = useCallback(() => {
    setShowRefHelpPopover(false);
  }, []);

  // Register help dialog in centralized Back / Escape stack
  useOverlayBackHandler(showRefHelpPopover, closeRefHelpPopover, {
    id: "fga-tracker-ref-help-popover",
    level: "dropdown",
  });

  useEffect(() => {
    if (!showRefHelpPopover) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        refHelpContainerRef.current &&
        !refHelpContainerRef.current.contains(event.target as Node)
      ) {
        setShowRefHelpPopover(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showRefHelpPopover]);

  const performTrackLookup = async (rawValue?: string) => {
    const query = (rawValue ?? fgaIdInput).trim();
    if (!query) {
      setTrackedOrder(null);
      setOrderError(
        "Please enter your FGA Tracking ID (for example: FGA-2026-1234) from your WhatsApp confirmation or receipt."
      );
      return;
    }

    const normalized = normalizeFgaIdInput(query);
    if (!isValidFgaIdFormat(normalized)) {
      setTrackedOrder(null);
      setOrderError(
        "Please check the ID format — FGA Tracking IDs look like FGA-2026-1234 (letters, numbers, and hyphens only)."
      );
      return;
    }

    setIsLoadingOrder(true);
    setOrderError(null);

    try {
      const found = await lookupFgaOrderById(normalized);

      if (found) {
        setTrackedOrder(found);
        setFgaIdInput(found.fgaId);
        setOrderError(null);
      } else {
        setTrackedOrder(null);
        setOrderError(
          "Tracking ID not found yet. Newly received files can take up to 24 hours to activate — message us on WhatsApp for an instant desk update."
        );
      }
    } catch {
      setTrackedOrder(null);
      setOrderError(
        "Unable to reach the live tracking server right now. Please check your internet connection and retry, or message your FGA ID on WhatsApp."
      );
    } finally {
      setIsLoadingOrder(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const idParam =
      params.get("id")?.trim() || params.get("ref")?.trim() || "";

    if (idParam) {
      const sanitized = sanitizeFgaIdInputField(idParam);
      setFgaIdInput(sanitized);
      performTrackLookup(sanitized);
      onInitialLookup?.(true);
    } else {
      onInitialLookup?.(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!allowClick(e)) {
      return;
    }
    if (isBotSubmission(websiteUrlHoneypot, formMountedAtRef.current)) {
      return;
    }
    performTrackLookup();
  };

  const formatDateTime = (iso: string) => {
    try {
      return new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  const activeMasterStage: FgaMasterStage | null = trackedOrder
    ? mapStatusToMasterStage(trackedOrder.status, trackedOrder.history)
    : null;

  const currentStageIndex = activeMasterStage
    ? FGA_MASTER_TIMELINE_STAGES.indexOf(activeMasterStage)
    : -1;

  const hasDelayAlert =
    trackedOrder &&
    (trackedOrder.status === "On Hold / Delay Reason" ||
      Boolean(trackedOrder.delayReason && trackedOrder.delayReason.trim()));

  return (
    <section
      aria-labelledby="card-a-title"
      className={`${containerClassName} min-w-0 w-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col`}
    >
      <div className="bg-[#0B2545] px-4 sm:px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 block">
            {eyebrow}
          </span>
          <h2
            id="card-a-title"
            className="text-base sm:text-xl font-bold text-white font-display mt-0.5 leading-snug"
          >
            {heading}
          </h2>
        </div>
        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-teal-300 shrink-0" aria-hidden="true">
          <Search className="w-5 h-5" aria-hidden="true" />
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-6">
        {/* Simple Input for FGA ID */}
        <form onSubmit={handleFormSubmit} className="space-y-3" noValidate>
          {/* 1. Invisible Honeypot Field */}
          <input
            type="text"
            name="website_url"
            value={websiteUrlHoneypot}
            onChange={(e) => setWebsiteUrlHoneypot(e.target.value)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          {/* 3. Invisible Cloudflare Turnstile */}
          <InvisibleTurnstile onVerify={setTurnstileToken} />
          <input
            type="hidden"
            name="cf-turnstile-response"
            value={turnstileToken}
            readOnly
          />

          <div
            ref={refHelpContainerRef}
            className="relative flex flex-wrap items-center justify-between gap-2"
          >
            <label
              htmlFor="tracking-id-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700"
            >
              Tracker No. / Receipt No. / FGA Document ID
            </label>
            <button
              type="button"
              onClick={() => setShowRefHelpPopover((prev) => !prev)}
              aria-expanded={showRefHelpPopover}
              aria-controls="ref-number-help-popover"
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-[#0B2545] transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span className="underline decoration-teal-500/60 underline-offset-2">
                Where to find your FGA ID
              </span>
            </button>

            {showRefHelpPopover && (
              <div
                id="ref-number-help-popover"
                role="dialog"
                aria-label="Where to find your FGA ID"
                className="w-full mt-1 rounded-xl bg-slate-900 text-white p-3.5 sm:p-4 shadow-lg border border-slate-700 text-xs space-y-2.5 z-20"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-bold text-amber-400">
                    <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>How to locate your FGA Tracking ID</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowRefHelpPopover(false)}
                    aria-label="Close help"
                    className="text-slate-400 hover:text-white p-0.5 rounded-md transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <ul className="space-y-1.5 text-slate-200 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400 font-bold shrink-0">1.</span>
                    <span>
                      <strong className="text-white">
                        WhatsApp Update Message:
                      </strong>{" "}
                      Check the message sent by our New Delhi desk (e.g.,{" "}
                      <span className="font-mono text-amber-300 font-semibold">
                        FGA-2026-1234
                      </span>
                      ).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400 font-bold shrink-0">2.</span>
                    <span>
                      <strong className="text-white">
                        Acknowledgment Receipt:
                      </strong>{" "}
                      Printed at the top-right corner of your Fatima Global
                      Attestation receipt.
                    </span>
                  </li>
                </ul>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="tracking-id-input"
              type="text"
              value={fgaIdInput}
              maxLength={FGA_ID_MAX_LENGTH}
              onChange={(e) => {
                setFgaIdInput(sanitizeFgaIdInputField(e.target.value));
                if (orderError) setOrderError(null);
              }}
              placeholder="e.g. FGA-2026-1234 (Tracker / Receipt No.)"
              autoComplete="off"
              spellCheck={false}
              className="flex-1 min-w-0 px-4 py-3 text-sm font-mono font-bold uppercase tracking-wider rounded-xl border border-slate-300 bg-slate-50 text-[#0B2545] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white transition-all"
            />
            <button
              type="submit"
              disabled={isLoadingOrder}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold text-white bg-[#0B2545] hover:bg-[#0F766E] disabled:opacity-60 rounded-xl shadow-xs transition-colors shrink-0 cursor-pointer"
            >
              {isLoadingOrder ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-teal-300" aria-hidden="true" />
                  <span>Checking...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 text-[#F3C969]" aria-hidden="true" />
                  <span>Track</span>
                </>
              )}
            </button>
          </div>

          {/* Clear Instructions & Fallback WhatsApp CTA directly below the input */}
          <div className="space-y-2.5 pt-0.5">
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Example:{" "}
              <span className="font-mono font-bold text-[#0B2545]">
                FGA-2026-1234
              </span>
              . Please note that it may take 24 hours after document receipt for
              the status to become active.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl bg-teal-50/70 border border-teal-200/80 px-3.5 py-2.5">
              <span className="text-xs font-semibold text-[#0B2545]">
                Can&apos;t find your ID? WhatsApp us your registered mobile
                number.
              </span>
              <a
                href={getWhatsAppUrl(
                  "Hello Fatima Global Attestation, I can't find my FGA Tracking ID. My registered mobile number is: "
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-extrabold shrink-0 transition-colors shadow-2xs"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" />
                <span>WhatsApp Registered Mobile</span>
              </a>
            </div>
          </div>

          {/* Statutory Interim Status & Legal Purpose Note */}
          <p className="text-[11px] sm:text-xs text-slate-600 bg-amber-50/70 border border-amber-200/80 rounded-lg px-3 py-2 leading-relaxed">
            <strong className="text-amber-900">Note:</strong> The status
            indicated above is up to the time it was last updated and is meant
            for interim information only. For any further query, you may contact
            our New Delhi desk at{" "}
            <a
              href={`tel:${BUSINESS_CONFIG.telPhone}`}
              className="font-bold text-[#0B2545] underline decoration-teal-600/60"
            >
              {BUSINESS_CONFIG.displayPhone}
            </a>
            . The indicated status cannot be used for any legal purpose.
          </p>
        </form>

        {/* Screen-Reader Polite Status Announcer for Processing & Loaded Order States */}
        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {isLoadingOrder
            ? "Checking your document tracking status. Please wait."
            : trackedOrder
            ? `Order ${trackedOrder.fgaId} found. Current status: ${trackedOrder.status}.`
            : ""}
        </div>

        {/* Not Found Error Message */}
        {orderError && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 border border-red-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-red-900"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <p className="font-bold leading-relaxed">{orderError}</p>
            </div>
            <a
              href={getWhatsAppUrl(
                `Hi Fatima Global Attestation, I am trying to track my document (${
                  fgaIdInput || "FGA ID"
                }). Please share my live status.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold shrink-0 transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
              <span>Contact Us on WhatsApp</span>
            </a>
          </div>
        )}

        {/* 5-STAGE TIMELINE (Received -> Pre-Auth -> MEA -> Post-MEA -> Dispatched) */}
        {trackedOrder ? (
          <div
            aria-live="polite"
            className="rounded-2xl border-2 border-[#0F766E]/30 bg-gradient-to-b from-teal-50/40 to-white p-4 sm:p-6 space-y-6 shadow-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  FGA Tracking Reference
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-lg sm:text-xl font-extrabold font-mono text-[#0B2545] tracking-wider">
                    {trackedOrder.fgaId}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg">
                    <User className="w-3.5 h-3.5 text-[#0F766E]" />
                    <span>{trackedOrder.customerName}</span>
                  </span>
                </div>
              </div>

              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-extrabold self-start sm:self-auto shadow-2xs ${
                  hasDelayAlert
                    ? "bg-amber-600 text-white"
                    : "bg-[#0B2545] text-white"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full animate-pulse ${
                    hasDelayAlert ? "bg-amber-200" : "bg-[#25D366]"
                  }`}
                  aria-hidden="true"
                />
                <span>Current Status: {trackedOrder.status}</span>
              </div>
            </div>

            {hasDelayAlert && (
              <div
                role="alert"
                className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 sm:p-5 flex items-start gap-3.5 text-amber-950 shadow-xs"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="space-y-1 flex-1 min-w-0">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900 block">
                    Important Processing Update · On Hold / Delay Notice
                  </span>
                  <p className="text-sm sm:text-base font-extrabold text-[#0B2545]">
                    Reason:{" "}
                    {trackedOrder.delayReason ||
                      "Temporarily on hold — please contact our Delhi desk for details."}
                  </p>
                  <p className="text-xs text-amber-900 leading-relaxed">
                    Your original document is safely stored at our Mayur Vihar
                    Phase 1, New Delhi desk. Processing will resume
                    automatically on the next working slot.
                  </p>
                </div>
              </div>
            )}

            <ol
              className="grid grid-cols-5 gap-1 sm:gap-2 list-none m-0 p-0"
              aria-label="Order progress stages"
            >
              {FGA_MASTER_TIMELINE_STAGES.map((stage, idx) => {
                const isCompleted = idx < currentStageIndex;
                const isCurrent = idx === currentStageIndex;
                const stageStateLabel = isCompleted
                  ? "completed"
                  : isCurrent
                  ? hasDelayAlert
                    ? "current stage, on hold"
                    : "current stage"
                  : "upcoming";
                return (
                  <li
                    key={stage}
                    aria-current={isCurrent ? "step" : undefined}
                    className="space-y-1.5 text-center min-w-0"
                  >
                    <div
                      aria-hidden="true"
                      className={`h-2 rounded-full transition-all ${
                        isCompleted
                          ? "bg-emerald-500"
                          : isCurrent
                          ? hasDelayAlert
                            ? "bg-amber-500 ring-2 ring-amber-300"
                            : "bg-[#0F766E] ring-2 ring-[#F3C969]"
                          : "bg-slate-200"
                      }`}
                    />
                    <span
                      className={`block text-[9.5px] sm:text-xs font-bold leading-tight break-words ${
                        isCurrent
                          ? "text-[#0B2545] font-extrabold"
                          : isCompleted
                          ? "text-emerald-700"
                          : "text-slate-400"
                      }`}
                    >
                      {stage}
                      <span className="sr-only"> ({stageStateLabel})</span>
                    </span>
                  </li>
                );
              })}
            </ol>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <h3 className="font-extrabold uppercase tracking-wider text-[#0B2545]">
                  {timelineLabel}
                </h3>
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#0F766E]" />
                  <span>Updated {formatDateTime(trackedOrder.updatedAt)}</span>
                </span>
              </div>

              <ol className="space-y-2.5">
                {FGA_MASTER_TIMELINE_STAGES.map((stage, idx) => {
                  const isCompleted = idx < currentStageIndex;
                  const isCurrent = idx === currentStageIndex;
                  const StageIcon = MASTER_STAGE_ICONS[stage];
                  const info = FGA_MASTER_STAGE_INFO[stage];

                  return (
                    <li
                      key={stage}
                      aria-current={isCurrent ? "step" : undefined}
                      className={`rounded-xl border p-3.5 sm:p-4 transition-all flex items-start gap-3.5 ${
                        isCurrent
                          ? "bg-[#0B2545] text-white border-[#0B2545] shadow-md ring-2 ring-[#F3C969]/70"
                          : isCompleted
                          ? "bg-emerald-50/70 border-emerald-200 text-slate-900"
                          : "bg-slate-50/70 border-slate-200/80 text-slate-400 opacity-75"
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                          isCurrent
                            ? "bg-[#0F766E] text-[#F3C969] ring-2 ring-[#F3C969]/50"
                            : isCompleted
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-200 text-slate-500"
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <StageIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-sm sm:text-base font-extrabold font-display ${
                                isCurrent
                                  ? "text-white"
                                  : isCompleted
                                  ? "text-emerald-950"
                                  : "text-slate-600"
                              }`}
                            >
                              {idx + 1}. {stage}
                            </span>
                            <span
                              className={`text-[11px] font-medium ${
                                isCurrent
                                  ? "text-teal-200"
                                  : isCompleted
                                  ? "text-emerald-700"
                                  : "text-slate-400"
                              }`}
                            >
                              — {info.title}
                            </span>
                          </div>

                          {isCurrent && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#25D366] text-white text-[10px] font-extrabold uppercase tracking-wider">
                              Active: {trackedOrder.status}
                            </span>
                          )}
                          {isCompleted && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                              Completed
                            </span>
                          )}
                        </div>

                        <p
                          className={`text-xs mt-1 leading-relaxed ${
                            isCurrent
                              ? "text-slate-200"
                              : isCompleted
                              ? "text-slate-600"
                              : "text-slate-400"
                          }`}
                        >
                          {info.subtitle}
                        </p>

                        <span
                          className={`inline-block mt-1.5 text-[10.5px] font-semibold ${
                            isCurrent
                              ? "text-[#F3C969]"
                              : isCompleted
                              ? "text-emerald-700"
                              : "text-slate-400"
                          }`}
                        >
                          Includes: {info.includedProcesses}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setTrackedOrder(null);
                  setFgaIdInput("");
                  setOrderError(null);
                }}
                className="text-xs font-bold text-slate-600 hover:text-[#0B2545] underline cursor-pointer"
              >
                Track Another FGA ID
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={getWhatsAppUrl(
                    `Hi Fatima Global Attestation, I am checking my document order ${trackedOrder.fgaId} (${trackedOrder.customerName}) currently at stage: ${trackedOrder.status}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-xl shadow-2xs transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
                  <span>Ask Specialist on WhatsApp</span>
                </a>
                <a
                  href={`tel:${BUSINESS_CONFIG.telPhone}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-800 bg-white border border-slate-300 rounded-xl hover:bg-slate-50"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0F766E]" />
                  <span>Call Desk</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* Default 5-Stage Preview Before Lookup */
          <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-4 sm:p-5 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block text-center">
              {timelineLabel}
            </span>

            <ol className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 list-none m-0 p-0">
              {FGA_MASTER_TIMELINE_STAGES.map((stage, index) => {
                const IconComponent = MASTER_STAGE_ICONS[stage];
                return (
                  <li
                    key={stage}
                    className="flex flex-col items-center text-center bg-white rounded-xl border border-slate-200/80 p-3"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#0B2545] text-white flex items-center justify-center mb-1.5 shadow-2xs ring-2 ring-amber-400/40" aria-hidden="true">
                      <IconComponent className="w-4 h-4 text-teal-300" />
                    </div>
                    <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">
                      Stage {index + 1}
                    </span>
                    <span className="text-xs font-extrabold text-[#0B2545] mt-0.5 leading-snug">
                      {stage}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
};
