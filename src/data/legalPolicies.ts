import { BUSINESS_CONFIG } from "../config/business.ts";

export type LegalPolicyKey = "privacy" | "terms" | "disclaimer" | "refund";

export interface LegalPolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalPolicyDefinition {
  key: LegalPolicyKey;
  slug: string;
  aliases: string[];
  shortTitle: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  lastUpdated: string;
  intro: string;
  highlightNotice?: string;
  sections: LegalPolicySection[];
}

export const LEGAL_POLICIES: Record<LegalPolicyKey, LegalPolicyDefinition> = {
  privacy: {
    key: "privacy",
    slug: "/privacy-policy",
    aliases: ["/privacy"],
    shortTitle: "Privacy Policy",
    h1: "Privacy Policy — Data Protection & Original Document Confidentiality",
    seoTitle: "Privacy Policy | Fatima Global Attestation New Delhi",
    metaDescription:
      "How Fatima Global Attestation protects client personal data, WhatsApp scans, CCTV-monitored physical custody, and insured courier dispatch in New Delhi.",
    lastUpdated: "2026-11-29",
    intro:
      "At FATIMA GLOBAL ATTESTATION, we treat the personal, academic, civil, and commercial records of our clients with strict confidentiality and physical security.",
    sections: [
      {
        heading: "1. Information We Collect",
        paragraphs: [
          "We collect only the information required to verify eligibility, provide accurate procedural quotations, and complete requested document authentication services—including your name, telephone/WhatsApp number, email address, document category, issuing state, and destination country.",
          "When you submit an enquiry through our website or WhatsApp desk, your details are used strictly to respond to your service request and coordinate your order.",
        ],
      },
      {
        heading: "2. Handling of Sensitive Documents & Scan Deletion",
        paragraphs: [
          "Digital document scans received via email or WhatsApp are used exclusively for pre-submission verification assessment, translation scoping, and statutory form preparation.",
          "We do not sell, rent, trade, or disclose client identity records, academic degrees, civil certificates, or commercial papers to unauthorized third parties or marketing brokers. Clients may request immediate deletion of shared digital scans upon completion or cancellation of their service.",
        ],
      },
      {
        heading: "3. Physical Document Custody & Tracked Courier Logistics",
        paragraphs: [
          "Original certificates received at our Mayur Vihar Phase 1, New Delhi office are unboxed under CCTV supervision, stored in individual protective sleeves inside locked steel cabinets between government or embassy submissions, and dispatched strictly through recognized trackable courier carriers (BlueDart, DTDC, DHL) or handed over per verified client instructions.",
        ],
      },
      {
        heading: "4. Analytics & Website Usage Data",
        paragraphs: [
          "Our website may use standard privacy-conscious analytics tools (such as Google Analytics 4 and Microsoft Clarity) to understand aggregate page performance, navigation bottlenecks, and enquiry button responsiveness. We do not record or transmit sensitive certificate contents into analytics tools.",
        ],
      },
      {
        heading: "5. Privacy & Data Deletion Requests",
        paragraphs: [
          `To request deletion of shared scans, update your contact records, or raise a privacy concern, please email our New Delhi compliance desk at ${BUSINESS_CONFIG.email} or call/WhatsApp ${BUSINESS_CONFIG.displayPhone}.`,
        ],
      },
    ],
  },

  terms: {
    key: "terms",
    slug: "/terms-and-conditions",
    aliases: ["/terms-of-service", "/terms"],
    shortTitle: "Terms & Conditions",
    h1: "Terms & Conditions of Documentation Facilitation Services",
    seoTitle: "Terms & Conditions | Fatima Global Attestation India",
    metaDescription:
      "Terms governing MEA Apostille, State HRD/SDM attestation, certified translation, and embassy legalization facilitation by Fatima Global Attestation.",
    lastUpdated: "2026-11-29",
    intro:
      "By engaging FATIMA GLOBAL ATTESTATION for procedural guidance, pre-submission review, or document authentication assistance, you agree to the terms outlined below.",
    sections: [
      {
        heading: "1. Authenticity of Client Documents",
        paragraphs: [
          "The client affirms that all original certificates, degrees, transcripts, civil records, and commercial documents submitted are genuine, unaltered, and lawfully issued by the stated Indian or foreign authority.",
          "Fatima Global Attestation does not assist with, alter, fabricate, or submit forged or tampered documents under any circumstances.",
        ],
      },
      {
        heading: "2. Independent Facilitation Scope & Itemized Quotations",
        paragraphs: [
          "Service quotations clearly separate private facilitation/coordination charges from applicable statutory government fees (such as MEA Apostille ₹50 / MEA Normal Attestation ₹0), authorized outsourcing center charges, university verification fees, State HRD/SDM fees, Chamber of Commerce charges, foreign embassy consular tariffs, translation charges, and insured courier costs.",
          "Any official revision in statutory government, university, or foreign embassy tariffs announced during active processing is payable at actuals by the client.",
        ],
      },
      {
        heading: "3. Pre-Submission Checks & Laminated Certificates",
        paragraphs: [
          "Clients must disclose lamination, torn edges, faded seals, or name/DOB discrepancies during the free WhatsApp scan pre-check prior to couriering originals.",
          "Where back-window delamination is requested to allow MEA or Embassy stamping on paper fibers, work proceeds only after client confirmation.",
        ],
      },
      {
        heading: "4. Limitation of Liability & Sovereign Delays",
        paragraphs: [
          "While our New Delhi desk maintains strict custody protocols during handling and tracked transit, Fatima Global Attestation is not liable for administrative delays, university verification hold-ups, diplomatic mission closures, public holidays, policy changes, courier disruptions, or force majeure events outside our control.",
        ],
      },
      {
        heading: "5. Jurisdiction & Contact",
        paragraphs: [
          `These terms are governed by the laws of India, with jurisdiction in New Delhi. For service terms clarifications, contact ${BUSINESS_CONFIG.email} or ${BUSINESS_CONFIG.displayPhone}.`,
        ],
      },
    ],
  },

  disclaimer: {
    key: "disclaimer",
    slug: "/disclaimer",
    aliases: ["/regulatory-disclaimer"],
    shortTitle: "Regulatory Disclaimer",
    h1: "Regulatory & Non-Government Affiliation Disclaimer",
    seoTitle: "Regulatory Disclaimer | Fatima Global Attestation New Delhi",
    metaDescription:
      "Official disclosure confirming Fatima Global Attestation is an independent private consultancy in New Delhi—not a government body, MEA, or foreign embassy.",
    lastUpdated: "2026-11-29",
    intro:
      "Transparency regarding our independent legal status and the sovereign authority of government bodies and foreign diplomatic missions.",
    highlightNotice: BUSINESS_CONFIG.disclaimer,
    sections: [
      {
        heading: "1. Independent Private Facilitation Agency",
        paragraphs: [
          "FATIMA GLOBAL ATTESTATION is an independent private documentation consultancy based in Mayur Vihar Phase 1, New Delhi. We are NOT a government department, NOT the Ministry of External Affairs (MEA), NOT a State HRD/Home Department, and NOT affiliated with any foreign embassy, consulate, or Ministry of Foreign Affairs (MOFA).",
          "We act solely as a private consulting and logistical facilitator assisting clients with accurate route verification, paperwork preparation, certified translation coordination, and authorized submission logistics.",
        ],
      },
      {
        heading: "2. No Guarantee of Sovereign Approvals or Visas",
        paragraphs: [
          "Final document verification, university confirmation, attestation stamping, apostille issuance, and visa adjudication are sovereign functions under the exclusive jurisdiction of the Government of India, respective state authorities, issuing universities, and foreign diplomatic missions.",
          "No private agency can guarantee sovereign approval outcomes or override official verification requirements.",
        ],
      },
      {
        heading: "3. Informational Accuracy & Changing Rules",
        paragraphs: [
          "Procedural guides, country profiles, and fee tables published on this website are compiled from official public notices (MEA India, e-Sanad, HCCH, and diplomatic mission advisories) and reviewed periodically.",
          "Because government departments, universities, and embassies may revise fees, verification portals, holidays, or treaty rules without advance notice, applicants should always confirm live requirements before dispatching original documents.",
        ],
      },
    ],
  },

  refund: {
    key: "refund",
    slug: "/refund-policy",
    aliases: ["/cancellation-policy", "/refund-and-cancellation-policy"],
    shortTitle: "Refund & Cancellation Policy",
    h1: "Refund & Cancellation Policy",
    seoTitle: "Refund & Cancellation Policy | Fatima Global Attestation",
    metaDescription:
      "Transparent cancellation and refund terms for MEA Apostille, State HRD/SDM, Embassy Legalization, and Certified Translation orders at Fatima Global Attestation.",
    lastUpdated: "2026-11-29",
    intro:
      "At FATIMA GLOBAL ATTESTATION, we operate with complete transparency regarding private facilitation charges, statutory government fees, embassy tariffs, and cancellation rights.",
    sections: [
      {
        heading: "1. Order Cancellation Prior to Physical Submission",
        paragraphs: [
          "Clients may request cancellation of their service request at any time before physical documents are formally lodged with a government authority (Notary, SDM, State HRD/GAD, Chamber of Commerce, MEA) or foreign embassy/consulate. In such cases:",
        ],
        bullets: [
          "100% of any unspent statutory government, university, or embassy consular fees will be refunded in full.",
          "Our facilitation service charge will be refunded minus any already incurred logistical, document-pickup, or return courier charges (if physical transit has occurred).",
        ],
      },
      {
        heading: "2. Non-Refundable Statutory & Consular Fees Post-Submission",
        paragraphs: [
          "Once an original certificate has been submitted and logged at a government portal (e.g., e-Sanad, MEA outsourcing center, State HRD) or lodged with a foreign embassy/CVASC, official statutory fees paid to government bodies and diplomatic missions become non-refundable and non-recoverable under sovereign regulations.",
        ],
      },
      {
        heading: "3. Document Translation Orders",
        paragraphs: [
          "For certified or sworn translation requests, cancellations are accepted with a full refund prior to translation initiation. If translation work has commenced or certified translator seals have been executed, a pro-rated charge corresponding to completed pages applies.",
        ],
      },
      {
        heading: "4. Refund Processing Timelines",
        paragraphs: [
          "Approved refunds are credited back to the client's original payment method (bank transfer, UPI, or card) within 5 to 7 business days following written cancellation confirmation.",
        ],
      },
      {
        heading: "5. Cancellation Support & Billing Queries",
        paragraphs: [
          `To request cancellation or resolve any billing question, please email ${BUSINESS_CONFIG.email} or call/WhatsApp our New Delhi desk at ${BUSINESS_CONFIG.displayPhone} with your FGA order reference.`,
        ],
      },
    ],
  },
};

export const LEGAL_POLICY_LIST: LegalPolicyDefinition[] = [
  LEGAL_POLICIES.privacy,
  LEGAL_POLICIES.terms,
  LEGAL_POLICIES.disclaimer,
  LEGAL_POLICIES.refund,
];

export function resolveLegalPolicyByPath(
  rawPath: string
): LegalPolicyDefinition | null {
  const clean = (rawPath || "/").split("?")[0].replace(/\/+$/, "") || "/";
  for (const policy of LEGAL_POLICY_LIST) {
    if (policy.slug === clean || policy.aliases.includes(clean)) {
      return policy;
    }
  }
  return null;
}
