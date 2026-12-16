/**
 * Shared FAQ arrays for the 8 high-value service & utility pages so that
 * visible React UI (<FAQAccordion>), static SSR HTML (#fga-ssr-shell), and
 * Schema.org FAQPage JSON-LD stay 100% synchronized with zero mismatch.
 */

export interface SharedFaqItem {
  question: string;
  answer: string;
}

export const CORPORATE_HR_FAQS: SharedFaqItem[] = [
  {
    question: "How does consolidated tracking work for bulk employee batches?",
    answer:
      "Every employee file in your batch receives an individual FGA Tracking ID alongside a single master batch sheet shared with your HR SPOC. Your team also receives real-time WhatsApp photo and video proof at every major milestone (HRD, MEA, and Embassy).",
  },
  {
    question:
      "Can you process Germany APS, Saudi QVP, and UAE MOFA together for different employees?",
    answer:
      "Yes. Our New Delhi desk separates each batch by destination treaty and pre-authentication requirement—routing Hague destinations through MEA Apostille and Gulf/non-Hague destinations through the exact Embassy and MOFA chain.",
  },
  {
    question:
      "Do we get one dedicated point of contact instead of calling multiple agents?",
    answer:
      "Yes. Every corporate HR and recruitment account is assigned one dedicated coordinator at our Mayur Vihar Phase 1, New Delhi desk for pre-audit checks, courier intake, status escalation, and billing.",
  },
  {
    question:
      "How are original employee certificates kept safe during bulk handling?",
    answer:
      "Each employee's certificates are placed inside an individual barcoded waterproof sleeve upon CCTV-logged intake, stored overnight inside our locked steel vault in New Delhi, and returned via insured BlueDart, DTDC, or DHL courier.",
  },
];

export const SCHEDULE_PICKUP_FAQS: SharedFaqItem[] = [
  {
    question: "Which cities are eligible for same-day doorstep document pickup?",
    answer:
      "Same-day executive doorstep pickup is available across Delhi NCR—including New Delhi, East/South/North/West/Central Delhi, Noida, Greater Noida, Gurugram, Faridabad, and Ghaziabad (pincodes starting with 110, 201, 122, and 121). All other Indian cities are covered by insured BlueDart/DTDC doorstep courier collection.",
  },
  {
    question:
      "Will someone check my documents before I hand over original certificates?",
    answer:
      "Yes. Before dispatching our Delhi NCR executive or generating your insured Pan-India AWB label, our desk reviews clear WhatsApp front-and-back photos of your documents to catch plastic lamination, spelling mismatches, or wrong issuing authorities upfront.",
  },
  {
    question:
      "How do I get proof once my courier parcel arrives at your New Delhi office?",
    answer:
      "The moment your sealed packet reaches our Mayur Vihar Phase 1, New Delhi desk, we record a continuous CCTV unboxing video showing the intact seal and each certificate, then share the video and your FGA Tracking ID directly on WhatsApp.",
  },
  {
    question:
      "Do you accept Saturday pickups or walk-in submissions in New Delhi?",
    answer:
      "Yes. Our Mayur Vihar Phase 1 desk operates Monday to Saturday (9:30 AM to 6:30 PM IST). Submitting or scheduling pickup on Saturday places your file at the front of Monday morning's MEA and Embassy submission queue.",
  },
];

export const NRI_SERVICES_FAQS: SharedFaqItem[] = [
  {
    question:
      "Can I get my Indian certificates apostilled or attested without flying to India?",
    answer:
      "Yes. Almost all Indian MEA Apostille, Delhi SDM, State HRD (for most states), and Foreign Embassy legalization workflows can be coordinated remotely from our New Delhi desk. You can either have a family member courier the originals from anywhere in India, or ship them directly from abroad via DHL/FedEx/UPS.",
  },
  {
    question:
      "How do I know my original certificates arrived safely in New Delhi from abroad?",
    answer:
      "The moment your international DHL/FedEx envelope or Indian family courier reaches our Mayur Vihar Phase 1 desk, we record a continuous CCTV unboxing video showing your intact seal and certificates, and send it to you immediately on WhatsApp along with your FGA Tracking ID.",
  },
  {
    question:
      "Do you ship completed documents back to my overseas address in USA, UK, Europe, or UAE?",
    answer:
      "Yes. Before sealing your return packet, we send clear high-resolution photos and videos of every completed HRD, MEA, and Embassy stamp on WhatsApp for your approval. Once approved, we dispatch worldwide via insured DHL Express or FedEx with live international tracking.",
  },
  {
    question:
      "What if my parents in India have my original degree and I live abroad?",
    answer:
      "That is our most common NRI workflow. We arrange insured doorstep pickup directly from your parents' home anywhere in India, keep both you (overseas) and your family updated on WhatsApp, and ship the completed originals either directly to you abroad or back to your parents.",
  },
];

export const EMBASSY_HOLIDAYS_FAQS: SharedFaqItem[] = [
  {
    question: "Is MEA Patiala House in New Delhi open on Saturdays?",
    answer:
      "No. The Ministry of External Affairs (MEA) CPV Division in New Delhi and foreign embassies in Chanakyapuri operate Monday to Friday only and remain closed on Saturdays, Sundays, and Indian Gazetted holidays. However, Fatima Global Attestation's Mayur Vihar Phase 1 desk stays open on Saturdays for intake and pre-audit so your file enters Monday morning's first submission batch.",
  },
  {
    question:
      "Do Gulf Embassies in New Delhi close for both Indian and Gulf holidays?",
    answer:
      "Yes. The UAE, Royal Saudi, Qatar, Kuwait, and Oman Embassies in New Delhi observe major Indian Gazetted holidays as well as their own National Days and multi-day Islamic holidays (Eid-ul-Fitr and Eid-ul-Adha, which depend on moon sighting and can pause submissions for 2–4 working days).",
  },
  {
    question:
      "How early should I submit documents before Diwali, Eid, or Christmas closures?",
    answer:
      "Submit your originals at least 7–10 working days before major festival periods (Eid, Diwali, or Christmas/New Year). Embassy backlogs peak immediately before and after long holiday weekends.",
  },
];

export const DOWNLOADS_TEMPLATES_FAQS: SharedFaqItem[] = [
  {
    question:
      "Is an Authorization Letter required when an agency submits documents on my behalf?",
    answer:
      "Yes. State HRD departments, universities, and several embassies require a signed Letter of Authorization alongside a self-attested copy of the applicant's passport whenever a representative or agency submits or collects original documents.",
  },
  {
    question:
      "Are the details I type into these printable forms stored on your website?",
    answer:
      "No. All form customization runs 100% locally in your web browser for instant A4 printing or PDF saving—none of your personal or passport details are uploaded or stored on any server.",
  },
  {
    question:
      "Can I print the Single Status Affidavit specimen directly on plain A4 paper?",
    answer:
      "No. The Single Status Affidavit text on this page is an illustrative reference specimen only. It must be printed on applicable state non-judicial stamp paper, sworn before a Notary Public and First-Class Judicial Magistrate or SDM, and then attested/apostilled by MEA.",
  },
];

export const DATAFLOW_WES_FAQS: SharedFaqItem[] = [
  {
    question:
      "Is DataFlow Primary Source Verification (PSV) the same as MEA / Embassy Attestation?",
    answer:
      "No—they are two separate requirements. DataFlow PSV verifies your degree, registration, and experience directly with your Indian university, nursing/medical council, and hospital for healthcare licensing (DHA, DOH, SCFHS, QCHP). Embassy/MOFA Attestation legalizes your physical certificate for employment visa stamping. Most GCC healthcare professionals need BOTH.",
  },
  {
    question: "How do university transcripts work for WES, IQAS, or ECE?",
    answer:
      "Credential evaluators like WES (Canada/USA) require official university transcripts issued directly by the university registrar—either digitally via an approved university portal or inside a university-sealed and registrar-stamped envelope sent directly to WES.",
  },
  {
    question:
      "Do I still need State HRD & MEA Attestation after completing DataFlow?",
    answer:
      "Yes, in most GCC countries. DataFlow clears your medical license eligibility, while UAE MOFA or Saudi Embassy + QVP attestation is separately required by labor/immigration authorities for issuing your work visa.",
  },
];

export const AFFIDAVIT_MAGISTRATE_FAQS: SharedFaqItem[] = [
  {
    question:
      "Does India issue a central government 'Single Status Certificate'?",
    answer:
      "India does not have a single national unmarried registry. Instead, foreign embassies and registrars accept a sworn Single Status / Bachelorhood Affidavit executed on non-judicial stamp paper, attested by a Sub-Divisional Magistrate (SDM) or First-Class Judicial Magistrate, and authenticated with an MEA Apostille (for Hague countries) or Embassy stamp (for Non-Hague countries).",
  },
  {
    question:
      "How long is an apostilled Single Status Certificate valid abroad?",
    answer:
      "While an MEA Apostille itself does not carry an expiry date, most European and international marriage registrars require the underlying Single Status Affidavit to be issued within the last 3 to 6 months prior to your wedding date.",
  },
  {
    question:
      "What documents are needed for a Single Status / Unmarried Affidavit?",
    answer:
      "Typically you need a clear copy of your Indian Passport, Aadhaar/Address proof, Birth Certificate, parents' names, and (if previously married) a certified Family Court Divorce Decree or Spouse Death Certificate.",
  },
];

export const SAUDI_WAKALA_FAQS: SharedFaqItem[] = [
  {
    question: "What is a Saudi Electronic Wakala?",
    answer:
      "A Wakala is an official electronic Power of Attorney issued by your Saudi sponsor/employer through the Saudi Ministry of Foreign Affairs (Enjaz / Visa portal) authorizing an approved Indian recruitment agency to process your employment visa stamping against a specific Visa Block Number.",
  },
  {
    question:
      "Can I use Delhi SDM instead of State HRD for a Saudi Work Visa degree?",
    answer:
      "No. For Saudi Arabia educational degree attestation (especially when required for Saudi Cultural Attaché / QVP / Embassy legalization), Issuing-State HRD verification on regular full-time university degrees is strictly required—Delhi SDM is not accepted for Saudi educational attestation.",
  },
  {
    question: "Does Fatima Global Attestation guarantee Saudi visa approval?",
    answer:
      "No. We are an independent private documentation consultancy—not the Royal Saudi Embassy, Tasheer, or a government body. We prepare, pre-audit, and coordinate accurate attestation and supporting documentation, while final visa issuance decisions rest exclusively with the Royal Embassy of Saudi Arabia.",
  },
];
