import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  FileSearch,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Globe2,
  GraduationCap,
  Users,
  Briefcase,
  Compass,
  ClipboardCheck,
  CalendarClock,
  Phone,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import { PROBLEM_GUIDES } from "../data/problemGuides";
import {
  scrollToSectionById,
  useAccordionScrollAnchor,
} from "../utils/modalHistory";
import { FAQAccordion, FAQItem } from "./FAQAccordion";
import { DisclaimerBox } from "./DisclaimerBox";
import { QuoteForm } from "./QuoteForm";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SecretAgentScuttle } from "./SecretAgentScuttle";
import { BookPriorityCallModal } from "./BookPriorityCallModal";

interface DocumentationProblemsGuidePageProps {
  onNavigate: (path: string) => void;
  mode?: "guides" | "checklists";
}

export const DOCUMENTATION_PROBLEMS_FAQS: FAQItem[] = [
  {
    question: "Why is my document rejected by MEA or the Embassy?",
    answer:
      "Documents are usually rejected due to lamination, name/DOB mismatches between Passport and Degree, unclear seals, or wrong routing (e.g., using SDM when HRD is required).",
  },
  {
    question:
      "What should I do if my name or Date of Birth differs between my Passport and Degree Certificate?",
    answer:
      "For minor spelling or initial variations (such as 'Mohd Ali' vs. 'Mohammad Ali'), a Notarized + Delhi SDM + MEA 'One and the Same Person Affidavit' is accepted by many countries. However, strict authorities like Italy VFS New Delhi reject plain affidavits and require a Tehsildar 'One and the Same' certificate, while Gulf employers often request a Gazette Notification or university reissue. For a Date of Birth mismatch, an affidavit alone is rarely accepted—align your Birth Certificate, 10th Board record, or Passport first before attesting.",
  },
  {
    question:
      "Is the original certificate mandatory for MEA Apostille and Embassy Attestation, or can a photocopy be used?",
    answer:
      "For Educational certificates (Degree, Diploma, Marksheet) and Personal civil certificates (Birth, Marriage, PCC, Death), the Ministry of External Affairs (MEA) and Foreign Embassies strictly require the ORIGINAL physical certificate. Plain photocopies (Xerox) cannot be Apostilled or Embassy-attested. Notarized true copies are only accepted for specific supporting items such as passport copies, select corporate experience letters, or Chamber-endorsed commercial copies.",
  },
  {
    question:
      "Should I get my documents translated BEFORE or AFTER MEA Apostille or Embassy Attestation?",
    answer:
      "For English certificates going to Hague Apostille countries (Italy, Spain, France, Portugal, Netherlands, Poland), always get the MEA Apostille FIRST on the original Indian document, and THEN get a certified/sworn translation covering both the certificate AND the MEA Apostille sticker. If your source certificate is in an Indian regional language (Hindi, Marathi, Gujarati, Tamil, Urdu, Punjabi, Malayalam), get a certified English translation first before proceeding with Notary/SDM/MEA.",
  },
  {
    question:
      "Why do Indian documents get rejected during MEA Apostille or Embassy Attestation?",
    answer:
      "The 5 most common rejection reasons are: (1) plastic lamination sealing the back of the certificate so stamps cannot touch paper; (2) using Delhi SDM when issuing-state HRD is mandatory (such as Saudi Arabia, Italy VFS DOV, or UAE MOE); (3) applying for an MEA Apostille for countries that do not accept Indian Apostilles (UAE, Qatar, Kuwait, Saudi Arabia, Germany); (4) missing Registrar signatures or blurred old seals; and (5) missing supporting papers like final marksheets or passport copy.",
  },
  {
    question:
      "What makes up the total cost of Document Attestation or Apostille in India?",
    answer:
      "A transparent quotation has up to 5 itemized components: (1) Official MEA Government Fee (₹50 per document); (2) State HRD, Delhi SDM, or Chamber of Commerce pre-authentication and RAC handling charges; (3) Foreign Embassy Consular Fee (only for Non-Hague embassy legalization countries); (4) Optional Certified or Sworn Translation charges; and (5) Insured tracked return courier. Always ask for an itemized written estimate before couriering originals.",
  },
  {
    question:
      "How can I protect myself from fake agents and verify that my MEA Apostille or MOFA stamp is 100% genuine?",
    answer:
      "Never hand over original certificates without a written receipt and clear physical office details. Once processed, verify your MEA Apostille sticker directly on the official Government of India portal (mea.gov.in / esanad.nic.in) using the Document ID next to 'no.' on the sticker—and for UAE/Gulf documents, verify the MOFA stamp on the destination Ministry's official portal.",
  },
  {
    question:
      "Can I submit my certificate directly to MEA without State HRD, Delhi SDM, or Home Department attestation?",
    answer:
      "No. The Ministry of External Affairs (MEA) never authenticates a raw Indian certificate directly. Every document must first be pre-authenticated by the appropriate state or trade authority—State HRD or Delhi SDM for educational certificates, State Home Department or Delhi SDM for personal certificates, and Chamber of Commerce for commercial documents—and state stamps must come from the document's issuing state (not your current state of residence).",
  },
  {
    question:
      "Why was my local police station PCC rejected, and how long is an Indian PCC valid?",
    answer:
      "Most foreign embassies, VFS centres, and MEA Apostille desks strictly require a Police Clearance Certificate (PCC) issued by the Regional Passport Office (RPO / Passport Seva Kendra) or an authorized State Police/Home Department channel—informal letters from a local police station are routinely rejected. Additionally, most embassies treat a PCC as valid for only 6 months (and 3 months for certain visas) from the date of issue; if older, you must obtain a fresh PCC before legalization.",
  },
  {
    question:
      "Why do Power of Attorney (POA) documents get rejected during Notary, MEA, or Embassy attestation?",
    answer:
      "POAs are commonly rejected due to using the wrong format (mixing up Personal/NRI POA with Corporate POA), missing two independent witness signatures with ID details, omitting the executant's passport number, lacking a Board Resolution for company POAs, or missing proper Advocate Notary attestation before Delhi SDM / Chamber of Commerce and MEA stamping.",
  },
  {
    question:
      "What if e-Sanad shows 'Issuing Authority Not Found' or I selected the wrong service (Apostille vs. Normal Attestation)?",
    answer:
      "If e-Sanad displays 'Issuing Authority Not Found', your university or state board is not digitally integrated with NIC yet—switch directly to the physical Notary + Delhi SDM / State HRD + MEA route for the exact same official MEA QR sticker. If you accidentally chose Normal Attestation for a Hague country (like Italy, Spain, France) or Apostille for a Non-Hague or Embassy-Required country (like UAE, Qatar, Saudi Arabia, or Germany), we verify the exact treaty rule and correct your submission pathway so you avoid rejection.",
  },
];

interface ProblemSectionData {
  id: string;
  number: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  customerQuote: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  rules: { heading: string; detail: string }[];
  warningNote?: string;
  whatsappText: string;
  relatedLinks: { label: string; href: string }[];
}

const MISSING_PROBLEM_SOLUTIONS: ProblemSectionData[] = [
  {
    id: "name-dob-mismatch",
    number: "01",
    shortLabel: "Name / DOB Mismatch",
    eyebrow: "Identity & Spelling Discrepancies",
    title: "Name or Date of Birth Mismatch Between Passport & Certificate",
    customerQuote:
      "My passport says 'Mohd Ali (12-05-1998)' while my degree says 'Mohammad Ali (12-05-1997)'. Will my attestation be rejected?",
    summary:
      "A single missing middle name, expanded initial, or 1-year Date of Birth difference can stall a visa file after you have already paid university or embassy fees. The right legal fix depends on whether it is a minor spelling variation or a Date of Birth conflict.",
    imageSrc: "/assets/illustrations/name-dob-mismatch-solution.webp",
    imageAlt:
      "Fatima Global Name & DOB Mismatch Fix - Indian passport and degree certificate illustrating spelling discrepancy between Mohd Ali and Mohammad Ali",
    imageWidth: 600,
    imageHeight: 351,
    rules: [
      {
        heading: "Minor Initials / Spelling Difference (Most Hague Countries)",
        detail:
          "A Notarized + Delhi SDM + MEA 'One and the Same Person Affidavit' (linking passport name and certificate name) is widely accepted when paired with your attested original.",
      },
      {
        heading: "Strict Embassy Exceptions (Italy VFS, UAE & Saudi Employment)",
        detail:
          "Italy VFS New Delhi rejects plain notary affidavits and requires a Tehsildar-issued 'One and the Same' certificate. Strict Gulf employers often require an Official Gazette Notification or corrected university reissue.",
      },
      {
        heading: "Date of Birth (DOB) Mismatch",
        detail:
          "Affidavits almost never override a DOB conflict between your Passport and Birth/Degree record. Align the incorrect record first via Municipal Birth Registry, 10th Board, or Passport Seva before spending on Embassy fees.",
      },
    ],
    warningNote:
      "Never pay for MEA or Embassy stamping on mismatched documents before confirming your receiving country's exact mismatch rule—send both scans on WhatsApp for a pre-submission audit.",
    whatsappText:
      "Hello Fatima Global Attestation, I have a Name or Date of Birth mismatch between my Passport and certificate. Please review my scans and guide the accepted correction route.",
    relatedLinks: [
      { label: "Notary & Affidavit Attestation", href: "/services/notary-public" },
      {
        label: "Personal Document Attestation",
        href: "/personal-document-attestation",
      },
    ],
  },
  {
    id: "original-vs-photocopy",
    number: "02",
    shortLabel: "Original vs. Photocopy",
    eyebrow: "Physical Document Eligibility",
    title: "Original Certificate vs. Photocopy (Xerox / True Copy)",
    customerQuote:
      "Do I really have to send my original degree or birth certificate, or can you attest a photocopy?",
    summary:
      "Worrying about sending your irreplaceable original certificate is completely natural. However, knowing exactly when the original is legally mandatory saves you from paying for useless notarized Xerox copies that embassies reject on sight.",
    imageSrc: "/assets/illustrations/original-vs-photocopy-attestation.webp",
    imageAlt:
      "Fatima Global Original vs Photocopy Attestation - Indian applicant comparing original paper certificate with xerox copy under MEA stamping rules",
    imageWidth: 600,
    imageHeight: 351,
    rules: [
      {
        heading: "Original Certificate Strictly Mandatory",
        detail:
          "MEA Apostille, State HRD, and Foreign Embassy Legalization on Degrees, Diplomas, Marksheets, Birth, Marriage, Death, and Police Clearance Certificates (PCC) ALWAYS require the original physical paper.",
      },
      {
        heading: "When Notarized True Copy (Photocopy) Works",
        detail:
          "Valid only for supporting attachments (Passport copy, Offer Letter, Visa copy), select Experience Certificates where permitted, or specific Commercial documents endorsed by a Chamber of Commerce.",
      },
      {
        heading: "Digital QR Certificates (CRS Municipal / DigiLocker)",
        detail:
          "Digitally signed Municipal Birth/Marriage certificates and verifiable QR-coded extracts can be printed cleanly on crisp A4 paper and processed through Delhi SDM + MEA when verified.",
      },
    ],
    whatsappText:
      "Hello Fatima Global Attestation, I want to check whether my specific document requires the physical original or if a certified true copy / digital print is accepted.",
    relatedLinks: [
      { label: "Our Original Document Safety Protocol", href: "/document-safety" },
      { label: "MEA Apostille Services India", href: "/services/apostille" },
    ],
  },
  {
    id: "translation-sequence",
    number: "03",
    shortLabel: "Translation Order",
    eyebrow: "Exact Legalization Sequence",
    title: "Translation Before or After Attestation? (Avoid Double Fees)",
    customerQuote:
      "Should I get my degree or birth certificate translated into Italian/German/Spanish/Arabic first, or get MEA Apostille first?",
    summary:
      "Getting the translation order wrong is one of the most expensive mistakes applicants make. If you translate a certificate before MEA Apostille for Europe, the Apostille sticker itself is missing from the translation—forcing you to pay twice.",
    imageSrc: "/assets/illustrations/translation-before-or-after-attestation.webp",
    imageAlt:
      "Fatima Global Translation & Attestation Sequence - Workflow diagram showing when to complete sworn document translation relative to MEA Apostille",
    imageWidth: 600,
    imageHeight: 351,
    rules: [
      {
        heading: "English Certificate → European / Hague Country (Also Translate the Apostille Sticker!)",
        detail:
          "STEP 1: Complete State HRD / SDM + MEA Apostille on the original Indian document FIRST. STEP 2: Commission a certified or sworn translation covering BOTH the original certificate AND the MEA Apostille sticker on the reverse—forgetting to translate the Apostille sticker causes instant rejection at foreign offices.",
      },
      {
        heading: "Regional Indian Language Certificate (Hindi, Marathi, Tamil, Urdu, Gujarati, Punjabi, Malayalam)",
        detail:
          "STEP 1: Prepare a certified English translation matched to your Passport spelling FIRST. STEP 2: Proceed with Notary, SDM / State Home Department, and MEA / Embassy stamping.",
      },
      {
        heading: "Non-Hague & Embassy-Required Gulf Destinations (UAE, Saudi Arabia, Qatar, Kuwait)",
        detail:
          "Complete HRD / SDM → MEA → Foreign Embassy legalization on the original first. Add certified Arabic translation only if your receiving ministry, court, or employer explicitly requires Arabic.",
      },
    ],
    whatsappText:
      "Hello Fatima Global Attestation, please confirm the exact Translation + Apostille/Attestation order for my document and destination country.",
    relatedLinks: [
      {
        label: "Certified & Sworn Translation Services",
        href: "/services/document-translation",
      },
      { label: "Explore 120+ Country Rules", href: "/countries" },
    ],
  },
  {
    id: "rejected-documents",
    number: "04",
    shortLabel: "Avoid Rejections",
    eyebrow: "Pre-Submission Quality Audit",
    title: "Incomplete or Wrong Documents — Why Applications Get Rejected",
    customerQuote:
      "My file was returned rejected because of missing papers, lamination, or wrong stamps. How do I pass on the first attempt?",
    summary:
      "Embassies, HRD desks, and MEA counters do not fix small paperwork errors—they simply return the file rejected, costing you weeks of missed admission or joining dates. Our pre-submission WhatsApp scan audit catches all 5 triggers before you courier.",
    imageSrc: "/assets/illustrations/incomplete-rejected-documents-check.webp",
    imageAlt:
      "Fatima Global Attestation Rejection Reasons - Indian applicant reviewing common rejection causes including missing papers, wrong format, and name mismatch",
    imageWidth: 600,
    imageHeight: 351,
    rules: [
      {
        heading: "Submitted Directly to MEA Without State Pre-Authentication",
        detail:
          "The Ministry of External Affairs never stamps raw certificates directly. Every document must first be verified by State HRD / Delhi SDM (educational), State Home Dept / Delhi SDM (personal), or Chamber of Commerce (commercial) before MEA submission.",
      },
      {
        heading: "Wrong State Department Stamp or Using SDM Where HRD Is Mandatory",
        detail:
          "State HRD or Home Department stamps must come from the exact state that issued the document (not where you currently live). Likewise, Saudi Arabia employment, Italy VFS DOV, and UAE MOE strictly mandate issuing-state HRD rather than Delhi SDM.",
      },
      {
        heading: "Plastic Lamination on Back of Certificate",
        detail:
          "Government stamps and QR stickers cannot legally be placed on plastic film. Never peel lamination at home (it tears paper ink); use professional controlled thermal back-window opening.",
      },
      {
        heading: "Requesting Apostille for Non-Accepting Countries (UAE, Qatar, Saudi, Germany)",
        detail:
          "UAE, Qatar, Kuwait, Saudi Arabia, China, and Germany (HCCH Article 12 objection) do NOT accept Indian MEA Apostilles. Sending an Apostille stamp to UAE or Gulf destinations leads to automatic refusal—they require Embassy + MOFA legalization.",
      },
      {
        heading: "Missing Supporting Papers or Unclear Registrar Seal",
        detail:
          "Keep passport copy, all semester/final marksheets, and offer/admission letters ready. Faint or unsigned provisional degrees must be verified before physical submission.",
      },
    ],
    whatsappText:
      "Hello Fatima Global Attestation, please perform a pre-submission WhatsApp scan audit of my documents so they are not rejected.",
    relatedLinks: [
      {
        label: "Learn More: Safe Lamination Removal",
        href: "/guides/remove-lamination",
      },
      {
        label: "Learn More: State HRD vs. SDM",
        href: "/services/state-hrd-home-department-attestation",
      },
      {
        label: "Learn More: UAE & Embassy Legalization",
        href: "/services/embassy-legalization",
      },
    ],
  },
  {
    id: "total-cost-breakdown",
    number: "05",
    shortLabel: "Total Cost Breakdown",
    eyebrow: "Zero Hidden Charges",
    title: "What Will Be the Total Cost? (Transparent Itemized Structure)",
    customerQuote:
      "Why do different agents quote wildly different prices? What are the real government fees vs. service charges?",
    summary:
      "There is no single flat price for every country and state—State HRD fees, Embassy consular tariffs, and translation page counts differ. A genuine consultancy always separates official government fees from handling and courier costs upfront.",
    imageSrc: "/assets/illustrations/transparent-attestation-cost-guide.webp",
    imageAlt:
      "Fatima Global Transparent Attestation Pricing - Itemized cost breakdown covering official MEA fee, state authentication, embassy fee, translation, and insured courier",
    imageWidth: 1200,
    imageHeight: 670,
    rules: [
      {
        heading: "1. Official MEA Government Fee (Fixed Nationwide)",
        detail:
          "Official MEA statutory fees are ₹50 per document for Physical Hague Apostille, ₹0 (Gratis) for Physical Normal Attestation, and ₹40 for e-Sanad Normal Attestation (nominal authorized RAC handling fee applies separately).",
      },
      {
        heading: "2. State Pre-Authentication & RAC Handling",
        detail:
          "Notary + Delhi SDM is fast and predictable; State HRD or Chamber of Commerce charges vary depending on your issuing state university or chamber board.",
      },
      {
        heading: "3. Foreign Embassy Consular Fee (Non-Hague Only)",
        detail:
          "Applicable only when your destination requires Embassy + MOFA legalization (such as UAE, Saudi Arabia, Qatar, Kuwait, China). Hague Apostille countries have NO embassy fee.",
      },
      {
        heading: "4. Optional Translation & Insured Tracked Courier",
        detail:
          "Quoted strictly per page/language if needed, plus insured BlueDart/DTDC/DHL return shipping—confirmed in writing before we start.",
      },
    ],
    whatsappText:
      "Hello Fatima Global Attestation, please share a transparent itemized cost estimate for my document type and destination country.",
    relatedLinks: [
      { label: "Check Country-Wise Rules & Fees", href: "/countries" },
      { label: "Embassy Legalization Services", href: "/services/embassy-legalization" },
    ],
  },
  {
    id: "avoid-fake-agents",
    number: "06",
    shortLabel: "Avoid Fake Agents",
    eyebrow: "Trust & Official Verification",
    title: "How to Avoid Fake Agents & Verify Genuine Attestation",
    customerQuote:
      "How do I trust a consultancy with my original degree, and how can I be 100% sure the stamps are real?",
    summary:
      "Your degree, birth, or marriage certificate represents years of hard work. Fake stamps can trigger a permanent visa ban. Protect yourself by following a strict 4-step verification discipline before and after processing.",
    imageSrc: "/assets/illustrations/avoid-fake-agents-genuine-service.webp",
    imageAlt:
      "Fatima Global Document Safety & Scam Protection - Verification shield protecting Indian applicants from unverified fake attestation brokers",
    imageWidth: 600,
    imageHeight: 381,
    rules: [
      {
        heading: "Insist on Physical Office Proof & CCTV Unboxing",
        detail:
          "Before couriering originals, verify a real physical office address (our desk operates in Mayur Vihar Phase 1, New Delhi) and receive CCTV unboxing confirmation + written FGA tracking receipt.",
      },
      {
        heading: "Zero Staples, Zero Punching, Acid-Free Sleeves",
        detail:
          "Original certificates should never be stapled or hole-punched by an agent. Damaged security watermarks can cause rejection at European and Gulf embassies.",
      },
      {
        heading: "Verify Your MEA QR Sticker Yourself Online",
        detail:
          "Once stamped, scan the MEA QR code or enter the 'no.' Document ID directly on mea.gov.in / esanad.nic.in before paying final dispatch balance or submitting to VFS.",
      },
      {
        heading: "Verify UAE / Gulf MOFA Stamps on Official Portals",
        detail:
          "Always confirm UAE MOFA and Gulf Embassy stickers on the respective destination Ministry portal for complete peace of mind.",
      },
    ],
    whatsappText:
      "Hello Fatima Global Attestation, I want to verify your New Delhi office details and document safety process before sending my originals.",
    relatedLinks: [
      { label: "Verify MEA Apostille Online", href: "/verify/apostille-certificate" },
      { label: "Verify UAE / Gulf MOFA Stamp", href: "/mofa-verification" },
      { label: "Track Your Order Live", href: "/track-document" },
    ],
  },
  {
    id: "pcc-rejection-validity",
    number: "07",
    shortLabel: "PCC Rejected / Expired",
    eyebrow: "Police Clearance Certificate (PCC) Issues",
    title: "PCC from Local Police Station Rejected or More Than 6 Months Old?",
    customerQuote:
      "My local police station PCC was rejected at VFS, or my RPO PCC is already over 6 months old — what should I do?",
    summary:
      "Police Clearance Certificates (PCC) have strict issuing-authority and recency rules. Submitting an informal local thana certificate or an expired PCC causes instant visa rejection—we verify your PCC source and validity window before you spend on MEA or Embassy fees.",
    imageSrc: "/assets/illustrations/pcc-rejected-expired-guide.webp",
    imageAlt:
      "Fatima Global PCC Rejection & Expiry Fix - Indian applicant comparing rejected local police or expired 6-month PCC with a valid fresh RPO Passport PCC for MEA Apostille",
    imageWidth: 720,
    imageHeight: 402,
    rules: [
      {
        heading: "Local Police Station PCC Rejected → Use RPO / Passport Seva PCC",
        detail:
          "For foreign employment, residence, Portugal/Europe visas, Israel, and Gulf migration, MEA and Embassies strictly require a Regional Passport Office (RPO / Passport Seva Kendra) PCC—or official State Police + Home Department PCC where permitted—not a local police station letter.",
      },
      {
        heading: "PCC More Than 6 Months Old → Obtain a Fresh PCC First",
        detail:
          "While an MEA Apostille sticker itself has no expiry, most embassies and immigration offices reject any PCC older than 6 months (and 3 months for select European visas). Always secure a fresh RPO PCC before paying for Apostille or Embassy legalization.",
      },
      {
        heading: "Fast-Track MEA Apostille & Embassy Legalization on Fresh PCC",
        detail:
          "Once your fresh RPO PCC is issued, our New Delhi desk processes MEA Apostille (for Hague countries) or MEA + Foreign Embassy attestation promptly so your visa timeline stays intact.",
      },
    ],
    warningNote:
      "Share a photo of your existing PCC on WhatsApp before couriering—we confirm in 2 minutes whether it is acceptable for MEA/Embassy stamping or if a fresh RPO PCC is required.",
    whatsappText:
      "Hello Fatima Global Attestation, I want to check whether my Police Clearance Certificate (PCC) is valid for MEA Apostille / Embassy attestation or if I need a fresh RPO PCC.",
    relatedLinks: [
      {
        label: "Learn More: Personal Document Attestation",
        href: "/personal-document-attestation",
      },
      {
        label: "Learn More: MEA Apostille Services",
        href: "/services/apostille",
      },
      {
        label: "Learn More: Embassy Legalization",
        href: "/services/embassy-legalization",
      },
    ],
  },
  {
    id: "poa-format-rejection",
    number: "08",
    shortLabel: "POA Format Rejected",
    eyebrow: "Power of Attorney (POA) Compliance",
    title: "Power of Attorney (POA) Format Rejected by Notary, MEA, or Embassy?",
    customerQuote:
      "My Power of Attorney was returned because of formatting, witness, or notarization mistakes. What is the exact accepted structure?",
    summary:
      "Power of Attorney (POA) documents for NRI property sales, banking, litigation, or overseas corporate authorization are scrutinized line by line. Fixing the drafting structure, stamp paper, and witness clauses upfront prevents costly re-execution.",
    imageSrc: "/assets/illustrations/poa-format-rejection-guide.webp",
    imageAlt:
      "Fatima Global POA Format Rejection Fix - Indian applicant reviewing wrong Power of Attorney draft versus verified POA format with witnesses, Advocate Notary, and MEA stamp",
    imageWidth: 720,
    imageHeight: 402,
    rules: [
      {
        heading: "Personal / NRI POA vs. Commercial Corporate POA",
        detail:
          "Never use a personal POA template for a company authorization (or vice versa). Personal POAs require executant passport details, clear scope of powers, and two independent witnesses with IDs; Corporate POAs must be on company letterhead backed by a signed Board Resolution and Chamber of Commerce attestation.",
      },
      {
        heading: "Proper Advocate Notary & Delhi SDM / Chamber Pre-Authentication",
        detail:
          "MEA rejects unnotarized or improperly executed POAs. Ensure the executant and two witnesses sign properly before an authorized Advocate Notary Public, followed by Delhi SDM (personal POA) or Chamber of Commerce (commercial POA) before MEA Apostille or Embassy attestation.",
      },
      {
        heading: "NRI Executing POA Outside India? Check Embassy Rules First",
        detail:
          "If the executant lives abroad and needs the POA for use in India, it usually requires attestation at the local Indian Embassy/Consulate or Hague Apostille in the country of residence—followed by local adjudication in India.",
      },
    ],
    whatsappText:
      "Hello Fatima Global Attestation, please review my Power of Attorney (POA) draft/format and guide me on the correct Notary, SDM/Chamber, and MEA attestation steps.",
    relatedLinks: [
      {
        label: "Learn More: Notary Public & Affidavit Guide",
        href: "/services/notary-public",
      },
      {
        label: "Learn More: Personal & NRI POA Attestation",
        href: "/personal-document-attestation",
      },
      {
        label: "Learn More: Commercial POA & Chamber",
        href: "/services/commercial-document-attestation",
      },
    ],
  },
  {
    id: "esanad-service-authority-errors",
    number: "09",
    shortLabel: "e-Sanad Errors",
    eyebrow: "Online e-Sanad Portal Troubleshooting",
    title: "e-Sanad 'Authority Not Found' or Selected Wrong Service (Apostille vs. Attestation)?",
    customerQuote:
      "e-Sanad says 'Issuing Authority Not Found' for my university—or I accidentally selected Normal Attestation instead of Apostille!",
    summary:
      "Two mistakes stall thousands of e-Sanad applications every month: applying online for a university that is not digitally integrated with NIC, or clicking the wrong MEA service type (Apostille vs. Normal Attestation) for your destination country.",
    imageSrc: "/assets/illustrations/esanad-issuing-authority-not-found.webp",
    imageAlt:
      "Fatima Global e-Sanad Errors - Indian applicant troubleshooting Issuing Authority Not Found and wrong service selection between Apostille and Normal Attestation on e-Sanad",
    imageWidth: 600,
    imageHeight: 381,
    rules: [
      {
        heading: "e-Sanad Showing 'Issuing Authority Not Found'?",
        detail:
          "Many state universities, autonomous colleges, and older municipal registries are not yet onboarded to e-Sanad. We verify integration immediately and route your originals through physical Notary + Delhi SDM / State HRD + MEA for the exact same official MEA QR sticker.",
      },
      {
        heading: "Selected Wrong Service in e-Sanad (Apostille vs. Normal Attestation)?",
        detail:
          "Choosing 'Normal Attestation' for Hague countries (Italy, Spain, France, Netherlands, USA, UK) or 'Apostille' for Non-Hague & Embassy-Required nations (UAE, Qatar, Saudi Arabia, Kuwait, Mainland China) makes the stamp unusable abroad. We verify your country's treaty status first so you apply under the exact right MEA service.",
      },
    ],
    whatsappText:
      "Hello Fatima Global Attestation, I am facing an e-Sanad issue ('Issuing Authority Not Found' or confirming Apostille vs. Normal Attestation). Please check my university and country route.",
    relatedLinks: [
      {
        label: "Learn More: Full e-Sanad Troubleshooting Guide",
        href: "/guides/e-sanad",
      },
      {
        label: "Learn More: MEA Apostille Services",
        href: "/services/apostille",
      },
      {
        label: "Learn More: Embassy Attestation (UAE & Gulf)",
        href: "/services/embassy-legalization",
      },
    ],
  },
];

const EXISTING_HUB_LINKS = [
  {
    title: "Apostille vs. Embassy Attestation",
    subtitle: "Hague 120+ countries vs. Non-Hague consular chains",
    href: "/services/apostille",
  },
  {
    title: "State HRD vs. Delhi SDM Guide",
    subtitle: "Degree verification authority rules by state & country",
    href: "/services/degree-certificate-apostille",
  },
  {
    title: "e-Sanad Pending & Authority Not Found",
    subtitle: "What to do when your university is missing or stuck online",
    href: "/guides/e-sanad",
  },
  {
    title: "Commercial Document Legalization",
    subtitle: "Invoices, COO, MOA, Board Resolutions & Chamber stamps",
    href: "/services/commercial-document-attestation",
  },
  {
    title: "Personal Documents for Abroad",
    subtitle: "Birth, Marriage, PCC, Single Status, Affidavit & POA",
    href: "/personal-document-attestation",
  },
  {
    title: "Document Safety & Live Tracking",
    subtitle: "CCTV unboxing, barcode tracking & insured return courier",
    href: "/document-safety",
  },
];

const ProblemVisual: React.FC<{
  src: string;
  alt: string;
  width: number;
  height: number;
  eager?: boolean;
  label: string;
  flush?: boolean;
}> = ({ src, alt, width, height, eager = false, label, flush = false }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full aspect-[1200/670] bg-slate-100 flex flex-col items-center justify-center p-6 text-center gap-2 ${
          flush ? "border-b border-slate-200" : "rounded-xl border border-slate-200"
        }`}
      >
        <FileSearch className="w-8 h-8 text-[#0F766E]" />
        <span className="text-sm font-semibold text-slate-700">{label}</span>
      </div>
    );
  }

  return (
    <div
      className={
        flush
          ? "overflow-hidden border-b border-slate-200/80 bg-[#E6F4FA]"
          : "rounded-xl overflow-hidden border border-slate-200 bg-slate-50 shadow-2xs"
      }
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFailed(true)}
        className={`w-full object-cover block ${
          flush ? "aspect-[1200/670]" : "h-auto"
        }`}
      />
    </div>
  );
};

export const DocumentationProblemsGuidePage: React.FC<
  DocumentationProblemsGuidePageProps
> = ({ onNavigate, mode = "guides" }) => {
  const isChecklistsMode = mode === "checklists";

  const [activeProblemId, setActiveProblemId] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const stateAnchor =
        window.history.state &&
        typeof window.history.state === "object" &&
        typeof (window.history.state as { __fgaAnchor?: unknown }).__fgaAnchor ===
          "string"
          ? ((window.history.state as { __fgaAnchor: string }).__fgaAnchor || "")
              .replace(/^#/, "")
              .trim()
          : "";
      const hashAnchor = (window.location.hash || "").replace(/^#/, "").trim();
      const targetId = hashAnchor || stateAnchor;
      if (targetId) {
        const matched = MISSING_PROBLEM_SOLUTIONS.find(
          (item) => item.id === targetId
        );
        if (matched) return matched.id;
      }
    }
    return MISSING_PROBLEM_SOLUTIONS[0].id;
  });
  const [activeFakeAgentSubId, setActiveFakeAgentSubId] = useState<
    "identify" | "verify" | "proofs" | ""
  >("identify");
  const captureProblemBeforeOpen = useAccordionScrollAnchor(activeProblemId, {
    preferTopOnOpen: true,
  });

  type SituationKey =
    | "popular"
    | "education"
    | "family"
    | "career"
    | "country"
    | "safety"
    | "all";

  type ChecklistFilterKey = "all" | "certificates" | "safety" | "pcc-poa";

  // Default to calm 6-card "Most Asked" view on Deep Guides so visitors never face a 27-card wall
  const [activeFilter, setActiveFilter] = useState<SituationKey>("popular");
  const [checklistFilter, setChecklistFilter] =
    useState<ChecklistFilterKey>("all");
  const [priorityCallOpen, setPriorityCallOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stateAnchor =
        window.history.state &&
        typeof window.history.state === "object" &&
        typeof (window.history.state as { __fgaAnchor?: unknown }).__fgaAnchor ===
          "string"
          ? ((window.history.state as { __fgaAnchor: string }).__fgaAnchor || "")
              .replace(/^#/, "")
              .trim()
          : "";
      const hashAnchor = (window.location.hash || "").replace(/^#/, "").trim();
      const targetId = hashAnchor || stateAnchor;
      if (targetId) {
        const matched = MISSING_PROBLEM_SOLUTIONS.find(
          (item) => item.id === targetId
        );
        if (matched) {
          // Seamless backward compatibility: if an old link hits #avoid-fake-agents on /guides/documentation-problems-solutions, route straight to /guides/pre-submission-checklists
          if (!isChecklistsMode) {
            onNavigate(`/guides/pre-submission-checklists#${matched.id}`);
            return;
          }
          setChecklistFilter("all");
          setActiveProblemId(matched.id);
          if (matched.id === "avoid-fake-agents") {
            setActiveFakeAgentSubId("identify");
          }
          const timer = window.setTimeout(() => {
            scrollToSectionById(targetId, "smooth");
          }, 120);
          return () => window.clearTimeout(timer);
        }
      }
    }
  }, [isChecklistsMode, onNavigate]);

  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    onNavigate(href);
  };

  // Top 6 highest-urgency daily searches shown by default (calm, instant comprehension)
  const POPULAR_GUIDE_IDS = [
    "can-i-apply-for-mea-apostille-without-agent",
    "fake-vs-genuine-mea-apostille-verify-original-safety",
    "apostille-validity-by-country",
    "does-indian-apostille-expire-validity",
    "cbse-icse-nios-10th-12th-marksheet-apostille-attestation",
    "digilocker-qr-certificate-mea-apostille-acceptance-rules",
  ];

  // Map every deep guide into 5 crystal-clear, real-life human situations
  const guideSituationMap: Record<
    string,
    Exclude<SituationKey, "all" | "popular">
  > = {
    // 01. Education, Degrees & School
    "cbse-icse-nios-10th-12th-marksheet-apostille-attestation": "education",
    "provisional-degree-attestation-apostille-india": "education",
    "duplicate-damaged-degree-attestation-apostille": "education",
    "ignou-distance-degree-attestation": "education",
    "school-transfer-certificate-attestation-uae-khda-adek": "education",
    "italy-dov-cimea-hrd-guide": "education",
    "digilocker-qr-certificate-mea-apostille-acceptance-rules": "education",

    // 02. Marriage, Birth, Divorce & Name Issues
    "arya-samaj-temple-church-special-marriage-apostille-guide": "family",
    "nikahnama-muslim-marriage-certificate-apostille": "family",
    "divorce-decree-single-status-apostille-remarriage-abroad": "family",
    "old-handwritten-birth-marriage-certificate": "family",
    "non-availability-birth-certificate-nabc": "family",
    "minor-child-travel-consent-single-parent-noc-apostille": "family",
    "name-mismatch-affidavit-apostille": "family",

    // 03. Jobs, Healthcare, PCC & NRIs
    "private-company-experience-letter-salary-slip-attestation": "career",
    "nursing-dataflow-scfhs-attestation": "career",
    "pcc-apostille-rpo-vs-local-police": "career",
    "nri-attest-indian-documents-from-abroad": "career",
    "nri-power-of-attorney-abroad-to-india-attestation": "career",

    // 04. Country Rules, Expiry & Foreign Docs
    "apostille-validity-by-country": "country",
    "does-indian-apostille-expire-validity": "country",
    "can-indian-mea-apostille-foreign-degree-birth-certificate": "country",
    "canada-pr-wes-iqas-vs-apostille": "country",
    "kerala-hrd-norka-roots-attestation": "country",

    // 05. Direct Filing, Fees & Safety
    "can-i-apply-for-mea-apostille-without-agent": "safety",
    "fake-vs-genuine-mea-apostille-verify-original-safety": "safety",
    "university-verification-fees-india": "safety",
  };

  const checklistCategoryMap: Record<
    string,
    Exclude<ChecklistFilterKey, "all">
  > = {
    "name-dob-mismatch": "certificates",
    "original-vs-photocopy": "certificates",
    "translation-sequence": "certificates",
    "rejected-documents": "safety",
    "total-cost-breakdown": "safety",
    "avoid-fake-agents": "safety",
    "pcc-rejection-validity": "pcc-poa",
    "poa-format-rejection": "pcc-poa",
    "esanad-service-authority-errors": "pcc-poa",
  };

  const getGuideSituation = (
    guideId: string
  ): Exclude<SituationKey, "all" | "popular"> =>
    guideSituationMap[guideId] || "country";

  const SITUATION_GROUPS: Array<{
    key: Exclude<SituationKey, "all" | "popular">;
    number: string;
    shortTab: string;
    doorQuestion: string;
    doorExamples: string;
    sectionTitle: string;
    sectionSubtitle: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      key: "education",
      number: "01",
      shortTab: "Education",
      doorQuestion: "Degree, 10th/12th or School TC?",
      doorExamples: "CBSE/State, Provisional, Duplicate, IGNOU, DigiLocker, UAE TC",
      sectionTitle: "Education, Degrees & School Certificates",
      sectionSubtitle:
        "Clear rules for university degrees, 10th/12th board marksheets, DigiLocker PDFs, Italy DOV, and UAE school transfers.",
      Icon: GraduationCap,
    },
    {
      key: "family",
      number: "02",
      shortTab: "Marriage & Birth",
      doorQuestion: "Marriage, Birth, Divorce or Name Fix?",
      doorExamples: "Arya Samaj/Church/Nikahnama, Divorce, Old Birth/NABC, Child NOC",
      sectionTitle: "Marriage, Birth, Divorce & Name Issues",
      sectionSubtitle:
        "How to fix religious marriage certs, old handwritten records, divorce decrees, child travel NOCs, and name mismatches.",
      Icon: Users,
    },
    {
      key: "career",
      number: "03",
      shortTab: "Jobs & NRIs",
      doorQuestion: "Work Visa, Nursing, PCC or NRI Abroad?",
      doorExamples: "Experience letter, Salary slip, Nursing DataFlow, RPO PCC, NRI POA",
      sectionTitle: "Jobs, Healthcare, PCC & NRI Filing",
      sectionSubtitle:
        "Step-by-step paths for private company letters, Gulf nursing verification, RPO PCCs, and filing without flying to India.",
      Icon: Briefcase,
    },
    {
      key: "country",
      number: "04",
      shortTab: "Country Rules",
      doorQuestion: "Germany, UAE, Expiry or Foreign Doc?",
      doorExamples: "Germany/China exception, Apostille expiry, UK/US degree rule, Canada WES",
      sectionTitle: "Country Rules, Expiry & Foreign Documents",
      sectionSubtitle:
        "Check whether Indian MEA Apostille works in your destination, how long it lasts, and rules for foreign-issued certificates.",
      Icon: Globe2,
    },
    {
      key: "safety",
      number: "05",
      shortTab: "Fees & Safety",
      doorQuestion: "Apply Without Agent, Fees or Safety?",
      doorExamples: "Direct e-Sanad/RAC process, Fake vs. genuine sticker, University fees",
      sectionTitle: "Direct Filing, Transparent Fees & Document Safety",
      sectionSubtitle:
        "Honest answers on applying yourself vs. using a desk, verifying real MEA QR stickers, and protecting original papers.",
      Icon: ShieldCheck,
    },
  ];

  const situationLabelByKey: Record<
    Exclude<SituationKey, "all" | "popular">,
    string
  > = {
    education: "Education & School",
    family: "Marriage, Birth & Name",
    career: "Jobs, PCC & NRIs",
    country: "Country & Validity",
    safety: "Fees & Safety",
  };

  const countGuidesBySituation = (key: SituationKey) => {
    if (key === "all") return PROBLEM_GUIDES.length;
    if (key === "popular") return POPULAR_GUIDE_IDS.length;
    return PROBLEM_GUIDES.filter((g) => getGuideSituation(g.id) === key).length;
  };

  const popularGuides = POPULAR_GUIDE_IDS.map((id) =>
    PROBLEM_GUIDES.find((g) => g.id === id)
  ).filter((g): g is (typeof PROBLEM_GUIDES)[number] => Boolean(g));

  const visibleGroups =
    activeFilter === "all"
      ? SITUATION_GROUPS
      : activeFilter === "popular"
        ? []
        : SITUATION_GROUPS.filter((group) => group.key === activeFilter);

  const filteredQuickProblems =
    checklistFilter === "all"
      ? MISSING_PROBLEM_SOLUTIONS
      : MISSING_PROBLEM_SOLUTIONS.filter(
          (item) => checklistCategoryMap[item.id] === checklistFilter
        );

  const countChecklists = (key: ChecklistFilterKey) =>
    key === "all"
      ? MISSING_PROBLEM_SOLUTIONS.length
      : MISSING_PROBLEM_SOLUTIONS.filter(
          (item) => checklistCategoryMap[item.id] === key
        ).length;

  const stripInlineMarkdown = (text: string) =>
    text.replace(/\*\*/g, "").replace(/`/g, "");

  const selectSituationAndScroll = (key: SituationKey) => {
    setActiveFilter(key);
    if (typeof window !== "undefined") {
      window.setTimeout(() => {
        scrollToSectionById("problem-guides-results", "smooth");
      }, 60);
    }
  };

  const renderGuideCard = (
    guide: (typeof PROBLEM_GUIDES)[number],
    eagerLoad: boolean
  ) => {
    const groupKey = getGuideSituation(guide.id);
    return (
      <article
        key={guide.id}
        className="group bg-white rounded-2xl border border-slate-200 hover:border-[#0F766E]/60 overflow-hidden shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between"
      >
        <div>
          <a
            href={guide.slug}
            onClick={(e) => handleInternalLink(e, guide.slug)}
            className="block"
            aria-label={`Read guide: ${guide.shortLabel}`}
          >
            <ProblemVisual
              src={guide.imageSrc}
              alt={guide.imageAlt}
              width={guide.imageWidth}
              height={guide.imageHeight}
              eager={eagerLoad}
              label={guide.shortLabel}
              flush={true}
            />
          </a>
          <div className="p-4 sm:p-5 space-y-2">
            <p className="text-xs font-semibold text-slate-500">
              {situationLabelByKey[groupKey]}
            </p>
            <h3 className="text-base sm:text-[17px] font-extrabold text-[#0A192F] font-display leading-snug">
              <a
                href={guide.slug}
                onClick={(e) => handleInternalLink(e, guide.slug)}
                className="group-hover:text-[#0F766E] transition-colors"
              >
                {guide.seoTitle}
              </a>
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
              {stripInlineMarkdown(guide.quickAnswer)}
            </p>
          </div>
        </div>
        <div className="px-4 sm:px-5 py-3 bg-slate-50/70 border-t border-slate-100">
          <a
            href={guide.slug}
            onClick={(e) => handleInternalLink(e, guide.slug)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0A192F] group-hover:text-[#0F766E] transition-colors"
          >
            <span>Read Full Rule &amp; Checklist</span>
            <ArrowRight className="w-4 h-4 text-[#0F766E] group-hover:translate-x-0.5 transition-transform shrink-0" />
          </a>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-14">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200 py-2.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
          >
            <a
              href="/"
              onClick={(e) => handleInternalLink(e, "/")}
              className="hover:text-[#0A192F] transition-colors shrink-0"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            {isChecklistsMode ? (
              <>
                <a
                  href="/guides/documentation-problems-solutions"
                  onClick={(e) =>
                    handleInternalLink(
                      e,
                      "/guides/documentation-problems-solutions"
                    )
                  }
                  className="hover:text-[#0A192F] transition-colors shrink-0"
                >
                  Common Attestation Problems
                </a>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span
                  aria-current="page"
                  className="text-[#0A192F] font-semibold shrink-0"
                >
                  Quick Pre-Submission Checklists
                </span>
              </>
            ) : (
              <span
                aria-current="page"
                className="text-[#0A192F] font-semibold shrink-0"
              >
                Common Attestation Problems &amp; Solutions
              </span>
            )}
          </nav>
        </div>
      </div>

      {/* Dedicated Single-Purpose Hero (Guides Hub vs. Standalone Checklists Page) */}
      <header className="bg-[#0A192F] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
          {isChecklistsMode ? (
            <>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                <div className="space-y-2.5 max-w-2xl">
                  <p className="text-xs sm:text-sm font-semibold text-teal-300">
                    Before You Courier Originals · 9 Essential Rejection Checks
                  </p>
                  <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight text-balance">
                    Quick Pre-Submission Checklists
                  </h1>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Tap any of the 9 common rejection triggers below to verify
                    your documents right here—fast, clear, and zero clutter.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={getWhatsAppUrl(
                      "Hello Fatima Global Attestation, I am reviewing your Quick Pre-Submission Checklists and want a quick free 2-minute WhatsApp check before couriering my originals."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-xs sm:text-sm font-extrabold text-[#052e16] whitespace-nowrap transition-colors shadow-sm"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Free 2-Min Photo Check</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPriorityCallOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-xs sm:text-sm font-bold text-white whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <CalendarClock className="w-4 h-4 text-[#F3C969] shrink-0" />
                    <span>Book a Priority Call</span>
                  </button>
                  <a
                    href="/guides/documentation-problems-solutions"
                    onClick={(e) =>
                      handleInternalLink(
                        e,
                        "/guides/documentation-problems-solutions"
                      )
                    }
                    className="inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold text-teal-200 hover:text-white whitespace-nowrap transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 text-teal-300 shrink-0" />
                    <span>All {PROBLEM_GUIDES.length} Deep Guides</span>
                  </a>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Filter pre-submission checklists"
                className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2"
              >
                {(
                  [
                    { key: "all", label: "All Checklists" },
                    { key: "certificates", label: "Name, Original & Translation" },
                    { key: "safety", label: "Safety, Rejections & Costs" },
                    { key: "pcc-poa", label: "PCC, POA & e-Sanad" },
                  ] as const
                ).map((tab) => {
                  const isActive = checklistFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setChecklistFilter(tab.key)}
                      className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#0F766E] text-white shadow-xs"
                          : "bg-white/10 text-slate-200 hover:bg-white/15"
                      }`}
                    >
                      {tab.label}{" "}
                      <span
                        className={`tabular-nums ${
                          isActive ? "text-teal-100" : "text-slate-400"
                        }`}
                      >
                        ({countChecklists(tab.key)})
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                <div className="space-y-2.5 max-w-2xl">
                  <p className="text-xs sm:text-sm font-semibold text-teal-300">
                    Fact-Checked Troubleshooting Hub · {PROBLEM_GUIDES.length}{" "}
                    Verified Deep Guides
                  </p>
                  <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight text-balance">
                    Common Document Attestation &amp; Apostille Problems — Solved
                  </h1>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Pick your exact topic below to see ONLY the guides relevant
                    to your certificate—no endless scrolling, no confusion.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={getWhatsAppUrl(
                      "Hello Fatima Global Attestation, I have a document attestation/apostille question and would like a quick free pre-check before sending originals."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-xs sm:text-sm font-extrabold text-[#052e16] whitespace-nowrap transition-colors shadow-sm"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Free 2-Min Photo Check</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPriorityCallOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-xs sm:text-sm font-bold text-white whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <CalendarClock className="w-4 h-4 text-[#F3C969] shrink-0" />
                    <span>Book a Priority Call</span>
                  </button>
                  <a
                    href="/guides/pre-submission-checklists"
                    onClick={(e) =>
                      handleInternalLink(e, "/guides/pre-submission-checklists")
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold text-[#F3C969] hover:text-white whitespace-nowrap transition-colors"
                  >
                    <ClipboardCheck className="w-4 h-4 shrink-0" />
                    <span>9 Quick Checklists</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Clean 1-Click Situation Filter Tabs — Starts Calm on Most Asked (6) */}
              <div
                role="tablist"
                aria-label="Choose your attestation problem topic"
                className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === "popular"}
                  onClick={() => setActiveFilter("popular")}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    activeFilter === "popular"
                      ? "bg-[#0F766E] text-white shadow-xs"
                      : "bg-white/10 text-slate-200 hover:bg-white/15"
                  }`}
                >
                  Most Asked{" "}
                  <span
                    className={`tabular-nums ${
                      activeFilter === "popular"
                        ? "text-teal-100"
                        : "text-slate-400"
                    }`}
                  >
                    ({countGuidesBySituation("popular")})
                  </span>
                </button>

                {SITUATION_GROUPS.map((group) => {
                  const isActive = activeFilter === group.key;
                  return (
                    <button
                      key={group.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(group.key)}
                      className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#0F766E] text-white shadow-xs"
                          : "bg-white/10 text-slate-200 hover:bg-white/15"
                      }`}
                    >
                      {group.shortTab}{" "}
                      <span
                        className={`tabular-nums ${
                          isActive ? "text-teal-100" : "text-slate-400"
                        }`}
                      >
                        ({countGuidesBySituation(group.key)})
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === "all"}
                  onClick={() => setActiveFilter("all")}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    activeFilter === "all"
                      ? "bg-[#0F766E] text-white shadow-xs"
                      : "bg-white/10 text-slate-200 hover:bg-white/15"
                  }`}
                >
                  All Guides{" "}
                  <span
                    className={`tabular-nums ${
                      activeFilter === "all"
                        ? "text-teal-100"
                        : "text-slate-400"
                    }`}
                  >
                    ({countGuidesBySituation("all")})
                  </span>
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        {!isChecklistsMode && (
          <>
            {/* Smart 5-Situation Picker — Always Clear on Default "Most Asked" View */}
            {activeFilter === "popular" && (
              <section
                aria-labelledby="start-here-picker-heading"
                className="space-y-4"
              >
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm font-semibold text-[#0F766E]">
                    Pick Your Exact Situation
                  </p>
                  <h2
                    id="start-here-picker-heading"
                    className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight"
                  >
                    What Are You Stuck On Right Now?
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {SITUATION_GROUPS.map((group) => {
                    const Icon = group.Icon;
                    const count = countGuidesBySituation(group.key);
                    return (
                      <button
                        key={group.key}
                        type="button"
                        onClick={() => selectSituationAndScroll(group.key)}
                        className="group text-left bg-white hover:bg-teal-50/40 rounded-2xl border border-slate-200 hover:border-[#0F766E] p-4 flex flex-col justify-between gap-3 shadow-2xs transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <Icon className="w-5 h-5 text-[#0F766E] shrink-0" />
                            <span className="text-xs font-semibold text-slate-400 tabular-nums">
                              {count} guides
                            </span>
                          </div>
                          <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0A192F] group-hover:text-[#0F766E] font-display leading-snug transition-colors">
                            {group.doorQuestion}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {group.doorExamples}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E]">
                          <span>Open these {count}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Deep Guides Results Area — Calm 6 Cards on Default, or Focused Single Category, or Grouped All 27 */}
            <div id="problem-guides-results" className="space-y-10 scroll-mt-24">
              {activeFilter === "popular" ? (
                <section
                  aria-labelledby="most-asked-guides-heading"
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-end justify-between gap-3 pb-3 border-b border-slate-200">
                    <div className="space-y-1">
                      <p className="text-xs sm:text-sm font-semibold text-[#0F766E]">
                        Top 6 Most Asked Problems (Start Here)
                      </p>
                      <h2
                        id="most-asked-guides-heading"
                        className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight"
                      >
                        Most Important Rules Before You Apply
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectSituationAndScroll("all")}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F766E] hover:text-[#0A192F] whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <span>Show all {PROBLEM_GUIDES.length} guides</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {popularGuides.map((guide, idx) =>
                      renderGuideCard(guide, idx < 3)
                    )}
                  </div>
                </section>
              ) : (
                visibleGroups.map((group) => {
                  const guidesInGroup = PROBLEM_GUIDES.filter(
                    (g) => getGuideSituation(g.id) === group.key
                  );
                  if (guidesInGroup.length === 0) return null;

                  return (
                    <section
                      key={group.key}
                      aria-labelledby={`group-heading-${group.key}`}
                      className="space-y-5"
                    >
                      <div className="flex flex-wrap items-end justify-between gap-3 pb-3 border-b border-slate-200">
                        <div className="space-y-1 max-w-2xl">
                          <p className="text-xs sm:text-sm font-semibold text-[#0F766E] tabular-nums">
                            {group.number}. {group.shortTab} ·{" "}
                            {guidesInGroup.length} Guides
                          </p>
                          <h2
                            id={`group-heading-${group.key}`}
                            className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight"
                          >
                            {group.sectionTitle}
                          </h2>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {group.sectionSubtitle}
                          </p>
                        </div>

                        {activeFilter !== "all" && (
                          <button
                            type="button"
                            onClick={() => setActiveFilter("popular")}
                            className="px-3.5 py-2 min-h-[40px] rounded-xl bg-slate-100 hover:bg-slate-200 text-xs sm:text-sm font-bold text-[#0A192F] whitespace-nowrap transition-colors cursor-pointer"
                          >
                            Back to 5 Topics
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {guidesInGroup.map((guide, idx) =>
                          renderGuideCard(guide, idx < 3)
                        )}
                      </div>
                    </section>
                  );
                })
              )}
            </div>

            {/* Clean Separate Door to the Standalone Quick Pre-Submission Checklists Page */}
            <section
              aria-labelledby="separate-checklists-card-heading"
              className="bg-white rounded-2xl border border-teal-200 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs"
            >
              <div className="flex items-start gap-3.5 max-w-2xl">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#0F766E] flex items-center justify-center shrink-0 mt-0.5">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#0F766E]">
                    Separate Fast Checklist Page · Zero Clutter
                  </p>
                  <h2
                    id="separate-checklists-card-heading"
                    className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-display tracking-tight"
                  >
                    Want the 9 Quick Pre-Submission Checklists Instead?
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Check Name/DOB mismatch, Original vs. Photocopy, Translation
                    order, Avoiding Fake Agents, PCC/POA format &amp; e-Sanad
                    fixes on their own clean dedicated page.
                  </p>
                </div>
              </div>
              <a
                href="/guides/pre-submission-checklists"
                onClick={(e) =>
                  handleInternalLink(e, "/guides/pre-submission-checklists")
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#0A192F] hover:bg-[#0F2A4D] text-white text-sm font-bold whitespace-nowrap transition-colors shrink-0"
              >
                <span>Open 9 Quick Checklists</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </section>

            {/* Calm Human Escape Hatch — Route Finder + Free WhatsApp Pre-Check */}
            <section
              aria-label="Free WhatsApp Document Pre-Check"
              className="bg-[#0A192F] text-white rounded-2xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs sm:text-sm font-semibold text-teal-300">
                  Still Not Sure Which Rule Applies to Your Certificate?
                </p>
                <h2 className="text-lg sm:text-xl font-extrabold font-display tracking-tight">
                  Send a Front &amp; Back Photo on WhatsApp — We Tell You the
                  Exact Route in 2 Minutes
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Free pre-check before you pay or courier anything. We verify
                  lamination, name spelling, SDM vs. HRD, and whether your
                  country accepts Apostille.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="/document-route-finder"
                  onClick={(e) =>
                    handleInternalLink(e, "/document-route-finder")
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-bold whitespace-nowrap transition-colors"
                >
                  <Compass className="w-4 h-4 text-teal-300 shrink-0" />
                  <span>Route Finder</span>
                </a>
                <a
                  href={getWhatsAppUrl(
                    "Hello Fatima Global Attestation, I am on your Problems & Solutions hub and want a quick free 2-minute check of my certificate photo before submitting."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-bold whitespace-nowrap transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>Send Photo for Free Check</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </section>
          </>
        )}

        {/* Standalone Quick Pre-Submission Checklists (Shown ONLY on /guides/pre-submission-checklists) */}
        {isChecklistsMode && filteredQuickProblems.length > 0 && (
          <section
            aria-labelledby="quick-problem-guides-heading"
            className="space-y-4 scroll-mt-24"
          >
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-semibold text-[#0F766E]">
                  Showing {filteredQuickProblems.length} of{" "}
                  {MISSING_PROBLEM_SOLUTIONS.length} Checklists
                </p>
                <h2
                  id="quick-problem-guides-heading"
                  className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight"
                >
                  Tap Any Roadblock to Expand Its Verified Fix
                </h2>
              </div>
              {checklistFilter !== "all" && (
                <button
                  type="button"
                  onClick={() => setChecklistFilter("all")}
                  className="text-xs sm:text-sm font-bold text-[#0F766E] hover:text-[#0A192F] underline underline-offset-2 cursor-pointer"
                >
                  Show all 9 checklists
                </button>
              )}
            </div>

            <div className="space-y-3 [overflow-anchor:none]">
              {filteredQuickProblems.map((item) => {
                const isOpen = activeProblemId === item.id;
                return (
                  <details
                    key={item.id}
                    id={item.id}
                    open={isOpen}
                    className={`bg-white rounded-2xl border scroll-mt-24 overflow-hidden transition-colors duration-200 ${
                      isOpen
                        ? "border-[#0F766E]/60 shadow-sm ring-1 ring-teal-500/20"
                        : "border-slate-200 shadow-2xs"
                    }`}
                  >
                    <summary
                      onClick={(e) => {
                        e.preventDefault();
                        if (!isOpen) {
                          captureProblemBeforeOpen(
                            e.currentTarget.closest("details")
                          );
                          if (item.id === "avoid-fake-agents") {
                            setActiveFakeAgentSubId((prev) => prev || "identify");
                          }
                        }
                        setActiveProblemId((prev) =>
                          prev === item.id ? "" : item.id
                        );
                      }}
                      className={`list-none [&::-webkit-details-marker]:hidden cursor-pointer p-4 sm:p-5 flex items-center justify-between gap-4 transition-colors min-h-[60px] ${
                        isOpen ? "bg-teal-50/40" : "hover:bg-slate-50/80"
                      }`}
                    >
                      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                        <span className="text-sm font-extrabold text-[#0F766E] tabular-nums shrink-0 mt-0.5 sm:mt-0">
                          {item.number}
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-base sm:text-lg font-extrabold text-[#0A192F] font-display leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-500 mt-0.5 line-clamp-1">
                            {item.eyebrow} · {item.customerQuote}
                          </p>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#0F766E] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </summary>

                    <div className="px-4 sm:px-6 pb-5 sm:pb-7 pt-2 border-t border-slate-100">
                      {item.id === "avoid-fake-agents" ? (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-3">
                          {/* Always-visible Illustration Column (loads eagerly the instant checklist opens) */}
                          <div className="lg:col-span-5 space-y-3">
                            <div className="relative rounded-xl overflow-hidden">
                              {isOpen && (
                                <ProblemVisual
                                  src={item.imageSrc}
                                  alt={item.imageAlt}
                                  width={item.imageWidth}
                                  height={item.imageHeight}
                                  eager={true}
                                  label={item.title}
                                />
                              )}
                              <SecretAgentScuttle active={isOpen} />
                            </div>

                            {/* Direct Related Verification Portals */}
                            <div className="flex flex-wrap gap-2 pt-1">
                              {item.relatedLinks.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  onClick={(e) =>
                                    handleInternalLink(e, link.href)
                                  }
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-[#0F766E] text-xs sm:text-sm font-bold text-[#0A192F] hover:text-[#0F766E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
                                >
                                  <span>{link.label}</span>
                                  <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                                </a>
                              ))}
                            </div>
                          </div>

                          {/* Right Column: Summary + 3 Verification Accordions + WhatsApp CTA */}
                          <div className="lg:col-span-7 space-y-3.5">
                            <div className="space-y-1">
                              <p className="text-sm sm:text-base font-semibold text-slate-800 leading-snug">
                                &ldquo;{item.customerQuote}&rdquo;
                              </p>
                              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                                {item.summary}
                              </p>
                            </div>

                            {/* Accordion 1: How to identify and avoid fake agents? */}
                            <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-2xs">
                              <button
                                type="button"
                                aria-expanded={activeFakeAgentSubId === "identify"}
                                onClick={() =>
                                  setActiveFakeAgentSubId((prev) =>
                                    prev === "identify" ? "" : "identify"
                                  )
                                }
                                className={`w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-600 ${
                                  activeFakeAgentSubId === "identify"
                                    ? "bg-[#EFF6FB] text-[#0A192F]"
                                    : "bg-slate-50/70 hover:bg-slate-100/70 text-[#0A192F]"
                                }`}
                              >
                                <span className="text-sm sm:text-base font-extrabold font-display">
                                  How to identify and avoid fake agents?
                                </span>
                                <ChevronDown
                                  aria-hidden="true"
                                  className={`w-4.5 h-4.5 text-[#0F766E] shrink-0 transition-transform duration-200 ${
                                    activeFakeAgentSubId === "identify"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                />
                              </button>

                              {activeFakeAgentSubId === "identify" && (
                                <div className="p-4 sm:p-5 border-t border-slate-100">
                                  <ul className="space-y-2.5 list-none m-0 p-0">
                                    {[
                                      "Choose a registered and verifiable service provider with a real physical office (our desk operates in Mayur Vihar Phase 1, New Delhi).",
                                      "Check office address, GST, and business details before couriering your irreplaceable original certificates.",
                                      "Verify service updates and official receipts — insist on CCTV unboxing confirmation and a written FGA tracking receipt.",
                                      "Avoid unrealistically low prices — know the statutory ₹50 MEA fee versus legitimate HRD, Embassy, and courier costs.",
                                      "Confirm the exact attestation process, Hague vs. Embassy route, and timelines in writing in advance.",
                                    ].map((point) => (
                                      <li
                                        key={point}
                                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed"
                                      >
                                        <CheckCircle2
                                          aria-hidden="true"
                                          className="w-4.5 h-4.5 text-[#0F766E] shrink-0 mt-0.5"
                                        />
                                        <span>{point}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>

                            {/* Accordion 2: How to verify a genuine attestation document? */}
                            <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-2xs">
                              <button
                                type="button"
                                aria-expanded={activeFakeAgentSubId === "verify"}
                                onClick={() =>
                                  setActiveFakeAgentSubId((prev) =>
                                    prev === "verify" ? "" : "verify"
                                  )
                                }
                                className={`w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-600 ${
                                  activeFakeAgentSubId === "verify"
                                    ? "bg-[#EFF6FB] text-[#0A192F]"
                                    : "bg-slate-50/70 hover:bg-slate-100/70 text-[#0A192F]"
                                }`}
                              >
                                <span className="text-sm sm:text-base font-extrabold font-display">
                                  How to verify a genuine attestation document?
                                </span>
                                <ChevronDown
                                  aria-hidden="true"
                                  className={`w-4.5 h-4.5 text-[#0F766E] shrink-0 transition-transform duration-200 ${
                                    activeFakeAgentSubId === "verify"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                />
                              </button>

                              {activeFakeAgentSubId === "verify" && (
                                <div className="p-4 sm:p-5 space-y-2.5 border-t border-slate-100">
                                  {item.rules.slice(2).map((rule) => (
                                    <div
                                      key={rule.heading}
                                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                                    >
                                      <CheckCircle2
                                        aria-hidden="true"
                                        className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5"
                                      />
                                      <div className="space-y-0.5 text-sm sm:text-base leading-relaxed">
                                        <h4 className="font-bold text-[#0A192F]">
                                          {rule.heading}
                                        </h4>
                                        <p className="text-slate-600">
                                          {rule.detail}
                                        </p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Accordion 3: What documents and proofs should you check? */}
                            <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-2xs">
                              <button
                                type="button"
                                aria-expanded={activeFakeAgentSubId === "proofs"}
                                onClick={() =>
                                  setActiveFakeAgentSubId((prev) =>
                                    prev === "proofs" ? "" : "proofs"
                                  )
                                }
                                className={`w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-600 ${
                                  activeFakeAgentSubId === "proofs"
                                    ? "bg-[#EFF6FB] text-[#0A192F]"
                                    : "bg-slate-50/70 hover:bg-slate-100/70 text-[#0A192F]"
                                }`}
                              >
                                <span className="text-sm sm:text-base font-extrabold font-display">
                                  What documents and proofs should you check?
                                </span>
                                <ChevronDown
                                  aria-hidden="true"
                                  className={`w-4.5 h-4.5 text-[#0F766E] shrink-0 transition-transform duration-200 ${
                                    activeFakeAgentSubId === "proofs"
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                />
                              </button>

                              {activeFakeAgentSubId === "proofs" && (
                                <div className="p-4 sm:p-5 space-y-2.5 border-t border-slate-100">
                                  {item.rules.slice(0, 2).map((rule) => (
                                    <div
                                      key={rule.heading}
                                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                                    >
                                      <CheckCircle2
                                        aria-hidden="true"
                                        className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5"
                                      />
                                      <div className="space-y-0.5 text-sm sm:text-base leading-relaxed">
                                        <h4 className="font-bold text-[#0A192F]">
                                          {rule.heading}
                                        </h4>
                                        <p className="text-slate-600">
                                          {rule.detail}
                                        </p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Direct WhatsApp Verification CTA */}
                            <div className="pt-1">
                              <a
                                href={getWhatsAppUrl(item.whatsappText)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#0A192F] hover:bg-[#0F2A4D] text-white text-sm sm:text-base font-bold shadow-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                              >
                                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                                <span>Verify Office &amp; Process on WhatsApp</span>
                                <ArrowRight className="w-4 h-4 shrink-0" />
                              </a>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-3">
                          {/* Visual Column (Mounted & eager-loaded immediately when accordion opens) */}
                          <div className="lg:col-span-5 space-y-3">
                            {isOpen && (
                              <ProblemVisual
                                src={item.imageSrc}
                                alt={item.imageAlt}
                                width={item.imageWidth}
                                height={item.imageHeight}
                                eager={true}
                                label={item.title}
                              />
                            )}

                            {/* Direct Related Service Cross-Links */}
                            <div className="flex flex-wrap gap-2 pt-1">
                              {item.relatedLinks.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  onClick={(e) => handleInternalLink(e, link.href)}
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-[#0F766E] text-xs sm:text-sm font-bold text-[#0A192F] hover:text-[#0F766E] transition-colors"
                                >
                                  <span>{link.label}</span>
                                  <ArrowRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                                </a>
                              ))}
                            </div>
                          </div>

                          {/* Crawlable Solution Content */}
                          <div className="lg:col-span-7 space-y-4">
                            <div className="space-y-1.5">
                              <p className="text-sm sm:text-base font-semibold text-slate-800 leading-snug">
                                &ldquo;{item.customerQuote}&rdquo;
                              </p>
                              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                                {item.summary}
                              </p>
                            </div>

                            {/* Verified Actionable Solutions */}
                            <div className="space-y-2.5">
                              {item.rules.map((rule) => (
                                <div
                                  key={rule.heading}
                                  className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                                >
                                  <CheckCircle2 className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                                  <div className="space-y-0.5 text-sm sm:text-base leading-relaxed">
                                    <h4 className="font-bold text-[#0A192F]">
                                      {rule.heading}
                                    </h4>
                                    <p className="text-slate-600">{rule.detail}</p>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {item.warningNote && (
                              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-sm leading-relaxed">
                                <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                                <p className="font-medium">{item.warningNote}</p>
                              </div>
                            )}

                            {/* Direct Human Desk Action */}
                            <div className="pt-1">
                              <a
                                href={getWhatsAppUrl(item.whatsappText)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#0A192F] hover:bg-[#0F2A4D] text-white text-sm sm:text-base font-bold shadow-xs transition-colors"
                              >
                                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                                <span>Request Pre-Check on WhatsApp</span>
                                <ArrowRight className="w-4 h-4 shrink-0" />
                              </a>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </details>
                );
              })}
            </div>
          </section>
        )}

        {/* Cross-Link Back to 27+ Deep-Dive Guides (Shown ONLY on /guides/pre-submission-checklists) */}
        {isChecklistsMode && (
          <section
            aria-labelledby="back-to-deep-guides-heading"
            className="bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1 max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F766E]">
                Full Problem-Solving Library
              </p>
              <h2
                id="back-to-deep-guides-heading"
                className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-display"
              >
                Need a Detailed Guide for a Specific Certificate or Country?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Browse all 27+ deep-dive solutions covering laminated degrees,
                UAE/Germany rules, marriage &amp; birth errors, DigiLocker PDFs,
                and private experience letters.
              </p>
            </div>
            <a
              href="/guides/documentation-problems-solutions"
              onClick={(e) =>
                handleInternalLink(e, "/guides/documentation-problems-solutions")
              }
              className="inline-flex items-center justify-between sm:justify-center gap-2.5 px-5 py-3 min-h-[46px] rounded-xl bg-[#0A192F] hover:bg-[#0F2A4D] text-white text-sm font-bold whitespace-nowrap transition-colors shrink-0"
            >
              <span>Explore All 27+ Deep Guides</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </section>
        )}

        {/* Zero-Duplication Internal Linking Hub to Existing Specialized Pages (Main Guide Hub Only) */}
        {!isChecklistsMode && (
          <section
            aria-labelledby="more-guides-heading"
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-2xs"
          >
            <div className="space-y-1.5">
              <p className="text-sm font-semibold text-[#0F766E]">
                Dedicated Deep-Dive Guides (Already Ready for You)
              </p>
              <h2
                id="more-guides-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display tracking-tight"
              >
                Explore Our Specialized Attestation &amp; Verification Pages
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {EXISTING_HUB_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleInternalLink(e, link.href)}
                  className="flex flex-col justify-between gap-2 p-4 rounded-xl bg-slate-50 hover:bg-teal-50/60 border border-slate-200 hover:border-[#0F766E] transition-colors group"
                >
                  <div className="space-y-1">
                    <h3 className="text-base font-extrabold text-[#0A192F] group-hover:text-[#0F766E] transition-colors">
                      {link.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {link.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F766E] pt-1">
                    <span>Open Dedicated Guide</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Official Government Verification Portals (Google E-E-A-T Trust Signals) */}
        <section
          aria-labelledby="official-portals-heading"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#0F766E] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2
                id="official-portals-heading"
                className="text-lg sm:text-xl font-extrabold text-[#0A192F] font-display"
              >
                Verify Official Rules &amp; Stamps Directly on Government Portals
              </h2>
              <p className="text-sm text-slate-600">
                Always cross-verify Apostille QR codes and legalization guidelines
                on official ministry websites.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <a
              href="https://www.mea.gov.in/apostille.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50 hover:bg-teal-50/70 border border-slate-200 hover:border-[#0F766E] text-sm font-bold text-[#0A192F] transition-colors"
            >
              <span>MEA India Apostille Portal</span>
              <ExternalLink className="w-4 h-4 text-[#0F766E] shrink-0" />
            </a>
            <a
              href="https://esanad.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50 hover:bg-teal-50/70 border border-slate-200 hover:border-[#0F766E] text-sm font-bold text-[#0A192F] transition-colors"
            >
              <span>NIC e-Sanad Verification Portal</span>
              <ExternalLink className="w-4 h-4 text-[#0F766E] shrink-0" />
            </a>
            <a
              href="https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50 hover:bg-teal-50/70 border border-slate-200 hover:border-[#0F766E] text-sm font-bold text-[#0A192F] transition-colors"
            >
              <span>HCCH Hague Convention Status</span>
              <ExternalLink className="w-4 h-4 text-[#0F766E] shrink-0" />
            </a>
          </div>
        </section>

        {/* Dynamic FAQPage JSON-LD Accordion (Main Guide Hub Only — Avoids Duplicate Schema) */}
        {!isChecklistsMode && (
          <section
            aria-labelledby="problems-faq-heading"
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-2xs"
          >
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#0F766E]">
                Frequently Asked Troubleshooting Questions
              </p>
              <h2
                id="problems-faq-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display"
              >
                Quick Answers Before You Courier Your Originals
              </h2>
            </div>
            <FAQAccordion
              title="Common Document Attestation & Apostille Problems — FAQs"
              subtitle="Verified pre-submission answers covering name mismatches, photocopy eligibility, translation sequence, rejection prevention, and official stamp verification."
              items={DOCUMENTATION_PROBLEMS_FAQS}
              defaultOpenIndex={0}
              emitJsonLd={true}
            />
          </section>
        )}

        {/* Direct New Delhi Desk Consultation Banner */}
        <section
          aria-labelledby="hub-direct-desk-cta"
          className="relative overflow-hidden rounded-2xl bg-[#0A192F] text-white border border-slate-800 shadow-lg"
        >
          <div
            aria-hidden="true"
            className="h-1 w-full bg-gradient-to-r from-[#0F766E] via-[#F3C969] to-[#25D366]"
          />
          <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F3C969]">
                Direct New Delhi Document Desk · Pre-Submission Verification
              </p>
              <h2
                id="hub-direct-desk-cta"
                className="text-xl sm:text-2xl font-extrabold font-display tracking-tight text-white leading-snug"
              >
                Still Unsure Which Route Applies to Your Certificate?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Send clear front-and-back photos on WhatsApp or schedule a 5-minute callback with our Mayur Vihar, New Delhi specialists. We verify HRD vs. SDM eligibility, affidavit wording, and embassy requirements before you ship any original paper.
              </p>
              <p className="text-xs text-slate-400 pt-1">
                Free 2-minute WhatsApp scan review · CCTV-recorded original handling · Pan-India pickup &amp; insured NRI courier
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch gap-2.5 shrink-0 lg:min-w-[260px]">
              <a
                href={getWhatsAppUrl(
                  isChecklistsMode
                    ? "Hello Fatima Global Attestation, I reviewed your Pre-Submission Checklists and would like a free WhatsApp scan verification before couriering my originals."
                    : "Hello Fatima Global Attestation, I need expert route verification for my Indian document attestation/apostille issue. Sharing details shortly."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-[#052e16] text-sm font-extrabold transition-colors shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Free Scan Check</span>
              </a>

              <button
                type="button"
                onClick={() => setPriorityCallOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <CalendarClock className="w-4 h-4 text-[#F3C969] shrink-0" />
                <span>Book a Priority Call</span>
              </button>

              <a
                href={`tel:${BUSINESS_CONFIG.telPhone}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-xs font-semibold text-teal-200 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span>Call Delhi Desk: {BUSINESS_CONFIG.displayPhone}</span>
              </a>
            </div>
          </div>
        </section>

        <DisclaimerBox text="Fatima Global Attestation is an independent private documentation consultancy in New Delhi—not a government ministry or foreign embassy. Official requirements can change; always confirm your receiving university, employer, or embassy checklist before submission." />

        {/* Direct Quotation & Document Audit Form */}
        <section id="problem-quote-form" className="scroll-mt-20">
          <QuoteForm
            title="Need a Pre-Submission Audit Before Sending Originals?"
            subtitle="Tell us your document issue (Name/DOB mismatch, translation order, HRD/SDM, or urgent deadline) and destination country for clear, honest guidance."
          />
        </section>
      </main>

      <BookPriorityCallModal
        isOpen={priorityCallOpen}
        onClose={() => setPriorityCallOpen(false)}
        defaultDocument={
          isChecklistsMode
            ? "Pre-Submission Document Check"
            : "Document Problem & Route Consultation"
        }
        defaultNote={
          isChecklistsMode
            ? "Requesting a pre-submission checklist review before couriering original Indian documents."
            : "Requesting expert route guidance for an Indian document attestation / apostille issue."
        }
      />
    </div>
  );
};

export default DocumentationProblemsGuidePage;
