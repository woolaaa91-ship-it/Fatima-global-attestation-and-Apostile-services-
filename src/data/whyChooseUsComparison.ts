/**
 * FATIMA GLOBAL ATTESTATION — Shared Data for `/why-choose-us`
 * Single Source of Truth used by both `WhyChooseUsComparisonPage.tsx` (React UI)
 * and `src/utils/seo.ts` (SSR metadata, WebPage/Speakable/ItemList/FAQPage JSON-LD, and <noscript> HTML).
 *
 * Safe to import in both Browser and Node.js (`server.ts`).
 */

export interface ComparisonRowItem {
  id: string;
  criterion: string;
  authorizedCenterTitle: string;
  authorizedCenterDetail: string;
  fatimaGlobalTitle: string;
  fatimaGlobalDetail: string;
  relatedLink?: {
    label: string;
    href: string;
  };
}

export interface RealApplicantScenario {
  id: string;
  tag: string;
  title: string;
  humanStakes: string;
  counterOutcome: string;
  fatimaGlobalSolution: string;
  relatedHref: string;
  relatedLabel: string;
}

export interface SelfCheckRiskFlag {
  id: string;
  label: string;
  shortReason: string;
  whatsappTag: string;
}

export interface WhyChooseUsFaqItem {
  question: string;
  answer: string;
}

export const WHY_CHOOSE_US_META = {
  path: "/why-choose-us",
  breadcrumbLabel: "Why Choose Us",
  // 59 chars — zero Google SERP truncation, strong brand + comparison intent
  seoTitle: "Fatima Global vs. Authorized Submission Counters | Advisory",
  // 159 chars — optimal 120-160 char snippet window with clear value + CTA cues
  metaDescription:
    "Compare Authorized Submission Counters with Fatima Global Attestation. See who handles laminated degrees, HRD vs. SDM routing, name mismatches & live tracking.",
  h1: "Fatima Global vs. Authorized Submission Counters: Which is Right for You?",
  subtitle:
    "We respect official government channels. But for complex documents, strict embassy rules, and personalized tracking, you need a dedicated expert advisory—not just a submission counter.",
} as const;

/**
 * Concise, neutral, quotable verdict formatted for fast human scanning
 * and AI Search citation (Google AI Overviews, ChatGPT Search, Perplexity, Claude).
 */
export const WHY_CHOOSE_US_DIRECT_VERDICT = {
  heading: "Quick Verdict: Authorized Submission Counter vs. Dedicated Advisory",
  summary:
    "Choose an Authorized Submission Counter when your original Indian certificates are unlaminated, match your passport spelling letter-for-letter, already carry the right State HRD pre-authentication, and only require standard intake or visa biometrics. Choose Fatima Global Attestation in New Delhi when you need pre-submission scan auditing, safe back-window lamination preparation, custom State HRD vs. Delhi SDM routing, certified translation sequencing, CCTV unboxing custody, or complex destination handling such as Germany APS, Saudi Arabia, UAE, or Italy DOV.",
  lastReviewedNote:
    "Reviewed by Azad K (Founder & Senior Attestation Specialist, New Delhi) against current Ministry of External Affairs (MEA) and HCCH guidelines.",
} as const;

export const WHY_CHOOSE_US_COMPARISON_ROWS: ComparisonRowItem[] = [
  {
    id: "scope",
    criterion: "Scope",
    authorizedCenterTitle: "Submission & Biometrics (Only)",
    authorizedCenterDetail:
      "Operates as an intake counter that collects prepared packets, captures visa biometrics, and forwards files to the MEA or embassy without correcting pre-existing paperwork flaws.",
    fatimaGlobalTitle: "End-to-End Advisory & Complex Routing",
    fatimaGlobalDetail:
      "Audits your entire authentication chain from university or municipal origin through State HRD or Delhi SDM, MEA Apostille/Attestation, sworn translation, and Embassy/MOFA legalization.",
    relatedLink: {
      label: "Check your exact document route",
      href: "/document-route-finder",
    },
  },
  {
    id: "pre-check",
    criterion: "Document Pre-Check",
    authorizedCenterTitle: "Standard checklist",
    authorizedCenterDetail:
      "Verifies basic packet presence at the window; hidden rejection triggers such as back-side plastic lamination, passport spelling gaps, or unaccepted seals often surface only after rejection.",
    fatimaGlobalTitle:
      "Deep verification (Lamination issues, name mismatches, APS eligibility)",
    fatimaGlobalDetail:
      "Pre-submission WhatsApp scan audit before you courier originals—flagging plastic lamination, name/DOB mismatches, missing registrar stamps, and Germany APS eligibility upfront.",
    relatedLink: {
      label: "Read Safe Lamination Removal Guide",
      href: "/guides/remove-lamination",
    },
  },
  {
    id: "routing",
    criterion: "Personalized Routing",
    authorizedCenterTitle: "One-size-fits-all",
    authorizedCenterDetail:
      "Follows fixed intake scripts without advising whether your destination embassy accepts fast-track Delhi SDM (2–3 working days) or strictly mandates issuing-state HRD.",
    fatimaGlobalTitle:
      "Custom routing (SDM vs. State HRD based on destination)",
    fatimaGlobalDetail:
      "Matches your exact visa category and destination country—routing Saudi work visas and Italy DOV through issuing-state HRD while using fast Delhi SDM where legally accepted.",
    relatedLink: {
      label: "Compare State HRD & SDM routes",
      href: "/services/state-hrd-home-department-attestation",
    },
  },
  {
    id: "safety",
    criterion: "Document Safety",
    authorizedCenterTitle: "Standard processing",
    authorizedCenterDetail:
      "High-volume counter intake and bulk batch transfer with standard paper receipts and limited visibility into how irreplaceable original certificates are stored between stages.",
    fatimaGlobalTitle: "Video Proof of Unboxing & Secure Lockers",
    fatimaGlobalDetail:
      "CCTV unboxing video shared on WhatsApp upon arrival in New Delhi, individual acid-free rigid sleeves (zero staples or holes), and overnight fire-safe steel locker custody.",
    relatedLink: {
      label: "Inspect Document Safety Protocol",
      href: "/document-safety",
    },
  },
  {
    id: "tracking",
    criterion: "Tracking",
    authorizedCenterTitle: "Generic SMS/Email",
    authorizedCenterDetail:
      "Automated status alerts such as 'In Process' or 'Dispatched' with no human coordinator to call and no high-resolution stamp proof before return courier.",
    fatimaGlobalTitle: "Live FGA Tracking Dashboard",
    fatimaGlobalDetail:
      "Dedicated FGA Tracking ID showing every milestone (Intake, HRD/SDM, MEA, Embassy/MOFA) plus high-resolution WhatsApp photo proof of your stamped document before insured dispatch.",
    relatedLink: {
      label: "Open Live FGA Tracking",
      href: "/track-document",
    },
  },
  {
    id: "complex-cases",
    criterion: "Complex Cases",
    authorizedCenterTitle: "Limited assistance",
    authorizedCenterDetail:
      "Cannot guide applicants through HCCH Article 12 treaty exceptions (Germany/China), bereaved family claims, translation ordering, or university registrar verification delays.",
    fatimaGlobalTitle:
      "Dedicated Expert Team (Germany APS, Saudi Claims)",
    fatimaGlobalDetail:
      "Hands-on New Delhi specialists personally supervised by Azad K—handling Germany APS & ZAB rules, Saudi Warisa/Wakala death claims, 26+ language translations, and multi-state HRD.",
    relatedLink: {
      label: "Explore Common Problems & Solutions",
      href: "/guides/documentation-problems-solutions",
    },
  },
];

export const REAL_APPLICANT_SCENARIOS: RealApplicantScenario[] = [
  {
    id: "laminated-degree",
    tag: "Scenario 01 · Irreplaceable Originals",
    title: "The Laminated Degree Before an International Joining Date",
    humanStakes:
      "Your university degree represents years of hard work and your family's investment—yet peeling lamination at home with an iron or blade can rip the paper fibers or ruin the front hologram permanently.",
    counterOutcome:
      "An Authorized Submission Counter sees plastic lamination on the reverse side and immediately returns the packet—leaving you to risk damaging the original at a local shop.",
    fatimaGlobalSolution:
      "Our Mayur Vihar Phase 1, New Delhi desk inspects the plastic film via WhatsApp scan first, safely opens a clean back-only stamping window without touching front ink or holograms, and completes MEA/Embassy stamping.",
    relatedHref: "/guides/remove-lamination",
    relatedLabel: "See Safe Back-Window Lamination Proof",
  },
  {
    id: "name-mismatch",
    tag: "Scenario 02 · Hidden Rejection Risk",
    title: "A Single Initial or Middle-Name Difference on Your Passport",
    humanStakes:
      "An initial like 'R. Kumar' on a Birth Certificate versus 'Rajesh Kumar' on a Passport seems minor until a foreign immigration officer puts your visa on hold weeks before travel.",
    counterOutcome:
      "Standard counters either turn you away without explaining the legal remedy, or forward the mismatched certificate as-is—resulting in wasted fees and a painful embassy query.",
    fatimaGlobalSolution:
      "We catch spelling and date-of-birth discrepancies during your pre-submission scan audit and tell you honestly whether a One-and-the-Same Affidavit, Tehsildar certificate, or Gazette update is needed before submission.",
    relatedHref: "/guides/name-mismatch-affidavit-apostille",
    relatedLabel: "Read Name Mismatch & Affidavit Guide",
  },
  {
    id: "wrong-stamp-trap",
    tag: "Scenario 03 · Strict Treaty & Embassy Rules",
    title: "Buying an Apostille for Saudi Arabia or Germany by Mistake",
    humanStakes:
      "Applicants frequently lose 2–4 weeks and thousands of rupees getting an MEA Apostille sticker for Germany or Saudi Arabia—only to discover neither country accepts standard Indian Apostilles.",
    counterOutcome:
      "An intake counter simply processes whatever form you select at the window; it does not audit HCCH Article 12 objections (Germany/China) or mandatory issuing-state HRD rules (Saudi/Italy DOV).",
    fatimaGlobalSolution:
      "Azad K's desk verifies treaty rules and destination authority mandates on Day 1—routing your file cleanly through APS, State HRD, Embassy, or MOFA so every stamp is legally valid abroad.",
    relatedHref: "/guides/documentation-problems-solutions",
    relatedLabel: "View Treaty & Rejection Rules",
  },
];

export const SELF_CHECK_RISK_FLAGS: SelfCheckRiskFlag[] = [
  {
    id: "laminated",
    label: "My degree, birth, or marriage certificate is plastic-laminated",
    shortReason: "Requires safe back-window delamination before MEA/Embassy stamping",
    whatsappTag: "Laminated original certificate",
  },
  {
    id: "mismatch",
    label: "Name, initial, parent's name, or DOB differs slightly from my passport",
    shortReason: "Needs pre-submission mismatch audit (Affidavit / Tehsildar / Gazette check)",
    whatsappTag: "Name or DOB spelling difference",
  },
  {
    id: "strict-country",
    label: "Destination is Germany, Saudi Arabia, UAE, Qatar, Kuwait, China, or Italy DOV",
    shortReason: "Strict bilateral, HRD, Cultural Attaché, APS, or MOFA rules apply",
    whatsappTag: "Strict destination embassy / HRD / APS rule",
  },
  {
    id: "translation",
    label: "I also need certified or sworn translation in a foreign language",
    shortReason: "Translation order (before vs. after Apostille) varies by country",
    whatsappTag: "Certified / sworn translation sequencing",
  },
  {
    id: "remote-urgent",
    label: "I live outside New Delhi or have a tight university/joining deadline",
    shortReason: "Requires CCTV unboxing, insured Pan-India courier & live milestone tracking",
    whatsappTag: "Remote Pan-India / urgent joining timeline",
  },
];

export const WHEN_TO_CHOOSE_AUTHORIZED = [
  "You have a straightforward visa application with zero document discrepancies.",
  "Your original certificates are unlaminated, undamaged, and match your passport spelling letter-for-letter.",
  "You already hold the exact State HRD or pre-authentication stamp required and simply need counter drop-off or in-person visa biometrics.",
];

export const WHEN_TO_CHOOSE_FATIMA_GLOBAL = [
  "You have a laminated degree, birth, or marriage certificate that needs safe back-window preparation before MEA stamping.",
  "There is a name, surname, initial, or date-of-birth mismatch between your certificate and passport.",
  "You are applying for a strict or non-standard destination such as Germany (APS / Article 12 rules), Saudi Arabia (HRD + Cultural Attaché + MOFA), UAE, Qatar, or Italy DOV.",
  "You need certified or sworn translation in the exact legally required order (before vs. after Apostille).",
  "You have a tight joining date or university intake and cannot afford a multi-week rejection or risky handling of irreplaceable originals.",
];

export const FOUNDER_COMPARISON_QUOTE = {
  quote:
    "We don't replace the government. We stand beside you to ensure your documents are flawless before they reach the government.",
  author: "Azad K",
  role: "Founder & Senior Attestation Specialist · Fatima Global Attestation, New Delhi",
} as const;

export const WHY_CHOOSE_US_FAQS: WhyChooseUsFaqItem[] = [
  {
    question: "Can I submit my documents directly to the MEA?",
    answer:
      "No, MEA requires submission through authorized agencies. However, for complex state-level verifications (HRD, SDM) and embassy rules, private advisories like ours save you from multiple rejections.",
  },
  {
    question: "Why should I pay a service fee if I can go to a cheaper center?",
    answer:
      "You pay for zero rejections, safe handling of your irreplaceable originals, and expert routing that a standard submission counter does not provide.",
  },
  {
    question:
      "Does Fatima Global Attestation replace Authorized Submission Counters for visa biometrics?",
    answer:
      "No. Authorized Submission Counters handle in-person visa biometrics and basic packet intake for official missions. Fatima Global Attestation is an independent private documentation consultancy that prepares, audits, pre-authenticates (State HRD/SDM), translates, and coordinates MEA Apostille or Embassy legalization beforehand—so your file passes smoothly without counter rejections.",
  },
  {
    question:
      "Can I verify whether I need State HRD, Delhi SDM, or lamination preparation before paying?",
    answer:
      "Yes. Share a clear scan or photo of your certificate on WhatsApp with our Mayur Vihar Phase 1, New Delhi desk. We verify lamination risk, name alignment, and destination-country routing upfront with zero obligation before you spend a rupee or courier your originals.",
  },
  {
    question:
      "How do I verify that my MEA Apostille or Embassy stamp processed by Fatima Global is 100% genuine?",
    answer:
      "Every Indian MEA Hague Apostille carries an official QR code and unique Document ID verifiable directly on the Government of India e-Sanad portal (esanad.nic.in/eregister), and UAE MOFA attestations verify directly on verify.mofa.gov.ae. We share high-resolution WhatsApp proof of your stamped original before return dispatch so you can verify it yourself.",
  },
  {
    question:
      "What happens to my original certificates while they are in Fatima Global's custody in New Delhi?",
    answer:
      "Upon arrival at our Mayur Vihar Phase 1 office, your sealed parcel is opened under CCTV camera and the unboxing video is shared with you on WhatsApp. Originals are stored in individual acid-free rigid sleeves (never stapled or punched), locked overnight in fire-safe steel cabinets, and returned via insured, tracked courier.",
  },
];
