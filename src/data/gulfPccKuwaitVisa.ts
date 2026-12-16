export interface GulfPccCountryRule {
  country: string;
  authority: string;
  channel: string;
  fingerprintAttestation: string;
  requiredDocs: string;
  typicalTimeline: string;
}

export const GULF_PCC_FROM_INDIA_MATRIX: ReadonlyArray<GulfPccCountryRule> = [
  {
    country: "UAE (Dubai & Federal)",
    authority: "Dubai Police / UAE Ministry of Interior (MOI)",
    channel: "Online via Dubai Police App or UAE MOI Portal",
    fingerprintAttestation:
      "Ten-Print Fingerprint Card -> Notary/State -> MEA -> UAE Embassy New Delhi",
    requiredDocs:
      "Attested Fingerprint Card, Emirates ID copy (if available), old UAE residence visa page, current & old passport copies, white-background photo.",
    typicalTimeline: "10–18 working days (after attested fingerprint submission)",
  },
  {
    country: "Saudi Arabia",
    authority: "Saudi Ministry of Interior / Police Department",
    channel: "Saudi Embassy / Authorized Request Letter + Absher / MOFA route",
    fingerprintAttestation:
      "Ten-Print Fingerprint Card -> Notary/Home Dept -> MEA -> Saudi Embassy (when required by request letter)",
    requiredDocs:
      "Embassy/Immigration PCC Request Letter (e.g., Canada IRCC / UK), old Iqama copy, entry/exit Saudi visa stamps, passport copies, attested fingerprint card.",
    typicalTimeline: "15–30 working days (varies by region & request letter)",
  },
  {
    country: "Qatar",
    authority: "Qatar Ministry of Interior (CID / CEID)",
    channel: "Metrash2 / Qatar MOI Portal or Qatar Embassy channel",
    fingerprintAttestation:
      "Ten-Print Fingerprint Card -> Notary/SDM -> MEA -> Qatar Embassy New Delhi",
    requiredDocs:
      "Qatar ID (QID) copy, old Qatar residence permit/entry-exit stamps, attested fingerprint card, passport copies, passport-size photos.",
    typicalTimeline: "12–25 working days",
  },
  {
    country: "Kuwait",
    authority: "Kuwait Ministry of Interior (Criminal Evidence Dept)",
    channel: "Kuwait Embassy New Delhi / Authorized Representative in Kuwait",
    fingerprintAttestation:
      "Ten-Print Fingerprint Card -> Notary/Home Dept -> MEA -> Kuwait Embassy New Delhi",
    requiredDocs:
      "Old Kuwait Civil ID copy, Kuwait residence visa stamps, attested fingerprint card, passport copies (old & new), authorization letter if filed locally.",
    typicalTimeline: "15–25 working days",
  },
  {
    country: "Oman",
    authority: "Royal Oman Police (ROP)",
    channel: "ROP Online / Embassy of Oman channel",
    fingerprintAttestation:
      "Ten-Print Fingerprint Card -> Notary/SDM -> MEA QR Apostille (Oman is a Hague Member)",
    requiredDocs:
      "Oman Resident Card copy, old Oman visa stamps, MEA-apostilled fingerprint card, passport copies, photos.",
    typicalTimeline: "12–20 working days",
  },
];

export const KUWAIT_VISA_STAMPING_STEPS = [
  {
    step: "Step 1: Wafid (GAMCA) Medical Examination",
    detail:
      "Register online on the official Wafid portal (wafid.com) to generate your GCC medical slip for Kuwait. Complete medical screening at the assigned Wafid-approved clinic. Note: A FIT Wafid medical report is strictly valid for 60 days only.",
  },
  {
    step: "Step 2: Regional Passport Office (RPO / PSK) PCC",
    detail:
      "Apply for a Police Clearance Certificate through the Passport Seva portal (passportindia.gov.in — official fee ₹750) specifically for Kuwait employment/residence. Local police station PCCs are NOT accepted for Kuwait visa stamping.",
  },
  {
    step: "Step 3: MEA & Kuwait Embassy Attestation",
    detail:
      "Your RPO PCC (and supporting marriage/birth certificates for family visas, or degree certificates if mandated for your job title) must be attested by MEA New Delhi and the Embassy of Kuwait.",
  },
  {
    step: "Step 4: Visa Stamping Submission (Delhi / Mumbai)",
    detail:
      "Submit your Original Passport (6+ months validity), Original Kuwait Visa / E-Visa copy, FIT Wafid Medical Report, attested RPO PCC, and white-background photos (no spectacles, ears visible) to the Kuwait Embassy/Consulate via authorized visa channels.",
  },
  {
    step: "Step 5: Emigration Clearance (ECR Passports Only)",
    detail:
      "If your Indian passport carries ECR (Emigration Check Required) status and you are travelling on a work visa, complete eMigrate / Protector of Emigrants (POE) clearance prior to departure.",
  },
];

export const KUWAIT_VISA_CHECKLIST_TABLE = [
  {
    item: "Original Indian Passport",
    requirement: "Minimum 6 months validity remaining + at least 2 blank pages",
    appliesTo: "All applicants (Work, Family, Domestic)",
  },
  {
    item: "Original Kuwait Visa / E-Visa",
    requirement: "Valid sponsor-issued visa slip (check exact spelling against passport)",
    appliesTo: "All applicants",
  },
  {
    item: "Wafid (GAMCA) Medical Report",
    requirement: "Original FIT report from Wafid-assigned clinic (valid for 60 days)",
    appliesTo: "Applicants aged 12 years and above",
  },
  {
    item: "Indian RPO / PSK PCC",
    requirement: "Issued by Regional Passport Office + attested by MEA & Kuwait Embassy",
    appliesTo: "Applicants aged 18 years and above",
  },
  {
    item: "Polio Vaccination Certificate",
    requirement: "Valid polio vaccination record (in place of Wafid medical & PCC)",
    appliesTo: "Children under 12 years",
  },
  {
    item: "Marriage / Birth Certificate Attestation",
    requirement: "State/SDM + MEA + Kuwait Embassy attestation required for dependents",
    appliesTo: "Family / Spouse / Child Residence Visas",
  },
];

export const GULF_PCC_KUWAIT_VISA_FAQS: ReadonlyArray<{
  question: string;
  answer: string;
}> = [
  {
    question:
      "How can I get a UAE, Saudi, Qatar, Kuwait, or Oman PCC while living in India?",
    answer:
      "If you previously lived in a Gulf country and now need a Good Conduct / Police Clearance Certificate from India (for Canada PR, UK, Europe, Australia, or a new job), you must submit a Ten-Print Fingerprint Card taken in India, get that card attested by MEA and the respective Gulf Embassy (or MEA Apostille for Oman), and file it with your old Gulf ID/visa copy through the official country portal or authorized channel.",
  },
  {
    question:
      "Is a local police station PCC accepted for Kuwait visa stamping in India?",
    answer:
      "No. For Kuwait work and adult residence visa stamping in India, the Embassy of Kuwait strictly requires a Police Clearance Certificate issued by the Regional Passport Office (RPO) / Passport Seva Kendra (PSK), subsequently attested by the Ministry of External Affairs (MEA) and the Kuwait Embassy.",
  },
  {
    question:
      "How long is the Wafid (GAMCA) medical report valid for Kuwait visa stamping?",
    answer:
      "A Wafid (formerly GAMCA) FIT medical report is valid for 60 days from the date of examination. Always schedule your RPO PCC and document attestation in parallel so your medical report does not expire before embassy submission.",
  },
  {
    question:
      "Do children under 12 need a Wafid medical or PCC for a Kuwait family visa?",
    answer:
      "No. Children under 12 years of age are exempt from Wafid medical screening and PCC, but require a valid Polio Vaccination Certificate along with their MEA and Kuwait Embassy attested Birth Certificate.",
  },
  {
    question:
      "How many working days does Kuwait visa stamping take in India?",
    answer:
      "Once your original visa, FIT Wafid medical report, and attested RPO PCC are complete and error-free, Kuwait visa stamping typically takes 4 to 10 working days (Monday–Friday, excluding Indian and Kuwait Embassy public holidays).",
  },
];
