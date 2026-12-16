import React, { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { getWhatsAppUrl, BUSINESS_CONFIG } from "../config/business";
import {
  X,
  CalendarClock,
  Clock,
  CheckCircle2,
  FileText,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
  Pencil,
  RotateCcw,
  Lock,
  AlertCircle,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  MAX_FORM_DETAILS_CHARS,
  MAX_FORM_DETAILS_WORDS,
  countWords,
  validateCustomTextInput,
} from "../utils/routeInputValidation";
import { useOverlayBackHandler } from "../utils/overlayBackStack";
import { useBodyScrollLock } from "../utils/bodyScrollLock";
import { formatPriorityCallAutoNote } from "../utils/documentPhrase";
import { trackBookPriorityCall } from "../utils/analytics";
import {
  saveEnquiryReceipt,
  dispatchAppNavigate,
} from "../utils/enquiryReceipt";
import {
  isBlockedDestinationQuery,
  BLOCKED_DESTINATION_MESSAGE,
} from "../utils/countryRestrictions";

export interface BookPriorityCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDocument?: string;
  defaultNote?: string;
}

const MAX_NOTE_LINES = 3;
const MAX_NOTE_CHARS = MAX_FORM_DETAILS_CHARS;
const MAX_NOTE_WORDS = MAX_FORM_DETAILS_WORDS;

function clampCustomNote(raw: string): string {
  const normalized = raw.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  const boundedLines =
    lines.length > MAX_NOTE_LINES
      ? [
          ...lines.slice(0, MAX_NOTE_LINES - 1),
          lines.slice(MAX_NOTE_LINES - 1).join(" "),
        ]
      : lines;
  return boundedLines.join("\n").slice(0, MAX_NOTE_CHARS);
}

interface CallbackTimeSlot {
  id: string;
  label: string;
  messageLabel?: string;
  sublabel: string;
  badge: string;
}

function getIstClockNow(): { weekday: string; minutesOfDay: number } {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(new Date());
    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const rawHour = Number(parts.find((p) => p.type === "hour")?.value ?? "10");
    const hour = rawHour === 24 ? 0 : rawHour;
    const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
    return { weekday, minutesOfDay: hour * 60 + minute };
  } catch {
    return { weekday: "Mon", minutesOfDay: 10 * 60 };
  }
}

function buildDynamicCallbackSlots(): {
  slots: CallbackTimeSlot[];
  customDays: string[];
} {
  const { weekday, minutesOfDay } = getIstClockNow();
  const isSunday = weekday === "Sun";
  const isSaturday = weekday === "Sat";
  const nextWorkingDayLabel = isSaturday || isSunday ? "Monday" : "Tomorrow";

  const anytimeSlot: CallbackTimeSlot = {
    id: "anytime-office",
    label: "Any Time (Office Hours)",
    messageLabel: "Any Time during Office Hours (9:30 AM - 6:30 PM IST)",
    sublabel: "Mon–Sat · 9:30 AM – 6:30 PM",
    badge: "Flexible",
  };

  // Sunday or after 4:30 PM IST on Mon–Sat -> no expired "Today" slots
  if (isSunday || minutesOfDay >= 16 * 60 + 30) {
    return {
      slots: [
        {
          id: "next-day-10-12",
          label: `${nextWorkingDayLabel} 10 AM - 12 PM`,
          sublabel: "First Morning Queue · IST",
          badge: "First Priority",
        },
        {
          id: "next-day-2-4",
          label: `${nextWorkingDayLabel} 2 PM - 4 PM`,
          sublabel: "Afternoon · IST",
          badge: "Popular",
        },
        {
          id: "next-day-430-630",
          label: `${nextWorkingDayLabel} 4:30 PM - 6:30 PM`,
          sublabel: "Late Afternoon · IST",
          badge: "Priority",
        },
        anytimeSlot,
      ],
      customDays: isSaturday || isSunday ? ["Monday", "Tuesday", "Next Working Day"] : ["Tomorrow", "Next Working Day"],
    };
  }

  // Mon–Sat between 2:00 PM and 4:30 PM IST -> Today 2–4 PM already started/passing, prioritize 4:30–6:30 PM
  if (minutesOfDay >= 14 * 60) {
    return {
      slots: [
        {
          id: "today-430-630",
          label: "Today 4:30 PM - 6:30 PM",
          sublabel: "Late Afternoon · IST",
          badge: "Fastest",
        },
        {
          id: "next-day-10-12",
          label: `${nextWorkingDayLabel} 10 AM - 12 PM`,
          sublabel: "Morning · IST",
          badge: "Priority",
        },
        {
          id: "next-day-2-4",
          label: `${nextWorkingDayLabel} 2 PM - 4 PM`,
          sublabel: "Afternoon · IST",
          badge: "Popular",
        },
        anytimeSlot,
      ],
      customDays: ["Today", nextWorkingDayLabel, "Next Working Day"],
    };
  }

  // Mon–Sat before 2:00 PM IST -> both Today slots available
  return {
    slots: [
      {
        id: "today-2-4",
        label: "Today 2 PM - 4 PM",
        sublabel: "Afternoon · IST",
        badge: "Fastest",
      },
      {
        id: "today-430-630",
        label: "Today 4:30 PM - 6:30 PM",
        sublabel: "Late Afternoon · IST",
        badge: "Popular",
      },
      {
        id: "next-day-11-1",
        label: `${nextWorkingDayLabel} 11 AM - 1 PM`,
        sublabel: "Morning · IST",
        badge: "Priority",
      },
      anytimeSlot,
    ],
    customDays: ["Today", nextWorkingDayLabel, "Next Working Day"],
  };
}

const CUSTOM_SLOT_ID = "custom-office-time";

const OFFICE_HOUR_TIMES = [
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
] as const;

const QUICK_DOCUMENTS = [
  "Degree Certificate",
  "Marriage Certificate",
  "Birth Certificate",
  "Police Clearance (PCC)",
  "Power of Attorney / Commercial",
  "Other Document",
] as const;

export const BookPriorityCallModal: React.FC<BookPriorityCallModalProps> =
  React.memo(({ isOpen, onClose, defaultDocument = "", defaultNote = "" }) => {
    const [slotConfig, setSlotConfig] = useState(() => buildDynamicCallbackSlots());
    const [selectedSlotId, setSelectedSlotId] = useState<string>(
      () => slotConfig.slots[0].id
    );
    const [customDay, setCustomDay] = useState<string>(
      () => slotConfig.customDays[0]
    );
    const [customTime, setCustomTime] = useState<string>("11:30 AM");
    const [documentName, setDocumentName] = useState<string>(defaultDocument);
    const [customNote, setCustomNote] = useState<string>("");
    const [isCustomNote, setIsCustomNote] = useState<boolean>(false);

    // Sync real-time IST slots, document & note cleanly whenever modal opens
    useEffect(() => {
      if (!isOpen) return;
      const freshSlots = buildDynamicCallbackSlots();
      setSlotConfig(freshSlots);
      setSelectedSlotId(freshSlots.slots[0].id);
      setCustomDay(freshSlots.customDays[0]);
      setDocumentName(defaultDocument || "");
      if (defaultNote && defaultNote.trim()) {
        setCustomNote(clampCustomNote(defaultNote.trim()));
        setIsCustomNote(true);
      } else {
        setCustomNote("");
        setIsCustomNote(false);
      }
    }, [isOpen, defaultDocument, defaultNote]);

    const handleOverlayClose = useCallback(() => {
      onClose();
    }, [onClose]);

    // Global Android Back & Escape support (level: modal)
    useOverlayBackHandler(isOpen, handleOverlayClose, {
      id: "book-priority-call-modal",
      level: "modal",
    });

    const noteTextareaRef = useRef<HTMLTextAreaElement | null>(null);

    // Universal mobile + desktop background scroll lock
    useBodyScrollLock(isOpen);

    useEffect(() => {
      if (!isOpen) return;
      const el = noteTextareaRef.current;
      if (!el) return;
      el.style.height = "auto";
      el.style.height = `${Math.max(el.scrollHeight, 68)}px`;
    }, [isOpen, customNote, isCustomNote, documentName, defaultNote]);

    if (!isOpen || typeof document === "undefined") return null;

    const resolvedDoc =
      documentName.trim() || "Degree / Personal Certificate";
    const matchedPreset = slotConfig.slots.find((s) => s.id === selectedSlotId);
    const resolvedSlotLabel =
      selectedSlotId === CUSTOM_SLOT_ID
        ? `${customDay} at ${customTime} IST`
        : matchedPreset
        ? matchedPreset.messageLabel || matchedPreset.label
        : slotConfig.slots[0].label;

    const fixedPrefix = `Hi, I want to book a priority call for ${resolvedSlotLabel}.`;
    const autoNote = clampCustomNote(
      formatPriorityCallAutoNote(documentName.trim() || resolvedDoc)
    );
    const displayedNote = isCustomNote ? customNote : autoNote;
    const finalNote = displayedNote.trim() || autoNote;
    const finalMessage = `${fixedPrefix} ${finalNote}`;
    const whatsappHref = getWhatsAppUrl(finalMessage);
    const currentNoteLines = displayedNote ? displayedNote.split("\n").length : 1;
    const noteWordCount = countWords(displayedNote);
    const noteValidation = isCustomNote
      ? validateCustomTextInput(displayedNote, "details")
      : null;
    const isNoteBlocked = isBlockedDestinationQuery(displayedNote);
    const isDocNameBlocked = isBlockedDestinationQuery(documentName);
    const isNoteInvalid = Boolean(
      isNoteBlocked ||
        (isCustomNote && noteValidation && noteValidation.status === "invalid") ||
        displayedNote.length > MAX_NOTE_CHARS ||
        noteWordCount > MAX_NOTE_WORDS
    );
    const docNameValidation = documentName.trim()
      ? validateCustomTextInput(documentName, "details")
      : null;
    const isDocNameInvalid = Boolean(
      isDocNameBlocked ||
        (docNameValidation && docNameValidation.status === "invalid")
    );
    const isSubmitBlocked = isNoteInvalid || isDocNameInvalid;

    const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setIsCustomNote(true);
      setCustomNote(clampCustomNote(e.target.value));
    };

    const handleNoteKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && currentNoteLines >= MAX_NOTE_LINES) {
        e.preventDefault();
      }
    };

    const handleResetNote = () => {
      setIsCustomNote(false);
      setCustomNote("");
    };

    const modalContent = (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="priority-call-modal-title"
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-[#0A192F]/75 backdrop-blur-xs overscroll-none touch-none"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-lg max-h-[90dvh] flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-2xl text-left touch-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Sticky Navy & Gold Header */}
          <div className="shrink-0 bg-gradient-to-r from-[#0A192F] via-[#0B2545] to-[#0F4C5C] px-4 sm:px-6 py-4 sm:py-5 text-white border-b border-[#D49B27]/40">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#D49B27]/20 border border-[#D49B27]/60 flex items-center justify-center shrink-0 mt-0.5">
                  <CalendarClock className="w-5 h-5 text-[#F2C96B]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[#F2C96B]">
                    <PhoneCall className="w-3 h-3" aria-hidden="true" />
                    <span>Direct Senior Desk Consultation</span>
                  </span>
                  <h2
                    id="priority-call-modal-title"
                    className="text-lg sm:text-xl font-extrabold font-display tracking-tight text-white leading-snug mt-0.5"
                  >
                    Book a Priority Call
                  </h2>
                  <p className="text-xs text-slate-200 mt-0.5 leading-relaxed">
                    Choose a convenient callback slot with our Mayur Vihar Phase 1, New Delhi documentation specialist.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Book a Priority Call modal"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B27]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Independently Scrollable Modal Body (Zero Background Scroll Bleed) */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y p-4 sm:p-6 space-y-5">
            {/* Step 1: Select Time Slot */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <label className="text-xs font-extrabold uppercase tracking-wider text-[#0B2545] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                  <span>1. Select Preferred Callback Slot</span>
                </label>
                <span className="text-[11px] font-semibold text-teal-800">
                  Mon–Sat · 9:30 AM – 6:30 PM IST
                </span>
              </div>

              <div className="space-y-2" role="radiogroup" aria-label="Preferred callback time slot">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {slotConfig.slots.map((slot) => {
                    const isSelected = selectedSlotId === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl border-2 transition-all flex items-center justify-between gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                          isSelected
                            ? "bg-[#FDF9EE] border-[#D49B27] shadow-xs"
                            : "bg-slate-50/80 border-slate-200 hover:border-teal-500/60 hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? "border-[#0F766E] bg-[#0F766E] text-white"
                                : "border-slate-300 bg-white"
                            }`}
                            aria-hidden="true"
                          >
                            {isSelected && <CheckCircle2 className="w-3 h-3" />}
                          </span>
                          <div className="min-w-0">
                            <span className="text-xs sm:text-[13px] font-extrabold text-[#0B2545] block leading-tight">
                              {slot.label}
                            </span>
                            <span className="text-[10.5px] text-slate-500 block mt-0.5 leading-snug">
                              {slot.sublabel}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`text-[9.5px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded-md shrink-0 ${
                            isSelected
                              ? "bg-[#0B2545] text-[#F2C96B]"
                              : "bg-teal-50 text-[#0F766E] border border-teal-200"
                          }`}
                        >
                          {slot.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Custom Office Hours Time Slot */}
                <div
                  className={`rounded-xl border-2 transition-all ${
                    selectedSlotId === CUSTOM_SLOT_ID
                      ? "bg-[#FDF9EE] border-[#D49B27] shadow-xs"
                      : "bg-slate-50/80 border-slate-200 hover:border-teal-500/60 hover:bg-white"
                  }`}
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={selectedSlotId === CUSTOM_SLOT_ID}
                    onClick={() => setSelectedSlotId(CUSTOM_SLOT_ID)}
                    className="w-full text-left px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-xl"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                          selectedSlotId === CUSTOM_SLOT_ID
                            ? "border-[#0F766E] bg-[#0F766E] text-white"
                            : "border-slate-300 bg-white"
                        }`}
                        aria-hidden="true"
                      >
                        {selectedSlotId === CUSTOM_SLOT_ID && (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <span className="text-xs sm:text-[13px] font-extrabold text-[#0B2545] block leading-tight">
                          Custom Time (Office Hours)
                        </span>
                        <span className="text-[10.5px] text-slate-500 block mt-0.5">
                          Choose exact day &amp; time between 9:30 AM – 6:30 PM IST
                        </span>
                      </div>
                    </div>
                    <span
                      className={`text-[9.5px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded-md shrink-0 ${
                        selectedSlotId === CUSTOM_SLOT_ID
                          ? "bg-[#0B2545] text-[#F2C96B]"
                          : "bg-teal-50 text-[#0F766E] border border-teal-200"
                      }`}
                    >
                      Custom
                    </span>
                  </button>

                  {selectedSlotId === CUSTOM_SLOT_ID && (
                    <div className="px-3 pb-3 pt-1 border-t border-[#D49B27]/25 space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label
                            htmlFor="priority-call-custom-day"
                            className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600 block"
                          >
                            Preferred Day
                          </label>
                          <select
                            id="priority-call-custom-day"
                            value={customDay}
                            onChange={(e) => setCustomDay(e.target.value)}
                            className="w-full rounded-lg bg-white border border-slate-300 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-500/20 px-2.5 py-2 text-xs font-bold text-[#0B2545] outline-none cursor-pointer"
                          >
                            {slotConfig.customDays.map((day) => (
                              <option key={day} value={day}>
                                {day}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label
                            htmlFor="priority-call-custom-time"
                            className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600 block"
                          >
                            Office Hours Time (IST)
                          </label>
                          <select
                            id="priority-call-custom-time"
                            value={customTime}
                            onChange={(e) => setCustomTime(e.target.value)}
                            className="w-full rounded-lg bg-white border border-slate-300 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-500/20 px-2.5 py-2 text-xs font-bold text-[#0B2545] outline-none cursor-pointer tabular-nums"
                          >
                            {OFFICE_HOUR_TIMES.map((time) => (
                              <option key={time} value={time}>
                                {time} IST
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Step 2: Document Name */}
            <div className="space-y-2">
              <label
                htmlFor="priority-call-doc-input"
                className="text-xs font-extrabold uppercase tracking-wider text-[#0B2545] flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                <span>2. Which Document Do You Need Help With?</span>
              </label>

              <input
                id="priority-call-doc-input"
                type="text"
                value={documentName}
                aria-invalid={isDocNameInvalid}
                onChange={(e) => setDocumentName(e.target.value)}
                placeholder="e.g., Degree for UAE / Marriage for Italy"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#0B2545] placeholder:text-slate-400 outline-none transition-all ${
                  isDocNameInvalid
                    ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                    : "border-slate-300 bg-white focus:border-[#0F766E] focus:ring-2 focus:ring-teal-500/20"
                }`}
              />

              {isDocNameInvalid &&
                (isDocNameBlocked || docNameValidation?.errorMessage) && (
                <p
                  role="alert"
                  className="text-[11px] font-semibold text-red-700 flex items-start gap-1 leading-snug"
                >
                  <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                  <span>
                    {isDocNameBlocked
                      ? BLOCKED_DESTINATION_MESSAGE
                      : docNameValidation?.errorMessage}
                  </span>
                </p>
              )}

              {/* Quick Tap Chips */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {QUICK_DOCUMENTS.map((doc) => {
                  const isActive =
                    documentName.trim().toLowerCase() === doc.toLowerCase();
                  return (
                    <button
                      key={doc}
                      type="button"
                      onClick={() => {
                        setDocumentName(doc);
                        setIsCustomNote(false);
                        setCustomNote("");
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#0F766E] text-white border-[#0F766E]"
                          : "bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-teal-900 border-slate-200"
                      }`}
                    >
                      {doc}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* WhatsApp Booking Message: Fixed Lead Prefix + Customizable Note (Total <= 4 Lines) */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 focus-within:border-[#0F766E] focus-within:ring-2 focus-within:ring-teal-500/15 transition-all p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="priority-call-whatsapp-message"
                  className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600 inline-flex items-center gap-1"
                >
                  <Pencil className="w-3 h-3 text-[#0F766E]" aria-hidden="true" />
                  <span>WhatsApp Booking Message</span>
                </label>

                {isCustomNote && (
                  <button
                    type="button"
                    onClick={handleResetNote}
                    className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#0F766E] hover:text-[#0B2545] cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              {/* Locked Lead-Identification Prefix */}
              <div className="rounded-lg bg-[#0B2545]/5 border border-[#0B2545]/12 px-2.5 py-2 flex items-start gap-2 select-none">
                <Lock className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs font-bold text-[#0B2545] leading-snug">
                  {fixedPrefix}
                </p>
              </div>

              {/* Editable Document / Details Note */}
              <textarea
                ref={noteTextareaRef}
                id="priority-call-whatsapp-message"
                rows={3}
                maxLength={MAX_NOTE_CHARS}
                value={displayedNote}
                aria-invalid={isNoteInvalid}
                onChange={handleNoteChange}
                onKeyDown={handleNoteKeyDown}
                placeholder={autoNote}
                className={`w-full rounded-lg bg-white border px-2.5 py-2 text-xs text-[#0B2545] font-medium leading-relaxed resize-none overflow-hidden outline-none placeholder:text-slate-400 ${
                  isNoteInvalid
                    ? "border-red-400 bg-red-50/40 focus:border-red-500"
                    : "border-slate-200/90 focus:border-[#0F766E]"
                }`}
              />

              {isNoteInvalid && (
                <p
                  role="alert"
                  className="text-[11px] font-semibold text-red-700 flex items-start gap-1 leading-snug"
                >
                  <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                  <span>
                    {isNoteBlocked
                      ? BLOCKED_DESTINATION_MESSAGE
                      : noteValidation?.errorMessage ||
                        `Please keep your message within ${MAX_NOTE_WORDS} words and ${MAX_NOTE_CHARS} characters.`}
                  </span>
                </p>
              )}

              <div className="flex items-center justify-between gap-2 text-[10.5px] text-slate-500">
                <span>Max {MAX_NOTE_WORDS} words · {MAX_NOTE_CHARS} chars</span>
                <span
                  className={`font-semibold tabular-nums ${
                    isNoteInvalid
                      ? "text-red-600"
                      : displayedNote.length >= MAX_NOTE_CHARS ||
                        noteWordCount >= MAX_NOTE_WORDS
                      ? "text-amber-700"
                      : "text-slate-500"
                  }`}
                >
                  {displayedNote.length}/{MAX_NOTE_CHARS} chars · {noteWordCount}/{MAX_NOTE_WORDS} words
                </span>
              </div>
            </div>

            {/* Primary WhatsApp Confirmation Action */}
            <div className="space-y-2.5">
              {isSubmitBlocked ? (
                <button
                  type="button"
                  disabled
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-slate-300 text-slate-500 text-sm font-extrabold cursor-not-allowed"
                >
                  <WhatsAppIcon className="w-4.5 h-4.5 shrink-0 opacity-60" aria-hidden="true" />
                  <span>Confirm Priority Call on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              ) : (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-label="Confirm Priority Call on WhatsApp"
                  onClick={() => {
                    const sourcePage =
                      typeof window !== "undefined"
                        ? window.location.pathname
                        : "/";
                    trackBookPriorityCall(
                      {
                        slotLabel: resolvedSlotLabel,
                        documentName: resolvedDoc,
                      },
                      sourcePage
                    );
                    saveEnquiryReceipt({
                      leadType: "priority_call",
                      sourcePage,
                      callbackSlot: resolvedSlotLabel,
                      documentDetails: resolvedDoc,
                      whatsappUrl: whatsappHref,
                    });
                    onClose();
                    dispatchAppNavigate("/thank-you");
                  }}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-extrabold shadow-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4.5 h-4.5 text-white shrink-0" aria-hidden="true" />
                  <span>Confirm Priority Call on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              )}

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
                <span>
                  Pre-submission route check · Official Desk:{" "}
                  <strong className="text-[#0B2545] whitespace-nowrap">{BUSINESS_CONFIG.displayPhone}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

    return createPortal(modalContent, document.body);
  });

BookPriorityCallModal.displayName = "BookPriorityCallModal";
