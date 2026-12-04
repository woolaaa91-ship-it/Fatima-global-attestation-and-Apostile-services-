import React from "react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import {
  ChevronRight,
  FileCheck2,
  Lock,
  Compass,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Phone,
  Quote,
  Award,
  HeartHandshake,
  GraduationCap,
  Users,
  Globe2,
  Briefcase,
  SearchCheck,
  CheckCircle2,
  Truck,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { BrandLogo } from "./BrandLogo";
import { FAQAccordion } from "./FAQAccordion";
import { ABOUT_COMPANY_FAQS } from "../data/consultantFaqs";

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const scrollToLocalSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen w-full max-w-full overflow-x-clip">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <nav
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
            aria-label="Breadcrumb"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              className="hover:text-slate-900 transition-colors shrink-0"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span
              aria-current="page"
              className="text-slate-900 font-semibold shrink-0"
            >
              About Us
            </span>
          </nav>
        </div>
      </div>

      {/* Header Banner */}
      <header className="bg-white border-b border-slate-200 py-8 sm:py-14">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-teal-800">
              <MapPin className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span>Real People in New Delhi · Mayur Vihar Phase 1 Desk</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight leading-tight text-balance">
              About Fatima Global Attestation — Built on Honest Guidance &amp; Care for Your Originals
            </h1>
            <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
              We understand that sending your original degree, birth certificate, or marriage certificate by courier can feel stressful. Here is our story and how our New Delhi team personally looks after every single file.
            </p>
            <p className="text-sm font-medium text-teal-800 italic">
              &ldquo;{BUSINESS_CONFIG.tagline}&rdquo;
            </p>

            {/* Quick In-Page Jump Bar for Easy Understanding */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToLocalSection("founder-story")}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 text-slate-800 hover:text-teal-900 border border-slate-200 text-xs font-bold transition-colors cursor-pointer"
              >
                1. Our Story &amp; Delhi Office
              </button>
              <button
                type="button"
                onClick={() => scrollToLocalSection("services-with-heart")}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 text-slate-800 hover:text-teal-900 border border-slate-200 text-xs font-bold transition-colors cursor-pointer"
              >
                2. Services We Provide (Why Each Matters)
              </button>
              <button
                type="button"
                onClick={() => scrollToLocalSection("about-document-safety")}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 text-slate-800 hover:text-teal-900 border border-slate-200 text-xs font-bold transition-colors cursor-pointer"
              >
                3. Document Safety Vault
              </button>
              <button
                type="button"
                onClick={() => scrollToLocalSection("about-live-tracking")}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 text-slate-800 hover:text-teal-900 border border-slate-200 text-xs font-bold transition-colors cursor-pointer"
              >
                4. Live Tracking Facility
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 sm:space-y-12">
        {/* Handwritten-Style Personal Note + Physical Office E-E-A-T Card */}
        <div
          id="founder-story"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start scroll-mt-24"
        >
          <div className="lg:col-span-7 min-w-0 space-y-5">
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
                    <h2 className="text-base sm:text-xl font-extrabold text-[#0A192F] font-serif leading-snug mt-0.5 break-words">
                      The Story Behind Fatima Global — Azad K
                    </h2>
                  </div>
                </div>
                <span className="hidden sm:inline-block text-[11px] font-semibold text-slate-500 italic shrink-0">
                  Mayur Vihar Phase 1, New Delhi
                </span>
              </div>

              {/* Human-Touching Transparency Narrative */}
              <div className="space-y-4 text-slate-800 text-sm sm:text-[15.5px] leading-relaxed font-serif">
                <p>
                  &ldquo;When we began working near the attestation desks in New Delhi, we met too many students and working families who had already been burned—misplaced original degree certificates, fake agents vanishing after taking cash advances, and weeks of silent anxiety while visa deadlines slipped away. We saw parents from Kerala, Punjab, Uttar Pradesh, and Hyderabad spending hard-earned savings on flights to Delhi just to find out a single stamp was done in the wrong order.&rdquo;
                </p>
                <p>
                  &ldquo;That is why we founded <strong>Fatima Global Attestation</strong> in <strong>Mayur Vihar Phase 1, New Delhi</strong>—to bring radical, verifiable transparency to a broken industry. Every single client receives three non-negotiable protections: <strong>Pre-Submission Document Audits</strong> on WhatsApp before you pay a rupee or courier originals, <strong>Video Proof of Unboxing</strong> under CCTV the moment your sealed parcel arrives at our desk, and <strong>Live FGA Tracking</strong> at every HRD, MEA, and Embassy milestone until your originals are safely back in your hands.&rdquo;
                </p>
              </div>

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
                    Real-time milestone status from State HRD/SDM through MEA &amp; Embassy.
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

              {/* Founder Portrait Monogram + Signature Block */}
              <div className="pt-4 border-t border-amber-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    aria-label="Azad K — Founder, Fatima Global Attestation New Delhi"
                    className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0A192F] to-[#0F766E] border-2 border-amber-300/80 text-amber-200 flex flex-col items-center justify-center shrink-0 shadow-xs"
                  >
                    <span className="font-serif text-base font-extrabold tracking-tight leading-none">
                      AK
                    </span>
                    <span className="text-[8px] font-bold uppercase tracking-widest text-teal-200 mt-0.5">
                      Founder
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-lg sm:text-xl font-bold text-[#0A192F] font-serif italic tracking-tight leading-snug">
                      Azad K
                    </p>
                    <p className="text-xs font-bold text-teal-800">
                      Founder &amp; Senior Attestation Specialist · New Delhi
                    </p>
                    <p className="text-[11px] text-slate-600 font-medium mt-0.5">
                      147, Ground Floor, Pocket 5, DDA Flats, Mayur Vihar Phase 1, New Delhi – 110091
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 text-xs font-bold tabular-nums self-start sm:self-center shrink-0">
                  <Award className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  <span>Direct New Delhi Desk</span>
                </span>
              </div>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row gap-3">
              <a
                href="/#services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/#services");
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-[#0A192F] hover:bg-slate-800 rounded-xl shadow-xs transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-3.5 h-3.5 text-teal-400" />
              </a>
              <a
                href={getWhatsAppUrl(
                  "Hello Fatima Global Attestation, I read your About Us note and want to send a scan of my document for a pre-submission audit."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-xl transition-colors shadow-xs"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>Send Scan on WhatsApp for Pre-Check</span>
              </a>
            </div>
          </div>

          {/* Right Column: Prominent Physical Address & E-E-A-T Verification Card */}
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
                    Our Physical New Delhi Address (E-E-A-T Verified)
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
          </div>
        </div>

        {/* Core Pillars Grid */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950 font-display">
              Here Is Exactly How We Work With You
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              No confusing jargon or false promises—just practical, step-by-step support from our Delhi desk.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between gap-3">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 font-display">
                  Pre-Submission Scan Audit Before You Courier
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Here is exactly what you need to do first: send us a clear photo of your document on WhatsApp. We check for lamination, name mismatches, or missing seals before you spend money on courier.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between gap-3">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 font-display">
                  CCTV Unboxing &amp; Rigid Sleeve Care
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We understand that sending original documents can be stressful. Every envelope arriving at our Mayur Vihar Phase 1 office is opened under camera and stored in acid-free sleeves.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between gap-3">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 font-display">
                  Honest Timelines &amp; Upfront Costs
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  If a State HRD department has a 3-week university verification backlog, we tell you on day one and explain whether the 2–3 day Delhi SDM route is accepted for your visa.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* NEW SECTION 1: Emotional Services Overview — Behind Every Certificate Is a Family's Dream */}
        <section
          id="services-with-heart"
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-6 scroll-mt-24"
        >
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-800 uppercase tracking-wider">
              <HeartHandshake className="w-4 h-4 text-teal-700 shrink-0" />
              <span>More Than Paperwork · We Carry Your Family&apos;s Next Chapter</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 font-display leading-snug text-balance">
              Behind Every Document Is a Life Milestone — How Our Services Help You Move Forward
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To a busy agent, an attestation file is just another token number. To you and your family, it is a hard-earned job offer abroad, a child&apos;s university admission, or a spouse waiting to reunite. Here is how we care for every category of document:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
            {/* Card 1: Degree & Educational Apostille */}
            <div className="rounded-xl bg-slate-50/90 border border-slate-200 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#0A192F] text-amber-300 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-teal-800">
                      01. Hard-Earned Degrees &amp; Overseas Careers
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-950 font-display">
                      Degree, Diploma &amp; Educational Apostille / HRD / e-Sanad
                    </h3>
                  </div>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  You spent years studying—and your parents made countless sacrifices—to earn your Degree, Nursing Diploma, or Engineering Certificate. Whether you have an urgent joining date in Europe (MEA QR Apostille) or need State HRD + Embassy attestation for the Gulf, we make sure a missing seal never puts your job offer or Master&apos;s admission at risk.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-slate-500">
                  Covers: Degree · Marksheet · Nursing · MBBS · CBSE/ICSE
                </span>
                <a
                  href="/services/degree-certificate-apostille"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/services/degree-certificate-apostille");
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
                >
                  <span>View Degree Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Card 2: Personal & Family Reunification */}
            <div className="rounded-xl bg-slate-50/90 border border-slate-200 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#0A192F] text-amber-300 flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-teal-800">
                      02. Keeping Husbands, Wives &amp; Children Together
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-950 font-display">
                      Personal &amp; Family Documents (Birth, Marriage, PCC, NOC)
                    </h3>
                  </div>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  Living far away from your spouse or newborn child is the hardest part of working abroad. When you send us your original Marriage Certificate, child&apos;s Birth Certificate, Police Clearance (PCC), or Single Status Affidavit, we check every passport letter and date first to help prevent avoidable document-stage rejections during your Family Residence Visa submission.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-slate-500">
                  Route: Notary + SDM / Home Dept → MEA Apostille / Embassy
                </span>
                <a
                  href="/personal-document-attestation"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/personal-document-attestation");
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
                >
                  <span>Personal Documents Page</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Card 3: UAE, Saudi, Qatar, Kuwait & Non-Hague Embassy Legalisation */}
            <div className="rounded-xl bg-slate-50/90 border border-slate-200 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#0A192F] text-amber-300 flex items-center justify-center shrink-0">
                    <Globe2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-teal-800">
                      03. Complete GCC &amp; 120+ Country Legalisation
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-950 font-display">
                      UAE MOFA, Saudi Embassy, Qatar, Kuwait &amp; Hague Apostille
                    </h3>
                  </div>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  Confused about whether your destination country needs a Hague QR Apostille sticker or full Embassy + MOFA attestation? Our New Delhi team handles both directly—from Italy, Germany, France, and the USA to UAE, Saudi Arabia (KSA), Qatar, Kuwait, Oman, Bahrain, China, and Vietnam.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                <a
                  href="/services/apostille"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/services/apostille");
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
                >
                  <span>MEA Apostille Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/countries/uae-mofa-attestation"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/countries/uae-mofa-attestation");
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-teal-800 cursor-pointer"
                >
                  <span>UAE &amp; Gulf Embassy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Card 4: Compassionate Saudi Death Claim + Commercial & Translations */}
            <div className="rounded-xl bg-slate-50/90 border border-slate-200 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#0A192F] text-amber-300 flex items-center justify-center shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-teal-800">
                      04. Bereaved Family Claims, Commercial Docs &amp; Translations
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-950 font-display">
                      Saudi Death Claims (Warisa/Wakala), Chamber &amp; 26+ Languages
                    </h3>
                  </div>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  When a family loses an earning member in Saudi Arabia, we stand by them with gentle, priority support for Legal Heir (Warisa), Power of Attorney (Wakala), Arabic translation, and Saudi Embassy attestation. We also handle Chamber of Commerce export documents and certified translations in 26+ languages.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                <a
                  href="/services/saudi-arabia-death-claim"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/services/saudi-arabia-death-claim");
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
                >
                  <span>Saudi Death Claim Help</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/services/document-translation"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/services/document-translation");
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-teal-800 cursor-pointer"
                >
                  <span>26+ Language Translations</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* NEW SECTION 2: Physical Document Safety Vault Commitment (Zero Duplication) */}
        <section
          id="about-document-safety"
          className="rounded-2xl bg-[#0A192F] text-white p-6 sm:p-10 space-y-6 scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="max-w-2xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Physical Custodianship Inside Our Mayur Vihar Phase 1 Desk</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white font-display leading-snug text-balance">
                4 Strict Physical Safety Rules We Follow for Every Original Certificate
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                A replacement degree or old birth certificate can take 6 months to reissue from a university or municipal corporation. That is why we enforce strict physical handling discipline inside our Delhi office:
              </p>
            </div>
            <a
              href="/document-safety"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/document-safety");
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 border border-teal-400/40 text-xs font-bold text-teal-200 transition-colors shrink-0 cursor-pointer"
            >
              <span>See Full Safety &amp; Lamination Protocol</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col justify-between gap-2">
              <div className="space-y-2">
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
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col justify-between gap-2">
              <div className="space-y-2">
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
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col justify-between gap-2">
              <div className="space-y-2">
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
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col justify-between gap-2">
              <div className="space-y-2">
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
        </section>

        {/* NEW SECTION 3: Live Document Tracking Facility & Proactive WhatsApp Updates */}
        <section
          id="about-live-tracking"
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-6 scroll-mt-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-teal-800 uppercase tracking-wider">
                <SearchCheck className="w-4 h-4 text-teal-700 shrink-0" />
                <span>Proactive Milestone Updates · Live Tracking Facility</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 font-display leading-snug text-balance">
                Never Wonder &ldquo;Where Is My Original Degree Right Now?&rdquo; — Track Every Stage Online
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                The biggest fear after sending an original certificate is calling an office that doesn&apos;t update you. At <strong>Fatima Global Attestation</strong>, the moment your envelope reaches our New Delhi desk, you receive a unique <strong>Tracking Reference ID (e.g., FGA-2026-XXXX)</strong> along with automatic WhatsApp updates at every official milestone.
              </p>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <span>
                    <strong>24×7 Online Status Check:</strong> Enter your Tracking ID or Receipt Number anytime on our tracking portal without needing to call and wait on hold.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <span>
                    <strong>Photo Proof of Completed Attestation:</strong> See your actual MEA QR Apostille or Embassy sticker on WhatsApp before your return courier is dispatched.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <Truck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <span>
                    <strong>Direct Courier AWB Linked:</strong> Track your insured domestic (BlueDart / DTDC) or international (DHL / FedEx) return delivery right to your doorstep.
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href="/track-document"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/track-document");
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A192F] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
                >
                  <SearchCheck className="w-4 h-4 text-teal-400" />
                  <span>Open Live Document Tracking Portal</span>
                </a>
                <a
                  href="/#route-finder"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/#route-finder");
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-teal-700" />
                  <span>Check Process for Your Document</span>
                </a>
              </div>
            </div>

            {/* Right Visual: 5-Stage Live Tracking Preview Card */}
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
        </section>

        {/* Company Identity & Transparency FAQs (Q9 + Trust Disclosures) */}
        <FAQAccordion
          title="Company Identity &amp; Transparency FAQs"
          subtitle="Honest answers about our independent agency status, official MEA fees, and how we look after your originals."
          items={ABOUT_COMPANY_FAQS}
        />
      </main>
    </div>
  );
};

