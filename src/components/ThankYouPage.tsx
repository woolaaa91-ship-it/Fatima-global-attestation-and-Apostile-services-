import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  PhoneCall,
  ShieldCheck,
  ArrowRight,
  FileSearch,
  Home,
  Compass,
  Mail,
  MapPin,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  EnquiryReceipt,
  hasTrackedReceiptConversion,
  markReceiptConversionTracked,
  readEnquiryReceipt,
} from "../utils/enquiryReceipt";
import { trackThankYouConversion } from "../utils/analytics";

interface ThankYouPageProps {
  onNavigate: (path: string) => void;
}

function isSafeExternalActionHref(href?: string): boolean {
  if (!href) return false;
  const trimmed = href.trim();
  return (
    trimmed.startsWith("https://wa.me/") ||
    trimmed.startsWith("https://api.whatsapp.com/") ||
    trimmed.startsWith("mailto:")
  );
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({ onNavigate }) => {
  const [receipt, setReceipt] = useState<EnquiryReceipt | null>(null);

  useEffect(() => {
    const saved = readEnquiryReceipt();
    setReceipt(saved);

    if (saved && !hasTrackedReceiptConversion(saved.id)) {
      markReceiptConversionTracked(saved.id);
      trackThankYouConversion({
        receiptId: saved.id,
        leadType: saved.leadType,
        service: saved.servicesSummary,
        destinationCountry: saved.destinationCountry,
        sourcePage: saved.sourcePage,
      });
    }
  }, []);

  const isPriorityCall = receipt?.leadType === "priority_call";
  const isEmailLead = receipt?.leadType === "quote_email";

  const fallbackWhatsAppHref = getWhatsAppUrl(
    "Hello Fatima Global, I just submitted an attestation/apostille enquiry on your website. Please share my process route and fee quotation."
  );

  const primaryWhatsAppHref =
    receipt?.whatsappUrl && isSafeExternalActionHref(receipt.whatsappUrl)
      ? receipt.whatsappUrl
      : fallbackWhatsAppHref;

  const safeMailtoHref =
    receipt?.mailtoHref && isSafeExternalActionHref(receipt.mailtoHref)
      ? receipt.mailtoHref
      : `mailto:${BUSINESS_CONFIG.email}`;

  return (
    <main className="bg-slate-50/70 min-h-[75vh] py-10 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
          {/* Top Navy-Teal Header Banner */}
          <div className="bg-gradient-to-r from-[#0A192F] via-[#0B2545] to-[#0F4C5C] px-6 sm:px-10 py-8 sm:py-10 text-white border-b border-[#D49B27]/40">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#25D366]/20 border border-[#25D366]/40 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-4">
              <CheckCircle2 className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
              <span>
                {isPriorityCall
                  ? "Priority Callback Request Ready"
                  : isEmailLead
                  ? "Email Quotation Request Prepared"
                  : "Attestation Enquiry Submitted"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white leading-tight">
              {isPriorityCall
                ? "Thank You — Your Priority Call Slot Is Ready"
                : "Thank You — Your Document Assessment Request Is Received"}
            </h1>

            <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              Our Mayur Vihar Phase 1, New Delhi documentation specialists review
              every submission manually against current MEA, State HRD/SDM, and
              Embassy rules before sharing your exact route and itemized fee quote.
            </p>
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            {/* Enquiry Summary Card (when navigated from a recent submission) */}
            {receipt && (
              <section
                aria-label="Enquiry Summary"
                className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0B2545]">
                    Your Reference Summary
                  </h2>
                  <span className="text-xs font-mono font-bold text-[#0F766E] bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-md">
                    Ref: {receipt.id}
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  {receipt.customerName && (
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Applicant Name
                      </dt>
                      <dd className="font-semibold text-[#0B2545] mt-0.5">
                        {receipt.customerName}
                      </dd>
                    </div>
                  )}
                  {receipt.callbackSlot && (
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Preferred Callback Slot
                      </dt>
                      <dd className="font-semibold text-[#0B2545] mt-0.5">
                        {receipt.callbackSlot}
                      </dd>
                    </div>
                  )}
                  {receipt.servicesSummary && (
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Service Selected
                      </dt>
                      <dd className="font-semibold text-[#0B2545] mt-0.5">
                        {receipt.servicesSummary}
                      </dd>
                    </div>
                  )}
                  {receipt.destinationCountry && (
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Destination Country
                      </dt>
                      <dd className="font-semibold text-[#0B2545] mt-0.5">
                        {receipt.destinationCountry}
                      </dd>
                    </div>
                  )}
                  {receipt.cityState && (
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Current Location
                      </dt>
                      <dd className="font-semibold text-[#0B2545] mt-0.5">
                        {receipt.cityState}
                      </dd>
                    </div>
                  )}
                  {receipt.documentDetails && (
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Document Details
                      </dt>
                      <dd className="font-semibold text-[#0B2545] mt-0.5 break-words">
                        {receipt.documentDetails}
                      </dd>
                    </div>
                  )}
                </dl>
              </section>
            )}

            {/* Primary Action: Re-open WhatsApp or Email if browser blocked popup */}
            <section className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-5 space-y-4">
              <div className="space-y-1">
                <h2 className="text-base font-extrabold text-[#0B2545]">
                  {isEmailLead
                    ? "Did Your Email App Open Automatically?"
                    : "Complete Your Pre-Check Directly on WhatsApp"}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {isEmailLead
                    ? "If your email client did not open automatically, click below to open your pre-filled email or reach our Delhi Desk immediately on WhatsApp."
                    : "If WhatsApp did not open in a new tab automatically, tap below to send your pre-filled enquiry to our Delhi Desk and optionally attach a clear photo of your document for a free pre-check."}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={primaryWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-label="Thank You Page WhatsApp Open"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-extrabold shadow-sm transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
                  <span>Open WhatsApp Desk Chat</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                {isEmailLead ? (
                  <a
                    href={safeMailtoHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0B2545] hover:bg-[#133560] text-white text-sm font-bold transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </a>
                ) : (
                  <a
                    href={`tel:${BUSINESS_CONFIG.telPhone}`}
                    data-analytics-label="Thank You Page Direct Call"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#0B2545] border border-slate-300 text-sm font-bold transition-colors whitespace-nowrap"
                  >
                    <PhoneCall className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                    <span>Call {BUSINESS_CONFIG.displayPhone}</span>
                  </a>
                )}
              </div>
            </section>

            {/* What Happens Next (3 Clear Steps) */}
            <section className="space-y-4">
              <h2 className="text-base font-extrabold text-[#0B2545] flex items-center gap-2">
                <Clock className="w-4.5 h-4.5 text-[#0F766E]" aria-hidden="true" />
                <span>What Happens Next?</span>
              </h2>

              <ol className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <li className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0B2545] text-[#F2C96B] text-xs font-extrabold">
                    1
                  </span>
                  <h3 className="text-sm font-bold text-[#0B2545]">
                    15–30 Min Desk Review
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    During office hours (Mon–Sat, 9:30 AM – 6:30 PM IST), our
                    specialist verifies your document type and destination rule.
                  </p>
                </li>
                <li className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0F766E] text-white text-xs font-extrabold">
                    2
                  </span>
                  <h3 className="text-sm font-bold text-[#0B2545]">
                    Itemized Route &amp; Fee Quote
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    You receive a transparent breakdown separating official MEA /
                    Embassy charges from service fees and realistic timelines.
                  </p>
                </li>
                <li className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#D49B27] text-[#0A192F] text-xs font-extrabold">
                    3
                  </span>
                  <h3 className="text-sm font-bold text-[#0B2545]">
                    Zero Upfront Risk
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Do not courier originals until our Delhi Desk confirms your
                    scan check for name match, registrar seals, and lamination.
                  </p>
                </li>
              </ol>
            </section>

            {/* Office Trust Footer */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
              <div className="flex items-start sm:items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <span>
                  <strong className="text-[#0B2545]">Delhi Desk:</strong>{" "}
                  {BUSINESS_CONFIG.address}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[#0F766E] font-semibold shrink-0">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>CCTV Unboxing &amp; Live Tracking</span>
              </div>
            </div>

            {/* Helpful Navigation Links */}
            <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate("/")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B2545] text-xs font-bold transition-colors cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Homepage</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("/document-route-finder")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200 text-xs font-bold transition-colors cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Check Another Document Route</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("/track-document")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-bold transition-colors cursor-pointer"
              >
                <FileSearch className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Track Existing Order</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
