import React, { useEffect, useState } from "react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Ban,
  Building2,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileCheck2,
  FileWarning,
  HeartHandshake,
  Lock,
  MapPin,
  Phone,
  QrCode,
  Quote,
  Scale,
  SearchCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { BrandLogo } from "./BrandLogo";
import { FAQAccordion } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";
import {
  CONSULTANT_Q2_MEA_FEE,
  CONSULTANT_Q9_GOV_AGENCY,
} from "../data/consultantFaqs";
import {
  FOUNDER_COMPARISON_QUOTE,
  REAL_APPLICANT_SCENARIOS,
  SELF_CHECK_RISK_FLAGS,
  WHEN_TO_CHOOSE_AUTHORIZED,
  WHEN_TO_CHOOSE_FATIMA_GLOBAL,
  WHY_CHOOSE_US_COMPARISON_ROWS,
  WHY_CHOOSE_US_DIRECT_VERDICT,
  WHY_CHOOSE_US_FAQS,
} from "../data/whyChooseUsComparison";

interface AboutPageProps {
  onNavigate: (path: string) => void;
  initialFocusSection?: "advisory-vs-counters";
}

// Single deduplicated FAQ list combining company transparency + counter comparison (zero overlapping questions)
const UNIFIED_ABOUT_AND_WHY_US_FAQS = [
  CONSULTANT_Q9_GOV_AGENCY,
  CONSULTANT_Q2_MEA_FEE,
  ...WHY_CHOOSE_US_FAQS,
];

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  initialFocusSection,
}) => {
  const [selectedRiskIds, setSelectedRiskIds] = useState<string[]>([]);

  useEffect(() => {
    const hashTarget =
      typeof window !== "undefined"
        ? window.location.hash.replace(/^#/, "")
        : "";
    const targetId = hashTarget || initialFocusSection;
    if (!targetId) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initialFocusSection]);

  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    onNavigate(href);
  };

  const scrollToLocalSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleRiskFlag = (id: string) => {
    setSelectedRiskIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedFlags = SELF_CHECK_RISK_FLAGS.filter((f) =>
    selectedRiskIds.includes(f.id)
  );

  const getInlineWhatsAppMessage = (flagTag: string) => {
    if (selectedFlags.length > 1) {
      return `Hello Azad K & Fatima Global Attestation team, I completed your 30-second self-check and flagged: ${selectedFlags
        .map((f) => f.whatsappTag)
        .join(", ")}. Please guide me on the safest pre-submission route.`;
    }
    return `Hello Azad K & Fatima Global Attestation team, I selected "${flagTag}" in your 30-second self-check. Please guide me on the safest pre-submission route before I courier my originals.`;
  };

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
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              aria-current="page"
              className="text-[#0A192F] font-semibold shrink-0"
            >
              About Us &amp; Why Choose Us
            </span>
          </nav>
        </div>
      </div>

      {/* UNIFIED HERO — Calm Authority, Human Story & Honest Positioning */}
      <header className="bg-[#0A192F] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-14">
          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-teal-300">
              <MapPin className="w-3.5 h-3.5 text-teal-300 shrink-0" />
              <span>
                Real People in New Delhi · Mayur Vihar Phase 1 Desk · Independent Document Advisory
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-white font-display tracking-tight leading-[1.15] text-balance">
              About Fatima Global Attestation &amp; Why Clients Choose Us
            </h1>

            <p className="text-sm sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
              Sending an original degree, birth certificate, or marriage certificate by courier is stressful. Led by{" "}
              <strong className="text-white font-semibold">Azad K</strong> in New Delhi, we combine personal accountability with strict pre-submission audits—and tell you honestly when a standard submission counter is enough versus when your file needs expert advisory.
            </p>

            {/* Primary + Secondary Action Row */}
            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href={getWhatsAppUrl(
                  "Hello Fatima Global Attestation, I read your About Us & Why Choose Us page and want to share a scan of my document for a pre-submission audit."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon
                  aria-hidden="true"
                  className="w-4 h-4 text-white shrink-0"
                />
                <span>Request WhatsApp Scan Audit</span>
              </a>

              <a
                href="/document-route-finder"
                onClick={(e) => handleInternalLink(e, "/document-route-finder")}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Compass className="w-4 h-4 text-teal-300 shrink-0" />
                <span>Check Exact Document Route</span>
                <ArrowRight className="w-4 h-4 text-slate-300 shrink-0" />
              </a>
            </div>

            {/* Clean In-Page Jump Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToLocalSection("founder-story")}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-100 border border-white/15 text-xs font-semibold transition-colors cursor-pointer"
              >
                1. Founder Story &amp; Delhi Office
              </button>
              <button
                type="button"
                onClick={() => scrollToLocalSection("advisory-vs-counters")}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-100 border border-white/15 text-xs font-semibold transition-colors cursor-pointer"
              >
                2. Advisory vs. Submission Counters
              </button>
              <button
                type="button"
                onClick={() => scrollToLocalSection("self-check")}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-100 border border-white/15 text-xs font-semibold transition-colors cursor-pointer"
              >
                3. 30-Second Self-Check
              </button>
              <button
                type="button"
                onClick={() => scrollToLocalSection("safety-and-tracking")}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-100 border border-white/15 text-xs font-semibold transition-colors cursor-pointer"
              >
                4. Safety Vault &amp; Live Tracking
              </button>
              <button
                type="button"
                onClick={() => scrollToLocalSection("what-we-do-not-do")}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-100 border border-white/15 text-xs font-semibold transition-colors cursor-pointer"
              >
                5. What We Do NOT Do
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12 space-y-12 sm:space-y-14">
        {/* SECTION 1: FOUNDER STORY + VERIFIED DELHI OFFICE */}
        <section
          id="founder-story"
          aria-labelledby="founder-story-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 items-start scroll-mt-24"
        >
          <div className="lg:col-span-7 min-w-0">
            <div className="rounded-2xl bg-[#FFFDF9] border border-amber-200/90 shadow-xs p-5 sm:p-8 space-y-5 relative overflow-hidden">
              <div className="flex items-start justify-between gap-3 border-b border-amber-200/70 pb-3.5 min-w-0">
                <div className="flex items-start gap-2.5 min-w-0 flex-1">
                  <div className="w-9 h-9 rounded-full bg-[#0A192F] text-amber-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Quote className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800 block leading-snug break-words">
                      Meet Our Founder · Note from New Delhi
                    </span>
                    <h2
                      id="founder-story-heading"
                      className="text-base sm:text-xl font-extrabold text-[#0A192F] font-serif leading-snug mt-0.5 break-words"
                    >
                      The Story Behind Fatima Global — Azad K
                    </h2>
                  </div>
                </div>
                <span className="hidden sm:inline-block text-[11px] font-semibold text-slate-500 italic shrink-0">
                  Mayur Vihar Phase 1, New Delhi
                </span>
              </div>

              <div className="space-y-4 text-slate-800 text-sm sm:text-[15.5px] leading-relaxed font-serif">
                <p>
                  &ldquo;When we began working near the attestation desks in New Delhi, we met too many students and working families who had already been burned—misplaced original degree certificates, silent agents vanishing after taking cash advances, and weeks of anxiety while visa deadlines slipped away. We saw parents from Kerala, Punjab, Uttar Pradesh, and Hyderabad spending hard-earned savings on flights to Delhi just to discover a single stamp was done in the wrong order.&rdquo;
                </p>
                <p>
                  &ldquo;That is why we founded <strong>Fatima Global Attestation</strong> in <strong>Mayur Vihar Phase 1, New Delhi</strong>—to bring radical, verifiable transparency to a confusing process. Every single client receives three non-negotiable protections: a <strong>Pre-Submission Scan Audit</strong> on WhatsApp before you pay a rupee or courier originals, <strong>CCTV Video Proof of Unboxing</strong> the moment your parcel reaches our desk, and <strong>Live FGA Tracking</strong> at every HRD, SDM, MEA, and Embassy stage.&rdquo;
                </p>
              </div>

              {/* Single Core Philosophy Pull-Quote (No Duplicate Bottom Founder Block) */}
              <blockquote className="border border-teal-200/80 bg-white/95 px-4 py-3.5 rounded-xl text-sm sm:text-base font-serif italic font-semibold text-[#0A192F] leading-snug">
                &ldquo;{FOUNDER_COMPARISON_QUOTE.quote}&rdquo;
              </blockquote>

              {/* Three Non-Negotiable Transparency Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="rounded-xl bg-white border border-amber-200/80 px-3 py-2.5">
                  <span className="text-[11px] font-extrabold text-[#0F766E] block uppercase tracking-wide">
                    1. Video Proof
                  </span>
                  <span className="text-xs text-slate-700 leading-snug block mt-0.5">
                    CCTV unboxing confirmation the moment your courier reaches Delhi.
                  </span>
                </div>
                <div className="rounded-xl bg-white border border-amber-200/80 px-3 py-2.5">
                  <span className="text-[11px] font-extrabold text-[#0F766E] block uppercase tracking-wide">
                    2. Live FGA Tracking
                  </span>
                  <span className="text-xs text-slate-700 leading-snug block mt-0.5">
                    Real-time milestone updates from HRD/SDM through MEA &amp; Embassy.
                  </span>
                </div>
                <div className="rounded-xl bg-white border border-amber-200/80 px-3 py-2.5">
                  <span className="text-[11px] font-extrabold text-[#0F766E] block uppercase tracking-wide">
                    3. Pre-Submission Audit
                  </span>
                  <span className="text-xs text-slate-700 leading-snug block mt-0.5">
                    Honest WhatsApp scan review before you spend money or courier originals.
                  </span>
                </div>
              </div>

              {/* Founder Signature Block */}
              <div className="pt-4 border-t border-amber-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    aria-label="Azad K — Founder, Fatima Global Attestation New Delhi"
                    className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#0A192F] to-[#0F766E] border-2 border-amber-300/80 text-amber-200 flex flex-col items-center justify-center shrink-0 shadow-xs"
                  >
                    <span className="font-serif text-base font-extrabold tracking-tight leading-none">
                      AK
                    </span>
                    <span className="text-[8px] font-bold uppercase tracking-widest text-teal-200 mt-0.5">
                      Founder
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-lg font-bold text-[#0A192F] font-serif italic tracking-tight leading-snug">
                      {FOUNDER_COMPARISON_QUOTE.author}
                    </p>
                    <p className="text-xs font-bold text-teal-800">
                      Founder &amp; Senior Attestation Specialist · New Delhi
                    </p>
                    <p className="text-[11px] text-slate-600 font-medium mt-0.5">
                      &ldquo;{BUSINESS_CONFIG.tagline}&rdquo;
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 text-xs font-bold self-start sm:self-center shrink-0">
                  <Award className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  <span>Direct New Delhi Desk</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Verified Physical Office Card */}
          <div className="lg:col-span-5 min-w-0 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xs bg-white">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#0A192F] via-[#0E2442] to-[#0D4A56] flex flex-col items-center justify-center p-6 text-center">
                <div className="w-14 h-14 rounded-2xl bg-teal-500/15 border border-teal-400/35 flex items-center justify-center mb-3 shadow-xs">
                  <ShieldCheck className="w-7 h-7 text-amber-300" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                  Verified Physical Office • Walk-Ins &amp; Courier
                </span>
                <span className="text-sm sm:text-base font-extrabold text-white mt-1 font-display">
                  Mayur Vihar Phase 1, New Delhi – 110091
                </span>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <span className="text-xs font-bold tracking-wide bg-slate-950/75 backdrop-blur-xs px-2.5 py-1 rounded">
                    Direct New Delhi Processing Hub
                  </span>
                  <BrandLogo variant="mark" className="w-6 h-6 rounded-sm" />
                </div>
              </div>

              <div className="p-5 bg-white border-t border-slate-100 space-y-3">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-teal-800 block">
                    Our Physical New Delhi Address
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 mt-1 leading-relaxed">
                    {BUSINESS_CONFIG.name}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                    147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091, East Delhi, India
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <a
                    href={`tel:${BUSINESS_CONFIG.telPhone}`}
                    className="inline-flex items-center gap-1.5 font-bold text-[#0A192F] hover:text-teal-700"
                  >
                    <Phone className="w-3.5 h-3.5 text-teal-700" />
                    <span className="tabular-nums">{BUSINESS_CONFIG.displayPhone}</span>
                  </a>
                  <span className="text-[11px] font-semibold text-emerald-800">
                    Mon–Sat · 9:30 AM – 6:30 PM (IST)
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Verdict Box tucked right beside/under office card on desktop for immediate clarity */}
            <div
              id="quick-verdict"
              className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#0F766E]">
                <Scale className="w-4 h-4 shrink-0" />
                <span>{WHY_CHOOSE_US_DIRECT_VERDICT.heading}</span>
              </div>
              <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                {WHY_CHOOSE_US_DIRECT_VERDICT.summary}
              </p>
              <p className="text-[11px] text-slate-500 pt-1">
                {WHY_CHOOSE_US_DIRECT_VERDICT.lastReviewedNote}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: AUTHORIZED SUBMISSION COUNTERS VS. FATIMA GLOBAL ATTESTATION */}
        <section
          id="advisory-vs-counters"
          aria-labelledby="comparison-table-heading"
          className="space-y-8 scroll-mt-24"
        >
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold text-teal-800 tracking-wide">
              01. Honest Side-by-Side Comparison
            </p>
            <h2
              id="comparison-table-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight text-balance"
            >
              Authorized Submission Counters vs. Fatima Global Attestation
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We respect official government channels. Authorized Submission Counters and specialist advisories serve two very different roles in India&apos;s attestation ecosystem—here is the exact difference across six critical factors.
            </p>
          </div>

          {/* Desktop Semantic Comparison Table (md and up) */}
          <div className="hidden md:block rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">
                Comparison between Authorized Submission Counters and Fatima Global Attestation across Scope, Document Pre-Check, Personalized Routing, Document Safety, Tracking, and Complex Cases.
              </caption>
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90">
                  <th
                    scope="col"
                    className="w-[18%] py-4 px-5 text-xs font-bold text-slate-600"
                  >
                    Evaluation Factor
                  </th>
                  <th
                    scope="col"
                    className="w-[39%] py-4 px-6 text-sm font-bold text-slate-800 border-l border-slate-200"
                  >
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>Authorized Submission Counters</span>
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="w-[43%] py-4 px-6 text-sm font-bold text-[#0A192F] bg-teal-50/60 border-l border-teal-200/80"
                  >
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0" />
                      <span>Fatima Global Attestation (Expert Advisory)</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {WHY_CHOOSE_US_COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.id}
                    className="align-top transition-colors hover:bg-slate-50/50"
                  >
                    <th
                      scope="row"
                      className="py-5 px-5 text-sm font-bold text-[#0A192F] font-display"
                    >
                      <span className="text-xs font-mono text-slate-400 tabular-nums block mb-1">
                        0{idx + 1}
                      </span>
                      {row.criterion}
                    </th>

                    <td className="py-5 px-6 border-l border-slate-200">
                      <p className="text-sm font-semibold text-slate-900">
                        {row.authorizedCenterTitle}
                      </p>
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-1.5">
                        {row.authorizedCenterDetail}
                      </p>
                    </td>

                    <td className="py-5 px-6 bg-teal-50/25 border-l border-teal-200/70">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <div className="space-y-1.5">
                          <p className="text-sm font-bold text-[#0A192F]">
                            {row.fatimaGlobalTitle}
                          </p>
                          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                            {row.fatimaGlobalDetail}
                          </p>
                          {row.relatedLink && (
                            <a
                              href={row.relatedLink.href}
                              onClick={(e) =>
                                handleInternalLink(e, row.relatedLink!.href)
                              }
                              className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors"
                            >
                              <span>{row.relatedLink.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                            </a>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Comparison Cards (below md) */}
          <div className="md:hidden space-y-4">
            {WHY_CHOOSE_US_COMPARISON_ROWS.map((row, idx) => (
              <article
                key={row.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden"
              >
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                  <h3 className="text-sm font-extrabold text-[#0A192F] font-display">
                    <span className="font-mono text-xs text-slate-400 tabular-nums mr-2">
                      0{idx + 1}.
                    </span>
                    {row.criterion}
                  </h3>
                </div>

                <div className="divide-y divide-slate-200">
                  <div className="p-4 space-y-1">
                    <p className="text-[11px] font-bold text-slate-500">
                      Authorized Submission Counters
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {row.authorizedCenterTitle}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {row.authorizedCenterDetail}
                    </p>
                  </div>

                  <div className="p-4 bg-teal-50/35 space-y-1.5">
                    <p className="text-[11px] font-bold text-[#0F766E]">
                      Fatima Global Attestation (Expert Advisory)
                    </p>
                    <p className="text-sm font-bold text-[#0A192F]">
                      {row.fatimaGlobalTitle}
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {row.fatimaGlobalDetail}
                    </p>
                    {row.relatedLink && (
                      <a
                        href={row.relatedLink.href}
                        onClick={(e) =>
                          handleInternalLink(e, row.relatedLink!.href)
                        }
                        className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors"
                      >
                        <span>{row.relatedLink.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 3 Real-World Scenarios */}
          <div className="space-y-4 pt-2">
            <div className="max-w-3xl space-y-1.5">
              <p className="text-xs font-semibold text-teal-800 tracking-wide">
                02. Real-World Cases from Our New Delhi Desk
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight text-balance">
                3 Everyday Moments Where a Submission Counter Isn&apos;t Enough
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {REAL_APPLICANT_SCENARIOS.map((scenario) => (
                <article
                  key={scenario.id}
                  className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3.5">
                    <p className="text-[11px] font-bold text-teal-800 tracking-wide">
                      {scenario.tag}
                    </p>
                    <h4 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-display leading-snug">
                      {scenario.title}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {scenario.humanStakes}
                    </p>

                    <div className="pt-3 border-t border-slate-100 space-y-3">
                      <div className="space-y-1">
                        <p className="text-[11px] font-bold text-slate-500">
                          At an Authorized Submission Counter
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {scenario.counterOutcome}
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-teal-50/50 border border-teal-200/70 space-y-1">
                        <p className="text-[11px] font-bold text-[#0F766E]">
                          With Fatima Global Attestation
                        </p>
                        <p className="text-xs text-slate-800 leading-relaxed">
                          {scenario.fatimaGlobalSolution}
                        </p>
                      </div>
                    </div>
                  </div>

                  <a
                    href={scenario.relatedHref}
                    onClick={(e) => handleInternalLink(e, scenario.relatedHref)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors pt-2 border-t border-slate-100"
                  >
                    <span>{scenario.relatedLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: 30-SECOND HONEST SELF-CHECK (INLINE WHATSAPP PER OPTION) + WHEN TO CHOOSE WHOM */}
        <section
          id="self-check"
          aria-labelledby="when-to-choose-heading"
          className="space-y-6 scroll-mt-24"
        >
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold text-teal-800 tracking-wide">
              03. Honest Decision Guide
            </p>
            <h2
              id="when-to-choose-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display tracking-tight text-balance"
            >
              When to Choose Whom?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We never push paid consultancy when you do not need it. Tap any situation below that applies to your certificate—your tailored WhatsApp pre-check button appears right underneath that option.
            </p>
          </div>

          {/* Interactive 30-Second Honest Self-Check — Inline Per-Option WhatsApp Reveal */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0A192F] text-amber-300 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#0A192F] font-display">
                    30-Second Honest Self-Check: Does Your File Need Expert Advisory?
                  </h3>
                  <p className="text-xs text-slate-600">
                    Tap any statement that applies to your certificates right now:
                  </p>
                </div>
              </div>
              {selectedRiskIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedRiskIds([])}
                  className="text-xs font-semibold text-slate-500 hover:text-[#0A192F] underline underline-offset-2 self-start sm:self-center cursor-pointer"
                >
                  Reset selection
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
              {SELF_CHECK_RISK_FLAGS.map((flag) => {
                const isSelected = selectedRiskIds.includes(flag.id);
                return (
                  <div
                    key={flag.id}
                    className={`rounded-xl border transition-colors overflow-hidden ${
                      isSelected
                        ? "border-[#0F766E] shadow-xs"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleRiskFlag(flag.id)}
                      className={`w-full text-left p-3.5 transition-colors cursor-pointer flex items-start gap-3 ${
                        isSelected
                          ? "bg-teal-50/80 text-[#0A192F]"
                          : "bg-slate-50/70 text-slate-700"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? "bg-[#0F766E] border-[#0F766E] text-white"
                            : "bg-white border-slate-300"
                        }`}
                      >
                        {isSelected && <CheckCircle2 className="w-3 h-3" />}
                      </span>
                      <span className="space-y-0.5 min-w-0">
                        <span className="block text-xs sm:text-sm font-bold leading-snug">
                          {flag.label}
                        </span>
                        <span className="block text-[11px] text-slate-600 leading-snug">
                          {flag.shortReason}
                        </span>
                      </span>
                    </button>

                    {/* Inline WhatsApp Verdict & Button directly beneath the selected option */}
                    {isSelected && (
                      <div
                        role="status"
                        aria-live="polite"
                        className="bg-[#0A192F] text-white px-4 py-3.5 border-t border-teal-700/40 space-y-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-amber-300 text-[11px] font-bold">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            <span>Rejection Risk Flagged — Expert Advisory Recommended</span>
                          </div>
                          <p className="text-xs text-slate-200 leading-relaxed">
                            Because your file involves{" "}
                            <strong className="text-white">{flag.whatsappTag}</strong>, submitting blindly at a standard counter risks delays or document damage. Share a photo with Azad K&apos;s New Delhi desk first.
                          </p>
                        </div>

                        <a
                          href={getWhatsAppUrl(
                            getInlineWhatsAppMessage(flag.whatsappTag)
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold transition-colors"
                        >
                          <WhatsAppIcon
                            aria-hidden="true"
                            className="w-4 h-4 text-white shrink-0"
                          />
                          <span>Send Scan for Pre-Check</span>
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Neutral Helper Strip shown ONLY when no risk option is selected */}
            {selectedFlags.length === 0 && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl p-4 sm:p-5 border bg-slate-50 border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#0A192F]">
                    None of the above apply? An Authorized Submission Counter may be enough.
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    If your originals are unlaminated, spelling matches your passport, and you already know the exact required stamp sequence, standard counter submission works well. You can still confirm your stamp order in our Route Finder first.
                  </p>
                </div>
                <a
                  href="/document-route-finder"
                  onClick={(e) =>
                    handleInternalLink(e, "/document-route-finder")
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-xs font-bold text-[#0A192F] transition-colors whitespace-nowrap shrink-0"
                >
                  <Compass className="w-3.5 h-3.5 text-[#0F766E]" />
                  <span>Open Route Finder</span>
                </a>
              </div>
            )}
          </div>

          {/* Side-by-Side Decision Checklist */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      Standard Counter Option
                    </p>
                    <h3 className="text-lg font-extrabold text-slate-900 font-display">
                      Choose an Authorized Submission Counter if:
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  You have a straightforward visa application, your documents are perfectly ready, and you just need to submit them.
                </p>

                <ul className="space-y-3 pt-1">
                  {WHEN_TO_CHOOSE_AUTHORIZED.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
                Tip: Even if you plan to submit at an official counter yourself, verify your required stamp order first using our{" "}
                <a
                  href="/document-route-finder"
                  onClick={(e) => handleInternalLink(e, "/document-route-finder")}
                  className="font-semibold text-[#0F766E] hover:text-[#0A192F] underline underline-offset-2"
                >
                  Document Route Finder
                </a>
                .
              </div>
            </div>

            <div className="rounded-2xl bg-[#0A192F] text-white border border-slate-800 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/35 flex items-center justify-center text-teal-300 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-teal-300">
                      End-to-End Expert Advisory
                    </p>
                    <h3 className="text-lg font-extrabold text-white font-display">
                      Choose Fatima Global Attestation if:
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-200 leading-relaxed">
                  You have a laminated degree, a name mismatch, a complex destination (Germany/Saudi), need sworn translation, or cannot afford a rejection.
                </p>

                <ul className="space-y-3 pt-1">
                  {WHEN_TO_CHOOSE_FATIMA_GLOBAL.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-100 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-4 text-xs">
                <a
                  href="/document-safety"
                  onClick={(e) => handleInternalLink(e, "/document-safety")}
                  className="inline-flex items-center gap-1.5 font-bold text-teal-300 hover:text-white transition-colors"
                >
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>Document Safety Protocol</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href="/guides/remove-lamination"
                  onClick={(e) =>
                    handleInternalLink(e, "/guides/remove-lamination")
                  }
                  className="inline-flex items-center gap-1.5 font-bold text-amber-300 hover:text-white transition-colors"
                >
                  <FileWarning className="w-3.5 h-3.5 shrink-0" />
                  <span>Safe Lamination Removal Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: PHYSICAL SAFETY VAULT & LIVE FGA TRACKING */}
        <section
          id="safety-and-tracking"
          className="space-y-8 scroll-mt-24"
          aria-labelledby="safety-vault-heading"
        >
          {/* 4 Strict Physical Safety Rules */}
          <div className="rounded-2xl bg-[#0A192F] text-white p-6 sm:p-10 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-800 pb-5">
              <div className="max-w-2xl space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Physical Custodianship Inside Our Mayur Vihar Phase 1 Desk</span>
                </div>
                <h2
                  id="safety-vault-heading"
                  className="text-xl sm:text-2xl font-extrabold text-white font-display leading-snug text-balance"
                >
                  4 Strict Physical Safety Rules We Follow for Every Original Certificate
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Reissuing an original degree or old birth certificate can take months. That is why we enforce strict physical handling discipline inside our Delhi office:
                </p>
              </div>
              <a
                href="/document-safety"
                onClick={(e) => handleInternalLink(e, "/document-safety")}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 border border-teal-400/40 text-xs font-bold text-teal-200 transition-colors shrink-0 cursor-pointer"
              >
                <span>See Full Safety &amp; Lamination Protocol</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-300 tabular-nums">
                  RULE 01
                </span>
                <h3 className="text-sm font-bold text-white font-display">
                  No Staples, No Holes &amp; No Raw Glue
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  We never punch holes or staple directly through your original degree or marriage certificate. MEA QR stickers and stamps are placed strictly on clean reverse margins.
                </p>
              </div>

              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-300 tabular-nums">
                  RULE 02
                </span>
                <h3 className="text-sm font-bold text-white font-display">
                  1 Family File = 1 Rigid Waterproof Folder
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Your certificates are never tossed into loose bulk agent bundles. Each client receives an individual barcoded hard-plastic sleeve from intake to return dispatch.
                </p>
              </div>

              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-300 tabular-nums">
                  RULE 03
                </span>
                <h3 className="text-sm font-bold text-white font-display">
                  Locked Overnight Fire-Safe Delhi Vault
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Files awaiting next-morning MEA or Embassy submission stay locked inside our Mayur Vihar Phase 1 steel vault—never left overnight with outside street runners.
                </p>
              </div>

              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-300 tabular-nums">
                  RULE 04
                </span>
                <h3 className="text-sm font-bold text-white font-display">
                  WhatsApp Final Stamp Proof Before Dispatch
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Before sealing your insured BlueDart, DHL, or DTDC return envelope, we send you a clear scan of the completed stamp on WhatsApp so you can verify everything first.
                </p>
              </div>
            </div>
          </div>

          {/* Live Document Tracking Facility */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-teal-800 uppercase tracking-wider">
                  <SearchCheck className="w-4 h-4 text-teal-700 shrink-0" />
                  <span>Proactive Milestone Updates · Live FGA Tracking</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 font-display leading-snug text-balance">
                  Never Wonder &ldquo;Where Is My Original Degree Right Now?&rdquo;
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  The moment your envelope reaches our New Delhi desk, you receive a unique{" "}
                  <strong>Tracking Reference ID (e.g., FGA-2026-XXXX)</strong> alongside proactive WhatsApp milestone updates until insured return delivery.
                </p>

                <div className="space-y-2.5 pt-1">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <span>
                      <strong>24×7 Online Status Check:</strong> Check live stage progress anytime without calling and waiting on hold.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <Truck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <span>
                      <strong>Direct Courier AWB Linked:</strong> Track insured domestic (BlueDart / DTDC) or international (DHL / FedEx) return delivery to your doorstep.
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href="/track-document"
                    onClick={(e) => handleInternalLink(e, "/track-document")}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A192F] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    <SearchCheck className="w-4 h-4 text-teal-400" />
                    <span>Open Live Tracking Portal</span>
                  </a>
                  <a
                    href="/pricing"
                    onClick={(e) => handleInternalLink(e, "/pricing")}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>View Transparent Fee Matrix</span>
                    <ArrowRight className="w-3.5 h-3.5 text-teal-700" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800 block">
                        Sample Live Tracking Timeline
                      </span>
                      <p className="text-xs sm:text-sm font-extrabold text-slate-900 font-mono tabular-nums">
                        Tracker ID: FGA-DL-84920 · Original Degree + Marriage Cert
                      </p>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
                      Live Milestone Feed
                    </span>
                  </div>

                  <ol className="space-y-3 text-xs">
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-teal-700 text-white font-mono font-bold flex items-center justify-center shrink-0 tabular-nums">
                        1
                      </span>
                      <div>
                        <p className="font-bold text-slate-900">
                          Received at Mayur Vihar Phase 1 Desk (CCTV Logged)
                        </p>
                        <p className="text-slate-600">
                          Originals inspected, placed in rigid waterproof sleeve &amp; WhatsApp receipt shared.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-teal-700 text-white font-mono font-bold flex items-center justify-center shrink-0 tabular-nums">
                        2
                      </span>
                      <div>
                        <p className="font-bold text-slate-900">
                          State HRD / Delhi SDM / Chamber Pre-Authentication
                        </p>
                        <p className="text-slate-600">
                          Designated signatory seal completed and verified for MEA submission.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-teal-700 text-white font-mono font-bold flex items-center justify-center shrink-0 tabular-nums">
                        3
                      </span>
                      <div>
                        <p className="font-bold text-slate-900">
                          Ministry of External Affairs (MEA) Stamp / QR Apostille
                        </p>
                        <p className="text-slate-600">
                          Official Government of India sticker/attestation applied in New Delhi.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-teal-700 text-white font-mono font-bold flex items-center justify-center shrink-0 tabular-nums">
                        4
                      </span>
                      <div>
                        <p className="font-bold text-slate-900">
                          Embassy Attestation &amp; High-Res Scan Sent on WhatsApp
                        </p>
                        <p className="text-slate-600">
                          Final quality check completed; photo of stamped certificate shared with you.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#0A192F] text-amber-300 font-mono font-bold flex items-center justify-center shrink-0 tabular-nums">
                        5
                      </span>
                      <div>
                        <p className="font-bold text-slate-900">
                          Dispatched via Insured BlueDart / DHL with Live AWB
                        </p>
                        <p className="text-slate-600">
                          Tamper-proof hard mailer dispatched directly to your home address in India or abroad.
                        </p>
                      </div>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4B: VERIFY OUR WORK YOURSELF (E-E-A-T & AI Citation Proof Strip — Zero Repetition) */}
        <section
          aria-labelledby="verify-proof-heading"
          className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5"
        >
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-semibold text-teal-800 tracking-wide">
              04. Independent Proof Before You Courier Anything
            </p>
            <h2
              id="verify-proof-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight text-balance"
            >
              Don&apos;t Just Trust Claims — Verify Our Work Yourself
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Before trusting any New Delhi office with an irreplaceable original certificate, inspect our actual completed Delhi-desk stamps, verified state-and-country routing engine, and official government QR verification steps yourself:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="/#proof-gallery"
              onClick={(e) => handleInternalLink(e, "/#proof-gallery")}
              className="group rounded-xl bg-slate-50 hover:bg-teal-50/40 border border-slate-200 hover:border-[#0F766E] p-4 flex flex-col justify-between gap-3 transition-colors"
            >
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-lg bg-[#0A192F] text-amber-300 flex items-center justify-center">
                  <FileCheck2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-[#0A192F] font-display">
                  Real Delhi-Desk Stamp Samples
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Zero stock photos. Inspect real MEA QR Apostille stickers, Delhi SDM seals, and UAE MOFA stamps completed at our desk.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] group-hover:text-[#0A192F]">
                <span>Inspect Real Samples</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </span>
            </a>

            <a
              href="/document-route-finder"
              onClick={(e) => handleInternalLink(e, "/document-route-finder")}
              className="group rounded-xl bg-slate-50 hover:bg-teal-50/40 border border-slate-200 hover:border-[#0F766E] p-4 flex flex-col justify-between gap-3 transition-colors"
            >
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-lg bg-[#0A192F] text-teal-300 flex items-center justify-center">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-[#0A192F] font-display">
                  28 States &amp; 8 UTs &times; 125+ Countries Engine
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Built on a verified treaty and state-board knowledge base showing if you need State HRD, Delhi SDM, or Embassy legalization.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] group-hover:text-[#0A192F]">
                <span>Open Route Finder</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </span>
            </a>

            <a
              href="/guides/remove-lamination"
              onClick={(e) => handleInternalLink(e, "/guides/remove-lamination")}
              className="group rounded-xl bg-slate-50 hover:bg-teal-50/40 border border-slate-200 hover:border-[#0F766E] p-4 flex flex-col justify-between gap-3 transition-colors"
            >
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-lg bg-[#0A192F] text-amber-300 flex items-center justify-center">
                  <FileWarning className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-[#0A192F] font-display">
                  Before &amp; After Lamination Proof
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  See how plastic-laminated certificates are prepared with a clean back stamping window—leaving front ink and holograms untouched.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] group-hover:text-[#0A192F]">
                <span>View Lamination Proof</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </span>
            </a>

            <a
              href="/verify/apostille-certificate"
              onClick={(e) =>
                handleInternalLink(e, "/verify/apostille-certificate")
              }
              className="group rounded-xl bg-slate-50 hover:bg-teal-50/40 border border-slate-200 hover:border-[#0F766E] p-4 flex flex-col justify-between gap-3 transition-colors"
            >
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-lg bg-[#0A192F] text-teal-300 flex items-center justify-center">
                  <QrCode className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-[#0A192F] font-display">
                  Official Govt QR &amp; MOFA Check
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Verify every completed MEA Apostille independently on esanad.nic.in and UAE MOFA on verify.mofa.gov.ae before your appointment.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] group-hover:text-[#0A192F]">
                <span>See Verification Steps</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </span>
            </a>
          </div>
        </section>

        {/* SECTION 4C: WHAT WE DO NOT DO (E-E-A-T Compliance & Transparency Boundaries) */}
        <section
          id="what-we-do-not-do"
          aria-labelledby="what-we-do-not-do-heading"
          className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5 scroll-mt-24"
        >
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
              05. Strict Compliance &amp; Honest Boundaries
            </p>
            <h2
              id="what-we-do-not-do-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight text-balance"
            >
              What We Do NOT Do
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Clear ethical boundaries protect your original certificates, your visa record, and your legal standing abroad. Here is what Fatima Global Attestation explicitly does not claim or handle:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center justify-center">
                <Ban className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#0A192F] font-display">
                We are NOT a government department or embassy.
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We are an independent private documentation consultancy in New Delhi. Official authentication stamps, MEA QR Apostilles, and consular seals are issued solely by the Government of India and foreign embassies.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center justify-center">
                <Ban className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#0A192F] font-display">
                We do NOT guarantee visa approval.
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Accurate document attestation removes paperwork rejection risks, but final visa, residency, university admission, and employment decisions rest exclusively with foreign embassies and immigration authorities.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center justify-center">
                <Ban className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#0A192F] font-display">
                We do NOT process fake or unverifiable documents.
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We have a zero-tolerance policy for forged, altered, backdated, or unaccredited certificates. Every document undergoes a pre-submission authenticity check before being routed to any government authority.
              </p>
            </div>
          </div>
        </section>

        {/* B2B & CORPORATE PARTNER DESK CROSS-LINK */}
        <section
          aria-label="B2B and Corporate HR Partner Desk"
          className="rounded-2xl bg-[#0A192F] text-white p-5 sm:p-6 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300 block">
              For Agencies, Study Abroad Consultants &amp; Corporate HR
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold font-display tracking-tight text-white">
              Need a Bulk Corporate HR or White-Label New Delhi Attestation Partner?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We operate dedicated Corporate HR batch processing (Germany APS, Saudi QVP, UAE MOFA) and a confidential white-label B2B partner desk in Mayur Vihar Phase 1 with consolidated tracking and CCTV intake.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="/corporate-hr-services"
              onClick={(e) => handleInternalLink(e, "/corporate-hr-services")}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0F766E] hover:bg-teal-600 text-white text-sm font-bold transition-colors"
            >
              <span>Corporate HR Services</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
            <a
              href="/b2b-partners"
              onClick={(e) => handleInternalLink(e, "/b2b-partners")}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm font-bold transition-colors"
            >
              <span>B2B Agency Desk</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </section>

        {/* SECTION 5: SINGLE COMBINED DEDUPLICATED FAQS + DISCLAIMER */}
        <section className="space-y-6" aria-label="Frequently asked questions">
          <FAQAccordion
            title="Frequently Asked Questions: About Us, Fees & Authorized Counters"
            subtitle="Clear, factual answers on our independent private agency status, official MEA fees, biometrics boundaries, and physical document safety."
            items={UNIFIED_ABOUT_AND_WHY_US_FAQS}
          />
          <DisclaimerBox />
        </section>
      </main>
    </div>
  );
};

export default AboutPage;
