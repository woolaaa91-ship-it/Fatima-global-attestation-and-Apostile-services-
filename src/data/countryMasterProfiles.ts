/**
 * FATIMA GLOBAL ATTESTATION — Master Country Template Data Registry
 *
 * Provides unique, high-intent, non-repetitive authority data for EVERY country page:
 * 1. Unique Country Warning / Expert Note
 * 2. Why Documents Get Rejected (country-specific pitfalls + pre-check promise)
 * 3. Official Government Fees vs. Service Charges & Realistic Timelines
 * 4. Destination Embassy / High Commission Details & Translation Language
 * 5. Visa-Specific Quick Links (Study / Work / Family-PR mapped to live routes)
 * 6. Anonymized Recent Activity from our New Delhi Desk
 * 7. Human-Touching "Journey of Your Document" Editorial Quote
 */

import type { CountryDirectoryEntry } from "./countryDirectory.ts";
import { getVisaChecklistByCountryAndType } from "./visaChecklists.ts";

export interface CountryMasterWarning {
  tone: "amber" | "teal";
  badge: string;
  heading: string;
  text: string;
  tip: string;
}

export interface CountryRejectionItem {
  reason: string;
  howWePrevent: string;
}

export interface CountryFeeLineItem {
  stage: string;
  officialFee: string;
  note: string;
}

export interface CountryFeeTimeline {
  officialFees: CountryFeeLineItem[];
  serviceChargeNote: string;
  indianTimeline: string;
  destinationTimeline: string;
}

export interface CountryEmbassyInfo {
  embassyName: string;
  location: string;
  localRule: string;
  translationLang: string;
}

export interface CountryVisaQuickLink {
  visaCategory: "Study Visa" | "Work Visa" | "Family / PR Visa";
  subtitle: string;
  href: string;
  badge: string;
}

export interface CountryRecentActivity {
  documentType: string;
  visaType: string;
  routeSummary: string;
  note: string;
}

export interface CountryStoryQuote {
  contextLabel: string;
  quote: string;
}

export interface CountryQuickFacts {
  hagueMember: string;
  meaApostilleAccepted: string;
  meaApostilleStatus: "accepted" | "rejected" | "conditional";
  embassyRequired: string;
  mandatoryPreVerification: string;
  officialFeeSummary: string;
  realisticTimeline: string;
  verifiedDate: string;
}

export interface CountryVerificationLink {
  label: string;
  authority: string;
  url: string;
  description: string;
  isInternal?: boolean;
}

export interface CountryVerificationBox {
  heading: string;
  summary: string;
  howToVerifySteps: string[];
  links: CountryVerificationLink[];
}

export interface CountryMasterProfile {
  warning: CountryMasterWarning;
  quickFacts: CountryQuickFacts;
  verificationBox: CountryVerificationBox;
  rejectionReasons: {
    subtext: string;
    items: CountryRejectionItem[];
  };
  feeTimeline: CountryFeeTimeline;
  embassyInfo: CountryEmbassyInfo;
  visaLinks: CountryVisaQuickLink[];
  recentActivity: CountryRecentActivity;
  storyQuote: CountryStoryQuote;
}

type CountryMasterOverride = Omit<
  CountryMasterProfile,
  "visaLinks" | "quickFacts" | "verificationBox"
> & {
  visaLinks?: CountryVisaQuickLink[];
  quickFacts?: CountryQuickFacts;
  verificationBox?: CountryVerificationBox;
};

const DEFAULT_REJECTION_SUBTEXT =
  "We pre-check your documents for these exact errors before submission—saving you costly rejections and weeks of visa delay.";

const HANDCRAFTED_COUNTRY_PROFILES: Record<string, CountryMasterOverride> = {
  "united-arab-emirates": {
    warning: {
      tone: "amber",
      badge: "UAE Non-Hague Legal Rule • Unified Two-in-One Embassy + MOFA Available",
      heading: "MEA Apostille Is NOT Accepted in UAE — Full Embassy & MOFA Required",
      text: "The UAE is not a Hague Apostille member. Every Indian degree, birth, marriage, or commercial certificate must complete the full legalization chain: Educational (State HRD / Delhi SDM) or Personal (Notary + State Home / SDM; Direct MEA for RPO PCC) or Commercial (Chamber of Commerce) → MEA Normal Attestation → UAE Embassy (New Delhi) + UAE MOFA. Through UAE's integrated 'Two-in-One' digital attestation channel in India, both UAE Embassy and UAE MOFA can be completed concurrently with a single QR-verifiable outcome.",
      tip: "Applying for UAE MOE Equivalency or a Golden Visa? Confirm whether your employer or ICP mandates State HRD instead of Delhi SDM before submitting.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Submitting an MEA Apostille sticker instead of MEA Normal Attestation",
          howWePrevent: "We strictly process UAE files through the Non-Hague MEA Normal + UAE Embassy New Delhi + UAE MOFA route.",
        },
        {
          reason: "Missing Arabic legal translation for Marriage or Birth Certificates",
          howWePrevent: "We advise the exact sequence—Indian & UAE MOFA stamps first, followed by certified Arabic legal translation.",
        },
        {
          reason: "Laminated original degrees or marksheets",
          howWePrevent: "We inspect scans first and safely thermally de-laminate certificates so UAE Embassy & MEA stamps adhere permanently.",
        },
        {
          reason: "Using SDM when UAE MOE Equivalency / Golden Visa demands State HRD",
          howWePrevent: "We check your UAE job offer or Golden Visa category upfront so you never pay twice for attestation.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) — Normal Attestation",
          officialFee: "₹0 (Gratis — MEA Normal Attestation statutory fee)",
          note: "Authorized MEA outsourcing center (VFS/BLS/IVS) fee ~₹84–₹90/doc + ~₹3/page scan applies.",
        },
        {
          stage: "UAE Unified 'Two-in-One' Attestation (UAE Embassy + UAE MOFA Combined)",
          officialFee:
            "AED 300 Total (Personal / Educational: AED 150 Mission + AED 150 MOFA) · AED 2,150 Total (General Commercial: AED 2,000 Mission + AED 150 MOFA)",
          note: "Official UAE MOFA / VFS Global Two-in-One statutory schedule (charged in INR equivalent; VFS service/courier fees extra). Commercial export Invoices & Certificates of Origin use eDAS (AED 150).",
        },
        {
          stage: "UAE MOFA Attestation Only (If UAE Embassy Stamp Already Completed)",
          officialFee: "AED 150 (Personal / Educational / eDAS Invoices & COO) · AED 2,000 (Commercial if unstamped)",
          note: "Official UAE Ministry of Foreign Affairs (mofa.gov.ae) statutory fee.",
        },
      ],
      serviceChargeNote:
        "Transparent pricing: Official government, UAE Embassy, and UAE MOFA fees are separated clearly from our New Delhi handling, courier, and coordination charges before you pay.",
      indianTimeline: "Indian process (SDM/HRD + MEA + UAE Embassy / Two-in-One MOFA): 5–8 working days (SDM route) or 2–5 weeks (State HRD route).",
      destinationTimeline: "Included concurrently in UAE 'Two-in-One' digital attestation (or 3–5 working days inside UAE if done separately).",
    },
    embassyInfo: {
      embassyName: "Embassy of the United Arab Emirates",
      location: "EP-12, Chandragupta Marg, Chanakyapuri, New Delhi (via authorized UAE Attestation / VFS Global channel)",
      localRule: "Mandatory MEA Normal Attestation before UAE Embassy/Two-in-One MOFA submission; original physical certificates required (no colour copies).",
      translationLang: "Arabic (mandatory for Marriage/Birth family sponsorship, Dubai Courts & UAE Ministry filings)",
    },
    recentActivity: {
      documentType: "B.Tech Degree & Marriage Certificate",
      visaType: "Dubai Employment & Family Residence Visa",
      routeSummary: "State HRD / Delhi SDM → MEA Normal → UAE Embassy + UAE MOFA (Two-in-One)",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • UAE & Gulf",
      quote:
        "This isn't just a piece of paper. It’s your ticket to a better future for your family. We handle your original documents with the care they deserve.",
    },
  },

  "saudi-arabia": {
    warning: {
      tone: "amber",
      badge: "Official Consular Advisory • Kingdom of Saudi Arabia",
      heading: "Important Notice: Full Embassy Legalization Required for Saudi Arabia Visas",
      text: "Although Saudi Arabia acceded to the Hague Apostille Convention effective December 7, 2022 (with no HCCH Article 12 objection from India), in practice Saudi work/family visas, Cultural Attaché (Mosadaqa/QVP), Tasheer, and the Royal Saudi Embassy New Delhi still require full Embassy Legalization and Saudi MOFA ratification rather than an Indian MEA Apostille.",
      tip: "For educational degrees, State HRD is mandatory (Delhi SDM is not accepted) and the Saudi Cultural Attaché only approves regular, full-time courses.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Online or Distance Learning Degree",
          howWePrevent: "The Saudi Cultural Attaché & Mosadaqa (mosadaqa.sa) verification strictly reject online/distance degrees—we verify regular full-time course status before you spend on State HRD.",
        },
        {
          reason: "Using Delhi SDM instead of Issuing State HRD for Degrees",
          howWePrevent: "We route every Saudi educational degree strictly through the university's State HRD Department.",
        },
        {
          reason: "Applying an Indian MEA Apostille Sticker",
          howWePrevent: "We process Saudi files strictly through MEA Normal Attestation → Cultural Attaché / Mosadaqa → Royal Saudi Embassy → Saudi MOFA.",
        },
        {
          reason: "Missing Arabic Translation on Wakala (POA) or Legal Heirship (Warisana)",
          howWePrevent: "Our Delhi desk prepares accurate, court-ready Arabic translations before consular submission.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) — Normal Attestation",
          officialFee: "₹0 (Gratis — MEA Normal Attestation statutory fee)",
          note: "MEA Normal Attestation (NOT Apostille); authorized MEA outsourcing center fee ~₹84–₹90/doc + ~₹3/page scan applies.",
        },
        {
          stage: "Saudi Cultural Attaché / Mosadaqa & Royal Saudi Embassy (New Delhi)",
          officialFee: "Variable statutory consular & verification fee by document category",
          note: "Confirmed upfront in writing after verifying degree/personal/commercial category.",
        },
        {
          stage: "Saudi MOFA Ratification (Kingdom of Saudi Arabia)",
          officialFee: "SAR 30 per attestation (approx. ₹650–700)",
          note: "Official Saudi Ministry of Foreign Affairs statutory ratification fee.",
        },
      ],
      serviceChargeNote:
        "No hidden costs: We quote official State HRD, MEA, Saudi Cultural Attaché / Mosadaqa, Embassy, and Saudi MOFA fees transparently alongside our coordination fee.",
      indianTimeline: "Indian process (State HRD → MEA → Cultural Attaché / Mosadaqa → Royal Saudi Embassy): 3–5 weeks depending on university verification.",
      destinationTimeline: "Saudi MOFA ratification in KSA: 5–10 working days after reaching Saudi Arabia.",
    },
    embassyInfo: {
      embassyName: "Royal Embassy of Saudi Arabia & Saudi Cultural Attaché (Mosadaqa)",
      location: "EP-30, Chandragupta Marg, Chanakyapuri, New Delhi",
      localRule: "Educational degrees MUST follow State HRD (no SDM) → MEA Normal → Saudi Cultural Attaché & Mosadaqa (mosadaqa.sa university verification + Chamber-attested offer/contract where applicable) → Royal Saudi Embassy → Saudi MOFA. Personal: State Home/SDM (Direct MEA for RPO PCC) → MEA Normal → Saudi Embassy → Saudi MOFA. Commercial: Chamber → MEA Normal → Saudi Embassy → Saudi MOFA.",
      translationLang: "Arabic (mandatory for Wakala POA, Legal Heirship / Warisana, court orders & Saudi ministry filings; licensed KSA translation required for domestic Saudi MOFA)",
    },
    recentActivity: {
      documentType: "Regular B.E. Engineering Degree",
      visaType: "Saudi Work Visa (Qiwa / SCE)",
      routeSummary: "State HRD → MEA → Cultural Attaché / Mosadaqa → Saudi Embassy → Saudi MOFA",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Kingdom of Saudi Arabia",
      quote:
        "This isn't just a piece of paper. It’s your ticket to a better future for your family. We handle your original documents with the care they deserve.",
    },
  },

  germany: {
    warning: {
      tone: "amber",
      badge: "Official HCCH Article 12 Objection • Legalization Suspended Since 2000",
      heading: "APS Certificate Is Mandatory for Students — Indian MEA Apostille Is NOT Accepted",
      text: "Germany lodged a formal Article 12 objection to India's accession to the 1961 Hague Apostille Convention (active since April 21, 2005), AND German Missions in India suspended routine consular legalization of Indian public documents in the year 2000. There is NO over-the-counter 'German Embassy Attestation'. Students must obtain an APS India Certificate (aps-india.de); work/Blue Card applicants rely on Anabin H+ / ZAB Statement of Comparability; civil records (Standesamt) use Urkundenüberprüfung (Amtshilfe) requested only by a German authority.",
      tip: "Never waste fees buying an MEA Apostille for a German student visa or expecting walk-in German Embassy stamping—send us your checklist on WhatsApp for a pre-submission accuracy audit.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Submitting an Indian MEA Apostille instead of APS Certificate (Students)",
          howWePrevent: "We stop students from wasting money on useless Apostilles and guide exact APS India documentation readiness.",
        },
        {
          reason: "Heavily Laminated Original Degree or Birth Certificate",
          howWePrevent: "Our New Delhi desk safely thermally de-laminates certificates without tearing or ink lift before official inspection or HRD.",
        },
        {
          reason: "Non-Sworn Translation or Translating Before Indian Verification",
          howWePrevent: "We coordinate German court-sworn translations (Beeidigter Übersetzer) in the exact required order.",
        },
        {
          reason: "Name / Surname Mismatch Between Birth/Marriage Certificate & Indian Passport",
          howWePrevent: "We audit every character across all documents and prepare One-and-the-Same Person affidavits before Standesamt submission.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "APS India Verification (Mandatory for Students)",
          officialFee: "₹18,000 (Official APS India fee paid directly to APS)",
          note: "Mandatory Academic Evaluation Centre verification in New Delhi (aps-india.de).",
        },
        {
          stage: "ZAB Statement of Comparability (Work / Blue Card if not H+ in Anabin)",
          officialFee: "€208 (Official ZAB KMK fee)",
          note: "Required only if your university/degree is not listed as H+ / 'entspricht' in Anabin.",
        },
        {
          stage: "State HRD / MEA / Sworn German Translation (Where Explicitly Requested)",
          officialFee: "MEA Normal ₹0 (Gratis) / MEA Apostille ₹50 (+ ~₹84–₹90 agency fee) + Sworn Translator rate",
          note: "German Missions suspended routine legalization in 2000; we confirm upfront whether your authority truly requires HRD/MEA.",
        },
      ],
      serviceChargeNote:
        "Honest consultancy first: If your German case only needs APS India or Sworn German Translation (and not HRD/MEA), we tell you upfront—zero unnecessary services sold.",
      indianTimeline: "Document Audit / Thermal Delamination / Sworn Translation: 2–5 working days (APS India official processing: 4–8 weeks).",
      destinationTimeline: "ZAB comparability: 2–4 weeks (Blue Card fast-track) · Standesamt Urkundenüberprüfung (Amtshilfe, requested only by a German authority): 3–6 months.",
    },
    embassyInfo: {
      embassyName: "Embassy of the Federal Republic of Germany (Routine Legalization Suspended Since 2000)",
      location: "No. 6/50G, Shantipath, Chanakyapuri, New Delhi (Visa via VFS Global; Students via APS India)",
      localRule: "HCCH Art. 12 objection active & routine consular legalization suspended since 2000. Students require APS India (₹18,000); Work uses Anabin/ZAB (€208); Civil uses Amtshilfe (Urkundenüberprüfung); POAs (Vollmacht) require direct Consular Signature Certification (Unterschriftsbeglaubigung).",
      translationLang: "German (Sworn / Court-Certified Translator — Beeidigter / Ermächtigter Übersetzer)",
    },
    recentActivity: {
      documentType: "De-Laminated Degree + Sworn German Translation & Birth Certificate Audit",
      visaType: "Germany Student Visa / EU Blue Card",
      routeSummary: "Thermal Delamination → Academic & Name Audit → APS / ZAB Readiness → Sworn German Translation",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Germany & Europe",
      quote:
        "You’ve worked hard for this degree. Don't let lamination or a missing APS certificate stop your dream of studying in Europe. We've got your back.",
    },
  },

  "united-states": {
    warning: {
      tone: "teal",
      badge: "USA Hague Apostille & USCIS Compliance Note",
      heading: "MEA Hague Apostille Accepted — Check USCIS Certified Translation & State Rules",
      text: "The USA and India are full Hague Apostille Convention partners, so an Indian MEA Apostille sticker is legally valid across all 50 US states (no US Embassy stamp needed). However, USCIS Form I-130/I-485 Green Card petitions strictly require a verbatim Certified English Translation with Certificate of Accuracy for any non-English municipal certificate, and certain US state licensing boards check HRD vs. SDM.",
      tip: "Moving on H-1B, F-1, or Green Card? Never submit a laminated Indian birth certificate—USCIS and MEA both require clean, unlaminated registrar originals.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Regional-language Birth/Marriage Certificate without USCIS Certificate of Accuracy",
          howWePrevent: "We prepare verbatim English translations accompanied by a signed Certificate of Accuracy before Apostille.",
        },
        {
          reason: "Delayed Birth Registration Missing Non-Availability of Birth Certificate (NABC) / Parent Affidavits",
          howWePrevent: "We inspect your municipal birth record date upfront and guide proper notarized supporting affidavits if required.",
        },
        {
          reason: "Poor Scan Quality or Smudged Municipal Registrar Seals",
          howWePrevent: "Our pre-submission WhatsApp scan audit flags faint seals before you courier your original certificate to Delhi.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Plus authorized MEA outsourcing center fee and SDM/State HRD pre-authentication fee.",
        },
        {
          stage: "USCIS-Compliant Certified English Translation (If Regional Language)",
          officialFee: "Per-page certified translation rate",
          note: "Includes signed Certificate of Accuracy accepted by USCIS & US universities.",
        },
      ],
      serviceChargeNote:
        "Clear, all-inclusive quote before dispatch: MEA ₹50 statutory stamp, SDM/HRD authentication, insured pan-India courier, and handling listed transparently.",
      indianTimeline: "Indian process (Notary + Delhi SDM + MEA Apostille): 2–4 working days · State HRD route (if requested by US board): 2–4 weeks.",
      destinationTimeline: "No US Embassy or US Department of State stamping needed—ready to submit immediately in the USA.",
    },
    embassyInfo: {
      embassyName: "Embassy of the United States of America (No Embassy Stamp Needed for Apostille)",
      location: "Shantipath, Chanakyapuri, New Delhi (USCIS / NVC / US State Boards accept Indian MEA Apostille directly)",
      localRule: "Full 1961 Hague Apostille member with India—MEA QR Apostille sticker replaces US Embassy legalization for Indian public records.",
      translationLang: "English (USCIS-compliant Certified English Translation with Certificate of Accuracy for Hindi/regional certificates)",
    },
    recentActivity: {
      documentType: "Municipal Birth & Marriage Certificate + Certified English Translation",
      visaType: "USCIS Green Card (Form I-485 / I-130) & H-1B Dependent",
      routeSummary: "Notary → Delhi SDM → MEA Hague Apostille Sticker",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • United States",
      quote:
        "From late-night exam prep to USCIS milestones, every stamp protects years of hard work. We verify every seal and spelling so your American dream never stalls on paperwork.",
    },
  },

  "united-kingdom": {
    warning: {
      tone: "teal",
      badge: "UK Hague Apostille & Ecctis (UK ENIC) Advisory",
      heading: "MEA Apostille Accepted in UK — Check Ecctis (UK ENIC) & NMC/GMC Equivalence",
      text: "The United Kingdom accepts Indian MEA Hague Apostille stickers directly—no British High Commission legalization is required. For UK Skilled Worker, Health & Care Worker, and Student visas, UKVI may additionally require an Ecctis (formerly UK ENIC) Statement of Comparability and English Language Proficiency assessment.",
      tip: "Doctors (GMC) and Nurses (NMC) relocating to the UK should verify birth/marriage name consistency alongside their MEA Apostille before booking UKVI biometrics.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Missing Certified English Translation for Non-English Indian Civil Certificates",
          howWePrevent: "UK Home Office mandates translator credentials, date, and accuracy declaration—our translations follow exact UKVI formatting.",
        },
        {
          reason: "Confusion Between Physical MEA Apostille and Online Ecctis (UK ENIC) Equivalency",
          howWePrevent: "We explain clearly which documents need physical MEA Apostille and how Ecctis works alongside your UKVI application.",
        },
        {
          reason: "Laminated Original Degrees or Marksheets Blocking MEA Sticker Placement",
          howWePrevent: "We safely thermally de-laminate certificates at our New Delhi desk prior to SDM/HRD + MEA Apostille.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Plus authorized MEA outsourcing center fee (~₹84–₹90/doc + ~₹3/page scan). Accepted directly by UKVI, GMC & NMC.",
        },
        {
          stage: "Ecctis (formerly UK ENIC) Academic & UKVI Assessment (Where Required)",
          officialFee: "£69.60 (Statement of Comparability) · £210 (UKVI Visas & Nationality — Qualification + English)",
          note: "Paid directly online to Ecctis UK (ecctis.com)—we prepare your underlying verified Indian documents.",
        },
      ],
      serviceChargeNote:
        "Zero surprise fees: MEA statutory charges, SDM/HRD pre-authentication, and our New Delhi handling & return courier fee are shared upfront.",
      indianTimeline: "Indian process (Notary + Delhi SDM + MEA Apostille): 2–4 working days · State HRD (if required): 2–4 weeks.",
      destinationTimeline: "No British High Commission stamping required—valid immediately across England, Scotland, Wales & Northern Ireland.",
    },
    embassyInfo: {
      embassyName: "British High Commission in India (No Consular Stamp Needed for Apostille)",
      location: "Shantipath, Chanakyapuri, New Delhi",
      localRule: "Full 1961 Hague Apostille member—Indian MEA QR-coded Apostille sticker is legally sufficient without High Commission attestation.",
      translationLang: "English (UKVI-compliant Certified Translation with translator contact details & signed accuracy confirmation for regional Indian documents)",
    },
    recentActivity: {
      documentType: "MBBS / Nursing Degree & Marriage Certificate",
      visaType: "UK Health & Care Worker / Skilled Worker Visa",
      routeSummary: "Notary → Delhi SDM → MEA Hague Apostille Sticker",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • United Kingdom",
      quote:
        "You’ve earned your place in the UK through years of dedication. Let our New Delhi desk handle the verification queues so you can focus on your flight and new chapter.",
    },
  },

  canada: {
    warning: {
      tone: "teal",
      badge: "Canada Hague Apostille (Effective Jan 2024) + WES Sealed Envelope Rule",
      heading: "Canada Accepts MEA Apostille Since Jan 2024 — WES Requires Sealed University Envelopes",
      text: "Since January 11, 2024, Canada is a full member of the 1961 Hague Apostille Convention—so Indian Birth, Marriage, PCC, and POA documents only need an MEA Apostille sticker (no Canadian High Commission legalization). For Canada Express Entry / PR, WES ECA additionally requires official academic transcripts sent directly by your university in a sealed envelope.",
      tip: "Never break your university's sealed WES transcript envelope—check with our desk first which documents need MEA Apostille vs. sealed WES dispatch.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Opening the Sealed University Transcript Envelope Meant for WES",
          howWePrevent: "We clearly separate your WES sealed university envelope from original certificates requiring physical MEA Apostille.",
        },
        {
          reason: "Paying Unnecessarily for Canadian High Commission Attestation Post-2024",
          howWePrevent: "We process eligible Indian records via the faster, official 2024 MEA Hague Apostille route—saving weeks and fees.",
        },
        {
          reason: "Regional-Language Marriage or Birth Certificates Without Certified English/French Translation",
          howWePrevent: "We provide IRCC-compliant certified English translations paired with affidavits of accuracy before Apostille.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Plus authorized MEA center fee (~₹84–₹90/doc). Replaces old Canadian High Commission legalization for Indian civil/POA documents.",
        },
        {
          stage: "WES Canada IRCC ECA Assessment (For Canada PR / Express Entry)",
          officialFee: "CAD $264 (+ delivery & applicable taxes, paid directly to wes.org)",
          note: "Important: WES Canada does NOT require an MEA Apostille—only official transcripts sent in a sealed university envelope or verified digital channel.",
        },
      ],
      serviceChargeNote:
        "Transparent itemized quote: Official MEA ₹50 stamp, SDM/State pre-verification, translation (if needed), and tracked return delivery clearly listed.",
      indianTimeline: "Indian process (Notary + Delhi SDM + MEA Apostille): 2–4 working days · State HRD (if requested): 2–4 weeks.",
      destinationTimeline: "No Canadian High Commission stamping needed—valid immediately across Ontario, BC, Alberta, Quebec & all Canadian provinces.",
    },
    embassyInfo: {
      embassyName: "High Commission of Canada in India (No Consular Legalization Needed Post-2024)",
      location: "7/8 Shantipath, Chanakyapuri, New Delhi",
      localRule: "Hague Apostille Convention entered into force for Canada on January 11, 2024—MEA Apostille is valid directly; WES requires sealed university transcripts.",
      translationLang: "English or French (Certified Translation with Translator Affidavit for non-English Indian civil certificates)",
    },
    recentActivity: {
      documentType: "Marriage Certificate, Birth Certificate & Degree Apostille",
      visaType: "Canada Express Entry PR & Spousal Sponsorship",
      routeSummary: "Notary → Delhi SDM → MEA Hague Apostille Sticker",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Canada",
      quote:
        "Building a new home across oceans starts with paperwork done right the very first time. We treat every original certificate you entrust to us like our own.",
    },
  },

  italy: {
    warning: {
      tone: "teal",
      badge: "Italy DOV / CIMEA & New Delhi VFS Strict Jurisdiction Advisory",
      heading: "Italy Requires DOV or CIMEA + MEA Apostille on Original Degree & Italian Translation",
      text: "Italy accepts Indian MEA Hague Apostille stickers, but university admissions strictly require a consular Declaration of Value (DOV — Dichiarazione di Valore) or a CIMEA Statement of Comparability. For New Delhi Italian Embassy VFS DOV filings, State HRD is strictly mandatory (Delhi SDM is rejected) and any name mismatch requires a Tehsildar 'One and the Same' certificate (plain affidavits are rejected).",
      tip: "Italian Consulates in New Delhi, Mumbai, Bengaluru, and Kolkata enforce strict regional jurisdiction rules—verify DOV (State HRD) vs. CIMEA with us before starting.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Translating into Italian Before Applying the MEA Apostille on the Original",
          howWePrevent: "We strictly apostille your original Indian certificate FIRST, then translate both the certificate and MEA Apostille into Italian.",
        },
        {
          reason: "Using Delhi SDM for New Delhi Italian Embassy VFS DOV (Strictly Rejected)",
          howWePrevent: "We verify your Italian Consulate jurisdiction and route New Delhi DOV degrees strictly through State HRD before MEA Apostille.",
        },
        {
          reason: "Submitting a Plain Affidavit Instead of a Tehsildar 'One and the Same' Certificate for Name Mismatch",
          howWePrevent: "We check your Degree, Marksheets, and Passport spelling character-by-character and guide Tehsildar certification where needed.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Plus authorized MEA center fee (~₹84–₹90/doc). Applied to original degree/transcripts/civil records first.",
        },
        {
          stage: "CIMEA Online Evaluation (Alternative to Consular DOV)",
          officialFee: "€150 (Comparability) · +€100 (Urgent Option) · €150 (Statement of Verification)",
          note: "Paid directly online to cimea.it (standard ~60 working days; urgent ~30 working days).",
        },
        {
          stage: "Consular Declaration of Value (DOV) via VFS Italy",
          officialFee: "€0 Consular Fee for verified study visas (VFS service & translation charges apply)",
          note: "New Delhi Italian Embassy VFS DOV strictly mandates State HRD (SDM rejected).",
        },
      ],
      serviceChargeNote:
        "Itemized quote covering State HRD or SDM, MEA Apostille, certified Italian translation, and insured courier—confirmed on WhatsApp before you pay.",
      indianTimeline: "SDM + MEA Apostille + Italian Translation: 4–6 working days · State HRD + MEA + Translation: 2–5 weeks.",
      destinationTimeline: "VFS / Italian Consulate DOV processing: 2–4 weeks · CIMEA official turnaround: ~60 working days standard (~30 working days with +€100 urgent option).",
    },
    embassyInfo: {
      embassyName: "Embassy of Italy in New Delhi (plus Consulates in Mumbai, Kolkata & Bengaluru)",
      location: "50-E, Chandragupta Marg, Chanakyapuri, New Delhi (DOV & Visa via VFS Global Italy)",
      localRule: "MEA Hague Apostille mandatory on original documents before Italian translation; New Delhi Embassy VFS DOV strictly mandates State HRD (SDM rejected) & Tehsildar certificate for name mismatches.",
      translationLang: "Italian (Certified / Empaneled Italian Translation done strictly AFTER MEA Apostille)",
    },
    recentActivity: {
      documentType: "Bachelor's Degree, Transcripts & Birth Certificate",
      visaType: "Italy Student Visa (Universitaly / DOV / CIMEA) & Nulla Osta Family Visa",
      routeSummary: "State HRD / SDM → MEA Apostille → Certified Italian Translation",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Italy & Europe",
      quote:
        "You’ve worked hard for this degree. Don't let lamination, wrong HRD sequencing, or translation errors hold back your European university dream. We've got your back.",
    },
  },

  france: {
    warning: {
      tone: "teal",
      badge: "France Sworn Translation (Traducteur Assermenté) Rule",
      heading: "France Accepts Indian MEA Apostille — Use Traducteur Assermenté After Apostille",
      text: "France is a full Hague Apostille Convention partner with India (no French Embassy legalization required). Always apply the Indian MEA Apostille to your original Indian certificate FIRST. Translations executed inside France by a 'Traducteur Assermenté' (registered with a French Cour d'Appel) or approved Alliance Française panel carry direct French authority without requiring an Indian MEA stamp on the French translation (only Indian-notarized translations translated in India carry an MEA Apostille).",
      tip: "For French civil registration (Birth / Marriage for CAF, Sécurité Sociale, or Spouse Visa), ensure your municipal birth certificate is recently issued and carries clean registrar seals.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Submitting an Ordinary Translation Instead of a Sworn French Translation",
          howWePrevent: "We clearly guide when a French Court-Sworn Traducteur Assermenté (Cour d'Appel) or Alliance Française translation is mandatory.",
        },
        {
          reason: "Old or Damaged Municipal Birth Certificates Without Fresh Issuance",
          howWePrevent: "French Mairies/OFII often prefer civil records issued within 6 months—we check your certificate date before apostilling.",
        },
        {
          reason: "Translating Before MEA Apostille Is Placed on the Original Certificate",
          howWePrevent: "We complete SDM/State Home + MEA Apostille on the Indian original first so the French sworn translation captures the Apostille reference.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Applied directly on original Indian Birth, Marriage, PCC, or Degree certificates.",
        },
        {
          stage: "Certified / Sworn French Translation (Traducteur Assermenté)",
          officialFee: "Per-page sworn translator statutory fee",
          note: "Quoted transparently based on page count and French authority requirement.",
        },
      ],
      serviceChargeNote:
        "Clear split between official MEA statutory stamp, SDM/State verification, French translation, and tracked return courier.",
      indianTimeline: "Indian process (SDM + MEA Apostille + French Translation): 4–6 working days · State HRD route: 2–4 weeks.",
      destinationTimeline: "No French Embassy legalization needed—ready for Campus France, VFS, OFII, and French Mairie.",
    },
    embassyInfo: {
      embassyName: "Embassy of France in India (No Consular Legalization Needed for Apostille)",
      location: "2/50-E, Shantipath, Chanakyapuri, New Delhi (Visa via VFS Global France & Campus France)",
      localRule: "Full Hague Apostille member—MEA Apostille replaces French Embassy stamping; Sworn French translation (Traducteur Assermenté) required for civil filings.",
      translationLang: "French (Sworn Translator — Traducteur Assermenté registered with a French Court of Appeal)",
    },
    recentActivity: {
      documentType: "Birth Certificate & Marriage Certificate + French Translation",
      visaType: "France Talent Passport / Student Visa & CAF Registration",
      routeSummary: "Notary → Delhi SDM / State Home → MEA Apostille → French Sworn Translation",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • France & Europe",
      quote:
        "You’ve worked hard for this degree and opportunity. Don't let translation rules or apostille mistakes delay your life in France. We've got your back.",
    },
  },

  australia: {
    warning: {
      tone: "teal",
      badge: "Australia Hague Apostille & VETASSESS / AHPRA Advisory",
      heading: "MEA Apostille Accepted in Australia — Align Degrees With VETASSESS / Skills Assessment",
      text: "Australia accepts Indian MEA Hague Apostille stickers directly with no Australian High Commission stamping needed. Skilled migrants (Subclass 189/190/482) must also align their degrees, transcripts, and employment proofs with assessing bodies such as VETASSESS, Engineers Australia, ACS, or AHPRA.",
      tip: "Never laminate Indian degree certificates or marksheets—MEA Apostille requires an unlaminated original surface.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Regional-Language Birth/Marriage Certificates Without Certified English Translation",
          howWePrevent: "We prepare crisp certified English translations (or advise NAATI where requested inside Australia) alongside MEA Apostille.",
        },
        {
          reason: "Name Variations Between Academic Transcripts and Passport",
          howWePrevent: "We check spelling consistency across Degree, Marksheets, and Passport upfront before apostilling.",
        },
        {
          reason: "Laminated Originals Rejected at MEA Counter",
          howWePrevent: "Safe thermal delamination at our New Delhi desk protects your original paper and ink.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Plus authorized MEA center fee (~₹84–₹90/doc). Accepted across all Australian states & territories (NSW, VIC, QLD, WA, SA).",
        },
        {
          stage: "VETASSESS Offshore Full Skills Assessment (Where Applicable)",
          officialFee: "AUD $1,146 (Standard) · +AUD $863 (Priority Processing)",
          note: "Paid directly online to vetassess.com.au—separate from Indian MEA Apostille.",
        },
      ],
      serviceChargeNote:
        "All-inclusive quote detailing MEA ₹50 fee, SDM/HRD authentication, and insured door-to-door courier shared upfront.",
      indianTimeline: "Indian process (Notary + SDM + MEA Apostille): 2–4 working days · State HRD (if requested): 2–4 weeks.",
      destinationTimeline: "No Australian High Commission stamping required—immediately valid for Home Affairs & skills bodies.",
    },
    embassyInfo: {
      embassyName: "Australian High Commission in India (No Consular Stamp Needed for Apostille)",
      location: "1/50G, Shantipath, Chanakyapuri, New Delhi",
      localRule: "Full 1961 Hague Apostille partner—MEA QR Apostille sticker is directly accepted by Department of Home Affairs & Australian authorities.",
      translationLang: "English (Certified English Translation / NAATI where specified for non-English Indian civil records)",
    },
    recentActivity: {
      documentType: "Engineering Degree, Birth & Marriage Certificate",
      visaType: "Australia Skilled Migration (Subclass 189 / 482) & Subclass 500 Student Visa",
      routeSummary: "Notary → Delhi SDM → MEA Hague Apostille Sticker",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Australia",
      quote:
        "Every certificate you send represents years of sacrifice and ambition. We guard your originals from pickup to delivery so your Australian journey starts with peace of mind.",
    },
  },

  austria: {
    warning: {
      tone: "teal",
      badge: "Austria Accepts MEA Apostille (Unlike Germany — No Embassy Needed)",
      heading: "Austria Accepts Indian MEA Apostille — Translate via Gerichtsdolmetscher AFTER Apostille",
      text: "Unlike Germany, Austria has NO bilateral objection to India's Hague Apostille membership. An Indian MEA Apostille sticker is legally sufficient for Austrian universities, MA 35, and Red-White-Red Card offices—NO Austrian Embassy attestation is required. Always get your Court-Certified German Translation (Gerichtsdolmetscher) AFTER the MEA Apostille is applied.",
      tip: "Austrian authorities require Indian PCCs issued within 6 months and may request freshly issued Birth/Marriage certificates—verify dates on WhatsApp first.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Translating into German BEFORE Applying the MEA Apostille",
          howWePrevent: "We strictly complete State HRD/SDM + MEA Apostille first so your German translation covers the Apostille seal too.",
        },
        {
          reason: "Expired PCC (>6 Months Old) or Very Old Civil Certificates",
          howWePrevent: "We verify issue dates on your PCC, Birth, and Marriage certificates upfront before apostilling.",
        },
        {
          reason: "Skipping State HRD When an Austrian Public University Demands It",
          howWePrevent: "We review your Austrian university admission letter to confirm whether State HRD or SDM is required before MEA Apostille.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Legally sufficient for Austrian authorities—zero Austrian Embassy legalization fee.",
        },
        {
          stage: "Court-Certified German Translation (Gerichtsdolmetscher)",
          officialFee: "Per-page sworn German translation rate",
          note: "Completed strictly after MEA Apostille sticker placement.",
        },
      ],
      serviceChargeNote:
        "Full clarity before starting: State HRD/SDM verification, MEA ₹50 Apostille, German translation, and tracked courier itemized upfront.",
      indianTimeline: "SDM + MEA Apostille: 2–4 working days · State HRD + MEA Apostille (for Austrian universities): 2–4 weeks.",
      destinationTimeline: "No Austrian Embassy legalization needed—ready for Austrian residence permit (Aufenthaltsbewilligung) & Nostrifizierung.",
    },
    embassyInfo: {
      embassyName: "Embassy of Austria in New Delhi (No Embassy Attestation Needed for Apostille)",
      location: "EP-13, Chandragupta Marg, Chanakyapuri, New Delhi (Visa/RP via VFS Global Austria)",
      localRule: "Full Hague Apostille partner with India—MEA Apostille is accepted directly (unlike Germany). Court-certified German translation (Gerichtsdolmetscher) required after Apostille.",
      translationLang: "German (Court-Certified Translator — Gerichtsdolmetscher, completed AFTER MEA Apostille)",
    },
    recentActivity: {
      documentType: "Master's Degree, Transcripts & Fresh RPO PCC",
      visaType: "Austria Student Residence Permit & Red-White-Red Card",
      routeSummary: "State HRD / SDM → MEA Hague Apostille → Court-Certified German Translation",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Austria & Europe",
      quote:
        "You’ve worked hard for this degree. Don't let a wrong translation order or expired PCC stall your dream of studying or working in Austria. We've got your back.",
    },
  },

  china: {
    warning: {
      tone: "amber",
      badge: "Official HCCH Article 12 Objection • Mainland China",
      heading: "Important Notice: India Objected to China's Apostille — Embassy Legalization Mandatory",
      text: "Although China acceded to the Hague Apostille Convention in November 2023, the Government of India lodged an official Article 12 objection. Therefore, an Indian MEA Apostille is NOT accepted in Mainland China. All Indian documents must follow MEA Normal Attestation + Chinese Embassy Legalization in New Delhi via CVASC. (Only Hong Kong & Macao SAR accept Apostille.)",
      tip: "Never apply an MEA Apostille sticker for Mainland China (Beijing, Shanghai, Shenzhen, Guangzhou)—it will be rejected by Chinese authorities.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Applying an MEA Apostille Sticker Instead of MEA Normal Attestation",
          howWePrevent: "Because of India's Art. 12 objection, we strictly submit Mainland China files for MEA Normal Attestation + Chinese Embassy Legalization.",
        },
        {
          reason: "Submitting Unverified Copies or Missing CVASC Application Particulars",
          howWePrevent: "Our New Delhi desk prepares complete original dossiers formatted to Chinese Visa Application Service Centre (CVASC) rules.",
        },
        {
          reason: "Expired PCC (>6 Months) for China Z-Visa Work Permit",
          howWePrevent: "We check your RPO PCC validity window upfront so your Embassy stamp stays valid through Z-Visa issuance.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Normal Attestation",
          officialFee: "₹0 (Gratis — MEA Normal Attestation statutory fee)",
          note: "Normal ink attestation (NOT Apostille); authorized MEA outsourcing center fee ~₹84–₹90/doc + ~₹3/page scan applies.",
        },
        {
          stage: "Chinese Embassy Legalization via CVASC (New Delhi)",
          officialFee:
            "Civil: ₹4,092 (₹1,600 Embassy + ₹2,492 CVASC) · Commercial: ₹8,071 (₹3,200 Embassy + ₹4,871 CVASC)",
          note: "Published New Delhi CVASC schedule (Express +₹1,800 where available). No extra MOFA stamp required in China.",
        },
      ],
      serviceChargeNote:
        "Itemized quote separating Indian State/SDM/Chamber, MEA Normal Attestation, Chinese Embassy/CVASC fees, and our New Delhi desk handling.",
      indianTimeline: "Indian process (SDM/HRD/Chamber + MEA Normal + Chinese Embassy via CVASC): 8–14 working days (SDM) or 3–5 weeks (State HRD).",
      destinationTimeline: "No extra MOFA stamp required in China—ready for Z-Visa, work permit, or business registration.",
    },
    embassyInfo: {
      embassyName: "Embassy of the People's Republic of China in India (via CVASC New Delhi)",
      location: "50-D, Shantipath, Chanakyapuri, New Delhi (Submissions processed via CVASC, Connaught Place / Shivaji Stadium)",
      localRule: "India HCCH Art. 12 objection active—MEA Normal Attestation + Chinese Embassy Legalization mandatory for Mainland China (Hong Kong/Macao SAR accept Apostille).",
      translationLang: "Mandarin Chinese / English (Mandarin translation required for certain local Chinese courts, PSB & commercial filings)",
    },
    recentActivity: {
      documentType: "Degree Certificate & Police Clearance Certificate (PCC)",
      visaType: "China Z-Visa Work Permit",
      routeSummary: "Notary → Delhi SDM → MEA Normal Attestation → Chinese Embassy Legalization (CVASC)",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • China",
      quote:
        "Complex bilateral rules shouldn't cost you a hard-earned international offer. We navigate every New Delhi embassy counter transparently so your documents arrive compliant.",
    },
  },

  qatar: {
    warning: {
      tone: "amber",
      badge: "Qatar Non-Hague Legal Rule • Mandatory 3-Document Academic Set",
      heading: "Qatar Does NOT Accept Apostille — Degree + Marksheets + Regular Bonafide Required Together",
      text: "Qatar is not a member of the Hague Apostille Convention. All Indian documents require full legalization: Educational Degrees (Issuing-State HRD strictly mandatory — Delhi SDM is rejected by Embassy of Qatar) → MEA Normal Attestation → Embassy of Qatar (New Delhi) → Qatar MOFA (Doha / Tawtheeq); Personal (Notary + State Home / SDM; Direct MEA for RPO PCC) → MEA Normal → Qatar Embassy → Qatar MOFA; Commercial (Chamber of Commerce) → MEA Normal → Qatar Embassy → Qatar MOFA. For degrees, Qatar Embassy strictly mandates the complete 3-document set: Original Degree + Consolidated/Final Marksheets + Regular Full-Time Bonafide Letter.",
      tip: "Missing the University Bonafide letter or consolidated marksheets is the #1 reason Qatar degree attestation gets rejected at the New Delhi Embassy counter—check all 3 originals with us first.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Submitting Degree Without Original Marksheets & Regular-Mode Bonafide Letter",
          howWePrevent: "We verify your complete 3-document Qatar academic packet (Degree + Marksheet + Regular Bonafide) before submission.",
        },
        {
          reason: "Distance / Correspondence Degrees (Not Accepted by Qatar Embassy)",
          howWePrevent: "We check your Bonafide wording and university mode upfront so you don't pay fees on ineligible degrees.",
        },
        {
          reason: "Applying an MEA Apostille Sticker Instead of MEA Normal Attestation",
          howWePrevent: "We route every Qatar file through MEA Normal Attestation + Qatar Embassy New Delhi + Qatar MOFA.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Normal Attestation",
          officialFee: "₹0 (Gratis — MEA Normal Attestation statutory fee)",
          note: "Authorized MEA outsourcing center fee (~₹84–₹90/doc + ~₹3/page scan) applies to each document in the set.",
        },
        {
          stage: "Embassy of the State of Qatar (New Delhi) & Qatar MOFA (Doha)",
          officialFee: "Official Qatar Embassy consular stamp fee + QAR 100–150 Qatar MOFA fee per document",
          note: "Commercial invoices carry value-based consular & MOFA fee slabs (mofa.gov.qa).",
        },
      ],
      serviceChargeNote:
        "Clear, honest quotation listing official MEA, Qatar Embassy, and optional Doha MOFA fees separately from our handling fee.",
      indianTimeline: "Indian process: Personal/SDM + MEA Normal + Qatar Embassy (7–12 working days) · Degrees/State HRD + MEA Normal + Qatar Embassy (3–5 weeks).",
      destinationTimeline: "Qatar MOFA attestation in Doha: 3–5 working days.",
    },
    embassyInfo: {
      embassyName: "Embassy of the State of Qatar",
      location: "EP-31A, Chandragupta Marg, Chanakyapuri, New Delhi",
      localRule: "Non-Hague country—mandatory 3-document academic set (Degree + Marksheets + Regular Bonafide) strictly via Issuing-State HRD (no Delhi SDM) → MEA Normal → Qatar Embassy → Qatar MOFA.",
      translationLang: "Arabic (often required for Doha courts, Legal POAs & specific Qatari ministry submissions)",
    },
    recentActivity: {
      documentType: "3-Document Engineering Set (Degree + Marksheet + Bonafide)",
      visaType: "Qatar Work Visa (QID & UPDA/MMUP Registration)",
      routeSummary: "Issuing-State HRD (Mandatory) → MEA Normal → Qatar Embassy (New Delhi) → Qatar MOFA",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Qatar & Gulf",
      quote:
        "This isn't just a piece of paper. It’s your ticket to a better future for your family. We handle your original documents with the care they deserve.",
    },
  },

  kuwait: {
    warning: {
      tone: "amber",
      badge: "Kuwait Non-Hague Legal Rule • State HRD + PAM / KSE Compliance",
      heading: "Kuwait Does NOT Accept Apostille — MEA + Kuwait Embassy + Kuwait MOFA Required",
      text: "Kuwait is not a signatory to the Hague Apostille Convention. Indian documents must follow strict sequential legalization: Educational Degrees → Issuing-State HRD (strictly mandatory for Kuwait Embassy & KSE — Delhi SDM is not accepted for degrees) → MEA Normal → Kuwait Embassy (New Delhi) → Kuwait MOFA; RPO/PSK PCC → Direct MEA Normal (no SDM needed) → Kuwait Embassy → Kuwait MOFA; Personal (Birth/Marriage) → Notary + State Home / SDM → MEA Normal → Kuwait Embassy → Kuwait MOFA; Commercial → Chamber of Commerce → MEA Normal → Kuwait Embassy → Kuwait MOFA.",
      tip: "For Kuwait Visa 18 employment stamping, get your RPO Police Clearance Certificate (PCC) attested directly through MEA + Kuwait Embassy immediately after issuance so it never expires before visa stamping.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Applying an MEA Apostille Sticker Instead of MEA Normal Attestation",
          howWePrevent: "We strictly process Kuwait documents through the Non-Hague MEA Normal + Kuwait Embassy New Delhi + Kuwait MOFA chain.",
        },
        {
          reason: "Expired PCC or State Police PCC Instead of Passport Office (RPO) PCC",
          howWePrevent: "We verify your PCC was issued by the Indian Passport Office (RPO/PSK) so it goes directly to MEA Normal without SDM delay.",
        },
        {
          reason: "Missing State HRD for Engineers Applying for KSE (Kuwait Society of Engineers)",
          howWePrevent: "We confirm your Kuwait job designation and NBA/KSE rules upfront—routing engineers strictly via State HRD.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Normal Attestation",
          officialFee: "₹0 (Gratis — MEA Normal Attestation statutory fee)",
          note: "Normal Attestation required before Kuwait Embassy submission; authorized MEA center fee (~₹84–₹90/doc) applies.",
        },
        {
          stage: "Embassy of the State of Kuwait (New Delhi) & Kuwait MOFA",
          officialFee: "Official Kuwait Embassy consular fee + KWD 5–20 Kuwait MOFA fee (by document category)",
          note: "Confirmed upfront in INR before document dispatch (mofa.gov.kw).",
        },
      ],
      serviceChargeNote:
        "Transparent breakdown of MEA, Kuwait Embassy, Kuwait MOFA, Arabic translation (where required), and our New Delhi coordination charges.",
      indianTimeline: "Indian process (RPO/SDM/HRD + MEA Normal + Kuwait Embassy New Delhi): 7–12 working days (SDM/RPO) or 3–5 weeks (State HRD).",
      destinationTimeline: "Kuwait MOFA ratification in Kuwait: 3–5 working days.",
    },
    embassyInfo: {
      embassyName: "Embassy of the State of Kuwait",
      location: "5-A, Shantipath, Chanakyapuri, New Delhi",
      localRule: "Non-Hague destination—requires mandatory Issuing-State HRD for degrees (no Delhi SDM), State Home/SDM for personal certificates (Direct MEA for RPO PCC), or Chamber for commercial → MEA Normal → Kuwait Embassy (New Delhi) → Kuwait MOFA.",
      translationLang: "Arabic (required for POAs/Tawkeel, legal affidavits & select Kuwaiti ministry / Civil ID filings)",
    },
    recentActivity: {
      documentType: "RPO Police Clearance Certificate (PCC) & Marriage Certificate",
      visaType: "Kuwait Visa 18 Work Permit & Visa 22 Family Residency",
      routeSummary: "RPO PCC (Direct) / State Home or SDM → MEA Normal → Kuwait Embassy (New Delhi) → Kuwait MOFA",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Kuwait & Gulf",
      quote:
        "This isn't just a piece of paper. It’s your ticket to a better future for your family. We handle your original documents with the care they deserve.",
    },
  },

  oman: {
    warning: {
      tone: "teal",
      badge: "Oman Hague Apostille Member • Commercial / Customs Embassy Exception",
      heading: "Oman Accepts MEA Apostille for Personal & Degrees — Commercial Papers Require Embassy",
      text: "The Sultanate of Oman is an active 1961 Hague Apostille partner with India for Personal and Educational documents (Notary + State HRD / SDM / Home Dept → MEA Hague Apostille; no Omani Embassy stamp needed). HOWEVER, under Article 1(3) / Oman's declaration, Commercial & Customs documents (Commercial Invoices, Certificates of Origin, shipping/trade papers) are EXCLUDED from Apostille and MUST follow traditional legalization: Chamber of Commerce → MEA Normal Attestation → Embassy of Oman (New Delhi) → Oman MOFA.",
      tip: "Healthcare professionals (OMSB / DataFlow) should confirm State HRD before MEA Apostille, while exporters must always route commercial invoices via Chamber → MEA Normal → Omani Embassy.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Applying an MEA Apostille on Commercial / Customs Invoices & Certificates of Origin",
          howWePrevent: "We strictly route Oman commercial/customs papers through Chamber of Commerce → MEA Normal → Embassy of Oman (New Delhi) → Oman MOFA.",
        },
        {
          reason: "Paying Unnecessarily for Omani Embassy Attestation on Personal/Educational Degrees",
          howWePrevent: "We save you time and embassy fees by routing eligible degrees, birth, and marriage certificates via direct MEA Hague Apostille.",
        },
        {
          reason: "Laminated Original Certificates",
          howWePrevent: "Our Delhi desk safely removes lamination thermally before SDM/HRD and MEA Apostille stamping.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Personal & Educational — MEA India Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Plus authorized MEA center fee (~₹84–₹90/doc). Eliminates routine Omani Embassy legalization for degrees & civil records.",
        },
        {
          stage: "Commercial / Customs — MEA Normal + Embassy of Oman (New Delhi)",
          officialFee: "MEA Normal ₹0 (+ ~₹84–₹90 agency fee) + Official Oman Embassy Commercial Fee",
          note: "Mandatory for Commercial Invoices, Certificates of Origin & trade documents after Chamber of Commerce endorsement.",
        },
      ],
      serviceChargeNote:
        "All-inclusive quote detailing MEA ₹50 Apostille (personal/educational) or Chamber + MEA Normal + Oman Embassy fees (commercial) shared upfront.",
      indianTimeline: "Personal/Educational (SDM + MEA Apostille): 2–4 working days · State HRD: 2–4 weeks · Commercial (Chamber + MEA Normal + Oman Embassy): 7–10 working days.",
      destinationTimeline: "Personal/Educational: Ready immediately via MEA QR Apostille · Commercial: Oman MOFA endorsement inside Muscat (where requested).",
    },
    embassyInfo: {
      embassyName: "Embassy of the Sultanate of Oman",
      location: "EP-10 & 11, Chandragupta Marg, Chanakyapuri, New Delhi",
      localRule: "Personal & Educational: Active Hague Apostille (State HRD/SDM → MEA Apostille; no Embassy stamp needed). Commercial & Customs: Chamber of Commerce → MEA Normal → Oman Embassy → Oman MOFA.",
      translationLang: "Arabic (optional for English degrees; required for Omani court POAs & specific ministry filings)",
    },
    recentActivity: {
      documentType: "Degree Certificate & Marriage Certificate",
      visaType: "Oman Employment & Family Joining Visa (Muscat)",
      routeSummary: "Personal/Edu: State HRD / SDM → MEA Apostille · Commercial: Chamber → MEA Normal → Oman Embassy → MOFA",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Oman & Gulf",
      quote:
        "This isn't just a piece of paper. It’s your ticket to a better future for your family. We handle your original documents with the care they deserve.",
    },
  },

  netherlands: {
    warning: {
      tone: "teal",
      badge: "Netherlands IND / Gemeente BRP & Nuffic Advisory",
      heading: "MEA Apostille Mandatory for Dutch BRP Registration — Check Municipal Birth Freshness",
      text: "The Netherlands accepts Indian MEA Hague Apostille stickers directly (no Dutch Embassy legalization needed). Dutch municipalities (Gemeente BRP) and IND strictly examine Birth, Marriage, and Single Status certificates for exact passport name match and clear municipal registrar seals; skilled migrants may also use Nuffic/IDW evaluation.",
      tip: "Dutch Gemeente clerks frequently ask for a fresh municipal Birth Certificate if yours is handwritten or older—send us a scan on WhatsApp before apostilling.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Handwritten or Unclear Old Indian Birth Certificate Rejected by Dutch Gemeente (BRP)",
          howWePrevent: "We inspect your Birth Certificate clarity & registrar format upfront before paying for Apostille.",
        },
        {
          reason: "Initials Instead of Full Expanded Names on Civil Certificates vs. Indian Passport",
          howWePrevent: "We catch name/surname mismatches early and guide proper supporting affidavits before departure.",
        },
        {
          reason: "Non-English Civil Certificates Without Certified English/Dutch Translation",
          howWePrevent: "We arrange certified translation paired cleanly with your MEA Apostille sticker.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Plus authorized MEA center fee (~₹84–₹90/doc). Accepted directly by IND & Dutch Gemeenten (2005 HCCH objection withdrawn Sept 16, 2008).",
        },
        {
          stage: "Nuffic / IDW Credential Evaluation (Where Required)",
          officialFee: "€148.83 (incl. VAT, paid directly to idw.nl)",
          note: "Optional Dutch credential valuation for regulated/skilled roles.",
        },
      ],
      serviceChargeNote:
        "Clear itemized pricing separating MEA ₹50 statutory stamp, SDM/State pre-authentication, and insured delivery.",
      indianTimeline: "Indian process (Notary + Delhi SDM + MEA Apostille): 2–4 working days · State HRD (if requested): 2–4 weeks.",
      destinationTimeline: "No Dutch Embassy stamping needed—immediately valid across Amsterdam, Eindhoven, Rotterdam & The Hague.",
    },
    embassyInfo: {
      embassyName: "Embassy of the Kingdom of the Netherlands (No Embassy Legalization Needed for Apostille)",
      location: "6/50-F, Shantipath, Chanakyapuri, New Delhi",
      localRule: "Full 1961 Hague Apostille member—MEA QR Apostille sticker is accepted directly by IND & all Dutch municipalities (BRP).",
      translationLang: "English or Dutch (English certificates are widely accepted by Dutch IND/Gemeente; regional Indian docs require certified English/Dutch translation)",
    },
    recentActivity: {
      documentType: "Birth Certificate, Marriage Certificate & Single Status Affidavit",
      visaType: "Netherlands Highly Skilled Migrant (Kennismigrant) & BRP Registration",
      routeSummary: "Notary → Delhi SDM → MEA Hague Apostille Sticker",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Netherlands & Europe",
      quote:
        "You’ve worked hard for this international career. Don't let an unverified birth record or apostille delay stall your Dutch BRP registration. We've got your back.",
    },
  },

  spain: {
    warning: {
      tone: "teal",
      badge: "Spain Extranjería & Traductor Jurado Requirement",
      heading: "MEA Apostille Mandatory — Translate via Spanish Sworn Translator (Traductor Jurado)",
      text: "Spain accepts Indian MEA Hague Apostille stickers directly. For Spanish Student Visas, Digital Nomad Visas, and Extranjería residency, your Indian PCC, Birth, Marriage, and Degree certificates must receive an MEA Apostille FIRST, followed by translation into Spanish by a MAEC-authorized Traductor-Intérprete Jurado.",
      tip: "Spanish Consulates strictly enforce a 3-month validity window on Indian PCCs—coordinate your RPO PCC and Apostille close to your BLS Spain appointment.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Indian PCC Older Than 90 Days at BLS Spain Submission",
          howWePrevent: "We time your SDM/RPO + MEA Apostille fast-track (2–4 working days) so your PCC stays well within the 90-day window.",
        },
        {
          reason: "Standard Translation Instead of MAEC Sworn Translation (Traductor Jurado)",
          howWePrevent: "We advise exact Traductor-Intérprete Jurado compliance after MEA Apostille placement.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Direct Hague Apostille accepted by Spanish Consulates & Oficina de Extranjería.",
        },
      ],
      serviceChargeNote:
        "Transparent itemized pricing for SDM/HRD, MEA ₹50 Apostille, Spanish sworn translation coordination, and tracked courier.",
      indianTimeline: "Indian process (Notary + SDM + MEA Apostille): 2–4 working days · With Spanish translation: 4–7 working days.",
      destinationTimeline: "No Spanish Embassy legalization needed—ready for BLS Spain & Extranjería submission.",
    },
    embassyInfo: {
      embassyName: "Embassy of Spain in New Delhi (Consular Submissions via BLS International)",
      location: "12, Prithviraj Road, New Delhi",
      localRule: "Hague Apostille member—MEA Apostille mandatory on PCC, Birth, Marriage & Degrees before MAEC Sworn Spanish Translation.",
      translationLang: "Spanish (Sworn Translator — Traductor-Intérprete Jurado authorized by Spanish MAEC)",
    },
    recentActivity: {
      documentType: "RPO Police Clearance Certificate (PCC) & Degree Certificate",
      visaType: "Spain Student Visa & Digital Nomad Visa",
      routeSummary: "RPO PCC (Direct MEA) / Degree (SDM or HRD → MEA) → MEA Hague Apostille → Sworn Spanish Translation",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Spain & Europe",
      quote:
        "You’ve worked hard for this dream in Spain. Don't let an expired PCC or wrong translation stamp delay your BLS appointment. We've got your back.",
    },
  },

  portugal: {
    warning: {
      tone: "teal",
      badge: "Portugal AIMA / D7 / Job Seeker & PCC Validity Note",
      heading: "MEA Apostille Mandatory — Time Your Indian PCC Within 90 Days for VFS Portugal",
      text: "Portugal accepts Indian MEA Hague Apostille stickers directly with no Portuguese Embassy legalization needed. Official Regional Passport Office (RPO/PSK) PCCs go directly to MEA for Apostille (no Notary/SDM required), while Birth, Marriage, and Degree certificates follow Notary + SDM / State HRD → MEA Hague Apostille.",
      tip: "Portugal consulates strictly enforce 90-day freshness on Indian Police Clearance Certificates—use our 2–3 working day Delhi fast-track once your RPO PCC is issued.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Submitting State Police PCC Instead of Passport Office (RPO) PCC",
          howWePrevent: "We confirm you hold an official Regional Passport Office (PSK/RPO) PCC so it goes directly to MEA Apostille without SDM delay.",
        },
        {
          reason: "Expired PCC (>90 Days Old) at VFS Portugal Counter",
          howWePrevent: "Fast 2–3 working day MEA Apostille turnaround protects your visa appointment date.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Valid directly for VFS Portugal, Embassy of Portugal & AIMA.",
        },
      ],
      serviceChargeNote:
        "All charges—MEA ₹50 stamp, SDM pre-authentication (for civil/degrees), optional Portuguese translation, and return courier—quoted clearly upfront.",
      indianTimeline: "Indian process (Direct MEA for RPO PCC / SDM + MEA for Civil & Degrees): 2–4 working days.",
      destinationTimeline: "No Portuguese Embassy attestation needed—valid immediately in Lisbon, Porto & across Portugal.",
    },
    embassyInfo: {
      embassyName: "Embassy of Portugal in New Delhi (Consulate General in Goa)",
      location: "No. 4, Panchsheel Marg, Chanakyapuri, New Delhi (Visas via VFS Global Portugal)",
      localRule: "Full 1961 Hague Apostille member—Indian MEA Apostille is accepted directly; RPO PCC goes directly to MEA (no SDM) and must normally be under 90 days old.",
      translationLang: "Portuguese (Certified Portuguese Translation required for AIMA civil registrations & Portuguese conservatórias)",
    },
    recentActivity: {
      documentType: "RPO Police Clearance Certificate (PCC) & Birth Certificate",
      visaType: "Portugal Work Visa / Job Seeker Visa",
      routeSummary: "RPO PCC (Direct MEA) / Birth Cert (Notary → SDM → MEA) → MEA Hague Apostille",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Portugal & Europe",
      quote:
        "You’ve worked hard for this opportunity in Europe. Don't let an expiring PCC or paperwork confusion cost you your VFS slot. We've got your back.",
    },
  },

  poland: {
    warning: {
      tone: "teal",
      badge: "Poland NAWA & University Admission Advisory",
      heading: "MEA Apostille Accepted in Poland — Check State HRD & NAWA Recognition Rules",
      text: "Poland accepts Indian MEA Hague Apostille stickers directly with no Polish Embassy legalization required. For Polish university admissions and NAWA recognition statements, check whether your target Polish university requests State HRD verification prior to MEA Apostille.",
      tip: "Polish Voivodeship offices require sworn Polish translations (Tłumacz Przysięgły) for Birth and Marriage certificates submitted inside Poland.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Submitting SDM When a Polish University Explicitly Demands State HRD + MEA",
          howWePrevent: "We check your Polish university's conditional offer letter before selecting State HRD vs. SDM.",
        },
        {
          reason: "Laminated 10th/12th Marksheets or Original Degree Certificates",
          howWePrevent: "We safely thermally de-laminate certificates at our New Delhi desk before MEA Apostille.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Accepted directly by Polish universities, NAWA & VFS Poland.",
        },
      ],
      serviceChargeNote:
        "Transparent itemized quote for State HRD/SDM, MEA ₹50 Apostille, and pan-India insured courier.",
      indianTimeline: "SDM + MEA Apostille: 2–4 working days · State HRD + MEA Apostille: 2–4 weeks.",
      destinationTimeline: "No Polish Embassy legalization needed—valid immediately across Warsaw, Kraków, Wrocław & Gdańsk.",
    },
    embassyInfo: {
      embassyName: "Embassy of the Republic of Poland in New Delhi",
      location: "50-M, Shantipath, Chanakyapuri, New Delhi",
      localRule: "Full 1961 Hague Apostille partner—MEA Apostille is accepted directly; check NAWA / State HRD criteria for higher education.",
      translationLang: "Polish (Sworn Polish Translator — Tłumacz Przysięgły for civil filings in Poland)",
    },
    recentActivity: {
      documentType: "12th Marksheet, Bachelor's Degree & Transcripts",
      visaType: "Poland Student Visa & Work Permit",
      routeSummary: "State HRD / SDM → MEA Hague Apostille Sticker",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Poland & Europe",
      quote:
        "You’ve worked hard for this degree. Don't let lamination or wrong pre-authentication slow down your Polish university admission. We've got your back.",
    },
  },

  ireland: {
    warning: {
      tone: "teal",
      badge: "Ireland Hague Apostille & NMBI / NARIC Note",
      heading: "MEA Apostille Accepted in Ireland — Check NMBI / NARIC Equivalence Requirements",
      text: "Ireland accepts Indian MEA Hague Apostille stickers directly—no Embassy of Ireland legalization is required. Indian nurses (NMBI), healthcare professionals, and Critical Skills Employment Permit applicants rely on crisp MEA Apostille on civil & academic records alongside NMBI / NARIC Ireland credential checks.",
      tip: "Ensure your Birth and Marriage certificates are in English (or accompanied by a certified English translation) before Apostille.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Regional-Language Civil Certificates Without Certified English Translation",
          howWePrevent: "We prepare certified English translations paired with MEA Apostille for Irish immigration & Stamp 4.",
        },
        {
          reason: "Name Mismatch Between Marriage Certificate and Indian Passports",
          howWePrevent: "Our pre-submission WhatsApp scan check catches spelling differences before submission.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Plus authorized MEA center fee (~₹84–₹90/doc). Accepted directly by Irish immigration (ISD), employers & universities.",
        },
        {
          stage: "QQI NARIC Ireland Comparability Statement",
          officialFee: "€0 (No statutory fee — official online database & comparability statement via qqi.ie)",
          note: "Official zero-fee comparability service provided by Quality and Qualifications Ireland.",
        },
      ],
      serviceChargeNote:
        "Transparent upfront breakdown covering MEA ₹50 stamp, SDM/HRD authentication, and tracked return delivery.",
      indianTimeline: "Indian process (Notary + SDM + MEA Apostille): 2–4 working days · State HRD: 2–4 weeks.",
      destinationTimeline: "No Irish Embassy stamping needed—immediately valid across Dublin, Cork, Galway & Limerick.",
    },
    embassyInfo: {
      embassyName: "Embassy of Ireland in India (No Consular Legalization Needed for Apostille)",
      location: "C-17, Malcha Marg, Chanakyapuri, New Delhi",
      localRule: "Full 1961 Hague Apostille partner—Indian MEA QR Apostille is directly valid without Embassy attestation.",
      translationLang: "English (Certified English Translation for any non-English Indian civil certificates)",
    },
    recentActivity: {
      documentType: "Nursing Degree & Marriage Certificate",
      visaType: "Ireland Critical Skills / NMBI & Spouse Join Family Visa",
      routeSummary: "Notary → Delhi SDM → MEA Hague Apostille Sticker",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Ireland & Europe",
      quote:
        "Every certificate tells the story of your years of hard work. We keep your originals 100% tracked and protected so you arrive in Ireland stress-free.",
    },
  },

  "new-zealand": {
    warning: {
      tone: "teal",
      badge: "New Zealand Hague Apostille & NZQA IQA Note",
      heading: "MEA Apostille Accepted in New Zealand — Align Non-Exempt Degrees With NZQA IQA",
      text: "New Zealand accepts Indian MEA Hague Apostille stickers directly with no High Commission stamping required. Skilled migrants applying to Immigration New Zealand (INZ) may also need an NZQA International Qualification Assessment (IQA) if their university is not on New Zealand's List of Qualifications Exempt from Assessment (LQEA).",
      tip: "Share your Indian university and visa subclass on WhatsApp for a pre-submission audit of which originals need MEA Apostille.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Regional-Language Birth/Marriage Certificates Without Certified English Translation",
          howWePrevent: "We provide INZ-compliant certified English translations alongside MEA Apostille.",
        },
        {
          reason: "Laminated Original Degrees or Civil Records",
          howWePrevent: "We safely thermally de-laminate certificates at our Delhi desk before MEA submission.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Plus authorized MEA center fee (~₹84–₹90/doc). Accepted directly by Immigration New Zealand (INZ) & NZ universities.",
        },
        {
          stage: "NZQA International Qualification Assessment (IQA — 2026 Schedule)",
          officialFee: "NZD $445 (Standard) · NZD $610 (Skill Shortage) · NZD $746 (Teaching)",
          note: "Paid directly online to nzqa.govt.nz only if your qualification is not LQEA-exempt.",
        },
      ],
      serviceChargeNote:
        "Clear upfront quote detailing MEA ₹50 stamp, SDM/HRD authentication, and insured delivery.",
      indianTimeline: "Indian process (Notary + SDM + MEA Apostille): 2–4 working days.",
      destinationTimeline: "No New Zealand High Commission stamping required—valid immediately across Auckland, Wellington & Christchurch.",
    },
    embassyInfo: {
      embassyName: "New Zealand High Commission in India (No Consular Stamp Needed for Apostille)",
      location: "Sir Edmund Hillary Marg, Chanakyapuri, New Delhi",
      localRule: "Full 1961 Hague Apostille member—MEA Apostille is valid directly; check NZQA IQA for non-exempt degrees.",
      translationLang: "English (Certified English Translation required for non-English Indian civil records)",
    },
    recentActivity: {
      documentType: "Degree Certificate & Marriage Certificate",
      visaType: "New Zealand Accredited Employer Work Visa (AEWV) & Partner Visa",
      routeSummary: "Notary → Delhi SDM → MEA Hague Apostille Sticker",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • New Zealand",
      quote:
        "Your originals carry your family's future across the world. We handle every certificate with CCTV unboxing, protective sleeves, and honest guidance.",
    },
  },

  bahrain: {
    warning: {
      tone: "teal",
      badge: "Bahrain Hague Apostille Member • Direct MEA Route",
      heading: "Bahrain Accepts Indian MEA Hague Apostille — Faster Than Non-Hague GCC Routes",
      text: "The Kingdom of Bahrain is an active contracting state to the 1961 Hague Apostille Convention with India. Indian educational degrees, marriage certificates, and birth certificates bearing an MEA Hague Apostille sticker are accepted directly by Bahrain LMRA and ministries without routine Embassy legalization. For commercial trade documents (invoices/COO/corporate POAs), verify whether the Bahraini bank or ministry accepts Apostille or requests traditional Chamber → MEA Normal → Bahrain Embassy legalization.",
      tip: "Healthcare professionals (NHRA) should confirm DataFlow / State HRD requirements before apostilling degrees.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Laminated Original Degree or Civil Certificate",
          howWePrevent: "We inspect scans first and perform safe thermal delamination before MEA Apostille.",
        },
        {
          reason: "Missing Certified Arabic Translation for Bahraini Courts / Legal Filings",
          howWePrevent: "We coordinate certified English-to-Arabic translation whenever requested by Bahraini ministries.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Accepted directly in Manama & across Bahrain for personal/educational records without routine Embassy fees.",
        },
      ],
      serviceChargeNote:
        "Transparent itemized quote covering MEA ₹50 stamp, SDM/HRD authentication, and tracked courier.",
      indianTimeline: "Indian process (Notary + SDM + MEA Apostille): 2–4 working days · State HRD: 2–4 weeks.",
      destinationTimeline: "No Bahrain Embassy stamping required for Hague Apostille—valid immediately for LMRA & family residency.",
    },
    embassyInfo: {
      embassyName: "Embassy of the Kingdom of Bahrain (No Routine Embassy Stamp Needed for Apostille)",
      location: "14, Kautilya Marg, Chanakyapuri, New Delhi – 110021",
      localRule: "Active 1961 Hague Apostille partner with India—MEA QR Apostille sticker replaces routine Embassy attestation for personal/educational records (confirm commercial/customs requests upfront).",
      translationLang: "Arabic (required for Bahraini court POAs & select ministry filings; English accepted for most LMRA work visas)",
    },
    recentActivity: {
      documentType: "Degree Certificate & Marriage Certificate",
      visaType: "Bahrain LMRA Work Permit & Family Residence Visa",
      routeSummary: "Notary → Delhi SDM / State HRD → MEA Hague Apostille Sticker",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Bahrain & Gulf",
      quote:
        "This isn't just a piece of paper. It’s your ticket to a better future for your family. We handle your original documents with the care they deserve.",
    },
  },

  israel: {
    warning: {
      tone: "teal",
      badge: "Israel Hague Apostille & B/1 Work Visa Compliance",
      heading: "Israel Accepts Indian MEA Hague Apostille — Fresh RPO PCC Goes Direct to MEA",
      text: "Israel and India are both Hague Apostille Convention members, so Indian PCCs, birth certificates, marriage certificates, and degrees require an MEA Hague Apostille sticker (no Israeli Embassy legalization needed). Official Regional Passport Office (RPO/PSK) PCCs go directly to MEA for Apostille (no Notary or SDM needed), while Birth/Marriage certificates follow Notary + SDM/State Home → MEA Apostille.",
      tip: "Never apply for a local state police PCC for Israel B/1 visas—always obtain an official Passport Office (RPO/PSK) PCC for direct MEA Apostille.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Local Police Station PCC Instead of Passport Office (RPO/PSK) PCC",
          howWePrevent: "We confirm your PCC is an official Passport Seva Kendra (RPO) original so it proceeds directly to MEA Apostille without SDM delay.",
        },
        {
          reason: "Name Mismatch Between Birth/Marriage Record and Indian Passport",
          howWePrevent: "Our pre-submission WhatsApp scan review checks every detail before apostilling.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Accepted directly by Israeli Population and Immigration Authority (PIBA) & Embassy.",
        },
      ],
      serviceChargeNote:
        "Honest upfront pricing detailing MEA ₹50 statutory fee, SDM/pre-verification (for civil records), and pan-India insured courier.",
      indianTimeline: "Indian process (Direct MEA for RPO PCC / SDM + MEA for Civil): 2–4 working days.",
      destinationTimeline: "No Israeli Embassy legalization needed—immediately verifiable via MEA QR code.",
    },
    embassyInfo: {
      embassyName: "Embassy of Israel in India (No Consular Legalization Needed for Apostille)",
      location: "3, Dr. A.P.J. Abdul Kalam Road, New Delhi",
      localRule: "Full 1961 Hague Apostille partner—RPO PCC goes directly to MEA Apostille (no SDM); Birth/Marriage follow SDM/State Home → MEA Apostille.",
      translationLang: "Hebrew / English (English apostilled records are widely accepted; Hebrew certified translation required for select Israeli civil registries)",
    },
    recentActivity: {
      documentType: "RPO Police Clearance Certificate (PCC) & Birth Certificate",
      visaType: "Israel B/1 Skilled Work Visa",
      routeSummary: "RPO PCC (Direct MEA) / Birth Cert (Notary → SDM → MEA) → MEA Hague Apostille",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Israel",
      quote:
        "This isn't just a piece of paper. It’s your ticket to a better future for your family. We handle your original documents with the care they deserve.",
    },
  },

  japan: {
    warning: {
      tone: "teal",
      badge: "Japan Hague Apostille & COE Visa Compliance",
      heading: "Japan Accepts Indian MEA Hague Apostille — Pair With Japanese Translation for City Hall",
      text: "Japan is a full member of the 1961 Hague Apostille Convention with India, so Indian Marriage, Birth, and Degree certificates only need an MEA Hague Apostille sticker (no Japanese Embassy legalization). For dependent visas (COE) and municipal registration (Shiyakusho) in Japan, prepare accurate Japanese translations.",
      tip: "Double-check exact passport name spellings across Marriage and Birth certificates before apostilling for Japan dependent COE applications.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Laminated Original Marriage or Birth Certificate",
          howWePrevent: "We safely thermally de-laminate certificates at our New Delhi desk before MEA Apostille.",
        },
        {
          reason: "Regional-Language Civil Records Without Certified English / Japanese Translation",
          howWePrevent: "We coordinate accurate certified translations tailored for Immigration Services Agency of Japan.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Hague Apostille",
          officialFee: "₹50 per document (Official MEA statutory fee)",
          note: "Accepted directly by Japanese Immigration (ISA) & City Halls.",
        },
      ],
      serviceChargeNote:
        "Clear itemized pricing for SDM/HRD, MEA ₹50 Apostille, optional Japanese translation, and insured courier.",
      indianTimeline: "Indian process (Notary + SDM + MEA Apostille): 2–4 working days.",
      destinationTimeline: "No Japanese Embassy stamping required—valid immediately across Tokyo, Osaka & Yokohama.",
    },
    embassyInfo: {
      embassyName: "Embassy of Japan in India (No Consular Legalization Needed for Apostille)",
      location: "50-G, Shantipath, Chanakyapuri, New Delhi",
      localRule: "Full 1961 Hague Apostille partner—Indian MEA Apostille sticker replaces routine Japanese Embassy legalization.",
      translationLang: "Japanese (Required for Japanese municipal/Shiyakusho & Immigration Services Agency filings)",
    },
    recentActivity: {
      documentType: "Marriage Certificate & Engineering Degree",
      visaType: "Japan Engineer / Specialist Visa & Dependent COE",
      routeSummary: "Notary → Delhi SDM → MEA Hague Apostille Sticker",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Japan",
      quote:
        "Precision and trust matter deeply in Japan—and that is exactly how our New Delhi desk treats every original certificate you entrust to us.",
    },
  },

  egypt: {
    warning: {
      tone: "amber",
      badge: "Egypt Non-Hague Legal Rule • Embassy Legalization & GOEIC Compliance",
      heading: "Egypt Does NOT Accept Apostille — Full MEA + Egyptian Embassy Legalization Required",
      text: "Egypt is not a signatory to the 1961 Hague Apostille Convention. Every Indian document must follow full legalization: Commercial & GOEIC export papers (Invoices, Certificates of Origin, Incorporation, POAs) → Chamber of Commerce → MEA Normal Attestation → Embassy of Egypt (New Delhi) → Egypt MOFA (Cairo, where requested); Educational → State HRD / SDM → MEA Normal → Embassy of Egypt → Egypt MOFA; Personal → Notary + State Home / SDM → MEA Normal → Embassy of Egypt → Egypt MOFA.",
      tip: "For commercial exports & GOEIC factory registration in Egypt, confirm Chamber of Commerce endorsement and Arabic translation requirements with your Egyptian buyer before Embassy submission.",
    },
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: "Applying an MEA Apostille Sticker Instead of MEA Normal Attestation",
          howWePrevent: "We process all Egypt documents strictly through MEA Normal Attestation + Egyptian Embassy New Delhi.",
        },
        {
          reason: "Missing Chamber of Commerce Seal on Commercial Export / GOEIC Papers",
          howWePrevent: "We verify Chamber endorsement before MEA & Egyptian Embassy submission.",
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: "Ministry of External Affairs (MEA India) Normal Attestation",
          officialFee: "₹0 (Gratis — MEA Normal Attestation statutory fee)",
          note: "Normal Attestation required prior to Egyptian Embassy legalization; authorized MEA center fee (~₹84–₹90/doc) applies.",
        },
        {
          stage: "Embassy of the Arab Republic of Egypt (New Delhi)",
          officialFee: "Official Egyptian Embassy consular fee (varies by personal vs. commercial)",
          note: "Confirmed upfront in INR before dispatch.",
        },
      ],
      serviceChargeNote:
        "Transparent itemized quote covering Chamber/SDM/HRD, MEA Normal Attestation, Egyptian Embassy fee, and tracked delivery.",
      indianTimeline: "Indian process (Chamber/SDM + MEA Normal + Egyptian Embassy New Delhi): 7–12 working days · State HRD: 3–5 weeks.",
      destinationTimeline: "Egyptian MOFA ratification in Cairo (where requested): 3–5 working days.",
    },
    embassyInfo: {
      embassyName: "Embassy of the Arab Republic of Egypt",
      location: "1/50-M, Niti Marg, Chanakyapuri, New Delhi",
      localRule: "Non-Hague destination—Commercial/GOEIC: Chamber → MEA Normal → Egypt Embassy; Edu/Personal: HRD/Home/SDM → MEA Normal → Egypt Embassy → Cairo MOFA (where requested).",
      translationLang: "Arabic (required for Egyptian courts, POAs, GOEIC commercial filings & local civil registries)",
    },
    recentActivity: {
      documentType: "Commercial Invoice, Certificate of Origin & Corporate POA",
      visaType: "Egypt Export Clearance & GOEIC Commercial Registration",
      routeSummary: "Chamber of Commerce → MEA Normal → Egyptian Embassy (New Delhi) → Egypt MOFA (where requested)",
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: {
      contextLabel: "The Journey of Your Document • Egypt & MENA",
      quote:
        "Whether it’s an export shipment on a deadline or a family certificate, we navigate every New Delhi embassy desk with clarity and care.",
    },
  },
};

function buildDynamicVisaLinks(
  country: CountryDirectoryEntry
): CountryVisaQuickLink[] {
  const studentChecklist = getVisaChecklistByCountryAndType(
    country.slug,
    "student-visa"
  );
  const workChecklist = getVisaChecklistByCountryAndType(
    country.slug,
    "work-visa"
  );

  const studyHref =
    studentChecklist?.slug || "/services/degree-certificate-apostille";
  const workHref =
    workChecklist?.slug ||
    (country.isApostilleMember
      ? "/services/apostille"
      : "/services/embassy-legalization");

  const familyHref =
    country.slug === "united-arab-emirates"
      ? "/services/mofa-attestation"
      : country.slug === "saudi-arabia"
      ? "/services/saudi-arabia-death-claim"
      : "/services/personal-document-attestation";

  return [
    {
      visaCategory: "Study Visa",
      subtitle:
        country.slug === "germany"
          ? "APS India, Degree & Marksheet Checklist"
          : country.slug === "saudi-arabia"
          ? "State HRD + Cultural Attaché Degree Rules"
          : `Degree, Transcripts & Marksheet Guide for ${country.shortName}`,
      href: studyHref,
      badge: studentChecklist ? "Dedicated Checklist" : "Academic Guide",
    },
    {
      visaCategory: "Work Visa",
      subtitle:
        country.slug === "saudi-arabia"
          ? "5-Step HRD → MEA → Cultural → Embassy → MOFA"
          : country.slug === "united-arab-emirates"
          ? "UAE Embassy + MOFA Employment Checklist"
          : `Employment, Licensing & PCC Guide for ${country.shortName}`,
      href: workHref,
      badge: workChecklist ? "Dedicated Checklist" : "Employment Route",
    },
    {
      visaCategory: "Family / PR Visa",
      subtitle:
        country.slug === "saudi-arabia"
          ? "Family Iqama, Wakala & Death Claim Support"
          : `Marriage, Birth & PCC Guide for ${country.shortName}`,
      href: familyHref,
      badge: "Personal & Civil",
    },
  ];
}

function getRegionalStoryQuote(
  country: CountryDirectoryEntry
): CountryStoryQuote {
  if (country.continent === "Middle East & GCC") {
    return {
      contextLabel: `The Journey of Your Document • ${country.shortName}`,
      quote:
        "This isn't just a piece of paper. It’s your ticket to a better future for your family. We handle your original documents with the care they deserve.",
    };
  }
  if (country.continent === "Europe") {
    return {
      contextLabel: `The Journey of Your Document • ${country.shortName}`,
      quote:
        "You’ve worked hard for this degree and opportunity. Don't let lamination, missing stamps, or confusing European rules stop your dream. We've got your back.",
    };
  }
  return {
    contextLabel: `The Journey of Your Document • ${country.shortName}`,
    quote:
      "Your original certificates carry years of your family’s hard work and ambition. We protect every page with CCTV unboxing, live tracking, and honest New Delhi guidance.",
  };
}

function extractTranslationLanguage(country: CountryDirectoryEntry): string {
  const req = country.translationRequirement || "";
  if (/arabic/i.test(req)) return "Arabic (Certified Legal Translation where required)";
  if (/german/i.test(req)) return "German (Sworn / Court-Certified Translation)";
  if (/french/i.test(req)) return "French (Sworn Translation — Traducteur Assermenté)";
  if (/italian/i.test(req)) return "Italian (Certified Italian Translation)";
  if (/spanish/i.test(req)) return "Spanish (Sworn Translation — Traductor Jurado)";
  if (/portuguese/i.test(req)) return "Portuguese (Certified Portuguese Translation)";
  if (/mandarin|chinese/i.test(req)) return "Mandarin Chinese / English";
  if (/dutch/i.test(req)) return "Dutch / English";
  if (/polish/i.test(req)) return "Polish (Sworn Translation — Tłumacz Przysięgły)";
  if (/japanese/i.test(req)) return "Japanese / English";
  if (/korean/i.test(req)) return "Korean / English";
  if (/russian/i.test(req)) return "Russian / English";
  if (/hebrew/i.test(req)) return "Hebrew / English";
  return `Official Language of ${country.shortName} / Certified English Translation (for non-English Indian records)`;
}

const VERIFIED_DATE_LABEL = "Nov 20, 2026";

const HANDCRAFTED_QUICK_FACTS: Record<string, CountryQuickFacts> = {
  "united-arab-emirates": {
    hagueMember: "No (Non-Hague Country)",
    meaApostilleAccepted: "No — Full Embassy & UAE MOFA Mandatory",
    meaApostilleStatus: "rejected",
    embassyRequired: "Yes — UAE Embassy (New Delhi) + UAE MOFA ('Two-in-One' Unified Option Available)",
    mandatoryPreVerification:
      "Edu: State HRD (MOE Equivalency/Golden Visa) or Delhi SDM · Personal: State Home/SDM (RPO PCC: Direct MEA) · Commercial: Chamber of Commerce",
    officialFeeSummary:
      "MEA Normal: ₹0 (+ ~₹84–₹90 agency fee) · UAE Two-in-One (Embassy + MOFA): AED 300 (Personal/Edu: 150+150) · AED 2,150 (General Commercial: 2,000+150) · eDAS Invoices/COO: AED 150",
    realisticTimeline: "5–8 working days (SDM + MEA + UAE Two-in-One) · 2–5 weeks (State HRD route)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  "saudi-arabia": {
    hagueMember: "Yes (EIF Dec 7, 2022; No Art. 12 Objection) — Embassy Legalization Required in Practice",
    meaApostilleAccepted: "No — Indian MEA Apostille Is NOT Accepted",
    meaApostilleStatus: "rejected",
    embassyRequired: "Yes — Saudi Cultural Attaché (Edu) + Royal Saudi Embassy (New Delhi) + Saudi MOFA",
    mandatoryPreVerification:
      "Edu: State HRD Mandatory (SDM NOT accepted; regular full-time only) · Personal: State Home/SDM (RPO PCC: Direct MEA) · Commercial: Chamber of Commerce",
    officialFeeSummary:
      "MEA Normal: ₹0 (+ ~₹84–₹90 agency fee) · Cultural Attaché & Saudi Embassy (category-based) · Saudi MOFA: SAR 30 (~₹650–700)",
    realisticTimeline: "3–5 weeks (India: HRD → MEA → Cultural → Embassy) + 5–10 working days (Saudi MOFA)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  germany: {
    hagueMember: "Yes — HCCH Art. 12 Objection Active (Since Apr 2005)",
    meaApostilleAccepted: "No — APS India / ZAB / Amtshilfe Required",
    meaApostilleStatus: "rejected",
    embassyRequired: "Routine Legalization Suspended (2000) — APS India / Consular Signature Cert. (Vollmacht)",
    mandatoryPreVerification:
      "Students: APS India (aps-india.de) · Work/Blue Card: Anabin H+ / ZAB · Civil: Standesamt Urkundenüberprüfung (Amtshilfe)",
    officialFeeSummary:
      "APS India: ₹18,000 · ZAB Statement: €208 · MEA (only if explicitly requested): ₹0 Normal / ₹50 Apostille (+ ~₹84–₹90 agency fee)",
    realisticTimeline: "APS India: 4–8 weeks · ZAB Blue Card: 2–4 weeks · Standesamt Urkundenüberprüfung: 3–6 months",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  china: {
    hagueMember: "Yes (Nov 2023) — India HCCH Art. 12 Objection (Sept 2023)",
    meaApostilleAccepted: "No (Mainland China) · Yes (Hong Kong & Macao SAR Only)",
    meaApostilleStatus: "rejected",
    embassyRequired: "Yes — Chinese Embassy via CVASC New Delhi (No China MOFA Needed)",
    mandatoryPreVerification:
      "State HRD or Delhi SDM (Degrees/Personal) · Chamber of Commerce (Commercial)",
    officialFeeSummary:
      "MEA Normal: ₹0 (+ ~₹84–₹90 agency fee) · Civil CVASC+Embassy: ₹4,092 (₹1,600+₹2,492) · Commercial: ₹8,071 (₹3,200+₹4,871)",
    realisticTimeline: "8–14 working days (SDM + MEA Normal + CVASC) · 3–5 weeks (State HRD route)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  italy: {
    hagueMember: "Yes (1961 Hague Convention Member)",
    meaApostilleAccepted: "Yes — Required on Original Before Italian Translation",
    meaApostilleStatus: "accepted",
    embassyRequired: "No Embassy Stamp for Apostille (DOV via VFS Italy or CIMEA for Study)",
    mandatoryPreVerification:
      "New Delhi VFS DOV: State HRD Strictly Mandatory (SDM Rejected) · CIMEA / Nulla Osta: State HRD or SDM per Consulate",
    officialFeeSummary:
      "MEA Apostille: ₹50 (+ ~₹84–₹90 agency fee) · CIMEA: €150 (+€100 Urgent) · VFS Study DOV Consular Fee: €0 (VFS fee applies)",
    realisticTimeline: "4–6 working days (SDM+MEA+Trans) · 2–5 wks (HRD) · CIMEA: ~60 working days (~30 urgent)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  france: {
    hagueMember: "Yes (1961 Hague Convention Member)",
    meaApostilleAccepted: "Yes — Accepted Directly on Indian Originals",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces French Embassy Legalization",
    mandatoryPreVerification:
      "Notary + Delhi SDM or State HRD/Home Dept (Indian original apostilled FIRST; Traducteur Assermenté translation follows)",
    officialFeeSummary:
      "MEA Apostille: ₹50 (+ ~₹84–₹90 agency fee) · Traducteur Assermenté (Cour d'Appel) per-page fee",
    realisticTimeline: "2–4 working days (SDM + MEA) · 4–6 working days with Sworn French Translation",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  "united-states": {
    hagueMember: "Yes (1961 Hague Convention Member)",
    meaApostilleAccepted: "Yes — Valid Across All 50 US States",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces US Embassy Legalization",
    mandatoryPreVerification:
      "Notary + Delhi SDM or State HRD/Home · USCIS Certified English Translation + Certificate of Accuracy (if non-English)",
    officialFeeSummary: "MEA Apostille: ₹50 per document (+ ~₹84–₹90 authorized MEA center fee)",
    realisticTimeline: "2–4 working days (SDM + MEA Apostille) · 2–4 weeks (State HRD if requested by US board)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  "united-kingdom": {
    hagueMember: "Yes (1961 Hague Convention Member)",
    meaApostilleAccepted: "Yes — Accepted Directly by UKVI, GMC & NMC",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces British High Commission Stamp",
    mandatoryPreVerification:
      "Notary + Delhi SDM or State HRD/Home · Ecctis (UK ENIC) online comparability where requested by UKVI",
    officialFeeSummary:
      "MEA Apostille: ₹50 (+ ~₹84–₹90 agency fee) · Ecctis: £69.60 (Comparability) / £210 (UKVI Qualification + English)",
    realisticTimeline: "2–4 working days (SDM + MEA Apostille) · 2–4 weeks (State HRD if requested)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  canada: {
    hagueMember: "Yes (Entered Into Force Jan 11, 2024)",
    meaApostilleAccepted: "Yes (Civil/POA) · WES ECA Does NOT Require Apostille",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaced Canadian High Commission Legalization",
    mandatoryPreVerification:
      "Civil/POA: Notary + Delhi SDM + MEA Apostille · Canada PR WES ECA: Sealed University Transcripts Only (no Apostille needed)",
    officialFeeSummary:
      "MEA Apostille: ₹50 (+ ~₹84–₹90 agency fee) · WES Canada IRCC ECA: CAD $264 (+ delivery/tax)",
    realisticTimeline: "2–4 working days (SDM + MEA Apostille) · WES ECA: ~35 business days after sealed receipt",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  australia: {
    hagueMember: "Yes (1961 Hague Convention Member)",
    meaApostilleAccepted: "Yes — Accepted Directly Across All Australian States",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces High Commission Stamp",
    mandatoryPreVerification:
      "Notary + Delhi SDM or State HRD/Home · Skills Bodies (VETASSESS / Engineers Australia / AHPRA) where applicable",
    officialFeeSummary:
      "MEA Apostille: ₹50 (+ ~₹84–₹90 agency fee) · VETASSESS Offshore Full Assessment: AUD $1,146 (Priority +AUD $863)",
    realisticTimeline: "2–4 working days (SDM + MEA Apostille) · 2–4 weeks (State HRD if requested)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  austria: {
    hagueMember: "Yes (NO Bilateral Objection with India — Unlike Germany)",
    meaApostilleAccepted: "Yes — Accepted Directly by MA 35 & Austrian Universities",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces Austrian Embassy Stamp",
    mandatoryPreVerification:
      "State HRD (often requested by Austrian public universities) or Delhi SDM + Court-Certified German Translation (Gerichtsdolmetscher) AFTER Apostille",
    officialFeeSummary: "MEA Apostille: ₹50 (+ ~₹84–₹90 agency fee) · Gerichtsdolmetscher translation per page",
    realisticTimeline: "2–4 working days (SDM + MEA) · 2–4 weeks (State HRD + MEA)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  qatar: {
    hagueMember: "No (Non-Hague Country)",
    meaApostilleAccepted: "No — Full Embassy & Qatar MOFA Mandatory",
    meaApostilleStatus: "rejected",
    embassyRequired: "Yes — Embassy of Qatar (New Delhi) + Qatar MOFA (Doha / Tawtheeq)",
    mandatoryPreVerification:
      "Edu: Mandatory 3-Doc Set (Degree + Marksheets + Regular Bonafide) via State HRD/SDM · Personal: State Home/SDM (RPO PCC: Direct MEA) · Commercial: Chamber",
    officialFeeSummary:
      "MEA Normal: ₹0 (+ ~₹84–₹90 agency fee) · Qatar Embassy Fee + Qatar MOFA: QAR 100–150/doc (commercial value-based)",
    realisticTimeline: "7–12 working days (SDM + MEA + Embassy) or 3–5 wks (HRD) + 3–5 working days Doha MOFA",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  kuwait: {
    hagueMember: "No (Non-Hague Country)",
    meaApostilleAccepted: "No — Full Embassy & Kuwait MOFA Mandatory",
    meaApostilleStatus: "rejected",
    embassyRequired: "Yes — Embassy of Kuwait (New Delhi) + Kuwait MOFA",
    mandatoryPreVerification:
      "Edu: State HRD (official Kuwait/KSE standard; SDM only if accepted by sponsor) · RPO/PSK PCC: Direct MEA Normal · Personal: State Home/SDM · Commercial: Chamber",
    officialFeeSummary:
      "MEA Normal: ₹0 (+ ~₹84–₹90 agency fee) · Kuwait Embassy Fee + Kuwait MOFA: KWD 5–20 (by category)",
    realisticTimeline: "7–12 working days (RPO/SDM + MEA + Embassy) or 3–5 wks (HRD) + 3–5 working days Kuwait MOFA",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  oman: {
    hagueMember: "Yes (Active Hague Partner with India — Commercial/Customs Excluded)",
    meaApostilleAccepted: "Yes (Personal & Educational) · No (Commercial/Customs Invoices & COO)",
    meaApostilleStatus: "conditional",
    embassyRequired: "No for Personal/Edu (MEA Apostille) · Yes for Commercial/Customs (Oman Embassy + MOFA)",
    mandatoryPreVerification:
      "Personal/Edu: State HRD (OMSB/DataFlow) or SDM/Home → MEA Apostille · Commercial/Customs: Chamber → MEA Normal → Oman Embassy → Oman MOFA",
    officialFeeSummary:
      "Personal/Edu: MEA Apostille ₹50 (+ ~₹84–₹90 agency fee) · Commercial: MEA Normal ₹0 + Oman Embassy Commercial Fee",
    realisticTimeline: "2–4 working days (Personal/Edu SDM+MEA) · 2–4 weeks (HRD) · 7–10 working days (Commercial Embassy)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  netherlands: {
    hagueMember: "Yes (2005 HCCH Objection Withdrawn Sept 16, 2008)",
    meaApostilleAccepted: "Yes — Accepted Directly by IND & Dutch Gemeente (BRP)",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces Dutch Embassy Legalization",
    mandatoryPreVerification:
      "Notary + Delhi SDM or State Home/HRD · Fresh Municipal Birth/Marriage Record for BRP · Optional Nuffic/IDW",
    officialFeeSummary:
      "MEA Apostille: ₹50 (+ ~₹84–₹90 agency fee) · Nuffic / IDW Valuation (optional): €148.83 incl. VAT",
    realisticTimeline: "2–4 working days (SDM + MEA Apostille) · 2–4 weeks (State HRD)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  spain: {
    hagueMember: "Yes (1961 Hague Convention Member)",
    meaApostilleAccepted: "Yes — Required Before MAEC Traductor Jurado Translation",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces Spanish Embassy Legalization",
    mandatoryPreVerification:
      "RPO PCC (<90 days old) / Civil / Degrees → SDM or State HRD → MEA Apostille → MAEC Sworn Spanish Translation",
    officialFeeSummary: "MEA Apostille: ₹50 (+ ~₹84–₹90 agency fee) · MAEC Traductor Jurado per-page rate",
    realisticTimeline: "2–4 working days (SDM + MEA) · 4–7 working days with Sworn Spanish Translation",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  portugal: {
    hagueMember: "Yes (1961 Hague Convention Member)",
    meaApostilleAccepted: "Yes — Accepted Directly by VFS Portugal & AIMA",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces Portuguese Embassy Stamp",
    mandatoryPreVerification:
      "Fresh RPO/PSK PCC (<90 days old) · Notary + Delhi SDM or State HRD/Home → MEA Apostille",
    officialFeeSummary: "MEA Apostille: ₹50 per document (+ ~₹84–₹90 authorized MEA center fee)",
    realisticTimeline: "2–4 working days (RPO / SDM + MEA Apostille fast-track)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  poland: {
    hagueMember: "Yes (1961 Hague Convention Member)",
    meaApostilleAccepted: "Yes — Accepted Directly by Polish Universities & NAWA",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces Polish Embassy Stamp",
    mandatoryPreVerification:
      "State HRD (if demanded by Polish university / NAWA) or Delhi SDM → MEA Apostille · Tłumacz Przysięgły for civil filings",
    officialFeeSummary: "MEA Apostille: ₹50 per document (+ ~₹84–₹90 authorized MEA center fee)",
    realisticTimeline: "2–4 working days (SDM + MEA Apostille) · 2–4 weeks (State HRD)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  ireland: {
    hagueMember: "Yes (1961 Hague Convention Member)",
    meaApostilleAccepted: "Yes — Accepted Directly by Irish ISD, NMBI & Universities",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces Irish Embassy Legalization",
    mandatoryPreVerification:
      "Notary + Delhi SDM or State HRD/Home · Zero-fee QQI NARIC Ireland online comparability check where needed",
    officialFeeSummary:
      "MEA Apostille: ₹50 (+ ~₹84–₹90 agency fee) · QQI NARIC Ireland Comparability Statement: €0 (No statutory fee)",
    realisticTimeline: "2–4 working days (SDM + MEA Apostille) · 2–4 weeks (State HRD)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  "new-zealand": {
    hagueMember: "Yes (1961 Hague Convention Member)",
    meaApostilleAccepted: "Yes — Accepted Directly by Immigration New Zealand (INZ)",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces High Commission Stamp",
    mandatoryPreVerification:
      "Notary + Delhi SDM or State HRD/Home · NZQA IQA only if qualification is not LQEA-exempt",
    officialFeeSummary:
      "MEA Apostille: ₹50 (+ ~₹84–₹90 agency fee) · NZQA IQA (2026): NZD $445 (Standard) / $610 (Skill Shortage) / $746 (Teaching)",
    realisticTimeline: "2–4 working days (SDM + MEA Apostille) · 2–4 weeks (State HRD)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  bahrain: {
    hagueMember: "Yes (Active Hague Partner with India)",
    meaApostilleAccepted: "Yes — Accepted Directly by Bahrain LMRA & Ministries (Confirm Commercial)",
    meaApostilleStatus: "accepted",
    embassyRequired: "No Routine Stamp for Personal/Edu (Confirm Commercial/Customs; Embassy: 14, Kautilya Marg)",
    mandatoryPreVerification:
      "Personal/Edu: Notary + Delhi SDM or State HRD (check NHRA/DataFlow) → MEA Apostille · Commercial: Chamber (confirm Apostille vs. Embassy)",
    officialFeeSummary: "MEA Apostille: ₹50 per document (+ ~₹84–₹90 authorized MEA center fee)",
    realisticTimeline: "2–4 working days (SDM + MEA Apostille) · 2–4 weeks (State HRD)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  israel: {
    hagueMember: "Yes (1961 Hague Convention Member)",
    meaApostilleAccepted: "Yes — Accepted Directly by PIBA & Israeli Embassy",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces Israeli Embassy Legalization",
    mandatoryPreVerification:
      "Official RPO/PSK PCC: Direct MEA Apostille (No SDM) · Birth/Marriage/Degrees: Notary + Delhi SDM or State Home/HRD → MEA Apostille",
    officialFeeSummary: "MEA Apostille: ₹50 per document (+ ~₹84–₹90 authorized MEA center fee)",
    realisticTimeline: "2–4 working days (Direct MEA for RPO PCC / SDM + MEA for Civil)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  japan: {
    hagueMember: "Yes (1961 Hague Convention Member)",
    meaApostilleAccepted: "Yes — Accepted Directly by Japanese Immigration (ISA) & City Halls",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaces Japanese Embassy Legalization",
    mandatoryPreVerification:
      "Notary + Delhi SDM or State HRD/Home → MEA Apostille (+ Japanese translation for Shiyakusho / COE where requested)",
    officialFeeSummary: "MEA Apostille: ₹50 per document (+ ~₹84–₹90 authorized MEA center fee)",
    realisticTimeline: "2–4 working days (SDM + MEA Apostille) · 2–4 weeks (State HRD)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  egypt: {
    hagueMember: "No (Non-Hague Country)",
    meaApostilleAccepted: "No — Full Egyptian Embassy Legalization Required",
    meaApostilleStatus: "rejected",
    embassyRequired: "Yes — Embassy of the Arab Republic of Egypt (New Delhi) + Egypt MOFA (where requested)",
    mandatoryPreVerification:
      "Commercial/GOEIC: Chamber of Commerce · Edu: State HRD/SDM · Personal: Notary + State Home/SDM → MEA Normal Attestation",
    officialFeeSummary:
      "MEA Normal: ₹0 (+ ~₹84–₹90 agency fee) · Official Egyptian Embassy New Delhi consular fee (category-based)",
    realisticTimeline: "7–12 working days (India: Chamber/SDM + MEA Normal + Embassy) + 3–5 days Cairo MOFA (if needed)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  bangladesh: {
    hagueMember: "Yes (Entered Into Force Mar 30, 2025 — No India Art. 12 Objection)",
    meaApostilleAccepted: "Yes — Accepted Directly Since March 30, 2025",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaced Bangladesh High Commission Legalization",
    mandatoryPreVerification:
      "Edu/Personal: State HRD/Home or Delhi SDM (RPO PCC: Direct MEA) · Commercial: Chamber of Commerce → MEA Hague Apostille",
    officialFeeSummary: "MEA Apostille: ₹50 per document (+ ~₹84–₹90 authorized MEA center fee)",
    realisticTimeline: "2–4 working days (SDM/Chamber + MEA Apostille) · 2–4 weeks (State HRD)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  algeria: {
    hagueMember: "Yes (Entered Into Force Jul 9, 2026 — No India Art. 12 Objection)",
    meaApostilleAccepted: "Yes — Accepted Directly Since July 9, 2026",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaced Algerian Embassy Legalization for Public Docs",
    mandatoryPreVerification:
      "Edu/Personal: State HRD/Home or Delhi SDM → MEA Apostille · Commercial: Chamber (confirm customs/trade invoice requirements per HCCH Art. 1(3))",
    officialFeeSummary: "MEA Apostille: ₹50 per document (+ ~₹84–₹90 authorized MEA center fee)",
    realisticTimeline: "2–4 working days (SDM + MEA Apostille) · 2–4 weeks (State HRD)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  vietnam: {
    hagueMember: "Yes (Entered Into Force Sep 11, 2026 — No India Art. 12 Objection)",
    meaApostilleAccepted: "Yes — Accepted Directly Since September 11, 2026",
    meaApostilleStatus: "accepted",
    embassyRequired: "No — MEA QR Apostille Replaced Routine Vietnam Embassy Legalization",
    mandatoryPreVerification:
      "Edu: State HRD or SDM · RPO PCC: Direct MEA · Personal: Notary + State Home/SDM · Commercial: Chamber → MEA Hague Apostille",
    officialFeeSummary: "MEA Apostille: ₹50 per document (+ ~₹84–₹90 authorized MEA center fee)",
    realisticTimeline: "2–4 working days (RPO/SDM + MEA Apostille) · 2–4 weeks (State HRD)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
  thailand: {
    hagueMember: "Pending Entry Into Force (Feb 28, 2027) — Non-Hague Until Then",
    meaApostilleAccepted: "No (Until Feb 28, 2027) — Royal Thai Embassy Legalization Mandatory Now",
    meaApostilleStatus: "rejected",
    embassyRequired: "Yes — Royal Thai Embassy (New Delhi / Consulates) + Thai MFA (Until Feb 28, 2027)",
    mandatoryPreVerification:
      "Edu: State HRD/SDM · Personal: State Home/SDM (RPO PCC: Direct MEA) · Commercial: Chamber → MEA Normal → Royal Thai Embassy",
    officialFeeSummary:
      "MEA Normal: ₹0 (+ ~₹84–₹90 agency fee) + Official Royal Thai Embassy Consular Legalization Fee",
    realisticTimeline: "7–12 working days (SDM + MEA Normal + Royal Thai Embassy) · 3–5 weeks (State HRD)",
    verifiedDate: VERIFIED_DATE_LABEL,
  },
};

function buildVerificationBox(
  country: CountryDirectoryEntry
): CountryVerificationBox {
  const esanadLink: CountryVerificationLink = {
    label: "Verify Indian MEA Stamp / e-Sanad Status",
    authority: "NIC / Ministry of External Affairs (e-Sanad)",
    url: "https://esanad.nic.in/checkStatus",
    description: "Check live MEA Apostille / Attestation Document ID status directly on India's official e-Sanad portal.",
  };
  const meaLink: CountryVerificationLink = {
    label: "MEA India Official Apostille & Attestation Guidelines",
    authority: "Ministry of External Affairs, Government of India",
    url: "https://www.mea.gov.in/apostille.htm",
    description: "Official MEA fee schedule (₹50 Apostille / ₹0 Normal Attestation) and authorized outsourcing channels.",
  };
  const hcchLink: CountryVerificationLink = {
    label: "HCCH 1961 Hague Apostille Convention Status Table",
    authority: "Hague Conference on Private International Law",
    url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
    description: "Verify official Hague Convention membership and Article 12 bilateral objections worldwide.",
  };
  const internalEsanadGuide: CountryVerificationLink = {
    label: "Step-by-Step e-Sanad Verification Guide",
    authority: "Fatima Global Verification Guide",
    url: "/guides/e-sanad",
    description: "Visual guide showing exactly where to find the Document ID ('no.') on your MEA sticker.",
    isInternal: true,
  };

  if (country.slug === "united-arab-emirates") {
    return {
      heading: "Verify UAE MOFA & Indian MEA Attestation Online",
      summary:
        "Never rely on guesswork—independently verify both your Indian MEA authentication (via e-Sanad) and your final UAE MOFA sticker online using the official government portals below.",
      howToVerifySteps: [
        "Verify Indian-side MEA processing via e-Sanad (esanad.nic.in/checkStatus) or your FGA Tracking ID.",
        "Open the official UAE MOFA Digital Verification Portal (verify.mofa.gov.ae) and enter your MOFA Attestation / Sticker Number.",
        "Confirm the applicant name, document type, attestation date, and download the verified digital confirmation.",
      ],
      links: [
        {
          label: "UAE MOFA Official Verification Portal",
          authority: "Ministry of Foreign Affairs, UAE",
          url: "https://verify.mofa.gov.ae",
          description: "Enter your UAE MOFA sticker/attestation number to verify stamp authenticity directly.",
        },
        {
          label: "UAE MOFA Step-by-Step Verification Guide",
          authority: "Fatima Global Verification Guide",
          url: "/mofa-verification",
          description: "Screenshot walkthrough showing how to verify UAE MOFA stamps and download the verified PDF.",
          isInternal: true,
        },
        esanadLink,
        meaLink,
      ],
    };
  }

  if (country.slug === "saudi-arabia") {
    return {
      heading: "Verify Saudi MOFA & Indian MEA Attestation Online",
      summary:
        "Because Indian MEA Apostille is NOT accepted by Saudi Arabia, confirm your Indian-side MEA Normal Attestation via MEA/e-Sanad and verify your Royal Saudi Embassy / Saudi MOFA ratification on the official KSA MOFA portal.",
      howToVerifySteps: [
        "Verify Indian-side MEA Normal Attestation (₹0 statutory fee) via MEA / e-Sanad guidelines.",
        "Confirm your Saudi Cultural Attaché & Royal Saudi Embassy legalization sticker details before dispatch to KSA.",
        "Verify your final Saudi MOFA ratification (SAR 30 fee) through the official Saudi Ministry of Foreign Affairs portal (mofa.gov.sa).",
      ],
      links: [
        {
          label: "Saudi MOFA Official Portal (Verification & Services)",
          authority: "Ministry of Foreign Affairs, Kingdom of Saudi Arabia",
          url: "https://www.mofa.gov.sa/en",
          description: "Official Saudi Ministry of Foreign Affairs portal for MOFA attestation verification & consular services.",
        },
        esanadLink,
        meaLink,
        internalEsanadGuide,
      ],
    };
  }

  if (country.slug === "germany") {
    return {
      heading: "Official German Verification & Evaluation Portals (APS, ZAB, Missions)",
      summary:
        "Because Germany enforces an HCCH Article 12 objection and suspended routine legalization in 2000, always cross-check your academic or civil pathway on Germany's official portals before ordering any stamps.",
      howToVerifySteps: [
        "Students: Apply and verify your mandatory APS Certificate directly on aps-india.de (₹18,000 fee).",
        "Work / EU Blue Card: Check your university's H+ status on Anabin or apply for a ZAB Statement of Comparability (€208) on zab.kmk.org.",
        "Civil / Legal: Review official German Missions in India guidance on Urkundenüberprüfung and consular signature certification at india.diplo.de.",
      ],
      links: [
        {
          label: "APS India Official Portal (Mandatory for Students)",
          authority: "Academic Evaluation Centre, German Embassy New Delhi",
          url: "https://aps-india.de/",
          description: "Official student credential verification portal (₹18,000 fee; 4–8 weeks turnaround).",
        },
        {
          label: "ZAB Statement of Comparability Portal",
          authority: "Central Office for Foreign Education (KMK Germany)",
          url: "https://zab.kmk.org/en",
          description: "Official ZAB comparability evaluation (€208 fee) for Blue Card & regulated professions.",
        },
        {
          label: "German Missions in India — Document Verification",
          authority: "Federal Foreign Office, Germany",
          url: "https://india.diplo.de/",
          description: "Official consular notice on legalization suspension (2000), Urkundenüberprüfung & signature certification.",
        },
        hcchLink,
      ],
    };
  }

  if (country.slug === "china") {
    return {
      heading: "Official China Legalization (CVASC) & Treaty Verification Portals",
      summary:
        "Confirm India's HCCH Article 12 objection for Mainland China, published CVASC New Delhi legalization fees (₹4,092 Civil / ₹8,071 Commercial), and MEA Normal Attestation records directly on official portals.",
      howToVerifySteps: [
        "Verify India's HCCH Article 12 objection status on hcch.net (confirms Mainland China requires Embassy legalization, not Apostille).",
        "Check current New Delhi legalization fee schedules and appointment notices on visaforchina.cn.",
        "Confirm Indian-side MEA Normal Attestation (₹0 govt fee) via MEA / e-Sanad portals.",
      ],
      links: [
        {
          label: "CVASC New Delhi — Official Legalization Fees & Notice",
          authority: "Chinese Visa Application Service Center (New Delhi)",
          url: "https://www.visaforchina.cn/DEL3_EN/",
          description: "Official schedule for Civil (₹4,092) and Commercial (₹8,071) legalization in New Delhi.",
        },
        {
          label: "Embassy of China in India — Official Portal",
          authority: "Embassy of the People's Republic of China, New Delhi",
          url: "https://in.china-embassy.gov.cn/eng/",
          description: "Official consular legalization guidelines for Mainland China.",
        },
        hcchLink,
        esanadLink,
      ],
    };
  }

  if (country.slug === "italy") {
    return {
      heading: "Verify Italy MEA Apostille, CIMEA & VFS DOV Official Portals",
      summary:
        "Verify your MEA Hague Apostille QR code on e-Sanad and cross-check official CIMEA comparability (€150) or Embassy of Italy DOV (State HRD) procedures directly on government portals.",
      howToVerifySteps: [
        "Scan the MEA Apostille QR code or enter your Document ID ('no.') on esanad.nic.in/checkStatus.",
        "Verify CIMEA Statement of Comparability & Verification timelines (~60 working days standard / ~30 urgent) on cimea.it.",
        "Confirm New Delhi Italian Embassy VFS DOV State HRD requirements on ambnewdelhi.esteri.it.",
      ],
      links: [
        esanadLink,
        {
          label: "CIMEA Official Portal (Statement of Comparability)",
          authority: "CIMEA — Italian NARIC Centre",
          url: "https://www.cimea.it/EN/",
          description: "Official €150 comparability & verification service accepted by Italian universities.",
        },
        {
          label: "Embassy of Italy in New Delhi — Official Portal",
          authority: "Ministry of Foreign Affairs of Italy",
          url: "https://ambnewdelhi.esteri.it/en/",
          description: "Official New Delhi territorial jurisdiction & DOV legalization guidance.",
        },
        internalEsanadGuide,
      ],
    };
  }

  const destinationPortalBySlug: Record<string, CountryVerificationLink> = {
    qatar: {
      label: "Qatar MOFA Official Attestation & Verification Portal",
      authority: "Ministry of Foreign Affairs, State of Qatar",
      url: "https://mofa.gov.qa/en/consular-services/attestation",
      description: "Verify Qatar MOFA attestation rules and statutory QAR 100–150 fee categories.",
    },
    kuwait: {
      label: "Kuwait MOFA Official Consular Attestation Portal",
      authority: "Ministry of Foreign Affairs, State of Kuwait",
      url: "https://www.mofa.gov.kw/en/",
      description: "Official Kuwait MOFA portal for legalization verification and KWD 5–20 fee guidelines.",
    },
    bahrain: {
      label: "Bahrain Embassy New Delhi & MOFA Official Portal",
      authority: "Ministry of Foreign Affairs, Kingdom of Bahrain",
      url: "https://www.mofa.gov.bh/ind/en/home/",
      description: "Official portal for Embassy of Bahrain (14, Kautilya Marg, New Delhi) & Hague Apostille rules.",
    },
    "united-kingdom": {
      label: "Ecctis (formerly UK ENIC) Official Portal",
      authority: "UK National Information Centre (Ecctis)",
      url: "https://www.ecctis.com/",
      description: "Official UKVI & Statement of Comparability portal (£69.60 / £210 fees).",
    },
    canada: {
      label: "WES Canada Official IRCC ECA Portal",
      authority: "World Education Services (WES Canada)",
      url: "https://www.wes.org/ca/",
      description: "Official Express Entry ECA portal (CAD $264; sealed university transcripts — no Apostille required).",
    },
    australia: {
      label: "VETASSESS Official Skills Assessment Portal",
      authority: "VETASSESS Australia",
      url: "https://www.vetassess.com.au/",
      description: "Official skills assessment portal (Offshore Full Assessment AUD $1,146).",
    },
    "new-zealand": {
      label: "NZQA Official IQA Qualification Assessment Portal",
      authority: "New Zealand Qualifications Authority",
      url: "https://www2.nzqa.govt.nz/international/recognise-overseas-qual/",
      description: "Official 2026 IQA fee schedule (NZD $445 Standard / $610 Skill Shortage / $746 Teaching).",
    },
    netherlands: {
      label: "Nuffic / IDW Official Credential Valuation Portal",
      authority: "International Credential Evaluation (IDW Netherlands)",
      url: "https://idw.nl/en/",
      description: "Official Dutch credential valuation portal (€148.83 incl. VAT).",
    },
    ireland: {
      label: "QQI NARIC Ireland Official Zero-Fee Comparability Portal",
      authority: "Quality and Qualifications Ireland",
      url: "https://www.qqi.ie/what-we-do/the-qualifications-system/naric-ireland",
      description: "Official zero-fee online comparability database and statement for Indian degrees in Ireland.",
    },
  };

  const extraPortal = destinationPortalBySlug[country.slug];
  const isApostille = country.isApostilleMember;

  return {
    heading: isApostille
      ? `Verify Your ${country.shortName} MEA Hague Apostille Online`
      : `Verify Your ${country.shortName} MEA & Embassy Attestation Online`,
    summary: isApostille
      ? `Every Indian MEA Hague Apostille sticker carries a QR code and unique Document ID ('no.') that you or your receiving authority in ${country.shortName} can verify online in seconds on India's official e-Sanad portal.`
      : `Independently cross-check your Indian MEA Normal Attestation rules (₹0 statutory government fee), treaty status on HCCH, and official ${country.shortName} consular portals below.`,
    howToVerifySteps: isApostille
      ? [
          "Locate the Document ID printed next to 'no.' on your MEA Hague Apostille sticker (do not use the bottom sticker serial number).",
          "Open esanad.nic.in/checkStatus (or scan the QR code on the Apostille sticker) and enter the Document ID + Captcha.",
          "Confirm the issuing state, document holder name, and valid Hague Apostille status immediately.",
        ]
      : [
          `Confirm ${country.shortName}'s Non-Hague treaty status on HCCH and MEA India guidelines.`,
          "Verify Indian-side MEA Normal Attestation progress via e-Sanad or your FGA Tracking ID.",
          `Confirm your final ${country.shortName} Embassy legalization & destination MOFA ratification stamp (where applicable).`,
        ],
    links: [
      esanadLink,
      ...(extraPortal ? [extraPortal] : []),
      meaLink,
      ...(isApostille ? [internalEsanadGuide] : [hcchLink]),
    ],
  };
}

function buildQuickFacts(
  country: CountryDirectoryEntry
): CountryQuickFacts {
  const handcrafted = HANDCRAFTED_QUICK_FACTS[country.slug];
  if (handcrafted) {
    return handcrafted;
  }
  const isApostille = country.isApostilleMember;
  return {
    hagueMember: isApostille
      ? "Yes (1961 Hague Convention Member)"
      : "No (Non-Hague / Embassy Legalization Route)",
    meaApostilleAccepted: isApostille
      ? "Yes — Accepted Directly"
      : `No — ${country.shortName} Embassy Legalization Required`,
    meaApostilleStatus: isApostille ? "accepted" : "rejected",
    embassyRequired: isApostille
      ? `No — MEA QR Apostille Replaces Routine ${country.shortName} Embassy Stamp`
      : `Yes — ${country.shortName} Embassy / High Commission (New Delhi)`,
    mandatoryPreVerification: isApostille
      ? "Edu: State HRD / SDM · Personal: Notary + State Home / SDM (RPO PCC: Direct MEA) · Commercial: Chamber (check HCCH Art. 1(3) for customs/trade invoices)"
      : "Edu: State HRD / SDM · Personal: Notary + State Home / SDM (RPO PCC: Direct MEA) · Commercial: Chamber of Commerce → MEA Normal",
    officialFeeSummary: isApostille
      ? "MEA Hague Apostille: ₹50/doc (+ ~₹84–₹90 authorized MEA center fee)"
      : `MEA Normal Attestation: ₹0 (Gratis; + ~₹84–₹90 agency fee) + ${country.shortName} Embassy consular fee`,
    realisticTimeline: isApostille
      ? "2–4 working days (SDM + MEA) · 2–4 weeks (State HRD)"
      : "7–14 working days (SDM + MEA + Embassy) · 3–5 weeks (State HRD)",
    verifiedDate: VERIFIED_DATE_LABEL,
  };
}

/**
 * Returns a 100% country-specific Master Country Profile for ANY country in COUNTRY_DIRECTORY.
 * Handcrafted data for top 24 verified destinations + intelligent dynamic mapping for all remaining countries.
 */
export function getCountryMasterProfile(
  country: CountryDirectoryEntry
): CountryMasterProfile {
  const visaLinks = buildDynamicVisaLinks(country);
  const quickFacts = buildQuickFacts(country);
  const verificationBox = buildVerificationBox(country);
  const override = HANDCRAFTED_COUNTRY_PROFILES[country.slug];
  if (override) {
    return {
      ...override,
      quickFacts: override.quickFacts || quickFacts,
      verificationBox: override.verificationBox || verificationBox,
      visaLinks: override.visaLinks || visaLinks,
    };
  }

  const isApostille = country.isApostilleMember;
  const translationLang = extractTranslationLanguage(country);

  return {
    warning: isApostille
      ? {
          tone: "teal",
          badge: `${country.shortName} Hague Apostille Advisory`,
          heading: `${country.shortName} Accepts Indian MEA Hague Apostille — Confirm Pre-Authentication & Translation`,
          text: `${country.name} and India participate in the 1961 Hague Apostille Convention, so an official QR-coded MEA Apostille sticker replaces routine Embassy legalization for public documents (Edu: State HRD/SDM → MEA Apostille; Personal: Notary + State Home/SDM or Direct MEA for RPO PCC → MEA Apostille). Note that customs/trade invoices may still require Chamber + Embassy per HCCH Article 1(3).`,
          tip: `Share a clear photo of your original certificate on WhatsApp first—our New Delhi desk checks seal clarity, lamination, and ${country.shortName} requirements upfront before dispatch.`,
        }
      : {
          tone: "amber",
          badge: `${country.shortName} Non-Hague Legal Rule • Embassy Attestation Required`,
          heading: `MEA Apostille Is NOT Valid for ${country.shortName} — Full Embassy Legalization Required`,
          text: `${country.name} does not currently accept an Indian MEA Apostille sticker. Indian documents must complete category-specific pre-authentication (Educational: State HRD/SDM; Personal: Notary + State Home/SDM or Direct MEA for RPO PCC; Commercial: Chamber of Commerce) → MEA Normal Attestation → ${country.shortName} Embassy / High Commission legalization in New Delhi → destination MOFA ratification (where applicable).`,
          tip: `Avoid wasting fees on an Apostille sticker for ${country.shortName}—send us your scan on WhatsApp first so we confirm the exact consular checklist.`,
        },
    quickFacts,
    verificationBox,
    rejectionReasons: {
      subtext: DEFAULT_REJECTION_SUBTEXT,
      items: [
        {
          reason: isApostille
            ? `Applying Embassy Legalization When Only MEA Apostille Is Needed for ${country.shortName}`
            : `Applying an MEA Apostille Sticker Instead of MEA Normal Attestation for ${country.shortName}`,
          howWePrevent: isApostille
            ? `We verify ${country.shortName}'s Hague treaty status so you get the faster, official MEA Apostille route.`
            : `We strictly submit ${country.shortName} files for MEA Normal Attestation followed by consular legalization in New Delhi.`,
        },
        {
          reason: "Laminated Original Degrees or Civil Certificates Rejected at Government Counters",
          howWePrevent:
            "We inspect your scan upfront and perform safe thermal delamination at our New Delhi desk before official stamping.",
        },
        {
          reason: `Name Spelling Mismatch or Missing Translation for ${country.shortName} Authorities`,
          howWePrevent: `We audit every character against your Indian Passport and coordinate ${translationLang} in the right order.`,
        },
      ],
    },
    feeTimeline: {
      officialFees: [
        {
          stage: isApostille
            ? "Ministry of External Affairs (MEA India) Hague Apostille"
            : "Ministry of External Affairs (MEA India) Normal Attestation",
          officialFee: isApostille
            ? "₹50 per document (Official MEA statutory fee)"
            : "₹0 (Gratis — MEA Normal Attestation statutory fee)",
          note: isApostille
            ? `Plus authorized MEA outsourcing center fee (~₹84–₹90/doc + ~₹3/page scan). QR-coded Hague Apostille accepted directly in ${country.shortName}.`
            : `Authorized MEA outsourcing center fee (~₹84–₹90/doc + ~₹3/page scan) applies. Mandatory prior to ${country.shortName} Embassy legalization in New Delhi.`,
        },
        ...(!isApostille
          ? [
              {
                stage: `${country.shortName} Embassy / High Commission Legalization (New Delhi)`,
                officialFee: "Official Embassy consular fee (varies by Educational / Personal / Commercial)",
                note: "Confirmed transparently in writing after reviewing your document scan.",
              },
            ]
          : []),
      ],
      serviceChargeNote:
        "Transparent pricing: Official government and Embassy statutory fees are clearly separated from our New Delhi handling, pre-check, and insured return courier charges.",
      indianTimeline: isApostille
        ? "Indian process (Notary + SDM + MEA Apostille): 2–4 working days · State HRD route (where requested): 2–4 weeks."
        : `Indian process (SDM/HRD + MEA Normal + ${country.shortName} Embassy New Delhi): 7–14 working days (SDM) or 3–5 weeks (State HRD).`,
      destinationTimeline: isApostille
        ? `No ${country.shortName} Embassy stamping needed—ready for immediate submission in ${country.shortName}.`
        : `Destination MOFA ratification in ${country.shortName} (where applicable): 3–7 working days.`,
    },
    embassyInfo: {
      embassyName: `Embassy / High Commission of ${country.shortName} in New Delhi`,
      location: isApostille
        ? "New Delhi Diplomatic Enclave (No routine Embassy legalization required for Hague Apostille)"
        : "New Delhi Diplomatic Enclave (Consular Legalization Section)",
      localRule: isApostille
        ? `Hague Apostille partner with India—official MEA QR-coded Apostille sticker replaces routine ${country.shortName} Embassy stamping.`
        : `Non-Hague destination—requires State HRD/SDM/Home (or Direct MEA for RPO PCC) / Chamber + MEA Normal Attestation before ${country.shortName} Embassy legalization in New Delhi.`,
      translationLang,
    },
    visaLinks,
    recentActivity: {
      documentType: isApostille
        ? "Degree Certificate & Birth/Marriage Certificate"
        : "Educational Degree & Personal Civil Certificate",
      visaType: `${country.shortName} Work / Study / Residence Filing`,
      routeSummary: isApostille
        ? "State HRD / Delhi SDM (RPO PCC: Direct) → MEA Hague Apostille"
        : `State HRD / SDM / Chamber → MEA Normal → ${country.shortName} Embassy (New Delhi) → MOFA (where applicable)`,
      note: "Processed from our Mayur Vihar Phase 1, New Delhi Desk.",
    },
    storyQuote: getRegionalStoryQuote(country),
  };
}

/**
 * Returns the complete FAQ array for ANY country in COUNTRY_DIRECTORY (all 72 countries).
 * - Uses handcrafted `country.faqs` for the 24 core destinations.
 * - Dynamically builds 4 accurate, country-specific FAQs from `country` + `getCountryMasterProfile(country)`
 *   for the remaining 48 destinations so every country page renders rich FAQs and emits valid FAQPage JSON-LD.
 */
export function getCountryFaqs(
  country: CountryDirectoryEntry
): Array<{ question: string; answer: string }> {
  if (country.faqs && country.faqs.length > 0) {
    return country.faqs;
  }

  const profile = getCountryMasterProfile(country);
  const isApostille = country.isApostilleMember;

  return [
    {
      question: isApostille
        ? `Does ${country.name} accept an Indian MEA Hague Apostille without Embassy attestation?`
        : `Does ${country.name} accept an Indian MEA Apostille, or is full Embassy Legalization required?`,
      answer: profile.warning.text,
    },
    {
      question: `What is the complete step-by-step attestation route for Indian documents going to ${country.shortName}?`,
      answer: isApostille
        ? `For ${country.name}: Educational degrees follow State HRD or Delhi SDM → MEA Hague Apostille; Personal civil certificates (Birth/Marriage) follow Notary → Delhi SDM or State Home Department → MEA Hague Apostille (official RPO/PSK Police Clearance Certificates go directly to MEA without SDM); Commercial documents follow Chamber of Commerce → MEA Hague Apostille (note: export invoices and customs papers may still require Embassy legalization under HCCH Article 1(3)).`
        : `For ${country.name}: Educational degrees follow State HRD or Delhi SDM → MEA Normal Attestation → ${country.shortName} Embassy / High Commission Legalization (New Delhi) → destination MOFA ratification (where applicable). Personal documents follow Notary → State Home / SDM (or Direct MEA for RPO/PSK PCC) → MEA Normal → ${country.shortName} Embassy. Commercial documents follow Chamber of Commerce → MEA Normal → ${country.shortName} Embassy.`,
    },
    {
      question: `How long does ${country.shortName} document ${isApostille ? "Apostille" : "attestation"} take and what are the official government fees?`,
      answer: `${profile.quickFacts.realisticTimeline}. Official fee structure: ${profile.quickFacts.officialFeeSummary}. ${profile.feeTimeline.serviceChargeNote}`,
    },
    {
      question: `How can I verify my ${country.shortName} ${isApostille ? "MEA Apostille" : "attested document"} online and check translation rules?`,
      answer: `${profile.verificationBox.summary} Translation requirement for ${country.shortName}: ${profile.embassyInfo.translationLang} (always complete Indian MEA ${isApostille ? "Apostille" : "Normal Attestation & Embassy legalization"} on the original certificate before certified translation).`,
    },
  ];
}

