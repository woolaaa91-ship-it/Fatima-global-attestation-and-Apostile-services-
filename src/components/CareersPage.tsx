import React from 'react';
import Link from 'next/link';
import {
  Briefcase,
  MapPin,
  MessageCircle,
  Mail,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Building2,
  ArrowRight,
  FileCheck,
  Headphones,
} from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { trackWhatsAppClick } from '../utils/analytics';

interface OpenPosition {
  id: string;
  title: string;
  description: string;
  type: string;
  department: string;
  location: string;
  responsibilities: string[];
  icon: 'verification' | 'support';
}

const OPEN_POSITIONS: OpenPosition[] = [
  {
    id: 'document-verification-executive',
    title: 'Document Verification Executive',
    description:
      'Handling original documents, coordinating with MEA/Embassy, and ensuring safety protocols.',
    type: 'Full-time (On-site, Mayur Vihar)',
    department: 'Document Operations & Legalization',
    location: 'Mayur Vihar Phase 1, New Delhi – 110091',
    icon: 'verification',
    responsibilities: [
      'Inspect physical and scanned educational, personal, and commercial certificates for pre-submission accuracy.',
      'Coordinate daily routing for Notary, SDM, State HRD, MEA Apostille, and Embassy Legalization desks in New Delhi.',
      'Maintain strict tamper-proof plastic sleeve and barcoded tracking protocols for client originals.',
      'Update live FGA order tracking milestones upon courier receipt and completion.',
    ],
  },
  {
    id: 'client-support-associate',
    title: 'Client Support Associate (WhatsApp/Calls)',
    description:
      'Guiding clients on document routes, checking scans, and converting enquiries into orders.',
    type: 'Full-time',
    department: 'Client Advisory & Desk Support',
    location: 'Mayur Vihar Phase 1, New Delhi – 110091',
    icon: 'support',
    responsibilities: [
      'Review document scans shared by clients on WhatsApp and advise the exact Hague Apostille or Embassy Legalization route.',
      'Provide transparent timeline and fee breakdowns for UAE, Saudi Arabia, Italy, Germany, UK, USA, and 120+ countries.',
      'Guide applicants on safe courier dispatch and keep clients updated throughout the attestation lifecycle.',
      'Deliver clear, empathetic, and responsive communication across WhatsApp, phone calls, and email.',
    ],
  },
];

const CAREERS_WHATSAPP_URL = getWhatsAppUrl(
  'Hi, I want to apply for a job at Fatima Global.'
);

export const CareersPage: React.FC = React.memo(() => {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-[#0A192F] via-[#0F2547] to-[#0A192F] text-white py-14 sm:py-20 border-b border-white/10 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-300">
              <li>
                <Link href="/" className="hover:text-teal-300 transition-colors">
                  Home
                </Link>
              </li>
              <li className="text-slate-500">/</li>
              <li className="text-teal-300 font-medium" aria-current="page">
                Careers
              </li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-5">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Hiring in Mayur Vihar Phase 1, New Delhi</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-white leading-tight mb-5">
            Careers at Fatima Global Attestation
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-200 max-w-3xl leading-relaxed mb-8">
            Join our team in Delhi. We are a growing document assistance agency dedicated to helping individuals and businesses with apostille, attestation, and visa documentation.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-slate-200">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/15 rounded-lg px-3.5 py-2">
              <MapPin className="w-4 h-4 text-teal-400 shrink-0" />
              <span>Mayur Vihar Phase 1, New Delhi – 110091, East Delhi</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/15 rounded-lg px-3.5 py-2">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{BUSINESS_CONFIG.businessHours}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 space-y-12">
        {/* Location Note Banner */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-md p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 block mb-1">
                Delhi Operations Desk • Location Note
              </span>
              <p className="text-slate-900 font-semibold text-base sm:text-lg leading-snug mb-1.5">
                Our office is in Mayur Vihar Phase 1, Delhi. We prefer candidates based in Delhi NCR who can commute easily.
              </p>
              <p className="text-slate-600 text-xs sm:text-sm">
                <strong>Office Address:</strong> {BUSINESS_CONFIG.address} ({BUSINESS_CONFIG.walkInNote})
              </p>
            </div>
          </div>

          <a
            href={CAREERS_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackWhatsAppClick(
                '/careers',
                'Careers Banner Send Resume on WhatsApp',
                CAREERS_WHATSAPP_URL
              )
            }
            className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md transition-all shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Resume on WhatsApp</span>
          </a>
        </div>

        {/* Open Positions Section */}
        <section aria-labelledby="open-positions-heading">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 block mb-1.5">
              Current Openings
            </span>
            <h2
              id="open-positions-heading"
              className="text-2xl sm:text-3xl font-serif font-bold text-slate-900"
            >
              Open Positions in New Delhi
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {OPEN_POSITIONS.map((job) => (
              <article
                key={job.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
                      {job.icon === 'verification' ? (
                        <FileCheck className="w-3.5 h-3.5 text-teal-600" />
                      ) : (
                        <Headphones className="w-3.5 h-3.5 text-teal-600" />
                      )}
                      {job.type}
                    </span>
                    <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      Mayur Vihar Phase 1, Delhi
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 mb-3">
                    {job.title}
                  </h3>

                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-5 bg-slate-50 p-4 rounded-xl border border-slate-200/70">
                    {job.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Key Day-to-Day Responsibilities
                    </h4>
                    <ul className="space-y-2.5">
                      {job.responsibilities.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <a
                    href={getWhatsAppUrl(
                      `Hi, I want to apply for the ${job.title} position at Fatima Global.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      const jobWaUrl = getWhatsAppUrl(
                        `Hi, I want to apply for the ${job.title} position at Fatima Global.`
                      );
                      trackWhatsAppClick(
                        '/careers',
                        `Apply via WhatsApp (${job.title})`,
                        jobWaUrl
                      );
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A192F] hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>Apply via WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}?subject=${encodeURIComponent(
                      `Job Application: ${job.title}`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-xs sm:text-sm transition-colors"
                  >
                    <Mail className="w-4 h-4 text-slate-500" />
                    <span>Email CV</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How to Apply Section */}
        <section
          aria-labelledby="how-to-apply-heading"
          className="bg-gradient-to-br from-[#0A192F] to-[#112240] rounded-2xl p-6 sm:p-10 text-white border border-white/10 shadow-xl"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300 mb-2">
              <ShieldCheck className="w-4 h-4" />
              Direct Application Process
            </span>
            <h2
              id="how-to-apply-heading"
              className="text-2xl sm:text-3xl font-serif font-bold text-white mb-3"
            >
              How to Apply
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              Send your updated resume along with a brief note mentioning the role you are applying for and your current location in Delhi NCR. Shortlisted candidates are contacted directly for an in-person interview at our Mayur Vihar Phase 1 office.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
              <a
                href={CAREERS_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick(
                    '/careers',
                    'Careers How to Apply Send Resume on WhatsApp',
                    CAREERS_WHATSAPP_URL
                  )
                }
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm sm:text-base shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send Resume on WhatsApp</span>
              </a>
            </div>

            <div className="bg-white/5 border border-white/15 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-slate-200 space-y-2">
              <p className="flex flex-wrap items-center gap-2">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Or email your CV to:</span>
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="text-teal-300 hover:underline font-semibold"
                >
                  {BUSINESS_CONFIG.email}
                </a>
              </p>
              <p className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Office Location:</strong> {BUSINESS_CONFIG.address} — {BUSINESS_CONFIG.walkInNote}
                </span>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
});

CareersPage.displayName = 'CareersPage';
export default CareersPage;
