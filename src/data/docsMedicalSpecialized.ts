import type { DocumentOption } from "./documentCatalogTypes.ts";

export const MEDICAL_RELIGIOUS_DOCUMENT_OPTIONS: DocumentOption[] = [
  {
    id: "med-baptism-cert",
    name: "Baptism Certificate (Religious)",
    shortChipLabel: "Baptism Cert",
    category: "medical_religious",
    categoryLabel: "Medical, Religious & Identity Documents",
    slug: "/documents/baptism-certificate-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["baptism certificate apostille", "baptism certificate italy church wedding", "goa church baptism portugal", "canonical marriage baptism attestation"],
    h1: "Baptism Certificate (Church) Apostille & Legalization in India",
    kicker: "Category 4 · Medical, Religious & Identity · Church Marriages & Heritage",
    seoTitle: "Baptism Certificate Apostille (Italy, Spain, Portugal) | FGA",
    metaDescription:
      "MEA Apostille guidance for Indian Church Baptism Certificates for Catholic weddings in Italy, Spain, Malta, Poland, and Portuguese Goan registrations.",
    humanStoryLead:
      "Couples planning a Catholic wedding in Italy, Malta, or Spain—or Goan/Mangalorean families completing historical ancestry filings for Portugal—often face an unexpected hurdle: MEA counters reject plain Parish Priest Baptism slips unless properly authenticated through Diocese / Bishop House endorsement or Notary + SDM verification. Getting the Parish stamp right before mailing saves weeks.",
    issuingAuthorities: "Parish Church / Diocese Chancery / Bishop's House (Catholic, Orthodox, or CSI Churches in India).",
    hagueRouteSummary: "Parish Baptism Extract (ideally countersigned by Diocese/Bishop Chancery) → Notary + Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "Diocese Seal + Notary + SDM → MEA Normal → Destination Embassy.",
    specialRuleNote:
      "For Catholic weddings in Italy, Spain, or Malta, verify whether your foreign Parish wants Bishop/Diocese Chancery countersignature in addition to MEA Apostille (recent issue date under 6 months is commonly insisted on for canonical freedom to marry).",
    typicalTimeline: "2–4 working days (SDM + MEA once Parish/Diocese extract is ready)",
    originalVsCopyRule: "Original stamped Baptism Certificate issued within last 6 months (avoid plastic lamination).",
    destinationExamples: [
      { country: "Italy, Spain & Malta", countrySlug: "/countries/italy-attestation", treatyType: "Hague Apostille", pathwaySummary: "Parish/Diocese Stamp + Notary + SDM → MEA Apostille → Translation", notes: "Frequently required for Catholic church wedding dossiers." },
      { country: "Portugal / Goa Records", countrySlug: "/countries/portugal-attestation", treatyType: "Hague Apostille", pathwaySummary: "Diocese / SDM → MEA Apostille", notes: "Supports pre-1911 / historical registry corroboration." },
    ],
    requiredSupportingDocs: [
      "Original Baptism Certificate bearing Parish Priest signature & round Church seal",
      "Passport copies (and Diocese Chancery counter-stamp if required for canonical filing)",
    ],
    commonRejectionPitfalls: [
      "Faded 1990s childhood Baptism souvenir card instead of fresh current-date Parish extract",
      "Missing Parish round seal or priest's full printed name",
    ],
    steps: [
      { stepNumber: 1, heading: "Parish & Diocese Seal Inspection", detail: "Send a WhatsApp photo—we verify legible signature, round church seal, and whether Diocese endorsement is advised." },
      { stepNumber: 2, heading: "Notary & Delhi SDM Counter-Sign", detail: "Carefully verified without damaging antique or decorative parish stationery." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Seal", detail: "Official QR sticker applied neatly." },
      { stepNumber: 4, heading: "Optional Italian/Spanish/Portuguese Translation & Return", detail: "Returned safely in rigid protective sleeves." },
    ],
    faqs: [
      {
        question: "Can my childhood Baptism Certificate from 20 years ago be apostilled for a wedding in Italy?",
        answer:
          "Italian and Maltese churches usually insist on a newly issued Baptism Extract dated within the last 6 months (and often countersigned by the Bishop's House/Diocese) carrying your single-status annotation before MEA Apostille.",
      },
      {
        question: "Why do Italy, Spain, Portugal, or European Catholic churches ask for an apostilled Indian Baptism Certificate?",
        answer:
          "Catholic church weddings abroad (especially in Italy, Spain, Poland, Portugal, Malta, and Latin America) and Goan/Portuguese citizenship registries often require an MEA-apostilled Baptism Certificate issued within the last 6 months to prove sacramental eligibility and civil lineage.",
      },
      {
        question: "Must my Baptism Certificate carry a Diocesan/Bishop’s seal before Notary, SDM, and MEA Apostille?",
        answer:
          "While standard MEA Apostille requires the Parish Priest’s original signed certificate on church letterhead with parish seal (verified via Notary + Delhi SDM + MEA), Catholic dioceses abroad frequently request countersignature by the local Indian Bishop’s Chancery/Diocese as well—confirm with your officiating parish abroad first.",
      },
    ],
    ctaHeadline: "Getting married in a church in Italy, Spain, or Malta—or filing Portuguese registry papers?",
    ctaSubcopy: "Share a photo of your Baptism Certificate on WhatsApp so we check Parish & Diocese stamps before shipping.",
    whatsappPrefill: "Hi, I need a Church Baptism Certificate apostilled for: ",
    relatedLinks: [
      { title: "Priesthood / Ordination Certificate", slug: "/documents/priesthood-ordination-certificate-apostille", tag: "Religious Docs" },
      { title: "Marriage Certificate Apostille", slug: "/documents/marriage-certificate-apostille", tag: "Civil Marriage" },
    ],
    officialCitations: [
      { label: "MEA Apostille Division", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "med-priesthood",
    name: "Priesthood / Ordination Certificate",
    shortChipLabel: "Ordination Cert",
    category: "medical_religious",
    categoryLabel: "Medical, Religious & Identity Documents",
    slug: "/documents/priesthood-ordination-certificate-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["ordination certificate apostille", "priesthood certificate attestation", "r1 religious visa document", "clergy visa vatican italy germany"],
    h1: "Priesthood & Religious Ordination Certificate Apostille & Attestation",
    kicker: "Category 4 · Medical, Religious & Identity · Clergy & Missionary Visas",
    seoTitle: "Priesthood & Ordination Certificate Apostille India | FGA",
    metaDescription:
      "Fast MEA Apostille & Embassy Attestation for Priesthood, Seminary & Religious Ordination Certificates for R-1 religious visas, Italy, Germany, UK & Canada.",
    humanStoryLead:
      "Priests, seminarians, sisters, and religious workers reassigned to parishes in Italy, Germany, Poland, or the USA on religious visas have tight ecclesiastical calendars. Navigating Bishop's House/Superior endorsements alongside Seminary Academic Degrees and SDM + MEA Apostille in one coordinated dispatch prevents missed parish postings.",
    issuingAuthorities: "Diocese Bishop / Major Superior of Religious Congregation / Pontifical Seminary Authority.",
    hagueRouteSummary: "Diocese/Congregation Official Seal → Notary + Delhi SDM → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "SDM → MEA Normal → Destination Embassy (e.g., UAE / GCC Chaplaincies).",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original wet-signed Ordination / Religious Profession Certificate (or Seminary B.Th / M.Th transcript paired).",
    destinationExamples: [
      { country: "Italy, Vatican & Austria", countrySlug: "/countries/italy-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille → Italian/German Translation", notes: "Supports pastoral appointments & Pontifical University enrollment." },
      { country: "USA (R-1) & UK", countrySlug: "/countries/usa-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille", notes: "Verifies ecclesiastical standing and 2-year congregation membership." },
    ],
    requiredSupportingDocs: [
      "Original Ordination / Vows / Celebret Certificate",
      "Seminary B.Ph / B.Th degree (if requested together) & Passport copy",
    ],
    commonRejectionPitfalls: [
      "Oversized framed ordination parchments mailed with decorative cardboard frames still glued",
    ],
    steps: [
      { stepNumber: 1, heading: "Chancery Stamp & Parchment Audit", detail: "Send scans on WhatsApp—we check Episcopal seal clarity and Latin-to-English needs." },
      { stepNumber: 2, heading: "Notary & Delhi SDM", detail: "Authenticated cleanly with archival care for delicate calligraphy parchments." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Stamped at MEA New Delhi." },
      { stepNumber: 4, heading: "Insured Flat Dispatch", detail: "Returned crease-free via tracked express courier." },
    ],
    faqs: [
      {
        question: "If my Ordination Certificate is written in Latin, does it need translation before MEA Apostille?",
        answer:
          "MEA counters in New Delhi normally require either an English version issued by the Diocese or an attached certified English translation before applying an Apostille sticker—send a photo on WhatsApp so we check immediately.",
      },
      {
        question: "What supporting documents are normally apostilled alongside a Priesthood or Religious Ordination Certificate for missionary visas?",
        answer:
          "Diocesan offices and foreign religious-worker visa desks (Italy, USA R-1, UK Minister of Religion, Spain, Austria) commonly require the Ordination Certificate alongside an apostilled Police Clearance Certificate (RPO PCC), Seminary Degree, and Bishop’s Assignment/NOC Letter. (Note: for Germany, Indian MEA Apostille is not accepted under HCCH Art. 12 — submit clean original certificates with Sworn German Translation instead.)",
      },
      {
        question: "How long does MEA Apostille take on an Ordination Certificate issued in Kerala, Goa, Tamil Nadu, or North India?",
        answer:
          "Via Notary + Delhi SDM + MEA Hague Apostille, original Ordination Certificates from any Indian diocese complete in 2 to 3 working days with safe pan-India courier pickup and return.",
      },
    ],
    ctaHeadline: "Preparing pastoral transfer, Seminary study, or R-1 Religious Worker documentation?",
    ctaSubcopy: "Share a scan on WhatsApp—we bundle Ordination, Degrees, and PCC in one safe shipment.",
    whatsappPrefill: "Hi, I need a Priesthood / Ordination Certificate apostilled or attested for: ",
    relatedLinks: [
      { title: "Baptism Certificate Apostille", slug: "/documents/baptism-certificate-apostille", tag: "Church Record" },
      { title: "Degree Certificate Apostille", slug: "/documents/degree-certificate-apostille", tag: "Theology Degrees" },
    ],
    officialCitations: [
      { label: "MEA Apostille Rules", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "med-vaccination",
    name: "Vaccination Certificate (COVID-19 / Yellow Fever)",
    shortChipLabel: "Vaccination Cert",
    category: "medical_religious",
    categoryLabel: "Medical, Religious & Identity Documents",
    slug: "/documents/vaccination-certificate-apostille",
    relatedServiceSlug: "/services/experience-medical-certificate-apostille",
    searchKeywords: ["vaccination certificate apostille", "yellow fever certificate attestation", "cowin vaccine apostille", "polio vaccine certificate mea"],
    h1: "Vaccination Certificate (Yellow Fever / CoWIN / Polio) Apostille",
    kicker: "Category 4 · Medical, Religious & Identity · International Health Card",
    seoTitle: "Vaccination Certificate (Yellow Fever / Health) Apostille | FGA",
    metaDescription:
      "MEA Apostille & Embassy Attestation for Indian Yellow Fever (ICVP), Polio & hospital vaccination records for overseas travel, study, and maritime visas.",
    humanStoryLead:
      "While most tourist borders relaxed routine checks, international maritime crew, offshore oil workers, students entering medical clinical rotations abroad, and travelers via Yellow Fever zones still get asked for an officially apostilled Vaccination Card or Child Immunization Record. Note that plastic yellow WHO booklets need special handling so counters stamp the paper verification cleanly.",
    issuingAuthorities: "APHO / Govt Yellow Fever Vaccination Centres (Ministry of Health & Family Welfare), Municipal Hospital, or CoWIN Passport-linked certificate.",
    hagueRouteSummary: "Original/Endorsed Immunization Record → Notary + Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original Hospital Immunization Record / Signed Yellow Fever Booklet (or Passport-linked PDF print).",
    destinationExamples: [
      { country: "USA / UK Clinical & University", countrySlug: "/countries/usa-attestation", treatyType: "Hague Apostille", pathwaySummary: "Doctor/Hospital Seal + Notary + SDM → MEA Apostille", notes: "Proves childhood MMR/Hep-B or Polio immunization for healthcare campuses." },
      { country: "Maritime & Africa/GCC Crew", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Notary + SDM → MEA → Embassy", notes: "Validates APHO Yellow Fever or offshore medical clearances." },
    ],
    requiredSupportingDocs: [
      "Original Vaccination Certificate / Yellow Book / CoWIN Passport-linked sheet",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "CoWIN PDF generated with Aadhaar instead of Passport Number",
      "Hospital vaccine slip missing Doctor/Medical Officer registration number and hospital stamp",
    ],
    steps: [
      { stepNumber: 1, heading: "Clinic Seal & Passport Number Audit", detail: "Confirm your vaccine record lists your Passport Number and Medical Officer seal." },
      { stepNumber: 2, heading: "Notary & Delhi SDM Verification", detail: "Verified smoothly without damaging yellow WHO booklet binding." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Applied in New Delhi." },
      { stepNumber: 4, heading: "Express Courier Delivery", detail: "Returned rapidly ahead of boarding/campus reporting." },
    ],
    faqs: [
      {
        question: "Can childhood vaccination cards required by US/European schools or nursing clinicals be apostilled?",
        answer:
          "Yes—once compiled on hospital/clinic letterhead signed by an MBBS/MD Physician with NMC/SMC Registration Number and hospital round seal, it can be apostilled via Notary + SDM + MEA.",
      },
      {
        question: "Can a CoWIN digital PDF or Yellow Fever Vaccination Booklet be apostilled by MEA India?",
        answer:
          "Yes. Verifiable CoWIN digital vaccination certificates and official Government Quarantine/Port Health Yellow Fever Vaccination cards (or pediatrician-stamped immunization histories on hospital letterhead with doctor’s registration number) can be notarized, SDM-authenticated, and MEA Apostilled in 2–3 working days.",
      },
      {
        question: "Do foreign medical schools and nursing boards accept apostilled immunization records in English?",
        answer:
          "Yes for USA, UK, Canada, Australia, and Ireland; for Italy, Spain, France, or Austria, we pair the MEA Apostille with a certified translation into the destination language where required (for Germany, which does not accept Indian MEA Apostille, we coordinate sworn German translation).",
      },
    ],
    ctaHeadline: "Need an Immunization, Polio, or Yellow Fever certificate apostilled urgently?",
    ctaSubcopy: "Send a photo on WhatsApp—we check Passport linkage & hospital seals immediately.",
    whatsappPrefill: "Hi, I need a Vaccination / Immunization Certificate apostilled/attested for: ",
    relatedLinks: [
      { title: "Medical Fitness Certificate", slug: "/documents/medical-fitness-certificate-apostille", tag: "Health Check" },
      { title: "Blood Group Certificate", slug: "/documents/blood-group-certificate-apostille", tag: "Lab Report" },
    ],
    officialCitations: [
      { label: "Ministry of Health & Family Welfare (India)", url: "https://mohfw.gov.in/" },
    ],
  },
  {
    id: "med-blood-group",
    name: "Blood Group Certificate",
    shortChipLabel: "Blood Group Cert",
    category: "medical_religious",
    categoryLabel: "Medical, Religious & Identity Documents",
    slug: "/documents/blood-group-certificate-apostille",
    relatedServiceSlug: "/services/experience-medical-certificate-apostille",
    searchKeywords: ["blood group certificate apostille", "blood type attestation uae", "blood group driving license dubai rta"],
    h1: "Blood Group Certificate Apostille & Embassy Attestation in India",
    kicker: "Category 4 · Medical, Religious & Identity · Driver & Offshore Medical",
    seoTitle: "Blood Group Certificate Apostille & Attestation India | FGA",
    metaDescription:
      "Fast 2–3 Day MEA Apostille & Embassy Attestation for Registered Pathologist / Hospital Blood Group Certificates for UAE, maritime, and overseas work permits.",
    humanStoryLead:
      "Certain maritime contracts, heavy-vehicle driving clearances abroad, and hospital credentialing files specifically ask for a stand-alone Blood Group Report. Walk-in blood-camp slips never pass the MEA desk—you must have a formal Pathologist-signed Hospital/NABL Lab report showing your full Passport Name and Pathologist Registration Number.",
    issuingAuthorities: "Registered Pathologist (MD Pathology with NMC/SMC Reg. No.) at an Accredited Hospital or NABL Diagnostic Lab.",
    hagueRouteSummary: "Pathologist-Signed Report → Notary + Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "Pathologist-Signed Report + SDM → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original stamped & signed Lab/Hospital Blood Group Certificate bearing Patient Passport Name & Doctor Reg. No.",
    destinationExamples: [
      { country: "Maritime & Schengen Work", countrySlug: "/countries/poland-attestation", treatyType: "Hague Apostille", pathwaySummary: "Pathologist Reg No. + SDM → MEA Apostille", notes: "Used alongside Medical Fitness & PCC." },
      { country: "UAE & GCC", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → Embassy", notes: "Supports specialized trade/offshore filings." },
    ],
    requiredSupportingDocs: [
      "Original Signed Pathologist Blood Group Report",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Lab report bearing only Lab Technician signature instead of registered MD Pathologist",
      "Mismatch between nick-name on lab slip vs. Passport name",
    ],
    steps: [
      { stepNumber: 1, heading: "Pathologist Signature Check", detail: "Send a WhatsApp photo—make sure MD Pathologist name, Reg No., and Passport-exact patient name appear." },
      { stepNumber: 2, heading: "Notary & Delhi SDM", detail: "Processed smoothly in New Delhi." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Stickered cleanly alongside other medical/PCC docs." },
      { stepNumber: 4, heading: "Tracked Return", detail: "Dispatched fast to catch joining dates." },
    ],
    faqs: [
      {
        question: "Why was my local diagnostic lab's Blood Group slip rejected by Notary/MEA?",
        answer:
          "Diagnostic reports must carry the wet signature and Medical Council Registration Number of a qualified Physician or MD Pathologist—unsigned computer thermal printouts or technician-only slips are not accepted.",
      },
      {
        question: "What format is required for a Blood Group Certificate to pass Notary, SDM, and MEA Apostille cleanly?",
        answer:
          "It must be issued by an NABL-accredited pathology lab or registered hospital on official printed letterhead showing your full name matching your Indian Passport, Passport number, exact ABO/Rh blood group, and wet signature + MCI/NMC registration number of the Pathologist or MBBS doctor.",
      },
      {
        question: "Can my Blood Group Certificate be apostilled in the same batch as my Medical Fitness Certificate and PCC?",
        answer:
          "Yes. Bundling your Blood Group Certificate, Medical Fitness Certificate, and RPO PCC in one New Delhi submission saves courier fees and ensures matching dates for European or Gulf immigration filings.",
      },
    ],
    ctaHeadline: "Asked for an apostilled Blood Group report for maritime or overseas employment?",
    ctaSubcopy: "Snap your Pathologist report on WhatsApp—we check signatures before shipping.",
    whatsappPrefill: "Hi, I need a Blood Group Certificate apostilled/attested for: ",
    relatedLinks: [
      { title: "Medical Fitness Certificate", slug: "/documents/medical-fitness-certificate-apostille", tag: "Fitness" },
      { title: "Medical & Experience Pillar", slug: "/services/experience-medical-certificate-apostille", tag: "Bundle" },
    ],
    officialCitations: [
      { label: "MEA Attestation Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "med-character-cert",
    name: "Character Certificate (Police / Employer)",
    shortChipLabel: "Character Cert",
    category: "medical_religious",
    categoryLabel: "Medical, Religious & Identity Documents",
    slug: "/documents/character-certificate-apostille",
    relatedServiceSlug: "/services/pcc-apostille",
    searchKeywords: ["character certificate apostille", "police character certificate attestation", "employer conduct certificate mea", "school conduct apostille"],
    h1: "Character & Conduct Certificate (Police / Employer / Institution) Apostille",
    kicker: "Category 4 · Medical, Religious & Identity · Good Conduct Verification",
    seoTitle: "Character Certificate (Police / Employer) Apostille India | FGA",
    metaDescription:
      "Fast MEA Apostille & Embassy Attestation for Indian Police Character Certificates, Employer Conduct Letters & University Conduct Certificates.",
    humanStoryLead:
      "Teachers, childcare workers, finance compliance hires, and university applicants abroad often get asked for a 'Good Conduct' or Character Certificate. Knowing upfront whether your foreign employer accepts an Employer/University Conduct Letter or strictly expects a Gazetted Police Character Verification / RPO PCC prevents costly delays.",
    issuingAuthorities: "District Superintendent of Police / Commissionerate Police, Employer HR Head, or University/College Dean.",
    hagueRouteSummary: "Gazetted/Authorized Wet Signature → Notary + Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original physically stamped & signed Character Certificate.",
    destinationExamples: [
      { country: "UK, Ireland & EU Teaching/Care", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille", notes: "Pairs with RPO PCC for safeguarding checks." },
      { country: "UAE & Gulf", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → Embassy", notes: "Supports background clearance when requested alongside Experience letters." },
    ],
    requiredSupportingDocs: [
      "Original Signed Character / Good Conduct Certificate",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Gazetted Officer personal 'Known to me' template rejected by foreign embassies asking for official Police/Employer records",
    ],
    steps: [
      { stepNumber: 1, heading: "Issuing Body & Acceptance Audit", detail: "Send a WhatsApp scan—we confirm whether your destination accepts Employer/School Conduct or needs Police PCC." },
      { stepNumber: 2, heading: "Notary & Delhi SDM", detail: "Authenticated cleanly in New Delhi." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Official QR sticker applied." },
      { stepNumber: 4, heading: "Express Return", detail: "Shipped within the tight validity window." },
    ],
    faqs: [
      {
        question: "Is a Police Character Certificate the same as a Passport Office (RPO) PCC?",
        answer:
          "No—an RPO PCC is issued centrally by the Ministry of External Affairs Passport Seva Kendra, whereas a District Police Character Certificate comes from State Police/SP Offices. Many European & Gulf embassies strictly mandate the RPO PCC, so check your checklist on WhatsApp first.",
      },
      {
        question: "Can a University or Employer Character Certificate be apostilled for foreign admissions or work permits?",
        answer:
          "Yes. Character/Conduct Certificates issued on original letterhead by a University Registrar, College Principal, or Corporate HR Manager can be processed via Notary + Delhi SDM + MEA Apostille in 2–3 working days—though remember they do NOT substitute for an official RPO Police Clearance Certificate (PCC) when immigration demands a criminal record check.",
      },
      {
        question: "What if a local municipal corporator or gazetted officer signed my Character Certificate?",
        answer:
          "Gazetted Officer Character Certificates on official letterhead with seal and designation can be apostilled via Notary + SDM + MEA for select private scholarships or licensing checks, provided your destination explicitly accepts a non-police character reference.",
      },
    ],
    ctaHeadline: "Have a Character or Conduct Certificate ready for overseas safeguarding or visa checks?",
    ctaSubcopy: "Message a photo on WhatsApp—we check acceptance against RPO PCC rules right away.",
    whatsappPrefill: "Hi, I need a Character Certificate apostilled/attested. Destination country: ",
    relatedLinks: [
      { title: "RPO PCC Apostille", slug: "/documents/pcc-passport-office-rpo-apostille", tag: "RPO PCC" },
      { title: "State Police PCC", slug: "/documents/pcc-state-police-sp-office-apostille", tag: "State Police" },
    ],
    officialCitations: [
      { label: "MEA Apostille Portal", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "med-fingerprint-card",
    name: "Fingerprint Card (Police verified)",
    shortChipLabel: "Fingerprint Card",
    category: "medical_religious",
    categoryLabel: "Medical, Religious & Identity Documents",
    slug: "/documents/fingerprint-card-police-verified-apostille",
    relatedServiceSlug: "/services/pcc-apostille",
    searchKeywords: ["fingerprint card apostille", "fd-258 fingerprint attestation india", "rcmp canada fingerprint card", "fbi fingerprint attestation", "forensic fingerprint clearance"],
    h1: "Police-Verified Fingerprint Card (FD-258 / RCMP C-216C) Apostille & Attestation",
    kicker: "Category 4 · Medical, Religious & Identity · FBI / RCMP / Foreign PCC",
    seoTitle: "Police-Verified Fingerprint Card Apostille India | FGA",
    metaDescription:
      "Expert MEA Apostille & Attestation guidance for Police-Stamped Fingerprint Cards (FBI FD-258, RCMP Canada, South Africa, Singapore) in New Delhi & PAN India.",
    humanStoryLead:
      "If you previously lived in the USA, Canada, UAE, or Singapore and now live in India, getting your FBI Identity History Summary or RCMP Criminal Record check starts right here with ink/livescan fingerprints taken on Form FD-258 or C-216C and attested by an Indian Police Station or Finger Print Bureau—sometimes requiring Notary, SDM & MEA Apostille before sending abroad.",
    issuingAuthorities: "State Finger Print Bureau (NCRB/SCRB), District SP / Commissionerate Police Attestation Officer, or Authorized Police Desk.",
    hagueRouteSummary: "Police-Attested Fingerprint Card → Notary Public + Delhi SDM → MEA Hague Apostille (on reverse/attached wrapper without smudging prints!).",
    nonHagueRouteSummary: "Police Attestation → SDM → MEA Normal → Destination Embassy (e.g., UAE Good Conduct / Kuwait).",
    specialRuleNote:
      "CRITICAL: MEA stamps and SDM seals must NEVER obscure or overlap the rolled ink fingerprint boxes on FD-258 / C-216C cards—we place authentication carefully on the reverse or official attached sheet per card clearance rules.",
    typicalTimeline: "2–4 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original Police-verified Fingerprint Card (never fold across ink print boxes!).",
    destinationExamples: [
      { country: "USA (FBI FD-258) & Canada (RCMP)", countrySlug: "/countries/canada-attestation", treatyType: "Hague Apostille", pathwaySummary: "Police Officer Signature + SDM → MEA Apostille (where requested)", notes: "Used for non-resident criminal background authorizations." },
      { country: "UAE & Middle East", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Police Signature → SDM → MEA → Embassy", notes: "Required by residents applying remotely for UAE Police Clearance from India." },
    ],
    requiredSupportingDocs: [
      "Original Police-Attested Fingerprint Card (complete ORI/biographic fields filled)",
      "Passport copy (showing previous residence visas in that country)",
    ],
    commonRejectionPitfalls: [
      "Smudged rolled prints or missing attesting Police Officer stamp & designation on the back of FD-258",
      "Creasing or folding cardstock directly across the fingerprint squares",
    ],
    steps: [
      { stepNumber: 1, heading: "Print Clarity & Officer Stamp Inspection", detail: "Send sharp photos of both sides of your fingerprint card before shipping so we confirm officer seal and clear stamping space." },
      { stepNumber: 2, heading: "Flat Archival Handling + SDM", detail: "Transported in rigid flat envelopes—never folded." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Seal", detail: "Applied safely without touching ink boxes." },
      { stepNumber: 4, heading: "Rigid Flat Courier Return", detail: "Dispatched flat back to India or directly to your foreign processing agency." },
    ],
    faqs: [
      {
        question: "Will SDM or MEA stamping damage or smudge the rolled fingerprints on my FD-258 card?",
        answer:
          "No—our Delhi desk inspects every card upfront and ensures Notary, SDM, and MEA Apostille stickers are applied strictly on designated reverse/attachment margins without touching the front biometric ridge zones.",
      },
      {
        question: "Who must capture and stamp my FD-258 or RCMP Fingerprint Card in India before MEA Apostille?",
        answer:
          "Your rolled ink fingerprints must be taken and signed/stamped by an authorized Indian Police Fingerprint Bureau, Police Station officer, or recognized forensic fingerprint agency with official seal and officer details—self-inked fingerprint cards without official attestation are rejected.",
      },
      {
        question: "Does an FBI (USA) or RCMP (Canada) Fingerprint Card always need MEA Apostille?",
        answer:
          "Not always—standard FBI Identity History Summary checks mailed directly to the US generally require only authorized technician certification, whereas select third-country police clearance filings (such as UAE/Saudi/European background checks requested from India) ask for Notary + SDM + MEA Apostille. We verify before you spend money.",
      },
    ],
    ctaHeadline: "Sending Police-verified Fingerprint Cards (FD-258 / UAE / RCMP) abroad?",
    ctaSubcopy: "Share front & back photos on WhatsApp—we preserve flat biometric cardstock and complete MEA/Embassy fast.",
    whatsappPrefill: "Hi, I need a Police-Verified Fingerprint Card apostilled or embassy-attested for: ",
    relatedLinks: [
      { title: "State Police / SP PCC Guide", slug: "/documents/pcc-state-police-sp-office-apostille", tag: "Police Verification" },
      { title: "UAE MOFA Attestation", slug: "/countries/uae-mofa-attestation", tag: "UAE Good Conduct" },
    ],
    officialCitations: [
      { label: "NCRB Finger Print Bureau (India)", url: "https://ncrb.gov.in/" },
    ],
  },
  {
    id: "med-prescription",
    name: "Medical Prescription / Doctor's Note",
    shortChipLabel: "Medical Prescription",
    category: "medical_religious",
    categoryLabel: "Medical, Religious & Identity Documents",
    slug: "/documents/medical-prescription-doctors-note-apostille",
    relatedServiceSlug: "/services/experience-medical-certificate-apostille",
    searchKeywords: ["medical prescription apostille", "doctor note carrying medicine abroad", "controlled medication travel certificate", "uae prescription attestation"],
    h1: "Doctor's Medical Prescription & Medicine Carry-Permit Apostille",
    kicker: "Category 4 · Medical, Religious & Identity · Controlled Medication Travel",
    seoTitle: "Medical Prescription & Doctor's Note Apostille India | FGA",
    metaDescription:
      "Fast MEA Apostille & Embassy Attestation for Signed Doctor Medical Prescriptions & Treatment Letters when traveling with medicines to UAE, Japan, or EU.",
    humanStoryLead:
      "Many travelers taking prescribed neurological, psychiatric, or pain-management medication abroad don't realize countries like the UAE, Saudi Arabia, Singapore, and Japan enforce strict customs laws against carrying controlled medicines without a signed, legalized Doctor's Treatment Letter. Getting a typed Hospital Doctor's Summary countersigned cleanly prevents airport medication confiscation.",
    issuingAuthorities: "Registered Treating Specialist (MD/MS with NMC/SMC Reg. No.) on Hospital / Clinic Letterhead.",
    hagueRouteSummary: "Typed Signed Doctor Report/Prescription → Notary + Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM → MEA Normal → UAE/Destination Embassy (check UAE MOHAP online carry-approval alongside).",
    specialRuleNote:
      "Handwritten illegible slips are rejected by MEA and embassies—ask your treating specialist for a clearly typed treatment summary listing generic drug names, daily dosage, duration, Doctor Reg. No., and your Passport Number.",
    typicalTimeline: "2–3 working days (Urgent Travel Support)",
    originalVsCopyRule: "Original typed & stamped Doctor's Treatment Letter / Prescription.",
    destinationExamples: [
      { country: "UAE & Gulf", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Hospital Report → SDM → MEA → UAE Embassy (+ MOHAP portal upload)", notes: "Crucial before carrying narcotic/psychotropic prescriptions through Dubai/Abu Dhabi customs." },
      { country: "Japan & Europe", countrySlug: "/countries/japan-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille", notes: "Supports Yakkan Shoumei / Schengen medical carry documentation." },
    ],
    requiredSupportingDocs: [
      "Original Typed Hospital Prescription / Medical Summary (with generic salt names + Doctor Reg. No.)",
      "Patient Passport copy",
    ],
    commonRejectionPitfalls: [
      "Handwritten scribbled pharmacy pad without hospital stamp or doctor registration number",
    ],
    steps: [
      { stepNumber: 1, heading: "Legibility & Dosage Format Check", detail: "Send a photo on WhatsApp—we check that drug names, duration, Passport number, and Doctor Reg No. are typed cleanly." },
      { stepNumber: 2, heading: "Priority Notary & Delhi SDM", detail: "Processed on express travel turnaround." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Completed cleanly in New Delhi." },
      { stepNumber: 4, heading: "Same-Day Scan + Express Delivery", detail: "Ideal for uploading into UAE MOHAP / airline travel portals right away." },
    ],
    faqs: [
      {
        question: "Can a handwritten doctor's prescription pad be apostilled by MEA?",
        answer:
          "Almost all handwritten pharmacy pads are rejected at legalization counters for illegibility. Request a cleanly typed hospital medical note stating your name as per Passport, generic medicine names, daily dose, and the Doctor's Registration Number & seal.",
      },
      {
        question: "Why do international travelers carrying controlled or prescription medication need an apostilled Doctor’s Letter?",
        answer:
          "Customs authorities in UAE, Saudi Arabia, Japan, and Schengen states enforce strict rules on psychotropic, ADHD, pain-management, or specialized chronic medications—an MEA-apostilled (or UAE/Saudi Embassy-attested) Doctor’s Prescription Note on hospital letterhead proves lawful medical necessity at airport customs.",
      },
      {
        question: "What details must my Doctor’s Note include to avoid MEA or Customs rejection?",
        answer:
          "It must be typed on official hospital letterhead showing patient full name and Passport number, generic chemical drug name and dosage, treatment duration, and bear the specialist doctor’s wet signature, hospital stamp, and valid NMC/State Medical Council registration number.",
      },
    ],
    ctaHeadline: "Traveling abroad with prescribed long-term or controlled medication?",
    ctaSubcopy: "Message a scan of your hospital note on WhatsApp—we check legibility & process fast before your flight.",
    whatsappPrefill: "Hi, I need a Doctor's Medical Prescription / Treatment Letter apostilled or attested before flying to: ",
    relatedLinks: [
      { title: "Medical Fitness Certificate", slug: "/documents/medical-fitness-certificate-apostille", tag: "Fitness" },
      { title: "UAE MOFA Attestation", slug: "/countries/uae-mofa-attestation", tag: "UAE Entry" },
    ],
    officialCitations: [
      { label: "MEA Attestation Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
];

export const SPECIALIZED_DOCUMENT_OPTIONS: DocumentOption[] = [
  {
    id: "spec-legal-heir",
    name: "Legal Heir Certificate (LHC)",
    shortChipLabel: "Legal Heir (LHC)",
    category: "specialized",
    categoryLabel: "Specialized & Sensitive Documents",
    slug: "/documents/legal-heir-certificate-lhc-apostille",
    relatedServiceSlug: "/services/saudi-arabia-death-claim",
    searchKeywords: ["legal heir certificate apostille", "warisa certificate attestation", "tehsildar lhc apostille", "saudi death claim heirship", "succession certificate"],
    h1: "Legal Heir Certificate (LHC / Warisa) Apostille & Attestation",
    kicker: "Category 5 · Specialized & Sensitive · Inheritance & Death Claims",
    seoTitle: "Legal Heir Certificate (LHC / Warisa) Apostille India | FGA",
    metaDescription:
      "Priority MEA Attestation, Apostille & Arabic Translation for Indian Tehsildar/Court Legal Heir (Warisa) Certificates for Saudi, UAE & overseas death compensation.",
    humanStoryLead:
      "When an overseas worker passes away abroad, grieving families in UP, Bihar, Kerala, Kashmir, or Rajasthan suddenly hear unfamiliar legal terms: 'Warisa', 'Legal Heir Certificate', and 'DM Countersign'. Because a missing District Magistrate signature or regional Hindi/Urdu line gets an entire claim packet rejected in Riyadh, getting your Legal Heir Certificate structured accurately the very first time spares families heartbreaking months of rework.",
    issuingAuthorities: "District Magistrate / Collectorate / SDM / Tehsildar (or Civil Court Succession Decree where applicable).",
    hagueRouteSummary: "Revenue/DM Certified LHC → English/Arabic Translation (if regional) → SDM / Home Dept → MEA Hague Apostille.",
    nonHagueRouteSummary: "DM/Tehsildar LHC → Translation + SDM → MEA Normal → Destination Embassy (for Non-Hague Gulf claims).",
    specialRuleNote:
      "For Saudi Arabia Blood Money / Insurance / End-of-Service Death Claims, District Magistrate (DM) / SDM countersignature + accurate Arabic Translation + MEA Normal Attestation + Royal Saudi Embassy & Saudi MOFA legalization of the Legal Heir (Warisa) Certificate is essential alongside Wakala & Bank Details (Indian MEA Apostille is NOT accepted in Saudi Arabia).",
    typicalTimeline: "3–5 working days (Priority Family Claim Processing)",
    originalVsCopyRule: "Original stamped Revenue/DM Legal Heir Certificate (never lose the original—we track every stage with WhatsApp video/photos).",
    destinationExamples: [
      { country: "Saudi Arabia (Death Claims)", countrySlug: "/services/saudi-arabia-death-claim", treatyType: "Embassy & MOFA", pathwaySummary: "DM/SDM → Saudi Approved Arabic Translation → MEA Normal Attestation → Royal Saudi Embassy → Saudi MOFA", notes: "Core document identifying lawful spouse, children & parents as beneficiaries (Indian MEA Apostille is NOT accepted)." },
      { country: "UAE, Qatar & Kuwait", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "DM/SDM → MEA Normal Attestation → Embassy → MOFA", notes: "Required for employer gratuity, bank freeze release & estate transfer in Non-Hague GCC states." },
      { country: "Oman & Bahrain", countrySlug: "/countries/oman-attestation", treatyType: "Hague Apostille", pathwaySummary: "DM/SDM → MEA Hague Apostille (+ Certified Arabic Translation if required)", notes: "Both Oman and Bahrain are Hague Convention members with India—MEA Apostille replaces routine Embassy legalization." },
    ],
    requiredSupportingDocs: [
      "Original Legal Heir / Warisa Certificate",
      "Passport/Aadhaar copies of all named Legal Heirs (for spelling accuracy in translation)",
    ],
    commonRejectionPitfalls: [
      "Village Pradhan / Sarpanch informal family-tree slip submitted instead of Tehsildar/SDM/DM Legal Heir Certificate",
      "Spelling mismatch of widow's or children's names across Arabic translation and Bank Passbook",
    ],
    steps: [
      { stepNumber: 1, heading: "Compassionate Pre-Submission Scan Audit", detail: "Send a WhatsApp photo—we verify issuing officer rank (Tehsildar/SDM/DM) and check every heir's name spelling." },
      { stepNumber: 2, heading: "Certified Translation & Delhi SDM/MEA", detail: "Translated into English/Arabic matching heir passports character-for-character." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Legalization", detail: "Handled privately with end-to-end documentation matching." },
      { stepNumber: 4, heading: "Tracked Insured Return", detail: "Returned safely in hard sleeves with full digital dossier." },
    ],
    faqs: [
      {
        question: "Is a Gram Pradhan / Panchayat family tree accepted as a Legal Heir Certificate for Gulf claims?",
        answer:
          "No—foreign courts, embassies, and Saudi/UAE Labour authorities strictly require a statutory Legal Heir (Warisa) Certificate issued by the Tehsildar, Sub-Divisional Magistrate (SDM), or District Magistrate (DM) (or Civil Court Succession Certificate).",
      },
      {
        question: "Who is authorized to issue a valid Indian Legal Heir Certificate (Warisana) for MEA and Gulf Embassy attestation?",
        answer:
          "Only an official **Tehsildar / Sub-Divisional Magistrate (SDM) / Revenue Department Legal Heir Certificate** (or a Civil Court Succession Certificate) bearing an official government seal and QR/registration number is accepted by MEA, Saudi Embassy, UAE Embassy, and foreign banks.",
      },
      {
        question: "If my Legal Heir Certificate is issued in Hindi, Urdu, or a regional state language, can you translate and attest it together?",
        answer:
          "Yes. We provide certified English and/or Arabic translation matching all heirs’ Passports and the deceased’s Passport/Iqama before completing SDM/Home Dept → MEA Normal Attestation → Foreign Embassy legalization.",
      },
    ],
    ctaHeadline: "Preparing a Legal Heir (Warisa) file for a Saudi, UAE, or overseas family claim?",
    ctaSubcopy: "Message us privately on WhatsApp—our dedicated Bereavement & Claims desk guides your family step by step.",
    whatsappPrefill: "Hi, our family needs guidance on Legal Heir Certificate (LHC / Warisa) Apostille & translation for: ",
    relatedLinks: [
      { title: "Saudi Death Claim & Wakala Desk", slug: "/services/saudi-arabia-death-claim", tag: "Claims Hub" },
      { title: "Wakala (POA for Saudi Arabia)", slug: "/documents/wakala-power-of-attorney-saudi-arabia", tag: "Paired Doc" },
    ],
    officialCitations: [
      { label: "MEA Consular Grievances / MADAD", url: "https://madad.gov.in/" },
    ],
  },
  {
    id: "spec-wakala-saudi",
    name: "Wakala (Power of Attorney for Saudi Arabia)",
    shortChipLabel: "Saudi Wakala POA",
    category: "specialized",
    categoryLabel: "Specialized & Sensitive Documents",
    slug: "/documents/wakala-power-of-attorney-saudi-arabia",
    relatedServiceSlug: "/services/saudi-arabia-death-claim",
    searchKeywords: ["wakala power of attorney saudi arabia", "wakala arabic translation attestation", "saudi death claim wakala", "enjaz wakala", "e-wakala saudi embassy"],
    h1: "Wakala (Power of Attorney for Saudi Arabia) Drafting, Arabic Translation & Legalization",
    kicker: "Category 5 · Specialized & Sensitive · Saudi Consular & Legal Authorization",
    seoTitle: "Saudi Wakala (Power of Attorney) Drafting & Legalization | FGA",
    metaDescription:
      "Saudi Arabia Wakala (Power of Attorney) assistance — Arabic bilingual drafting, Notary, SDM, MEA Normal, Royal Saudi Embassy & MOFA for claims & visas.",
    humanStoryLead:
      "Whether an Indian family is appointing the Indian Embassy in Riyadh or a Saudi lawyer via Wakala to pursue a deceased relative's compensation, or a company is routing an Enjaz-linked corporate authorization, Saudi Wakalas have rigid formatting demands. One missed clause on court/bank collection power or an unapproved Arabic translation stalls the entire Riyadh power of attorney.",
    issuingAuthorities: "Executed by Legal Heirs / Applicant on Stamp Paper + Notary + SDM + Arabic Translation (+ MEA / Saudi Mission protocol as specified).",
    hagueRouteSummary: "Not applicable for Saudi Arabia — Indian MEA Apostille is NOT accepted for Saudi Wakala filings.",
    nonHagueRouteSummary: "Bilingual/Arabic Translated Wakala → Notary + SDM → MEA Normal Attestation (₹0 Govt Fee) → Royal Saudi Embassy (New Delhi) → Saudi MOFA / Enjaz Office Authentication.",
    specialRuleNote:
      "For Saudi Death Claims handled via Indian Embassy Riyadh / Consulate Jeddah or local lawyers, strictly confirm whether the Wakala names the Ambassador/Welfare Officer or a private attorney before final stamping.",
    typicalTimeline: "3–5 working days (Drafting, Bilingual Arabic Translation, Notary, SDM & MEA)",
    originalVsCopyRule: "Original wet-signed & thumb-printed Non-Judicial Stamp Paper Wakala executed by all adult Legal Heirs.",
    destinationExamples: [
      { country: "Saudi Arabia (Death & Gratuity Claims)", countrySlug: "/services/saudi-arabia-death-claim", treatyType: "Embassy & MOFA", pathwaySummary: "Bilingual Wakala Drafting + Notary + SDM + Arabic Translation → MEA Normal → Royal Saudi Embassy → Saudi MOFA", notes: "Empowers claims handling before Saudi Labour Courts, GOSI & Banks (NO Indian MEA Apostille)." },
      { country: "Saudi Employment / Family e-Wakala", countrySlug: "/countries/saudi-arabia-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Verified Enjaz / Musaned Authorization & Royal Saudi Embassy Guidance", notes: "Coordinates recruitment / personal consular POA." },
    ],
    requiredSupportingDocs: [
      "Names, Passport/Aadhaar numbers & signatures of all Legal Heirs / Executant",
      "Authorized Representative / Embassy details & Saudi Death Certificate copy",
    ],
    commonRejectionPitfalls: [
      "Machine-translated Google Arabic that confuses legal terms for inheritance, GOSI, and blood money (Diyya)",
      "Omitting one adult heir's signature or photograph on the Wakala deed",
    ],
    steps: [
      { stepNumber: 1, heading: "Wakala Authorization Audit", detail: "Confirm who is being empowered in Saudi Arabia and verify exact legal clauses required." },
      { stepNumber: 2, heading: "Approved Arabic + English Drafting", detail: "Prepared by legal Arabic specialists matching Saudi Sharia/Labour Court phrasing." },
      { stepNumber: 3, heading: "Notary, SDM & MEA / Consular Routing", detail: "Processed directly at New Delhi counters." },
      { stepNumber: 4, heading: "Insured Dispatch & Digital Archive", detail: "Shipped securely with full high-resolution PDF dossier." },
    ],
    faqs: [
      {
        question: "Do all adult legal heirs (wife, adult children, parents) have to sign the Saudi Death Claim Wakala?",
        answer:
          "Yes—Saudi courts and the Indian Embassy Welfare Wing require every living Class-I adult legal heir named in the Legal Heir (Warisa) Certificate to sign and thumb-print the Wakala (minors are represented by their natural legal guardian).",
      },
      {
        question: "Does a Saudi Wakala (Sharia Power of Attorney) use MEA Apostille or MEA Normal Attestation?",
        answer:
          "Always **MEA Normal Attestation**—never an MEA Apostille sticker. Saudi courts, GOSI, and the Royal Saudi Embassy in New Delhi do NOT accept Indian MEA Apostille; Wakala documents must complete Notary + Delhi SDM + MEA Normal Attestation + Certified Arabic Translation + Royal Saudi Embassy legalization.",
      },
      {
        question: "What supporting documents must accompany a Legal Heir Wakala for Saudi Death Claims, Diyyah, or End-of-Service Benefits?",
        answer:
          "Families typically need the attested Saudi Death Certificate, Indian Legal Heir Certificate (Warisana), Aadhaar/Passport copies of every legal heir, deceased’s Iqama/Passport copy, and the authorized Saudi representative’s Iqama/National ID details.",
      },
    ],
    ctaHeadline: "Preparing a Saudi Arabia Wakala for end-of-service dues, Diyya compensation, or legal representation?",
    ctaSubcopy: "Chat discreetly on WhatsApp—our specialized Saudi Claims & Arabic Translation desk supports your family end-to-end.",
    whatsappPrefill: "Hi, I need guidance on a Saudi Arabia Wakala (Power of Attorney) drafting, Arabic translation & legalization.",
    relatedLinks: [
      { title: "Saudi Death Claim Hub", slug: "/services/saudi-arabia-death-claim", tag: "Claims Desk" },
      { title: "Legal Heir Certificate (LHC)", slug: "/documents/legal-heir-certificate-lhc-apostille", tag: "Warisa Cert" },
    ],
    officialCitations: [
      { label: "Embassy of India Riyadh — Death Claims Info", url: "https://www.eoiriyadh.gov.in/" },
      { label: "MEA MADAD Consular Portal", url: "https://madad.gov.in/" },
    ],
  },
  {
    id: "spec-saudi-death-cert",
    name: "Saudi Death Certificate",
    shortChipLabel: "Saudi Death Cert",
    category: "specialized",
    categoryLabel: "Specialized & Sensitive Documents",
    slug: "/documents/saudi-death-certificate-translation-attestation",
    relatedServiceSlug: "/services/saudi-arabia-death-claim",
    searchKeywords: ["saudi death certificate translation", "shahadat al wafah arabic to english", "saudi embassy death attestation", "saudi death registration india"],
    h1: "Saudi Death Certificate (Arabic → English) Certified Translation & Attestation",
    kicker: "Category 5 · Specialized & Sensitive · Repatriation & Indian Bank Claims",
    seoTitle: "Saudi Death Certificate Translation & Legalization | FGA",
    metaDescription:
      "Certified Arabic-to-English Translation & SDM/MEA attestation for Saudi Arabia Death Certificates (Shahadat Al-Wafah) for Indian banks, PF & insurance.",
    humanStoryLead:
      "When an Indian citizen passes away in Saudi Arabia, the family receives an Arabic Saudi Ministry of Health / Civil Affairs Death Certificate (Shahadat Al-Wafah) often attested by the Indian Embassy in Riyadh. Returning home to settle Indian bank accounts, LIC policies, or EPFO pension, Indian authorities require an exact, certified Arabic-to-English translation preserving every Iqama, Passport, and date conversion cleanly.",
    issuingAuthorities: "Saudi Ministry of Health / Civil Affairs (Ahwal Madaniya) + Embassy of India Riyadh / Consulate Jeddah.",
    hagueRouteSummary: "Arabic Original / Embassy-Attested Saudi Certificate → Certified Arabic-to-English Translation → Notary + SDM → MEA (if required for onward legal use).",
    nonHagueRouteSummary: "Arabic-to-English Translation + Notary Certified True Copy (plus MEA CPV verification check where Indian banks verify Mission stamp).",
    typicalTimeline: "24–48 working hours (Certified Translation) · 2–3 days if SDM/MEA counter-stamp needed",
    originalVsCopyRule: "Clear scan of Saudi Death Certificate + Indian Embassy/Consulate Riyadh/Jeddah stamp pages.",
    destinationExamples: [
      { country: "Domestic Indian Banks, LIC & Courts", countrySlug: "/services/saudi-arabia-death-claim", treatyType: "Special Protocol", pathwaySummary: "Certified Arabic → English Translation + Notary Affidavit", notes: "Used to apply for Indian Legal Heir / Warisa Certificate & insurance claims." },
      { country: "Saudi Re-Claims / Bilateral Filings", countrySlug: "/countries/saudi-arabia-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Certified Translation + SDM → MEA Normal → Royal Saudi Embassy → Saudi MOFA", notes: "Cross-authenticated for bilingual Saudi legal filings without Indian MEA Apostille." },
    ],
    requiredSupportingDocs: [
      "Clear high-res copy/original of Saudi Arabic Death Certificate (front & back stamps)",
      "Deceased's Indian Passport copy (ensures exact English name & passport number match)",
    ],
    commonRejectionPitfalls: [
      "Incorrect Hijri-to-Gregorian date conversion in informal local translations",
      "Name spelled phonetically from Arabic instead of exact Passport spelling (blocking LIC/Bank clearance)",
    ],
    steps: [
      { stepNumber: 1, heading: "Passport Spelling & Hijri Date Verification", detail: "Share the Arabic scan and deceased's Passport on WhatsApp—we check Embassy stamps & exact dates." },
      { stepNumber: 2, heading: "Mirror-Layout Arabic → English Translation", detail: "Prepared accurately by specialist Arabic legal translators with Hijri & Gregorian date clarity." },
      { stepNumber: 3, heading: "Notary / SDM / MEA (If Requested)", detail: "Notarized and verified in New Delhi." },
      { stepNumber: 4, heading: "Fast PDF + Hard Copy Delivery", detail: "Delivered discreetly so your family can start Indian bank/heirship filings immediately." },
    ],
    faqs: [
      {
        question: "Does an Arabic Saudi Death Certificate attested by the Indian Embassy in Riyadh still need English translation in India?",
        answer:
          "Yes—Indian District Magistrates (for Legal Heir/Warisa certificates), LIC, EPFO, and Indian banks cannot process purely Arabic text and require a certified, notarized Arabic-to-English translation matching the Passport spelling.",
      },
      {
        question: "Can we get a Certified English Translation of an Arabic Saudi Death Certificate for Indian LIC, EPF, and Bank Claims?",
        answer:
          "Yes. Indian insurers (LIC), EPFO, banks, and Indian Tehsildar offices issuing Legal Heir Certificates require a crisp **Certified Arabic-to-English Translation** matching the deceased’s Indian Passport spelling precisely—completed at our New Delhi desk within 1–2 working days.",
      },
      {
        question: "What if the family only has a digital PDF of the Saudi Ministry of Health / Absher Death Notification?",
        answer:
          "Share the PDF on WhatsApp right away. We verify whether it already carries Saudi MOFA and Indian Embassy Riyadh/Jeddah stamps or whether additional consular authentication and Arabic-to-English certified translation are needed for Indian courts and Saudi GOSI/Diyyah claims.",
      },
    ],
    ctaHeadline: "Need a Saudi Arabic Death Certificate translated cleanly for Indian banks, LIC, or Tehsildar Warisa?",
    ctaSubcopy: "Send the scan privately on WhatsApp—our Arabic specialists deliver accurate English sets within 24–48 hours.",
    whatsappPrefill: "Hi, our family needs a Saudi Death Certificate translated (Arabic to English) / attested.",
    relatedLinks: [
      { title: "Indian Death Certificate (Claims File)", slug: "/documents/indian-death-certificate-apostille", tag: "Indian Death Record" },
      { title: "Saudi Death Claim Desk", slug: "/services/saudi-arabia-death-claim", tag: "Claims Hub" },
    ],
    officialCitations: [
      { label: "Embassy of India Riyadh — Consular", url: "https://www.eoiriyadh.gov.in/" },
    ],
  },
  {
    id: "spec-indian-death-cert",
    name: "Indian Death Certificate",
    shortChipLabel: "Indian Death Cert",
    category: "specialized",
    categoryLabel: "Specialized & Sensitive Documents",
    slug: "/documents/indian-death-certificate-apostille",
    relatedServiceSlug: "/services/saudi-arabia-death-claim",
    searchKeywords: ["indian death certificate claims", "death certificate abroad bank claim", "crs death certificate translation", "arabic death certificate claim"],
    h1: "Indian Death Certificate Apostille & Translation for Overseas Benefits Claims",
    kicker: "Category 5 · Specialized & Sensitive · Cross-Border Estate & Pension",
    seoTitle: "Indian Death Certificate for Overseas Claims & Apostille | FGA",
    metaDescription:
      "MEA Apostille, Embassy Legalization & Arabic/European Translation for Indian Municipal/CRS Death Certificates used in foreign benefit & probate files.",
    humanStoryLead:
      "When an overseas resident passes away while visiting home in India—or when a former expatriate's pension, foreign bank balance, or Saudi GOSI/end-of-service benefit must be claimed by Indian family—foreign payers insist on an official Municipal/CRS Death Certificate carrying MEA Apostille plus certified target-language translation alongside Legal Heir documents.",
    issuingAuthorities: "Municipal Corporation / Gram Panchayat / CRS Portal Registrar in India.",
    hagueRouteSummary: "Original Municipal/CRS Death Certificate → Notary + Delhi SDM → MEA Hague Apostille → Certified Foreign Translation.",
    nonHagueRouteSummary: "SDM → MEA Normal → Foreign Embassy Legalization + Translation.",
    typicalTimeline: "2–3 working days (Priority Claim Handling)",
    originalVsCopyRule: "Original Registrar-issued CRS / Municipal Death Certificate required.",
    destinationExamples: [
      { country: "Saudi GOSI & Death Claims", countrySlug: "/services/saudi-arabia-death-claim", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → Certified Arabic Translation → MEA Normal → Royal Saudi Embassy → Saudi MOFA", notes: "Establishes death occurrence in India for Saudi pension/beneficiary transfer (NO MEA Apostille)." },
      { country: "UK, USA & Austria Probate", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille (+ Sworn Foreign Translation)", notes: "Used to close foreign bank/investment accounts (for Germany, German Mission verification rules apply instead of Indian MEA Apostille)." },
    ],
    requiredSupportingDocs: [
      "Original Indian Municipal / CRS Death Certificate",
      "Deceased's Passport copy + Claimant ID",
    ],
    commonRejectionPitfalls: [
      "Cremation / Burial ground slip or Hospital certificate submitted instead of Statutory Municipal Death Certificate",
    ],
    steps: [
      { stepNumber: 1, heading: "Claim File Completeness Audit", detail: "Send scans on WhatsApp—we check if Death Certificate, Legal Heir, and Bank Details match one another." },
      { stepNumber: 2, heading: "SDM & MEA Priority Stamping", detail: "Authenticated cleanly in New Delhi." },
      { stepNumber: 3, heading: "Target-Language Certified Translation", detail: "Translated into Arabic, German, French, or required language." },
      { stepNumber: 4, heading: "Insured Delivery", detail: "Dispatched reliably back to your family or authorized claim office." },
    ],
    faqs: [
      {
        question: "What if the death occurred in India while my father was still employed in Saudi Arabia or UAE?",
        answer:
          "You will need his Statutory Indian Municipal Death Certificate, your family's DM-verified Legal Heir (Warisa) Certificate, and Heir Bank Account Details—all authenticated via SDM, Certified Arabic Translation, MEA Normal Attestation, and Royal Saudi Embassy / UAE Embassy legalization (plus MOFA) to claim end-of-service gratuity and GOSI/insurance.",
      },
      {
        question: "Does an Indian Death Certificate going to Saudi Arabia or UAE use MEA Apostille or Embassy Attestation?",
        answer:
          "For Saudi Arabia, UAE, Qatar, and Kuwait, it strictly requires **Notary + Delhi SDM + MEA Normal Attestation + Destination Embassy + MOFA** (never an Apostille sticker). For UK, USA, Europe, Canada, Australia, or Oman, it completes via **MEA Hague Apostille** in 2–3 working days.",
      },
      {
        question: "How quickly can an Indian Death Certificate be translated into Arabic and attested for urgent Saudi GOSI or bank claims?",
        answer:
          "Our New Delhi desk prioritizes bereaved family cases—completing Delhi SDM + MEA Normal Attestation + Certified Arabic Translation + Royal Saudi Embassy legalization in approximately 6 to 10 working days with compassionate step-by-step WhatsApp updates.",
      },
    ],
    ctaHeadline: "Claiming foreign employment gratuity, GOSI, or overseas estate on an Indian Death Certificate?",
    ctaSubcopy: "Chat privately on WhatsApp—we audit your complete bereavement packet so nothing gets bounced abroad.",
    whatsappPrefill: "Hi, we need an Indian Death Certificate apostilled & translated for an overseas claim in: ",
    relatedLinks: [
      { title: "Bank Account Details of Legal Heirs", slug: "/documents/bank-account-details-legal-heirs-apostille", tag: "Payout Proof" },
      { title: "Legal Heir Certificate (LHC)", slug: "/documents/legal-heir-certificate-lhc-apostille", tag: "Heirship" },
    ],
    officialCitations: [
      { label: "CRS Government Death Portal", url: "https://dc.crsorgi.gov.in/" },
    ],
  },
  {
    id: "spec-bank-heirs",
    name: "Bank Account Details of Legal Heirs",
    shortChipLabel: "Heir Bank Details",
    category: "specialized",
    categoryLabel: "Specialized & Sensitive Documents",
    slug: "/documents/bank-account-details-legal-heirs-apostille",
    relatedServiceSlug: "/services/saudi-arabia-death-claim",
    searchKeywords: ["bank account details legal heirs apostille", "swift iban heir verification saudi", "death claim bank letter attestation"],
    h1: "Bank Account Details of Legal Heirs (SWIFT / IFSC) Attestation & Apostille",
    kicker: "Category 5 · Specialized & Sensitive · Foreign Wire Settlement Proof",
    seoTitle: "Legal Heirs Bank Account Details Apostille (SWIFT/IFSC) | FGA",
    metaDescription:
      "Notary, SDM, MEA Attestation & Arabic Translation for Indian Bank Account Confirmation Letters (SWIFT/IFSC) of Legal Heirs in Saudi & overseas claims.",
    humanStoryLead:
      "Once a Saudi Labour Court or foreign insurer approves death compensation, one final paper holds up the wire transfer: proving the Indian Legal Heir's exact Bank Account, IFSC, and Branch SWIFT Code in a legalized format. A fuzzy passbook photocopy gets bounced by Riyadh banks—getting a signed Bank Manager Confirmation Letter notarized, translated, and MEA apostilled avoids international wire reversals.",
    issuingAuthorities: "Bank Branch Manager (Nationalized/Scheduled Commercial Bank in India) on Official Bank Letterhead with Seal & SWIFT Code.",
    hagueRouteSummary: "Signed Bank Letter → Notary + Delhi SDM → MEA Hague Apostille (for Hague countries).",
    nonHagueRouteSummary: "Bank Letter + SDM → Certified Arabic Translation → MEA Normal → Royal Saudi / UAE Embassy → MOFA.",
    specialRuleNote:
      "Ensure the Bank Confirmation Letter explicitly prints: Account Holder Name (matching Passport & Legal Heir Cert), Account Number, IFSC Code, Bank SWIFT/BIC Code, and Branch Officer Employee ID + Wet Seal.",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original stamped Bank Manager Confirmation Letter on Bank Letterhead.",
    destinationExamples: [
      { country: "Saudi Arabia (Compensation Payouts)", countrySlug: "/services/saudi-arabia-death-claim", treatyType: "Embassy & MOFA", pathwaySummary: "Bank Letter → SDM → Arabic Translation → MEA Normal → Royal Saudi Embassy → Saudi MOFA", notes: "Matches Saudi Embassy & Welfare Wing SWIFT payout rules (NO MEA Apostille)." },
      { country: "UAE, UK & USA Estates", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA Normal → UAE Embassy (or MEA Apostille for UK/USA)", notes: "Facilitates direct cross-border remittance to legal beneficiaries." },
    ],
    requiredSupportingDocs: [
      "Original Bank Manager Letter (listing Name, A/c No., IFSC & Bank SWIFT Code)",
      "Heir's Passport/Aadhaar & Legal Heir Certificate copy",
    ],
    commonRejectionPitfalls: [
      "Submitting passbook photocopies missing the Indian Bank's SWIFT/BIC code required for international remittance",
      "Minor spelling mismatch between bank passbook name vs. Legal Heir Certificate",
    ],
    steps: [
      { stepNumber: 1, heading: "Bank Letterhead & SWIFT Check", detail: "Ask us on WhatsApp before visiting your Bank Branch—we share the exact 6-line text the Branch Manager should print." },
      { stepNumber: 2, heading: "Notary, SDM & Arabic Translation", detail: "Translated accurately alongside your Legal Heir packet." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Completed cleanly at New Delhi counters." },
      { stepNumber: 4, heading: "Tracked Return", detail: "Delivered ready to submit with your claim file." },
    ],
    faqs: [
      {
        question: "Why can't I just submit a cancelled cheque instead of a Bank Manager Letter for Saudi Death Claims?",
        answer:
          "Indian cheque leaves list only Account Number and IFSC, NOT the international SWIFT/BIC Code or Bank Manager verification. Foreign remittance desks mandate a signed Bank Confirmation Letter on Bank Letterhead before releasing funds abroad.",
      },
      {
        question: "What exact details must the Indian Bank Manager print on the Legal Heirs’ Bank Account Confirmation Letter?",
        answer:
          "It must be on official bank branch letterhead with circular bank seal and manager employee code, clearly listing the Account Holder(s)’ full name(s) matching Passports, Account Number, IFSC Code, **SWIFT/BIC Code** for international remittance, and active account status.",
      },
      {
        question: "Does a Bank Account Confirmation Letter for Saudi Death Claims need Arabic translation and Saudi Embassy attestation?",
        answer:
          "Yes. For Saudi GOSI, court Diyyah payouts, or Saudi employer end-of-service wire transfers into an Indian family’s bank account, the Bank Manager Letter is processed via Notary + SDM + MEA Normal Attestation + Certified Arabic Translation + Royal Saudi Embassy legalization.",
      },
    ],
    ctaHeadline: "Preparing Legal Heir Bank Account proof for an overseas claim settlement?",
    ctaSubcopy: "Ask on WhatsApp for our Branch Manager SWIFT letter format before going to your bank.",
    whatsappPrefill: "Hi, I need a Legal Heir Bank Account Details Letter (SWIFT/IFSC) apostilled & translated for: ",
    relatedLinks: [
      { title: "Saudi Death Claim Desk", slug: "/services/saudi-arabia-death-claim", tag: "Claims Hub" },
      { title: "Legal Heir Certificate (LHC)", slug: "/documents/legal-heir-certificate-lhc-apostille", tag: "Warisa" },
    ],
    officialCitations: [
      { label: "Embassy of India Riyadh — Consular Claims", url: "https://www.eoiriyadh.gov.in/" },
    ],
  },
  {
    id: "spec-nok",
    name: "Next of Kin (NOK) Certificate",
    shortChipLabel: "Next of Kin (NOK)",
    category: "specialized",
    categoryLabel: "Specialized & Sensitive Documents",
    slug: "/documents/next-of-kin-nok-certificate-apostille",
    relatedServiceSlug: "/services/saudi-arabia-death-claim",
    searchKeywords: ["next of kin certificate apostille", "nok attestation india", "relationship certificate sdm apostille", "defence navy nok"],
    h1: "Next of Kin (NOK) / Family Relationship Certificate Apostille & Attestation",
    kicker: "Category 5 · Specialized & Sensitive · Seafarer, Bereavement & Dependency",
    seoTitle: "Next of Kin (NOK) Certificate Apostille India | FGA",
    metaDescription:
      "MEA Apostille & Embassy Legalization for Indian Next of Kin (NOK) and Tehsildar family relationship certificates for merchant navy & overseas claims.",
    humanStoryLead:
      "Whether a Merchant Navy officer is nominating next-of-kin beneficiaries before joining a European vessel or a family needs proof of kinship for hospital consent or an overseas estate when no separate marriage/birth linkage exists on one paper, a Magistrate/Revenue Next of Kin (NOK) Certificate bridges the relationship legally across borders.",
    issuingAuthorities: "District Magistrate / SDM / Tehsildar (Relationship/NOK Certificate) or Statutory Employer/Shipping Master Verified NOK.",
    hagueRouteSummary: "Official NOK Certificate → Notary + Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM / Home Dept → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–4 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original Magistrate / Employer-sealed NOK Certificate.",
    destinationExamples: [
      { country: "Saudi, UAE & Maritime Flags", countrySlug: "/services/saudi-arabia-death-claim", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA Normal → Saudi/UAE Embassy → MOFA (+ Translation)", notes: "Supports seafarer beneficiary claims & family emergency authorizations." },
      { country: "UK, Canada & EU", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille", notes: "Establishes sibling/parental dependency." },
    ],
    requiredSupportingDocs: [
      "Original Next of Kin / Family Member Relationship Certificate",
      "Passport/ID copies of Principal and NOK",
    ],
    commonRejectionPitfalls: [
      "Handwritten unverified NOK form missing Magistrate or Statutory Authority wet stamp",
    ],
    steps: [
      { stepNumber: 1, heading: "Kinship Authority Audit", detail: "Send a scan on WhatsApp—we check Tehsildar/SDM vs. Shipping/Employer verification readiness." },
      { stepNumber: 2, heading: "Translation (If Regional Language)", detail: "Converted cleanly to English or Arabic matching Passports." },
      { stepNumber: 3, heading: "SDM & MEA Apostille / Embassy", detail: "Completed safely in New Delhi." },
      { stepNumber: 4, heading: "Insured Return", detail: "Shipped tracked anywhere in India or abroad." },
    ],
    faqs: [
      {
        question: "What is the difference between a Legal Heir Certificate and a Next of Kin (NOK) Certificate?",
        answer:
          "A Next of Kin (NOK) or Family Member Certificate proves current living close relatives (used in maritime nominations, medical emergencies, and secondary claims), whereas a Legal Heir (Warisa) Certificate is issued strictly after a person's passing to establish inheritance succession rights.",
      },
      {
        question: "Who issues an official Next of Kin (NOK) / Family Membership Certificate in India accepted by MEA?",
        answer:
          "An official Next of Kin or Family Membership Certificate is issued by your local **Tehsildar, Revenue Officer, Sub-Divisional Magistrate (SDM), or District Collectorate** (or Zila Sainik Board for defence personnel) with an official seal and registration number.",
      },
      {
        question: "How long does MEA Apostille or Gulf Embassy Attestation take on a Next of Kin Certificate?",
        answer:
          "Once issued by the local Revenue/SDM authority in English (or accompanied by a certified English translation), Delhi SDM + MEA Hague Apostille completes in 2–3 working days, and Gulf Embassy legalization takes 5–9 working days.",
      },
    ],
    ctaHeadline: "Need a Next of Kin (NOK) or Family Relationship Certificate apostilled urgently?",
    ctaSubcopy: "Share a scan on WhatsApp—we confirm formatting and finish MEA stamping swiftly.",
    whatsappPrefill: "Hi, I need a Next of Kin (NOK) Certificate apostilled/attested for: ",
    relatedLinks: [
      { title: "Legal Heir Certificate (LHC)", slug: "/documents/legal-heir-certificate-lhc-apostille", tag: "Succession" },
      { title: "Indian Death Certificate", slug: "/documents/indian-death-certificate-apostille", tag: "Estate Claim" },
    ],
    officialCitations: [
      { label: "MEA Apostille Rules", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "spec-pet-health",
    name: "Pet Health Certificate / Veterinary Certificate (For Pet Relocation)",
    shortChipLabel: "Pet Health / Vet Cert",
    category: "specialized",
    categoryLabel: "Specialized & Sensitive Documents",
    slug: "/documents/pet-health-certificate-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["pet health certificate apostille", "pet relocation veterinary attestation", "aqcs animal quarantine noc apostille", "dog cat travel certificate mea"],
    h1: "Pet Health & Veterinary Certificate Apostille (Pet Relocation Abroad)",
    kicker: "Category 5 · Specialized & Sensitive · Tight Travel-Window Pet Relocation",
    seoTitle: "Pet Health & Veterinary Certificate Apostille India | FGA",
    metaDescription:
      "Rapid 24–72 Hr MEA Apostille & Embassy Attestation for Veterinary Pet Health Certificates, Microchip, Rabies Serology & AQCS NOCs for pet travel.",
    humanStoryLead:
      "Relocating with your dog or cat to Europe, Canada, the UK, UAE, or Japan runs on the tightest timeline in all of document legalization: destination countries typically require your Vet Health Certificate to be dated just 5 to 10 days before flight boarding! Missing even 48 hours at Notary, SDM, or MEA means rebooking pet cargo flights. We treat every pet travel file as Priority Express.",
    issuingAuthorities: "Govt Animal Quarantine & Certification Services (AQCS — Ministry of Fisheries, Animal Husbandry & Dairying) and Registered Veterinary Council Doctor (VCI).",
    hagueRouteSummary: "AQCS Export NOC / Govt Vet Health Certificate → Fast-Track Notary + SDM → Express MEA Hague Apostille.",
    nonHagueRouteSummary: "AQCS Vet Health Certificate → SDM → MEA Normal → Destination Embassy (critical for UAE/Middle East pet import permits).",
    specialRuleNote:
      "Confirm Microchip ISO number (15-digit), Rabies Vaccination Lot Number, and RNATT Serology Titre details BEFORE flight week. For EU/Schengen, official EU Annex IV Health Certificate must be signed by an Official Govt Vet (AQCS).",
    typicalTimeline: "1–3 working days EXPRESS (Aligned to 5–10 day airline/quarantine validity window!)",
    originalVsCopyRule: "Original Govt Vet / AQCS Health Certificate (plus Pet Vaccination Book / Rabies Titre Report if requested).",
    destinationExamples: [
      { country: "EU, Italy & France (Annex IV)", countrySlug: "/countries/italy-attestation", treatyType: "Hague Apostille", pathwaySummary: "AQCS Govt Vet Certificate → Express SDM → MEA Apostille", notes: "Usually valid only 10 days from endorsement date before EU arrival! (Germany uses AQCS/Consular Annex IV rules without Indian MEA Apostille.)" },
      { country: "UAE, Saudi & Qatar", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "AQCS Health + Vaccination → MEA → UAE Embassy", notes: "Must align with UAE MOCCAE Pet Import Permit." },
    ],
    requiredSupportingDocs: [
      "Original AQCS Official Vet Health Certificate / VCI Registered Vet Certificate",
      "Pet Microchip ID, Rabies Vaccination Record & Owner Passport copy",
    ],
    commonRejectionPitfalls: [
      "Submitting a private pet clinic certificate without Govt Animal Quarantine (AQCS) endorsement where EU/foreign authorities mandate Official Govt Vet signatures",
      "Applying too early (health certificate expires before arrival) or missing flight countdown",
    ],
    steps: [
      { stepNumber: 1, heading: "Pre-Booking Flight Countdown Plan", detail: "Tell us your pet's flight date on WhatsApp BEFORE visiting AQCS—we reserve same-day Delhi handling slots." },
      { stepNumber: 2, heading: "Express Notary & Delhi SDM", detail: "Cleared within hours upon receiving AQCS-stamped paper." },
      { stepNumber: 3, heading: "Priority MEA Apostille / Embassy Seal", detail: "Immediate submission so you never miss boarding." },
      { stepNumber: 4, heading: "Same-Day Airport/Courier Dispatch", detail: "Digital scan sent immediately; originals delivered safely before departure." },
    ],
    faqs: [
      {
        question: "Why must Pet Health Certificate Apostille be planned strictly around the flight date?",
        answer:
          "Because countries like the EU, UK, UAE, and Japan only accept Health Certificates issued and endorsed within 5 to 10 days prior to arrival. Message us your pet's travel date on WhatsApp ahead of time so we coordinate immediate same-day New Delhi SDM + MEA express processing.",
      },
      {
        question: "Does an international Pet Health Certificate need AQCS (Animal Quarantine) NOC in addition to MEA Apostille?",
        answer:
          "Yes. Every dog or cat flying out of India requires an official **AQCS Export NOC** issued in Delhi, Mumbai, Bengaluru, Chennai, Kolkata, or Hyderabad alongside microchip implantation, rabies titer (RNATT) report, and a Government Veterinarian Health Certificate—we coordinate MEA Apostille tightly inside the strict 7-to-10 day pre-flight window.",
      },
      {
        question: "Can MEA Apostille be done on a Pet Health Certificate signed by a private neighborhood veterinarian?",
        answer:
          "Most foreign customs (EU, UK, UAE, Australia, Singapore) require the export health certificate to be endorsed by a **Government Veterinary Officer / AQCS** rather than solely a private clinic—share your airline and destination pet-import checklist on WhatsApp 3 weeks before travel so nothing misses the flight window.",
      },
    ],
    ctaHeadline: "Relocating with your dog or cat and racing a 5–10 day AQCS Health Certificate deadline?",
    ctaSubcopy: "Tell us your flight date & destination on WhatsApp NOW so we lock in express turnaround.",
    whatsappPrefill: "Hi, URGENT Pet Relocation—I need a Pet Health / Veterinary Certificate apostilled for flight on: ",
    relatedLinks: [
      { title: "Pet Pedigree Certificate Apostille", slug: "/documents/pedigree-certificate-apostille", tag: "Pet Pedigree" },
      { title: "Personal Document Attestation", slug: "/personal-document-attestation", tag: "Owner Docs" },
    ],
    officialCitations: [
      { label: "Animal Quarantine & Certification Services (AQCS India)", url: "https://aqcsindia.gov.in/" },
    ],
  },
  {
    id: "spec-pet-pedigree",
    name: "Pedigree Certificate (For Pets)",
    shortChipLabel: "Pet Pedigree Cert",
    category: "specialized",
    categoryLabel: "Specialized & Sensitive Documents",
    slug: "/documents/pedigree-certificate-apostille",
    relatedServiceSlug: "/personal-document-attestation",
    searchKeywords: ["pet pedigree certificate apostille", "kci pedigree attestation", "kennel club of india export pedigree", "fci pedigree apostille"],
    h1: "Pet Export Pedigree Certificate (KCI / FCI) Apostille & Attestation",
    kicker: "Category 5 · Specialized & Sensitive · Breed Registry & Pet Import Customs",
    seoTitle: "Pet Pedigree Certificate (KCI) Apostille India | FGA",
    metaDescription:
      "Fast MEA Apostille & Embassy Attestation for Kennel Club of India (KCI) & FCI Pet Export Pedigree Certificates for purebred relocation, customs & breed rules.",
    humanStoryLead:
      "Some destination countries enforce strict breed-import exemptions or luxury pet customs duties unless you prove your dog or cat's purebred lineage—most notably certain restricted-breed verification rules or show-dog relocations requiring Kennel Club of India (KCI) Export Pedigrees. Matching the microchip number on the Pedigree to your AQCS Health Certificate prevents hold-ups at customs arrival.",
    issuingAuthorities: "Kennel Club of India (KCI) / FCI Recognized Registry / Official Feline Registry.",
    hagueRouteSummary: "Original KCI Certified Export Pedigree → Notary + Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "Original Pedigree + SDM → MEA Normal → Destination Embassy.",
    typicalTimeline: "2–3 working days (SDM + MEA Route)",
    originalVsCopyRule: "Original wet-signed & embossed Kennel Club of India (KCI) / Export Pedigree Certificate.",
    destinationExamples: [
      { country: "Europe, UK & Australia", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "KCI Pedigree + Notary + SDM → MEA Apostille", notes: "Proves non-prohibited purebred pedigree status & FCI show registry." },
      { country: "UAE & Middle East", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → Embassy", notes: "Supports breed-clearance customs documentation alongside AQCS Vet Certificate." },
    ],
    requiredSupportingDocs: [
      "Original KCI / FCI Export Pedigree Certificate (with microchip number matching vet book)",
      "Pet Owner's Passport copy",
    ],
    commonRejectionPitfalls: [
      "Microchip ID printed on KCI Pedigree not matching the ISO microchip implanted by vet",
      "Submitting unverified local breeder cards instead of official KCI / FCI Certified Export Pedigree",
    ],
    steps: [
      { stepNumber: 1, heading: "KCI / Microchip Cross-Check", detail: "Send scans of both Pedigree & Vaccination Book on WhatsApp to ensure Microchip IDs match." },
      { stepNumber: 2, heading: "Notary & Delhi SDM", detail: "Authenticated carefully without damaging embossed registry seals." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Stamp", detail: "Can run concurrently before your Vet Health flight window opens." },
      { stepNumber: 4, heading: "Insured Return", detail: "Returned safely in rigid protective packaging." },
    ],
    faqs: [
      {
        question: "Can I get my pet's KCI Pedigree Certificate apostilled weeks BEFORE the 10-day Pet Health Certificate window?",
        answer:
          "Yes! Unlike a Vet Health Certificate which expires in 5–10 days, a KCI Pedigree Certificate has no short expiry—getting the Pedigree apostilled well in advance saves precious flight-week time.",
      },
      {
        question: "Must my dog’s KCI (Kennel Club of India) Export Pedigree Certificate be original before MEA Apostille?",
        answer:
          "Yes. Submit the original KCI Export Pedigree Certificate (carrying the official Kennel Club of India seal and microchip/registration number matching your pet’s vaccination book) so Notary + Delhi SDM + MEA Apostille completes cleanly in 2–3 working days.",
      },
      {
        question: "Why do European or Gulf customs ask for an apostilled KCI Pedigree Certificate during pet relocation?",
        answer:
          "Customs authorities in select European and Middle East destinations use an apostilled KCI Pedigree Certificate to verify non-banned breed classification, confirm purebred ownership, and avoid commercial import duty disputes at destination airports.",
      },
    ],
    ctaHeadline: "Exporting a purebred pet or traveling with a KCI / FCI Pedigree Certificate?",
    ctaSubcopy: "Get the Pedigree apostilled ahead of travel week—send a photo on WhatsApp to confirm.",
    whatsappPrefill: "Hi, I need a Pet Pedigree Certificate (KCI/FCI) apostilled or attested for: ",
    relatedLinks: [
      { title: "Pet Health / Veterinary Certificate", slug: "/documents/pet-health-certificate-apostille", tag: "Urgent Health" },
      { title: "Personal Document Attestation", slug: "/personal-document-attestation", tag: "Owner Docs" },
    ],
    officialCitations: [
      { label: "Animal Quarantine & Certification Services (AQCS)", url: "https://aqcsindia.gov.in/" },
    ],
  },
];
