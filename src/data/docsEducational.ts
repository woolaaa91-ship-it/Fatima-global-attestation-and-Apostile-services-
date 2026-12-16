import type { DocumentOption } from "./documentCatalogTypes.ts";

export const EDUCATIONAL_DOCUMENT_OPTIONS: DocumentOption[] = [
  {
    id: "edu-degree-final",
    name: "Degree Certificate (Final/Original)",
    shortChipLabel: "Final Degree",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/degree-certificate-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: [
      "final degree",
      "original degree",
      "convocation certificate",
      "btech degree",
      "bsc degree",
      "bachelor degree",
      "hrd degree",
      "italy dov",
      "germany aps",
    ],
    h1: "Final / Original Degree Certificate Apostille & Attestation",
    kicker: "Category 1 · Educational Documents · Convocation Original",
    seoTitle: "Final Degree Certificate Apostille & HRD Attestation | FGA",
    metaDescription:
      "Get your Indian Degree Certificate apostilled or embassy attested via State HRD or Delhi SDM for Italy DOV, Austria, UAE, Saudi, UK & USA (plus Germany APS).",
    humanStoryLead:
      "When a university hands you your final convocation degree, nobody mentions that the laminated cover or missing registrar seal might stall a European visa slot months later. Whether you are applying for a work permit in Dubai, a Master's seat in Milan, or an EU Blue Card in Berlin, getting the exact pre-authentication stamp right before the MEA counter saves weeks of rework.",
    issuingAuthorities:
      "UGC/AICTE/statutory Indian Universities (State, Central, Deemed, and INI institutions such as IITs/NITs).",
    hagueRouteSummary:
      "Notary + Delhi SDM (2–3 working days) OR State Higher Education HRD (for Italy DOV / Lithuania / Poland) → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary:
      "State HRD / SDM (UAE corporate visas often accept SDM; Qatar Embassy, Kuwait & Saudi Cultural Mission strictly mandate State HRD for degrees) → MEA Normal Attestation → Foreign Embassy → Destination MOFA.",
    specialRuleNote:
      "For Germany, Indian MEA Apostille is NOT accepted (HCCH Article 12 objection)—students require APS India & Anabin/ZAB verification instead; for Italy, Universities & Consulates check whether State HRD or e-Sanad is required for Declaration of Value (DOV).",
    typicalTimeline: "2–3 working days (SDM Route) · 2–4 weeks (State HRD)",
    originalVsCopyRule:
      "Original final convocation certificate required (laminated certificates must be safely unlaminated before MEA stamping).",
    destinationExamples: [
      {
        country: "UAE & Qatar",
        countrySlug: "/countries/uae-mofa-attestation",
        treatyType: "Embassy & MOFA",
        pathwaySummary: "UAE: SDM / HRD → MEA Normal → UAE Embassy → MOFA · Qatar: State HRD (+ Marksheets & Bonafide) → MEA Normal → Qatar Embassy",
        notes: "UAE corporate visas often accept Delhi SDM (HRD for MOE Equivalency/Golden Visa), whereas Embassy of Qatar strictly mandates Issuing-State HRD + Final Marksheets + University Bonafide Letter for degrees.",
      },
      {
        country: "Italy & Spain",
        countrySlug: "/countries/italy-attestation",
        treatyType: "Hague Apostille",
        pathwaySummary: "State HRD / SDM → MEA Apostille → CIMEA / DOV Translation",
        notes: "Italian universities frequently prefer State HRD + Traduttore Giurato Italian translation.",
      },
      {
        country: "Saudi Arabia",
        countrySlug: "/countries/saudi-arabia-attestation",
        treatyType: "Embassy & MOFA",
        pathwaySummary: "State HRD → MEA Normal Attestation → Saudi Cultural Attaché → Royal Saudi Embassy → Saudi MOFA",
        notes: "Indian MEA Apostille is NOT accepted for Saudi Arabia; educational degrees require State HRD (no SDM) plus Cultural Attaché / QVP, Saudi Embassy, and Saudi MOFA.",
      },
    ],
    requiredSupportingDocs: [
      "Original Final Convocation Degree Certificate (front & back unlaminated)",
      "Clear scan of all semester/year mark sheets (required especially for State HRD & Saudi/Kuwait)",
      "Passport first & last page copy (verifies exact name spelling)",
      "University offer letter / visa checklist if applying for State HRD priority",
    ],
    commonRejectionPitfalls: [
      "Plastic hard lamination covering the Registrar's signature on the back",
      "Mismatch between student name/father's name on Degree vs. Passport (Solved via One-and-Same-Person Affidavit)",
      "Unrecognized private/study-centre certificates outside UGC-DEB territorial norms",
    ],
    steps: [
      {
        stepNumber: 1,
        heading: "WhatsApp Scan Check & HRD vs. SDM Selection",
        detail:
          "Share your degree front/back photo and destination country. We confirm immediately whether fast Delhi SDM or State HRD is mandatory for your exact visa category.",
      },
      {
        stepNumber: 2,
        heading: "Safe Unlamination & Pre-Authentication",
        detail:
          "If your degree is laminated, our New Delhi preservation desk removes the heat seal carefully, then completes Notary + SDM or State HRD verification.",
      },
      {
        stepNumber: 3,
        heading: "MEA Apostille Sticker or Normal Attestation",
        detail:
          "Submitted directly through authorized MEA channels in New Delhi for QR-coded Hague Apostille or Normal MEA Attestation.",
      },
      {
        stepNumber: 4,
        heading: "Embassy Legalization / Translation & Tracked Return",
        detail:
          "Where needed, we complete Embassy stamping or Sworn/Certified Translation and dispatch your originals in waterproof protective packaging.",
      },
    ],
    faqs: [
      {
        question: "Can I get my Degree apostilled through Delhi SDM if my university is in another state?",
        answer:
          "Yes, for most Hague countries (USA, UK, Italy, France, Austria, Netherlands, Australia) and standard UAE corporate work visas, Delhi SDM + MEA is accepted nationwide regardless of which state issued the degree. Mandatory State HRD exceptions include Qatar Embassy degrees (which also require Final Marksheets & University Bonafide Letter), Saudi Cultural Attaché (SACM), Kuwait Embassy, UAE MOE Equivalency, and strict Italian/Polish DOV rules — while Germany does not accept Indian MEA Apostille (HCCH Art. 12) and uses APS India / Anabin H+ / ZAB.",
      },
      {
        question: "What if there is a minor initial or surname difference between my Degree and Passport?",
        answer:
          "We draft and legalize a Notary + SDM + MEA apostilled 'One-and-the-Same Person Affidavit' linking your degree roll number and passport details—send scans of both on WhatsApp so we confirm acceptance first.",
      },
      {
        question: "Can a laminated original Degree Certificate be apostilled or embassy-attested without ruining the front?",
        answer:
          "MEA, State HRD, and Foreign Embassies never stamp over plastic lamination. Our Mayur Vihar Phase 1 desk inspects your certificate on WhatsApp first and performs calibrated reverse-side-only lamination release so the printed front remains 100% protected while exposing bare paper on the back for official seals.",
      },
    ],
    ctaHeadline: "Check whether your university degree qualifies for 2–3 Day SDM or needs State HRD.",
    ctaSubcopy: "Send a photo of your degree and passport on WhatsApp for a written step-by-step confirmation.",
    whatsappPrefill: "Hello Fatima Global Attestation, I need help with Final Degree Certificate Apostille/Attestation. Destination country: ",
    relatedLinks: [
      { title: "Full Degree Certificate Guide", slug: "/services/degree-certificate-apostille", tag: "Pillar Guide" },
      { title: "State HRD vs Delhi SDM Comparison", slug: "/services/state-hrd-home-department-attestation", tag: "Authority Route" },
      { title: "Italy DOV & Study Visa Checklist", slug: "/visa-checklist/italy-student-visa", tag: "Student Visa" },
    ],
    officialCitations: [
      { label: "MEA Apostille & Attestation Division", url: "https://mea.gov.in/apostille-menu.htm" },
      { label: "e-Sanad Portal (NIC / MEA)", url: "https://esanad.nic.in/" },
    ],
  },
  {
    id: "edu-provisional-degree",
    name: "Provisional Degree Certificate",
    shortChipLabel: "Provisional Degree",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/provisional-degree-certificate-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: [
      "provisional certificate",
      "pdc apostille",
      "provisional degree attestation",
      "convocation pending",
    ],
    h1: "Provisional Degree Certificate Apostille & Attestation",
    kicker: "Category 1 · Educational Documents · Pre-Convocation Credential",
    seoTitle: "Provisional Degree Certificate Apostille India | FGA",
    metaDescription:
      "Fast MEA Apostille and Embassy Attestation for Indian Provisional Degree Certificates (PDC) when final convocation is pending. Check country acceptance rules.",
    humanStoryLead:
      "Indian universities often schedule annual convocations 6 to 12 months after final exams, leaving fresh graduates with a Provisional Degree Certificate (PDC) right when their European admission deadline or UAE job offer arrives. Knowing which countries accept a PDC versus those that insist on waiting for the final parchment prevents costly courier mistakes.",
    issuingAuthorities:
      "Controller of Examinations (CoE) or Registrar of UGC/AICTE recognized Universities.",
    hagueRouteSummary: "Notary + Delhi SDM (or State HRD where permitted) → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM / State HRD → MEA Normal Attestation → Foreign Embassy (subject to embassy rules).",
    specialRuleNote:
      "Some embassies (including Kuwait and select UAE/Saudi HR departments) reject Provisional Certificates older than 6 months or mandate the Final Convocation Degree. Always check acceptance on WhatsApp first.",
    typicalTimeline: "2–3 working days (SDM + MEA) · Embassy timelines vary",
    originalVsCopyRule: "Original university-signed Provisional Degree Certificate required (online self-downloads must bear wet university registrar/CoE stamp or e-Sanad digital signature).",
    destinationExamples: [
      {
        country: "Germany & UK",
        countrySlug: "/countries/germany-attestation",
        treatyType: "Hague Apostille",
        pathwaySummary: "APS Check / SDM → MEA Apostille",
        notes: "Universities routinely accept PDC initially provided final degree follows before enrolment completion.",
      },
      {
        country: "UAE & Oman",
        countrySlug: "/countries/uae-mofa-attestation",
        treatyType: "Embassy & MOFA",
        pathwaySummary: "SDM → MEA → UAE Embassy (Subject to Validity Window)",
        notes: "UAE Embassy accepts recent PDCs for certain tech roles if final convocation date has not passed.",
      },
    ],
    requiredSupportingDocs: [
      "Original Provisional Degree Certificate signed by CoE/Registrar",
      "Consolidated / final-semester marksheet copy",
      "Passport copy (first and last pages)",
    ],
    commonRejectionPitfalls: [
      "Submitting unsigned provisional downloads from student ERP portals",
      "PDC issued more than 12 months ago when Final Convocation already took place",
    ],
    steps: [
      { stepNumber: 1, heading: "PDC Eligibility & Validity Pre-Check", detail: "We verify the issue date, university signature, and whether your destination embassy accepts a PDC." },
      { stepNumber: 2, heading: "Notary & SDM / HRD Authentication", detail: "Counter-authenticated in New Delhi or at the issuing State Higher Education department." },
      { stepNumber: 3, heading: "MEA Apostille / Normal Attestation", detail: "MEA attaches the Apostille sticker or Normal Attestation stamp on the reverse of the PDC." },
      { stepNumber: 4, heading: "Embassy / Translation & Safe Dispatch", detail: "Completed set is scanned on WhatsApp and returned by insured express courier." },
    ],
    faqs: [
      {
        question: "Can UAE Embassy attest a Provisional Degree Certificate instead of the final degree?",
        answer:
          "UAE Embassy generally prefers the Final Convocation Degree, though recently graduated applicants whose convocation is still pending can sometimes use a freshly issued original PDC backed by final marksheets. Share your PDC scan on WhatsApp before starting so we confirm current embassy acceptance.",
      },
      {
        question: "Can an online downloadable Provisional Certificate from university portal be apostilled?",
        answer:
          "No, MEA requires either the physical original bearing wet Registrar/Controller of Examinations stamp or a verified QR/e-Sanad authentic university extract stamped by the university.",
      },
      {
        question: "Will Italy, UAE, or Saudi Arabia accept a Provisional Degree Certificate instead of the Final Degree?",
        answer:
          "European universities (including Italy for pre-convocation admission) and select UAE private employers accept an apostilled Provisional Degree if it was issued within the last 6–12 months. However, Saudi Arabia (SACM) and Qatar Embassy almost always mandate the Final Convocation Degree—share your offer letter before starting.",
      },
    ],
    ctaHeadline: "Not sure if your Provisional Degree will pass Embassy or VFS scrutiny?",
    ctaSubcopy: "Share a photo of the PDC issue date and target country for an honest answer before you pay.",
    whatsappPrefill: "Hi, I have a Provisional Degree Certificate (PDC) and want to check Apostille/Embassy eligibility for: ",
    relatedLinks: [
      { title: "Consolidated Marksheet Apostille", slug: "/documents/consolidated-marksheet-apostille", tag: "Paired Doc" },
      { title: "Final Degree Certificate Apostille", slug: "/documents/degree-certificate-apostille", tag: "Final Degree" },
      { title: "Apostille Services in India", slug: "/services/apostille", tag: "Core Service" },
    ],
    officialCitations: [
      { label: "MEA Apostille Division", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "edu-masters-pg",
    name: "Master’s / Post Graduate Degree Certificate",
    shortChipLabel: "Master’s / PG Degree",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/masters-post-graduate-degree-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["mba degree", "mtech degree", "msc degree", "ma degree", "post graduate apostille", "pg diploma", "masters attestation"],
    h1: "Master’s / Post Graduate Degree Certificate Apostille & Attestation",
    kicker: "Category 1 · Educational Documents · PG & Master’s",
    seoTitle: "Master's & PG Degree Apostille & Attestation India | FGA",
    metaDescription:
      "Apostille & Embassy Attestation for Indian Master's degrees (M.Tech, MBA, M.Sc, M.A, MCA). Check whether Bachelor's + Master's both need HRD or SDM.",
    humanStoryLead:
      "If you earned your Master's in India and are applying for doctoral research in Europe or senior management roles in the Gulf, embassies often ask an unexpected follow-up: 'Where is the apostilled Bachelor's degree that qualified you for this Master's?' Handling both credentials in a single plan saves you a second courier cycle.",
    issuingAuthorities: "State, Central, Deemed, and Autonomous Institutes of National Importance (IIMs, IITs, NITs, Central Universities).",
    hagueRouteSummary: "Notary + Delhi SDM (or State HRD / e-Sanad) → MEA Hague Apostille.",
    nonHagueRouteSummary: "State HRD / SDM → MEA Normal → UAE/Qatar/Kuwait Embassy → MOFA.",
    specialRuleNote:
      "For Saudi Engineering Council / Qatar UPDA / German PhD admissions, Bachelor's degree verification is often checked alongside the Master's degree.",
    typicalTimeline: "2–3 working days (SDM Route) · 2–4 weeks (State HRD)",
    originalVsCopyRule: "Original Master's / PG convocation degree required.",
    destinationExamples: [
      { country: "Austria & Switzerland", countrySlug: "/countries/austria-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM / HRD → MEA Apostille → Certified German Translation", notes: "PhD & EU Blue Card roles typically ask for Master's degree + transcripts (Note: Germany requires APS/Anabin instead of Indian Apostille)." },
      { country: "Saudi Arabia & UAE", countrySlug: "/countries/saudi-arabia-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "HRD / SDM → MEA → Embassy / QVP", notes: "Senior managerial visas often request attested Master's + Bachelor's together." },
    ],
    requiredSupportingDocs: [
      "Original Master's / PG Degree Certificate",
      "PG semester marksheets & Bachelor's degree copy (needed if State HRD is selected)",
      "Passport front & back copy",
    ],
    commonRejectionPitfalls: [
      "Post Graduate Diplomas (PGDM) from private autonomous bodies lacking AIU/AICTE equivalence note for certain Gulf ministries",
      "Mismatched spelling between Bachelor's and Master's degrees",
    ],
    steps: [
      { stepNumber: 1, heading: "Bachelor's + Master's Eligibility Check", detail: "We confirm whether your destination accepts the PG degree standalone or requires the Bachelor's degree attested too." },
      { stepNumber: 2, heading: "SDM or State HRD Verification", detail: "Routed via Pitampura/State HRD or New Delhi SDM depending on university type and embassy rules." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Stamping", detail: "Affixed with QR Apostille or Normal MEA + Embassy Consular seals." },
      { stepNumber: 4, heading: "Translation & Tracked Return", detail: "Sworn/certified translation added if needed, returned via insured courier." },
    ],
    faqs: [
      {
        question: "Is an autonomous IIM or PGDM diploma eligible for MEA Apostille and UAE Attestation?",
        answer:
          "PGDM certificates from AICTE-approved institutes (or AIU MBA-equivalent programs) can be apostilled via Notary + SDM + MEA for Hague countries. For UAE/Saudi/Qatar labour cards, embassies sometimes request the AICTE approval or AIU Equivalence copy alongside.",
      },
      {
        question: "Do I need to apostille both my Bachelor’s and Master’s Degree for a European Work Visa or Gulf Job?",
        answer:
          "For most European work visas (Netherlands, France, Spain, Poland) and UAE/Saudi job contracts, legalizing your highest relevant qualification (Master’s Degree) is sufficient unless your employer or licensing council explicitly asks for your undergraduate degree chain as well.",
      },
      {
        question: "Does an MBA or M.Tech completed via distance learning qualify for UAE or Qatar Embassy attestation?",
        answer:
          "Distance or online Master’s degrees are accepted for MEA Hague Apostille if awarded by a UGC-DEB recognized university, and UAE private-sector cases are reviewed case-by-case—however, Qatar Embassy and Saudi SACM strictly require regular on-campus mode.",
      },
    ],
    ctaHeadline: "Attesting an MBA, M.Tech, or M.Sc degree for PhD or senior overseas employment?",
    ctaSubcopy: "Check on WhatsApp whether your PG degree alone is enough or if your Bachelor's should travel with it.",
    whatsappPrefill: "Hi, I need Master's / Post Graduate Degree Apostille or Embassy Attestation. Country: ",
    relatedLinks: [
      { title: "AIU Equivalence Certificate Guide", slug: "/documents/aiu-equivalence-certificate-apostille", tag: "PGDM / Foreign Eq." },
      { title: "Final Degree Apostille", slug: "/documents/degree-certificate-apostille", tag: "Bachelor's" },
    ],
    officialCitations: [
      { label: "MEA Apostille Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "edu-phd-doctorate",
    name: "PhD / Doctorate Certificate",
    shortChipLabel: "PhD / Doctorate",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/phd-doctorate-certificate-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["phd apostille", "doctorate attestation", "postdoc visa degree", "research fellowship legalization"],
    h1: "PhD / Doctorate Certificate Apostille & Attestation",
    kicker: "Category 1 · Educational Documents · Doctoral & Postdoc",
    seoTitle: "PhD & Doctorate Certificate Apostille in India | FGA",
    metaDescription:
      "Fast MEA Apostille and Embassy Legalization for Indian PhD / Doctorate degrees for postdoctoral fellowships, academic faculty appointments & EU Blue Cards.",
    humanStoryLead:
      "Postdoctoral fellows and university faculty members moving to Europe, the Middle East, or East Asia rarely have weeks to spare visiting their alma mater's HRD cell while wrapping up lab handovers. Our New Delhi desk handles delicate oversize PhD parchments in acid-free protective sleeves so every seal remains crisp.",
    issuingAuthorities: "Central Universities, IITs, IISc, CSIR/TIFR deemed institutions, and State Universities.",
    hagueRouteSummary: "Notary + Delhi SDM (or State HRD) → MEA Hague Apostille.",
    nonHagueRouteSummary: "State HRD / SDM → MEA Normal → Embassy Attestation (mandatory for Gulf academic appointments).",
    typicalTimeline: "2–3 working days (SDM) · 2–4 weeks (State HRD)",
    originalVsCopyRule: "Original signed doctoral parchment required; non-standard large parchments are safely folded or sleeved per MEA counter rules.",
    destinationExamples: [
      { country: "France & Netherlands", countrySlug: "/countries/france-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille → Traducteur Assermenté (if requested)", notes: "Accepted for Passeport Talent / Highly Skilled Migrant academic hires." },
      { country: "Saudi Arabia & UAE", countrySlug: "/countries/saudi-arabia-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "State HRD → MEA Normal → Saudi Cultural Attaché → Royal Saudi Embassy → Saudi MOFA", notes: "University lecturer roles strictly verify doctoral thesis status and full-time mode (UAE accepts SDM/HRD → MEA → UAE Embassy → UAE MOFA)." },
    ],
    requiredSupportingDocs: [
      "Original PhD / Doctorate Degree Certificate",
      "Provisional award notification / viva-voce letter (helpful if HRD required)",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Oversized rigid cardboard backing or frame that prevents MEA backside sticker application",
      "Submission of PhD notification letter when final convocation degree was already issued",
    ],
    steps: [
      { stepNumber: 1, heading: "Doctoral Format & Backing Check", detail: "Send a photo of front and back so we verify paper condition and pre-check acceptance." },
      { stepNumber: 2, heading: "SDM or State HRD Verification", detail: "Completed with university confirmation where State HRD is specified by the hiring university abroad." },
      { stepNumber: 3, heading: "MEA Apostille / Diplomatic Stamping", detail: "QR-coded MEA Apostille applied cleanly on the designated area." },
      { stepNumber: 4, heading: "Insured Flat-Pack Return", detail: "Returned in rigid moisture-protected flat packaging." },
    ],
    faqs: [
      {
        question: "Do oversized PhD parchments from IITs or Central Universities get damaged during MEA Apostille?",
        answer:
          "At our New Delhi office, oversized doctoral certificates are transported between counters in rigid flat archival sleeves—we never crease or staple your parchment.",
      },
      {
        question: "Do I need State HRD or can Delhi SDM + MEA Apostille authenticate an IIT, NIT, or Central University PhD?",
        answer:
          "For post-doctoral fellowships and academic appointments in the USA, UK, Canada, France, Netherlands, and Australia, Notary + Delhi SDM + MEA Apostille finishes in 2–3 working days. For Saudi academic faculty visas (SACM) or strict Italian DOV postings, home-state HRD or university registrar verification is used.",
      },
      {
        question: "How is a large-format rolled PhD degree shipped safely without creasing the university seal?",
        answer:
          "Never fold a PhD parchment. We pack oversized IIT/Central University doctorates flat inside custom reinforced rigid sleeves or crush-proof archival tubes with moisture protection and insured courier tracking both ways.",
      },
    ],
    ctaHeadline: "Heading abroad for a Postdoc fellowship or University Faculty appointment?",
    ctaSubcopy: "Share a scan of your PhD parchment and appointment country for exact HRD vs. SDM guidance.",
    whatsappPrefill: "Hi, I need my PhD / Doctorate Certificate apostilled/attested. Destination country: ",
    relatedLinks: [
      { title: "Document Safety Protocol", slug: "/document-safety", tag: "Original Care" },
      { title: "Degree Certificate Apostille", slug: "/services/degree-certificate-apostille", tag: "Education Guide" },
    ],
    officialCitations: [
      { label: "MEA Apostille Manual", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "edu-diploma",
    name: "Diploma Certificate",
    shortChipLabel: "Diploma Certificate",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/diploma-certificate-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["polytechnic diploma", "technical diploma apostille", "iti certificate", "nursing diploma gnm", "msbte", "dte"],
    h1: "Diploma Certificate (Polytechnic, GNM, Technical) Apostille & Attestation",
    kicker: "Category 1 · Educational Documents · Technical & Vocational Diplomas",
    seoTitle: "Diploma Certificate Apostille & Embassy Attestation | FGA",
    metaDescription:
      "Apostille & Embassy Attestation for Indian Polytechnic, GNM Nursing, ITI & Vocational Diploma certificates. Check Govt Board vs Private Institute eligibility.",
    humanStoryLead:
      "Technicians, nurses, and hospitality staff holding 3-year Polytechnic, GNM, or NCVT diplomas often hit a surprise wall: private skill-centre certificates aren't treated the same as State Board of Technical Education (MSBTE, DTE, PSBTE) diplomas at MEA counters. Telling the two apart on WhatsApp before you pay saves both money and visa time.",
    issuingAuthorities:
      "State Boards of Technical Education (MSBTE, BTEUP, DOTE, SCTEVT), Nursing Councils (GNM), NCVT / SCVT ITI, and University Diploma Departments.",
    hagueRouteSummary: "Notary + Delhi SDM (or State Technical Education HRD) → MEA Hague Apostille.",
    nonHagueRouteSummary: "State HRD / SDM → MEA Normal → GCC Embassy Legalization.",
    specialRuleNote:
      "Only Diplomas issued by Government-recognized Statutory Boards, Councils, or Universities qualify for direct MEA Educational Apostille/Attestation. Private unregistered trust/society certificates cannot be stamped directly as Govt degrees.",
    typicalTimeline: "2–4 working days (SDM) · 2–4 weeks (State Technical HRD)",
    originalVsCopyRule: "Original Board-sealed Diploma Certificate required.",
    destinationExamples: [
      { country: "Israel & Romania", countrySlug: "/visa-checklist/israel-work-visa", treatyType: "Hague Apostille", pathwaySummary: "Notary + SDM → MEA Apostille", notes: "Used heavily for caregiver, construction, and technical work visas." },
      { country: "UAE, Qatar & Kuwait", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM / HRD → MEA → Embassy → MOFA", notes: "Polytechnic / Engineering diplomas enable technician-grade visa designation." },
    ],
    requiredSupportingDocs: [
      "Original Diploma Certificate",
      "Final-year marksheet copy",
      "Passport front & back copy",
    ],
    commonRejectionPitfalls: [
      "Private unregistered computer-institute / trade diplomas rejected by MEA as non-statutory",
      "Missing State Board hologram or Principal/Secretary signatures",
    ],
    steps: [
      { stepNumber: 1, heading: "Board Recognition Scan Verification", detail: "We verify whether your issuing institute is under a recognized State Technical Board, Nursing Council, or University." },
      { stepNumber: 2, heading: "Notary + SDM / Technical HRD", detail: "Counter-verified under the appropriate regional/state channel." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Seal", detail: "Stamped at MEA New Delhi and relevant diplomatic mission." },
      { stepNumber: 4, heading: "Safe Insured Return", detail: "Delivered with tracking across India or overseas." },
    ],
    faqs: [
      {
        question: "Can an NCVT ITI National Trade Certificate or 3-year Polytechnic Diploma be apostilled?",
        answer:
          "Yes—both NCVT/SCVT ITI trade certificates and 3-year Polytechnic Diplomas from State Technical Education Boards are recognized government credentials eligible for Notary + SDM/HRD + MEA Apostille or Gulf Embassy Attestation.",
      },
      {
        question: "Are State Technical Board (MSBTE, DTE, BTEUP) Polytechnic Diplomas accepted for Gulf Embassy Attestation?",
        answer:
          "Yes. Recognized 3-year Polytechnic Diplomas and 2-year NCVT ITI Trade Certificates can be legally processed through State Technical Education Board / Issuing-State HRD (strictly mandatory for Saudi, Qatar, and Kuwait; Delhi SDM is accepted for select UAE private-sector filings) → MEA Normal Attestation → Destination Embassy for technical and engineering visas.",
      },
      {
        question: "Can a 6-month private institute software or computer diploma be MEA Apostilled?",
        answer:
          "No. MEA New Delhi only authenticates diplomas awarded by government-recognized universities, State Technical Education Boards, AICTE/NCVT/SCVT bodies, or statutory councils—unrecognized private coaching certificates are rejected at pre-authentication.",
      },
    ],
    ctaHeadline: "Unsure if your Polytechnic, GNM, or Vocational Diploma qualifies for MEA stamping?",
    ctaSubcopy: "Send a photo of the board seal on WhatsApp for an instant eligibility confirmation.",
    whatsappPrefill: "Hi, please check if my Diploma Certificate is eligible for Apostille / Embassy Attestation: ",
    relatedLinks: [
      { title: "Nursing & Medical Registration Certificate", slug: "/documents/nursing-pharmacy-medical-registration-apostille", tag: "Healthcare" },
      { title: "Israel Work Visa Checklist", slug: "/visa-checklist/israel-work-visa", tag: "Caregiver / Trade" },
    ],
    officialCitations: [
      { label: "MEA Eligible Documents Overview", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "edu-consolidated-marksheet",
    name: "Consolidated Marksheet",
    shortChipLabel: "Consolidated Marksheet",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/consolidated-marksheet-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["consolidated marksheet apostille", "final year statement of marks", "cimea marksheet", "italy dov marksheet"],
    h1: "Consolidated Marksheet Apostille & Attestation in India",
    kicker: "Category 1 · Educational Documents · Cumulative Academic Record",
    seoTitle: "Consolidated Marksheet Apostille & Attestation | FGA",
    metaDescription:
      "Fast MEA Apostille & Embassy Attestation for Indian Consolidated Marksheets. Essential for Italy DOV/CIMEA, Germany APS, Australia skills assessment & Gulf HR.",
    humanStoryLead:
      "A Consolidated Marksheet summarizes your entire 3- or 4-year academic record on one sheet, making it the first document foreign admissions officers check right after your Degree. Note that if you need translation into Italian, German, or French, translating the Consolidated Marksheet instead of 8 individual semester cards can cut translation costs dramatically.",
    issuingAuthorities: "University Registrar / Controller of Examinations (State, Central, Deemed, and Autonomous Universities).",
    hagueRouteSummary: "Notary + Delhi SDM (or State HRD) → MEA Hague Apostille → Sworn/Certified Translation (if applicable).",
    nonHagueRouteSummary: "HRD / SDM → MEA Normal → Embassy Attestation (some GCC embassies require Degree + Marksheet together).",
    typicalTimeline: "2–3 working days (SDM) · 2–4 weeks (State HRD)",
    originalVsCopyRule: "Original embossed/signed Consolidated Marksheet (with back printing checked for existing seals).",
    destinationExamples: [
      { country: "Italy (DOV / CIMEA)", countrySlug: "/countries/italy-attestation", treatyType: "Hague Apostille", pathwaySummary: "HRD / SDM → MEA Apostille → Italian Translation", notes: "Consulates ask for Degree + Consolidated Marksheet both apostilled and translated." },
      { country: "UAE & Kuwait", countrySlug: "/countries/kuwait-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "HRD + MEA → Embassy (often paired with Degree)", notes: "Kuwait Embassy strictly verifies marksheets alongside the Degree during HRD." },
    ],
    requiredSupportingDocs: [
      "Original Consolidated Marksheet",
      "Copy of Final / Provisional Degree Certificate",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Original back side completely filled with small-font university grading legends leaving limited clear margin—we verify placement first",
      "Photocopy/self-printed online grade cards without Registrar wet ink stamp",
    ],
    steps: [
      { stepNumber: 1, heading: "Marksheet Margin & Seal Inspection", detail: "We inspect front/back layout so MEA stamps do not obscure grading rules or QR codes." },
      { stepNumber: 2, heading: "SDM or State HRD Authentication", detail: "Matched with your target embassy or university rule." },
      { stepNumber: 3, heading: "MEA Apostille / Consular Attestation", detail: "Applied officially in New Delhi." },
      { stepNumber: 4, heading: "Optional Language Translation & Return", detail: "Paired with mirror-layout Italian, German, French, or Arabic translation if requested." },
    ],
    faqs: [
      {
        question: "Should I apostille my Consolidated Marksheet OR all 8 individual semester marksheets?",
        answer:
          "Unless your university or employer explicitly lists 'All Individual Semester Marksheets', apostilling the single Consolidated Marksheet alongside your Final Degree satisfies over 90% of Italy DOV, Germany, UK, and Australia requirements at much lower cost.",
      },
      {
        question: "Does Qatar or Italy DOV require the Consolidated Marksheet alongside the Original Degree?",
        answer:
          "Yes. Qatar Embassy New Delhi strictly mandates the Final/Consolidated Marksheet together with the Original Degree and University Bonafide Letter. Italian Consulates also require apostilled marksheets/transcripts alongside the Degree for Declaration of Value (DOV) filing.",
      },
      {
        question: "What if my university printed a Provisional Consolidated Marksheet without the Controller of Examinations signature?",
        answer:
          "Unsigned web downloads or student-portal printouts are rejected by MEA and State HRD. Your Consolidated Marksheet must carry the original university seal and wet signature (or verifiable QR-based e-Sanad digital credential).",
      },
    ],
    ctaHeadline: "Check whether your Consolidated Marksheet needs apostilling alongside your Degree.",
    ctaSubcopy: "Send a front-and-back photo on WhatsApp to confirm layout and destination rules.",
    whatsappPrefill: "Hi, I need Consolidated Marksheet Apostille/Attestation assistance. Country: ",
    relatedLinks: [
      { title: "Individual Semester Marksheets", slug: "/documents/semester-wise-individual-marksheets-apostille", tag: "Semester Wise" },
      { title: "Academic Transcripts Apostille", slug: "/documents/academic-transcripts-apostille", tag: "Sealed Transcript" },
    ],
    officialCitations: [
      { label: "MEA Apostille Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "edu-semester-marksheets",
    name: "Semester-wise / Individual Mark Sheets",
    shortChipLabel: "Semester Marksheets",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/semester-wise-individual-marksheets-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["semester marksheets", "individual marksheet apostille", "all 8 marksheets", "year wise marksheet attestation"],
    h1: "Semester-Wise / Individual Mark Sheets Apostille & Attestation",
    kicker: "Category 1 · Educational Documents · Multi-Sheet Sets",
    seoTitle: "Semester-Wise Mark Sheets Apostille & Attestation | FGA",
    metaDescription:
      "Multi-document MEA Apostille & Embassy Attestation for Indian semester-wise individual marksheets. Safe bundled handling with transparent per-sheet quotes.",
    humanStoryLead:
      "Some universities never issue a single-page consolidated marksheet, leaving engineering or medical graduates with 6, 8, or even 10 separate semester cards. Because each physical sheet carries its own government apostille or embassy fee, knowing how to legally bind or check whether a University Transcript can replace 8 individual stamps can save thousands of rupees.",
    issuingAuthorities: "University Examination Wing / Affiliated Autonomous Colleges.",
    hagueRouteSummary: "Each required original marksheet undergoes Notary + SDM/HRD → MEA Apostille (or attested as official university Transcript booklet).",
    nonHagueRouteSummary: "Required individual sheets undergo SDM/HRD → MEA Normal → Embassy Attestation.",
    typicalTimeline: "2–4 working days (SDM Route)",
    originalVsCopyRule: "Original semester marksheets required; laminated cards must be unlaminated prior to stamping.",
    destinationExamples: [
      { country: "Austria & Czechia", countrySlug: "/countries/austria-attestation", treatyType: "Hague Apostille", pathwaySummary: "Verify if Consolidated / Transcript suffices → MEA Apostille", notes: "Always confirm if university accepts an apostilled Transcript instead of 8 separate sheets." },
      { country: "Saudi & Kuwait (HRD)", countrySlug: "/countries/kuwait-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Marksheets used as HRD verification enclosures", notes: "In many HRD workflows, only the Degree is stamped while marksheets travel as supporting copies." },
    ],
    requiredSupportingDocs: [
      "Original semester/year marksheets to be attested",
      "Final/Provisional Degree copy",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Unnecessarily apostilling all 8 sheets when the employer only wanted the Degree",
      "Laminated semester cards or internet-printout provisional grade reports without Registrar seal",
    ],
    steps: [
      { stepNumber: 1, heading: "Count & Necessity Audit", detail: "We review your visa letter to see if all sheets truly need stamping or if only Degree + Final Marksheet is needed." },
      { stepNumber: 2, heading: "Batch Pre-Authentication", detail: "Processed neatly together so every sheet returns in chronological sequence." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Stamping", detail: "Each sheet receives its own official MEA QR sticker or Consular stamp." },
      { stepNumber: 4, heading: "Tracked Bundled Return", detail: "Archived in protective sleeves and shipped via insured express courier." },
    ],
    faqs: [
      {
        question: "Do I pay full fees for each individual semester marksheet?",
        answer:
          "Yes, the Ministry of External Affairs (MEA) charges per physical certificate stamped. However, we offer bundled multi-document coordination discounts and will tell you honestly on WhatsApp if your destination accepts a single Sealed Transcript instead.",
      },
      {
        question: "If I have backlog or supplementary marksheets, do those also need to be apostilled?",
        answer:
          "Foreign universities and credential evaluators (like Italy DOV or European NARIC offices) expect a complete pass record for every semester. You only need to submit the final passing marksheet for each semester—though keep original attempt records handy if requested.",
      },
      {
        question: "How can I avoid paying Apostille charges on 8 separate marksheets?",
        answer:
          "Ask your university’s Examination Branch if they issue a single official Consolidated Marksheet or 2-page Academic Transcript summarizing all semesters. Legalizing one Consolidated Marksheet instead of 8 individual sheets typically saves 70%+ in statutory and handling fees.",
      },
    ],
    ctaHeadline: "Have 6 to 8 semester marksheets and want to avoid unnecessary per-sheet fees?",
    ctaSubcopy: "Share your visa checklist on WhatsApp and we will confirm the exact minimum documents required.",
    whatsappPrefill: "Hi, I have multiple semester-wise marksheets to apostille/attest. Please advise the minimum needed for: ",
    relatedLinks: [
      { title: "Sealed Academic Transcripts", slug: "/documents/academic-transcripts-apostille", tag: "Single Booklet" },
      { title: "Consolidated Marksheet Guide", slug: "/documents/consolidated-marksheet-apostille", tag: "Summary Sheet" },
    ],
    officialCitations: [
      { label: "MEA Fee & Submission Overview", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "edu-class-10-ssc",
    name: "Class 10th Certificate (SSC / Matriculation)",
    shortChipLabel: "Class 10th (SSC)",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/class-10th-ssc-certificate-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["10th certificate apostille", "ssc matriculation attestation", "cbse 10th", "icse 10th", "sslc apostille"],
    h1: "Class 10th (SSC / CBSE / ICSE / SSLC) Certificate Apostille & Attestation",
    kicker: "Category 1 · Educational Documents · Secondary School Proof",
    seoTitle: "Class 10th SSC / CBSE Certificate Apostille India | FGA",
    metaDescription:
      "Fast MEA Apostille & Embassy Attestation for CBSE, ICSE & State Board Class 10th (SSC / SSLC) certificates. Also used for Birth Date & Family Name proof.",
    humanStoryLead:
      "Class 10th (SSC/CBSE/ICSE) certificates do double duty in global immigration: universities check them for 10+2 foundation verification, and European consulates rely on them as secondary Date-of-Birth or Parentage proof when an older municipal Birth Certificate is unavailable.",
    issuingAuthorities:
      "CBSE, CISCE (ICSE), NIOS, and State Secondary Education Boards (Maharashtra SSC, UP Board, Karnataka SSLC, Kerala Pareeksha Bhavan, PSEB, etc.).",
    hagueRouteSummary: "Notary + Delhi SDM (or State HRD / e-Sanad for CBSE) → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM / State HRD → MEA Normal → Foreign Embassy Legalization.",
    specialRuleNote:
      "CBSE Class 10th certificates issued via DigiLocker/CBSE records often support e-Sanad digital verification as well as physical original MEA Apostille.",
    typicalTimeline: "2–3 working days (SDM) · CBSE e-Sanad fast check available",
    originalVsCopyRule: "Original Board Passing Certificate / Marks-cum-Certificate required.",
    destinationExamples: [
      { country: "Italy & Poland", countrySlug: "/countries/italy-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM / HRD → MEA Apostille", notes: "Italy DOV often asks for 10th & 12th alongside Degree to prove 12 years of schooling." },
      { country: "UAE & Qatar", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → UAE Embassy → MOFA", notes: "Requested for technical/non-graduate trade work permits." },
    ],
    requiredSupportingDocs: [
      "Original Class 10th Passing Certificate (or combined Marksheet-cum-Certificate)",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Heavy school-era heat lamination on SSLC/SSC cards covering board QR or seals",
      "Submitting Admit Card instead of final Passing Certificate",
    ],
    steps: [
      { stepNumber: 1, heading: "Board Certificate & Lamination Check", detail: "Confirm whether you hold a single Marks-cum-Certificate (CBSE 2019+) or separate Passing Certificate + Marksheet." },
      { stepNumber: 2, heading: "Safe Unlamination (if laminated) & SDM/HRD", detail: "Lamination safely peeled without damaging ink, followed by SDM or State HRD verification." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Stamping", detail: "Processed at MEA New Delhi and embassy if Non-Hague." },
      { stepNumber: 4, heading: "Protected Return Courier", detail: "Shipped back in stiff archival sleeves." },
    ],
    faqs: [
      {
        question: "My 10th certificate is heavily laminated from school days—can it still be apostilled?",
        answer:
          "Yes, almost 70% of 10th/12th certificates we receive are laminated. MEA scanners reject laminated plastic covers, so our New Delhi desk safely peels the lamination first using controlled thermal tools before stamping.",
      },
      {
        question: "Can my Class 10th CBSE or ICSE Marksheet-cum-Passing Certificate serve as Date of Birth proof for Apostille?",
        answer:
          "Yes, many universities and visa officers accept an apostilled Class 10th certificate as secondary Date of Birth verification, though European civil registries (Italy, Spain, Portugal) still require a separate Municipal Birth Certificate for residency or marriage.",
      },
      {
        question: "Can CBSE Class 10th certificates issued after 2004 be apostilled online via e-Sanad?",
        answer:
          "Yes. Because CBSE is digitally integrated with DigiLocker/NAD and e-Sanad, eligible post-2004 CBSE Class 10th records can be processed cleanly—or completed physically via Delhi SDM + MEA in 2–3 working days when an original paper sticker is required.",
      },
    ],
    ctaHeadline: "Need your Class 10th certificate for Italy 12-Year Schooling Proof, Trades Visa, or Birth Verification?",
    ctaSubcopy: "Send a photo on WhatsApp—even if laminated—and we will handle unlamination plus MEA stamping.",
    whatsappPrefill: "Hi, I need Class 10th (SSC/CBSE/ICSE) Certificate Apostille/Attestation. Destination: ",
    relatedLinks: [
      { title: "Class 12th Certificate Apostille", slug: "/documents/class-12th-hsc-certificate-apostille", tag: "HSC / 10+2" },
      { title: "Lamination Removal Guide", slug: "/guides/remove-lamination", tag: "Lamination Safety" },
    ],
    officialCitations: [
      { label: "e-Sanad CBSE Digital Verification", url: "https://esanad.nic.in/" },
    ],
  },
  {
    id: "edu-class-12-hsc",
    name: "Class 12th Certificate (HSC / Intermediate)",
    shortChipLabel: "Class 12th (HSC)",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/class-12th-hsc-certificate-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["12th certificate apostille", "hsc intermediate", "cbse 12th", "isc 12th", "high school apostille"],
    h1: "Class 12th (HSC / CBSE / ISC / Intermediate) Apostille & Attestation",
    kicker: "Category 1 · Educational Documents · Undergraduate Entry",
    seoTitle: "Class 12th HSC / CBSE Apostille & Attestation India | FGA",
    metaDescription:
      "Fast MEA Apostille & Embassy Attestation for Class 12th (HSC, CBSE, CISCE/ISC, Pre-University PUC) certificates for overseas Bachelor's admissions & visas.",
    humanStoryLead:
      "Students applying directly for Bachelor's programs in Italy, Austria, Poland, Lithuania, or Russia almost always have to apostille their Class 12th Marksheet and Passing Certificate before their first visa interview (note: Germany requires APS India verification rather than an Indian MEA Apostille). Since CBSE and State Boards issue separate Marksheets and Migration/Passing sheets in certain years, checking which sheets the foreign university requires avoids last-minute surprises.",
    issuingAuthorities: "CBSE, CISCE (ISC), NIOS, and State Intermediate / PU / Higher Secondary Boards.",
    hagueRouteSummary: "Notary + Delhi SDM (or State HRD where specified by European DOV/NAWA) → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM / State HRD → MEA Normal → Foreign Embassy.",
    typicalTimeline: "2–3 working days (SDM) · 2–3 weeks (State HRD)",
    originalVsCopyRule: "Original Board Marksheet / Passing Certificate required (note: recent CBSE 12th has combined marksheet-cum-passing certificate).",
    destinationExamples: [
      { country: "Poland & Lithuania", countrySlug: "/countries/poland-attestation", treatyType: "Hague Apostille", pathwaySummary: "State HRD / SDM → MEA Apostille", notes: "Mandatory for NAWA recognition & student visa VFS appointments." },
      { country: "Austria & Russia", countrySlug: "/countries/austria-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille → Translation", notes: "Heavy demand every August–September for MBBS & Engineering freshmen." },
    ],
    requiredSupportingDocs: [
      "Original Class 12th Certificate / Marksheet",
      "Passport front & back copy",
      "University offer letter (helpful for State HRD prioritization)",
    ],
    commonRejectionPitfalls: [
      "Laminated marksheet covering board QR seal",
      "Mistaking Provisional School Certificate for the Official Board Certificate",
    ],
    steps: [
      { stepNumber: 1, heading: "CBSE vs. State Board Verification Check", detail: "Confirm whether your CBSE/State Board sheet supports rapid SDM or requires State Higher Secondary HRD." },
      { stepNumber: 2, heading: "Safe Unlamination & Authentication", detail: "Processed smoothly at our Mayur Vihar Phase 1 desk." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Seal", detail: "QR-coded Apostille or Normal MEA + Embassy seal applied." },
      { stepNumber: 4, heading: "Express Return Before Admission Cutoff", detail: "Returned via tracked BlueDart/DTDC/DHL." },
    ],
    faqs: [
      {
        question: "For MBBS admissions in Russia, Georgia, or Kazakhstan, do I need 12th marksheet apostilled?",
        answer:
          "Yes—medical universities in Russia, Georgia, Uzbekistan, and Kazakhstan routinely mandate MEA Apostille on your Class 12th Marksheet (and often Birth Certificate + HIV/Medical Report). SDM + MEA Apostille completes in 2–3 working days.",
      },
      {
        question: "Which Class 12th document needs Apostille—the Marksheet, the Passing Certificate, or both?",
        answer:
          "For CBSE (2019 onward), the combined Marksheet-cum-Certificate is one single document. For older CBSE, ISC, or State Boards (Maharashtra HSC, UP Board, Tamil Nadu, Kerala HSE) that issued separate Marksheet and Passing Certificates, check your foreign university checklist—medical admissions abroad usually require the Marksheet showing PCB marks.",
      },
      {
        question: "How fast can Class 12th HSC Apostille be completed for urgent MBBS or Bachelor’s intake deadlines?",
        answer:
          "Via Notary + Delhi SDM + MEA Hague Apostille, Class 12th certificates are completed in 2 to 3 working days at our New Delhi desk (with the official MEA statutory fee of ₹50 transparently itemized).",
      },
    ],
    ctaHeadline: "Applying for a foreign Bachelor's, MBBS, or Engineering program with your Class 12th results?",
    ctaSubcopy: "Share your 12th Board marksheet photo and offer letter on WhatsApp to confirm the fastest route.",
    whatsappPrefill: "Hi, I need Class 12th (HSC/CBSE/PUC) Apostille/Attestation assistance. Country: ",
    relatedLinks: [
      { title: "e-Sanad Digital Verification", slug: "/documents/esanad-digital-documents-apostille", tag: "CBSE Digital" },
      { title: "Class 10th Certificate Guide", slug: "/documents/class-10th-ssc-certificate-apostille", tag: "Secondary" },
    ],
    officialCitations: [
      { label: "MEA Apostille Portal", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "edu-academic-transcripts",
    name: "Academic Transcripts (Sealed by University)",
    shortChipLabel: "Academic Transcripts",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/academic-transcripts-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["sealed transcript apostille", "university transcript attestation", "wes transcript", "cimea transcript", "official transcript"],
    h1: "Academic Transcripts (University Sealed) Apostille & Attestation",
    kicker: "Category 1 · Educational Documents · Official Sealed Record",
    seoTitle: "University Academic Transcripts Apostille India | FGA",
    metaDescription:
      "How to apostille or attest Indian University Academic Transcripts without invalidating university seals. Guidance for closed vs open envelopes & WES/CIMEA.",
    humanStoryLead:
      "Academic Transcripts create a classic catch-22: WES or foreign admissions demand a sealed envelope from the university, yet MEA officers cannot stick an Apostille onto the outside of a closed brown envelope—they have to stamp the official transcript paper inside. Knowing when to ask your university for a duplicate unsealed set for MEA saves you from breaking the wrong seal.",
    issuingAuthorities: "University Registrar / Controller of Examinations.",
    hagueRouteSummary: "Unsealed original University Transcript → Notary + Delhi SDM (or HRD) → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "Original University Transcript → HRD / SDM → MEA Normal → Embassy Legalization.",
    specialRuleNote:
      "Never mail a sealed WES-intended envelope for physical Apostille without keeping a second copy—MEA counters require physically opening/accessing the inner pages to stamp.",
    typicalTimeline: "2–3 working days (SDM Route)",
    originalVsCopyRule: "Original University-signed Transcript pages (loose or stitched) with clear blank margin for MEA sticker.",
    destinationExamples: [
      { country: "USA & Canada", countrySlug: "/countries/usa-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille on Open Official Copy", notes: "WES takes sealed envelopes directly, while state licensing boards often request MEA Apostilled open transcripts." },
      { country: "Italy & France", countrySlug: "/countries/italy-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM / HRD → MEA Apostille → Translation", notes: "Single official transcript frequently replaces attesting 8 separate semester cards." },
    ],
    requiredSupportingDocs: [
      "Original University-issued Academic Transcript pages",
      "Copy of Final Degree Certificate",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Sending a sealed envelope expecting MEA to stamp the outside paper flap",
      "College-letterhead informal marks tables instead of University Registrar-signed transcripts",
    ],
    steps: [
      { stepNumber: 1, heading: "Sealed vs. Apostille Copy Verification", detail: "We confirm with your destination checklist whether the Apostille goes on an open original transcript." },
      { stepNumber: 2, heading: "Multi-Page Stitching & Pre-Authentication", detail: "Transcript pages are notarized/SDM verified neatly as a single cohesive document set." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Endorsement", detail: "MEA attaches its Apostille sticker onto the stamped page." },
      { stepNumber: 4, heading: "Insured Return Shipping", detail: "Returned flat and crease-free via tracked courier." },
    ],
    faqs: [
      {
        question: "Can MEA put an Apostille sticker directly on a sealed university envelope without opening it?",
        answer:
          "No. Official MEA policy prohibits stamping sealed envelopes because officers must inspect the underlying university signatures. Order two sets from your university if you need one closed envelope for WES and one unsealed set for MEA Apostille.",
      },
      {
        question: "Should I open my university’s sealed Transcript envelope before sending it for MEA Apostille?",
        answer:
          "Never break a university seal meant for WES or direct admission without confirming first. MEA cannot stamp the outside of a closed envelope—they must stamp the actual transcript sheets inside. If you need both WES and MEA Apostille, request two official sets from your university.",
      },
      {
        question: "If my Academic Transcript is 4 pages stapled together, does MEA put one Apostille sticker or four?",
        answer:
          "When a multi-page university transcript is officially bound, ribboned, or sequentially numbered by the Registrar as one single document set, MEA typically affixes one Apostille sticker on the final page covering the bound set—confirming exact page binding on WhatsApp saves unnecessary per-page fees.",
      },
    ],
    ctaHeadline: "Have a sealed University Transcript and unsure whether to open it for Apostille?",
    ctaSubcopy: "Chat with our Delhi desk BEFORE breaking any university seal—we will confirm what your embassy requires.",
    whatsappPrefill: "Hi, I have an Academic Transcript (sealed/open) and need Apostille guidance for: ",
    relatedLinks: [
      { title: "Consolidated Marksheet Guide", slug: "/documents/consolidated-marksheet-apostille", tag: "Single Sheet" },
      { title: "Degree Certificate Apostille", slug: "/services/degree-certificate-apostille", tag: "Core Education" },
    ],
    officialCitations: [
      { label: "MEA Document Inspection Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "edu-transfer-certificate",
    name: "Transfer Certificate (TC) / School Leaving Certificate (SLC)",
    shortChipLabel: "TC / Leaving Cert",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/transfer-certificate-slc-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["transfer certificate apostille", "school leaving certificate", "slc attestation", "lc apostille uae", "school admission abroad"],
    h1: "Transfer Certificate (TC) / School Leaving Certificate (SLC) Apostille & Attestation",
    kicker: "Category 1 · Educational Documents · School Admissions Abroad",
    seoTitle: "Transfer Certificate (TC / SLC) Apostille & Attestation | FGA",
    metaDescription:
      "Fast MEA Apostille & UAE/Qatar/Saudi Embassy Attestation for Indian School Transfer Certificates (TC / SLC) for children joining schools abroad.",
    humanStoryLead:
      "Moving with your family means enrolling your children in a new school abroad—and KHDA/ADEK schools in the UAE, Ministry schools in Qatar, or international schools in Europe frequently refuse seat confirmation unless your child's Indian School Transfer Certificate (TC) carries Home/SDM, MEA, and Embassy stamps.",
    issuingAuthorities: "School Principal + District Education Officer (DEO) / CBSE Regional Office / State Education Inspector (crucial for certain Gulf routes).",
    hagueRouteSummary: "DEO / Principal Signature + Notary + Delhi SDM → MEA Hague Apostille.",
    nonHagueRouteSummary: "DEO Countersign (recommended for CBSE/ICSE TC to UAE/Qatar/Saudi) → SDM/State Education Dept → MEA Normal → Embassy → MOFA.",
    specialRuleNote:
      "For UAE/KHDA and Saudi school transfers, a Principal-only TC without District Education Officer (DEO) or CBSE Regional countersignature is sometimes queried—check with our desk first.",
    typicalTimeline: "2–4 working days (SDM Route) · Embassy adds 4–6 working days",
    originalVsCopyRule: "Original wet-signed School Transfer Certificate required (keep a photocopy for backup before submitting!).",
    destinationExamples: [
      { country: "UAE (KHDA / ADEK Schools)", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Notary + SDM → MEA → UAE Embassy → MOFA", notes: "Mandatory for school admission in Dubai, Abu Dhabi & Sharjah." },
      { country: "UK & European Schools", countrySlug: "/countries/uk-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille", notes: "Provides verified previous-grade completion." },
    ],
    requiredSupportingDocs: [
      "Original School Transfer Certificate (TC / SLC)",
      "Final school report card (if accompanying)",
      "Parent's / Child's Passport copy",
    ],
    commonRejectionPitfalls: [
      "TC signed only by clerk without Principal stamp & School Affiliation/UDISE code",
      "Wait until the child reaches the airport—schools overseas take 2 weeks without an attested TC",
    ],
    steps: [
      { stepNumber: 1, heading: "School Stamp & DEO Counter-Check", detail: "Send a scan of the TC on WhatsApp so we check whether Principal + Affiliation No. or DEO countersign is needed." },
      { stepNumber: 2, heading: "SDM / State Education Authentication", detail: "Notarized and verified by SDM or State Education authority." },
      { stepNumber: 3, heading: "MEA + UAE / Destination Embassy", detail: "Stamped by MEA New Delhi and the respective diplomatic mission." },
      { stepNumber: 4, heading: "Direct Courier (India or Abroad)", detail: "Can even be dispatched directly to your UAE/overseas address if you have already relocated." },
    ],
    faqs: [
      {
        question: "Does a Transfer Certificate for Dubai KHDA / Abu Dhabi ADEK require attestation?",
        answer:
          "Yes, UAE schools normally require the original Indian Transfer Certificate (plus latest Report Card if transferring mid-term or across grades) attested by MEA and the UAE Embassy, followed by MOFA in UAE.",
      },
      {
        question: "Does a Transfer Certificate (TC) for Dubai (KHDA) or Abu Dhabi (ADEK) school admission need DEO counter-signature first?",
        answer:
          "Yes. Before MEA and UAE Embassy legalization, school Transfer Certificates issued by CBSE, ICSE, or State Board schools generally require verification/counter-signature by the District Education Officer (DEO), CBSE Regional Office, or authorized state education officer so UAE KHDA/ADEK accepts admission smoothly.",
      },
      {
        question: "Do I also need to attest my child’s latest Report Card along with the Transfer Certificate for UAE or Qatar schools?",
        answer:
          "For Grade 2 and above in Dubai, Abu Dhabi, Doha, and Riyadh, international schools almost always require both the Transfer Certificate AND the final annual Report Card/Progress Report attested through MEA and the destination Embassy.",
      },
    ],
    ctaHeadline: "Enrolling your child in a UAE, Qatar, or European school this term?",
    ctaSubcopy: "Share a scan of the School TC on WhatsApp—we check signatures immediately and process fast.",
    whatsappPrefill: "Hi, I need a child's Transfer Certificate (TC/SLC) attested/apostilled for school admission in: ",
    relatedLinks: [
      { title: "Birth Certificate Apostille", slug: "/documents/birth-certificate-apostille", tag: "Child Visa" },
      { title: "UAE Embassy & MOFA Attestation", slug: "/countries/uae-mofa-attestation", tag: "UAE Schooling" },
    ],
    officialCitations: [
      { label: "MEA Attestation Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "edu-migration-certificate",
    name: "Migration Certificate",
    shortChipLabel: "Migration Certificate",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/migration-certificate-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["migration certificate apostille", "university migration attestation", "cbse migration", "transfer migration"],
    h1: "Migration Certificate Apostille & Attestation in India",
    kicker: "Category 1 · Educational Documents · Inter-University Transfer",
    seoTitle: "Migration Certificate Apostille & Attestation India | FGA",
    metaDescription:
      "Get CBSE, State Board & University Migration Certificates apostilled or attested via SDM/HRD and MEA for overseas university credit transfer or admission.",
    humanStoryLead:
      "When transferring university credits mid-degree or joining a foreign postgraduate program straight after school, admissions offices sometimes ask for a 'Release' or Migration Certificate alongside your marksheets. Because recent CBSE Migration Certificates are largely issued digitally via DigiLocker, verifying whether a digital printout needs school attestation before MEA saves you an unnecessary trip.",
    issuingAuthorities: "University Registrar, CBSE, CISCE, and State Secondary/Higher Secondary Boards.",
    hagueRouteSummary: "Notary + Delhi SDM (or e-Sanad / HRD) → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM / HRD → MEA Normal → Embassy Legalization.",
    typicalTimeline: "2–3 working days (SDM Route)",
    originalVsCopyRule: "Original Migration Certificate (or school-certified DigiLocker printout with wet Principal/Board endorsement for CBSE).",
    destinationExamples: [
      { country: "Austria & Europe", countrySlug: "/countries/austria-attestation", treatyType: "Hague Apostille", pathwaySummary: "SDM → MEA Apostille", notes: "Occasionally requested by transfer students alongside transcripts." },
      { country: "UAE & Qatar", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA Normal → Embassy → MOFA", notes: "Used when switching colleges or completing foreign equivalency (Oman & Bahrain accept direct MEA Hague Apostille)." },
    ],
    requiredSupportingDocs: [
      "Original Migration Certificate",
      "Latest passing marksheet copy",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Unstamped black-and-white DigiLocker PDF printout without wet School Principal/Board signature or active e-Sanad digital verification",
      "Name or father's name initials mismatch between the Migration Certificate, 12th/Graduation Marksheets, and Indian Passport",
      "Heavy plastic lamination sealing the reverse blank side so SDM and MEA Apostille stickers cannot adhere directly to paper",
      "Confusing a School Transfer Certificate (TC) with a University/Board Migration Certificate required by European or Gulf admissions desks",
    ],
    steps: [
      { stepNumber: 1, heading: "Original / Digital Format Check", detail: "We confirm whether your Migration Certificate has physical signature/QR validation ready for MEA." },
      { stepNumber: 2, heading: "SDM / State Board Counter-Verification", detail: "Authenticated in New Delhi or issuing state." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Stamping", detail: "Official QR sticker or consular endorsement applied." },
      { stepNumber: 4, heading: "Fast Tracked Return", detail: "Couriered safely back with scan proof." },
    ],
    faqs: [
      {
        question: "Can my DigiLocker CBSE Migration Certificate be apostilled?",
        answer:
          "Digital CBSE certificates verified through the official e-Sanad portal or stamped/certified by your School Principal and Regional Officer can be processed. Send the PDF on WhatsApp so we check e-Sanad availability.",
      },
      {
        question: "Does a University Migration Certificate require State HRD or is Delhi SDM accepted?",
        answer:
          "For most Hague Convention countries (Austria, Poland, Italy, France, UK, Canada, Australia), Notary + Delhi SDM + MEA Hague Apostille completes in 2–4 working days and is widely accepted. State HRD is only required if your receiving foreign university or Gulf embassy explicitly asks for HRD on the Migration Certificate.",
      },
      {
        question: "What if my Migration Certificate is older than 5 years or has a different surname after marriage?",
        answer:
          "There is no age limit on an authentic original Migration Certificate for MEA Apostille. If your surname changed after marriage, attach an apostilled Marriage Certificate or One and Same Person Affidavit so foreign admissions officers can match your academic file without queries.",
      },
    ],
    ctaHeadline: "Need your Board or University Migration Certificate legalized for admission abroad?",
    ctaSubcopy: "Share a scan on WhatsApp—if it is a CBSE DigiLocker PDF, we will check e-Sanad compatibility right away.",
    whatsappPrefill: "Hi, I need Migration Certificate Apostille/Attestation assistance. Country: ",
    relatedLinks: [
      { title: "e-Sanad Digital Verification", slug: "/documents/esanad-digital-documents-apostille", tag: "DigiLocker/e-Sanad" },
      { title: "Transfer Certificate Guide", slug: "/documents/transfer-certificate-slc-apostille", tag: "School TC" },
    ],
    officialCitations: [
      { label: "e-Sanad Digital Portal", url: "https://esanad.nic.in/" },
    ],
  },
  {
    id: "edu-bonafide-certificate",
    name: "Bonafide Certificate (University/College)",
    shortChipLabel: "Bonafide Cert",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/bonafide-certificate-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["bonafide certificate apostille", "medium of instruction certificate", "moi apostille", "student enrollment letter attestation"],
    h1: "Bonafide & Medium of Instruction (MOI) Certificate Apostille & Attestation",
    kicker: "Category 1 · Educational Documents · Enrolled Student & MOI Proof",
    seoTitle: "Bonafide & MOI Certificate Apostille & Attestation | FGA",
    metaDescription:
      "Fast MEA Apostille & Embassy Attestation for University Bonafide Certificates, Enrollment Letters & Medium of Instruction (MOI) certificates in India.",
    humanStoryLead:
      "Whether you are proving current student enrolment for an international exchange program, showing medium of instruction (MOI) in English to skip an extra language test, or substantiating dependents' student status in the Gulf, your Bonafide Letter must carry clear signatory authority and university letterhead before the MEA will recognize it.",
    issuingAuthorities: "College Principal, Dean of Student Affairs, or University Registrar.",
    hagueRouteSummary: "Notary + Delhi SDM → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "SDM → MEA Normal Attestation → Foreign Embassy.",
    typicalTimeline: "2–3 working days (SDM + MEA)",
    originalVsCopyRule: "Original stamped & signed Bonafide Certificate on official University/College letterhead.",
    destinationExamples: [
      { country: "Italy & France", countrySlug: "/countries/italy-attestation", treatyType: "Hague Apostille", pathwaySummary: "Notary + SDM → MEA Apostille", notes: "Frequently used for MOI (Medium of Instruction) proof in university admissions." },
      { country: "UAE & Qatar", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → Embassy", notes: "Proves full-time status or dependent student continuity for sons aged 18–21." },
    ],
    requiredSupportingDocs: [
      "Original signed & stamped Bonafide / MOI Letter",
      "Student ID card or latest marksheet copy",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Signed only by a department clerk without Principal/Registrar seal and signatory name",
      "Undated letters older than 6 months for dependent residency extensions",
    ],
    steps: [
      { stepNumber: 1, heading: "Letterhead & Signatory Check", detail: "Send a photo so we confirm full name, designation seal, and clear date are printed." },
      { stepNumber: 2, heading: "Notary & Delhi SDM", detail: "Authenticated directly via Advocate Notary and New Delhi SDM." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Seal", detail: "Stickered at MEA New Delhi and embassy if required." },
      { stepNumber: 4, heading: "Express Dispatch", detail: "Returned safely with WhatsApp confirmation." },
    ],
    faqs: [
      {
        question: "Can a Medium of Instruction (MOI) Certificate also be apostilled along with my Degree?",
        answer:
          "Yes, MOI letters issued on original University/College letterhead with Registrar or Principal signature and round stamp can be apostilled together with your Degree in the same SDM + MEA batch.",
      },
      {
        question: "What exact wording must a University Bonafide Letter contain for Qatar Embassy Degree Attestation?",
        answer:
          "For Qatar Embassy New Delhi, the Bonafide Letter on official university letterhead must state Full-Time Regular On-Campus Mode, exact Indian campus location, course duration, admission/passing years, roll number, and carry the Registrar or Controller of Examinations wet stamp.",
      },
      {
        question: "Can a College Principal’s Bonafide Letter be apostilled, or must it come from the University Registrar?",
        answer:
          "For short-term student visas or Medium of Instruction (MOI) checks, an affiliated college Principal’s stamped letterhead may work via Notary + SDM + MEA. For Qatar Embassy or State HRD bundles, however, the letter must be issued directly by the affiliating University Registrar.",
      },
    ],
    ctaHeadline: "Need a Bonafide or English Medium of Instruction (MOI) letter apostilled quickly?",
    ctaSubcopy: "Send a scan on WhatsApp—if the signatory stamp is complete, we finish MEA Apostille in 2–3 working days.",
    whatsappPrefill: "Hi, I need a Bonafide / MOI Certificate apostilled or attested. Destination: ",
    relatedLinks: [
      { title: "Degree Certificate Apostille", slug: "/documents/degree-certificate-apostille", tag: "Pair with Degree" },
      { title: "Apostille Services in India", slug: "/services/apostille", tag: "MEA Process" },
    ],
    officialCitations: [
      { label: "MEA Apostille Guidelines", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "edu-aiu-equivalence",
    name: "AIU Equivalence Certificate",
    shortChipLabel: "AIU Equivalence",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/aiu-equivalence-certificate-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["aiu equivalence apostille", "association of indian universities attestation", "pgdm equivalence uae", "foreign degree aiu"],
    h1: "AIU Equivalence Certificate Apostille & Attestation in India",
    kicker: "Category 1 · Educational Documents · Association of Indian Universities",
    seoTitle: "AIU Equivalence Certificate Apostille & Attestation | FGA",
    metaDescription:
      "Legalization & MEA Apostille/Embassy Attestation for Association of Indian Universities (AIU) Equivalence Certificates for PGDM, IB/IGCSE & foreign degrees.",
    humanStoryLead:
      "Holders of AICTE PGDM diplomas, international high-school curricula (IB/IGCSE), or foreign degrees often need an Association of Indian Universities (AIU) Equivalence Certificate before UAE or Saudi employers recognize their qualification as equivalent to a standard MBA or 10+2. Because AIU sits right here in New Delhi, our team handles both its verification nuances and onward MEA/Embassy stamping smoothly.",
    issuingAuthorities: "Association of Indian Universities (AIU House, New Delhi).",
    hagueRouteSummary: "Notary + Delhi SDM → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "SDM → MEA Normal Attestation → Foreign Embassy Legalization.",
    typicalTimeline: "2–3 working days (once AIU Equivalence Certificate is in hand)",
    originalVsCopyRule: "Original printed/signed AIU Equivalence Certificate or verified QR AIU print endorsed as applicable.",
    destinationExamples: [
      { country: "UAE (MOFA & Equiv)", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "SDM → MEA → UAE Embassy → UAE MOFA", notes: "Crucial when PGDM graduates apply for UAE Ministerial/MoHESR degree equivalency." },
      { country: "Saudi Arabia", countrySlug: "/countries/saudi-arabia-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "State HRD → MEA Normal → Saudi Cultural Attaché → Royal Saudi Embassy → Saudi MOFA", notes: "Supports non-standard autonomous diploma verification (Saudi Cultural Attaché requires State HRD on educational degrees, never Delhi SDM)." },
    ],
    requiredSupportingDocs: [
      "Original / QR-verified AIU Equivalence Certificate",
      "Underlying PGDM / Diploma / Foreign Degree copy",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Applying for MEA directly on an unsigned AIU portal draft instead of final signed certificate",
      "Confusing AIU Membership vs. AIU Individual Candidate Equivalence letter",
    ],
    steps: [
      { stepNumber: 1, heading: "AIU Certificate Verification Check", detail: "Send the AIU letter scan so we verify QR signature and format." },
      { stepNumber: 2, heading: "Delhi Notary & SDM Counter-Sign", detail: "Processed directly in New Delhi." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Stamping", detail: "Completed with optional pairing of your PGDM/Diploma." },
      { stepNumber: 4, heading: "Courier Return", detail: "Delivered back safely across India or to GCC addresses." },
    ],
    faqs: [
      {
        question: "Do UAE and Gulf employers accept PGDM after getting the AIU Equivalence Certificate attested?",
        answer:
          "Yes—attesting both your PGDM Diploma and your AIU MBA-Equivalence Certificate through MEA and the UAE/destination Embassy helps satisfy managerial visa and MoHESR equivalency requirements.",
      },
      {
        question: "How long does MEA Apostille or Gulf Embassy Attestation take on an AIU Equivalence Certificate?",
        answer:
          "Once you receive the original AIU Equivalence Certificate (bearing the Association of Indian Universities seal in New Delhi), Notary + Delhi SDM + MEA Apostille completes in 2–3 working days, and UAE/Saudi/Qatar Embassy legalization takes 5–8 working days.",
      },
      {
        question: "Should my PGDM Diploma and AIU Equivalence Certificate be attested together?",
        answer:
          "Yes. Gulf employers and European immigration officers evaluate your PGDM diploma alongside the AIU Equivalence Certificate confirming MBA parity—attesting both together prevents equivalency queries at visa stamping.",
      },
    ],
    ctaHeadline: "Have an AIU Equivalence Certificate for PGDM or IB schooling ready for MEA/Embassy stamping?",
    ctaSubcopy: "Share a photo on WhatsApp so we check whether to submit it standalone or paired with your PGDM.",
    whatsappPrefill: "Hi, I need an AIU Equivalence Certificate apostilled/attested. Destination country: ",
    relatedLinks: [
      { title: "Master's & PGDM Attestation", slug: "/documents/masters-post-graduate-degree-apostille", tag: "PG / MBA" },
      { title: "UAE MOFA Attestation Guide", slug: "/countries/uae-mofa-attestation", tag: "UAE Rules" },
    ],
    officialCitations: [
      { label: "Association of Indian Universities (AIU)", url: "https://www.aiu.ac.in/" },
    ],
  },
  {
    id: "edu-nursing-pharmacy-medical-reg",
    name: "Nursing / Pharmacy / Medical Registration Certificate",
    shortChipLabel: "Medical / Nursing Reg",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/nursing-pharmacy-medical-registration-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["nursing registration apostille", "knc inc registration", "pharmacy council certificate", "nmc mci registration", "good standing certificate", "dha haad moh"],
    h1: "Nursing / Pharmacy / Medical Council Registration Certificate Apostille & Attestation",
    kicker: "Category 1 · Educational & Professional Licensing · Healthcare Visas",
    seoTitle: "Nursing, Pharmacy & Medical Registration Apostille | FGA",
    metaDescription:
      "Fast MEA Apostille & Embassy Attestation for Indian Nursing (INC/State Councils), Pharmacy (PCI) & NMC/SMC Medical Registration & Good Standing Certificates.",
    humanStoryLead:
      "Healthcare professionals heading to Germany, the UK (NMC), Ireland (NMBI), Malta, UAE (DHA/DOH/MOHAP), or Saudi (DataFlow) have two separate tracks: academic degrees and professional council registrations. Getting your State Nursing Council, Pharmacy Council, or Good Standing Certificate cleanly apostilled avoids DataFlow pauses or licensing rejections.",
    issuingAuthorities: "State Nursing Councils (KNMC, KNC, INC, TNC), State Pharmacy Councils, and National/State Medical Councils (NMC / SMC).",
    hagueRouteSummary: "Notary + Delhi SDM (or State Health/Home Dept where requested) → MEA Hague Apostille.",
    nonHagueRouteSummary: "SDM / State Health/Home → MEA Normal → Destination Embassy (for Gulf medical licensing alongside DataFlow).",
    typicalTimeline: "2–3 working days (SDM Route)",
    originalVsCopyRule: "Original valid Registration Certificate / Renewal Slip / Good Standing Certificate (unexpired).",
    destinationExamples: [
      { country: "Austria & Malta", countrySlug: "/countries/austria-attestation", treatyType: "Hague Apostille", pathwaySummary: "Notary + SDM → MEA Apostille → German/English Certified Translation", notes: "Required for healthcare recognition & Malta/Austria nursing permits (Germany uses sworn translation & bilateral recognition without Indian Apostille)." },
      { country: "UAE, Saudi Arabia & Qatar", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "State HRD / SDM → MEA Normal → Embassy → MOFA (Saudi requires State HRD + SACM)", notes: "Essential alongside B.Sc/GNM Nursing degree and hospital experience letters (Oman & Bahrain accept MEA Hague Apostille)." },
    ],
    requiredSupportingDocs: [
      "Original State Nursing / Pharmacy / Medical Registration Certificate",
      "Renewal card (if registration expired & renewed separately)",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Submitting an expired 5-year Council Registration card without the updated renewal endorsement",
      "Laminated council registration cards",
    ],
    steps: [
      { stepNumber: 1, heading: "Registration Validity & Seal Check", detail: "We confirm expiry dates, Council Registrar signatures, and whether you also need your Degree/Experience letters bundled." },
      { stepNumber: 2, heading: "Notary & SDM / Health Dept Routing", detail: "Unlaminated cleanly if needed and verified through New Delhi SDM." },
      { stepNumber: 3, heading: "MEA Apostille / Embassy Legalization", detail: "Stamped at MEA New Delhi and relevant embassy." },
      { stepNumber: 4, heading: "Insured Return", detail: "Shipped promptly to catch your DataFlow or licensing window." },
    ],
    faqs: [
      {
        question: "Can a Nursing Council Good Standing Certificate be apostilled along with my B.Sc Nursing degree?",
        answer:
          "Yes. Because Good Standing Certificates are typically valid for only 3 to 6 months, we prioritize them immediately on the 2–3 working day SDM + MEA Apostille route alongside your B.Sc Nursing or GNM certificates.",
      },
      {
        question: "Does DataFlow PSV for Saudi SCFHS, Dubai DHA, or Abu Dhabi DOH replace MEA & Embassy Attestation?",
        answer:
          "No. DataFlow Primary Source Verification (PSV) verifies credentials directly for your healthcare regulator license, whereas MEA + Embassy + MOFA attestation is still required by immigration/labor ministries to stamp your physical work visa—we coordinate the attestation steps so neither delays your joining date.",
      },
      {
        question: "Can State Nursing Council (INC/KNC/MNC/TNNMC) Registration and Good Standing Certificates be apostilled in 2–3 days?",
        answer:
          "Yes. Original State Nursing, Pharmacy, or Medical Council Registration Certificates and Good Standing Certificates can be completed via Notary + Delhi SDM + MEA Apostille in 2–3 working days for UK NMC, Ireland NMBI, Australia AHPRA, or European healthcare boards.",
      },
    ],
    ctaHeadline: "Applying for Germany Anerkennung, UK NMC, or UAE/Saudi healthcare licensing?",
    ctaSubcopy: "Send a scan of your Nursing/Pharmacy/Medical registration card on WhatsApp to confirm validity and bundle pricing.",
    whatsappPrefill: "Hi, I need Nursing / Pharmacy / Medical Registration Certificate Apostille or Attestation. Destination: ",
    relatedLinks: [
      { title: "Experience Letter Apostille", slug: "/documents/experience-employment-certificate-apostille", tag: "Hospital Exp." },
      { title: "Healthcare Degree Apostille", slug: "/documents/degree-certificate-apostille", tag: "B.Sc / MBBS" },
    ],
    officialCitations: [
      { label: "MEA Apostille Division", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "edu-gap-affidavit",
    name: "Educational Gap Certificate (Affidavit)",
    shortChipLabel: "Edu Gap Affidavit",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/educational-gap-certificate-affidavit-apostille",
    relatedServiceSlug: "/services/degree-certificate-apostille",
    searchKeywords: ["gap certificate apostille", "educational gap affidavit", "study gap attestation", "non judicial stamp gap"],
    h1: "Educational Gap Certificate (Affidavit) Apostille & Attestation",
    kicker: "Category 1 · Educational Documents · Study Break Explanation",
    seoTitle: "Educational Gap Certificate Affidavit Apostille India | FGA",
    metaDescription:
      "Drafting, Notary, SDM & MEA Apostille for Educational Study Gap Affidavits in India. Accepted by European universities, APS, and immigration visa desks.",
    humanStoryLead:
      "Taking a year off to prepare for competitive exams, recover from illness, or work before pursuing a Master's abroad shouldn't hold back your visa—yet admissions offices often ask for a formal sworn explanation. Drafting it clearly on non-judicial stamp paper with exact academic dates and getting it notarized, SDM-verified, and MEA apostilled turns an awkward gap into clean documentation.",
    issuingAuthorities: "Student/Applicant sworn before an Oath Commissioner / Public Notary on Indian Non-Judicial Stamp Paper.",
    hagueRouteSummary: "Drafting & Stamp Paper → Notary Public → Delhi SDM → MEA Hague Apostille Sticker.",
    nonHagueRouteSummary: "Stamp Paper Affidavit → Notary → SDM → MEA Normal → Embassy.",
    typicalTimeline: "2–3 working days (from drafting in New Delhi to MEA Apostille)",
    originalVsCopyRule: "Original duly executed Non-Judicial Stamp Paper Affidavit required (we can also help coordinate drafting before physical signing or via POA rules as applicable).",
    destinationExamples: [
      { country: "Italy, Poland & Lithuania", countrySlug: "/countries/italy-attestation", treatyType: "Hague Apostille", pathwaySummary: "Stamp Paper + Notary + SDM → MEA Apostille", notes: "Resolves gaps between 12th/Graduation and Master's enrolment." },
      { country: "UAE & GCC", countrySlug: "/countries/uae-mofa-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Notary + SDM → MEA → Embassy", notes: "Paired with work experience where applicable." },
    ],
    requiredSupportingDocs: [
      "Dates and reason for the study gap",
      "Last completed certificate & Passport copy",
      "Applicant signature on executed original Stamp Paper Affidavit",
    ],
    commonRejectionPitfalls: [
      "Plain printed A4 Word letter signed by student without Non-Judicial Stamp Paper and Notary attestation",
      "Dates overlapping inaccurately with marksheet graduation dates",
    ],
    steps: [
      { stepNumber: 1, heading: "Gap Narrative & Date Format Check", detail: "We review your academic timeline and share an embassy-accepted wording format." },
      { stepNumber: 2, heading: "Stamp Paper & Notary Public", detail: "Executed on valid Indian Non-Judicial Stamp Paper and notarized." },
      { stepNumber: 3, heading: "Delhi SDM & MEA Apostille", detail: "Authenticated by SDM New Delhi and stickered by MEA." },
      { stepNumber: 4, heading: "Tracked Return", detail: "Dispatched ready for university upload and visa submission." },
    ],
    faqs: [
      {
        question: "Do I need an Educational Gap Certificate stamped if I have work experience during those years?",
        answer:
          "If you were employed, your apostilled Experience Certificate already explains the gap. A Gap Affidavit is mainly needed when no formal employment or course certificate exists for a 6+ month break.",
      },
      {
        question: "On what stamp paper value should an Educational Gap Affidavit be executed before MEA Apostille?",
        answer:
          "An Educational Gap Affidavit is normally drafted on ₹10, ₹20, or ₹100 Indian non-judicial e-Stamp paper, signed by the student in front of a licensed Advocate Notary Public, and then submitted for Delhi SDM + MEA Hague Apostille.",
      },
      {
        question: "Can you draft the proper Embassy-ready Gap Affidavit format before notarization?",
        answer:
          "Yes. Share your exact gap dates, reason (competitive exam prep, job, internship, or family health), and passport details on WhatsApp—we ensure clean wording matching your CV and university application before notarization and MEA stamping.",
      },
    ],
    ctaHeadline: "Need a clean, embassy-ready Educational Gap Affidavit apostilled before your visa interview?",
    ctaSubcopy: "Message us your study break dates on WhatsApp—we share the accepted draft structure immediately.",
    whatsappPrefill: "Hi, I need an Educational Gap Certificate Affidavit notarized and apostilled. Destination country: ",
    relatedLinks: [
      { title: "Sponsorship & Financial Affidavits", slug: "/documents/sponsorship-affidavit-apostille", tag: "Visa Affidavits" },
      { title: "One-and-Same Person / Name Change", slug: "/documents/name-change-affidavit-gazette-apostille", tag: "Name Affidavit" },
    ],
    officialCitations: [
      { label: "MEA Affidavit Legalization Guidance", url: "https://mea.gov.in/apostille-menu.htm" },
    ],
  },
  {
    id: "edu-esanad-digital",
    name: "e-Sanad Digital Documents (CBSE/Central Universities)",
    shortChipLabel: "e-Sanad Digital",
    category: "educational",
    categoryLabel: "Educational Documents",
    slug: "/documents/esanad-digital-documents-apostille",
    relatedServiceSlug: "/guides/e-sanad",
    searchKeywords: ["esanad apostille", "cbse digital apostille", "nad digilocker esanad", "electronic apostille india", "e-apostille"],
    h1: "e-Sanad Digital Document Verification & e-Apostille Services (CBSE & Central Universities)",
    kicker: "Category 1 · Educational Documents · Digital NIC / MEA Portal",
    seoTitle: "e-Sanad Digital Documents & e-Apostille Guidance India | FGA",
    metaDescription:
      "Fast guidance & support for Government of India e-Sanad digital verification and e-Apostille on CBSE, NAD-DigiLocker & integrated university documents.",
    humanStoryLead:
      "India's e-Sanad portal by NIC and the MEA has transformed how digital CBSE marksheets and NAD-integrated university degrees can be verified without slow physical visits—yet many students get stuck on repository mismatches, university non-participation, or figuring out whether a foreign consulate still demands a physical QR sticker on the original parchment.",
    issuingAuthorities: "NIC / Ministry of External Affairs (esanad.nic.in) linked with CBSE, IITs, Central Universities, and State HRD repositories.",
    hagueRouteSummary: "Online Repository Verification (DigiLocker/NAD/University Portal) → e-Sanad Verification → Electronic / Physical MEA Apostille.",
    nonHagueRouteSummary: "Digital e-Sanad Attestation / Physical Embassy endorsement where foreign missions require wet ink.",
    specialRuleNote:
      "Always confirm whether your destination embassy/university accepts digital e-Apostille PDFs OR strictly demands a physical adhesive MEA QR sticker on the original certificate.",
    typicalTimeline: "Depends on DigiLocker/University repository verification speed (1–7 working days typical)",
    originalVsCopyRule: "Digital repository record (CBSE Roll No/Year or NAD University ID) + Passport PDF.",
    destinationExamples: [
      { country: "Italy & Europe (University Admissions)", countrySlug: "/countries/italy-attestation", treatyType: "Hague Apostille", pathwaySummary: "e-Sanad Digital or Physical MEA Apostille", notes: "Helpful when CBSE 10th/12th or NAD university records are digitally integrated." },
      { country: "Saudi Arabia & Kuwait", countrySlug: "/countries/saudi-arabia-attestation", treatyType: "Embassy & MOFA", pathwaySummary: "Check if Embassy demands physical adhesive MEA + stamps", notes: "Many Gulf consulates still prefer physical original stamps over pure e-PDF." },
    ],
    requiredSupportingDocs: [
      "DigiLocker-fetched Certificate PDF / CBSE Roll Number & Passing Year",
      "Aadhaar-linked applicant details as required by e-Sanad",
      "Passport copy",
    ],
    commonRejectionPitfalls: [
      "Uploading a self-scanned old document when the university is not onboarded on e-Sanad",
      "Submitting digital e-Apostille printouts to consulates that require original wet-stamped paper",
    ],
    steps: [
      { stepNumber: 1, heading: "Repository & Consular Rule Check", detail: "We verify whether your Board/University is live on e-Sanad AND whether your target embassy accepts digital e-Apostille." },
      { stepNumber: 2, heading: "Digital Application or Hybrid Physical Fallback", detail: "If e-Sanad is supported, we guide/coordinate submission; if unsupported or urgent, we shift immediately to 2–3 day physical SDM/HRD + MEA." },
      { stepNumber: 3, heading: "Verification & QR Tracking", detail: "Both digital PDF and physical e-Sanad verification IDs remain verifiable at esanad.nic.in." },
      { stepNumber: 4, heading: "Delivery & Translation Sync", detail: "Ready for visa filing or sworn translation." },
    ],
    faqs: [
      {
        question: "If my university is not on e-Sanad, can I still get an Apostille in 2–3 days?",
        answer:
          "Yes! If your university does not participate in digital e-Sanad verification, we process your physical original document directly via Delhi SDM / State HRD and MEA Apostille in New Delhi within 2–3 working days (SDM route).",
      },
      {
        question: "Why does e-Sanad show ‘Issuing Authority Not Found’ for my Indian university degree?",
        answer:
          "That error simply means your university or passing batch has not yet integrated its digital database with NIC/DigiLocker. You do not need to wait—you can switch immediately to the physical Notary + Delhi SDM/HRD + MEA Apostille route to get the exact same official MEA QR sticker.",
      },
      {
        question: "Can an e-Sanad digital Apostille PDF be used for UAE, Saudi Arabia, or Qatar Embassy legalization?",
        answer:
          "No. UAE, Saudi Arabia, Qatar, and Kuwait require physical MEA Normal Attestation + Embassy legalization on original paper certificates (not a Hague Apostille). Always verify whether your destination is Hague or Embassy-required before applying on e-Sanad.",
      },
    ],
    ctaHeadline: "Confused between e-Sanad digital e-Apostille and physical MEA sticker?",
    ctaSubcopy: "Tell us your Board/University and destination country on WhatsApp—we check digital eligibility right away.",
    whatsappPrefill: "Hi, I want to check whether my CBSE/University document works via e-Sanad or needs physical MEA Apostille: ",
    relatedLinks: [
      { title: "Full e-Sanad Verification Service", slug: "/guides/e-sanad", tag: "Service Pillar" },
      { title: "How to Verify an MEA Apostille", slug: "/verify/apostille-certificate", tag: "Verification" },
    ],
    officialCitations: [
      { label: "Official NIC / MEA e-Sanad Portal", url: "https://esanad.nic.in/" },
    ],
  },
];
