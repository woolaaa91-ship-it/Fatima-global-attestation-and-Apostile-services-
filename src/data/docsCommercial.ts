import type { DocumentOption } from "./documentCatalogTypes.ts";

export const COMMERCIAL_DOCUMENT_OPTIONS: DocumentOption[] = [
  {
    id: "com-coi",
    name: "Company Incorporation Certificate",
    shortChipLabel: "Incorporation (COI)",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/company-incorporation-certificate-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["certificate of incorporation apostille", "coi attestation", "mca incorporation apostille", "spice+ coi legalization", "subsidiary setup abroad"],
    h1: "Company Incorporation Certificate (COI / MCA) Apostille & Attestation",
    kicker: "Category 3 · Commercial Documents · Corporate Legal Standing",
    seoTitle: "Company Incorporation Certificate (COI) Apostille India | FGA",
    metaDescription:
      "Chamber of Commerce, MEA Apostille & Embassy Legalization for Indian MCA Certificates of Incorporation (COI) for overseas subsidiaries, banks & tenders.",
    humanStoryLead:
      "When an Indian Pvt Ltd, LLP, or Public company sets up a branch in Dubai, incorporates in Delaware or London, or bids on a government tender abroad, the very first demand is an apostilled Certificate of Incorporation. Note the critical commercial rule: business documents bypass SDM completely—they must pass through a recognized Indian Chamber of Commerce first before MEA.",
    issuingAuthorities: "Ministry of Corporate Affairs (MCA) / Registrar of Companies (RoC India).",
    hagueRouteSummary: "Company Director Authorization + Recognized Chamber of Commerce → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "Chamber of Commerce → MEA Normal Attestation → Foreign Embassy Legalization → Destination MOFA.",
    specialRuleNote:
      "All commercial documents issued electronically by MCA/RoC require endorsement/seal by the Director/Company Secretary and verification through an authorized Indian Chamber of Commerce (e.g., PHDCCI, FICCI, ASSOCHAM, IMC) prior to MEA.",
    typicalTimeline: "2–4 working days (Chamber + MEA) · Embassy adds 4–6 working days",
    originalVsCopyRule: "Signed/stamped printouts of MCA COI + Director cover letter on company letterhead.",
    destinationExamples: [
      { country: "UAE (Mainland / Free Zone Branch)", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber of Commerce → MEA → UAE Embassy → MOFA", notes: "Paired with MoA, AoA & Board Resolution for UAE corporate bank/trade license." },
      { country: "USA, UK & Europe", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber of Commerce → MEA Apostille", notes: "Mandatory for overseas bank KYC & Amazon/PSP merchant onboarding." },
    ],
    requiredSupportingDocs: [
      "Certificate of Incorporation (CIN/LLPIN readable)",
      "Request letter on Company Letterhead + Authorized Signatory Passport/PAN copy",
    ],
    commonRejectionPitfalls: [
      "Routing commercial COI through State Home Dept or SDM instead of Chamber of Commerce",
      "Unsigned MCA PDF printout missing Director/Company Secretary ink stamp",
    ],
    steps: [
      { stepNumber: 1, heading: "Corporate Dossier & Signatory Check", detail: "Send scans on WhatsApp—we check whether COI travels alone or bundled with MoA, AoA & Board Resolution." },
      { stepNumber: 2, heading: "Indian Chamber of Commerce Endorsement", detail: "Certified swiftly at recognized New Delhi Chambers (PHD/FICCI/Delhi Chamber)." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Stamping", detail: "Processed at MEA Commercial Desk and diplomatic mission." },
      { stepNumber: 4, heading: "Corporate Express Dispatch", detail: "GST tax invoice available + tracked insured delivery." },
    ],
    faqs: [
      {
        question: "My MCA Certificate of Incorporation is a digital PDF without ink signature—can it still be apostilled?",
        answer:
          "Yes—once stamped and signed ('Certified True Copy' / Director seal) on company printouts along with your Company authorization letter, the Chamber of Commerce certifies it for MEA Apostille or Embassy Legalization.",
      },
      {
        question: "Does a Company Incorporation Certificate (COI) require Chamber of Commerce before MEA Apostille or Gulf Embassy Attestation?",
        answer:
          "Yes. Every corporate/commercial document in India—including an MCA Certificate of Incorporation—must first receive wet-ink attestation from a recognized Chamber of Commerce before MEA Hague Apostille (Europe/USA/UK) or MEA Normal + Embassy legalization (UAE, Saudi Arabia, Qatar, Kuwait).",
      },
      {
        question: "How long does Certificate of Incorporation Apostille take for opening a foreign subsidiary or international bank account?",
        answer:
          "Chamber of Commerce + MEA Hague Apostille on an MCA Certificate of Incorporation typically completes in 2 to 4 working days at our New Delhi desk once you share the digital COI PDF along with an authorized Director’s cover letter and KYC.",
      },
    ],
    ctaHeadline: "Opening an overseas branch, Amazon global account, or foreign corporate bank?",
    ctaSubcopy: "Share your COI & destination country on WhatsApp for a bundled Commercial Quote + GST billing.",
    whatsappPrefill: "Hi, I need a Company Incorporation Certificate (COI) Chamber + MEA apostilled/attested for: ",
    relatedLinks: [
      { title: "Commercial Document Pillar Guide", slug: "/services/commercial-document-attestation", tag: "Business Desk" },
      { title: "Memorandum of Association (MoA)", slug: "/documents/memorandum-of-association-moa-apostille", tag: "Corporate Bundle" },
    ],
    officialCitations: [
      { label: "Ministry of Corporate Affairs (MCA)", url: "https://www.mca.gov.in/" },
      { label: "MEA Commercial Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "com-moa",
    name: "Memorandum of Association (MoA)",
    shortChipLabel: "Memorandum (MoA)",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/memorandum-of-association-moa-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["moa apostille", "memorandum of association attestation", "spice+ e-moa apostille", "inc-33 moa legalization"],
    h1: "Memorandum of Association (MoA / e-MoA INC-33) Apostille & Attestation",
    kicker: "Category 3 · Commercial Documents · Corporate Charter & Objects",
    seoTitle: "Memorandum of Association (MoA) Apostille India | FGA",
    metaDescription:
      "Chamber of Commerce, MEA Apostille & Embassy Attestation for Indian Memorandum of Association (MoA / SPICe+ INC-33) for foreign subsidiaries & bank accounts.",
    humanStoryLead:
      "Foreign banks and trade registrars check your Memorandum of Association (MoA) for two exact clauses: does your Indian parent company have legal power to open a foreign office, and who sits on the subscriber sheet? Because e-MoAs (INC-33) run 8 to 20 pages, proper binding, Notary/Chamber stamping, and cost-efficient pagination keep your corporate budget lean.",
    issuingAuthorities: "Ministry of Corporate Affairs (MCA INC-33) / Company Board Authorized Copy.",
    hagueRouteSummary: "Director Wet Stamp & Sign + Chamber of Commerce → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "Chamber of Commerce → MEA Normal → Destination Embassy → MOFA.",
    typicalTimeline: "2–4 working days (Chamber + MEA)",
    originalVsCopyRule: "Complete signed/stamped MoA booklet signed by Director/Company Secretary on first/last & subscriber pages.",
    destinationExamples: [
      { country: "UAE, Saudi & Qatar", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber → MEA → Embassy → MOFA", notes: "Mandatory alongside COI & AoA for subsidiary licensing." },
      { country: "UK, Singapore & Europe", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber → MEA Apostille", notes: "Supports cross-border shareholding & UBO checks." },
    ],
    requiredSupportingDocs: [
      "Full Memorandum of Association (all pages legible)",
      "Company Authorization Letter + Signatory ID/Passport",
    ],
    commonRejectionPitfalls: [
      "Sending only Page 1 of the MoA without subscriber signature/table pages",
    ],
    steps: [
      { stepNumber: 1, heading: "Page Audit & Chamber Routing", detail: "Confirm complete e-MoA / physical MoA pagination and director stamping." },
      { stepNumber: 2, heading: "Chamber of Commerce Endorsement", detail: "Bound & sealed cleanly as one corporate document." },
      { stepNumber: 3, heading: "MEA Commercial Desk / Embassy", detail: "Completed with official QR Apostille or Consular stamps." },
      { stepNumber: 4, heading: "Insured Dispatch + GST Invoice", detail: "Returned promptly to your corporate office." },
    ],
    faqs: [
      {
        question: "Do you charge per page or per bound booklet for a 15-page MoA?",
        answer:
          "Chamber and MEA fee calculations depend on document binding vs. embassy fee tiers (for UAE/GCC embassies, commercial fees scale by document/company type). Send the PDF on WhatsApp for one exact transparent written quote.",
      },
      {
        question: "Can an MCA e-MoA (INC-33) PDF downloaded from the MCA21 portal be legalized for UAE, Saudi, or European company registration?",
        answer:
          "Yes. Print the complete digitally signed e-MoA (Form INC-33) certified by a Company Secretary or Director with company rubber seal, and our desk processes Chamber of Commerce + MEA Apostille or Gulf Embassy legalization cleanly.",
      },
      {
        question: "What supporting KYC documents are needed to attest a Memorandum of Association at the Chamber of Commerce?",
        answer:
          "Chambers of Commerce generally require a short covering letter on official company letterhead requesting attestation, a copy of the Certificate of Incorporation (COI), and the signing Director’s Passport/PAN copy.",
      },
    ],
    ctaHeadline: "Need your MoA, AoA & COI bound and apostilled together for foreign setup?",
    ctaSubcopy: "Share your corporate PDF set on WhatsApp—we check pagination and quote one clear commercial rate.",
    whatsappPrefill: "Hi, I need our Memorandum of Association (MoA) Chamber + MEA apostilled/attested for: ",
    relatedLinks: [
      { title: "Articles of Association (AoA)", slug: "/documents/articles-of-association-aoa-apostille", tag: "Paired Doc" },
      { title: "Board Resolution Apostille", slug: "/documents/board-resolution-apostille", tag: "Authorized Signatory" },
    ],
    officialCitations: [
      { label: "MCA e-Filing Portal", url: "https://www.mca.gov.in/" },
    ],
  },
  {
    id: "com-aoa",
    name: "Articles of Association (AoA)",
    shortChipLabel: "Articles (AoA)",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/articles-of-association-aoa-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["aoa apostille", "articles of association attestation", "inc-34 e-aoa apostille", "corporate bylaws legalization"],
    h1: "Articles of Association (AoA / e-AoA INC-34) Apostille & Attestation",
    kicker: "Category 3 · Commercial Documents · Corporate Governance Rules",
    seoTitle: "Articles of Association (AoA) Apostille India | FGA",
    metaDescription:
      "Chamber of Commerce, MEA Apostille & Embassy Legalization for Indian Articles of Association (AoA / INC-34) for international subsidiary & banking compliance.",
    humanStoryLead:
      "While your MoA defines what your company does, overseas licensing desks read your Articles of Association (AoA) to verify board voting rights, borrowing powers, and who is legally empowered to appoint an overseas branch manager. Keeping your AoA consistent and attested alongside your COI and Board Resolution ensures zero back-and-forth with foreign registrars.",
    issuingAuthorities: "Ministry of Corporate Affairs (MCA INC-34) / Company Secretary & Board Certified Copy.",
    hagueRouteSummary: "Company Seal + Chamber of Commerce → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "Chamber of Commerce → MEA Normal → Foreign Embassy → MOFA.",
    typicalTimeline: "2–4 working days (Chamber + MEA)",
    originalVsCopyRule: "Complete stamped AoA set endorsed by Director/Company Secretary.",
    destinationExamples: [
      { country: "UAE, Saudi & Qatar", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber → MEA → Embassy → MOFA", notes: "Verifies Board Resolution signatory authority under company bylaws." },
      { country: "Europe, UK & USA", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber → MEA Apostille", notes: "Required by fintech compliance & foreign company registries." },
    ],
    requiredSupportingDocs: [
      "Complete Articles of Association (all pages)",
      "Company Letterhead Authorization + Director Passport/PAN copy",
    ],
    commonRejectionPitfalls: [
      "Submitting only selected pages instead of the complete registered AoA",
    ],
    steps: [
      { stepNumber: 1, heading: "Complete AoA Scan Audit", detail: "Confirm all INC-34 / Table-F clauses and Director signature block are intact." },
      { stepNumber: 2, heading: "Chamber of Commerce Certification", detail: "Endorsed cleanly for commercial validation." },
      { stepNumber: 3, heading: "MEA Apostille / Diplomatic Stamping", detail: "Stamped at MEA New Delhi and relevant embassy." },
      { stepNumber: 4, heading: "Courier Return + GST Billing", detail: "Returned safely to headquarters or direct to overseas branch." },
    ],
    faqs: [
      {
        question: "Should COI, MoA, and AoA be apostilled as 3 separate documents or stitched into one?",
        answer:
          "Foreign registries (especially UAE DED/Free Zones and EU notaries) almost universally require COI, MoA, and AoA apostilled/attested as separate individual documents so each carries its own reference seal. Never staple them blindly without checking first.",
      },
      {
        question: "When setting up a branch office in Dubai (DMCC/IFZA/Mainland) or Saudi Arabia (MISA), do I need AoA attested by the Embassy?",
        answer:
          "Yes. UAE Free Zones (DMCC, DIFC, IFZA, DED) and Saudi MISA strictly require your Indian parent company’s Certificate of Incorporation, MoA, AoA, and Board Resolution to complete Chamber of Commerce → MEA Normal Attestation → UAE/Saudi Embassy → MOFA legalization.",
      },
      {
        question: "Does an Articles of Association (e-AoA INC-34) need Arabic or foreign-language translation after Embassy attestation?",
        answer:
          "For Saudi MISA and select Gulf courts, certified Arabic translation is required after Embassy legalization; UAE Free Zones such as DMCC/DIFC generally accept English corporate AoAs directly after MOFA stamping.",
      },
    ],
    ctaHeadline: "Setting up a subsidiary or foreign bank account requiring COI, MoA & AoA?",
    ctaSubcopy: "Share your PDFs on WhatsApp—we prepare separate Chamber + MEA seals cleanly with GST billing.",
    whatsappPrefill: "Hi, I need our Articles of Association (AoA) Chamber + MEA apostilled/attested for: ",
    relatedLinks: [
      { title: "Company Incorporation (COI)", slug: "/documents/company-incorporation-certificate-apostille", tag: "Formation" },
      { title: "Memorandum of Association (MoA)", slug: "/documents/memorandum-of-association-moa-apostille", tag: "Charter" },
    ],
    officialCitations: [
      { label: "MCA India Corporate Portal", url: "https://www.mca.gov.in/" },
    ],
  },
  {
    id: "com-board-resolution",
    name: "Board Resolution",
    shortChipLabel: "Board Resolution",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/board-resolution-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["board resolution apostille", "resolution branch office attestation", "authorized signatory resolution", "director resolution uae"],
    h1: "Board Resolution Apostille & Embassy Legalization in India",
    kicker: "Category 3 · Commercial Documents · Corporate Authorization",
    seoTitle: "Board Resolution Apostille & Embassy Attestation India | FGA",
    metaDescription:
      "Fast Chamber of Commerce, MEA Apostille & Embassy Attestation for Indian Company Board Resolutions authorizing foreign branches, bank accounts & PoAs.",
    humanStoryLead:
      "Before a Dubai free zone lets your manager sign a lease or a European bank opens a corporate account, they want a Certified Copy of the Board Resolution passed by your Indian Board of Directors. Missing the Company Secretary or dual-Director signature block, or forgetting to include exact Passport numbers of the authorized representative, is the #1 reason embassies return Board Resolutions.",
    issuingAuthorities: "Board of Directors (Signed on Official Company Letterhead with Corporate Rubber Seal).",
    hagueRouteSummary: "Signed Original on Letterhead → Chamber of Commerce → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "Chamber of Commerce → MEA Normal → Destination Embassy → MOFA.",
    typicalTimeline: "2–4 working days (Chamber + MEA)",
    originalVsCopyRule: "Original physically signed & stamped Board Resolution on Company Letterhead.",
    destinationExamples: [
      { country: "UAE, Saudi Arabia & Qatar", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber → MEA Normal → Embassy → MOFA", notes: "Crucial for opening UAE/Saudi/Qatar mainland or free-zone LLCs and branches." },
      { country: "Singapore, UK, Bahrain & EU", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber → MEA Apostille", notes: "Appoints authorized signatory for overseas corporate KYC (Oman & Bahrain accept Hague Apostille for standard corporate papers)." },
    ],
    requiredSupportingDocs: [
      "Original Signed Board Resolution on Company Letterhead (with CIN/Address)",
      "Signatory Director Passport/ID copy",
    ],
    commonRejectionPitfalls: [
      "Omitting exact Passport Number of the appointed foreign manager/director",
      "Signed solely by the person being authorized without second director / CS attestation",
    ],
    steps: [
      { stepNumber: 1, heading: "Pre-Signing Clause Review", detail: "Send the draft text on WhatsApp before printing on letterhead—we ensure foreign mission checks pass." },
      { stepNumber: 2, heading: "Chamber of Commerce Seal", detail: "Verified directly with Indian Chamber in New Delhi." },
      { stepNumber: 3, heading: "MEA Apostille / Diplomatic Seal", detail: "Processed on fast corporate turnaround." },
      { stepNumber: 4, heading: "Insured Corporate Delivery", detail: "Returned with scan confirmation & GST invoice." },
    ],
    faqs: [
      {
        question: "Does a Board Resolution require Chamber of Commerce or Notary/SDM?",
        answer:
          "Because a Board Resolution is a commercial corporate instrument, Chamber of Commerce endorsement → MEA Commercial Desk → Embassy Legalization is the official statutory chain.",
      },
      {
        question: "What mandatory clauses must a Board Resolution include for opening a foreign bank account or UAE/Saudi branch?",
        answer:
          "It must be printed on official company letterhead carrying CIN and registered address, specify the exact meeting date, clearly name the Authorized Signatory with Passport number, state the exact powers granted (incorporation, banking, signing contracts), and carry wet signatures of at least two Directors plus the company round seal.",
      },
      {
        question: "Can a Board Resolution and Commercial Power of Attorney be apostilled together in 2–4 working days?",
        answer:
          "Yes. Bundling your Board Resolution, Commercial POA, and Certificate of Incorporation in one Chamber of Commerce + MEA submission saves courier rounds and ensures matching corporate seals.",
      },
    ],
    ctaHeadline: "Authorizing a Director or Manager abroad via a Company Board Resolution?",
    ctaSubcopy: "Share a draft scan on WhatsApp before printing—we ensure signatory formatting won't get bounced.",
    whatsappPrefill: "Hi, I need a Company Board Resolution Chamber + MEA apostilled/attested for: ",
    relatedLinks: [
      { title: "Commercial Power of Attorney", slug: "/documents/commercial-power-of-attorney-poa-apostille", tag: "Commercial POA" },
      { title: "Commercial Document Pillar", slug: "/services/commercial-document-attestation", tag: "Full Export Desk" },
    ],
    officialCitations: [
      { label: "MEA Commercial Legalization Rules", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "com-invoice",
    name: "Commercial Invoice",
    shortChipLabel: "Commercial Invoice",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/commercial-invoice-apostille-attestation",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["commercial invoice attestation", "export invoice embassy legalization", "invoice chamber mea", "uae qatar customs invoice"],
    h1: "Commercial Export Invoice Chamber, MEA & Embassy Legalization",
    kicker: "Category 3 · Commercial Documents · Customs Clearance & L/C",
    seoTitle: "Commercial Invoice Attestation (Chamber + MEA + Embassy) | FGA",
    metaDescription:
      "Fast Chamber of Commerce, MEA Attestation & Embassy Legalization for Indian Export Commercial Invoices (Egypt, Qatar, UAE, Iraq, Kuwait & L/C).",
    humanStoryLead:
      "For exporters shipping containers to Egypt, Qatar, Iraq, Saudi, or Kuwait, an unattested Commercial Invoice leaves your buyer unable to clear customs—meaning costly port demurrage every single day a shipment sits waiting. Getting Chamber of Commerce + MEA + Embassy stamping completed swiftly protects both your Letter of Credit payout and buyer trust.",
    issuingAuthorities: "Indian Exporting Company on Official Letterhead (with IEC, GSTIN, HS Codes, Buyer/Consignee details & Authorized Signatory).",
    hagueRouteSummary: "Original Signed Invoice → Chamber of Commerce → MEA Hague Apostille (Note: under Hague Convention Art. 1(3), Oman commercial/customs invoices are excluded from Apostille and require Chamber → MEA Normal → Oman Embassy New Delhi → Oman MOFA).",
    nonHagueRouteSummary: "Chamber of Commerce → MEA Normal → Destination Embassy (Note: Qatar, Iraq & Egypt calculate invoice fees by FOB value tiers, UAE MOFA eDAS charges a flat AED 150 fee for eligible export invoices ≥ AED 10,000, and Oman commercial/customs invoices require Embassy legalization under HCCH Art. 1(3)).",
    specialRuleNote:
      "Several Middle East & North African Embassies link Commercial Invoice legalization charges to the total USD FOB/CIF value on the invoice—share the exact invoice scan for an accurate fee quote.",
    typicalTimeline: "2–3 working days (Chamber + MEA) · Embassy timelines vary by mission",
    originalVsCopyRule: "Original stamped & signed Commercial Invoice (plus Certificate of Origin if paired).",
    destinationExamples: [
      { country: "Egypt, Qatar & UAE", countrySlug: "/countries/qatar-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber → MEA → Embassy", notes: "Essential for L/C compliance and Middle East/Africa port clearance." },
      { country: "Morocco, Turkey & EU", countrySlug: "/countries/turkey-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber → MEA Apostille", notes: "Validates exporter invoice integrity under Hague rules." },
    ],
    requiredSupportingDocs: [
      "Original Signed & Stamped Commercial Invoice",
      "Covering Letter on Exporter Letterhead + IEC Copy",
    ],
    commonRejectionPitfalls: [
      "Missing Exporter Authorized Signatory full name/stamp on every invoice sheet",
      "Shipping goods via L/C mentioning 'Attested by Embassy' without factoring 5-day embassy processing time",
    ],
    steps: [
      { stepNumber: 1, heading: "L/C Clause & Value Tier Check", detail: "Send Invoice PDF + L/C clause on WhatsApp—we check Embassy fee tiers & exact wording immediately." },
      { stepNumber: 2, heading: "Chamber of Commerce Stamp", detail: "Endorsed quickly in New Delhi." },
      { stepNumber: 3, heading: "MEA + Destination Embassy", detail: "Priority corporate queue submission." },
      { stepNumber: 4, heading: "Same-Day Scan & DHL/Air Express", detail: "Scanned copies shared immediately upon stamping so clearing agents proceed fast." },
    ],
    faqs: [
      {
        question: "Do Commercial Invoice and Certificate of Origin (COO) have to be attested together?",
        answer:
          "Almost all Middle East, Egyptian, and North African import Letters of Credit require BOTH the Commercial Invoice and the Certificate of Origin to carry matching Chamber + MEA + Embassy stamps. Processing them together prevents port delays.",
      },
      {
        question: "How are Gulf Embassy attestation fees calculated on Indian Export Commercial Invoices?",
        answer:
          "While MEA’s statutory government fee is fixed (₹50 for Hague Apostille; ₹0 for MEA Normal Attestation), destination charges vary by mission: Qatar, Iraq, and Egypt calculate commercial invoice fees on official value slabs linked to total invoice FOB/CIF value, whereas UAE MOFA (eDAS, Cabinet Resolution No. 38 of 2022) charges a flat AED 150 fee for export commercial invoices valued at AED 10,000 or above (exempt below AED 10,000; AED 2,000 for general corporate documents such as POA/MOA).",
      },
      {
        question: "What common mistake causes Chamber of Commerce or Embassy rejection on a Commercial Invoice?",
        answer:
          "Missing original wet-ink exporter signature and company stamp, mismatched HS codes or quantities against the accompanying Certificate of Origin/Packing List, or omitting the exact country-of-origin declaration line.",
      },
    ],
    ctaHeadline: "Shipment waiting at customs or an L/C deadline requiring Invoice + COO legalization?",
    ctaSubcopy: "Send the Invoice scan on WhatsApp—we confirm exact Chamber + MEA + Embassy fees transparently right away.",
    whatsappPrefill: "Hi, we need Commercial Invoice (+ COO) Chamber + MEA + Embassy attestation for shipment to: ",
    relatedLinks: [
      { title: "Certificate of Origin (COO)", slug: "/documents/certificate-of-origin-coo-apostille", tag: "Export Pair" },
      { title: "Packing List Attestation", slug: "/documents/packing-list-apostille-attestation", tag: "Customs Set" },
    ],
    officialCitations: [
      { label: "DGFT Export Documentation Portal", url: "https://www.dgft.gov.in/" },
    ],
  },
  {
    id: "com-packing-list",
    name: "Packing List",
    shortChipLabel: "Packing List",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/packing-list-apostille-attestation",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["packing list attestation", "export packing list chamber mea", "customs packing list legalization"],
    h1: "Export Packing List Chamber, MEA & Embassy Legalization",
    kicker: "Category 3 · Commercial Documents · Customs Cargo Verification",
    seoTitle: "Export Packing List Attestation (Chamber + MEA + Embassy) | FGA",
    metaDescription:
      "Fast Chamber of Commerce, MEA & Foreign Embassy Attestation for Indian Export Packing Lists paired with Commercial Invoices & Certificates of Origin.",
    humanStoryLead:
      "Customs inspectors compare gross weights, carton counts, and HS product descriptions between your Packing List and your Commercial Invoice down to the kilogram. When a foreign importer's Letter of Credit calls for a legalized Packing List, processing it in tandem with your Invoice ensures all three shipment docs carry uniform dates and stamps.",
    issuingAuthorities: "Indian Exporting Company on Official Letterhead bearing Invoice No., Carton Weights & Authorized Signatory.",
    hagueRouteSummary: "Original Signed Packing List → Chamber of Commerce → MEA Hague Apostille.",
    nonHagueRouteSummary: "Chamber of Commerce → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–3 working days (Chamber + MEA)",
    originalVsCopyRule: "Original stamped & signed Packing List matching Commercial Invoice numbers.",
    destinationExamples: [
      { country: "Middle East & Africa Exports", countrySlug: "/countries/qatar-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber → MEA → Embassy", notes: "Bundled alongside Commercial Invoice and Certificate of Origin." },
      { country: "Hague Trade Partners", countrySlug: "/countries/turkey-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber → MEA Apostille", notes: "Supports regulated customs entry." },
    ],
    requiredSupportingDocs: [
      "Original Signed Packing List",
      "Paired Commercial Invoice copy + Exporter Letterhead request",
    ],
    commonRejectionPitfalls: [
      "Gross weight, net weight, carton count, or Invoice number discrepancy between the Commercial Invoice and Packing List",
      "Unsigned computer printout lacking original Indian exporter company round rubber stamp and authorized signatory wet signature",
      "Routing an export Packing List through Delhi SDM instead of a recognized Indian Chamber of Commerce (MEA rejects SDM on commercial papers)",
      "Missing Chamber of Commerce covering letter on exporter letterhead causing submission holds",
    ],
    steps: [
      { stepNumber: 1, heading: "Invoice Cross-Check", detail: "We verify Invoice Number, dates, and shipper signatures match across all export sheets." },
      { stepNumber: 2, heading: "Chamber Endorsement", detail: "Verified directly with recognized Chamber of Commerce." },
      { stepNumber: 3, heading: "MEA + Embassy Seal", detail: "Stamped cleanly alongside Invoice/COO." },
      { stepNumber: 4, heading: "Express Dispatch", detail: "Sent via express courier for buyer customs clearance." },
    ],
    faqs: [
      {
        question: "Can a Packing List be attested individually if only the Invoice was attested earlier?",
        answer:
          "Yes—just send the original Packing List plus a copy of your previously attested Commercial Invoice and Chamber covering letter so reference dates and shipment quantities align cleanly.",
      },
      {
        question: "Does an Export Packing List for UAE or Saudi Arabia require Chamber of Commerce before Embassy legalization?",
        answer:
          "Yes. Under MEA India commercial rules, every Packing List must first be endorsed by a recognized Indian Chamber of Commerce, followed by MEA Normal Attestation (₹0 Govt fee) and the destination Embassy/MOFA channel (or UAE eDAS where applicable).",
      },
      {
        question: "Can we bundle Packing List, Commercial Invoice, and Certificate of Origin together to save courier time?",
        answer:
          "Absolutely. Bundling your entire shipment set in one Chamber + MEA + Embassy filing ensures identical attestation dates across all customs paperwork and reduces per-shipment logistics costs.",
      },
    ],
    ctaHeadline: "Need Packing List legalized alongside your Invoice & COO without port delays?",
    ctaSubcopy: "Share your full export set PDF on WhatsApp for bundled fast-track corporate handling.",
    whatsappPrefill: "Hi, we need an Export Packing List Chamber + MEA + Embassy attested for shipment to: ",
    relatedLinks: [
      { title: "Commercial Invoice Attestation", slug: "/documents/commercial-invoice-apostille-attestation", tag: "Invoice" },
      { title: "Certificate of Origin (COO)", slug: "/documents/certificate-of-origin-coo-apostille", tag: "COO" },
    ],
    officialCitations: [
      { label: "DGFT / Trade Portal", url: "https://www.dgft.gov.in/" },
    ],
  },
  {
    id: "com-coo",
    name: "Certificate of Origin (COO)",
    shortChipLabel: "Certificate of Origin",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/certificate-of-origin-coo-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["certificate of origin attestation", "coo embassy legalization", "dgft e-coo apostille", "non preferential coo mea"],
    h1: "Certificate of Origin (COO) MEA Apostille & Embassy Attestation",
    kicker: "Category 3 · Commercial Documents · Origin Compliance",
    seoTitle: "Certificate of Origin (COO) MEA & Embassy Attestation | FGA",
    metaDescription:
      "Fast MEA Apostille & Foreign Embassy Legalization for Non-Preferential & Preferential Certificates of Origin (DGFT / Chamber COO) for export consignments.",
    humanStoryLead:
      "Exporters regularly pull Certificates of Origin from the DGFT e-COO portal or local Chambers of Commerce—only for an overseas buyer to wire back saying, 'Customs needs the MEA stamp and our Embassy sticker on the COO before clearing the container.' Knowing how to bridge DGFT e-COO QR codes with physical MEA and Embassy counters keeps containers moving.",
    issuingAuthorities: "DGFT Common Digital Platform (e-COO), Export Inspection Council (EIC), or Recognized Chambers of Commerce (FIEO, FICCI, PHDCCI, etc.).",
    hagueRouteSummary: "Chamber / EIC Signed COO → Chamber Validation (if e-COO) → MEA Hague Apostille.",
    nonHagueRouteSummary: "Chamber / EIC COO → MEA Normal Attestation → Foreign Embassy Legalization.",
    typicalTimeline: "2–4 working days (MEA Commercial Desk)",
    originalVsCopyRule: "Original Chamber/EIC signed Certificate of Origin (with visible Chamber seal/QR code).",
    destinationExamples: [
      { country: "Egypt, UAE, Qatar & Iraq", countrySlug: "/countries/qatar-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber COO → MEA → Destination Embassy", notes: "Core document required for Arab/MENA customs duty assessment." },
      { country: "Turkey, Latin America & EU", countrySlug: "/countries/turkey-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber COO → MEA Apostille", notes: "Proves Made in India origin under Hague treaties." },
    ],
    requiredSupportingDocs: [
      "Original Signed/Printed Certificate of Origin",
      "Covering Letter on Company Letterhead + Export Invoice copy",
    ],
    commonRejectionPitfalls: [
      "Uploading an unsigned e-COO draft copy lacking Chamber Officer authentication",
    ],
    steps: [
      { stepNumber: 1, heading: "COO Format & Origin Check", detail: "Share the e-COO / Chamber COO scan on WhatsApp so we check signatory seal compatibility for MEA." },
      { stepNumber: 2, heading: "Chamber Counter-Check (If DGFT Digital)", detail: "Ensures MEA Commercial Officer recognizes the issuing chamber specimen." },
      { stepNumber: 3, heading: "MEA + Foreign Embassy Seal", detail: "Affixed swiftly at New Delhi counters." },
      { stepNumber: 4, heading: "Same-Day Digital Copy + Courier", detail: "Scan shared immediately for freight forwarder tracking." },
    ],
    faqs: [
      {
        question: "Can a digital e-COO downloaded from the DGFT portal be legalized by MEA and Embassies?",
        answer:
          "Yes—once verified/stamped by the issuing Chamber of Commerce or EIC with proper verifiable QR/officer credentials, we route it directly through MEA and destination Embassies.",
      },
      {
        question: "Why do Middle East and African buyers ask for Embassy Attestation on a Certificate of Origin (COO)?",
        answer:
          "Customs authorities in UAE, Saudi Arabia, Qatar, Kuwait, Oman (under HCCH Art. 1(3) customs/trade exception), Egypt, and Jordan require an Embassy-legalized COO alongside the Commercial Invoice to verify goods were manufactured in India, apply preferential tariff treaties, and release container cargo without port demurrage.",
      },
      {
        question: "How quickly can an urgent export Certificate of Origin be legalized in New Delhi to avoid port detention charges?",
        answer:
          "For Hague destinations, Chamber + MEA Apostille completes in 2–3 working days (note: Oman excludes customs/trade COOs from Apostille under HCCH Art. 1(3)). For Gulf Embassy-Required destinations (UAE, Qatar, Kuwait, Saudi Arabia, and Oman customs/trade COOs), Chamber + MEA Normal + Embassy legalization typically completes in 4–7 working days with priority desk tracking.",
      },
    ],
    ctaHeadline: "Export shipment needing Certificate of Origin (COO) + Invoice Embassy Legalization?",
    ctaSubcopy: "Send scans on WhatsApp—our Delhi commercial desk handles Chamber, MEA & Embassies end-to-end.",
    whatsappPrefill: "Hi, we need Certificate of Origin (COO) MEA / Embassy legalization for shipment to: ",
    relatedLinks: [
      { title: "Commercial Invoice Attestation", slug: "/documents/commercial-invoice-apostille-attestation", tag: "Invoice" },
      { title: "IEC Certificate Apostille", slug: "/documents/import-export-code-iec-apostille", tag: "IEC Profile" },
    ],
    officialCitations: [
      { label: "DGFT e-COO Official Portal", url: "https://coo.dgft.gov.in/" },
    ],
  },
  {
    id: "com-poa",
    name: "Commercial Power of Attorney (POA)",
    shortChipLabel: "Commercial POA",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/commercial-power-of-attorney-poa-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["commercial poa apostille", "company power of attorney embassy", "agent authorization poa", "overseas distributor poa"],
    h1: "Commercial Power of Attorney (POA) Apostille & Embassy Legalization",
    kicker: "Category 3 · Commercial Documents · Cross-Border Legal Mandate",
    seoTitle: "Commercial Power of Attorney (POA) Apostille India | FGA",
    metaDescription:
      "Chamber of Commerce, MEA Apostille & Embassy Legalization for Commercial Powers of Attorney (POA) appointing foreign directors, lawyers, trademarks & tenders.",
    humanStoryLead:
      "Appointing a local representative to bid on an overseas government tender, defend an intellectual property filing in Europe, or incorporate a subsidiary in Dubai requires a rock-solid Commercial Power of Attorney. Unlike personal POAs (SDM route), a company POA must bear corporate letterhead/board backing and pass through the Chamber of Commerce before MEA.",
    issuingAuthorities: "Authorized Director / Managing Partner on Company Letterhead or Non-Judicial Stamp Paper + Corporate Resolution.",
    hagueRouteSummary: "Notarized Corporate POA → Chamber of Commerce → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "Notary + Chamber of Commerce → MEA Normal → Destination Embassy → MOFA.",
    typicalTimeline: "2–4 working days (Chamber + MEA)",
    originalVsCopyRule: "Original executed Commercial POA signed by Director (with witness + Board authorization copy if required).",
    destinationExamples: [
      { country: "UAE, Saudi & Qatar", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber → MEA → Embassy → MOFA", notes: "Note: Saudi commercial POAs often use specialized Chamber + Consular formatting." },
      { country: "EU, UK & USA", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber → MEA Apostille", notes: "Empowers foreign patent attorneys & subsidiary directors." },
    ],
    requiredSupportingDocs: [
      "Original Signed Commercial POA",
      "Supporting Board Resolution / Director ID + Company COI copy",
    ],
    commonRejectionPitfalls: [
      "Sending an individual personal POA format when a corporate entity is the Grantor",
    ],
    steps: [
      { stepNumber: 1, heading: "Corporate Grantor Verification", detail: "Review signature block, company seal, and Board Resolution linkage before dispatch." },
      { stepNumber: 2, heading: "Chamber of Commerce Seal", detail: "Certified via recognized Delhi Chamber." },
      { stepNumber: 3, heading: "MEA Apostille / Diplomatic Mission", detail: "Applied officially at MEA Commercial Wing." },
      { stepNumber: 4, heading: "Tracked Corporate Return", detail: "Returned safely with GST tax invoice." },
    ],
    faqs: [
      {
        question: "Why does a Commercial Power of Attorney go via Chamber of Commerce instead of SDM?",
        answer:
          "MEA classifies instruments executed by a corporate entity on behalf of business operations strictly as Commercial Documents—requiring Chamber of Commerce verification rather than personal SDM routing.",
      },
      {
        question: "Do I need to attach a Board Resolution when sending a Corporate Power of Attorney for Chamber of Commerce + MEA?",
        answer:
          "Yes. Chambers of Commerce and Foreign Embassies require a supporting Board Resolution proving that the Director signing the Commercial POA is legally authorized by the Board of Directors to delegate powers abroad.",
      },
      {
        question: "Can a Corporate POA for Saudi Arabia be apostilled via MEA Hague Apostille?",
        answer:
          "No. Although Saudi Arabia joined the Hague Convention in Dec 2022, in practice Saudi commercial ministries, Chambers, and the Royal Saudi Embassy New Delhi still require full consular legalization—not an Indian MEA Apostille—for corporate filings. Corporate POAs destined for Saudi Arabia must go through Chamber of Commerce → MEA Normal Attestation → Royal Saudi Embassy New Delhi → Saudi MOFA.",
      },
    ],
    ctaHeadline: "Granting corporate legal authority to an agent, lawyer, or branch manager abroad?",
    ctaSubcopy: "Share a scan of your Commercial POA on WhatsApp—we check Notary + Chamber compliance upfront.",
    whatsappPrefill: "Hi, I need a Commercial Power of Attorney (POA) Chamber + MEA apostilled/attested for: ",
    relatedLinks: [
      { title: "Board Resolution Apostille", slug: "/documents/board-resolution-apostille", tag: "Authority" },
      { title: "Agency / Distribution Agreement", slug: "/documents/agency-distribution-agreement-apostille", tag: "Contracts" },
    ],
    officialCitations: [
      { label: "MEA Commercial Attestation Rules", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "com-agency-agreement",
    name: "Agency Agreement / Distribution Agreement",
    shortChipLabel: "Agency Agreement",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/agency-distribution-agreement-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["agency agreement attestation", "distribution agreement apostille", "exclusive distributor uae embassy", "medical device distributor"],
    h1: "Agency & Distribution Agreement Chamber, MEA & Embassy Legalization",
    kicker: "Category 3 · Commercial Documents · Exclusive Overseas Representation",
    seoTitle: "Agency & Distribution Agreement Apostille & Attestation | FGA",
    metaDescription:
      "Chamber of Commerce, MEA Apostille & Embassy Legalization for International Agency, Dealership & Distribution Agreements across UAE, Saudi, MENA & Europe.",
    humanStoryLead:
      "Medical device manufacturers, machinery exporters, and FMCG brands expanding into the Middle East frequently discover their overseas distributor cannot register products with a foreign Ministry of Health or Ministry of Commerce without a fully legalized Agency Agreement. Multi-page contract stitching needs neat, unbroken seal placement on every clause.",
    issuingAuthorities: "Executed between Indian Principal Company and Foreign Distributor/Agent on Stamp Paper / Corporate Letterhead.",
    hagueRouteSummary: "Executed Bilateral Contract → Chamber of Commerce → MEA Hague Apostille.",
    nonHagueRouteSummary: "Chamber of Commerce → MEA Normal → Destination Embassy → MOFA (mandatory in GCC commercial agency filings).",
    typicalTimeline: "3–5 working days (Chamber + MEA) · Embassy timelines vary",
    originalVsCopyRule: "Original executed Agreement signed/initialed on every page by Authorized Signatories.",
    destinationExamples: [
      { country: "Saudi, UAE & Egypt", countrySlug: "/countries/saudi-arabia-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber → MEA → Embassy", notes: "Mandatory for SFDA, MOHAP & Ministry of Commerce agency registrations." },
      { country: "Brazil, Mexico & EU", countrySlug: "/countries/brazil-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber → MEA Apostille", notes: "Authenticates exclusive territorial distribution rights." },
    ],
    requiredSupportingDocs: [
      "Original Signed Agency / Distribution Agreement (all pages initialed)",
      "Company Letterhead Authorization + COI / Signatory ID",
    ],
    commonRejectionPitfalls: [
      "Missing initials on intermediate pages of a 10–25 page agreement",
      "Signed solely by one party without acceptance seal when Embassy demands bilateral execution",
    ],
    steps: [
      { stepNumber: 1, heading: "Contract Pagination & Execution Audit", detail: "Confirm all pages are numbered, initialed, and clearly dated." },
      { stepNumber: 2, heading: "Chamber of Commerce Stamping", detail: "Endorsed cleanly as an intact legal contract." },
      { stepNumber: 3, heading: "MEA + Consular Legalization", detail: "Processed at MEA Commercial Desk and Embassy." },
      { stepNumber: 4, heading: "Insured Express Return", detail: "Shipped securely with digital PDF confirmation." },
    ],
    faqs: [
      {
        question: "Do both the Indian company and foreign distributor have to sign before Chamber + MEA attestation?",
        answer:
          "Generally yes for bilateral Agreements (though one-sided Appointment Letters issued by the Indian manufacturer can also be attested when formatted as a unilateral Letter of Authorization).",
      },
      {
        question: "If our Agency or Distribution Agreement is 25 pages long, how is it stamped by Chamber of Commerce and MEA?",
        answer:
          "All pages should be sequentially numbered, initialed with the company rubber seal at the bottom of every page, signed in full on the execution page, and securely bound so Chamber of Commerce and MEA authenticate it as one cohesive legal instrument.",
      },
      {
        question: "Does a Distribution Agreement for UAE, Saudi Arabia, or Egypt need Arabic translation?",
        answer:
          "For commercial agency registration with the UAE Ministry of Economy, Saudi Ministry of Commerce, or Egyptian ministries, a bilingual English-Arabic format or certified Arabic translation after Embassy legalization is typically required.",
      },
    ],
    ctaHeadline: "Registering an overseas distributor or exclusive commercial agent abroad?",
    ctaSubcopy: "Share your Agreement PDF on WhatsApp—we check signature formatting before Chamber submission.",
    whatsappPrefill: "Hi, we need an Agency / Distribution Agreement Chamber + MEA apostilled/attested for: ",
    relatedLinks: [
      { title: "Memorandum of Understanding (MoU)", slug: "/documents/memorandum-of-understanding-mou-apostille", tag: "MoU Contracts" },
      { title: "GMP / COPP Certificate", slug: "/documents/gmp-copp-certificate-pharma-apostille", tag: "Pharma Reg." },
    ],
    officialCitations: [
      { label: "MEA Attestation Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "com-mou",
    name: "Memorandum of Understanding (MoU)",
    shortChipLabel: "MoU Agreement",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/memorandum-of-understanding-mou-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["mou apostille", "memorandum of understanding attestation", "university collaboration mou mea", "joint venture mou"],
    h1: "Memorandum of Understanding (MoU) Apostille & Embassy Legalization",
    kicker: "Category 3 · Commercial Documents · Joint Ventures & Academic Tie-Ups",
    seoTitle: "Memorandum of Understanding (MoU) Apostille India | FGA",
    metaDescription:
      "Chamber of Commerce / Notary, MEA Apostille & Embassy Attestation for Corporate Joint Venture MoUs & International University Collaboration MoUs in India.",
    humanStoryLead:
      "Whether an Indian engineering institute is formalizing a student exchange MoU with a European university or two companies are registering a joint venture in the Gulf, foreign boards rarely accept unverified PDF scans. Proper corporate Chamber endorsement and MEA stamping validate your institution's signatory standing globally.",
    issuingAuthorities: "Authorized Signatories of signing Indian Corporate Entity, Society/Trust, or University.",
    hagueRouteSummary: "Executed MoU → Chamber of Commerce (or Institutional/Notary route for non-profit academic MoUs) → MEA Hague Apostille.",
    nonHagueRouteSummary: "Chamber of Commerce → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–4 working days (Chamber + MEA)",
    originalVsCopyRule: "Original signed MoU bearing organizational seals and dates.",
    destinationExamples: [
      { country: "Europe & UK", countrySlug: "/countries/france-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber / Notary → MEA Apostille", notes: "Supports research grants & joint-venture filings." },
      { country: "Middle East & SE Asia", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber → MEA → Embassy", notes: "Enables commercial joint-venture setup." },
    ],
    requiredSupportingDocs: [
      "Original Signed Memorandum of Understanding (MoU)",
      "Signatory Authorization / Institutional Letterhead Request",
    ],
    commonRejectionPitfalls: [
      "Submitting unsigned draft MoUs or multi-page agreements missing authorized signatory initials and company seals on every page",
      "Sending a corporate Joint Venture MoU through personal SDM instead of a recognized Indian Chamber of Commerce",
      "Omitting a Board Resolution or Company Authorization Letter proving the signatory is legally empowered to bind the Indian entity",
      "Using stapled loose printouts without binding verification, causing MEA or foreign embassy counter rejections",
    ],
    steps: [
      { stepNumber: 1, heading: "Entity Type Verification (Corporate vs. Academic)", detail: "Determines whether Chamber of Commerce or institutional routing applies." },
      { stepNumber: 2, heading: "Pre-Authentication & Binding", detail: "Endorsed cleanly in New Delhi." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Stamp", detail: "Affixed officially at MEA." },
      { stepNumber: 4, heading: "Tracked Courier Dispatch", detail: "Returned with scan confirmation & GST receipt." },
    ],
    faqs: [
      {
        question: "Does an Academic Collaboration MoU between an Indian college and a foreign university need Chamber of Commerce?",
        answer:
          "For non-commercial educational Trusts/Universities, Notary + SDM or institutional verification can apply, whereas corporate commercial MoUs pass through the Chamber of Commerce. Send page 1 on WhatsApp so we classify it cleanly.",
      },
      {
        question: "How does MEA Apostille work if our MoU is 15 or 20 pages long?",
        answer:
          "Multi-page MoUs are properly bound and ribbon-sealed or cross-stamped across pages during Chamber/Notary verification so the entire agreement receives a single authoritative MEA Apostille (or Embassy Legalization) endorsement covering all pages.",
      },
      {
        question: "Do both the Indian company and the foreign partner have to sign the MoU before MEA Apostille?",
        answer:
          "Indian MEA authenticates the Indian signatory's corporate seal and Chamber endorsement. Either a fully bilateral signed MoU or an Indian-party executed counterpart bearing original wet signatures and company stamp can be processed—confirm with your foreign counterpart's legal counsel first.",
      },
    ],
    ctaHeadline: "Finalizing an international Joint Venture or Academic Collaboration MoU?",
    ctaSubcopy: "Share a scan on WhatsApp—we confirm whether Chamber or institutional routing applies.",
    whatsappPrefill: "Hi, we need a Memorandum of Understanding (MoU) apostilled/attested for: ",
    relatedLinks: [
      { title: "Agency / Distribution Agreement", slug: "/documents/agency-distribution-agreement-apostille", tag: "Commercial" },
      { title: "Company Incorporation (COI)", slug: "/documents/company-incorporation-certificate-apostille", tag: "Entity Proof" },
    ],
    officialCitations: [
      { label: "MEA Apostille Portal", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "com-fsc",
    name: "Free Sale Certificate (FSC)",
    shortChipLabel: "Free Sale Cert (FSC)",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/free-sale-certificate-fsc-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["free sale certificate apostille", "cdsco fsc attestation", "medical device fsc", "fmcg free sale embassy", "dgft fsc mea"],
    h1: "Free Sale Certificate (FSC — CDSCO / State FDA / DGFT) Apostille & Attestation",
    kicker: "Category 3 · Commercial Documents · Regulatory Product Registration",
    seoTitle: "Free Sale Certificate (FSC) Apostille & Embassy Attestation | FGA",
    metaDescription:
      "Fast Chamber, MEA Apostille & Embassy Legalization for Indian Free Sale Certificates (CDSCO, State FDA, DGFT/FIEO) for pharma, cosmetics & food.",
    humanStoryLead:
      "Importing Indian cosmetics, Ayurveda supplements, surgical instruments, or food brands into overseas markets demands product registration—and every foreign Ministry of Health asks first for a legalized Free Sale Certificate (FSC). Because FSCs in India originate from varied agencies (CDSCO, State FDA, DGFT, or Export Councils), confirming which authority issued yours tells us instantly whether Chamber verification or direct validation applies.",
    issuingAuthorities: "CDSCO (Central Drugs Standard Control Organisation), State Licensing Authority (State FDA), DGFT Regional Authorities, or Export Promotion Councils.",
    hagueRouteSummary: "Regulatory FSC → Chamber of Commerce (if required) → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "FSC → Chamber / Regulatory Desk → MEA Normal → Destination Embassy (critical for UAE, Iraq, Egypt, Saudi, Thailand).",
    specialRuleNote:
      "For CDSCO digital Sugam portal FSCs or State FDA certificates, ensure the Issuing Authority officer signature/QR is valid and check if destination embassy mandates Chamber pre-endorsement.",
    typicalTimeline: "2–4 working days (MEA Commercial Wing) · Embassy varies",
    originalVsCopyRule: "Original Regulatory FSC (with complete product annexure schedule pages).",
    destinationExamples: [
      { country: "Vietnam & Philippines", countrySlug: "/countries/vietnam-attestation", treatyType: "Hague Apostille", pathwaySummary: "FSC → Chamber → MEA Apostille", notes: "Mandatory before pharma/cosmetic/device product registration (Vietnam Hague effective Sep 11, 2026)." },
      { country: "Brazil, Mexico & Turkey", countrySlug: "/countries/brazil-attestation", treatyType: "Hague Apostille", pathwaySummary: "FSC → Chamber → MEA Apostille", notes: "Unlocks ANVISA / national health import approvals." },
    ],
    requiredSupportingDocs: [
      "Original Free Sale Certificate + Annexure Schedules",
      "Covering Letter on Manufacturer Letterhead + Manufacturing License copy (if needed)",
    ],
    commonRejectionPitfalls: [
      "Submitting FSC Page 1 while accidentally detaching the annexed Product List pages",
      "Digital download lacking Notary/Chamber counter-verification",
    ],
    steps: [
      { stepNumber: 1, heading: "Issuing Regulator Check (CDSCO / FDA / DGFT)", detail: "Send the FSC scan on WhatsApp—we check digital vs. wet signature routing immediately." },
      { stepNumber: 2, heading: "Chamber / Pre-Verification", detail: "Endorsed cleanly keeping all product annexure pages intact." },
      { stepNumber: 3, heading: "MEA Apostille / Foreign Embassy", detail: "Handled promptly in New Delhi." },
      { stepNumber: 4, heading: "Tracked Return + Corporate Billing", detail: "Returned securely with PDF proof for your foreign distributor." },
    ],
    faqs: [
      {
        question: "Can a CDSCO SUGAM online Free Sale Certificate PDF be apostilled and legalized?",
        answer:
          "Yes—we handle CDSCO SUGAM e-Certificates as well as State FDA wet-ink FSCs. Digital downloads typically require exporter certification + Chamber of Commerce endorsement prior to MEA/Embassy stamping.",
      },
      {
        question: "How long does MEA Apostille or Embassy Legalization take for a Pharma/Medical Device Free Sale Certificate?",
        answer:
          "Once you provide the valid CDSCO / State Licensing Authority / DGFT Free Sale Certificate, Chamber of Commerce + MEA Hague Apostille takes 2–4 working days, while Non-Hague Embassy legalization (LATAM/GCC/MENA/ASEAN) takes 5–10 working days depending on embassy slot schedules.",
      },
      {
        question: "Can we legalize Free Sale Certificate (FSC), WHO-GMP, and COPP together for international drug registration tenders?",
        answer:
          "Yes. Most Indian pharmaceutical exporters send FSC, COPP, WHO-GMP, Manufacturing License, and Product Composition lists in one coordinated batch so every tender document carries matching Chamber, MEA, and Embassy dates.",
      },
    ],
    ctaHeadline: "Exporting pharmaceuticals, cosmetics, or medical devices abroad?",
    ctaSubcopy: "Share your CDSCO / State FDA / DGFT Free Sale Certificate scan on WhatsApp for regulatory routing.",
    whatsappPrefill: "Hi, we need a Free Sale Certificate (FSC) MEA apostilled / Embassy attested for: ",
    relatedLinks: [
      { title: "GMP / COPP Certificate (Pharma)", slug: "/documents/gmp-copp-certificate-pharma-apostille", tag: "Pharma COPP" },
      { title: "Vietnam Apostille Guide", slug: "/countries/vietnam-attestation", tag: "Vietnam MOH" },
    ],
    officialCitations: [
      { label: "CDSCO Official Portal", url: "https://cdsco.gov.in/" },
    ],
  },
  {
    id: "com-gmp-copp",
    name: "GMP / COPP Certificate (Pharma)",
    shortChipLabel: "GMP / COPP Pharma",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/gmp-copp-certificate-pharma-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["copp certificate apostille", "who gmp certificate attestation", "pharma copp embassy", "cdsco copp legalization"],
    h1: "WHO-GMP & COPP (Certificate of Pharmaceutical Product) Apostille & Attestation",
    kicker: "Category 3 · Commercial Documents · Pharmaceutical Regulatory Filings",
    seoTitle: "WHO-GMP & COPP Certificate Apostille & Attestation | FGA",
    metaDescription:
      "Specialist MEA Apostille & Foreign Embassy Legalization for WHO-GMP & COPP Certificates (CDSCO / State FDA) for global pharmaceutical product registration.",
    humanStoryLead:
      "Every pharmaceutical dossier submitted to Drug Authorities in LATAM, Southeast Asia, Africa, or CIS states hinges on an unexpired WHO-GMP and Certificate of Pharmaceutical Product (COPP). Because COPPs carry strict expiry dates and thick product annexes, even a tiny misstep at Chamber or Embassy counters can delay tender registrations by months.",
    issuingAuthorities: "CDSCO Zonal Office & State Drug Controller (Joint WHO-GMP / COPP Authority).",
    hagueRouteSummary: "Original Signed COPP/GMP → Chamber of Commerce (where required) → MEA Hague Apostille.",
    nonHagueRouteSummary: "COPP/GMP → Chamber → MEA Normal → Importing Country Embassy Legalization.",
    typicalTimeline: "2–4 working days (MEA Commercial Wing) · Embassy varies per country",
    originalVsCopyRule: "Original Joint-Signed COPP / WHO-GMP Certificate (check validity expiry date first!).",
    destinationExamples: [
      { country: "Vietnam & Philippines", countrySlug: "/countries/vietnam-attestation", treatyType: "Hague Apostille", pathwaySummary: "COPP → Chamber → MEA Apostille", notes: "Mandatory for Drug Administration dossier filings (Vietnam Hague effective Sep 11, 2026)." },
      { country: "Peru, Colombia & Kazakhstan", countrySlug: "/visa-checklist/kazakhstan-work-visa", treatyType: "Hague Apostille", pathwaySummary: "COPP → Chamber/Notary → MEA Apostille", notes: "Strict multi-product COPP schedule checking." },
    ],
    requiredSupportingDocs: [
      "Original WHO-GMP / COPP Certificate (with all formulation annexures)",
      "Company Authorization Letter + Manufacturing License copy if requested",
    ],
    commonRejectionPitfalls: [
      "COPP nearing 2-year expiry window before foreign Ministry submission",
      "Missing State Drug Controller wet counter-signature on annexure pages",
    ],
    steps: [
      { stepNumber: 1, heading: "Drug Authority Signature & Validity Check", detail: "Send scans on WhatsApp—we check CDSCO/State FDA dual seals and expiry window immediately." },
      { stepNumber: 2, heading: "Chamber / Pre-Verification", detail: "Processed neatly keeping thick formulation pages securely intact." },
      { stepNumber: 3, heading: "MEA Apostille / Diplomatic Seal", detail: "Stamped officially at MEA Commercial Desk & Foreign Embassies." },
      { stepNumber: 4, heading: "Corporate Dispatch + GST Invoice", detail: "Delivered back quickly via insured air courier." },
    ],
    faqs: [
      {
        question: "Do WHO-GMP and COPP certificates issued by State FDAs need Chamber of Commerce endorsement before MEA?",
        answer:
          "Yes—unless submitted through specific direct central government signatory specimens, commercial regulatory certificates generally travel via Chamber of Commerce certification (or Notary/Chamber verified true copy) prior to MEA & Embassy legalization. Send a scan on WhatsApp for exact confirmation.",
      },
      {
        question: "Does a State FDA issued COPP (Certificate of Pharmaceutical Product) need physical original wet ink before MEA?",
        answer:
          "Yes. Foreign Ministries of Health (in LATAM, CIS, Africa, Middle East, and Southeast Asia) insist on original wet-signed State FDA / CDSCO COPP and WHO-GMP certificates (or verifiable SUGAM QR originals) properly bound with product annexures before Chamber, MEA, and Embassy legalization.",
      },
      {
        question: "Are apostilled WHO-GMP / COPP certificates valid across Latin America and Europe?",
        answer:
          "Yes. For Hague Convention countries (Brazil, Mexico, Colombia, Peru, Chile, Argentina, European Union, South Africa, Philippines, Vietnam from Sept 2026), MEA Hague Apostille completes legalization directly without embassy visits.",
      },
    ],
    ctaHeadline: "Filing drug dossiers abroad with WHO-GMP or COPP certificates?",
    ctaSubcopy: "Share a scan of your Drug Controller signatures on WhatsApp—we safeguard expiry timelines & annexes.",
    whatsappPrefill: "Hi, our pharma team needs WHO-GMP / COPP Certificate MEA / Embassy legalized for: ",
    relatedLinks: [
      { title: "Free Sale Certificate (FSC)", slug: "/documents/free-sale-certificate-fsc-apostille", tag: "FSC Dossier" },
      { title: "Commercial Power of Attorney", slug: "/documents/commercial-power-of-attorney-poa-apostille", tag: "RA Rep POA" },
    ],
    officialCitations: [
      { label: "CDSCO WHO-GMP / COPP Guidelines", url: "https://cdsco.gov.in/" },
    ],
  },
  {
    id: "com-phytosanitary",
    name: "Phytosanitary Certificate (Agriculture)",
    shortChipLabel: "Phytosanitary (Agri)",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/phytosanitary-certificate-agriculture-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["phytosanitary certificate attestation", "pqis phytosanitary mea", "agro export legalization", "plant quarantine certificate"],
    h1: "Phytosanitary Certificate (Plant Quarantine) MEA & Embassy Attestation",
    kicker: "Category 3 · Commercial Documents · Agro & Botanical Exports",
    seoTitle: "Phytosanitary Certificate MEA & Embassy Attestation | FGA",
    metaDescription:
      "Urgent MEA Apostille & Foreign Embassy Legalization for Indian Phytosanitary & Plant Quarantine (PQMS) Certificates for rice, spice & agro shipments.",
    humanStoryLead:
      "Perishable agricultural exports—basmati rice, spices, pulses, timber, or cotton—move on razor-thin port windows. If destination customs in the Middle East, North Africa, or Eurasia asks for your Plant Quarantine (PQMS) Phytosanitary Certificate to carry MEA and Embassy stamps alongside the Commercial Invoice, hours matter.",
    issuingAuthorities: "Directorate of Plant Protection, Quarantine & Storage (DPPQ&S, Ministry of Agriculture, Govt of India — PQMS).",
    hagueRouteSummary: "PQMS Signed Certificate → Chamber/Counter Verification → MEA Hague Apostille.",
    nonHagueRouteSummary: "Phytosanitary Certificate → Chamber → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–3 working days priority (critical for perishable agro cargo)",
    originalVsCopyRule: "Original Quarantine Officer wet-signed Phytosanitary Certificate (or endorsed PQMS extract).",
    destinationExamples: [
      { country: "UAE, Egypt & Iraq", countrySlug: "/countries/qatar-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "PQMS Certificate → Chamber → MEA → Embassy", notes: "Matches Bill of Lading / Invoice weight strictly." },
      { country: "Turkey & Eurasia", countrySlug: "/countries/turkey-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber → MEA Apostille", notes: "Validates botanical pest-free export clearance." },
    ],
    requiredSupportingDocs: [
      "Original Signed Phytosanitary Certificate",
      "Paired Commercial Invoice copy + Exporter Letterhead request",
    ],
    commonRejectionPitfalls: [
      "Waiting until after the container vessel berths at destination port before initiating MEA and Embassy stamping (triggering heavy port demurrage)",
      "Mismatch in consignment weight, botanical commodity name, container number, or consignee address between the PQMS Phytosanitary Certificate and Commercial Invoice",
      "Submitting an unverified black-and-white photocopy instead of the original Plant Quarantine Officer wet-signed / QR-verified PQMS certificate",
      "Applying an MEA Apostille sticker for Egypt, Iraq, UAE, Qatar, or Saudi Arabia instead of MEA Normal Attestation + Embassy Legalization",
    ],
    steps: [
      { stepNumber: 1, heading: "Priority Port-Window Intake", detail: "Send the PQMS certificate scan on WhatsApp immediately upon quarantine issuance." },
      { stepNumber: 2, heading: "Chamber & Commercial Routing", detail: "Processed on urgent track." },
      { stepNumber: 3, heading: "MEA + Destination Embassy", detail: "Submitted swiftly in New Delhi." },
      { stepNumber: 4, heading: "Instant Scan + Express Courier", detail: "WhatsApp PDF returned same hour as completion for rapid customs release." },
    ],
    faqs: [
      {
        question: "Can a Phytosanitary Certificate be legalized together with the Certificate of Origin and Invoice?",
        answer:
          "Yes—bundling your Commercial Invoice, Certificate of Origin, Packing List, and Phytosanitary Certificate ensures identical dates and keeps your overseas clearing agent ahead of demurrage.",
      },
      {
        question: "How fast can an urgent Phytosanitary Certificate be apostilled or embassy-attested in New Delhi?",
        answer:
          "Because agricultural cargo is perishable, we prioritize Phytosanitary filings on an express New Delhi schedule—typically 2–3 working days for Chamber + MEA Hague Apostille and 4–6 working days for major Middle East embassies, with instant high-res WhatsApp PDF delivery upon stamping.",
      },
      {
        question: "Are digitally generated PQMS (e-Phyto) certificates accepted for MEA and Embassy attestation?",
        answer:
          "Yes, provided the PQMS printout carries verifiable QR details and is properly endorsed by the authorized Quarantine Officer or verified via Chamber of Commerce as required by the destination embassy. Share the PDF on WhatsApp before dispatching originals.",
      },
    ],
    ctaHeadline: "Agro, rice, or spice vessel already sailing and customs wants an attested Phytosanitary Certificate?",
    ctaSubcopy: "WhatsApp the PQMS scan now for urgent Chamber + MEA + Embassy handling.",
    whatsappPrefill: "Hi, urgent agro shipment—we need a Phytosanitary Certificate legalized for: ",
    relatedLinks: [
      { title: "Certificate of Origin (COO)", slug: "/documents/certificate-of-origin-coo-apostille", tag: "Export Set" },
      { title: "Commercial Invoice Attestation", slug: "/documents/commercial-invoice-apostille-attestation", tag: "Invoice" },
    ],
    officialCitations: [
      { label: "Plant Quarantine Management System (PQMS)", url: "https://pqms.cgg.gov.in/" },
    ],
  },
  {
    id: "com-trademark-patent",
    name: "Trademark / Patent Registration",
    shortChipLabel: "Trademark / Patent",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/trademark-patent-registration-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["trademark certificate apostille", "ip india patent attestation", "brand registry apostille", "madrid protocol ip apostille"],
    h1: "Trademark & Patent Registration Certificate Apostille & Attestation",
    kicker: "Category 3 · Commercial Documents · Intellectual Property Protection",
    seoTitle: "Trademark & Patent Certificate Apostille India | FGA",
    metaDescription:
      "Chamber of Commerce, MEA Apostille & Embassy Legalization for Indian Trademark (IP India) & Patent Certificates for global brand filings & Amazon.",
    humanStoryLead:
      "Protecting your Indian brand abroad—filing international Madrid Protocol extensions, claiming priority rights under Paris Convention treaties, or enforcing IP rights on global marketplaces—requires proving your domestic Indian Trademark or Patent certificate is authentic. Because IP India issues electronic certificates, certifying them cleanly through Notary/Chamber + MEA avoids rejection.",
    issuingAuthorities: "Office of the Controller General of Patents, Designs & Trade Marks (CGPDTM / IP India).",
    hagueRouteSummary: "Certified IP India Printout / Official Extract → Chamber of Commerce (or Notary/SDM as commercial/IP rule) → MEA Hague Apostille.",
    nonHagueRouteSummary: "Chamber → MEA Normal → Foreign Embassy Legalization.",
    typicalTimeline: "2–4 working days (Chamber + MEA)",
    originalVsCopyRule: "IP India Registered Certificate printout with owner attestation / Certified Copy issued by Registrar of Trademarks.",
    destinationExamples: [
      { country: "USA, UK & EUIPO", countrySlug: "/countries/usa-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber / Notary → MEA Apostille", notes: "Supports international priority filings & takedown actions." },
      { country: "UAE & Saudi IP Desks", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber → MEA → Embassy → MOFA", notes: "Needed for distributor brand registration & customs IP recordal." },
    ],
    requiredSupportingDocs: [
      "Trademark Registration Certificate (Form RG-2) / Patent Certificate",
      "Authorization Letter on Proprietor/Company Letterhead + Signatory ID",
    ],
    commonRejectionPitfalls: [
      "Submitting TM Application Receipt (TM-A filing) instead of actual Registration Certificate",
    ],
    steps: [
      { stepNumber: 1, heading: "Certificate Status Check (Registered vs. Pending)", detail: "Send the IP India PDF on WhatsApp so we verify class, owner, and renewal status." },
      { stepNumber: 2, heading: "Chamber of Commerce Certification", detail: "Endorsed cleanly in New Delhi." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Stamped officially for overseas legal use." },
      { stepNumber: 4, heading: "Tracked Corporate Dispatch", detail: "Delivered with scan proof & GST billing." },
    ],
    faqs: [
      {
        question: "Can an e-Certificate downloaded from IP India portal be apostilled?",
        answer:
          "Yes—either an official Certified Copy obtained from the Trademark Registry or the IP India e-Certificate endorsed on company letterhead and verified by the Chamber of Commerce can be apostilled at MEA.",
      },
      {
        question: "Why do foreign marketplaces, distributors, or customs authorities ask for an apostilled Indian Trademark Certificate?",
        answer:
          "Overseas IP offices, international brand registries, and customs enforcement agencies require an apostilled/legalized Indian Trademark or Patent Registration Certificate to verify legal ownership during Madrid Protocol filings, licensing deals, or anti-counterfeit disputes.",
      },
      {
        question: "Can an Assignment Deed transferring Trademark or Patent rights abroad also be apostilled with the Registration Certificate?",
        answer:
          "Yes. Both the IP India Registration Certificate and a properly stamped/notarized IP Assignment Deed can be authenticated together via Chamber of Commerce + MEA Apostille or Embassy legalization.",
      },
    ],
    ctaHeadline: "Recording your Trademark or Patent with foreign customs or overseas brand offices?",
    ctaSubcopy: "Share your IP India PDF on WhatsApp—we prepare Chamber + MEA + Embassy stamping cleanly.",
    whatsappPrefill: "Hi, we need an Indian Trademark / Patent Registration Certificate apostilled/attested for: ",
    relatedLinks: [
      { title: "Agency / Distribution Agreement", slug: "/documents/agency-distribution-agreement-apostille", tag: "Distributor" },
      { title: "Company Incorporation (COI)", slug: "/documents/company-incorporation-certificate-apostille", tag: "Owner Entity" },
    ],
    officialCitations: [
      { label: "IP India (CGPDTM)", url: "https://ipindia.gov.in/" },
    ],
  },
  {
    id: "com-gst-tax",
    name: "GST / Tax Documents",
    shortChipLabel: "GST / Tax Docs",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/gst-tax-documents-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["gst certificate apostille", "tax residency certificate trc apostille", "form 10fb apostille", "corporate itr attestation"],
    h1: "GST Registration & Tax Residency Certificate (TRC) Apostille & Attestation",
    kicker: "Category 3 · Commercial Documents · Cross-Border Tax & KYC",
    seoTitle: "GST Certificate & Tax Residency (TRC) Apostille India | FGA",
    metaDescription:
      "Chamber of Commerce & MEA Apostille for Indian GST Registration (REG-06), Tax Residency Certificates (Form 10FB) & Audited Financials for trade.",
    humanStoryLead:
      "When billing clients in Europe, Singapore, or the Middle East under Double Taxation Avoidance Agreements (DTAA), your foreign client often withholds 20–30% tax unless you submit an apostilled Tax Residency Certificate (Form 10FB) or GST Certificate. Confirming whether your digital REG-06/10FB needs Chamber stamping or CA endorsement first saves unnecessary withholding delays.",
    issuingAuthorities: "GST Network / CBIC (Form GST REG-06), Income Tax Dept (TRC Form 10FB), or Chartered Accountant Certified Audited Financials.",
    hagueRouteSummary: "Company/CA Signed Printout → Chamber of Commerce → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "Chamber of Commerce → MEA Normal → Foreign Embassy Legalization.",
    typicalTimeline: "2–4 working days (Chamber + MEA)",
    originalVsCopyRule: "Signed/Stamped printouts of GST REG-06 or Income Tax Form 10FB TRC (+ CA UDIN for balance sheets).",
    destinationExamples: [
      { country: "USA, UK & Europe", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber / CA + Chamber → MEA Apostille", notes: "Unlocks vendor KYC & DTAA lower withholding tax rates." },
      { country: "UAE, Saudi & Qatar", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber → MEA → Embassy", notes: "Required for B2B vendor empanelment and corporate tenders." },
    ],
    requiredSupportingDocs: [
      "GST REG-06 Certificate / Form 10FB TRC / CA-Audited Balance Sheet (with UDIN)",
      "Authorization Letter on Business Letterhead",
    ],
    commonRejectionPitfalls: [
      "CA-certified financial reports missing mandatory ICAI UDIN reference",
    ],
    steps: [
      { stepNumber: 1, heading: "Tax Form & UDIN Check", detail: "Send the GST REG-06, Form 10FB, or Balance Sheet PDF on WhatsApp." },
      { stepNumber: 2, heading: "Chamber of Commerce Verification", detail: "Endorsed swiftly as valid corporate tax proof." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Seal", detail: "Completed at MEA Commercial Desk." },
      { stepNumber: 4, heading: "Insured Return + GST Tax Invoice", detail: "Dispatched fast so overseas invoices get paid on time." },
    ],
    faqs: [
      {
        question: "Can an Income Tax Department Form 10FB Tax Residency Certificate (TRC) be apostilled?",
        answer:
          "Yes—both printed digital TRCs endorsed by company/CA and physical Assessing Officer-signed TRCs can be routed through Chamber of Commerce / verification for MEA Apostille.",
      },
      {
        question: "Does a GST Registration Certificate (REG-06) go via Chamber of Commerce or Delhi SDM before MEA Apostille?",
        answer:
          "Because GST Registration (Form REG-06) and Corporate Tax Residency Certificates (Form 10FB) are business/commercial compliance records, they normally route via **Chamber of Commerce → MEA Apostille** (or MEA Normal + Embassy for Non-Hague destinations).",
      },
      {
        question: "Why do European or Middle East clients request an apostilled Indian Tax Residency Certificate (TRC / Form 10FB)?",
        answer:
          "Foreign clients and tax authorities require an apostilled Indian TRC to apply Double Taxation Avoidance Agreement (DTAA) treaty benefits and avoid steep 20%–30% withholding tax deductions on cross-border Indian IT, consulting, or export invoices.",
      },
    ],
    ctaHeadline: "Overseas client asking for an Apostilled GST or Tax Residency Certificate before releasing payment?",
    ctaSubcopy: "Share your REG-06 or Form 10FB scan on WhatsApp for 2–4 day turnaround.",
    whatsappPrefill: "Hi, we need a GST Certificate / Tax Residency Certificate (TRC) apostilled for: ",
    relatedLinks: [
      { title: "Import Export Code (IEC)", slug: "/documents/import-export-code-iec-apostille", tag: "Trade ID" },
      { title: "Company Incorporation (COI)", slug: "/documents/company-incorporation-certificate-apostille", tag: "Corporate KYC" },
    ],
    officialCitations: [
      { label: "Goods & Services Tax Portal", url: "https://www.gst.gov.in/" },
    ],
  },
  {
    id: "com-trade-license",
    name: "Trade License",
    shortChipLabel: "Trade License",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/trade-license-apostille-attestation",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["trade license apostille", "shop and establishment certificate attestation", "municipal trade license mea", "proprietorship license"],
    h1: "Trade License & Shop Establishment Certificate Apostille & Attestation",
    kicker: "Category 3 · Commercial Documents · Business Premises & Sole Proprietors",
    seoTitle: "Trade License & Business Permit Apostille India | FGA",
    metaDescription:
      "Chamber of Commerce & MEA Apostille for Indian Municipal Trade Licenses, MSME Udyam & Shop/Establishment certificates for business visas & vendor KYC.",
    humanStoryLead:
      "Sole proprietors and partnership firms don't have an MCA Certificate of Incorporation—so when applying for a Schengen Business Visa, opening a foreign marketplace seller account, or bidding on tenders, your Municipal Trade License, Udyam Registration, or Shop & Establishment certificate becomes your primary business proof.",
    issuingAuthorities: "Municipal Corporation Health/Licensing Dept, State Labour Dept (Shop & Establishment Act), or Ministry of MSME (Udyam).",
    hagueRouteSummary: "Business Stamp + Chamber of Commerce → MEA Hague Apostille.",
    nonHagueRouteSummary: "Chamber of Commerce → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–4 working days (Chamber + MEA)",
    originalVsCopyRule: "Original/Printed Valid Trade License stamped by Proprietor/Partner on business letterhead.",
    destinationExamples: [
      { country: "Europe & UK (Business Visas)", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber → MEA Apostille", notes: "Establishes genuine Indian business ownership for proprietors." },
      { country: "UAE & Gulf", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber → MEA → Embassy", notes: "Supports vendor registration and commercial contracts." },
    ],
    requiredSupportingDocs: [
      "Valid Municipal Trade License / Shop & Establishment / Udyam Certificate",
      "Covering Letter on Firm Letterhead + Proprietor/Partner Passport copy",
    ],
    commonRejectionPitfalls: [
      "Submitting an expired annual municipal trade license without the current financial year renewal receipt",
      "Sending an unsealed PDF printout without the Proprietor's or Managing Partner's original rubber stamp and wet signature",
      "Routing a commercial Trade License or Udyam Certificate through personal SDM instead of a recognized Indian Chamber of Commerce",
      "Business name or address discrepancy between the Trade License, GST Certificate, and Bank/Visa application letters",
    ],
    steps: [
      { stepNumber: 1, heading: "License Validity & Renewal Check", detail: "Share the license photo on WhatsApp—we check renewal dates and Proprietor seal." },
      { stepNumber: 2, heading: "Chamber of Commerce Stamp", detail: "Endorsed cleanly in New Delhi." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Seal", detail: "Processed at MEA Commercial Wing." },
      { stepNumber: 4, heading: "Tracked Delivery", detail: "Returned safely with GST tax invoice." },
    ],
    faqs: [
      {
        question: "Can an MSME Udyam Registration Certificate also be apostilled for sole proprietors?",
        answer:
          "Yes—both Municipal Trade Licenses and MSME Udyam Certificates endorsed with your firm's wet stamp and covering letter can be verified by the Chamber of Commerce and apostilled by MEA in 2–4 working days.",
      },
      {
        question: "My Trade License is printed in a regional state language (Hindi/Marathi/Tamil)—can it still be apostilled?",
        answer:
          "Yes, we first prepare a certified English translation matching your GST/Passport spelling, bind it cleanly with the source Trade License, and then complete Chamber of Commerce + MEA Apostille or Embassy Legalization.",
      },
      {
        question: "Why do Schengen Business Visas and foreign vendor portals ask for an apostilled Trade License?",
        answer:
          "Because sole proprietorships do not receive a Ministry of Corporate Affairs (MCA) Certificate of Incorporation, an apostilled Trade License, Shop & Establishment Certificate, or Udyam Registration serves as legal government proof of active business ownership in India.",
      },
    ],
    ctaHeadline: "Running a proprietorship or firm and need your Trade License apostilled?",
    ctaSubcopy: "Send a photo on WhatsApp—we verify validity and handle Chamber + MEA cleanly.",
    whatsappPrefill: "Hi, I need a Trade License / Business Registration Certificate apostilled or attested for: ",
    relatedLinks: [
      { title: "GST / Tax Documents", slug: "/documents/gst-tax-documents-apostille", tag: "Tax Proof" },
      { title: "Import Export Code (IEC)", slug: "/documents/import-export-code-iec-apostille", tag: "IEC" },
    ],
    officialCitations: [
      { label: "Udyam Registration Portal (MSME)", url: "https://udyamregistration.gov.in/" },
    ],
  },
  {
    id: "com-iec",
    name: "Import Export Code (IEC) Certificate",
    shortChipLabel: "IEC Certificate",
    category: "commercial",
    categoryLabel: "Commercial & Business Documents",
    slug: "/documents/import-export-code-iec-apostille",
    relatedServiceSlug: "/services/commercial-document-attestation",
    searchKeywords: ["iec certificate apostille", "dgft iec attestation", "import export code embassy", "iec vendor registration"],
    h1: "Import Export Code (IEC — DGFT) Certificate Apostille & Attestation",
    kicker: "Category 3 · Commercial Documents · Exporter Registration",
    seoTitle: "Import Export Code (IEC) Certificate Apostille India | FGA",
    metaDescription:
      "Chamber of Commerce, MEA Apostille & Embassy Legalization for DGFT Import Export Code (IEC) Certificates for global trade buyer KYC & vendor onboarding.",
    humanStoryLead:
      "Overseas importers and Middle East trade ministries frequently ask Indian suppliers to verify they hold an active DGFT Import Export Code before adding them to an approved vendor portal. Keeping your annual April–June DGFT IEC update current ensures zero rejection when submitting for Chamber and MEA stamping.",
    issuingAuthorities: "Directorate General of Foreign Trade (DGFT, Ministry of Commerce & Industry, Govt of India).",
    hagueRouteSummary: "Exporter Stamped IEC → Chamber of Commerce → MEA Hague Apostille.",
    nonHagueRouteSummary: "Chamber of Commerce → MEA Normal → Destination Embassy Legalization.",
    typicalTimeline: "2–4 working days (Chamber + MEA)",
    originalVsCopyRule: "Signed/Stamped printout of current DGFT IEC Certificate showing active status.",
    destinationExamples: [
      { country: "UAE, Saudi & Qatar", countrySlug: "/countries/qatar-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Chamber → MEA → Embassy", notes: "Proves active registered Indian exporter profile." },
      { country: "EU & UK Buyers", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "Chamber → MEA Apostille", notes: "Supports vendor due diligence." },
    ],
    requiredSupportingDocs: [
      "DGFT Import Export Code (IEC) Certificate printout with wet stamp/signature",
      "Company Authorization Letter + Signatory ID",
    ],
    commonRejectionPitfalls: [
      "IEC status marked 'Suspended / Deactivated' on the DGFT portal due to missed mandatory April–June annual KYC renewal",
      "Submitting a plain DGFT PDF download lacking original exporter company seal, wet signatory signature, and letterhead authorization",
      "Address or Director name mismatch between the DGFT IEC profile, GST Registration, and Commercial Invoice",
      "Applying an MEA Apostille sticker instead of MEA Normal + Embassy Attestation for UAE, Saudi Arabia, Qatar, or Mainland China buyer onboarding",
    ],
    steps: [
      { stepNumber: 1, heading: "Active IEC Status Check", detail: "Send your IEC copy on WhatsApp—we check status & Chamber requirements." },
      { stepNumber: 2, heading: "Chamber of Commerce Endorsement", detail: "Certified swiftly at New Delhi Chamber." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Seal", detail: "Applied officially in New Delhi." },
      { stepNumber: 4, heading: "Tracked Return + GST Invoice", detail: "Dispatched safely for foreign buyer KYC." },
    ],
    faqs: [
      {
        question: "My DGFT IEC was downloaded online—do I still need Chamber of Commerce before MEA?",
        answer:
          "Yes, MEA requires business export documents—including DGFT IEC certificates—to carry authorized company stamping and Chamber of Commerce verification prior to MEA Apostille or Embassy attestation.",
      },
      {
        question: "Can we apostille our IEC Certificate together with GST Registration and Certificate of Incorporation?",
        answer:
          "Yes. Foreign vendor portals and overseas banks commonly ask for a 3-document corporate KYC pack (COI + GST + DGFT IEC). Processing all three together via Chamber + MEA saves time and courier costs.",
      },
      {
        question: "How long does IEC Certificate Apostille or Gulf Embassy Attestation take?",
        answer:
          "Chamber of Commerce + MEA Hague Apostille completes in 2–4 working days in New Delhi. If Gulf Embassy legalization (UAE, Saudi Arabia, Qatar, Kuwait) is required for vendor registration, allow 5–9 working days.",
      },
    ],
    ctaHeadline: "Onboarding with an overseas buyer or foreign ministry requiring an attested IEC?",
    ctaSubcopy: "Share your IEC PDF on WhatsApp—we bundle it smoothly with GST or COO if needed.",
    whatsappPrefill: "Hi, we need an Import Export Code (IEC) Certificate Chamber + MEA apostilled/attested for: ",
    relatedLinks: [
      { title: "Certificate of Origin (COO)", slug: "/documents/certificate-of-origin-coo-apostille", tag: "Export COO" },
      { title: "Commercial Document Pillar", slug: "/services/commercial-document-attestation", tag: "Business Desk" },
    ],
    officialCitations: [
      { label: "DGFT Official Trade Portal", url: "https://www.dgft.gov.in/" },
    ],
  },
];
