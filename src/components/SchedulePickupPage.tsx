import React, { useEffect, useState } from "react";
import {
  Truck,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  Mail,
  Phone,
  Copy,
  Check,
  ChevronRight,
  PackageCheck,
  Video,
  FileCheck2,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { SCHEDULE_PICKUP_FAQS } from "../data/newPagesFaqData";
import { FAQAccordion } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";
import { useDelhiDeskStatus } from "../utils/deskHours";
import {
  isBlockedDestinationQuery,
  BLOCKED_DESTINATION_MESSAGE,
} from "../utils/countryRestrictions";

interface SchedulePickupPageProps {
  onNavigate: (path: string) => void;
}

const DOC_TYPE_OPTIONS = [
  "Degree / Diploma / Marksheets",
  "Birth / Marriage Certificate",
  "Police Clearance Certificate (PCC)",
  "Commercial / Export Documents",
  "Affidavit / Single Status / POA",
  "Translation / Death Claim Papers",
] as const;

const TIME_SLOTS = [
  "Morning (10:00 AM – 1:00 PM)",
  "Afternoon (1:00 PM – 4:00 PM)",
  "Evening (4:00 PM – 6:30 PM)",
] as const;

function isDelhiNcrPincode(pincode: string): boolean {
  const digits = pincode.replace(/\D/g, "");
  if (digits.length !== 6) return false;
  return (
    digits.startsWith("110") ||
    digits.startsWith("201") ||
    digits.startsWith("122") ||
    digits.startsWith("121")
  );
}

const PICKUP_DRAFT_STORAGE_KEY = "fga_pickup_form_draft_v1";

interface PickupDraft {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  pincode: string;
  address: string;
  pickupDate: string;
  timeSlot: string;
  docCount: string;
  destinationCountry: string;
  speed: string;
  selectedDocs: string[];
}

function readPickupDraft(): Partial<PickupDraft> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(PICKUP_DRAFT_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<PickupDraft>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function getIstTodayIso(now: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);
  } catch {
    return now.toISOString().split("T")[0];
  }
}

function isIsoDateSunday(isoDate: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getDay() === 0;
}

export const SchedulePickupPage: React.FC<SchedulePickupPageProps> = ({
  onNavigate,
}) => {
  const initialDraft = readPickupDraft();
  const deskStatus = useDelhiDeskStatus();

  const [fullName, setFullName] = useState(initialDraft.fullName || "");
  const [phone, setPhone] = useState(initialDraft.phone || "");
  const [email, setEmail] = useState(initialDraft.email || "");
  const [city, setCity] = useState(initialDraft.city || "");
  const [pincode, setPincode] = useState(initialDraft.pincode || "");
  const [address, setAddress] = useState(initialDraft.address || "");
  const [pickupDate, setPickupDate] = useState(initialDraft.pickupDate || "");
  const [timeSlot, setTimeSlot] = useState<string>(
    initialDraft.timeSlot || TIME_SLOTS[0]
  );
  const [docCount, setDocCount] = useState(
    initialDraft.docCount || "1–2 Documents"
  );
  const [destinationCountry, setDestinationCountry] = useState(
    initialDraft.destinationCountry || ""
  );
  const [speed, setSpeed] = useState(
    initialDraft.speed || "Standard Processing"
  );
  const [selectedDocs, setSelectedDocs] = useState<string[]>(
    Array.isArray(initialDraft.selectedDocs) && initialDraft.selectedDocs.length > 0
      ? initialDraft.selectedDocs
      : ["Degree / Diploma / Marksheets"]
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [bookingSummary, setBookingSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const ncrMatch = isDelhiNcrPincode(pincode);
  const cleanPincodeDigits = pincode.replace(/\D/g, "");
  const todayIso = getIstTodayIso();
  const isSelectedSunday = isIsoDateSunday(pickupDate);
  const hasDraftContent = Boolean(
    fullName.trim() || phone.trim() || city.trim() || pincode.trim() || address.trim()
  );

  // Auto-save form draft to sessionStorage so mobile tab switches never wipe user progress
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const draft: PickupDraft = {
        fullName,
        phone,
        email,
        city,
        pincode,
        address,
        pickupDate,
        timeSlot,
        docCount,
        destinationCountry,
        speed,
        selectedDocs,
      };
      window.sessionStorage.setItem(
        PICKUP_DRAFT_STORAGE_KEY,
        JSON.stringify(draft)
      );
    } catch {
      // Ignore storage quota / private mode failures
    }
  }, [
    fullName,
    phone,
    email,
    city,
    pincode,
    address,
    pickupDate,
    timeSlot,
    docCount,
    destinationCountry,
    speed,
    selectedDocs,
  ]);

  const handleResetForm = () => {
    setFullName("");
    setPhone("");
    setEmail("");
    setCity("");
    setPincode("");
    setAddress("");
    setPickupDate("");
    setTimeSlot(TIME_SLOTS[0]);
    setDocCount("1–2 Documents");
    setDestinationCountry("");
    setSpeed("Standard Processing");
    setSelectedDocs(["Degree / Diploma / Marksheets"]);
    setErrorMsg(null);
    setBookingSummary(null);
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.removeItem(PICKUP_DRAFT_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
  };

  const focusPickupField = (id: string) => {
    if (typeof document === "undefined") return;
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      (el as HTMLElement).focus({ preventScroll: true });
    }, 180);
  };

  const toggleDoc = (doc: string) => {
    setSelectedDocs((prev) =>
      prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      focusPickupField("pickup-name");
      return;
    }
    if (phone.replace(/\D/g, "").length < 8) {
      setErrorMsg("Please enter a valid 10-digit mobile or WhatsApp number.");
      focusPickupField("pickup-phone");
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address or leave it blank.");
      focusPickupField("pickup-email");
      return;
    }
    if (!city.trim()) {
      setErrorMsg("Please enter your city.");
      focusPickupField("pickup-city");
      return;
    }
    if (cleanPincodeDigits.length !== 6) {
      setErrorMsg("Please enter a valid 6-digit Indian pincode.");
      focusPickupField("pickup-pincode");
      return;
    }
    if (!address.trim() || address.trim().length < 10) {
      setErrorMsg("Please enter your complete doorstep pickup address.");
      focusPickupField("pickup-address");
      return;
    }
    if (selectedDocs.length === 0) {
      setErrorMsg("Please select at least one document category.");
      return;
    }
    if (pickupDate && pickupDate < todayIso) {
      setErrorMsg("Please select today or a future pickup date (IST).");
      focusPickupField("pickup-date");
      return;
    }
    if (destinationCountry.trim() && isBlockedDestinationQuery(destinationCountry)) {
      setErrorMsg(BLOCKED_DESTINATION_MESSAGE);
      focusPickupField("pickup-destination");
      return;
    }

    setErrorMsg(null);
    const pickupMode = ncrMatch
      ? "Same-Day Delhi NCR Executive Pickup"
      : "Insured Pan-India Doorstep Courier Pickup (BlueDart / DTDC)";

    const summary = [
      "Doorstep Document Pickup Request — Fatima Global Attestation",
      `Pickup Mode: ${pickupMode}`,
      `Name: ${fullName.trim()}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : "",
      `City & Pincode: ${city.trim()} - ${cleanPincodeDigits}`,
      `Pickup Address: ${address.trim()}`,
      `Preferred Date: ${pickupDate || "Earliest Available"}`,
      `Preferred Slot: ${timeSlot}`,
      `Document Count: ${docCount}`,
      `Documents: ${selectedDocs.join(", ")}`,
      destinationCountry.trim()
        ? `Destination Country: ${destinationCountry.trim()}`
        : "",
      `Processing Speed: ${speed}`,
    ]
      .filter(Boolean)
      .join("\n");

    setBookingSummary(summary);
  };

  const handleCopy = async () => {
    if (!bookingSummary || typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(bookingSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200 py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span aria-current="page" className="text-[#0A192F] font-semibold shrink-0">
              Schedule Doorstep Pickup
            </span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-[#0A192F] text-white py-10 sm:py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
              Same-Day Delhi NCR &amp; Insured Pan-India Collection
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-tight text-balance">
              Schedule Doorstep Document Pickup
            </h1>
            <p className="text-sm sm:text-lg text-slate-200 leading-relaxed">
              No need to travel to New Delhi. Book a same-day executive pickup across Delhi, Noida, Gurugram, Faridabad, and Ghaziabad—or an insured, tamper-proof BlueDart/DTDC courier pickup from any city across India.
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 sm:p-8">
            <div className="mb-6 pb-4 border-b border-slate-100 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold font-display text-[#0A192F]">
                  Pickup Details &amp; Preferred Time Slot
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Tip: We always verify a quick WhatsApp photo of your documents before dispatching the pickup executive so you never ship an ineligible paper.
                </p>
              </div>
              {hasDraftContent && (
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset form</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="pickup-name"
                    className="block text-xs font-bold text-[#0A192F] mb-1.5"
                  >
                    Applicant / Sender Full Name *
                  </label>
                  <input
                    id="pickup-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pickup-phone"
                    className="block text-xs font-bold text-[#0A192F] mb-1.5"
                  >
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="pickup-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="pickup-city"
                    className="block text-xs font-bold text-[#0A192F] mb-1.5"
                  >
                    City *
                  </label>
                  <input
                    id="pickup-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Delhi, Mumbai, Bengaluru"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pickup-pincode"
                    className="block text-xs font-bold text-[#0A192F] mb-1.5"
                  >
                    6-Digit Pincode *
                  </label>
                  <input
                    id="pickup-pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/[^\d]/g, ""))}
                    placeholder="110091"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pickup-email"
                    className="block text-xs font-bold text-[#0A192F] mb-1.5"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="pickup-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
              </div>

              {cleanPincodeDigits.length === 6 && (
                <div
                  className={`rounded-xl border px-4 py-3 text-xs sm:text-sm font-semibold flex items-center gap-2.5 ${
                    ncrMatch
                      ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                      : "bg-teal-50 border-teal-200 text-teal-950"
                  }`}
                >
                  <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {ncrMatch
                      ? "Delhi NCR Pincode Detected — Eligible for Same-Day Executive Doorstep Pickup from our Mayur Vihar Phase 1 desk."
                      : "Pan-India Pincode Detected — Eligible for Insured BlueDart / DTDC Doorstep Pickup with live AWB & CCTV unboxing video."}
                  </span>
                </div>
              )}

              <div>
                <label
                  htmlFor="pickup-address"
                  className="block text-xs font-bold text-[#0A192F] mb-1.5"
                >
                  Complete Doorstep Pickup Address &amp; Landmark *
                </label>
                <textarea
                  id="pickup-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat / House No., Building, Street, Locality & Nearby Landmark"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="pickup-date"
                    className="block text-xs font-bold text-[#0A192F] mb-1.5"
                  >
                    Preferred Pickup Date
                  </label>
                  <input
                    id="pickup-date"
                    type="date"
                    min={todayIso}
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pickup-slot"
                    className="block text-xs font-bold text-[#0A192F] mb-1.5"
                  >
                    Preferred Time Slot
                  </label>
                  <select
                    id="pickup-slot"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="pickup-count"
                    className="block text-xs font-bold text-[#0A192F] mb-1.5"
                  >
                    Number of Documents
                  </label>
                  <select
                    id="pickup-count"
                    value={docCount}
                    onChange={(e) => setDocCount(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                  >
                    <option value="1–2 Documents">1–2 Documents</option>
                    <option value="3–5 Documents">3–5 Documents</option>
                    <option value="6–10 Documents">6–10 Documents</option>
                    <option value="10+ (Corporate / Family Batch)">
                      10+ (Corporate / Family Batch)
                    </option>
                  </select>
                </div>
              </div>

              {isSelectedSunday && (
                <div
                  role="note"
                  className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950 flex items-start gap-2 leading-relaxed"
                >
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Sunday Selected:</strong> Our New Delhi desk operates Mon–Sat (9:30 AM–6:30 PM IST), while MEA and Embassy counters operate Mon–Fri. You can still submit this request — we will confirm Monday&apos;s earliest 10:00 AM pickup slot, or message us on WhatsApp for urgent coordination.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="pickup-destination"
                    className="block text-xs font-bold text-[#0A192F] mb-1.5"
                  >
                    Destination Country (Optional)
                  </label>
                  <input
                    id="pickup-destination"
                    type="text"
                    value={destinationCountry}
                    aria-invalid={isBlockedDestinationQuery(destinationCountry)}
                    onChange={(e) => setDestinationCountry(e.target.value)}
                    placeholder="e.g., UAE, Italy, Germany, Saudi Arabia"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                      isBlockedDestinationQuery(destinationCountry)
                        ? "border-red-400 bg-red-50/40 focus:ring-red-500"
                        : "border-slate-300 focus:ring-[#0F766E]"
                    }`}
                  />
                  {isBlockedDestinationQuery(destinationCountry) && (
                    <p
                      role="alert"
                      className="mt-1 text-[11px] font-semibold text-red-700 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0" aria-hidden="true" />
                      <span>{BLOCKED_DESTINATION_MESSAGE}</span>
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="pickup-speed"
                    className="block text-xs font-bold text-[#0A192F] mb-1.5"
                  >
                    Processing Priority
                  </label>
                  <select
                    id="pickup-speed"
                    value={speed}
                    onChange={(e) => setSpeed(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                  >
                    <option value="Standard Processing">Standard Processing</option>
                    <option value="Urgent / Fast-Track (Upcoming Visa / Joining Date)">
                      Urgent / Fast-Track (Upcoming Visa / Joining Date)
                    </option>
                  </select>
                </div>
              </div>

              <fieldset className="space-y-2">
                <legend className="text-xs font-bold text-[#0A192F]">
                  Documents Ready for Pickup *
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DOC_TYPE_OPTIONS.map((doc) => {
                    const checked = selectedDocs.includes(doc);
                    return (
                      <label
                        key={doc}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                          checked
                            ? "bg-teal-50 border-[#0F766E] text-[#0A192F]"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDoc(doc)}
                          className="w-4 h-4 rounded border-slate-300 text-[#0F766E] focus:ring-[#0F766E]"
                        />
                        <span>{doc}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {errorMsg && (
                <p
                  role="alert"
                  className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
                >
                  {errorMsg}
                </p>
              )}

              {deskStatus && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-700 flex items-start gap-2">
                  <Clock
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      deskStatus.isSameDayPickupOpen
                        ? "text-[#0F766E]"
                        : "text-slate-500"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#0A192F]">{deskStatus.shortLabel}:</strong>{" "}
                    {deskStatus.pickupWindowNote}
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#0A192F] hover:bg-slate-800 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <Truck className="w-4 h-4 text-teal-300 shrink-0" aria-hidden="true" />
                <span>Confirm Pickup Request &amp; Generate Dispatch Slip</span>
              </button>

              {bookingSummary && (
                <div
                  role="status"
                  className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-extrabold text-emerald-950">
                        Pickup Request Ready — Confirm Directly with Our Delhi Dispatch Desk
                      </p>
                      <p className="text-xs text-emerald-900 mt-0.5">
                        Tap WhatsApp below to lock your slot immediately and receive your executive name or insured courier AWB label.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={getWhatsAppUrl(bookingSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-xs font-extrabold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Confirm Slot on WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:${BUSINESS_CONFIG.email}?subject=${encodeURIComponent(
                        `Doorstep Pickup Request — ${city.trim()} (${cleanPincodeDigits})`
                      )}&body=${encodeURIComponent(bookingSummary)}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-[#0A192F] text-xs font-bold transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right Sidebar: Safety & Packing Protocol */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
              <h2 className="text-base font-extrabold font-display text-[#0A192F]">
                4-Step Safe Pickup &amp; Custody Promise
              </h2>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <FileCheck2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A192F]">Pre-Pickup Scan Audit:</strong>{" "}
                    We review a phone photo first to catch lamination or name mismatches before collection.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Video className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A192F]">CCTV Unboxing Video:</strong>{" "}
                    The moment your sealed parcel opens at our Mayur Vihar Phase 1 desk, we send you video proof on WhatsApp.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <PackageCheck className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A192F]">Rigid Waterproof Sleeves:</strong>{" "}
                    Individual barcoded folder per applicant; zero stapling or folding of originals.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A192F]">Stage-by-Stage Proof &amp; Insured Return:</strong>{" "}
                    WhatsApp photos after HRD, MEA &amp; Embassy completion prior to insured BlueDart/DTDC/DHL dispatch.
                  </span>
                </li>
              </ul>

              <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                <a
                  href="/downloads"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/downloads");
                  }}
                  className="inline-flex items-center gap-1.5 font-bold text-[#0F766E] hover:text-[#0A192F]"
                >
                  <span>Print Courier Packing Slip &amp; Authorization Letter →</span>
                </a>
              </div>
            </div>

            <div className="bg-[#0A192F] text-white rounded-2xl p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Self-Courier / Walk-In Delhi Desk</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091 (Near Metro Gate No. 2)
              </p>
              <div className="flex flex-col gap-1.5 text-xs text-slate-300 pt-1">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-teal-400 shrink-0" aria-hidden="true" />
                  <span>Mon – Sat · 9:30 AM to 6:30 PM IST</span>
                </div>
                <a
                  href={`tel:${BUSINESS_CONFIG.telPhone}`}
                  className="flex items-center gap-2 text-white font-bold hover:text-teal-300"
                >
                  <Phone className="w-3.5 h-3.5 text-teal-400 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.displayPhone}</span>
                </a>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-teal-400 shrink-0" aria-hidden="true" />
                  <a
                    href="/mea-embassy-holidays"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/mea-embassy-holidays");
                    }}
                    className="text-teal-300 hover:text-white underline underline-offset-2"
                  >
                    Check 2026 MEA &amp; Embassy Holiday Calendar
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <section className="space-y-6" aria-label="Doorstep Pickup FAQs">
          <FAQAccordion
            title="Doorstep Document Pickup FAQs — Delhi NCR &amp; Pan-India"
            subtitle="Answers on same-day Delhi NCR pickup zones, insured Pan-India courier collection, CCTV unboxing proof, and Saturday desk hours."
            items={SCHEDULE_PICKUP_FAQS}
          />
          <p className="text-xs text-slate-500 text-center">
            Reviewed by <strong className="text-slate-700">{BUSINESS_CONFIG.founderName}</strong> ({BUSINESS_CONFIG.founderTitle}, Mayur Vihar Phase 1, New Delhi) · Last Verified: Dec 2026
          </p>
          <DisclaimerBox />
        </section>
      </main>
    </div>
  );
};

export default SchedulePickupPage;
