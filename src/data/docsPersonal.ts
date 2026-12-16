import type { DocumentOption } from "./documentCatalogTypes.ts";

export const PERSONAL_DOCUMENT_OPTIONS: DocumentOption[] = [
  {
    id: "per-birth-cert",
    name: "Birth Certificate",
    shortChipLabel: "Birth Certificate",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/birth-certificate-apostille",
    relatedServiceSlug: "/services/birth-certificate-apostille",
    searchKeywords: ["birth certificate apostille", "municipal birth certificate", "goa portuguese birth", "family visa birth attestation", "uae child birth certificate"],
    h1: "Birth Certificate Apostille & Embassy Attestation in India",
    kicker: "Category 2 · Personal & Civil Documents · Municipal / Registrar Record",
    seoTitle: "Birth Certificate Apostille & Attestation India | FGA",
    metaDescription:
      "Fast MEA Apostille & UAE/Saudi/Qatar Embassy Attestation for Indian Birth Certificates. Regional-to-English translation, SDM/Home Dept & Goa Portuguese support.",
    humanStoryLead:
      "Families rarely think twice about their municipal Birth Certificate until an embassy asks for it: a newborn's UAE residence visa, a Goan applicant registering Portuguese citizenship, or a spouse applying for a German family reunion visa. If the certificate is printed in Hindi, Marathi, Gujarati, Punjabi, or Tamil—or missing the child's name on an old handwritten 1990s slip—getting that pre-check right saves weeks.",
    issuingAuthorities:
      "Municipal Corporation (MCD/BMC/GHMC/KMC), Gram Panchayat Registrar under RBD Act 1969, CRS (dc.crsorgi.gov.in), or District Registrar of Births & Deaths.",
    hagueRouteSummary: "Notary + Delhi SDM (or State Home Dept) → MEA Hague Apostille Sticker (+ Certified/Sworn Translation if regional or Europe-bound).",
    nonHagueRouteSummary: "Notary + SDM / State Home → MEA Normal Attestation → Destination Embassy (UAE, Qatar, Kuwait) → MOFA.",
    specialRuleNote:
      "Certificates issued purely in a regional Indian language require a notarized English translation before MEA counters will affix an Apostille. Handwritten 1980s–90s certificates should first be reissued in QR/digital CRS format if faded.",
    typicalTimeline: "2–3 working days (SDM + MEA) · +1–2 days if translation needed",
    originalVsCopyRule: "Original Registrar-issued Birth Certificate (with QR/wet registrar stamp); laminated slips unlaminated safely at our desk.",
    destinationExamples: [
      { country: "Portugal / Goa Dual Citizenship", countrySlug: "/countries/portugal-attestation", treatyType: "Hague Apostille", pathwaySummary: "Home Dept / SDM → MEA Apostille → Portuguese Translation", notes: "Clean readable parent/grandparent spellings verified before translation." },
      { country: "UAE & Qatar Family Visa", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → UAE/Qatar Embassy → MOFA", notes: "Mandatory for sponsoring children under dependent residency." },
    ],
    requiredSupportingDocs: [
      "Original Birth Certificate (or QR-verified CRS printout)",
      "Child's & Parents' Passport copies (for spelling accuracy)",
    ],
    commonRejectionPitfalls: [
      "Missing child's name (old municipal slip left child column blank—must get name endorsed at municipality first)",
      "Regional-language birth slip submitted to MEA without English translation",
    ],
    steps: [
      { stepNumber: 1, heading: "Scan Check (Spelling, Language & CRS QR)", detail: "Send a photo on WhatsApp to confirm whether child's name, parent spelling, and QR seal are intact." },
      { stepNumber: 2, heading: "Regional-to-English Translation (If Applicable)", detail: "Prepared in mirror A4 format matching Passport spellings." },
      { stepNumber: 3, heading: "Delhi SDM / Home Dept + MEA Apostille", detail: "Completed in 2–3 working days at New Delhi counters." },
      { stepNumber: 4, heading: "Embassy Legalization & Express Dispatch", detail: "Stamping completed and returned securely in stiff sleeves." },
    ],
    faqs: [
      {
        question: "Can an old 1980s or 1990s handwritten Birth Certificate be apostilled?",
        answer:
          "Only if the Registrar's signature, serial number, and ink seal are clearly legible and in English (or accompanied by a certified English translation). If the paper is torn or faded, obtain a fresh computerized CRS/Municipal duplicate extract before MEA submission.",
      },
      {
        question: "What if my Indian Birth Certificate is missing my child name or has a parent’s spelling mismatch with my Passport?",
        answer:
          "Foreign embassies (Italy, Portugal, Germany, UAE, Saudi) reject Birth Certificates that omit the child’s name or clash with Passport spelling. Have the Municipal Registrar endorse your full name on a digitized CRS Birth Certificate—or pair minor spelling differences with an apostilled One and Same Person Affidavit.",
      },
      {
        question: "Does a Birth Certificate require issuing-state Home Department/Mantralaya or is Delhi SDM + MEA Apostille accepted?",
        answer:
          "For 95%+ of Hague destinations (USA, UK, Italy, France, Spain, Portugal, Netherlands, Australia, Canada) and UAE/Qatar family visas, Notary + Delhi SDM + MEA finishes cleanly in 2–3 working days without months of Home Department delays—unless a specific consulate explicitly demands home-state GAD/Home Dept.",
      },
    ],
    ctaHeadline: "Sponsoring your child's visa or registering birth abroad?",
    ctaSubcopy: "Share a photo of the Birth Certificate on WhatsApp—even if regional language or laminated—for instant routing guidance.",
    whatsappPrefill: "Hi, I need a Birth Certificate apostilled or embassy-attested for: ",
    relatedLinks: [
      { title: "Full Birth Certificate Pillar Guide", slug: "/services/birth-certificate-apostille", tag: "Pillar Guide" },
      { title: "Portugal PCC & Birth Apostille Blog", slug: "/blog/portugal-pcc-marriage-certificate-apostille-guide", tag: "Portugal Story" },
    ],
    officialCitations: [
      { label: "Civil Registration System (CRS India)", url: "https://dc.crsorgi.gov.in/" },
      { label: "MEA Personal Document Rules", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-marriage-cert",
    name: "Marriage Certificate",
    shortChipLabel: "Marriage Certificate",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/marriage-certificate-apostille",
    relatedServiceSlug: "/services/marriage-certificate-apostille",
    searchKeywords: ["marriage certificate apostille", "nikahnama attestation", "anand karaj", "spouse visa marriage", "delhi sdm marriage certificate", "church marriage apostille"],
    h1: "Marriage Certificate (Registrar, SDM, Nikahnama, Church) Apostille & Attestation",
    kicker: "Category 2 · Personal & Civil Documents · Spouse & Family Reunion",
    seoTitle: "Marriage Certificate Apostille & Embassy Attestation | FGA",
    metaDescription:
      "Fast MEA Apostille & UAE/Saudi/Italy/Germany Embassy Attestation for Government Registrar Marriage Certificates. Guidance on Nikahnama vs Govt Registration.",
    humanStoryLead:
      "Most couples assume their temple certificate, church wedding booklet, or Qazi Nikahnama is enough for a spouse visa—only to have VFS or the UAE Embassy ask for a Statutory Government Registrar Certificate. Checking this one distinction before booking spouse travel saves couples weeks of separation.",
    issuingAuthorities:
      "Sub-Divisional Magistrate (SDM) / Tehsildar Marriage Registrar under Hindu Marriage Act / Special Marriage Act / State Marriage Registration Acts.",
    hagueRouteSummary: "Notary + Delhi SDM / Home Dept → MEA Hague Apostille (+ Certified/Sworn Translation if regional or Europe-bound).",
    nonHagueRouteSummary: "SDM / Home Dept → MEA Normal → UAE/Qatar/Kuwait Embassy → MOFA.",
    specialRuleNote:
      "Embassies and MEA only accept Statutory Government Registrar Marriage Certificates—standalone unregistered Nikahnama, Gurudwara Anand Karaj, or Temple slips must first be registered with the local Municipal/SDM Registrar.",
    typicalTimeline: "2–3 working days (SDM + MEA) · +4–6 days for Non-Hague Embassies",
    originalVsCopyRule: "Original Government Registrar Marriage Certificate (or dual-passport scanned spouse check alongside).",
    destinationExamples: [
      { country: "UAE & Saudi Family Visa", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM / Home Dept → MEA Normal → UAE / Royal Saudi Embassy → MOFA (NO MEA Apostille)", notes: "Mandatory before spouse residency sponsorship in UAE & Saudi Arabia." },
      { country: "Netherlands & Austria", countrySlug: "/countries/netherlands-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille → Translation if Non-English", notes: "Required for Family Reunion interviews (for Germany, German Mission verification & Sworn Translation apply instead of Indian MEA Apostille)." },
    ],
    requiredSupportingDocs: [
      "Original Statutory Registrar Marriage Certificate",
      "Passport copies of both Husband and Wife (checks surname/maiden name alignment)",
    ],
    commonRejectionPitfalls: [
      "Submitting religious Nikahnama or Temple slip instead of Statutory Govt Marriage Registration Certificate",
      "Wife's maiden surname on Marriage Certificate differing from updated married surname on Passport (handled with Gazette/One-and-Same Affidavit)",
    ],
    steps: [
      { stepNumber: 1, heading: "Registrar Format & Spouse Name Check", detail: "Share the Marriage Certificate and both Passports on WhatsApp—we check Registrar seals and surname alignment." },
      { stepNumber: 2, heading: "Regional Translation (If Non-English)", detail: "Hindi/Punjabi/Marathi/Gujarati registrar certificates translated cleanly to English." },
      { stepNumber: 3, heading: "Delhi SDM / Home Dept + MEA", detail: "Authenticated in 2–3 working days for Hague Apostille or Normal MEA." },
      { stepNumber: 4, heading: "Embassy Stamping & Safe Return", detail: "Submitted to UAE/Qatar/Kuwait mission if applicable and returned by insured courier." },
    ],
    faqs: [
      {
        question: "Can MEA apostille a Qazi Nikahnama or Church Marriage Certificate directly?",
        answer:
          "No—foreign embassies and MEA counters require a Statutory Government Marriage Certificate issued by the local Municipal or SDM Marriage Registrar. Once registered with the Municipality/Tehsil/SDM, we apostille or attest that statutory certificate in 2–3 working days.",
      },
      {
        question: "Do both husband and wife need to visit New Delhi in person for Marriage Certificate Apostille or UAE Embassy Attestation?",
        answer:
          "No physical presence is required. You can send the original government-registered Marriage Certificate along with clear Passport copies of both spouses via doorstep pickup or insured courier to our New Delhi desk.",
      },
      {
        question: "My Marriage Certificate is printed only in Hindi, Marathi, Punjabi, or Tamil—can it still be apostilled?",
        answer:
          "Yes. For regional-language Marriage Certificates without English parallel text, we prepare a certified English translation matching both spouses’ Passports letter-for-letter before completing SDM, MEA Apostille/Normal Attestation, and foreign-language translation if required.",
      },
    ],
    ctaHeadline: "Applying for a Spouse Visa or Family Residency abroad?",
    ctaSubcopy: "Share a photo of your Marriage Certificate and both passports on WhatsApp—we confirm validity in minutes.",
    whatsappPrefill: "Hi, I need a Marriage Certificate apostilled or embassy-attested. Destination country: ",
    relatedLinks: [
      { title: "Full Marriage Certificate Guide", slug: "/services/marriage-certificate-apostille", tag: "Spouse Guide" },
      { title: "Name Change / Maiden Name Affidavit", slug: "/documents/name-change-affidavit-gazette-apostille", tag: "Surname Match" },
    ],
    officialCitations: [
      { label: "MEA Civil Document Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-death-cert",
    name: "Death Certificate",
    shortChipLabel: "Death Certificate",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/death-certificate-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["death certificate apostille", "municipal death certificate", "crs death record attestation", "inheritance death certificate"],
    h1: "Death Certificate Apostille & Embassy Legalization in India",
    kicker: "Category 2 · Personal & Civil Documents · Estate & Consular Claims",
    seoTitle: "Death Certificate Apostille & Attestation India | FGA",
    metaDescription:
      "Priority MEA Apostille & Embassy Attestation for Indian Municipal/CRS Death Certificates for estate settlement, pension claims & Saudi/Gulf benefits.",
    humanStoryLead:
      "No family wants to navigate stamp queues while grieving a loss—especially when overseas banks, employers, or courts ask for an apostilled Death Certificate to release end-of-service dues, insurance, or property succession. Our New Delhi desk handles every bereavement file with quiet priority and utmost care.",
    issuingAuthorities: "Municipal Corporation / Gram Panchayat Registrar / CRS Portal under RBD Act.",
    hagueRouteSummary: "Notary + Delhi SDM (or Home Dept) → MEA Hague Apostille (+ Certified Translation if required abroad).",
    nonHagueRouteSummary: "SDM / Home Dept → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–3 working days (Priority Bereavement Handling)",
    originalVsCopyRule: "Original Registrar-issued Death Certificate (CRS QR format preferred).",
    destinationExamples: [
      { country: "Saudi Arabia", countrySlug: "/services/saudi-arabia-death-claim", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → Certified Arabic Translation → MEA Normal → Royal Saudi Embassy → Saudi MOFA", notes: "Paired with Legal Heir (Warisa), Wakala POA & Bank Account Details for death compensation (NO MEA Apostille)." },
      { country: "UK, USA & Canada", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille", notes: "Used for probate, bank account closure, and life insurance settlement." },
    ],
    requiredSupportingDocs: [
      "Original Registrar Death Certificate",
      "Deceased's Passport copy (if available) & Next-of-Kin ID",
    ],
    commonRejectionPitfalls: [
      "Hospital 'Cause of Death' slip mistaken for Statutory Municipal Registrar Death Certificate",
      "Regional-language death certificate submitted without notarized English translation",
    ],
    steps: [
      { stepNumber: 1, heading: "Compassionate Document Check", detail: "Share a scan on WhatsApp—we check whether the Municipal CRS extract is ready and advise on paired Heirship docs." },
      { stepNumber: 2, heading: "Translation & SDM Authentication", detail: "Handled discreetly in New Delhi without requiring family travel." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Prioritized at MEA New Delhi." },
      { stepNumber: 4, heading: "Insured Delivery", detail: "Dispatched swiftly with clear PDF scan copies." },
    ],
    faqs: [
      {
        question: "Is a hospital discharge death summary accepted by MEA instead of a Municipal Death Certificate?",
        answer:
          "No—foreign embassies and MEA only legalize the Statutory Death Certificate issued by the local Municipal Corporation, Gram Panchayat, or CRS Registrar.",
      },
      {
        question: "Can a digital QR-coded Municipal Death Certificate printout be apostilled by MEA India?",
        answer:
          "Yes. Digitally issued CRS (Civil Registration System) Municipal Death Certificates bearing an official verifiable QR code and Registrar seal are accepted smoothly for Delhi SDM + MEA Apostille or Gulf Embassy legalization.",
      },
      {
        question: "What additional documents are usually apostilled with a Death Certificate for overseas bank or insurance claims?",
        answer:
          "Foreign banks, pension boards, and insurers typically request the apostilled Death Certificate alongside a Legal Heir Certificate (LHC) / Succession Certificate, Relationship Affidavit, and claimants’ certified Passport copies.",
      },
    ],
    ctaHeadline: "Need urgent assistance legalizing a Death Certificate for insurance, probate, or Gulf settlement?",
    ctaSubcopy: "Message us privately on WhatsApp—we handle bereavement files with priority sensitivity.",
    whatsappPrefill: "Hi, I need priority assistance to apostille/attest a Death Certificate for: ",
    relatedLinks: [
      { title: "Indian Death Certificate (Claims File)", slug: "/documents/indian-death-certificate-apostille", tag: "Claims Guide" },
      { title: "Saudi Death Claim & Wakala Desk", slug: "/services/saudi-arabia-death-claim", tag: "Saudi Compensation" },
    ],
    officialCitations: [
      { label: "CRS Government Birth & Death Portal", url: "https://dc.crsorgi.gov.in/" },
    ],
  },
  {
    id: "per-pcc-rpo",
    name: "Police Clearance Certificate (PCC) - Passport Office (RPO)",
    shortChipLabel: "PCC (Passport/RPO)",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/pcc-passport-office-rpo-apostille",
    relatedServiceSlug: "/services/pcc-apostille",
    searchKeywords: ["rpo pcc apostille", "passport office pcc", "psk pcc attestation", "portugal pcc", "israel pcc", "italy pcc"],
    h1: "Passport Office (RPO / PSK) Police Clearance Certificate (PCC) Apostille",
    kicker: "Category 2 · Personal & Civil Documents · Mandatory Validity Window",
    seoTitle: "RPO Passport Office PCC Apostille & Attestation India | FGA",
    metaDescription:
      "Fast 2–3 Day MEA Apostille for Passport Seva Kendra (RPO / PSK) Police Clearance Certificates for Portugal, Italy, Israel, Germany, Saudi, UAE & Schengen visas.",
    humanStoryLead:
      "Every RPO Police Clearance Certificate comes with a quiet ticking clock: most European, Schengen, and Middle Eastern embassies reject a PCC once 3 to 6 months pass from its issue date. Worse still, we often see applicants submit a local district Thana certificate when their embassy strictly accepts only a Passport Seva Kendra (RPO) PCC—getting that distinction right saves weeks of waiting for another police appointment.",
    issuingAuthorities: "Regional Passport Office (RPO) / Passport Seva Kendra (PSK), Ministry of External Affairs (India).",
    hagueRouteSummary: "Passport Officer Seal Check → Delhi SDM / Direct MEA Counter Rules → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "RPO PCC → MEA Normal Attestation → Foreign Embassy Legalization (where requested, e.g., Kuwait/Saudi/UAE).",
    specialRuleNote:
      "Because PCC validity expires within 3–6 months (90 days strictly for Portugal, Romania, Israel, and Czechia), do not delay once your PSK delivers the printed certificate.",
    typicalTimeline: "1–3 working days (Urgent Fast-Track Priority)",
    originalVsCopyRule: "Original stamped Passport Office PCC sheet with RPO Officer signature & red/blue seal.",
    destinationExamples: [
      { country: "Portugal & Italy", countrySlug: "/countries/portugal-attestation", treatyType: "Hague Apostille", pathwaySummary: "Direct / SDM → MEA Apostille (Within 90-Day Validity)", notes: "Strictly requires RPO PCC for D7, Job Seeker & Work visas." },
      { country: "Israel & Romania", countrySlug: "/visa-checklist/israel-work-visa", treatyType: "Hague Apostille", pathwaySummary: "Fast-Track MEA Apostille", notes: "Mandatory alongside Medical Fitness certificate." },
    ],
    requiredSupportingDocs: [
      "Original RPO / PSK Police Clearance Certificate",
      "Applicant Passport first & last page copy",
    ],
    commonRejectionPitfalls: [
      "PCC older than 3–6 months by the time the VFS appointment arrives",
      "Laminated RPO PCC sheet",
    ],
    steps: [
      { stepNumber: 1, heading: "Issue Date & RPO Seal Check", detail: "Send a WhatsApp photo immediately after collecting from PSK/Post Office—we verify seal clarity and remaining validity window." },
      { stepNumber: 2, heading: "Fast Pre-Authentication", detail: "Prepared cleanly without adding unnecessary delays." },
      { stepNumber: 3, heading: "Priority MEA Apostille / Embassy Seal", detail: "Completed swiftly in New Delhi with sticker photo confirmation." },
      { stepNumber: 4, heading: "Express Return Courier", detail: "Dispatched immediately to beat your VFS deadline." },
    ],
    faqs: [
      {
        question: "Why does MEA Apostille on an RPO PCC need SDM or direct verification?",
        answer:
          "Depending on current MEA Home/General Attestation counter protocol for the specific RPO officer's signature specimen, either direct MEA or Delhi SDM routing applies—our Delhi team routes it via the fastest verified channel so you get it back within 1–3 working days.",
      },
      {
        question: "How long is an apostilled RPO Police Clearance Certificate valid for Europe, Portugal, or Gulf visas?",
        answer:
          "Although the MEA Apostille sticker never expires, foreign immigration offices (Portugal AIMA, Italy, Spain, Poland, UAE, Saudi, Canada) almost universally enforce a strict 3-to-6 month validity window from the PCC issue date—so apostille it immediately after receiving it from PSK.",
      },
      {
        question: "Can I get MEA Apostille on an RPO PCC without visiting New Delhi, even if it was issued in Mumbai, Kerala, or Bengaluru?",
        answer:
          "Yes. Regional Passport Office (RPO) PCCs issued anywhere across India can be processed at our New Delhi desk via MEA Apostille in 2–3 working days with pan-India doorstep pickup and return.",
      },
    ],
    ctaHeadline: "Just collected your PSK / RPO Police Clearance Certificate?",
    ctaSubcopy: "Beat the 90-day PCC validity clock—send a photo on WhatsApp for urgent 1–3 day Apostille.",
    whatsappPrefill: "Hi, I just received my Passport Office (RPO) PCC and need urgent Apostille/Attestation for: ",
    relatedLinks: [
      { title: "Full PCC Apostille Guide", slug: "/services/pcc-apostille", tag: "All PCC Types" },
      { title: "State Police / SP PCC Guide", slug: "/documents/pcc-state-police-sp-office-apostille", tag: "State Police PCC" },
    ],
    officialCitations: [
      { label: "Passport Seva PCC Official Portal", url: "https://www.passportindia.gov.in/" },
    ],
  },
  {
    id: "per-pcc-state-police",
    name: "Police Clearance Certificate (PCC) - State Police / SP Office",
    shortChipLabel: "PCC (State / SP)",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/pcc-state-police-sp-office-apostille",
    relatedServiceSlug: "/services/pcc-apostille",
    searchKeywords: ["sp office pcc apostille", "state police clearance certificate", "commissioner police pcc", "cctns pcc apostille", "digital sp pcc"],
    h1: "State Police / SP Office / Commissioner PCC Apostille & Attestation",
    kicker: "Category 2 · Personal & Civil Documents · State / District Police PCC",
    seoTitle: "State Police & SP Office PCC Apostille India | FGA",
    metaDescription:
      "Apostille & Attestation for State Police, SP Office, and CCTNS/Commissioner Police Clearance Certificates in India. Check embassy acceptance vs RPO PCC.",
    humanStoryLead:
      "When passport slots take weeks or you already reside abroad and family fetches a local Superintendent of Police (SP) or Commissionerate CCTNS Police Clearance, one question matters immediately: will your target embassy accept a State Police PCC, or will they ask for a Ministry of External Affairs RPO PCC? Checking that upfront prevents paying twice.",
    issuingAuthorities: "District Superintendent of Police (SP), Commissioner of Police Citizen Portal (e.g., Delhi Police, Maharashtra, Kerala e-Thana, Punjab Sewa/Saanjh).",
    hagueRouteSummary: "Notary + Delhi SDM (or State Home Dept) → MEA Hague Apostille.",
    nonHagueRouteSummary: "State Home Dept / SDM → MEA Normal → Embassy Legalization.",
    specialRuleNote:
      "Digital QR-only CCTNS/State Police PDFs often lack a wet gazetted signature unless counter-verified; also, Portugal, Kuwait, and Saudi work visas typically require RPO Passport Office PCC rather than local district SP PCC.",
    typicalTimeline: "2–4 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original stamped SP/Commissioner PCC carrying readable signatory designation & round police seal.",
    destinationExamples: [
      { country: "USA, Canada & Australia", countrySlug: "/countries/canada-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille", notes: "Accepted for employer background or secondary police checks alongside RPO." },
      { country: "Schengen & Work Permits", countrySlug: "/services/pcc-apostille", treatyType: "Hague Apostille", pathwaySummary: "Confirm RPO vs State Police first → SDM/Home + MEA", notes: "Verify embassy wording before couriering." },
    ],
    requiredSupportingDocs: [
      "Original State / SP / Commissioner PCC",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Unsigned automated portal download lacking physical Gazetted Police Officer / DSP seal",
      "Using local Thana certificate where Embassy checklist explicitly stipulates 'Passport Seva Kendra (RPO) PCC'",
    ],
    steps: [
      { stepNumber: 1, heading: "State Police Seal & Acceptance Audit", detail: "Send a WhatsApp scan—we confirm if the embassy accepts State Police PCC and if the gazetted signature is valid for MEA." },
      { stepNumber: 2, heading: "Notary & SDM / Home Department", detail: "Processed smoothly at our New Delhi counter." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Seal", detail: "QR sticker or consular seal applied." },
      { stepNumber: 4, heading: "Tracked Courier Delivery", detail: "Returned safely within your 90-day validity window." },
    ],
    faqs: [
      {
        question: "My SP / Commissioner Police PCC is downloaded digitally with a QR code—can it be apostilled?",
        answer:
          "Many digital police clearances from State citizen portals can be processed via Notary + SDM or State Home Department depending on signature/QR verification rules. Send the PDF on WhatsApp so we check its exact verification line before you proceed.",
      },
      {
        question: "Why do European embassies prefer Passport Seva (RPO) PCC over local SP Office / Commissioner Police PCC?",
        answer:
          "RPO PCCs follow a uniform national Passport Seva format that MEA New Delhi recognizes directly, whereas local State Police / SP Office PCCs often require Home Department verification and are frequently rejected by Portugal, Italy, and Schengen VFS counters.",
      },
      {
        question: "If my destination specifically requested a local State Police PCC, how long does attestation take?",
        answer:
          "Depending on whether your receiving office accepts Delhi SDM + MEA or requires issuing-state Home Department authentication first, processing ranges from 3–5 working days (SDM route) up to 2–4 weeks (State Home Dept route).",
      },
    ],
    ctaHeadline: "Hold a District SP or Commissionerate Police Clearance and unsure if it works abroad?",
    ctaSubcopy: "Share the PDF/photo on WhatsApp—we check officer seal acceptability and validity right away.",
    whatsappPrefill: "Hi, I have a State Police / SP Office PCC and want to confirm Apostille & Embassy acceptance for: ",
    relatedLinks: [
      { title: "Passport Office (RPO) PCC", slug: "/documents/pcc-passport-office-rpo-apostille", tag: "RPO PCC" },
      { title: "Fingerprint Card (RCMP / FBI)", slug: "/documents/fingerprint-card-police-verified-apostille", tag: "FBI / RCMP" },
    ],
    officialCitations: [
      { label: "MEA Attestation Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-single-status",
    name: "Unmarried / Single Status Affidavit",
    shortChipLabel: "Single Status",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/single-status-unmarried-certificate-apostille",
    relatedServiceSlug: "/services/single-status-certificate-apostille",
    searchKeywords: ["single status certificate apostille", "bachelorhood certificate", "unmarried affidavit", "cenomar india", "marriage abroad india"],
    h1: "Unmarried / Single Status Affidavit (Bachelorhood Certificate) Apostille",
    kicker: "Category 2 · Personal & Civil Documents · Civil Marriage Overseas",
    seoTitle: "Single Status & Unmarried Certificate Apostille India | FGA",
    metaDescription:
      "Step-by-step drafting, Notary, SDM & MEA Apostille for Indian Single Status / Unmarried Affidavits (Bachelorhood / Nulla Osta proof) for marriage abroad.",
    humanStoryLead:
      "India does not have a single national civil registry issuing a 'Certificate of No Impediment (CENOMAR)' like some other countries—so when a civil registry in Germany, Spain, France, Italy, UAE, or Thailand asks to prove you have never been married, Indians prove it through a tightly structured Single Status Affidavit countersigned by the SDM and apostilled by the MEA.",
    issuingAuthorities: "Sworn Affidavit by Applicant (or Parents) executed on Non-Judicial Stamp Paper → Notary Public → Sub-Divisional Magistrate (SDM).",
    hagueRouteSummary: "Drafting on Stamp Paper → Oath/Notary → SDM Counter-Verification → MEA Hague Apostille (+ Certified Translation).",
    nonHagueRouteSummary: "Notary + SDM → MEA Normal → Destination Embassy / Consular Nulla Osta / Legalization.",
    specialRuleNote:
      "Foreign marriage registrars typically insist that Single Status Affidavits be strictly less than 3 months old at the date of wedding registration abroad.",
    typicalTimeline: "2–3 working days (Delhi SDM + MEA) · Embassy adds 3–6 working days",
    originalVsCopyRule: "Original executed Stamp Paper Affidavit bearing SDM stamp + clear seal margins.",
    destinationExamples: [
      { country: "Spain, Italy, Austria & Philippines", countrySlug: "/countries/italy-attestation", treatyType: "Hague Apostille", pathwaySummary: "Stamp Paper + Notary + SDM → MEA Apostille → Sworn Translation", notes: "Accepted by foreign civil registries / Comune alongside Birth Certificate (Philippines accepts Hague Apostille since May 2019; for Germany Standesamt, German Mission/Standesamt Amtshilfe verification applies instead of Indian MEA Apostille)." },
      { country: "UAE, Qatar & Thailand", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA Normal → Foreign Embassy", notes: "Required for non-Muslim civil wedding filings or embassy NOC (Thailand requires Embassy legalization until Hague Apostille enters into force on Feb 28, 2027)." },
    ],
    requiredSupportingDocs: [
      "Applicant Passport & Aadhaar copy",
      "Executed Non-Judicial Stamp Paper Single Status Affidavit (we provide country-accepted text draft)",
      "Divorce Decree or Spouse Death Certificate (if previously married)",
    ],
    commonRejectionPitfalls: [
      "Using vague wording missing exact passport number, parents' names, and permanent residential address",
      "Submitting an expired Single Status affidavit older than 90 days",
    ],
    steps: [
      { stepNumber: 1, heading: "Country-Exact Wording Draft", detail: "We share exact Single Status wording tailored to your foreign municipality (e.g., German Standesamt, UAE Courts, Thailand)." },
      { stepNumber: 2, heading: "Stamp Paper & Notary Public Execution", detail: "Affidavit executed on valid Indian Non-Judicial Stamp Paper." },
      { stepNumber: 3, heading: "SDM Countersign + MEA Apostille", detail: "Verified by SDM and stamped by MEA New Delhi within 2–3 working days." },
      { stepNumber: 4, heading: "Sworn Translation & Express Return", detail: "Translated into local language if needed and delivered tracked." },
    ],
    faqs: [
      {
        question: "What if I am already abroad and need an Indian Single Status Certificate apostilled?",
        answer:
          "Depending on the country of marriage, either a parents'-backed affidavit executed in India or an Indian Embassy-attested declaration route applies. Message us your destination city on WhatsApp so we explain which form that registry accepts.",
      },
      {
        question: "How long is an Indian Single Status / Bachelorhood Certificate valid for marriage registration abroad?",
        answer:
          "Most European municipalities (Italy, France, Germany, Spain, Portugal, Netherlands) and UAE/Gulf Sharia or Civil Courts accept a Single Status Affidavit only if it is less than 3 to 6 months old on the wedding registration date.",
      },
      {
        question: "What proof is needed in India to get a Single Status / Unmarried Affidavit attested by SDM and MEA?",
        answer:
          "You need a properly drafted Single Status Affidavit on Indian non-judicial stamp paper declaring your unmarried/divorced/widowed status, supported by Passport copy, Aadhaar/address proof, and (if previously married) a certified Divorce Decree or Spouse Death Certificate.",
      },
    ],
    ctaHeadline: "Getting married abroad and asked for a CENOMAR / Single Status Certificate?",
    ctaSubcopy: "Chat with us on WhatsApp—we share the exact country-compliant draft and complete SDM + MEA Apostille.",
    whatsappPrefill: "Hi, I need a Single Status / Unmarried Certificate Affidavit apostilled for marriage in: ",
    relatedLinks: [
      { title: "Full Single Status Guide", slug: "/services/single-status-certificate-apostille", tag: "Pillar Guide" },
      { title: "Birth Certificate Apostille", slug: "/documents/birth-certificate-apostille", tag: "Paired Doc" },
    ],
    officialCitations: [
      { label: "MEA Civil Document Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-name-change",
    name: "Name Change Affidavit / Gazette Notification",
    shortChipLabel: "Name Change / Gazette",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/name-change-affidavit-gazette-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["gazette notification apostille", "one and same person affidavit", "name change certificate", "surname mismatch apostille"],
    h1: "Name Change Affidavit & Gazette of India Notification Apostille",
    kicker: "Category 2 · Personal & Civil Documents · Name Spelling & Gazette Proof",
    seoTitle: "Name Change Affidavit & Gazette Notification Apostille | FGA",
    metaDescription:
      "Notary, SDM & MEA Apostille for Official Gazette of India Name Change Notifications and One-and-the-Same Person Affidavits for passports & degrees.",
    humanStoryLead:
      "A single missing middle name, an initial like 'S. Nair' on a 2012 degree versus 'Suresh Nair' on a 2025 passport, or a maiden surname change after marriage causes endless visa holds. Properly authenticating your Gazette of India Notification—or an SDM + MEA One-and-the-Same Person Affidavit—bridges every record cleanly.",
    issuingAuthorities: "Department of Publication (Gazette of India, Civil Lines Delhi) or Sworn Affidavit before Notary + SDM.",
    hagueRouteSummary: "Gazette Printout / Sworn Affidavit → Notary + Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "Notary + SDM → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Signed One-and-Same Affidavit on stamp paper OR Gazetted e-Gazette printout with notarized declaration.",
    destinationExamples: [
      { country: "USA, UK & Europe", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "Notary + SDM → MEA Apostille", notes: "Links old academic/birth names to current passport identity." },
      { country: "UAE & Gulf", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → Embassy", notes: "Accepted by immigration desks to clear name-variation objections." },
    ],
    requiredSupportingDocs: [
      "Gazette of India Notification (or One-and-Same Name Affidavit)",
      "Copy of Passport & certificate carrying old/variant name",
    ],
    commonRejectionPitfalls: [
      "Sending just a newspaper clipping without the official Gazette notification or SDM affidavit",
    ],
    steps: [
      { stepNumber: 1, heading: "Mismatch Check (Affidavit vs. Gazette)", detail: "Send scans of both mismatched documents—we advise whether SDM One-and-Same Affidavit suffices or Gazette is needed." },
      { stepNumber: 2, heading: "Drafting / Gazette Preparation", detail: "Prepared with exact roll number, serial number, and passport numbers referenced." },
      { stepNumber: 3, heading: "SDM & MEA Apostille", detail: "Legalized together with your certificates in New Delhi." },
      { stepNumber: 4, heading: "Tracked Courier Return", detail: "Delivered with scanned proof ready for visa upload." },
    ],
    faqs: [
      {
        question: "Can an online Gazette of India (egazette.gov.in) PDF download be apostilled?",
        answer:
          "Yes—with a supporting notarized identity declaration and SDM verification linking the Gazette entry to your Passport copy, MEA apostilles Gazette name-change packets smoothly.",
      },
      {
        question: "When do I need a Gazette Notification vs. a simple One and Same Person Affidavit for Apostille?",
        answer:
          "If you legally changed your entire name or surname after marriage, a Government of India Gazette Notification is strongest. For minor spelling variations (such as middle initials or ‘Mohd.’ vs. ‘Mohammed’) between old degrees and your Passport, an apostilled One and Same Person Affidavit usually resolves the issue in 2–3 days.",
      },
      {
        question: "Do I need to attach newspaper clippings when submitting my Gazette of India PDF for MEA Apostille?",
        answer:
          "No. Once the name change is published in the official Gazette of India (egazette.gov.in), the complete downloaded Gazette notification pages showing the header, date, and your exact entry are notarized and submitted to Delhi SDM + MEA without needing old newspaper cuttings.",
      },
    ],
    ctaHeadline: "Stuck with a name mismatch between your Degree/Birth Certificate and Passport?",
    ctaSubcopy: "Send photos of both documents on WhatsApp—we tell you cleanly if an SDM One-and-Same Affidavit solves it.",
    whatsappPrefill: "Hi, I have a name mismatch / Gazette Notification and need Apostille assistance for: ",
    relatedLinks: [
      { title: "Personal Document Attestation", slug: "/personal-document-attestation", tag: "Civil Docs" },
      { title: "Degree Certificate Apostille", slug: "/documents/degree-certificate-apostille", tag: "Name Sync" },
    ],
    officialCitations: [
      { label: "e-Gazette of India", url: "https://egazette.gov.in/" },
    ],
  },
  {
    id: "per-divorce-decree",
    name: "Divorce Decree (Court Order)",
    shortChipLabel: "Divorce Decree",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/divorce-decree-court-order-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["divorce decree apostille", "family court divorce attestation", "certified copy divorce order", "remarriage abroad divorce"],
    h1: "Divorce Decree (Family Court Order) Apostille & Attestation",
    kicker: "Category 2 · Personal & Civil Documents · Remarriage & Legal Status",
    seoTitle: "Divorce Decree Court Order Apostille India | FGA",
    metaDescription:
      "Fast MEA Apostille & Embassy Attestation for Certified Indian Family Court Divorce Decrees for remarriage abroad, child custody, and immigration.",
    humanStoryLead:
      "Moving forward with a remarriage abroad or finalizing child custody visas requires presenting your Family Court Divorce Decree to foreign civil registrars. The single most common mistake people make? Bringing a lawyer's plain photocopy instead of the Court Registry's Certified True Copy bearing original Court Examiner/Registrar wet stamps.",
    issuingAuthorities: "District / Family Court Registry (Certified True Copy under Section 76 Indian Evidence Act).",
    hagueRouteSummary: "Certified Court Decree → Notary + Delhi SDM (or Registrar of High Court / State Home) → MEA Hague Apostille.",
    nonHagueRouteSummary: "Certified Court Order → SDM / Home Dept → MEA Normal → Destination Embassy.",
    specialRuleNote:
      "Ensure both the 'Judgment' and final 'Decree Sheet' (with 'Certified to be True Copy' red/blue Court seal) are attached; foreign courts often require proof the appeal period lapsed (Decree Absolute).",
    typicalTimeline: "2–4 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original Court-Certified True Copy issued by Family/District Court Copying Agency.",
    destinationExamples: [
      { country: "UK, USA & Netherlands", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "Certified Copy → SDM → MEA Apostille → Translation", notes: "Paired with Single Status Affidavit for remarriage (for Germany, German Mission verification applies instead of Indian MEA Apostille)." },
      { country: "UAE & GCC", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA Normal → UAE Embassy → MOFA", notes: "Required for custody sponsorship or marital status updates." },
    ],
    requiredSupportingDocs: [
      "Original Certified True Copy of Divorce Decree + Judgment",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Plain photocopy or e-Courts PDF printout without physical Court Copying Agency stamp",
      "Missing Court seal on multi-page bound decree pages",
    ],
    steps: [
      { stepNumber: 1, heading: "Court Seal & Appeal Finality Check", detail: "Send a confidential photo of every page—we check if the Court Certified Copy stamp is complete." },
      { stepNumber: 2, heading: "Confidential Pre-Authentication", detail: "Stitched neatly and verified via Notary + SDM New Delhi." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Legalized for Hague or Embassy submission." },
      { stepNumber: 4, heading: "Private Tracked Dispatch", detail: "Delivered discreetly with zero third-party exposure." },
    ],
    faqs: [
      {
        question: "Can an e-Courts website download of my Divorce Judgment be apostilled?",
        answer:
          "No—MEA strictly requires the physical 'Certified to be True Copy' issued and stamped by the Court's Copying Agency on every page, complete with the Decree Sheet.",
      },
      {
        question: "What is the difference between a Divorce Judgment and a Certified Decree Sheet for MEA Apostille?",
        answer:
          "MEA and foreign marriage registries strictly require the **Certified True Copy** of the Final Divorce Decree bearing the Family Court’s red/blue certified-copy rubber stamp, court fee label, and Superintendent/Registrar signature—plain e-Courts internet printouts without court certification are rejected.",
      },
      {
        question: "If my Indian Divorce Decree is required to remarry in Europe or the UAE, what else must accompany it?",
        answer:
          "Foreign civil registries typically ask for the apostilled/embassy-attested Certified Divorce Decree alongside a fresh Single Status Affidavit (mentioning your divorced status) and a certified translation into Italian, German, French, Spanish, or Arabic.",
      },
    ],
    ctaHeadline: "Remarrying abroad or updating family status with an Indian Divorce Decree?",
    ctaSubcopy: "Share a confidential scan on WhatsApp—we check Court Copying seals before you courier originals.",
    whatsappPrefill: "Hi, I need a Certified Family Court Divorce Decree apostilled or attested for: ",
    relatedLinks: [
      { title: "Single Status Affidavit", slug: "/documents/single-status-unmarried-certificate-apostille", tag: "Remarriage" },
      { title: "Personal Document Attestation", slug: "/personal-document-attestation", tag: "Civil Docs" },
    ],
    officialCitations: [
      { label: "MEA Legalization Rules", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-adoption-deed",
    name: "Adoption Deed / Adoption Order",
    shortChipLabel: "Adoption Order",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/adoption-deed-order-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["adoption deed apostille", "cara adoption order", "court adoption attestation", "hague adoption apostille"],
    h1: "Adoption Deed & Court Adoption Order Apostille & Legalization",
    kicker: "Category 2 · Personal & Civil Documents · CARA & Inter-Country Adoption",
    seoTitle: "Adoption Deed & Court Order Apostille India | FGA",
    metaDescription:
      "Accurate MEA Apostille & Embassy Legalization for Registered Adoption Deeds, Court Adoption Orders & CARA No-Objection documents for overseas child visas.",
    humanStoryLead:
      "When bringing an adopted child home to live abroad, immigration officers scrutinize the entire legal trail—from CARA compliance or Hindu Adoption & Maintenance Act (HAMA) Sub-Registrar registration to the District Magistrate / Court order and updated Birth Certificate. Getting the sequence right protects your family's timeline.",
    issuingAuthorities: "District Magistrate / Family Court Order, Sub-Registrar (Registered Deed), or CARA Conformity Certificate.",
    hagueRouteSummary: "Certified Court Order / Registered Deed → Notary + SDM / Home Dept → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM / State Home → MEA Normal → Destination Embassy.",
    specialRuleNote:
      "Inter-country Hague adoptions also require CARA Article 23 Conformity Certificate rules; non-CARA HAMA adoptions should first verify destination embassy acceptance for dependent visas.",
    typicalTimeline: "2–4 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original Court-Certified Adoption Order / Sub-Registrar Registered Adoption Deed required.",
    destinationExamples: [
      { country: "USA, UK & Europe", countrySlug: "/countries/usa-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM / Home → MEA Apostille", notes: "Paired with amended municipal Birth Certificate." },
      { country: "UAE & GCC", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → Embassy → MOFA", notes: "Required for dependent child visa residency." },
    ],
    requiredSupportingDocs: [
      "Original Certified Court Adoption Order or Registered Deed",
      "Child's amended Birth Certificate & Passport copies",
    ],
    commonRejectionPitfalls: [
      "Unregistered private stamp-paper adoption letter without Sub-Registrar registration or Court Order",
    ],
    steps: [
      { stepNumber: 1, heading: "Deed / Court Order Verification", detail: "Share scans privately on WhatsApp so we check Sub-Registrar / DM / Court endorsement." },
      { stepNumber: 2, heading: "Pre-Authentication & Binding", detail: "Prepared securely with SDM or Home Dept verification." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Legalization", detail: "Official QR sticker or Embassy seals applied." },
      { stepNumber: 4, heading: "Tracked Return", detail: "Returned safely in hard archival sleeves." },
    ],
    faqs: [
      {
        question: "Can an unregistered stamp-paper adoption agreement be apostilled by MEA?",
        answer:
          "No—an Adoption Deed must be duly registered at the Sub-Registrar Office or supported by a formal Court/District Magistrate Adoption Order to pass MEA and Embassy scrutiny.",
      },
      {
        question: "Is a CARA No Objection Certificate (NOC) required alongside an Adoption Order for foreign immigration?",
        answer:
          "For inter-country adoptions and Hague Adoption Convention countries (USA, UK, Europe, Australia, Canada), foreign embassies typically require the Registered Adoption Deed / Family Court Order AND CARA compliance/NOC documents properly apostilled.",
      },
      {
        question: "Does a registered Hindu Adoption Deed (HAMA) need SDM + MEA Apostille or Embassy Legalization?",
        answer:
          "The original Sub-Registrar stamped Adoption Deed (or Certified Court Adoption Order) goes through Notary + Delhi SDM / State Home Dept + MEA Hague Apostille (for Hague countries) or MEA Normal + Foreign Embassy legalization (for UAE, Saudi, Qatar, Kuwait).",
      },
    ],
    ctaHeadline: "Preparing an adopted child's visa or inter-country legal dossier?",
    ctaSubcopy: "Send scans discreetly on WhatsApp—we guide you on pairing the Court Order and Birth Certificate.",
    whatsappPrefill: "Hi, I need an Adoption Order / Registered Adoption Deed apostilled or attested for: ",
    relatedLinks: [
      { title: "Birth Certificate Apostille", slug: "/documents/birth-certificate-apostille", tag: "Child Birth" },
      { title: "Personal Document Attestation", slug: "/personal-document-attestation", tag: "Civil Docs" },
    ],
    officialCitations: [
      { label: "CARA Official Portal (India)", url: "https://cara.wcd.gov.in/" },
    ],
  },
  {
    id: "per-medical-fitness",
    name: "Medical Fitness Certificate",
    shortChipLabel: "Medical Fitness",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/medical-fitness-certificate-apostille",
    relatedServiceSlug: "/services/experience-medical-certificate-apostille",
    searchKeywords: ["medical fitness apostille", "doctor fitness certificate attestation", "israel medical certificate", "russia medical hiv", "work visa medical"],
    h1: "Medical Fitness Certificate Apostille & Embassy Attestation",
    kicker: "Category 2 · Personal & Civil Documents · Pre-Departure Health Proof",
    seoTitle: "Medical Fitness Certificate Apostille & Attestation | FGA",
    metaDescription:
      "Fast 2–3 Day MEA Apostille for Indian Medical Fitness Certificates (Israel work visa, Europe, Russia MBBS, Maritime & Gulf). Doctor MCI/NMC seal check included.",
    humanStoryLead:
      "Workers departing for Israel, Romania, Poland, or Russian universities often get held back by one tiny detail on their Medical Fitness Certificate: the clinic signed it, but forgot the Doctor's Registration Number (NMC/SMC), clinic seal, or accompanying negative lab report reference. Checking that stamp first saves an emergency revisit to the doctor.",
    issuingAuthorities: "Registered MBBS Physician (NMC/State Medical Council Reg No.), Government Civil Surgeon / District Hospital, or Embassy-approved GAMCA clinics (for Gulf).",
    hagueRouteSummary: "Doctor Wet Sign + Reg No. → Notary + Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "Registered Medical Officer / Civil Surgeon + SDM → MEA Normal → Foreign Embassy.",
    specialRuleNote:
      "Note for Gulf countries (UAE, Saudi, Qatar, Kuwait, Oman): Medical fitness is processed digitally via GAMCA/Wafid approved centers rather than ordinary private doctor notes, unless an embassy specifically instructs physical legalization.",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original Doctor-signed Medical Fitness Certificate on clinic/hospital letterhead with Doctor Reg. No. & rubber seal.",
    destinationExamples: [
      { country: "Israel & Europe Work Visas", countrySlug: "/visa-checklist/israel-work-visa", treatyType: "Hague Apostille", pathwaySummary: "Doctor Reg No. + Notary + SDM → MEA Apostille", notes: "Strictly paired with RPO PCC within a tight validity window." },
      { country: "Russia / CIS MBBS", countrySlug: "/countries/russia-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille", notes: "Frequently requires HIV-negative & general fitness endorsement." },
    ],
    requiredSupportingDocs: [
      "Original signed & sealed Medical Fitness Certificate",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Missing Doctor's State Medical Council / NMC Registration Number below signature",
      "Expired fitness letter older than 30–90 days",
    ],
    steps: [
      { stepNumber: 1, heading: "Doctor Seal & Reg. No. Pre-Check", detail: "Send a WhatsApp photo right after getting it from the clinic so we verify all MEA-mandatory doctor credentials." },
      { stepNumber: 2, heading: "Priority Notary & Delhi SDM", detail: "Processed on urgent turnaround." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Stickered at MEA New Delhi." },
      { stepNumber: 4, heading: "Express Dispatch", detail: "Returned immediately—can combine with your PCC in one packet." },
    ],
    faqs: [
      {
        question: "Can I get a private MBBS doctor's Medical Fitness Certificate apostilled, or must it be a Govt Hospital?",
        answer:
          "Unless your destination visa specifically asks for a Government Civil Surgeon / Chief Medical Officer stamp, private MBBS doctors with a valid NMC/State Medical Council Registration Number and printed clinic stamp are accepted via Notary + SDM + MEA Apostille.",
      },
      {
        question: "Does a Medical Fitness Certificate for Saudi Arabia, UAE, or Kuwait use GAMCA/Wafid instead of MEA Apostille?",
        answer:
          "For GCC employment visas (Saudi Arabia, UAE, Qatar, Kuwait, Oman, Bahrain), mandatory pre-departure medical exams must be done through Wafid (formerly GAMCA) approved clinics. Standard MEA Apostille on a doctor’s Medical Fitness Certificate is mainly used for European student/work visas, merchant navy, and non-Gulf immigration.",
      },
      {
        question: "What details must appear on a Medical Fitness Certificate so Notary and MEA do not reject it?",
        answer:
          "It must be printed on official hospital or clinic letterhead, clearly show the applicant’s full name and Passport number, declare fitness for travel/employment, and carry the MBBS/MD doctor’s wet signature, clinic stamp, and valid State Medical Council / NMC registration number.",
      },
    ],
    ctaHeadline: "Need a Medical Fitness Certificate apostilled fast with your PCC?",
    ctaSubcopy: "Snap a photo of your clinic certificate on WhatsApp—we check the Doctor Registration No. instantly.",
    whatsappPrefill: "Hi, I need a Medical Fitness Certificate apostilled/attested. Country: ",
    relatedLinks: [
      { title: "Medical & Experience Pillar Guide", slug: "/services/experience-medical-certificate-apostille", tag: "Bundle Guide" },
      { title: "RPO PCC Apostille", slug: "/documents/pcc-passport-office-rpo-apostille", tag: "Paired Doc" },
    ],
    officialCitations: [
      { label: "MEA Attestation Rules", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-experience-letter",
    name: "Experience / Employment Certificate",
    shortChipLabel: "Experience Letter",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/experience-employment-certificate-apostille",
    relatedServiceSlug: "/services/experience-medical-certificate-apostille",
    searchKeywords: ["experience certificate apostille", "employment letter attestation", "relieving letter apostille", "hospital experience letter"],
    h1: "Experience & Employment Certificate Apostille & Attestation",
    kicker: "Category 2 · Personal & Civil Documents · Career & Skilled Work Visas",
    seoTitle: "Experience Certificate Apostille & Attestation India | FGA",
    metaDescription:
      "Fast MEA Apostille & Embassy Attestation for Indian Work Experience, Employment & Relieving Letters on Company Letterhead for work visas & DataFlow.",
    humanStoryLead:
      "When a hospital in Ireland, an engineering firm in Saudi Arabia, or an immigration case officer in Australia wants proof of your 3-year work history, a plain PDF emailed by HR years ago won't clear the MEA counter. Knowing what original signatures, designation details, and company seals are needed keeps your visa filing on track.",
    issuingAuthorities: "Previous Employer HR Manager / Director / Hospital Medical Superintendent on registered Company Letterhead.",
    hagueRouteSummary: "Wet-Signed Original on Letterhead → Notary + Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "Notary + SDM → MEA Normal → Foreign Embassy (+ Chamber of Commerce if requested by employer's mission).",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original physically stamped & signed Experience Letter on company letterhead (if only digital PDF exists, Notary attestation of verified true copy options discussed upfront).",
    destinationExamples: [
      { country: "UAE, Saudi & Qatar", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → Embassy → MOFA", notes: "Often requested for Senior Engineer, Nurse, and Trade-skill classification." },
      { country: "Austria & Malta", countrySlug: "/countries/austria-attestation", treatyType: "Hague Apostille", pathwaySummary: "Notary + SDM → MEA Apostille", notes: "Validates skilled experience outside formal university degree." },
    ],
    requiredSupportingDocs: [
      "Original Company / Hospital Experience Certificate",
      "Passport copy (verifies spelling)",
    ],
    commonRejectionPitfalls: [
      "Experience letter missing signatory name/designation under a generic signature",
      "Faxed or faded ink-jet scan lacking physical company round stamp",
    ],
    steps: [
      { stepNumber: 1, heading: "Letterhead & Seal Pre-Check", detail: "Share a scan on WhatsApp—we check company CIN/address, signatory designation, and stamp visibility." },
      { stepNumber: 2, heading: "Notary & Delhi SDM", detail: "Authenticated directly via Advocate Notary + Delhi SDM." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Seal", detail: "Stamped at MEA New Delhi and diplomatic mission if Non-Hague." },
      { stepNumber: 4, heading: "Protected Courier Return", detail: "Returned flat with live WhatsApp scan." },
    ],
    faqs: [
      {
        question: "My ex-employer issued my Experience Letter only as a digitally signed PDF—can it be apostilled?",
        answer:
          "Physical MEA counters require an original wet signature and company round seal. However, for select Hague destinations, a notarized employer-verified copy/affidavit route may work—send the PDF on WhatsApp so we tell you honestly before accepting your file.",
      },
      {
        question: "Does an Experience Letter require Chamber of Commerce or Delhi SDM before MEA Apostille?",
        answer:
          "Personal Employment / Experience Letters issued to an individual employee for work visas or skilled migration are processed via Advocate Notary + Delhi SDM + MEA Apostille (or MEA Normal + Embassy for UAE/Saudi/Qatar)—not Chamber of Commerce.",
      },
      {
        question: "What if my previous Indian company has closed down or only issued an email PDF Experience Letter?",
        answer:
          "If the letter is digitally signed or emailed by HR, we verify the company letterhead, CIN/GST registration, and HR signatory details first; where original wet-ink HR signatures are unavailable, we advise adding supporting relieving letters or a notarized employment affidavit.",
      },
    ],
    ctaHeadline: "Proving your work experience for an overseas job permit or licensing board?",
    ctaSubcopy: "Share a photo of your Experience/Relieving Letter on WhatsApp for instant stamp eligibility advice.",
    whatsappPrefill: "Hi, I need an Experience / Employment Certificate apostilled or attested. Destination: ",
    relatedLinks: [
      { title: "Salary / Income Proof Apostille", slug: "/documents/salary-certificate-income-proof-apostille", tag: "Employer Docs" },
      { title: "Medical & Experience Pillar", slug: "/services/experience-medical-certificate-apostille", tag: "Service Guide" },
    ],
    officialCitations: [
      { label: "MEA Attestation Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-salary-cert",
    name: "Salary Certificate / Income Proof",
    shortChipLabel: "Salary / Income",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/salary-certificate-income-proof-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["salary certificate apostille", "income certificate sdm apostille", "itr apostille", "pension proof attestation"],
    h1: "Salary Certificate & Income Proof Apostille & Attestation",
    kicker: "Category 2 · Personal & Civil Documents · Financial Standing Proof",
    seoTitle: "Salary Certificate & Income Proof Apostille India | FGA",
    metaDescription:
      "MEA Apostille & Embassy Attestation for Indian Salary Certificates, Tehsildar Income Certificates & Pension Slips for dependent & Digital Nomad visas.",
    humanStoryLead:
      "Digital Nomad visas in Spain or Portugal, dependent parent sponsorships in Europe, and scholarship boards frequently ask for official apostilled income verification—yet people get confused between an HR Salary Certificate, a Tehsildar Income Certificate, and Income Tax Returns (ITR-V). Routing each financial proof correctly stops consular rejections.",
    issuingAuthorities: "Employer Finance/HR Dept (Salary Certificate), Revenue/Tehsildar Office (Income Certificate), or CA/Income Tax Certified Summary.",
    hagueRouteSummary: "Original Signed Certificate → Notary + Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original signed & stamped Salary Certificate / Revenue Income Certificate (for ITR, CA-certified & notarized set required).",
    destinationExamples: [
      { country: "Portugal & Spain (D7 / Digital Nomad)", countrySlug: "/countries/portugal-attestation", treatyType: "Hague Apostille", pathwaySummary: "Notary + SDM → MEA Apostille", notes: "Supports proof of recurring remote or passive income." },
      { country: "UAE & Gulf", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → Embassy", notes: "Used occasionally for sponsor financial dependency applications." },
    ],
    requiredSupportingDocs: [
      "Original stamped Salary Certificate / Tehsildar Income Certificate",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Submitting unsigned Excel payslips downloaded from an app without HR stamp",
    ],
    steps: [
      { stepNumber: 1, heading: "Financial Proof Format Audit", detail: "Share a scan on WhatsApp so we confirm HR/Tehsildar signature readiness." },
      { stepNumber: 2, heading: "Notary & Delhi SDM", detail: "Counter-verified accurately in New Delhi." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Seal", detail: "QR-coded MEA sticker or Embassy seal applied." },
      { stepNumber: 4, heading: "Express Return", detail: "Shipped back quickly before VFS appointment." },
    ],
    faqs: [
      {
        question: "Can monthly payslips or Form-16 be apostilled for a Digital Nomad visa?",
        answer:
          "Yes—either an HR-stamped Consolidated Salary Certificate, a Tehsildar Income Certificate, or a CA-certified & notarized ITR/Income summary can be routed via Notary + SDM + MEA Apostille.",
      },
      {
        question: "Can Chartered Accountant (CA) Net Worth Certificates and ITR Acknowledgements be apostilled for Europe or Digital Nomad visas?",
        answer:
          "Yes. CA-certified Income/Net Worth statements (carrying the CA’s valid UDIN number and membership seal) and official Income Tax Return (ITR-V) documents can be notarized, SDM-authenticated, and MEA Apostilled in 2–3 working days.",
      },
      {
        question: "Do bank statements need a Bank Manager’s wet seal before Notary and MEA Apostille?",
        answer:
          "Yes. Plain online banking PDFs without authentication are rejected by Notary/SDM counters—every page of your bank statement or Salary Credit letter should carry the bank branch’s circular stamp and branch manager signature.",
      },
    ],
    ctaHeadline: "Applying for a D7, Digital Nomad, or Dependent Sponsorship visa requiring Income Proof?",
    ctaSubcopy: "Send a photo of your Salary/Income certificate on WhatsApp to confirm the fastest route.",
    whatsappPrefill: "Hi, I need a Salary Certificate / Income Proof apostilled. Country: ",
    relatedLinks: [
      { title: "Sponsorship Affidavit Apostille", slug: "/documents/sponsorship-affidavit-apostille", tag: "Sponsor Docs" },
      { title: "Personal Document Attestation", slug: "/personal-document-attestation", tag: "Civil Docs" },
    ],
    officialCitations: [
      { label: "MEA Apostille Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-sponsorship-affidavit",
    name: "Sponsorship Affidavit",
    shortChipLabel: "Sponsorship Affidavit",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/sponsorship-affidavit-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["sponsorship affidavit apostille", "parent sponsor affidavit", "financial support affidavit attestation", "visa sponsor letter"],
    h1: "Financial Sponsorship Affidavit Apostille & Attestation in India",
    kicker: "Category 2 · Personal & Civil Documents · Student & Visitor Support",
    seoTitle: "Financial Sponsorship Affidavit Apostille India | FGA",
    metaDescription:
      "Stamp paper drafting, Notary, SDM & MEA Apostille for Parent/Guardian Sponsorship Affidavits for international student & family visas.",
    humanStoryLead:
      "When parents sponsor their child's degree in Italy, Poland, Austria, or Spain, universities and consulates often won't take an informal Word printout—they want a sworn Sponsorship Affidavit on non-judicial stamp paper stating the exact commitment, attested by SDM and apostilled by the MEA.",
    issuingAuthorities: "Parent/Sponsor sworn before Oath Commissioner / Notary Public on Indian Non-Judicial Stamp Paper.",
    hagueRouteSummary: "Stamp Paper Affidavit → Notary Public → Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "Stamp Paper Affidavit → Notary + SDM → MEA Normal → Embassy.",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original executed Stamp Paper Affidavit signed by the Sponsor.",
    destinationExamples: [
      { country: "Italy & Spain", countrySlug: "/countries/italy-attestation", treatyType: "Hague Apostille", pathwaySummary: "Notary + SDM → MEA Apostille → Translation (if needed)", notes: "Used for student living-expense guarantees & DSU/scholarship files." },
      { country: "UAE & Qatar", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → Embassy", notes: "Supports family dependency declarations." },
    ],
    requiredSupportingDocs: [
      "Executed Non-Judicial Stamp Paper Sponsorship Affidavit",
      "Sponsor's Passport / ID copy + Student Passport copy",
    ],
    commonRejectionPitfalls: [
      "Omitting the Sponsor's exact relationship proof, Indian Passport/PAN number, or residential address inside the affidavit text",
      "Drafting the Sponsorship Letter on plain white A4 paper instead of Indian Non-Judicial Stamp Paper executed before a Notary Public",
      "Mismatch between the student's or parent's name spelling on the Sponsorship Affidavit versus Passport and Bank Balance Certificate",
      "Missing wet signature of the actual financial sponsor (students cannot sign a parental sponsorship declaration on their parents' behalf)",
    ],
    steps: [
      { stepNumber: 1, heading: "Affidavit Wording Check", detail: "Share your draft or request our visa-tested template on WhatsApp." },
      { stepNumber: 2, heading: "Notary & Delhi SDM Counter-Sign", detail: "Verified neatly without hassle." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Stamped at MEA New Delhi." },
      { stepNumber: 4, heading: "Courier Dispatch", detail: "Returned quickly for visa filing." },
    ],
    faqs: [
      {
        question: "What minimum value Indian stamp paper is needed for a Sponsorship Affidavit before MEA?",
        answer:
          "Generally ₹100 Non-Judicial Stamp Paper (or state-prescribed ₹10/₹50/₹100 e-Stamp) executed in the sponsor's jurisdiction before an Advocate Notary Public is accepted cleanly for Delhi SDM and MEA Apostille.",
      },
      {
        question: "Can my father or mother sign a Sponsorship Affidavit for Italy DSU Scholarship or Spain Student Visa?",
        answer:
          "Yes. Parents routinely execute a sworn Financial Sponsorship Affidavit declaring full coverage of tuition, accommodation, and living expenses. Once notarized, Delhi SDM-verified, and MEA Apostilled (plus certified Italian or Spanish translation where required), it is accepted by VFS Global and foreign scholarship boards.",
      },
      {
        question: "Should my parents' bank statement or ITR also be apostilled along with the Sponsorship Affidavit?",
        answer:
          "In most European student visa filings, only the sworn Sponsorship Affidavit (and sometimes Family Composition / Income Certificate for Italy DSU) needs an MEA Apostille; standard bank statements usually require only a bank branch wet stamp and manager signature. Share your VFS checklist on WhatsApp so you never pay for unnecessary apostilles.",
      },
    ],
    ctaHeadline: "Need a parent Sponsorship Affidavit apostilled cleanly before your VFS appointment?",
    ctaSubcopy: "Message us on WhatsApp—we share the accepted sponsorship text format and complete SDM + MEA in 2–3 days.",
    whatsappPrefill: "Hi, I need a Sponsorship Affidavit apostilled/attested. Destination country: ",
    relatedLinks: [
      { title: "No Objection Certificate (NOC)", slug: "/documents/no-objection-certificate-noc-apostille", tag: "Consent NOC" },
      { title: "Salary / Income Proof", slug: "/documents/salary-certificate-income-proof-apostille", tag: "Financials" },
    ],
    officialCitations: [
      { label: "MEA Apostille Division", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-noc",
    name: "No Objection Certificate (NOC)",
    shortChipLabel: "NOC Document",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/no-objection-certificate-noc-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["noc apostille", "parental consent noc minor travel", "employer noc attestation", "spouse noc abroad"],
    h1: "No Objection Certificate (NOC) Apostille & Embassy Attestation",
    kicker: "Category 2 · Personal & Civil Documents · Minor Travel & Consent",
    seoTitle: "No Objection Certificate (NOC) Apostille India | FGA",
    metaDescription:
      "Fast MEA Apostille for Parental Minor Travel NOCs, Employer Leave NOCs & Family Consent Affidavits in India. Trusted for Schengen, UK, UAE & Schengen visas.",
    humanStoryLead:
      "When a child travels internationally with just one parent, or when an employer permits extended leave for an overseas exchange, immigration officers check sharply for signed consent. A notarized, SDM-verified, and MEA-apostilled Parental or Employer NOC prevents airport questioning and VFS child-visa rejections.",
    issuingAuthorities: "Parent/Guardian (on Stamp Paper before Notary) or Employer/Institution Authority on official letterhead.",
    hagueRouteSummary: "Signed NOC → Notary Public + Delhi SDM → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "Notary + SDM → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original signed & notarized Stamp Paper NOC (or signed original company letterhead NOC).",
    destinationExamples: [
      { country: "Austria, Italy & Schengen", countrySlug: "/countries/italy-attestation", treatyType: "Hague Apostille", pathwaySummary: "Stamp Paper + Notary + SDM → MEA Apostille", notes: "Mandatory for minor children traveling with one parent or guardian." },
      { country: "UAE & Gulf", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → Embassy", notes: "Used for minor residency sponsorship consent or partner authorization." },
    ],
    requiredSupportingDocs: [
      "Original executed & notarized NOC",
      "Passport copies of both Consenting Party & Traveler/Child",
    ],
    commonRejectionPitfalls: [
      "Minor travel NOC missing exact passport numbers, return dates, or witness/notary signatures",
    ],
    steps: [
      { stepNumber: 1, heading: "Draft & Signature Verification", detail: "Share your NOC scan—we ensure passport numbers, dates, and consent clause meet consular checks." },
      { stepNumber: 2, heading: "Notary & Delhi SDM", detail: "Processed smoothly at our New Delhi desk." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Stamping", detail: "QR sticker or consular seal attached." },
      { stepNumber: 4, heading: "Express Tracked Return", detail: "Delivered promptly prior to travel/VFS date." },
    ],
    faqs: [
      {
        question: "Do both parents have to sign a Minor Travel NOC if only one parent stays behind in India?",
        answer:
          "Yes—especially when one parent remains in India, Schengen and European embassies specifically require the non-accompanying parent's notarized & MEA-apostilled NOC granting consent for the child's travel/visa.",
      },
      {
        question: "Does a Minor Child Travel / Relocation NOC need to be printed on Indian Stamp Paper before MEA Apostille?",
        answer:
          "Yes. A Parental Consent / Minor Travel NOC should be drafted on Indian non-judicial e-Stamp paper (typically ₹50 or ₹100), signed by the consenting parent(s) before an Advocate Notary with Passport copies attached, and then processed through Delhi SDM + MEA Apostille.",
      },
      {
        question: "Can an Employer NOC for a Schengen Business or Conference Visa also be apostilled?",
        answer:
          "Yes. Employer Leave/Travel NOCs on official company letterhead signed by HR or a Director can be authenticated via Notary + SDM + MEA Apostille within 2–3 working days.",
      },
    ],
    ctaHeadline: "Applying for a minor's foreign visa or formal travel consent NOC?",
    ctaSubcopy: "Chat on WhatsApp for our VFS-ready Parental Consent NOC checklist and 2–3 day Apostille.",
    whatsappPrefill: "Hi, I need a No Objection Certificate (NOC) apostilled/attested. Destination country: ",
    relatedLinks: [
      { title: "Birth Certificate Apostille", slug: "/documents/birth-certificate-apostille", tag: "Child Doc" },
      { title: "Personal Power of Attorney", slug: "/documents/personal-power-of-attorney-poa-apostille", tag: "Legal Auth" },
    ],
    officialCitations: [
      { label: "MEA Apostille Rules", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-poa",
    name: "Personal Power of Attorney (POA)",
    shortChipLabel: "Personal POA",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/personal-power-of-attorney-poa-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["personal power of attorney apostille", "poa attestation india", "property poa abroad", "nri poa legalization"],
    h1: "Personal Power of Attorney (POA) Apostille & Embassy Legalization",
    kicker: "Category 2 · Personal & Civil Documents · Legal Representation Abroad",
    seoTitle: "Personal Power of Attorney (POA) Apostille India | FGA",
    metaDescription:
      "MEA Apostille & Embassy Legalization for Indian Personal Power of Attorney (POA) executed for overseas banking, court cases, visa filings, or property matters.",
    humanStoryLead:
      "Authorizing a spouse, relative, or solicitor abroad to sign a lease, manage an estate, or represent you in a foreign court requires a properly executed Personal Power of Attorney. Note the crucial directional rule: a POA executed in India for use abroad gets MEA Apostille here—whereas a POA executed abroad by an NRI for use in India follows Indian Consulate attestation instead.",
    issuingAuthorities: "Executed by Principal on Non-Judicial Stamp Paper / Sub-Registrar Registered POA → Notary + Magistrate / SDM.",
    hagueRouteSummary: "Executed Stamp Paper / Registered POA → Notary + SDM (or Sub-Registrar) → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM → MEA Normal → Foreign Embassy Legalization (strictly required for UAE/GCC POAs).",
    typicalTimeline: "2–4 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original wet-signed Stamp Paper / Registered POA with witness signatures, photo & thumbprint as executed.",
    destinationExamples: [
      { country: "USA, UK & Europe", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "Sub-Registrar / Notary + SDM → MEA Apostille", notes: "Enables family/attorneys abroad to close overseas accounts or property." },
      { country: "UAE, Qatar & Kuwait", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → Embassy → MOFA", notes: "Note Saudi Arabia POAs use specific Wakala / Enjaz protocol." },
    ],
    requiredSupportingDocs: [
      "Original executed Personal POA",
      "Passport copies of Executant & Attorney holder",
    ],
    commonRejectionPitfalls: [
      "Missing two witnesses' full names/signatures or missing executant photograph on POA",
      "Confusing POA-for-abroad vs. NRI-POA-for-India rules",
    ],
    steps: [
      { stepNumber: 1, heading: "Direction & Execution Verification", detail: "Send a scan—we confirm witness columns, Sub-Registrar vs. Notary eligibility, and exact country rules." },
      { stepNumber: 2, heading: "SDM / Magistrate Pre-Authentication", detail: "Authenticated in New Delhi." },
      { stepNumber: 3, heading: "MEA Apostille / Diplomatic Seal", detail: "Stamped at MEA New Delhi and embassy if applicable." },
      { stepNumber: 4, heading: "Insured Express Return", detail: "Dispatched reliably anywhere in India or abroad." },
    ],
    faqs: [
      {
        question: "For Saudi Arabia legal representation, do I use a Personal POA or a Wakala?",
        answer:
          "Saudi Arabia requires an Enjaz-linked Wakala / Power of Attorney format specifically endorsed via chamber/consular rules—see our dedicated Saudi Wakala guide or message us directly for exact routing.",
      },
      {
        question: "How many witnesses are required on an Indian Personal Power of Attorney before Notary and MEA Apostille?",
        answer:
          "A legally valid Indian Personal POA must carry the executant’s passport-size photograph, full signature across every page, and signatures + full names/addresses/ID details of **two independent adult witnesses** attested before an Advocate Notary Public.",
      },
      {
        question: "Does a Personal Power of Attorney signed in India for property or banking abroad go via SDM or Chamber of Commerce?",
        answer:
          "Personal POAs executed by an individual (for family property, banking, inheritance, or court matters abroad) go via **Notary + Delhi SDM + MEA Apostille** (or Embassy for Gulf). Only Corporate POAs executed on behalf of a company go through Chamber of Commerce.",
      },
    ],
    ctaHeadline: "Executing a Personal Power of Attorney in India for property, court, or family use abroad?",
    ctaSubcopy: "Share a scan on WhatsApp before signing final witnesses so zero technicalities cause rejection.",
    whatsappPrefill: "Hi, I need a Personal Power of Attorney (POA) apostilled or embassy-legalized for: ",
    relatedLinks: [
      { title: "Saudi Wakala (Power of Attorney)", slug: "/documents/wakala-power-of-attorney-saudi-arabia", tag: "Saudi Protocol" },
      { title: "Commercial Power of Attorney", slug: "/documents/commercial-power-of-attorney-poa-apostille", tag: "Business POA" },
    ],
    officialCitations: [
      { label: "MEA Attestation Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-passport-copy",
    name: "Passport Copy",
    shortChipLabel: "Passport Copy",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/passport-copy-apostille-attestation",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["passport copy apostille", "notarized passport copy apostille", "passport photocopy attestation", "foreign bank kyc passport"],
    h1: "Passport Copy Notarization, SDM & MEA Apostille (KYC & Foreign Filings)",
    kicker: "Category 2 · Personal & Civil Documents · Certified Identity Copy",
    seoTitle: "Passport Copy Apostille & Attestation in India | FGA",
    metaDescription:
      "How to legally Apostille a True Copy of an Indian Passport for foreign bank KYC, overseas company incorporation, Portugal NIF/NHR, and visa identity filings.",
    humanStoryLead:
      "You obviously cannot hand over your physical Indian Passport booklet to get a permanent adhesive MEA Apostille sticker stuck inside it—yet foreign banks, offshore company registrars, and lawyers abroad routinely demand an 'Apostilled Passport Copy.' The legal solution is a Notary Certified True Copy + SDM + MEA Apostille.",
    issuingAuthorities: "Valid Indian Passport (Ministry of External Affairs) certified as 'True Copy of Original Seen' by Notary Public.",
    hagueRouteSummary: "Clear Color Passport Copy → Notary Certified True Copy → Delhi SDM → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "Notary Certified True Copy → SDM → MEA Normal → Destination Embassy.",
    specialRuleNote:
      "Never mail your original physical Passport booklet for Apostille stamping—MEA only apostilles Certified True Copies of Passports, not the travel booklet itself.",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "High-resolution color scan of first & last (plus valid visa/observation) pages—we confirm if physical sight check applies.",
    destinationExamples: [
      { country: "Portugal / UAE / UK (Company & Bank KYC)", countrySlug: "/countries/portugal-attestation", treatyType: "Hague Apostille", pathwaySummary: "Color Copy → Notary True Copy → SDM → MEA Apostille", notes: "Widely demanded for remote company formation, NIF tax IDs, and offshore KYC." },
      { country: "Spain & Cyprus", countrySlug: "/countries/spain-attestation", treatyType: "Hague Apostille", pathwaySummary: "Notary + SDM → MEA Apostille", notes: "Accepts notarized front+back bio-page true copy." },
    ],
    requiredSupportingDocs: [
      "Clear color scan of Indian Passport front & last pages (and observation page if any)",
      "Self-attested authorization request",
    ],
    commonRejectionPitfalls: [
      "Cropped edges cutting off the MRZ (Machine Readable Zone) lines at the bottom of the bio page",
      "Black-and-white blurred photocopies rejected by notaries and foreign KYC desks",
    ],
    steps: [
      { stepNumber: 1, heading: "Full-Frame Color Scan Audit", detail: "Send crisp full-corner scans of front & back passport pages on WhatsApp (no glare or thumb covering MRZ)." },
      { stepNumber: 2, heading: "Notary Certified True Copy & SDM", detail: "Stamped as Verified True Copy and counter-signed by Delhi SDM." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Seal", detail: "Official QR sticker applied onto the certified copy." },
      { stepNumber: 4, heading: "Scan Preview & Tracked Dispatch", detail: "High-res PDF emailed/WhatsApped immediately, followed by hard-copy courier." },
    ],
    faqs: [
      {
        question: "Do I have to courier my original physical Indian Passport booklet for a Passport Copy Apostille?",
        answer:
          "Never mail your physical Passport booklet unless specifically requested by a foreign embassy for visa stamping. For Passport Copy Apostilles (KYC/Incorporation/NIF), crisp full-frame color scans are processed as Notary-certified True Copies—chat on WhatsApp for verification protocol.",
      },
      {
        question: "Should I submit a color copy of both the front bio page and back address page of my Indian Passport?",
        answer:
          "Yes. Always provide a crisp, uncropped color photocopy showing both the front identity/photo page and the back address/parents’ details page on a clean A4 sheet so the Notary, SDM, and MEA can verify all particulars clearly.",
      },
      {
        question: "Why do foreign banks, company registries, or universities ask for an apostilled Passport Copy?",
        answer:
          "Overseas corporate registrars (UK Companies House, European banks, US IRS ITIN/EIN filings, and remote company formations) require an MEA-apostilled true copy of your Passport to satisfy international KYC and anti-money-laundering verification without you mailing your original passport abroad.",
      },
    ],
    ctaHeadline: "Asked for an 'Apostilled Passport Copy' for overseas company formation or bank KYC?",
    ctaSubcopy: "Send crisp front & back color scans on WhatsApp—keep your original passport safely with you.",
    whatsappPrefill: "Hi, I need a Passport Copy notarized & apostilled for overseas KYC / incorporation in: ",
    relatedLinks: [
      { title: "Company Incorporation Certificate", slug: "/documents/company-incorporation-certificate-apostille", tag: "Company KYC" },
      { title: "PAN / Aadhaar Visa Copy", slug: "/documents/pan-card-aadhar-card-apostille", tag: "Identity Copy" },
    ],
    officialCitations: [
      { label: "MEA Attestation Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-nri-cert",
    name: "NRI Certificate",
    shortChipLabel: "NRI Certificate",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/nri-certificate-apostille-attestation",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["nri certificate apostille", "nri status certificate attestation", "nri sponsorship education", "embassy nri certificate"],
    h1: "NRI Certificate Apostille & Attestation (NRI Quota & Foreign Filings)",
    kicker: "Category 2 · Personal & Civil Documents · Non-Resident Indian Status",
    seoTitle: "NRI Certificate Apostille & Attestation in India | FGA",
    metaDescription:
      "Fast MEA Apostille & Attestation for Indian NRI Status Certificates (Embassy/Consulate or DM/SDM issued) for NRI quota admissions, banking & visas.",
    humanStoryLead:
      "Whether an NRI uncle in Dubai or London is sponsoring a medical/engineering seat under the NRI Quota in India—or an Indian overseas needs domestic SDM residency/NRI status authenticated for a foreign bank—getting clarity on whether the certificate comes from an Indian Embassy abroad or a District Authority in India avoids last-minute admission panic.",
    issuingAuthorities: "Indian Embassy / Consulate General abroad OR District Magistrate / Tehsildar / SDM (depending on use case).",
    hagueRouteSummary: "Issued Original NRI Status Certificate → Notary + SDM (or MEA CPV Desk) → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–4 working days (depending on issuing office verification)",
    originalVsCopyRule: "Original stamped NRI Certificate + valid Passport / Visa copies.",
    destinationExamples: [
      { country: "USA, UK & Australia", countrySlug: "/countries/usa-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille", notes: "Authenticates NRI dependency / tax residency papers." },
      { country: "UAE, Saudi & Kuwait", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "MEA Normal / Embassy Counter-Check", notes: "Cross-verifies Indian mission seals if issued in GCC for domestic or third-country filings." },
    ],
    requiredSupportingDocs: [
      "Original NRI Certificate",
      "Passport & valid foreign Residence Permit / Visa copy",
    ],
    commonRejectionPitfalls: [
      "Expired 6-month Embassy-issued NRI status letter submitted during new academic counselling year",
    ],
    steps: [
      { stepNumber: 1, heading: "Issuing Authority Seal Check", detail: "Share a scan on WhatsApp—we check Embassy vs. Tehsil/DM seal authenticity immediately." },
      { stepNumber: 2, heading: "SDM / MEA CPV Verification", detail: "Routed through appropriate New Delhi counter." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Seal", detail: "Completed cleanly and verifiable online." },
      { stepNumber: 4, heading: "Express Dispatch", detail: "Returned urgently for admission counselling or bank compliance." },
    ],
    faqs: [
      {
        question: "Can an NRI Certificate issued by the Indian Embassy in UAE or USA be countersigned by MEA in India?",
        answer:
          "Yes, documents bearing authorized Indian Mission/Consulate official seals can be counter-attested at MEA counters in New Delhi once signature verification applies—send a clear scan first.",
      },
      {
        question: "Who issues an NRI Status Certificate inside India vs. abroad for NRI quota admissions?",
        answer:
          "NRIs living overseas obtain an NRI Certificate from the Indian Embassy or Consulate in their country of residence; inside India, revenue/tehsildar or notary-backed NRI sponsorship affidavits are issued for NRI-quota college admissions and property/banking compliance.",
      },
      {
        question: "Can an NRI Sponsorship Affidavit for an Indian university or foreign visa be apostilled in 2–3 days?",
        answer:
          "Yes. Once executed properly on stamp paper or signed before a notary/consular officer with valid Passport/Visa copies, Delhi SDM + MEA Apostille completes in 2–3 working days.",
      },
    ],
    ctaHeadline: "Need an NRI Status Certificate verified or apostilled urgently?",
    ctaSubcopy: "Send a scan on WhatsApp—we check the mission/magistrate seal and give an exact timeline.",
    whatsappPrefill: "Hi, I need assistance verifying/apostilling an NRI Certificate for: ",
    relatedLinks: [
      { title: "Sponsorship Affidavit Apostille", slug: "/documents/sponsorship-affidavit-apostille", tag: "NRI Sponsor" },
      { title: "Passport Copy Apostille", slug: "/documents/passport-copy-apostille-attestation", tag: "Identity KYC" },
    ],
    officialCitations: [
      { label: "MEA Consular / CPV Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-property-docs",
    name: "Property Documents (Sale Deed / Registry)",
    shortChipLabel: "Property / Sale Deed",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/property-sale-deed-registry-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["sale deed apostille", "property registry attestation", "net worth property valuation apostille", "jamabandi fard apostille", "gift deed apostille"],
    h1: "Property Documents (Sale Deed / Registry / Gift Deed) Apostille & Attestation",
    kicker: "Category 2 · Personal & Civil Documents · Asset Proof & Net Worth",
    seoTitle: "Property Sale Deed & Registry Apostille India | FGA",
    metaDescription:
      "MEA Apostille & Legalization for Indian Property Sale Deeds, Registered Gift Deeds & Revenue Extracts (with English translation) for visas & banks.",
    humanStoryLead:
      "When proving home-country ties for an investor visa, property loan, or foreign tax declaration, applicants get handed a thick 40-page Sub-Registrar Sale Deed in Hindi, Marathi, Punjabi, or Tamil. Sending the original 1998 property deed across Delhi counters is risky—here's how Certified True Copy + Certified English Translation + SDM + MEA keeps your original registry completely safe at home.",
    issuingAuthorities: "State Sub-Registrar of Assurances / Revenue Tehsil (Fard/Jamabandi/7-12 Extract).",
    hagueRouteSummary: "Certified Sub-Registrar Copy (or Translated + Notarized Set) → Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "Certified Copy / SDM → MEA Normal → Destination Embassy.",
    specialRuleNote:
      "To safeguard original ownership title deeds, we generally process Sub-Registrar Certified Copies (or Certified True Copy + English Translation where accepted abroad) rather than risking original master title books.",
    typicalTimeline: "3–5 working days (longer if full multi-page regional translation required)",
    originalVsCopyRule: "Certified True Copy / Sub-Registrar Duplicate Extract (or high-res scan for verified translation + Notary sets).",
    destinationExamples: [
      { country: "USA, UK & Portugal Golden/D7", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "English Translation + Notary + SDM → MEA Apostille", notes: "Demonstrates home-country asset equity or rental title." },
      { country: "UAE & GCC", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → Embassy", notes: "Supports investor/net-worth declarations." },
    ],
    requiredSupportingDocs: [
      "Complete Property Registry / Sale Deed / 7-12 / Jamabandi copy (every stamped page)",
      "Owner's Passport copy",
    ],
    commonRejectionPitfalls: [
      "Submitting a 40-page Hindi/Marathi/Punjabi deed to MEA without English translation",
      "Missing Sub-Registrar index/endorsement back page",
    ],
    steps: [
      { stepNumber: 1, heading: "Page Count & Title Safety Assessment", detail: "Share scans on WhatsApp—we check page count, language, and advise keeping master deed safely at home." },
      { stepNumber: 2, heading: "Certified English Translation (If Regional)", detail: "Accurate legal property terminology translation matching Passport spellings." },
      { stepNumber: 3, heading: "Notary + Delhi SDM + MEA", detail: "Bound professionally and legalized in New Delhi." },
      { stepNumber: 4, heading: "Secure Return", detail: "Dispatched back via insured courier." },
    ],
    faqs: [
      {
        question: "Do I have to risk sending my only original Property Registry / Sale Deed booklet in courier?",
        answer:
          "Almost never—in most cases, obtaining a Sub-Registrar Certified Copy or translating & notarizing a Verified True Copy preserves your master ownership deed safely in your locker while satisfying overseas banks and immigration.",
      },
      {
        question: "If my Indian Property Sale Deed is 20 pages long and in Hindi/Marathi/Tamil, how is it apostilled for abroad?",
        answer:
          "You do not need to risk your only original registry booklet—obtain a Sub-Registrar Certified True Copy, complete a certified English translation (if requested by the foreign embassy or bank), and we authenticate the bound certified copy via Notary + SDM + MEA Apostille.",
      },
      {
        question: "Why do foreign immigration authorities or banks request an apostilled Indian Sale Deed?",
        answer:
          "Embassies and overseas mortgage/visa officers request apostilled Sale Deeds or Property Valuation Reports as legal proof of Source of Funds (when remitting property sale proceeds abroad under RBI LRS) or strong home-country financial ties.",
      },
    ],
    ctaHeadline: "Proving asset ownership abroad without risking your original master Sale Deed?",
    ctaSubcopy: "Share pages of your Registry or Revenue extract on WhatsApp for a safe translation + Apostille plan.",
    whatsappPrefill: "Hi, I need a Property Document (Sale Deed / Registry / Revenue Extract) translated & apostilled for: ",
    relatedLinks: [
      { title: "Personal Power of Attorney", slug: "/documents/personal-power-of-attorney-poa-apostille", tag: "Property POA" },
      { title: "Document Translation Services", slug: "/services/document-translation", tag: "Regional→English" },
    ],
    officialCitations: [
      { label: "MEA Legalization Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "per-driving-license",
    name: "Driving License",
    shortChipLabel: "Driving License",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/driving-license-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["driving license apostille", "driving license extract attestation", "dl attestation uae", "rto dl extract rta dubai", "international driving license attestation"],
    h1: "Driving License & RTO DL Extract Apostille & Attestation",
    kicker: "Category 2 · Personal & Civil Documents · RTA / Foreign License Conversion",
    seoTitle: "Driving License & RTO Extract Apostille & UAE Attestation | FGA",
    metaDescription:
      "How to apostille or UAE MOFA attest an Indian Driving License & RTO Extract (Parivahan/Form). Avoid smartcard rejection with our RTO Extract checklist.",
    humanStoryLead:
      "Trying to convert your Indian Driving License abroad—say in Dubai (RTA), Germany, or Australia—almost always hits an unexpected surprise: you cannot stick an adhesive MEA Apostille onto a tiny laminated plastic RTO smartcard! Instead, foreign transport authorities accept a paper RTO Driving License Extract (Verification Letter from Parivahan / RTO) duly notarized, SDM-verified, and stamped by MEA & the Embassy.",
    issuingAuthorities: "Regional Transport Office (RTO) — Issuing Paper DL Extract / History Verification Sheet (bearing MLO / RTO stamp).",
    hagueRouteSummary: "RTO Paper DL Extract (or Notarized Smartcard Copy where allowed) → Notary + SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "RTO Paper DL Extract → SDM → MEA Normal → UAE/Qatar Embassy → MOFA.",
    specialRuleNote:
      "IMPORTANT: Plastic PVC Smartcards cannot receive physical MEA stickers on the card itself. Obtain a stamped paper 'Driving License Extract / Particulars Letter' from your issuing RTO (or consult us on WhatsApp whether Notarized True Copy + mParivahan check suits your target country).",
    typicalTimeline: "2–4 working days (once RTO paper DL Extract is ready)",
    originalVsCopyRule: "Original stamped paper RTO DL Extract (or crisp color front+back scan of valid Smartcard + Parivahan record depending on destination rule).",
    destinationExamples: [
      { country: "UAE (RTA License / History)", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "RTO Paper Extract → SDM → MEA → UAE Embassy → MOFA", notes: "Proves prior years of driving experience for UAE insurance & RTA exemption checks." },
      { country: "Austria & Europe", countrySlug: "/countries/austria-attestation", treatyType: "Hague Apostille", pathwaySummary: "RTO Extract / Notarized Copy → SDM → MEA Apostille → Translation", notes: "Demonstrates original issue date and clean driving categories." },
    ],
    requiredSupportingDocs: [
      "Original RTO Stamped DL Extract Paper (or Smartcard + Parivahan PDF for Notary True Copy check)",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Mailing a tiny plastic PVC Driving License card expecting MEA to paste a sticker on plastic",
      "Expired Indian Driving License whose renewal window has passed",
    ],
    steps: [
      { stepNumber: 1, heading: "Smartcard vs. RTO Extract Check", detail: "Send photos of both sides of your DL card and destination country—we advise whether an RTO Paper Extract or Notarized True Copy works." },
      { stepNumber: 2, heading: "Notary & Delhi SDM", detail: "Counter-verified cleanly onto archival A4 paper." },
      { stepNumber: 3, heading: "MEA Apostille / UAE Embassy Stamping", detail: "Affixed with QR Apostille or Normal MEA + Embassy seal." },
      { stepNumber: 4, heading: "Tracked Return Courier", detail: "Shipped safely so your plastic DL stays intact or paper Extract arrives stamped." },
    ],
    faqs: [
      {
        question: "Can MEA put an Apostille sticker directly on my plastic PVC Driving License card?",
        answer:
          "No—MEA counters do not apply adhesive stickers directly on small plastic PVC smartcards. You must submit an A4 stamped 'DL Extract / Driving Particulars Sheet' from your issuing RTO, or (where accepted abroad) a Notary Certified True Copy backed by Parivahan verification.",
      },
      {
        question: "What is a Driving License Extract (DL Extract) and why does Europe ask for it instead of just the plastic card?",
        answer:
          "An official RTO Driving License Extract (printed on RTO letterhead or generated via Parivahan Sarathi) proves your original license issue date, vehicle classes, and validity history—foreign licensing bureaus (UK DVLA, Italy, Spain, Austria, Australia) commonly require an apostilled DL Extract to convert your Indian license (note: for Germany, Indian MEA Apostille is not accepted under HCCH Art. 12 — use an official RTO Extract + Sworn German Translation instead).",
      },
      {
        question: "How long does Driving License Extract Apostille take in New Delhi?",
        answer:
          "Once you share the original RTO DL Extract (or clear color copy of your PVC Driving License + Parivahan extract where accepted), Notary + Delhi SDM + MEA Apostille completes in 2–3 working days.",
      },
    ],
    ctaHeadline: "Converting your Indian Driving License or proving driving years abroad?",
    ctaSubcopy: "Snap your license card on WhatsApp before mailing it—we tell you right away whether you need an RTO paper extract.",
    whatsappPrefill: "Hi, I need my Indian Driving License / RTO DL Extract apostilled or attested for: ",
    relatedLinks: [
      { title: "UAE Embassy & MOFA Guide", slug: "/countries/uae-mofa-attestation", tag: "UAE RTA" },
      { title: "Passport Copy Apostille", slug: "/documents/passport-copy-apostille-attestation", tag: "Card True Copy" },
    ],
    officialCitations: [
      { label: "Parivahan Sewa (Ministry of Road Transport)", url: "https://parivahan.gov.in/" },
    ],
  },
  {
    id: "per-pan-aadhar",
    name: "PAN Card / Aadhar Card (for specific visa purposes)",
    shortChipLabel: "PAN / Aadhaar Copy",
    category: "personal",
    categoryLabel: "Personal & Civil Documents",
    slug: "/documents/pan-card-aadhar-card-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["pan card apostille", "aadhar card apostille", "tax id attestation", "address proof apostille", "pan kyc apostille"],
    h1: "PAN Card & Aadhaar Card Certified Copy Apostille (Visa & Tax KYC)",
    kicker: "Category 2 · Personal & Civil Documents · Tax & Secondary Address ID",
    seoTitle: "PAN Card & Aadhaar Copy Apostille in India | FGA",
    metaDescription:
      "Notary Certified True Copy, SDM & MEA Apostille for Indian PAN Card (TIN proof) & Aadhaar Card for overseas banking, tax treaties & EU residency KYC.",
    humanStoryLead:
      "European tax offices and international brokerages often insist on an 'apostilled Tax Identification Number (TIN)'—which in India means your PAN Card—or secondary Indian address proof via Aadhaar. Since PVC cards cannot carry direct MEA stickers, we convert verified digital/card records into properly notarized, SDM-authenticated, MEA-apostilled True Copies.",
    issuingAuthorities: "Income Tax Dept / NSDL (PAN) and UIDAI (Aadhaar) verified as Notary Certified True Copy.",
    hagueRouteSummary: "Verified Copy → Notary Public (Certified True Copy) → Delhi SDM → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "Notary Certified Copy + SDM → MEA Normal → Destination Embassy.",
    specialRuleNote:
      "Note: Aadhaar letters showing masked/full address can be notarized for address KYC abroad, though Passport remains primary international ID. Never mail physical original laminated PAN cards.",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Crisp color scan / e-PAN / e-Aadhaar PDF (kept confidential) + Passport copy.",
    destinationExamples: [
      { country: "Netherlands, UK & EU Banks", countrySlug: "/countries/netherlands-attestation", treatyType: "Hague Apostille", pathwaySummary: "Color Copy → Notary True Copy → SDM → MEA Apostille", notes: "Proves Indian TIN (PAN) or permanent residence address." },
      { country: "UAE & Singapore", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Notary + SDM → MEA → Embassy", notes: "Supports corporate shareholder / TIN residency compliance." },
    ],
    requiredSupportingDocs: [
      "Clear front & back scan of PAN Card / e-PAN or masked/full Aadhaar",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Sending original physical PVC PAN/Aadhaar cards unnecessarily by courier",
      "Blurred half-cropped card photos",
    ],
    steps: [
      { stepNumber: 1, heading: "Confidential Scan & Requirement Check", detail: "Confirm on WhatsApp whether your foreign authority accepts PAN/Aadhaar True Copy (and whether Aadhaar needs masked or full number)." },
      { stepNumber: 2, heading: "Notary Certified True Copy + SDM", detail: "Executed neatly on A4 archival sheet and verified by SDM." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Affixed with official MEA QR sticker." },
      { stepNumber: 4, heading: "Secure Dispatch", detail: "Returned via tracked express courier with privacy protection." },
    ],
    faqs: [
      {
        question: "Do foreign tax offices accept an apostilled PAN Card copy as an Indian Tax Identification Number (TIN)?",
        answer:
          "Yes—because India's PAN serves as the individual Tax Identification Number (TIN), foreign banks and CRS tax desks regularly accept a Notary Certified True Copy + SDM + MEA Apostilled PAN Card.",
      },
      {
        question: "Can MEA put an Apostille sticker directly on my laminated plastic PAN Card or PVC Aadhaar Card?",
        answer:
          "No. MEA never sticks Apostille labels onto plastic ID cards. Instead, a clear high-resolution color copy printed on A4 paper (or e-PAN / Masked Aadhaar extract) is certified as a True Copy by an Advocate Notary, authenticated by Delhi SDM, and then MEA Apostilled.",
      },
      {
        question: "Should I use a Masked Aadhaar when getting an Aadhaar copy apostilled for overseas KYC?",
        answer:
          "Unless a foreign bank or embassy specifically demands all 12 digits visible, submitting an official UIDAI Masked Aadhaar (or using your Passport Copy + PAN Card instead) protects your privacy while satisfying overseas address/identity checks.",
      },
    ],
    ctaHeadline: "Foreign bank or tax desk requesting an apostilled PAN or Address ID copy?",
    ctaSubcopy: "Share a quick query on WhatsApp—never mail your original plastic cards unnecessarily.",
    whatsappPrefill: "Hi, I need a PAN Card / Aadhaar Card True Copy apostilled for: ",
    relatedLinks: [
      { title: "Passport Copy Apostille", slug: "/documents/passport-copy-apostille-attestation", tag: "Primary ID KYC" },
      { title: "GST & Tax Documents", slug: "/documents/gst-tax-documents-apostille", tag: "Tax Docs" },
    ],
    officialCitations: [
      { label: "MEA Attestation Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
];
