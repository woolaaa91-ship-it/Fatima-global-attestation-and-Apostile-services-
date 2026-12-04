import React, { useState, useEffect, useCallback } from "react";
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
import { formatPriorityCallAutoNote } from "../utils/documentPhrase";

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

const TIME_SLOTS = [
  {
    id: "today-2-4",
    label: "Today 2 PM - 4 PM",
    sublabel: "Afternoon · IST",
    badge: "Fastest",
  },
  {
    id: "today-5-7",
    label: "Today 5 PM - 7 PM",
    sublabel: "Evening · IST",
    badge: "Popular",
  },
  {
    id: "tomorrow-11-1",
    label: "Tomorrow 11 AM - 1 PM",
    sublabel: "Morning · IST",
    badge: "Priority",
  },
  {
    id: "anytime-office",
    label: "Any Time (Office Hours)",
    messageLabel: "Any Time during Office Hours (9:30 AM - 6:30 PM IST)",
    sublabel: "Mon–Sat · 9:30 AM – 6:30 PM",
    badge: "Flexible",
  },
] as const;

const CUSTOM_SLOT_ID = "custom-office-time";

const CUSTOM_DAYS = ["Today", "Tomorrow", "Next Working Day"] as const;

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
    const [selectedSlotId, setSelectedSlotId] = useState<string>(TIME_SLOTS[0].id);
    const [customDay, setCustomDay] = useState<string>(CUSTOM_DAYS[0]);
    const [customTime, setCustomTime] = useState<string>("11:30 AM");
    const [documentName, setDocumentName] = useState<string>(defaultDocument);
    const [customNote, setCustomNote] = useState<string>("");
    const [isCustomNote, setIsCustomNote] = useState<boolean>(false);

    // Sync contextual document & note cleanly whenever modal opens
    useEffect(() => {
      if (!isOpen) return;
      if (defaultDocument) {
        setDocumentName(defaultDocument);
      }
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

    useEffect(() => {
      if (!isOpen) return;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }, [isOpen]);

    if (!isOpen) return null;

    const resolvedDoc =
      documentName.trim() || "Degree / Personal Certificate";
    const matchedPreset = TIME_SLOTS.find((s) => s.id === selectedSlotId);
    const resolvedSlotLabel =
      selectedSlotId === CUSTOM_SLOT_ID
        ? `${customDay} at ${customTime} IST`
        : matchedPreset
        ? "messageLabel" in matchedPreset
          ? matchedPreset.messageLabel
          : matchedPreset.label
        : TIME_SLOTS[0].label;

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
    const isNoteInvalid = Boolean(
      (isCustomNote && noteValidation && noteValidation.status === "invalid") ||
        displayedNote.length > MAX_NOTE_CHARS ||
        noteWordCount > MAX_NOTE_WORDS
    );
    const docNameValidation = documentName.trim()
      ? validateCustomTextInput(documentName, "details")
      : null;
    const isDocNameInvalid = Boolean(
      docNameValidation && docNameValidation.status === "invalid"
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

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="priority-call-modal-title"
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-[#0A192F]/75 backdrop-blur-xs"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl text-left"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Navy & Gold Header */}
          <div className="bg-gradient-to-r from-[#0A192F] via-[#0B2545] to-[#0F4C5C] px-4 sm:px-6 py-4 sm:py-5 text-white border-b border-[#D49B27]/40">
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

          {/* Modal Body */}
          <div className="p-4 sm:p-6 space-y-5">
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
                  {TIME_SLOTS.map((slot) => {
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
                            <span className="text-[10.5px] text-slate-500 block mt-0.5 truncate">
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
                            {CUSTOM_DAYS.map((day) => (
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
                onChange={(e) => setDocumentName(e.target.value)}
                placeholder="e.g., B.Tech Degree for UAE / Marriage Certificate for Italy"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-500/20 text-sm text-[#0B2545] placeholder:text-slate-400 outline-none transition-all bg-white"
              />

              {/* Quick Tap Chips */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {QUICK_DOCUMENTS.map((doc) => {
                  const isActive =
                    documentName.trim().toLowerCase() === doc.toLowerCase();
                  return (
                    <button
                      key={doc}
                      type="button"
                      onClick={() => setDocumentName(doc)}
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
                id="priority-call-whatsapp-message"
                rows={MAX_NOTE_LINES}
                maxLength={MAX_NOTE_CHARS}
                value={displayedNote}
                aria-invalid={isNoteInvalid}
                onChange={handleNoteChange}
                onKeyDown={handleNoteKeyDown}
                placeholder={autoNote}
                className={`w-full rounded-lg bg-white border px-2.5 py-2 text-xs text-[#0B2545] font-medium leading-relaxed resize-none outline-none placeholder:text-slate-400 ${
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
                    {noteValidation?.errorMessage ||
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
                  onClick={onClose}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-extrabold shadow-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4.5 h-4.5 text-white shrink-0" aria-hidden="true" />
                  <span>Confirm Priority Call on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              )}

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
                <span>
                  Free pre-submission route check · Official Desk:{" "}
                  <strong className="text-[#0B2545]">{BUSINESS_CONFIG.displayPhone}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  });

BookPriorityCallModal.displayName = "BookPriorityCallModal";
