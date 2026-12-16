/**
 * FATIMA GLOBAL ATTESTATION — Shared Data for `/b2b-partners`
 * Single Source of Truth used by both `B2BPartnersPage.tsx` (React UI)
 * and `src/utils/seo.ts` (SSR metadata, WebPage/Service/FAQPage JSON-LD, and <noscript> HTML).
 *
 * Safe to import in both Browser and Node.js (`server.ts`).
 */

export interface B2BPartnerSegment {
  id: string;
  label: string;
  shortTitle: string;
  headline: string;
  painPoint: string;
  howWeHelp: string;
  typicalDocuments: string[];
  popularCorridors: string;
  turnaroundNote: string;
  whatsappSamplePrompt: string;
}

export interface B2BOperationalPillar {
  id: string;
  number: string;
  title: string;
  summary: string;
}

export interface B2BTrialStep {
  step: string;
  title: string;
  detail: string;
}

export interface B2BFaqItem {
  question: string;
  answer: string;
}

export const B2B_PARTNERS_META = {
  path: "/b2b-partners",
  breadcrumbLabel: "B2B & Agency Partners",
  seoTitle: "B2B Apostille & Attestation Partner Delhi | Fatima Global",
  metaDescription:
    "Confidential New Delhi B2B MEA Apostille, HRD/SDM & Embassy back-office desk for travel agents, study abroad consultants, manpower agencies & corporate HR.",
  h1: "Your Confidential New Delhi MEA, HRD & Embassy Back-Office Partner",
  subtitle:
    "Built for Study Abroad Consultants, Travel & Visa Agencies, Manpower Recruiters, Exporters, and Corporate HR Teams across India. Strictly white-label, zero client poaching, CCTV batch intake, and private wholesale partner slabs.",
  lastVerified: "2026-12-08",
} as const;

export const B2B_PARTNER_SEGMENTS: B2BPartnerSegment[] = [
  {
    id: "study-abroad",
    label: "Study Abroad Consultants",
    shortTitle: "Study Abroad",
    headline: "Intake-Season Bulk Apostille, State HRD & Sworn Translations",
    painPoint:
      "During peak Spring and Fall admissions, one wrong Delhi SDM stamp on an Italy DOV degree or a delayed translation can cost a student their university seat and damage your consultancy's reputation.",
    howWeHelp:
      "Your counselors share student certificate scans on a dedicated WhatsApp desk before dispatch. We verify State HRD vs. Delhi SDM eligibility, check lamination/name mismatches upfront, and coordinate MEA Apostille plus certified Italian, German, French, or Spanish translations in the exact legal order.",
    typicalDocuments: [
      "Degree, Provisional & Consolidated Marksheets",
      "Birth Certificate & Police Clearance (RPO PCC)",
      "Italy DOV / CIMEA State HRD + MEA Apostille",
      "Germany APS Verification Guidance & Sworn German Translation",
    ],
    popularCorridors: "Italy, Germany, UK, France, Ireland, Spain, Poland, Canada, Australia",
    turnaroundNote: "2–3 working days for Delhi SDM + MEA Apostille batches",
    whatsappSamplePrompt:
      "Hello Azad K & Fatima Global B2B Desk, we are a Study Abroad Consultancy and would like to request your confidential B2B Apostille & HRD rate card.",
  },
  {
    id: "travel-visa-agents",
    label: "Travel & Visa Agencies",
    shortTitle: "Travel & Visa Agents",
    headline: "100% White-Label New Delhi Desk for Non-Delhi Agencies",
    painPoint:
      "If your agency operates outside Delhi, coordinating MEA counters, Embassies, and reliable local runners wastes staff hours — and bad Delhi sub-agents risk losing originals or directly contacting your customers.",
    howWeHelp:
      "We act strictly as your silent Mayur Vihar Phase 1 back-office. Your sealed batch is opened under CCTV camera, tracked under separate FGA IDs, and returned in plain unbranded packaging with zero Fatima Global stickers, flyers, or calls to your clients.",
    typicalDocuments: [
      "Tourist, Spouse & Family Residence Marriage / Birth Certificates",
      "PCC Apostille & Non-Hague Embassy Legalization",
      "Single Status (Bachelorhood) Affidavits & Sponsorship Letters",
      "Safe Back-Window Preparation for Laminated Originals",
    ],
    popularCorridors: "120+ Hague Countries + UAE, Qatar, Kuwait, Saudi Arabia, China, Egypt",
    turnaroundNote: "Same-day intake logging & daily consolidated WhatsApp status sheet",
    whatsappSamplePrompt:
      "Hello Azad K & Fatima Global B2B Desk, we are a Travel & Visa Agency looking for a confidential white-label New Delhi partner for MEA Apostille & Embassy attestation.",
  },
  {
    id: "manpower-recruitment",
    label: "Manpower & Nursing Agencies",
    shortTitle: "Manpower & Nursing",
    headline: "High-Volume Gulf Embassy, Cultural Attaché & MOFA Batches",
    painPoint:
      "Gulf employers set strict mobilization cutoffs. A single rejected nursing degree, unverified HRD seal, or missing Qatar 3-document bundle holds up an entire candidate deployment batch.",
    howWeHelp:
      "We pre-screen candidate packets for UAE Embassy/MOFA, Saudi HRD + Cultural Attaché + Royal Saudi Embassy, Qatar (Degree + Final Marksheet + Bonafide), Kuwait, Oman, and Israel B/1 PCC/Medical Apostille — updating your operations desk batch by batch.",
    typicalDocuments: [
      "Engineering, Diploma, B.Sc Nursing & GNM Certificates",
      "State Nursing Council & Good Standing Verifications",
      "RPO Passport Seva PCC & GAMCA / Medical Fitness Certificates",
      "Saudi HRD + Cultural Attaché + MOFA & UAE MOFA Bundles",
    ],
    popularCorridors: "UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, Israel, Europe",
    turnaroundNote: "Priority batch tracking with candidate-wise status rows",
    whatsappSamplePrompt:
      "Hello Azad K & Fatima Global B2B Desk, we are an Overseas Manpower / Nursing Recruitment Agency and want to discuss bulk Gulf & Europe attestation rates.",
  },
  {
    id: "corporate-hr",
    label: "Corporate HR & Global Mobility",
    shortTitle: "Corporate HR",
    headline: "Relocation Dossiers with NDA Privacy & Tax-Compliant Billing",
    painPoint:
      "HR and global mobility managers relocating senior engineers, doctors, or executives abroad need predictable SLAs, clear audit trails, and clean itemized invoicing — not unorganized local brokers.",
    howWeHelp:
      "We coordinate home/office pickup across India for employee degrees, marriage certificates, and children's birth certificates, provide individual live FGA tracking links for HR oversight, and issue itemized corporate billing separating official government fees from service charges.",
    typicalDocuments: [
      "Employee Degree & Experience Certificate Legalization",
      "Dependent Spouse Marriage & Child Birth Certificates",
      "Corporate Deputation & Secondment Letters",
      "Pan-India Insured Pickup & Desk-to-Desk Return Delivery",
    ],
    popularCorridors: "UAE, Saudi Arabia, Germany, Netherlands, UK, USA, Singapore, Australia",
    turnaroundNote: "Dedicated point of contact (Azad K Desk) with SLA milestones",
    whatsappSamplePrompt:
      "Hello Azad K & Fatima Global B2B Desk, I am from a Corporate HR / Global Mobility team and need structured employee document attestation & invoicing details.",
  },
  {
    id: "exporters-ca-cs",
    label: "Exporters & CA / CS Firms",
    shortTitle: "Exporters & CA/CS",
    headline: "Chamber of Commerce, MEA & Embassy Commercial Legalization",
    painPoint:
      "Delayed commercial invoices, Certificates of Origin, or overseas branch Power of Attorney filings freeze letter-of-credit payments, customs clearance, and international tender bids.",
    howWeHelp:
      "We audit company letterhead seals, signatory board resolutions, and IEC/GST supporting copies on WhatsApp before dispatch, then execute Chamber of Commerce endorsement, MEA Commercial Apostille/Attestation, and destination Embassy legalization cleanly.",
    typicalDocuments: [
      "Commercial Invoices, Packing Lists & Certificates of Origin (COO)",
      "Certificate of Incorporation (COI), MoA, AoA & Board Resolutions",
      "Commercial Power of Attorney (POA) & Agency Agreements",
      "Free Sale Certificates, GMP & Export Tender Authorizations",
    ],
    popularCorridors: "UAE (eDAS / Commercial), Saudi Arabia, Egypt, Qatar, Kuwait, Europe, LatAm",
    turnaroundNote: "Fast New Delhi Chamber + MEA Commercial coordination",
    whatsappSamplePrompt:
      "Hello Azad K & Fatima Global B2B Desk, we handle corporate/export documentation and need B2B assistance for Chamber of Commerce, MEA, and Embassy legalization.",
  },
];

export const B2B_OPERATIONAL_PILLARS: B2BOperationalPillar[] = [
  {
    id: "white-label",
    number: "01",
    title: "100% White-Label & Zero Client Poaching",
    summary:
      "Your client belongs strictly to you. On partner batches, we never call or message your end-client and never insert Fatima Global pamphlets, branded stickers, or contact cards inside return courier packets.",
  },
  {
    id: "private-slabs",
    number: "02",
    title: "Confidential B2B Wholesale Rate Slabs",
    summary:
      "Partner pricing is never published on public retail pages so your agency's retail margin stays protected. Volume-based B2B slabs are shared privately after a quick agency/company verification.",
  },
  {
    id: "cctv-custody",
    number: "03",
    title: "CCTV Batch Unboxing & Individual Sleeves",
    summary:
      "Even when you courier 20 or 50 originals together, our Mayur Vihar Phase 1 desk records CCTV unboxing on arrival and places every single certificate in its own barcoded acid-free rigid sleeve.",
  },
  {
    id: "pre-check",
    number: "04",
    title: "Pre-Dispatch Scan Audit for Your Staff",
    summary:
      "Your counselors or coordinators can send document photos on WhatsApp before shipping. We flag laminated backs, local police PCCs, or name mismatches upfront so you avoid costly return trips.",
  },
  {
    id: "batch-tracking",
    number: "05",
    title: "Consolidated Daily Batch Status Updates",
    summary:
      "Instead of calling ten times for updates, your operations desk receives clear milestone tracking (Intake, HRD/SDM, MEA, Embassy, Return AWB) across every active file in one structured summary.",
  },
  {
    id: "clean-billing",
    number: "06",
    title: "Transparent Itemized Billing & Receipts",
    summary:
      "Every batch statement clearly separates official MEA/Embassy/University government fees from partner handling charges — making client reconciliation and corporate accounting straightforward.",
  },
];

export const B2B_TRIAL_STEPS: B2BTrialStep[] = [
  {
    step: "Step 01",
    title: "Quick Partner Verification & Confidential Rate Card",
    detail:
      "Share your agency/company name, city, and monthly document corridor on our B2B desk below. Azad K's team verifies your profile and sends your private B2B wholesale rate sheet on WhatsApp.",
  },
  {
    step: "Step 02",
    title: "Test Us with 1–2 Trial Files First (Zero Commitment)",
    detail:
      "Don't shift your whole pipeline on Day 1. Send 1 or 2 live files to experience our pre-check accuracy, CCTV unboxing video, Delhi SDM/MEA turnaround speed, and plain white-label return delivery.",
  },
  {
    step: "Step 03",
    title: "Dedicated Partner WhatsApp Desk & Volume Tier",
    detail:
      "Once satisfied with the trial turnaround, we set up a dedicated WhatsApp coordination group for your staff with locked monthly volume rates and priority Mayur Vihar Phase 1 processing.",
  },
];

export const B2B_CORRIDOR_OPTIONS = [
  "MEA Apostille (120+ Hague Countries — Degree, Birth, Marriage, PCC)",
  "Saudi Arabia Death Claim (Warisa / Sharia Wakala / GOSI)",
  "UAE Embassy & MOFA Attestation",
  "Saudi HRD, Cultural Attaché & MOFA",
  "Qatar, Kuwait, Oman & Bahrain Gulf Legalization",
  "Italy DOV / Europe State HRD & Apostille",
  "Germany APS / Sworn & Certified Translations",
  "Commercial / Chamber of Commerce / Export Docs",
] as const;

export const B2B_VOLUME_OPTIONS = [
  "Trial Batch (1–5 docs to test service)",
  "5–20 documents / month",
  "20–50 documents / month",
  "50+ documents / month (High Volume)",
] as const;

export const B2B_URGENCY_OPTIONS = [
  {
    id: "standard" as const,
    label: "Standard Rate Card & Regular Batch",
    detail: "Private B2B wholesale slab & 1–2 trial files on normal working-day schedule",
  },
  {
    id: "urgent" as const,
    label: "Urgent Requirement / Tight Cutoff",
    detail: "Flight, VFS, university intake, mobilization, or claim deadline — priority Delhi triage",
  },
];

export const B2B_URGENT_PROTOCOL = [
  {
    step: "01",
    title: "Immediate Pre-Check on WhatsApp",
    detail:
      "Send clear photos of the certificates before booking courier. We confirm within working hours whether fast-track Delhi SDM + MEA Apostille (2–3 working days) is valid for your destination.",
  },
  {
    step: "02",
    title: "Same-Day Morning Cutoff Intake",
    detail:
      "Urgent packets reaching our Mayur Vihar Phase 1 desk before morning counter dispatch are unboxed on CCTV, logged immediately, and queued for same-day processing.",
  },
  {
    step: "03",
    title: "Honest Timeline Before You Commit",
    detail:
      "Where Issuing-State HRD, Saudi Embassy, or Cultural Attaché timelines apply, we give you the real counter schedule upfront so you never give your client a false promise.",
  },
] as const;

export const B2B_FAQS: B2BFaqItem[] = [
  {
    question:
      "Will Fatima Global Attestation ever contact our end-clients or put branding on return envelopes?",
    answer:
      "Never. For all registered B2B agency partners, we follow a strict zero-poaching and white-label protocol. All communication, CCTV unboxing clips, and status updates go exclusively to your agency coordinator, and return dispatches are packed in plain unbranded sleeves and courier envelopes on request.",
  },
  {
    question:
      "Why aren't B2B wholesale rates listed publicly on your website?",
    answer:
      "To protect our partner agencies' retail margins. Public visitors see transparent government-fee and retail guidance, while verified Study Abroad Consultants, Travel Agents, Manpower Agencies, and Corporate HR teams receive a confidential tiered B2B rate sheet privately via WhatsApp or email.",
  },
  {
    question:
      "Can you handle urgent agency files with tight flight, VFS, or university intake deadlines?",
    answer:
      "Yes. Mark your inquiry as Urgent Requirement or message our New Delhi desk with the document scan and target date. Eligible Hague Apostille files via Delhi SDM + MEA typically move in 2–3 working days when received before our morning counter cutoff; for State HRD or Gulf Embassy cases, we confirm realistic counter timelines upfront before dispatch.",
  },
  {
    question:
      "Do you assist B2B partners with specialized cases like Saudi Arabia Death Claim (Warisa / Wakala / GOSI) paperwork?",
    answer:
      "Yes. Agencies, welfare offices, and community coordinators across India partner with our New Delhi desk for sensitive Saudi Arabia Death Claim dossiers — including Legal Heir (Warisa), Sharia Power of Attorney (Wakala), Death Certificate attestation, Arabic translation, and MEA/Embassy coordination with full confidentiality.",
  },
  {
    question:
      "Can our agency start with just 1 or 2 trial documents before committing monthly volume?",
    answer:
      "Yes — we actually encourage starting with 1–2 trial files. That lets your operations team verify our Mayur Vihar Phase 1 desk speed, pre-submission scan audit quality, e-Sanad QR authenticity, and white-label return packaging with zero long-term lock-in.",
  },
  {
    question:
      "How do we track 10 to 50 documents sent together in one courier batch?",
    answer:
      "Upon arrival in New Delhi, we share a single CCTV batch-unboxing video, assign an individual FGA Tracking ID to each candidate's certificate, and send your team a clean consolidated status update at every stage (SDM/HRD, MEA Apostille/Attestation, Embassy, and Return Courier AWB).",
  },
  {
    question:
      "Do you handle both fast-track Delhi SDM (2–3 working days) and Issuing-State HRD for pan-India agencies?",
    answer:
      "Yes. We coordinate fast-track Delhi SDM + MEA Apostille (typically 2–3 working days) wherever destination countries accept it, as well as Issuing-State HRD across major Indian states for strict destinations like Saudi Arabia work visas and Italy DOV.",
  },
  {
    question:
      "Do you support itemized billing for Corporate HR teams and exporters?",
    answer:
      "Yes. Corporate HR departments, exporters, and CA/CS firms receive clear itemized billing separating statutory MEA/Embassy/Chamber charges from handling fees so internal finance approvals and reimbursements remain clean and auditable.",
  },
];
