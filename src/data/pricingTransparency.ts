export interface PricingFaqItem {
  question: string;
  answer: string;
}

export interface FeeTransparencyRow {
  id: string;
  routeTitle: string;
  routeSubtitle: string;
  category: "Hague Apostille" | "Gulf Embassy & MOFA" | "Commercial & Special";
  featuredOnHome: boolean;
  timeline: string;
  governmentFee: {
    headline: string;
    detail: string;
  };
  universityHrdFee: {
    headline: string;
    detail: string;
  };
  embassyMofaFee: {
    headline: string;
    detail: string;
  };
  serviceFee: {
    headline: string;
    detail: string;
  };
  relatedHref?: string;
}

export interface IncludedFreeItem {
  title: string;
  description: string;
}

export const PRICING_PAGE_META = {
  seoTitle:
    "Attestation & Apostille Fees in India (2026) | FGA",
  metaDescription:
    "Clear 4-layer fee breakdown for Indian MEA Apostille (₹50 Govt fee), State HRD, UAE & Saudi Embassy/MOFA fees, and Fatima Global charges. Zero hidden costs.",
  h1: "Transparent Attestation & Apostille Fee Breakdown",
  subtitle:
    "Most agencies bundle everything into one opaque lump sum. We separate official Government fees, University/HRD charges, Foreign Embassy/MOFA levies, and our flat coordination fee before you ever dispatch an original document.",
  breadcrumbLabel: "Pricing & Fee Breakdown",
  lastVerified: "2026-11-30",
};

export const FEE_TRANSPARENCY_ROWS: FeeTransparencyRow[] = [
  {
    id: "mea-apostille-sdm",
    routeTitle: "MEA Hague Apostille (Delhi SDM Route)",
    routeSubtitle:
      "Italy, France, Spain, Netherlands, Poland, Canada (Jan 2024+), Vietnam (Sept 2026+), Oman, Bahrain, USA, UK, Australia",
    category: "Hague Apostille",
    featuredOnHome: true,
    timeline: "3 – 5 Working Days",
    governmentFee: {
      headline: "₹50 / doc (Official MEA)",
      detail:
        "+ ~₹84–90 authorized MEA outsourcing center fee & ₹3/page scan charge.",
    },
    universityHrdFee: {
      headline: "₹0 (Not Required)",
      detail:
        "Delhi SDM pre-authentication replaces State HRD for eligible Hague personal & academic files.",
    },
    embassyMofaFee: {
      headline: "₹0 (Waived)",
      detail:
        "No Embassy or MOFA stamp required across 120+ Hague Convention member nations.",
    },
    serviceFee: {
      headline: "Flat Coordination Fee",
      detail:
        "Quoted upfront in writing before pickup. Covers scan audit, SDM + MEA filing & live FGA tracking.",
    },
    relatedHref: "/services/apostille",
  },
  {
    id: "mea-apostille-hrd",
    routeTitle: "MEA Apostille + State HRD / e-Sanad",
    routeSubtitle:
      "Mandatory State Education HRD degrees (Italy DOV/CIMEA, Austria, Portugal, Poland & university-verified routes)",
    category: "Hague Apostille",
    featuredOnHome: true,
    timeline: "7 – 25 Working Days",
    governmentFee: {
      headline: "₹50 / doc (Official MEA)",
      detail:
        "+ ~₹84–90 outsourcing center fee. e-Sanad online payment directly to MEA/NIC where integrated.",
    },
    universityHrdFee: {
      headline: "Varies (₹500 – ₹3,500+)",
      detail:
        "Official University verification DD or e-Sanad DIA fee paid at actuals with institutional receipt.",
    },
    embassyMofaFee: {
      headline: "₹0 (Waived)",
      detail:
        "MEA QR Apostille is final legalization. Optional sworn translation quoted separately only if required.",
    },
    serviceFee: {
      headline: "Itemized HRD + MEA Fee",
      detail:
        "Flat facilitation fee quoted upfront based on issuing state board/university & courier tier.",
    },
    relatedHref: "/services/state-hrd-home-department-attestation",
  },
  {
    id: "uae-embassy-mofa",
    routeTitle: "UAE Embassy Attestation + UAE MOFA",
    routeSubtitle:
      "Employment, Golden Visa & Family Residence (Degrees, Marriage & Birth Certificates)",
    category: "Gulf Embassy & MOFA",
    featuredOnHome: true,
    timeline: "5 – 9 Working Days",
    governmentFee: {
      headline: "₹0 (MEA Normal Gratis)",
      detail:
        "MEA Normal Attestation has ₹0 government fee (+ ~₹84–90 authorized counter logistics fee).",
    },
    universityHrdFee: {
      headline: "₹0 via SDM / Varies for HRD",
      detail:
        "Delhi SDM accepted for most UAE visas; State HRD fee applies only if specifically requested by employer.",
    },
    embassyMofaFee: {
      headline: "AED 150 + AED 150",
      detail:
        "Official UAE Embassy (AED 150) + UAE MOFA (AED 150) statutory fee per personal/educational document.",
    },
    serviceFee: {
      headline: "Flat UAE Corridor Fee",
      detail:
        "Transparent coordination charge covering MEA, UAE Embassy New Delhi & optional Dubai/Abu Dhabi MOFA.",
    },
    relatedHref: "/countries/uae-mofa-attestation",
  },
  {
    id: "saudi-sacm-embassy-mofa",
    routeTitle: "Saudi Arabia (State HRD + MEA + SACM + Embassy + MOFA)",
    routeSubtitle:
      "Saudi Work Visa, SCFHS Healthcare / Nurses & Family Iqama (MEA Apostille is NOT accepted)",
    category: "Gulf Embassy & MOFA",
    featuredOnHome: true,
    timeline: "12 – 25 Working Days",
    governmentFee: {
      headline: "₹0 (MEA Normal Gratis)",
      detail:
        "Must use MEA Normal Attestation (+ ~₹84–90 counter fee). Indian Hague Apostille is rejected by Saudi missions.",
    },
    universityHrdFee: {
      headline: "Mandatory (₹500 – ₹3,500+)",
      detail:
        "State HRD & university verification mandatory for degrees (Delhi SDM rejected by SACM).",
    },
    embassyMofaFee: {
      headline: "Varies (SACM + Embassy + SAR 30)",
      detail:
        "Includes SACM cultural verification, Royal Saudi Embassy consular channel & Saudi MOFA (SAR 30).",
    },
    serviceFee: {
      headline: "End-to-End Saudi Desk Fee",
      detail:
        "Itemized quote shared upfront before pickup. Includes offer-letter/bonafide compliance audit.",
    },
    relatedHref: "/countries/saudi-arabia-attestation",
  },
  {
    id: "qatar-kuwait-embassy-mofa",
    routeTitle: "Qatar & Kuwait Embassy + MOFA Attestation",
    routeSubtitle:
      "Full-time Degrees, Marriage & Birth Certificates for Doha & Kuwait City employment/residence",
    category: "Gulf Embassy & MOFA",
    featuredOnHome: false,
    timeline: "8 – 18 Working Days",
    governmentFee: {
      headline: "₹0 (MEA Normal Gratis)",
      detail:
        "MEA Normal Attestation has ₹0 government fee (+ ~₹84–90 authorized counter charge).",
    },
    universityHrdFee: {
      headline: "Varies (₹500 – ₹3,500+)",
      detail:
        "State HRD + bonafide/regular-study letter mandatory for Qatar degrees; SDM/Home Dept for personal docs.",
    },
    embassyMofaFee: {
      headline: "QAR 100–150 / KWD 5–20",
      detail:
        "Official Embassy stamping in New Delhi plus destination MOFA statutory fee (Qatar / Kuwait).",
    },
    serviceFee: {
      headline: "Flat GCC Coordination Fee",
      detail:
        "Quoted clearly in INR upfront with separate line items for Embassy, MOFA & courier dispatch.",
    },
    relatedHref: "/services/mofa-attestation",
  },
  {
    id: "commercial-chamber-export",
    routeTitle: "Commercial & Export Documents (Chamber + MEA + Embassy)",
    routeSubtitle:
      "Commercial Invoices, Certificate of Origin (COO), Packing Lists, Board Resolutions & Corporate POA",
    category: "Commercial & Special",
    featuredOnHome: true,
    timeline: "3 – 8 Working Days",
    governmentFee: {
      headline: "₹50 Apostille / ₹0 Normal",
      detail:
        "+ Chamber of Commerce endorsement fee (₹500 – ₹2,500/doc depending on recognized Chamber).",
    },
    universityHrdFee: {
      headline: "Not Applicable (N/A)",
      detail:
        "Commercial papers bypass State HRD/SDM and authenticate via an authorized Indian Chamber of Commerce.",
    },
    embassyMofaFee: {
      headline: "₹0 (Hague) / Varies (Gulf)",
      detail:
        "UAE eDAS Export Invoice/COO: AED 150. UAE Corporate POA/MOA: AED 2,000 Embassy + AED 2,000 MOFA.",
    },
    serviceFee: {
      headline: "Corporate Flat Desk Fee",
      detail:
        "Per-document or batch export rate quoted upfront. GST invoice and official receipts provided.",
    },
    relatedHref: "/services/commercial-document-attestation",
  },
  {
    id: "mainland-china-cvasc",
    routeTitle: "Mainland China Legalization (HCCH Article 12 Route)",
    routeSubtitle:
      "Z-Visa Degrees, PCC & Civil Records (Indian MEA Apostille is NOT accepted in Mainland China)",
    category: "Commercial & Special",
    featuredOnHome: false,
    timeline: "7 – 12 Working Days",
    governmentFee: {
      headline: "₹0 (MEA Normal Gratis)",
      detail:
        "Due to HCCH Article 12 objection, documents must take MEA Normal Attestation (+ ~₹84–90 counter fee).",
    },
    universityHrdFee: {
      headline: "₹0 via SDM / Varies for HRD",
      detail:
        "Delhi SDM accepted for most personal/PCC files; State HRD if requested by Chinese employer/provincial bureau.",
    },
    embassyMofaFee: {
      headline: "~₹4,092 Civil / ~₹8,071 Comm.",
      detail:
        "Official CVASC New Delhi consular + service center schedule (regular processing tier).",
    },
    serviceFee: {
      headline: "China CVASC Filing Fee",
      detail:
        "Covers application form accuracy check, MEA Normal, CVASC submission & insured return delivery.",
    },
    relatedHref: "/services/embassy-legalization",
  },
  {
    id: "translation-affidavit-notary",
    routeTitle: "Certified Translation & Name-Mismatch Affidavit",
    routeSubtitle:
      "One and Same Person Affidavit, Single Status, Arabic/German/Italian/Portuguese Sworn Translation",
    category: "Commercial & Special",
    featuredOnHome: false,
    timeline: "2 – 5 Working Days",
    governmentFee: {
      headline: "₹50 Apostille / ₹0 Normal",
      detail:
        "+ ₹100 Non-Judicial Stamp Paper & Notary Public register fee when drafting an affidavit.",
    },
    universityHrdFee: {
      headline: "Not Applicable (N/A)",
      detail:
        "Affidavits & translations authenticate via Notary Public + Delhi SDM prior to MEA stamping.",
    },
    embassyMofaFee: {
      headline: "₹0 (Hague) / Varies (Embassy)",
      detail:
        "No embassy charge for Hague Apostille countries; applicable embassy fee if stamped for Gulf missions.",
    },
    serviceFee: {
      headline: "Per-Page / Flat Drafting Fee",
      detail:
        "Quoted upfront after WhatsApp scan inspection so you never pay for unnecessary translation stamps.",
    },
    relatedHref: "/guides/name-mismatch-affidavit-apostille",
  },
];

export const INCLUDED_FREE_PILLARS: IncludedFreeItem[] = [
  {
    title: "Pre-Submission WhatsApp Scan Audit",
    description:
      "We inspect your degree, birth, marriage, or commercial scans for name mismatches, missing registrar signatures, or plastic lamination before you spend a single rupee.",
  },
  {
    title: "Itemized Written Quotation Before Pickup",
    description:
      "Every quote separates Government/MEA fees, University/HRD charges, Embassy/MOFA fees, and our coordination fee—no mid-process surprise add-ons.",
  },
  {
    title: "CCTV Unboxing Video & Waterproof Sleeves",
    description:
      "When your original certificates arrive at our Mayur Vihar Phase 1, New Delhi desk, we log unboxing on camera and protect every sheet in rigid acid-free sleeves.",
  },
  {
    title: "Live FGA Order Tracking & Pre-Dispatch Scan Proof",
    description:
      "Track each government milestone online and verify high-resolution WhatsApp photos of your finished Apostille/Embassy stamps before insured BlueDart/DTDC return.",
  },
];

export const PRICING_FAQS: PricingFaqItem[] = [
  {
    question:
      "Why is the official MEA Apostille fee ₹50, while agencies quote a higher total amount?",
    answer:
      "The ₹50 fee (and ₹0 for MEA Normal Attestation) is strictly the statutory Government of India stamp fee at the Ministry of External Affairs. Because MEA no longer accepts direct walk-in submissions from individuals, every document must also pass through an MEA-authorized outsourcing center (~₹84–90/doc + scan fee), mandatory pre-authentication (Delhi SDM, State HRD, Home Department, or Chamber of Commerce), and often foreign Embassy/MOFA counters plus two-way insured courier logistics. Our Fee Transparency Matrix separates every single layer so you know exactly where every rupee goes.",
  },
  {
    question:
      "Do I have to pay the full amount upfront before my documents are checked?",
    answer:
      "No. Step 1 is always a free WhatsApp scan verification. We confirm the exact route (e.g., whether Delhi SDM is accepted or State HRD is mandatory, and whether Hague Apostille or Embassy Legalization applies) and send an itemized written quotation first. You only proceed once you approve the exact breakdown.",
  },
  {
    question:
      "Why do University / State HRD verification fees vary so much across India?",
    answer:
      "Each Indian university and state board sets its own official verification fee (usually payable via Demand Draft, online portal, or e-Sanad DIA gateway). For example, some state universities charge ₹500–₹1,000 for verification while others charge ₹2,000–₹3,500+ depending on graduation year and archive retrieval. We pass university/HRD statutory fees at actuals and share official fee receipts whenever issued.",
  },
  {
    question:
      "Why is UAE Commercial Power of Attorney / MOA much more expensive than an Export Invoice?",
    answer:
      "The UAE Ministry of Foreign Affairs (MOFA) and UAE Embassy apply two distinct statutory fee tiers for commercial papers. Standard export trade documents (Commercial Invoices and Certificates of Origin) processed through UAE eDAS carry an official fee of AED 150, whereas corporate legal instruments such as Power of Attorney (POA), Board Resolutions, and Memorandum of Association (MOA) carry a statutory consular fee of AED 2,000 at the UAE Embassy plus AED 2,000 at UAE MOFA.",
  },
  {
    question:
      "What happens if my order is cancelled before submission at the Embassy or MEA?",
    answer:
      "If you cancel an order before your document has been physically submitted to a government authority, university, or foreign embassy, 100% of all unspent statutory government, HRD, and embassy fees are refunded within 5–7 business days, and your original documents are returned promptly via insured courier.",
  },
  {
    question:
      "Is there an extra charge for removing lamination on the back of a certificate?",
    answer:
      "MEA and embassies reject certificates if the back is sealed in plastic lamination. During our free pre-submission WhatsApp audit, we check whether a safe back-window release is required and include any lamination preparation cost transparently in your initial written quote—never as a hidden surprise later.",
  },
];
