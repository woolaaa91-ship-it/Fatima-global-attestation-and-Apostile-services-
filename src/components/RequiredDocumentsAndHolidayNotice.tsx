import React from "react";
import {
  FileCheck2,
  CalendarClock,
  ArrowRight,
  ShieldCheck,
  Info,
} from "lucide-react";

export type ChecklistVariant =
  | "educational"
  | "personal"
  | "commercial"
  | "country"
  | "general";

interface RequiredDocumentsAndHolidayNoticeProps {
  variant?: ChecklistVariant;
  contextLabel?: string;
  onNavigate?: (path: string) => void;
  showRacLink?: boolean;
  className?: string;
}

interface ChecklistRow {
  title: string;
  detail: string;
}

const BASE_CHECKLIST_BY_VARIANT: Record<ChecklistVariant, ChecklistRow[]> = {
  educational: [
    {
      title: "Original Degree, Diploma, or Marksheet",
      detail:
        "Physical original issued by a UGC/AICTE-recognized university or board. The reverse side must be free of plastic lamination so official HRD/SDM and MEA stamps adhere cleanly.",
    },
    {
      title: "Self-Attested Passport Photocopy (Front & Back)",
      detail:
        "Clear copy matching the applicant's full name and Date of Birth on the certificate. Flag any spelling or initial differences before dispatch.",
    },
    {
      title: "Final Year / Consolidated Marksheet Copy",
      detail:
        "Required by most State HRD departments and Gulf Cultural Attachés (such as Saudi and Qatar) alongside the main Degree Certificate.",
    },
    {
      title: "Offer Letter / University Verification Slip & Authorization Letter",
      detail:
        "Needed only when State HRD, Embassy Cultural Attaché, or university verification asks for proof of purpose or authorized filing consent (template shared free on WhatsApp).",
    },
  ],
  personal: [
    {
      title: "Original Personal Certificate",
      detail:
        "Original Municipal Birth Certificate, Registrar Marriage Certificate, RPO Police Clearance (PCC), Affidavit, or POA bearing clear issuing-authority seals.",
    },
    {
      title: "Self-Attested Passport Photocopy (Front & Back)",
      detail:
        "Required for identity matching at Notary, Delhi SDM / State Home Department (RAC), MEA, and Foreign Embassies. For Marriage Certificates, include both spouses' passport copies.",
    },
    {
      title: "Supporting Identity or Relationship Proof (If Applicable)",
      detail:
        "Parents' passport/ID copies for Birth Certificates or minor travel NOCs; two witness ID copies for Power of Attorney (POA).",
    },
    {
      title: "Signed Authorization Letter (Where Required)",
      detail:
        "Only needed if your State Home Department (RAC) or destination Embassy requires formal written authorization for our Delhi desk to submit on your behalf.",
    },
  ],
  commercial: [
    {
      title: "Original Commercial Document on Company Letterhead",
      detail:
        "Signed by an authorized director/signatory with the company's round rubber stamp (e.g., Certificate of Incorporation, Board Resolution, Commercial Invoice, COO, or Corporate POA).",
    },
    {
      title: "Company Covering Letter & Authorized Signatory ID",
      detail:
        "Covering letter on official company letterhead addressed to the Chamber of Commerce / Embassy stating destination country and purpose, plus signatory Passport/PAN copy.",
    },
    {
      title: "Company Registration & IEC / GST Proof",
      detail:
        "Copy of Certificate of Incorporation (COI), GST registration, or Import Export Code (IEC) required by the Chamber of Commerce before MEA endorsement.",
    },
    {
      title: "Board Resolution (For Corporate POA / Agreements)",
      detail:
        "Mandatory when authorizing an overseas representative or opening a foreign branch in UAE, Saudi Arabia, Europe, or other international jurisdictions.",
    },
  ],
  country: [
    {
      title: "Original Certificate(s) Ready for Reverse Stamping",
      detail:
        "MEA Apostille, State HRD/RAC, and Foreign Embassies stamp only on original paper (no laminated back surface; our Delhi desk safely prepares back windows if laminated).",
    },
    {
      title: "Self-Attested Passport Copy (Front & Back)",
      detail:
        "Used to cross-check exact name spelling, parents' names, and Date of Birth against the destination embassy's visa record.",
    },
    {
      title: "Supporting Academic, Civil, or Visa Papers (If Required)",
      detail:
        "For Embassy/MOFA destinations (UAE, Saudi, Qatar, Kuwait), include final marksheets, employment offer letter, or sponsor copy when requested by the consulate.",
    },
    {
      title: "Authorization Letter (Only for HRD / Embassy Filings)",
      detail:
        "Simple signed consent letter allowing our New Delhi team to coordinate counter filing—we provide the exact ready-to-sign format on WhatsApp.",
    },
  ],
  general: [
    {
      title: "Original Certificate / Document",
      detail:
        "Physical original document with legible issuing authority signature and seal. Avoid peeling plastic lamination at home—send a photo first for safe Delhi desk prep.",
    },
    {
      title: "Self-Attested Passport Copy (Front & Back)",
      detail:
        "Clear copy of the applicant's valid passport pages so our desk can verify spelling and Date of Birth alignment before submission.",
    },
    {
      title: "Supporting Copies (Marksheet / Visa / Company Letterhead)",
      detail:
        "Final marksheet for educational HRD, spouse passport for marriage attestation, or company covering letter + COI for commercial Chamber filings.",
    },
    {
      title: "Signed Authorization Letter (Where Mandated)",
      detail:
        "Required only for specific State HRD/RAC or Embassy desks—our team confirms in advance and shares the exact one-page format.",
    },
  ],
};

export const RequiredDocumentsAndHolidayNotice: React.FC<
  RequiredDocumentsAndHolidayNoticeProps
> = ({
  variant = "general",
  contextLabel,
  onNavigate,
  showRacLink = true,
  className = "",
}) => {
  const items = BASE_CHECKLIST_BY_VARIANT[variant] || BASE_CHECKLIST_BY_VARIANT.general;

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section
      aria-label={
        contextLabel
          ? `Required Documents & Working-Days Notice for ${contextLabel}`
          : "Standard Required Documents & Working-Days Holiday Notice"
      }
      className={`rounded-2xl bg-white border border-slate-200 overflow-hidden ${className}`}
    >
      {/* Part 1: Standard Required Documents Checklist */}
      <div className="p-5 sm:p-7 space-y-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
            <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pre-Dispatch Preparation</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="text-slate-500 font-medium">
              4 Standard Requirements
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-display tracking-tight">
            {contextLabel
              ? `Documents Required Before Submitting for ${contextLabel}`
              : "Standard Documents Required Before Submission"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
            Keep these standard papers ready before couriering originals to our
            New Delhi desk. Always send a clear WhatsApp photo first for a free
            pre-check so nothing is returned at the MEA or Embassy counter.
          </p>
        </div>

        <ol className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
          {items.map((item, idx) => (
            <li
              key={item.title}
              className="py-3.5 sm:py-4 flex items-start gap-3.5"
            >
              <span className="text-xs font-bold text-[#0F766E] tabular-nums pt-0.5 shrink-0 w-5">
                0{idx + 1}.
              </span>
              <div className="min-w-0 space-y-0.5">
                <h3 className="text-sm font-bold text-[#0A192F] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold">
          {showRacLink && (
            <a
              href="/guides/state-rac-hrd-directory"
              onClick={(e) => handleLink(e, "/guides/state-rac-hrd-directory")}
              className="inline-flex items-center gap-1.5 text-[#0F766E] hover:text-[#0A192F] transition-colors whitespace-nowrap"
            >
              <span>View India State-Wise RAC &amp; HRD Directory</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}
          <a
            href="/guides/remove-lamination"
            onClick={(e) => handleLink(e, "/guides/remove-lamination")}
            className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#0F766E] transition-colors whitespace-nowrap"
          >
            <span>Laminated certificate? See safe prep proof</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Part 2: MEA, State HRD & Embassy Working-Days / Holiday Policy Notice */}
      <div className="bg-slate-50/90 border-t border-slate-200 px-5 sm:px-7 py-5 space-y-3">
        <div className="flex items-start gap-3">
          <CalendarClock
            className="w-5 h-5 text-[#0A192F] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <h3 className="text-sm font-extrabold text-[#0A192F]">
                MEA, State HRD &amp; Embassy Working-Days &amp; Holiday Notice
              </h3>
              <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                ·
              </span>
              <span className="text-xs font-medium text-slate-500">
                Mon–Fri Government Counter Schedule
              </span>
            </div>
            <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
              All estimated attestation and apostille timelines are calculated in{" "}
              <strong className="text-[#0A192F] font-semibold">
                official working days (Monday to Friday)
              </strong>{" "}
              and exclude Central/State Government Gazetted Holidays, destination
              Foreign Embassy national holidays, inter-city courier transit, and
              third-party university archive verification delays.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="w-3.5 h-3.5 text-[#0F766E] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Have a flight, joining, or VFS deadline? Share your date on
                  WhatsApp before dispatch for a realistic buffer check.
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Delhi Desk Hours: Mon–Sat, 9:30 AM – 6:30 PM IST</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
