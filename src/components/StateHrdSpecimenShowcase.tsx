import React, { useState } from "react";
import { CheckCircle2, Lock, ShieldCheck, ZoomIn } from "lucide-react";
import { getWhatsAppUrl } from "../config/business";
import { EVIDENCE_SAMPLES } from "../data/realProofSamples";
import { RealProofLightboxModal } from "./RealProofLightboxModal";
import { SampleImageFallback } from "./SampleImageFallback";
import { WhatsAppIcon } from "./WhatsAppIcon";

const MAHARASHTRA_HRD_SAMPLE_ID = "sample-maharashtra-hrd";

const STAMP_ANATOMY_STEPS = [
  {
    step: "01",
    authority: "Notary Public (Mumbai, Maharashtra)",
    detail:
      "Initial notarial authentication affixed on the reverse of the original degree certificate with Government of India Notarial stamps.",
  },
  {
    step: "02",
    authority: "Home Department, Mantralaya (Mumbai)",
    detail:
      "Section Officer verification certifying the Notarial signatory, stamped with the official circular Home Department, Government of Maharashtra seal.",
  },
  {
    step: "03",
    authority: "Maharashtra State HRD Authentication (Mantralaya)",
    detail:
      "Deputy Secretary endorsement (Skills, Employment, Entrepreneurship & Innovation Dept., Mantralaya, Mumbai - 400032) accompanied by the official circular seal and red embossed Government wafer seal.",
  },
] as const;

export const StateHrdSpecimenShowcase: React.FC = () => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [hasError, setHasError] = useState(false);

  const hrdSampleIndex = Math.max(
    0,
    EVIDENCE_SAMPLES.findIndex((s) => s.id === MAHARASHTRA_HRD_SAMPLE_ID)
  );
  const hrdSample = EVIDENCE_SAMPLES[hrdSampleIndex];

  if (!hrdSample) return null;

  return (
    <section
      data-fga-hide-quick-enquiry="true"
      aria-labelledby="maharashtra-hrd-specimen-heading"
      className="rounded-2xl bg-white border border-slate-200 overflow-hidden"
    >
      {/* Clean Editorial Header */}
      <div className="px-5 sm:px-7 py-5 bg-[#0A192F] text-white border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-teal-300 tracking-wide">
            Verified State HRD Specimen · Government of Maharashtra (Mantralaya, Mumbai)
          </p>
          <h2
            id="maharashtra-hrd-specimen-heading"
            className="text-lg sm:text-xl font-extrabold font-display tracking-tight text-white"
          >
            How a Genuine Maharashtra State HRD &amp; Home Department Stamp Looks
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
        >
          <ZoomIn className="w-3.5 h-3.5 text-teal-300 shrink-0" />
          <span>Zoom 2× &amp; Inspect Stamps</span>
        </button>
      </div>

      {/* Main Split Body: Specimen Preview (Left) + 3-Layer Stamp Anatomy (Right) */}
      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Clickable Real Specimen Card */}
        <div className="lg:col-span-5 space-y-3">
          <div
            role="button"
            tabIndex={0}
            aria-label="Open enlarged Maharashtra State HRD Mantralaya verified specimen in zoomable gallery"
            onClick={() => setIsLightboxOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsLightboxOpen(true);
              }
            }}
            className="group relative rounded-xl bg-slate-100 border border-slate-200 hover:border-[#0F766E] overflow-hidden cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            {hasError ? (
              <div className="w-full aspect-[1080/1160] p-2 bg-slate-50">
                <SampleImageFallback
                  variant="card"
                  sampleTitle={hrdSample.title}
                  className="!pt-6 !pb-6"
                />
              </div>
            ) : (
              <img
                src={hrdSample.image}
                alt="Fatima Global Verified Specimen — Maharashtra State HRD (Mantralaya, Mumbai), Home Department Seal, Red Embossed Wafer Seal, and Notary Public stamps on reverse of an engineering degree with all personal details permanently blurred"
                width={1080}
                height={1160}
                loading="lazy"
                decoding="async"
                onError={() => setHasError(true)}
                className="w-full h-auto object-contain bg-white group-hover:scale-[1.015] transition-transform duration-300"
              />
            )}
            <div className="px-3 py-2 bg-[#0A192F]/95 text-white flex items-center justify-between gap-2 text-[11px] font-semibold">
              <span className="truncate text-amber-200">
                Personal Details &amp; Serials Permanently Blurred
              </span>
              <span className="inline-flex items-center gap-1 text-teal-300 shrink-0">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Tap to Zoom</span>
              </span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed flex items-start gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
            <span>
              <strong>Strict Client Privacy:</strong> Student name, university barcode, diary numbers, HRD file serials, and officer signatures are permanently redacted inside the image file itself—matching how we protect every applicant&apos;s originals.
            </span>
          </p>
        </div>

        {/* Right: Educational 3-Stage Stamp Breakdown + Direct Action */}
        <div className="lg:col-span-7 space-y-5">
          <p className="text-sm text-slate-700 leading-relaxed">
            First-time applicants often ask how to tell a genuine{" "}
            <strong className="text-[#0A192F]">State HRD Mantralaya stamp</strong>{" "}
            from a plain local notary seal. This real reverse-side specimen of a Mumbai University B.E. degree shows the exact three-layer authentication sequence required before MEA Apostille or Embassy Legalization for destinations such as Saudi Arabia, Italy DOV, or UAE MOE:
          </p>

          <ol className="space-y-3">
            {STAMP_ANATOMY_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/90"
              >
                <span className="w-7 h-7 rounded-lg bg-[#0A192F] text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  {item.step}
                </span>
                <div className="space-y-0.5 min-w-0">
                  <h3 className="text-sm font-bold text-[#0A192F] font-display">
                    {item.authority}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F766E]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Why Applicants Inspect Real Proofs Before Sending Originals</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                <span>
                  Confirms exact Mantralaya seal placement on the reverse side (no damage to front university holograms).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                <span>
                  Shows the mandatory red embossed wafer seal + Deputy Secretary endorsement required before MEA submission.
                </span>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={getWhatsAppUrl(hrdSample.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <WhatsAppIcon
                aria-hidden="true"
                className="w-4 h-4 text-white shrink-0"
              />
              <span>Send Degree Scan for State HRD Route Check</span>
            </a>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs sm:text-sm font-semibold text-[#0A192F] transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4 text-[#0F766E] shrink-0" />
              <span>Slide All {EVIDENCE_SAMPLES.length} Verified Proofs</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive 2x-Zoom & Swipeable Gallery Modal (opens directly on Maharashtra HRD specimen) */}
      <RealProofLightboxModal
        isOpen={isLightboxOpen}
        samples={EVIDENCE_SAMPLES}
        initialIndex={hrdSampleIndex}
        historyKey="state-hrd-specimen-popup"
        onClose={() => setIsLightboxOpen(false)}
      />
    </section>
  );
};

export default StateHrdSpecimenShowcase;
