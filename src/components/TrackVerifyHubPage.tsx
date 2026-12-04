import React, { useEffect } from "react";
import {
  ChevronRight,
  Search,
  FileCheck2,
  ShieldCheck,
  ArrowRight,
  Info,
  HelpCircle,
  CheckCircle2,
  Clock,
  Globe,
} from "lucide-react";
import { applyRouteSEO } from "../utils/seo";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { FAQAccordion, type FAQItem } from "./FAQAccordion";

interface TrackVerifyHubPageProps {
  onNavigate: (path: string) => void;
}

const HUB_FAQS: FAQItem[] = [
  {
    question:
      "What is the difference between Track My Document and Government Certificate Verification?",
    answer:
      "Track My Document (/track-document) shows the live internal processing stages of your order submitted through Fatima Global Attestation using your FGA Tracking ID. Apostille Verification (/verify/apostille-certificate) and UAE MOFA Verification (/mofa-verification) guide you on checking already-issued certificates directly on official government portals (e-Sanad and verify.mofa.gov.ae).",
  },
  {
    question: "Can I verify a UAE MOFA certificate using my FGA Tracking ID?",
    answer:
      "No. Your FGA Tracking ID tracks your order with Fatima Global Attestation. To verify a UAE MOFA certificate on verify.mofa.gov.ae, you need the UAE MOFA reference number beginning with AEDA and the Issue Date printed on the MOFA attestation certificate.",
  },
  {
    question: "Where do I verify an Indian MEA Apostille sticker?",
    answer:
      "Indian MEA Apostille stickers issued or linked via e-Sanad carry a Document ID next to 'no.' on the sticker and can be checked on the official Government of India e-Sanad portal (https://esanad.nic.in/checkStatus). Follow our dedicated Apostille Certificate Verification guide for exact steps.",
  },
];

export const TrackVerifyHubPage: React.FC<TrackVerifyHubPageProps> = React.memo(
  ({ onNavigate }) => {
    useEffect(() => {
      applyRouteSEO("/track-and-verify");
    }, []);

    const handleLinkClick = (
      e: React.MouseEvent<HTMLAnchorElement>,
      path: string
    ) => {
      e.preventDefault();
      onNavigate(path);
    };

    return (
      <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-slate-50 text-slate-800 pb-16">
        {/* Breadcrumb Bar */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
            >
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, "/")}
                className="hover:text-[#0B2545] transition-colors"
              >
                Home
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-[#0B2545] font-semibold">
                Track &amp; Verify
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Header */}
        <header className="bg-[#0B2545] text-white border-b border-slate-800 py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Order Tracking &amp; Official Verification Center</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-white max-w-3xl">
              Track &amp; Verify Your Documents
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
              Track your document processing with Fatima Global Attestation or
              follow our step-by-step guides to independently verify your
              Apostille and UAE MOFA-attested documents.
            </p>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 space-y-8">
          {/* 3 Independent Cards */}
          <section aria-labelledby="track-verify-options-heading">
            <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2
                  id="track-verify-options-heading"
                  className="text-lg sm:text-2xl font-extrabold text-[#0B2545] font-display"
                >
                  Choose the Right Option for Your Document
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Order status tracking and official government certificate
                  verification use different portals and reference numbers.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {/* Card 1: Fatima Global Order Tracking */}
              <article className="bg-white rounded-2xl border-2 border-[#0B2545]/15 hover:border-[#0B2545] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="bg-[#0B2545] px-5 py-4 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10.5px] font-bold uppercase tracking-wider text-amber-300 block">
                        Fatima Global Order Tracking
                      </span>
                      <h3 className="text-lg font-extrabold text-white font-display mt-0.5">
                        Track My Document
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-teal-300 shrink-0">
                      <Search className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Check the real-time status of documents submitted through
                      Fatima Global Attestation.
                    </p>

                    <ul className="space-y-2 text-xs text-slate-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <span>
                          Requires your <strong>FGA Tracking ID</strong> or
                          Receipt No. (e.g., FGA-2026-1234)
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Clock className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <span>
                          Tracks all 5 milestones: Received → Pre-Auth → MEA →
                          Post-MEA → Dispatched
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1">
                  <a
                    href="/track-document"
                    onClick={(e) => handleLinkClick(e, "/track-document")}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B2545] hover:bg-slate-800 text-white text-sm font-bold transition-colors"
                  >
                    <span>Track My Document</span>
                    <ArrowRight className="w-4 h-4 text-amber-300 shrink-0" />
                  </a>
                </div>
              </article>

              {/* Card 2: Indian MEA Apostille Verification */}
              <article className="bg-white rounded-2xl border-2 border-[#0F766E]/25 hover:border-[#0F766E] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="bg-[#0F766E] px-5 py-4 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10.5px] font-bold uppercase tracking-wider text-amber-200 block">
                        Official Government Portal Guide
                      </span>
                      <h3 className="text-lg font-extrabold text-white font-display mt-0.5">
                        Apostille Certificate Verification
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0">
                      <FileCheck2 className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Check your Indian MEA Apostille sticker details and follow
                      official e-Sanad verification guidance.
                    </p>

                    <ul className="space-y-2 text-xs text-slate-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <span>
                          Uses the <strong>Document ID</strong> next to{" "}
                          <strong>&ldquo;no.&rdquo;</strong> on your Apostille
                          sticker
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Globe className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <span>
                          Includes annotated e-Sanad portal guide &amp; direct
                          official checkStatus link
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1">
                  <a
                    href="/verify/apostille-certificate"
                    onClick={(e) =>
                      handleLinkClick(e, "/verify/apostille-certificate")
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-teal-800 text-white text-sm font-bold transition-colors"
                  >
                    <span>Verify Apostille Certificate</span>
                    <ArrowRight className="w-4 h-4 text-amber-200 shrink-0" />
                  </a>
                </div>
              </article>

              {/* Card 3: UAE MOFA Verification */}
              <article className="bg-white rounded-2xl border-2 border-[#D49B27]/40 hover:border-[#D49B27] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="bg-gradient-to-r from-[#0B2545] to-[#163B68] px-5 py-4 flex items-center justify-between gap-3 border-b border-[#D49B27]/40">
                    <div>
                      <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#F3C969] block">
                        Official MOFA Portal Guide
                      </span>
                      <h3 className="text-lg font-extrabold text-white font-display mt-0.5">
                        UAE MOFA Verification
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#D49B27]/20 border border-[#D49B27]/50 flex items-center justify-center text-[#F3C969] shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Verify UAE MOFA-attested documents online using your AEDA
                      number and download the verified PDF.
                    </p>

                    <ul className="space-y-2 text-xs text-slate-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#B4821E] shrink-0 mt-0.5" />
                        <span>
                          Requires your <strong>AEDA Reference Number</strong>{" "}
                          &amp; <strong>Issue Date</strong>
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Globe className="w-4 h-4 text-[#B4821E] shrink-0 mt-0.5" />
                        <span>
                          Complete 8-step guide for{" "}
                          <strong>verify.mofa.gov.ae</strong> &amp; PDF download
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1">
                  <a
                    href="/mofa-verification"
                    onClick={(e) =>
                      handleLinkClick(e, "/mofa-verification")
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FDF9EE] hover:bg-amber-100 border-2 border-[#D49B27] text-[#0B2545] text-sm font-extrabold transition-colors"
                  >
                    <span>Verify UAE MOFA Attestation</span>
                    <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0" />
                  </a>
                </div>
              </article>
            </div>
          </section>

          {/* Reference Number Comparison Matrix */}
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5">
              <HelpCircle className="w-5 h-5 text-[#0F766E] shrink-0" />
              <h2 className="text-base sm:text-xl font-extrabold text-[#0B2545] font-display">
                Quick Reference Guide — Which Number Should You Use?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                <span className="font-mono text-xs font-extrabold text-[#0B2545] bg-slate-200/70 px-2 py-0.5 rounded inline-block">
                  FGA-2026-XXXX
                </span>
                <p className="font-bold text-[#0B2545]">
                  Fatima Global Tracking ID
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Provided on your WhatsApp acknowledgement or Delhi desk
                  receipt. Enter it on{" "}
                  <a
                    href="/track-document"
                    onClick={(e) => handleLinkClick(e, "/track-document")}
                    className="text-[#0F766E] font-bold underline"
                  >
                    Track My Document
                  </a>
                  .
                </p>
              </div>

              <div className="rounded-xl bg-teal-50/60 border border-teal-200 p-4 space-y-1.5">
                <span className="font-mono text-xs font-extrabold text-[#0F766E] bg-teal-100 px-2 py-0.5 rounded inline-block">
                  MEA &ldquo;no.&rdquo; Document ID
                </span>
                <p className="font-bold text-[#0B2545]">
                  Indian MEA Apostille Sticker ID
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Printed next to &ldquo;no.&rdquo; in the middle of an Indian
                  Apostille sticker. Verify via{" "}
                  <a
                    href="/verify/apostille-certificate"
                    onClick={(e) =>
                      handleLinkClick(e, "/verify/apostille-certificate")
                    }
                    className="text-[#0F766E] font-bold underline"
                  >
                    Apostille Verification
                  </a>
                  .
                </p>
              </div>

              <div className="rounded-xl bg-[#FDF9EE] border border-[#D49B27]/50 p-4 space-y-1.5">
                <span className="font-mono text-xs font-extrabold text-[#0B2545] bg-amber-100 px-2 py-0.5 rounded inline-block">
                  AEDAXXXXXXXXXX
                </span>
                <p className="font-bold text-[#0B2545]">
                  UAE MOFA Reference Number
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Starts with &ldquo;AEDA&rdquo; under Attestation Details on
                  your UAE MOFA certificate. Check via{" "}
                  <a
                    href="/mofa-verification"
                    onClick={(e) =>
                      handleLinkClick(e, "/mofa-verification")
                    }
                    className="text-[#0F766E] font-bold underline"
                  >
                    UAE MOFA Verification
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                <Info className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#0B2545]">
                    Independent Verification Notice:
                  </strong>{" "}
                  Fatima Global Attestation tracks only files submitted through
                  our New Delhi desk. Official Apostille &amp; UAE MOFA
                  certificate authenticity is verified exclusively on government
                  portals (esanad.nic.in and verify.mofa.gov.ae).
                </span>
              </div>
              <a
                href={getWhatsAppUrl(
                  `Hello ${BUSINESS_CONFIG.shortName}, I need help tracking or verifying my document.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-extrabold shrink-0 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </section>

          <FAQAccordion
            title="Track & Verify FAQs"
            subtitle="Clear answers on separating Fatima Global order tracking from official MEA Apostille and UAE MOFA government verification."
            items={HUB_FAQS}
          />
        </main>
      </div>
    );
  }
);

TrackVerifyHubPage.displayName = "TrackVerifyHubPage";
export default TrackVerifyHubPage;
