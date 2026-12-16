export interface EvidenceSample {
  id: string;
  title: string;
  shortLabel: string;
  category: "apostille" | "hrd" | "sdm" | "mofa" | "chamber";
  image: string;
  additionalPages?: { label: string; image: string; caption: string }[];
  badge: string;
  privacyLabel: string;
  destinationOrUse: string;
  elementsVerified: string[];
  description: string;
  whatsappMessage: string;
}

export const EVIDENCE_SAMPLES: EvidenceSample[] = [
  {
    id: "sample-1",
    title: "Government of India MEA Hague Apostille on Degree Certificate",
    shortLabel: "Degree Apostille",
    category: "apostille",
    image: "/assets/media/apostille_specimen_clean.webp",
    badge: "Official MEA Hague Apostille",
    privacyLabel: "Illustrative Sample — Personal Details Protected",
    destinationOrUse:
      "Hague Convention Member Countries (Europe, USA, Australia, Japan)",
    elementsVerified: [
      "Government of India Ministry of External Affairs (MEA) Apostille Sticker",
      "Red Notarial / Authentication Embossed Rosette Seal",
      "State General Administration Dept Verification Endorsement",
      "Personal Names, Certificate Numbers, QR Code & Signatures Permanently Masked",
    ],
    description:
      "Degree certificate specimen showing the layout of a Government of India MEA Hague Apostille sticker, state administration endorsement, and red embossed seal. All personal names, certificate numbers, QR codes, signatures, and handwritten notes are permanently masked for privacy protection.",
    whatsappMessage:
      "Hello Fatima Global Attestation, I saw your MEA Apostille degree sample on the website and need assistance with an Apostille process for my document.",
  },
  {
    id: "sample-2",
    title: "SDM Verification + MEA Hague Apostille Certificate",
    shortLabel: "SDM + Apostille",
    category: "apostille",
    image: "/samples/sample_sdm_apostille_qr.webp",
    badge: "SDM + MEA Apostille",
    privacyLabel: "Illustrative Sample — Personal Details Protected",
    destinationOrUse:
      "Hague Convention Member Countries (Italy, Austria, Spain, France, Netherlands)",
    elementsVerified: [
      "Notary Public Official Circular Seal Layout",
      "Sub-Divisional Magistrate (SDM) Official Emblem Seal",
      "Ministry of External Affairs (MEA) Hague Apostille Sticker Layout",
      "Personal Names, Serial Numbers, QR Code & Signatures Permanently Masked",
    ],
    description:
      "Complete SDM + MEA Hague Apostille chain showing the placement of the Notary Public seal, Sub-Divisional Magistrate (SDM) stamp, and MEA Apostille sticker. All personal names, addresses, certificate numbers, QR codes, and handwritten notes are permanently masked.",
    whatsappMessage:
      "Hello Fatima Global Attestation, I need assistance with SDM + MEA Apostille for my document.",
  },
  {
    id: "sample-maharashtra-hrd",
    title:
      "Maharashtra State HRD & Home Department Attestation (Mantralaya, Mumbai)",
    shortLabel: "Maharashtra HRD",
    category: "hrd",
    image: "/samples/sample_maharashtra_hrd_mantralaya.webp",
    badge: "Maharashtra State HRD",
    privacyLabel: "Verified Real Specimen — Personal Details Protected",
    destinationOrUse:
      "University Degrees for Saudi Arabia, Italy DOV, EU Work/Study & GCC Embassies",
    elementsVerified: [
      "Government of Maharashtra State HRD Stamp (Skills, Employment, Entrepreneurship & Innovation Dept., Mantralaya, Mumbai)",
      "Official Red Embossed Government of Maharashtra Wafer Seal & Circular Department Seal",
      "Home Department, Government of Maharashtra (Mantralaya, Mumbai) Section Officer Certification",
      "Student Name, Barcode, Diary/Serial Numbers, Officer Signatures & Notary Reg. No. Permanently Blurred",
    ],
    description:
      "Authentic reverse-side specimen of a Mumbai engineering degree authenticated through Maharashtra Notary Public, Home Department (Mantralaya, Mumbai), and Maharashtra State HRD (Deputy Secretary, Mantralaya, Mumbai) with the official red embossed seal. All student details, diary numbers, HRD serial numbers, and signatures are permanently blurred inside the image for client privacy.",
    whatsappMessage:
      "Hello Fatima Global Attestation, I saw your Maharashtra State HRD (Mantralaya, Mumbai) verified specimen on the HRD page and need State HRD route verification for my degree certificate.",
  },
  {
    id: "sample-flagship-mofa-chain",
    title:
      "Complete UAE Legalization Chain: Notary + SDM + MEA + UAE Embassy + MOFA",
    shortLabel: "UAE MOFA Chain",
    category: "mofa",
    image: "/samples/mofa_sdm_page_002.webp",
    additionalPages: [
      {
        label: "Page 1: UAE MOFA & Embassy Digital Certificate",
        image: "/samples/mofa_sdm_page_002.webp",
        caption:
          "Illustrative Sample — Personal Details Protected: UAE Ministry of Foreign Affairs (MOFA) Digital Attestation & UAE Embassy New Delhi Stamp (Reference Numbers & Signatures Masked)",
      },
      {
        label: "Page 2: Indian Chain (Notary + SDM + MEA)",
        image: "/samples/mofa_sdm_page_001.webp",
        caption:
          "Illustrative Sample — Personal Details Protected: Notary Public + Sub-Divisional Magistrate (SDM) + MEA CPV Division Stamp (Names, Serial Numbers & Handwritten Notes Masked)",
      },
    ],
    badge: "Full 4-Stage UAE Chain",
    privacyLabel: "Illustrative Sample — Personal Details Protected",
    destinationOrUse:
      "United Arab Emirates (Dubai, Abu Dhabi, Sharjah - Employment & Residence)",
    elementsVerified: [
      "UAE Ministry of Foreign Affairs (MOFA) Crest & Bilingual Layout",
      "UAE Embassy Consular Mission Stamp in New Delhi",
      "Sub-Divisional Magistrate (SDM) & MEA CPV Division Consular Stamp",
      "All Reference Numbers, Personal Names & Signatures Permanently Masked",
    ],
    description:
      "Multi-stage authentication chain for UAE employment and residence permits, illustrating the UAE MOFA digital certificate alongside Indian Notary, SDM, and MEA consular stamps. All reference numbers, signatures, addresses, and handwritten notes are permanently masked.",
    whatsappMessage:
      "Hello Fatima Global Attestation, I saw your UAE MOFA + SDM + MEA attestation sample on the website. Please provide guidance and a quote for my documents.",
  },
  {
    id: "sample-3",
    title: "SDM + MEA Normal Consular Attestation (Non-Hague Gulf Pathway)",
    shortLabel: "SDM + MEA Gulf",
    category: "sdm",
    image: "/samples/sample_sdm_mea_attestation.webp",
    badge: "SDM + MEA Consular Stamp",
    privacyLabel: "Illustrative Sample — Personal Details Protected",
    destinationOrUse: "GCC & Non-Hague Countries (Kuwait, Qatar, China)",
    elementsVerified: [
      "Notary Public Circular Seal & Attestation Stamp",
      "Sub-Divisional Magistrate (SDM) Official Emblem Stamp",
      "MEA Consular Section (CPV Division) Circular Stamp",
      "Serial Numbers, Officer Signatures & Addresses Permanently Masked",
    ],
    description:
      "Close-up of the standard Indian authentication chain for non-Hague destinations, showing the SDM emblem seal and Ministry of External Affairs (MEA) circular stamp prior to embassy submission. All identifying numbers and signatures are permanently masked.",
    whatsappMessage:
      "Hello Fatima Global Attestation, I need assistance with SDM and MEA Normal Attestation for visa submission.",
  },
  {
    id: "sample-6",
    title: "Police Clearance Certificate (PCC) MEA Apostille",
    shortLabel: "PCC Apostille",
    category: "apostille",
    image: "/samples/sample_pcc_mea_apostille.webp",
    badge: "PCC Apostille",
    privacyLabel: "Illustrative Sample — Personal Details Protected",
    destinationOrUse:
      "European Residence & Immigration Permits (Portugal, Italy, Poland)",
    elementsVerified: [
      "Ministry of External Affairs (MEA) Apostille Sticker on PCC",
      "Official CPV Division Circular Consular Stamp",
      "Hague Convention Standard Header & Guilloche Pattern",
      "Applicant Name, Certificate No. & Signatures Permanently Masked",
    ],
    description:
      "Police Clearance Certificate (PCC) reverse side showing the placement of the MEA Apostille sticker and CPV Division circular seal for European immigration submissions. Applicant name, certificate number, serial number, and signatures are permanently masked.",
    whatsappMessage:
      "Hello Fatima Global Attestation, I need MEA Apostille for my Police Clearance Certificate (PCC) for European visa submission.",
  },
  {
    id: "sample-7",
    title: "Marriage Certificate SDM Verification & MEA Apostille",
    shortLabel: "Marriage Apostille",
    category: "apostille",
    image: "/samples/sample_marriage_certificate_apostille.webp",
    badge: "Marriage Certificate Apostille",
    privacyLabel: "Illustrative Sample — Personal Details Protected",
    destinationOrUse: "Spouse & Dependent Family Visas Abroad",
    elementsVerified: [
      "Notary Public & Sub-Divisional Magistrate (SDM) Official Seals",
      "Ministry of External Affairs (MEA) Hague Apostille Sticker",
      "CPV Division Consular Circular Stamp",
      "Holder Name, Certificate No., Address & Notes Permanently Masked",
    ],
    description:
      "Marriage certificate reverse side illustrating SDM authentication and MEA Apostille sticker placement for family visa sponsorship. All personal names, certificate numbers, addresses, signatures, and handwritten notes are permanently masked.",
    whatsappMessage:
      "Hello Fatima Global Attestation, I need assistance with Marriage Certificate SDM and Apostille for family visa sponsorship.",
  },
  {
    id: "sample-4",
    title: "Chamber of Commerce Commercial Document Endorsement",
    shortLabel: "Chamber Stamp",
    category: "chamber",
    image: "/samples/sample_chamber_of_commerce_attestation.webp",
    badge: "Chamber of Commerce",
    privacyLabel: "Illustrative Sample — Personal Details Protected",
    destinationOrUse:
      "International Commercial Operations & Overseas Branches",
    elementsVerified: [
      "Chamber of Commerce Industry & Agriculture Oval Date Stamp",
      "Chamber Authorized Signatory Attestation Block",
      "Notary Public Commercial Document Verification Seal",
      "Company Name, Executive/Witness Names & Signatures Permanently Masked",
    ],
    description:
      "Commercial document specimen showing Chamber of Commerce endorsement and Notary attestation prior to MEA legalization. All company names, executive names, witness names, handwritten notes, and signatures are permanently masked.",
    whatsappMessage:
      "Hello Fatima Global Attestation, I represent a company and need Chamber of Commerce authentication for commercial documents.",
  },
  {
    id: "sample-5",
    title: "MEA Commercial Apostille on Chamber-Endorsed Document",
    shortLabel: "Commercial Apostille",
    category: "chamber",
    image: "/samples/sample_chamber_apostille_commercial.webp",
    badge: "Commercial Apostille",
    privacyLabel: "Illustrative Sample — Personal Details Protected",
    destinationOrUse: "Hague Convention Export & Corporate Markets",
    elementsVerified: [
      "Ministry of External Affairs Commercial Document Apostille Sticker",
      "Chamber of Commerce Capacity Endorsement Line",
      "MEA CPV Division Official Circular Stamp",
      "Corporate Name, Document ID, Serial No. & Signatures Permanently Masked",
    ],
    description:
      "Commercial Apostille specimen showing the MEA Apostille sticker and CPV Division circular stamp applied to a Chamber-endorsed corporate document. Corporate entity names, document numbers, serial numbers, and signatures are permanently masked.",
    whatsappMessage:
      "Hello Fatima Global Attestation, I need assistance with Chamber of Commerce + MEA Commercial Apostille for trade documents.",
  },
];
