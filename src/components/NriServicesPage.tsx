import React, { useState } from "react";
import {
  Globe2,
  Plane,
  Video,
  Truck,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  ChevronRight,
  FileCheck2,
  Clock,
  Lock,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { FAQAccordion } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";

interface NriServicesPageProps {
  onNavigate: (path: string) => void;
}

const NRI_RESIDENCE_REGIONS = [
  "United States (USA)",
  "United Kingdom (UK)",
  "Canada",
  "UAE (Dubai / Abu Dhabi)",
  "Saudi Arabia / Qatar / Kuwait / Oman",
  "Germany / Italy / France / Netherlands / EU",
  "Australia / New Zealand",
  "Singapore / Other Country",
] as const;

const NRI_DOC_OPTIONS = [
  "Indian University Degree / Marksheets",
  "Marriage Certificate (Spouse / Dependent Visa)",
  "Birth Certificate (PR / OCI / Citizenship)",
  "Police Clearance Certificate (PCC)",
  "Divorce Decree / Single Status Affidavit",
  "Power of Attorney (POA) / Property Papers",
] as const;

const NRI_CORRIDORS = [
  {
    region: "USA, UK, Canada & Australia NRIs",
    route: "Notary / SDM or HRD → MEA QR Apostille → DHL / FedEx Worldwide Return",
    highlights:
      "Ideal for Green Card / I-485, UK Skilled Worker / Dependent visas, Canadian PR (Canada joined Hague in Jan 2024), and Australian PR—handled 100% remotely without travelling to India.",
  },
  {
    region: "Europe & Schengen NRIs (Germany, Italy, France, Netherlands, Spain)",
    route:
      "State HRD / SDM → MEA Apostille + Certified Translation (Germany: APS / Sworn Translation & Verification — HCCH Art. 12)",
    highlights:
      "Covers family reunion visas, EU Blue Card renewals, German Standesamt marriage registrations, and university equivalence with strict pre-check for Article 12 & translation order.",
  },
  {
    region: "GCC NRIs (UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain)",
    route:
      "Embassy & MOFA (UAE, Saudi, Qatar, Kuwait) · MEA Hague Apostille (Oman & Bahrain)",
    highlights:
      "Complete physical legalization chain for UAE MOFA, Saudi Cultural Attaché / Embassy, Qatar & Kuwait Embassies—plus fast-track MEA QR Apostille for Oman and Bahrain—accepting originals directly from your family in India or via international courier.",
  },
];

const NRI_FAQS = [
  {
    question: "Can I get my Indian certificates apostilled or attested without flying to India?",
    answer:
      "Yes. Almost all Indian MEA Apostille, Delhi SDM, State HRD (for most states), and Foreign Embassy legalization workflows can be coordinated remotely from our New Delhi desk. You can either have a family member courier the originals from anywhere in India, or ship them directly from abroad via DHL/FedEx/UPS.",
  },
  {
    question: "How do I know my original certificates arrived safely in New Delhi from abroad?",
    answer:
      "The moment your international DHL/FedEx envelope or Indian family courier reaches our Mayur Vihar Phase 1 desk, we record a continuous CCTV unboxing video showing your intact seal and certificates, and send it to you immediately on WhatsApp along with your FGA Tracking ID.",
  },
  {
    question: "Do you ship completed documents back to my overseas address in USA, UK, Europe, or UAE?",
    answer:
      "Yes. Before sealing your return packet, we send clear high-resolution photos and videos of every completed HRD, MEA, and Embassy stamp on WhatsApp for your approval. Once approved, we dispatch worldwide via insured DHL Express or FedEx with live international tracking.",
  },
  {
    question: "What if my parents in India have my original degree and I live abroad?",
    answer:
      "That is our most common NRI workflow. We arrange insured doorstep pickup directly from your parents' home anywhere in India, keep both you (overseas) and your family updated on WhatsApp, and ship the completed originals either directly to you abroad or back to your parents.",
  },
];

export const NriServicesPage: React.FC<NriServicesPageProps> = ({
  onNavigate,
}) => {
  const [residence, setResidence] = useState<string>(NRI_RESIDENCE_REGIONS[0]);
  const [docType, setDocType] = useState<string>(NRI_DOC_OPTIONS[0]);
  const [holder, setHolder] = useState<"abroad" | "family-india">("family-india");

  const nriWhatsAppMessage = `Hi Fatima Global Attestation, I am an NRI currently living in ${residence}. I need remote attestation/apostille for my "${docType}". My original document is currently ${
    holder === "abroad"
      ? "with me abroad (will send via DHL/FedEx)"
      : "with my family in India (need Pan-India pickup)"
  }. Please advise the exact route, timeline, and international return courier options.`;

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
              NRI Document Services (From Abroad)
            </span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-[#0A192F] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
                100% Remote NRI Documentation Desk · Zero India Travel Required
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-tight text-balance">
                NRI Document Attestation &amp; Apostille Services From Abroad
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Living in the USA, UK, Canada, UAE, Europe, or Australia and need your Indian Degree, Marriage, Birth, or PCC attested? Our New Delhi desk coordinates pickup from your family in India—or receives your international DHL/FedEx packet—with CCTV unboxing video and insured global return delivery.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={getWhatsAppUrl(nriWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-extrabold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Start Remote NRI WhatsApp Consultation</span>
                </a>
                <a
                  href="/book-pickup"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/book-pickup");
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm transition-colors"
                >
                  <Truck className="w-4 h-4 text-teal-300 shrink-0" aria-hidden="true" />
                  <span>Book Pickup From Family in India</span>
                </a>
              </div>
            </div>

            {/* Interactive NRI Remote Routing Widget */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-slate-900/90 border border-slate-700/80 p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Globe2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Quick NRI Remote Intake Builder</span>
                </div>
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="nri-residence"
                      className="block text-xs font-semibold text-slate-300 mb-1"
                    >
                      Where do you currently live?
                    </label>
                    <select
                      id="nri-residence"
                      value={residence}
                      onChange={(e) => setResidence(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                    >
                      {NRI_RESIDENCE_REGIONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="nri-doc"
                      className="block text-xs font-semibold text-slate-300 mb-1"
                    >
                      Which Indian document needs legalization?
                    </label>
                    <select
                      id="nri-doc"
                      value={docType}
                      onChange={(e) => setDocType(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                    >
                      {NRI_DOC_OPTIONS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <fieldset className="space-y-1.5">
                    <legend className="text-xs font-semibold text-slate-300">
                      Where is the physical original right now?
                    </legend>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setHolder("family-india")}
                        className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          holder === "family-india"
                            ? "bg-teal-600 border-teal-400 text-white"
                            : "bg-slate-950 border-slate-700 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        With Family in India
                      </button>
                      <button
                        type="button"
                        onClick={() => setHolder("abroad")}
                        className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          holder === "abroad"
                            ? "bg-teal-600 border-teal-400 text-white"
                            : "bg-slate-950 border-slate-700 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        With Me Abroad
                      </button>
                    </div>
                  </fieldset>
                </div>

                <a
                  href={getWhatsAppUrl(nriWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-extrabold text-xs sm:text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Get My Exact NRI Route &amp; DHL Quote</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* How Remote NRI Processing Works */}
        <section className="space-y-6" aria-labelledby="nri-steps-heading">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              Built for Overseas Time Zones
            </p>
            <h2
              id="nri-steps-heading"
              className="text-2xl sm:text-3xl font-extrabold font-display text-[#0A192F]"
            >
              How NRIs Complete Indian Attestation in 4 Safe Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: FileCheck2,
                step: "STEP 01",
                title: "Free WhatsApp Scan Pre-Audit",
                desc: "Share clear photos from abroad. We confirm exact HRD/SDM/MEA/Embassy rules and catch lamination or spelling risks before any courier leaves.",
              },
              {
                icon: Truck,
                step: "STEP 02",
                title: "Family Pickup or International DHL",
                desc: "We pick up originals from your family anywhere in India, or give you our verified Mayur Vihar Phase 1 New Delhi shipping address for DHL/FedEx.",
              },
              {
                icon: Video,
                step: "STEP 03",
                title: "CCTV Unboxing & Stage Proof",
                desc: "Receive unboxing video proof on arrival plus WhatsApp photo/video updates after HRD, MEA, and Embassy completion.",
              },
              {
                icon: Plane,
                step: "STEP 04",
                title: "Insured Global Return Delivery",
                desc: "After you verify high-res scans of the completed stamps, we ship via tracked DHL Express or FedEx directly to your overseas doorstep.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#0F766E]">
                      {item.step}
                    </span>
                    <Icon className="w-5 h-5 text-[#0A192F]" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-extrabold font-display text-[#0A192F]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Regional NRI Corridors */}
        <section
          aria-labelledby="nri-corridors-heading"
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
        >
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              Global Diaspora Support
            </p>
            <h2
              id="nri-corridors-heading"
              className="text-2xl sm:text-3xl font-extrabold font-display text-[#0A192F]"
            >
              NRI Corridors &amp; Treaties We Handle Daily
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {NRI_CORRIDORS.map((corridor) => (
              <div
                key={corridor.region}
                className="rounded-xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <h3 className="text-base font-extrabold font-display text-[#0A192F]">
                    {corridor.region}
                  </h3>
                  <p className="text-xs font-bold text-[#0F766E]">
                    {corridor.route}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {corridor.highlights}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm">
            <a
              href="/downloads"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/downloads");
              }}
              className="inline-flex items-center gap-1.5 font-bold text-[#0F766E] hover:text-[#0A192F]"
            >
              <span>Download Printable Authorization Letter for Family / Courier</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="/services/affidavit-single-status-magistrate"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services/affidavit-single-status-magistrate");
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-[#0A192F]"
            >
              <span>Need Single Status / Name-Mismatch Affidavit?</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Trust strip */}
        <section className="rounded-2xl bg-[#0A192F] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Originals Protection for Overseas Applicants</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display">
              Never Worry About Sending Irreplaceable Originals Across Borders
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every NRI file is stored in our locked steel vault in New Delhi overnight, tracked online 24×7 with an FGA Tracking ID, and verified by you via WhatsApp scan proof before international dispatch.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/document-safety"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/document-safety");
              }}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-bold transition-colors"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View Document Safety Protocol</span>
            </a>
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-300">
              <Clock className="w-3.5 h-3.5 text-teal-300 shrink-0" aria-hidden="true" />
              <span>IST Mon–Sat · Async WhatsApp Replies Worldwide</span>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <FAQAccordion
            title="NRI Remote Attestation &amp; Apostille FAQs"
            subtitle="Answers on remote submission from USA, UK, Canada, UAE, and Europe, family pickup in India, and insured DHL/FedEx return."
            items={NRI_FAQS}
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

export default NriServicesPage;
