import { COUNTRY_VISA_SPECS, type CountryVisaSpec } from "./visaCountryProfiles.ts";

export interface VisaFaqItem {
  question: string;
  answer: string;
}

export interface VisaHumanTip {
  title: string;
  detail: string;
}

export type VisaTypeSlug = "student-visa" | "work-visa";

export interface VisaRequirementCard {
  id: string;
  categoryTitle: string;
  documentsText: string;
  badgeText: string;
  badgeTone: "teal" | "amber" | "navy";
  helperPoints: string[];
  weProvideService: boolean;
  ourServiceSummary: string;
  ourServiceLinkPath: string;
  ourServiceLinkLabel: string;
  whatsappCtaLabel: string;
}

export interface VisaChecklistData {
  slug: string;
  slugParam: string;
  countrySlug: string;
  countryName: string;
  isoCode: string;
  visaType: VisaTypeSlug;
  visaTypeDisplay: "Student Visa" | "Work Visa";
  visaSubtypeNote: string;
  submissionChannel: string;
  isHagueMember: boolean;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  importantInfoTitle: string;
  importantInfoText: string;
  importantHighlights: {
    label: string;
    value: string;
  }[];
  requirementCards: VisaRequirementCard[];
  humanTips: VisaHumanTip[];
  relatedServiceLinks: {
    label: string;
    path: string;
    description: string;
  }[];
  disclaimerText: string;
  faqs: VisaFaqItem[];
  ctaWhatsappMessage: string;
}

export type VisaRouteTone = "teal" | "amber" | "navy";

const EMBASSY_MOFA_SLUGS = new Set<string>([
  "uae",
  "saudi-arabia",
  "qatar",
  "kuwait",
  "egypt",
  "jordan",
  "lebanon",
]);

/**
 * Returns the factually accurate legalization pathway label for a destination
 * country, preventing misleading "Embassy + MOFA" badges on HCCH Article 12
 * exception states (Germany, Mainland China), TECC (Taiwan), or non-MOFA
 * embassy-legalization countries (Malaysia, Thailand, Kenya, Nepal, etc.).
 */
export function getVisaCountryRouteLabel(
  countrySlug: string,
  isHagueMember: boolean
): string {
  const slug = (countrySlug || "").trim().toLowerCase();
  if (slug === "germany") return "APS / Consular (Art. 12)";
  if (slug === "china") return "Embassy / CVASC (Art. 12)";
  if (slug === "taiwan") return "TECC Legalization";
  if (isHagueMember) return "Hague Apostille";
  if (EMBASSY_MOFA_SLUGS.has(slug)) return "Embassy + MOFA";
  return "Embassy Legalization";
}

export function getVisaCountryRouteTone(
  countrySlug: string,
  isHagueMember: boolean
): VisaRouteTone {
  const slug = (countrySlug || "").trim().toLowerCase();
  if (slug === "germany") return "navy";
  if (isHagueMember) return "teal";
  return "amber";
}

export const VISA_COUNTRY_SEARCH_ALIASES: Record<string, string[]> = {
  uae: ["dubai", "abu dhabi", "sharjah", "emirates", "united arab emirates", "gulf", "gcc", "mofa"],
  "saudi-arabia": ["ksa", "riyadh", "jeddah", "dammam", "saudi", "sacm", "gulf", "gcc", "mofa"],
  uk: ["united kingdom", "london", "britain", "england", "scotland", "manchester", "skilled worker"],
  usa: ["united states", "america", "us", "new york", "california", "h1b", "f1", "opt"],
  canada: ["toronto", "vancouver", "montreal", "wes", "iqas", "pr", "express entry", "sds"],
  germany: ["deutschland", "berlin", "munich", "aps", "chancenkarte", "opportunity card", "blue card", "anabin", "zab"],
  italy: ["rome", "milan", "dov", "cimea", "universitaly", "nulla osta", "schengen"],
  qatar: ["doha", "gulf", "gcc", "mofa", "qatar embassy"],
  kuwait: ["kuwait city", "gulf", "gcc", "mofa"],
  oman: ["muscat", "gulf", "gcc", "apostille"],
  bahrain: ["manama", "gulf", "gcc", "apostille"],
  israel: ["tel aviv", "jerusalem", "b1", "caregiver", "construction"],
  australia: ["sydney", "melbourne", "subclass 500", "subclass 482"],
  "new-zealand": ["auckland", "wellington", "nz", "aewv"],
  france: ["paris", "lyon", "campus france", "passeport talent", "schengen"],
  spain: ["madrid", "barcelona", "schengen"],
  portugal: ["lisbon", "porto", "d7", "job seeker", "schengen"],
  poland: ["warsaw", "krakow", "schengen"],
  netherlands: ["holland", "amsterdam", "rotterdam", "mvv", "schengen"],
  ireland: ["dublin", "cork", "critical skills"],
  malta: ["valletta", "identita", "schengen"],
  austria: ["vienna", "red white red", "schengen"],
  switzerland: ["zurich", "geneva", "swiss", "schengen"],
  sweden: ["stockholm", "schengen"],
  denmark: ["copenhagen", "schengen"],
  norway: ["oslo", "schengen"],
  finland: ["helsinki", "schengen"],
  belgium: ["brussels", "antwerp", "schengen"],
  greece: ["athens", "schengen"],
  "czech-republic": ["czechia", "prague", "schengen"],
  hungary: ["budapest", "schengen"],
  lithuania: ["vilnius", "schengen"],
  latvia: ["riga", "schengen"],
  estonia: ["tallinn", "schengen"],
  luxembourg: ["schengen"],
  croatia: ["zagreb", "schengen"],
  romania: ["bucharest", "schengen"],
  bulgaria: ["sofia", "schengen"],
  slovakia: ["bratislava", "schengen"],
  slovenia: ["ljubljana", "schengen"],
  cyprus: ["nicosia", "limassol"],
  china: ["prc", "beijing", "shanghai", "cvasc", "z visa", "x1", "mbbs"],
  "hong-kong": ["hksar", "hk", "apostille"],
  macao: ["macau", "macao sar", "apostille"],
  taiwan: ["taipei", "tecc", "roc"],
  japan: ["tokyo", "osaka", "coe"],
  "south-korea": ["seoul", "korea", "d2", "e7"],
  singapore: ["sg", "ep", "s pass", "mom"],
  malaysia: ["kuala lumpur", "kl", "emgs", "esd"],
  thailand: ["bangkok", "non-b", "non-ed"],
  vietnam: ["hanoi", "ho chi minh", "apostille"],
  philippines: ["manila", "mbbs"],
  indonesia: ["jakarta", "bali", "kitas"],
  russia: ["moscow", "saint petersburg", "mbbs"],
  kyrgyzstan: ["bishkek", "osh", "mbbs"],
  kazakhstan: ["almaty", "astana", "mbbs"],
  uzbekistan: ["tashkent", "samarkand", "mbbs"],
  georgia: ["tbilisi", "mbbs"],
  armenia: ["yerevan", "mbbs"],
  ukraine: ["kyiv", "mbbs"],
  bangladesh: ["dhaka", "mbbs", "apostille"],
  nepal: ["kathmandu", "mbbs"],
  "sri-lanka": ["colombo"],
  maldives: ["male", "resort", "hospitality"],
  egypt: ["cairo", "mofa", "mbbs"],
  jordan: ["amman", "mofa"],
  lebanon: ["beirut", "mofa"],
  morocco: ["rabat", "casablanca"],
  algeria: ["algiers"],
  kenya: ["nairobi"],
  nigeria: ["lagos", "abuja"],
  "south-africa": ["johannesburg", "cape town", "saqa"],
  turkey: ["turkiye", "istanbul", "ankara"],
  brazil: ["sao paulo", "rio"],
  mexico: ["mexico city"],
  argentina: ["buenos aires"],
  chile: ["santiago"],
  colombia: ["bogota"],
  mauritius: ["port louis"],
  serbia: ["belgrade"],
  "bosnia-and-herzegovina": ["bosnia", "sarajevo"],
  "north-macedonia": ["macedonia", "skopje"],
  azerbaijan: ["baku"],
  tajikistan: ["dushanbe", "mbbs"],
  belarus: ["minsk", "mbbs"],
  brunei: ["bandar seri begawan"],
  fiji: ["suva"],
  afghanistan: ["kabul", "afganistan", "afghan", "dari", "pashto"],
  syria: ["damascus", "syrian", "syrian arab republic"],
  libya: ["tripoli", "benghazi", "libyan", "state of libya"],
  myanmar: ["burma", "yangon", "naypyidaw", "burmese"],
};

export interface VisaCountryMeta {
  countrySlug: string;
  countryName: string;
  isoCode: string;
  isHagueMember: boolean;
  routeLabel: string;
  routeTone: VisaRouteTone;
  primaryLanguage: string;
  translationPath: string;
  countryGuidePath: string;
  submissionChannel: string;
  studentVisaCode: string;
  workVisaCode: string;
  searchAliases: string[];
}

export const POPULAR_VISA_COUNTRY_SLUGS: string[] = [
  "uae",
  "saudi-arabia",
  "italy",
  "germany",
  "uk",
  "usa",
  "canada",
  "australia",
  "qatar",
  "kuwait",
  "israel",
  "france",
  "poland",
  "ireland",
  "singapore",
  "kyrgyzstan",
];

const PRIORITY_COUNTRY_SLUGS: string[] = [
  "italy",
  "germany",
  "uae",
  "saudi-arabia",
  "uk",
  "usa",
  "canada",
  "australia",
  "israel",
  "portugal",
  "spain",
  "france",
  "poland",
  "qatar",
  "kuwait",
  "oman",
  "bahrain",
  "netherlands",
  "ireland",
  "malta",
  "lithuania",
  "austria",
  "switzerland",
  "new-zealand",
  "japan",
  "south-korea",
  "singapore",
  "malaysia",
  "kyrgyzstan",
  "russia",
  "georgia",
  "vietnam",
];

const SORTED_COUNTRY_VISA_SPECS: CountryVisaSpec[] = [...COUNTRY_VISA_SPECS].sort(
  (a, b) => {
    const idxA = PRIORITY_COUNTRY_SLUGS.indexOf(a.countrySlug);
    const idxB = PRIORITY_COUNTRY_SLUGS.indexOf(b.countrySlug);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.countryName.localeCompare(b.countryName);
  }
);

export const VISA_CHECKLIST_COUNTRIES: VisaCountryMeta[] =
  SORTED_COUNTRY_VISA_SPECS.map((spec) => ({
    countrySlug: spec.countrySlug,
    countryName: spec.countryName,
    isoCode: spec.isoCode,
    isHagueMember: spec.isHagueMember,
    routeLabel: getVisaCountryRouteLabel(spec.countrySlug, spec.isHagueMember),
    routeTone: getVisaCountryRouteTone(spec.countrySlug, spec.isHagueMember),
    primaryLanguage: spec.primaryLanguage,
    translationPath: spec.translationPath,
    countryGuidePath: spec.countryGuidePath,
    submissionChannel: spec.submissionChannel,
    studentVisaCode: spec.studentVisaCode,
    workVisaCode: spec.workVisaCode,
    searchAliases: VISA_COUNTRY_SEARCH_ALIASES[spec.countrySlug] || [],
  }));

const STANDARD_DISCLAIMER =
  "Visa rules change frequently. Fatima Global Attestation is a private document assistance agency. This checklist is for reference only. Verify latest requirements on official VFS/Embassy websites before applying.";

function buildDefaultHumanTips(
  countryName: string,
  visaTypeDisplay: "Student Visa" | "Work Visa",
  isHagueMember: boolean,
  primaryLanguage: string
): VisaHumanTip[] {
  const legalizationTerm = isHagueMember
    ? "MEA Hague Apostille sticker"
    : `MEA Normal Attestation and ${countryName} Embassy stamp`;

  return [
    {
      title: "Do Not Laminate Original Certificates Before Legalization",
      detail: `Government authorities (State HRD, SDM, MEA, and Embassies) affix physical verification stamps and the ${legalizationTerm} directly on the reverse side of your original certificate. If your degree or birth certificate is laminated, we safely remove the lamination before submission.`,
    },
    {
      title: "Check Name & Parent Spelling Across Passport and Certificates",
      detail: `Even a minor initial or surname difference between your Indian Passport, Degree Certificate, Birth Certificate, and PCC can trigger a query during ${countryName} ${visaTypeDisplay.toLowerCase()} verification. Prepare a Notarized & Legalized 'One-and-the-Same Person Affidavit' in advance if any spelling varies.`,
    },
    {
      title: "Time Your Police Clearance Certificate (PCC) & Medical Carefully",
      detail: `While educational degree legalizations remain valid long-term, most embassies and VFS centers for ${countryName} require your RPO/PSK Police Clearance Certificate (PCC) and Medical Fitness Report to be issued within 90 to 180 days of your visa appointment.`,
    },
    {
      title:
        primaryLanguage !== "English"
          ? `Legalize the Original Document First, Then Translate into ${primaryLanguage}`
          : "Keep A4 Single-Sided Photocopies of Both Front & Back Stamps",
      detail:
        primaryLanguage !== "English"
          ? `For ${countryName}, always complete State HRD/SDM and ${legalizationTerm} on the original document first so that the certified ${primaryLanguage} translation includes the Apostille/Attestation serial numbers and stamps.`
          : `At your VFS/Embassy appointment for ${countryName}, submit clear A4 single-sided photocopies of both the front of your certificate and the reverse side showing the ${legalizationTerm} so your original document is returned safely.`,
    },
  ];
}

const CURATED_CHECKLISTS: Record<string, VisaChecklistData> = {
  "italy-student-visa": {
    slug: "/visa-checklist/italy-student-visa",
    slugParam: "italy-student-visa",
    countrySlug: "italy",
    countryName: "Italy",
    isoCode: "IT",
    visaType: "student-visa",
    visaTypeDisplay: "Student Visa",
    visaSubtypeNote: "Type D Long-Stay Study Visa · Universitaly, DOV & CIMEA",
    submissionChannel:
      "VFS Global India (Embassy of Italy New Delhi & Consulates in Mumbai, Kolkata, Bengaluru)",
    isHagueMember: true,
    seoTitle: "Italy Student Visa Checklist | Apostille & Translation",
    metaDescription:
      "Italy Student Visa document checklist for Indian applicants. Check VFS rules, mandatory State HRD + MEA Apostille, DOV/CIMEA, and Italian translation.",
    h1: "Italy Student Visa Document Checklist",
    subtitle:
      "Simplified guide based on official VFS/Embassy requirements for Indian applicants. Check which documents need MEA Apostille and Translation.",
    importantInfoTitle: "Important Legalization Rule for Italy Student Visas",
    importantInfoText:
      "Italy is a Hague Convention member. Educational documents require State HRD attestation (SDM not accepted) and MEA Apostille, plus Italian translation.",
    importantHighlights: [
      {
        label: "Academic Route",
        value: "State HRD Attestation → MEA Apostille (SDM Not Accepted)",
      },
      {
        label: "Credential Evaluation",
        value: "DOV (Declaration of Value) or CIMEA Comparability",
      },
      {
        label: "Language Requirement",
        value: "Certified English-to-Italian Translation",
      },
    ],
    requirementCards: [
      {
        id: "italy-student-edu",
        categoryTitle: "Educational Documents",
        documentsText:
          "Degree Certificate, Consolidated Transcripts, Class 12 Mark Sheets, and Universitaly Pre-Enrollment Summary.",
        badgeText: "Requires HRD Attestation + MEA Apostille + Italian Translation",
        badgeTone: "teal",
        helperPoints: [
          "Original Bachelor's/Master's Degree or Class 12 certificate authenticated by the issuing State HRD (SDM stamp is not accepted for Italian study visas).",
          "Ministry of External Affairs (MEA) Hague Apostille sticker affixed after State HRD verification.",
          "Certified Italian translation required for DOV (Dichiarazione di Valore) or CIMEA Statement of Comparability.",
        ],
        weProvideService: true,
        ourServiceSummary:
          "We handle State HRD coordination, MEA Apostille, and Certified Italian Translation for Indian degrees & mark sheets.",
        ourServiceLinkPath: "/services/degree-certificate-apostille",
        ourServiceLinkLabel: "View Degree HRD + Apostille Guide",
        whatsappCtaLabel: "Book HRD + Apostille + Italian Translation",
      },
      {
        id: "italy-student-personal",
        categoryTitle: "Personal Documents",
        documentsText:
          "Birth Certificate (for family sponsorship proof), Valid Passport, Police Clearance Certificate (if requested).",
        badgeText: "MEA Apostille + Italian Translation",
        badgeTone: "teal",
        helperPoints: [
          "Birth Certificate showing parental relationship when parents sponsor your tuition and living costs.",
          "MEA Apostille + Certified Italian translation on civil certificates submitted to VFS Italy.",
          "Valid Indian passport (at least 2 blank pages) and recent white-background biometric photographs.",
        ],
        weProvideService: true,
        ourServiceSummary:
          "We provide fast-track MEA Apostille and Certified Italian Translation for Birth Certificates and PCCs.",
        ourServiceLinkPath: "/services/apostille",
        ourServiceLinkLabel: "View Personal Document Apostille",
        whatsappCtaLabel: "Get Personal Docs Apostilled & Translated",
      },
      {
        id: "italy-student-financial",
        categoryTitle: "Financial & Other Documents",
        documentsText:
          "Parental Sponsorship Affidavit, 6-Month Bank Statements (~€534.41/month), Accommodation Proof & €30,000 Health Insurance.",
        badgeText: "Affidavit Requires Notary / SDM + Apostille",
        badgeTone: "amber",
        helperPoints: [
          "Sponsorship Affidavit on non-judicial stamp paper declaring financial support from parents/guardians.",
          "Bank statements, ITR returns, education loan sanction letter, or DSU regional scholarship documents.",
          "Confirmed Italian accommodation proof, flight itinerary, and minimum €30,000 medical insurance.",
        ],
        weProvideService: true,
        ourServiceSummary:
          "We assist with Sponsorship Affidavit notarization, SDM authentication, MEA Apostille, and Italian translation.",
        ourServiceLinkPath: "/services/notary-public",
        ourServiceLinkLabel: "View Notary & Affidavit Services",
        whatsappCtaLabel: "Get Sponsorship Affidavit Legalized",
      },
    ],
    humanTips: [
      {
        title: "Why SDM Apostille is Rejected for Italy Student Visas",
        detail:
          "Italian diplomatic missions in India (New Delhi, Mumbai, Kolkata, Bengaluru) strictly mandate State HRD Education Department authentication before the MEA Apostille sticker on degrees and mark sheets for DOV. Start your State HRD process early as university verification takes time.",
      },
      {
        title: "Complete HRD + Apostille Before Certified Italian Translation",
        detail:
          "Your certified Italian translation must reflect the final document including the HRD and MEA Apostille details so that VFS Italy and the Consulate can verify both the original and translated pages together.",
      },
      {
        title: "DSU Regional Scholarship vs. Visa Financial Proof",
        detail:
          "Even if you are applying for an Italian regional scholarship (DSU), VFS Italy requires your parents' Birth Certificate relationship proof, Sponsorship Affidavit, and 6-month active bank statements + ITRs.",
      },
      {
        title: "Keep Separate Sets for DOV and Visa Application",
        detail:
          "At VFS Global India, carry your original HRD + Apostilled certificates along with clear A4 single-sided photocopies of both front and back (showing the QR Apostille sticker).",
      },
    ],
    relatedServiceLinks: [
      {
        label: "Degree Certificate Apostille",
        path: "/services/degree-certificate-apostille",
        description:
          "State HRD and MEA Apostille processing for Indian university degrees and mark sheets.",
      },
      {
        label: "Certified Italian Translation",
        path: "/translation/italian-translation",
        description:
          "Certified Italian translations formatted for VFS Italy, DOV, and Universitaly submissions.",
      },
      {
        label: "Italy Country Apostille Guide",
        path: "/countries/italy-attestation",
        description:
          "Complete document legalization guide for Indian citizens travelling to Italy.",
      },
    ],
    disclaimerText: STANDARD_DISCLAIMER,
    faqs: [
      {
        question: "Do I need to apostille my degree for this visa?",
        answer:
          "Yes. For an Italy Student Visa, your Indian degree or Class 12 certificate and transcripts must first be attested by the respective State HRD (SDM is not accepted by Italian missions for study visas), followed by an MEA Hague Apostille sticker and certified Italian translation for DOV or CIMEA.",
      },
      {
        question:
          "What is the difference between Apostille and Embassy Attestation?",
        answer:
          "An MEA Apostille is a square computer-generated sticker with a QR code issued by the Ministry of External Affairs for countries where the 1961 Hague Convention is mutually in force with India (like Italy, France, Austria, Spain, and the Netherlands). Embassy Attestation or bilateral verification is required for Non-Hague or treaty-exception countries (such as UAE, Qatar, Mainland China, and Germany).",
      },
      {
        question: "Can you help with translation for this visa?",
        answer:
          "Yes. We provide certified Italian translations along with State HRD and MEA Apostille coordination for your educational, personal, and sponsorship documents.",
      },
      {
        question: "How long does State HRD and MEA Apostille take for an Italy Student Visa?",
        answer:
          "MEA Apostille and certified Italian translation take 2 to 3 working days once pre-authentication is complete. State HRD authentication timelines depend on the state where your university is located (typically 1 to 4 weeks depending on university verification).",
      },
      {
        question: "Can I send my documents via courier if I live outside Delhi?",
        answer:
          "Yes. Applicants across all Indian states can dispatch their documents via insured courier to our Mayur Vihar Phase 1, New Delhi office, and we return the completed HRD, MEA Apostilled, and Italian-translated set to your doorstep.",
      },
    ],
    ctaWhatsappMessage: "Hi, I need help with Italy Student Visa documents.",
  },

  "germany-work-visa": {
    slug: "/visa-checklist/germany-work-visa",
    slugParam: "germany-work-visa",
    countrySlug: "germany",
    countryName: "Germany",
    isoCode: "DE",
    visaType: "work-visa",
    visaTypeDisplay: "Work Visa",
    visaSubtypeNote:
      "Opportunity Card (Chancenkarte), EU Blue Card & Skilled Worker Visa",
    submissionChannel:
      "VFS Global India & Consular Services Portal (German Missions in India)",
    isHagueMember: false,
    seoTitle: "Germany Work Visa Checklist | Anabin, ZAB, APS & Translation",
    metaDescription:
      "Germany Work Visa & Opportunity Card checklist for Indians. Note: Germany rejects Indian MEA Apostille (Art. 12). Check Anabin/ZAB, Sperrkonto & translation.",
    h1: "Germany Work Visa Document Checklist",
    subtitle:
      "Simplified guide based on official VFS/German Mission requirements for Indian applicants. Important: Due to Germany's HCCH Article 12 objection, Indian MEA Apostilles are NOT accepted in Germany.",
    importantInfoTitle:
      "Critical Legal Notice: Germany Does NOT Accept Indian MEA Apostille (HCCH Article 12 Objection)",
    importantInfoText:
      "Germany has lodged an official objection to India's accession to the Hague Apostille Convention. An MEA Apostille sticker is NOT legally valid for German authorities. Instead, work visas rely on Anabin H+ / ZAB recognition, APS India (where applicable), German Mission verification (Urkundenüberprüfung) for civil records, and certified German translation.",
    importantHighlights: [
      {
        label: "Treaty Status",
        value: "No Indian Apostille (HCCH Art. 12 Objection — Consular / APS Route)",
      },
      {
        label: "Degree Evaluation",
        value: "Anabin (H+ Institution) or ZAB Statement of Comparability",
      },
      {
        label: "Chancenkarte Funds",
        value: "Sperrkonto (€1,091/month = €13,092/year) or Formal Obligation",
      },
    ],
    requirementCards: [
      {
        id: "germany-work-edu",
        categoryTitle: "Educational Documents",
        documentsText:
          "University Degree Certificate, Semester Transcripts, Vocational Diplomas & Work Experience Letters.",
        badgeText:
          "Anabin H+ / ZAB Recognition · APS for Study Routes (No MEA Apostille)",
        badgeTone: "amber",
        helperPoints: [
          "Verify your university and degree on the Anabin database (H+ status) or apply for a ZAB Statement of Comparability.",
          "Do NOT waste money on an MEA Apostille sticker—German authorities do not recognize Indian Apostilles under Article 12.",
          "Student and select academic routes require mandatory APS India verification (aps-india.de) and sworn/certified German translation.",
        ],
        weProvideService: true,
        ourServiceSummary:
          "We assist with State HRD / university document preparation, sworn German translation, and pre-verification checks for Germany.",
        ourServiceLinkPath: "/countries/germany-attestation",
        ourServiceLinkLabel: "Read Full Germany Legalization Guide",
        whatsappCtaLabel: "Verify Germany Degree Checklist on WhatsApp",
      },
      {
        id: "germany-work-personal",
        categoryTitle: "Personal Documents",
        documentsText:
          "Birth Certificate, Marriage Certificate (for Spouse/Family Reunion), Police Clearance Certificate (PCC).",
        badgeText: "No MEA Apostille · German Embassy Verification / Translation",
        badgeTone: "amber",
        helperPoints: [
          "Indian Marriage and Birth Certificates are NOT accepted with an MEA Apostille sticker in Germany. German Missions or Standesamt offices may initiate formal document verification (Urkundenüberprüfung).",
          "Ensure names, dates, and municipal registration details match your passport identically before filing at VFS/Consulate.",
          "Sworn/certified German translation of Indian civil certificates is required by German Ausländerbehörde and Standesamt offices.",
        ],
        weProvideService: true,
        ourServiceSummary:
          "We prepare certified German translations, name-consistency affidavits, and pre-verification dossiers for German family/work visas.",
        ourServiceLinkPath: "/translation/german-translation",
        ourServiceLinkLabel: "View Certified German Translation",
        whatsappCtaLabel: "Check Personal Docs for Germany on WhatsApp",
      },
      {
        id: "germany-work-financial",
        categoryTitle: "Financial & Other Documents",
        documentsText:
          "Blocked Account (Sperrkonto) or Employment Contract, Name Discrepancy Affidavit, Health Insurance.",
        badgeText: "Sperrkonto (€1,091/month) or Verpflichtungserklärung",
        badgeTone: "teal",
        helperPoints: [
          "For Opportunity Card (Chancenkarte): Sperrkonto showing €1,091/month (€13,092/year) or a formal Verpflichtungserklärung.",
          "For EU Blue Card / Skilled Worker: Signed German employment contract and Declaration of Employment (Erklärung zum Beschäftigungsverhältnis).",
          "Name Discrepancy Affidavit (Notarized + attested if requested) when your name differs across passport and academic/civil certificates.",
        ],
        weProvideService: true,
        ourServiceSummary:
          "Need a Name Mismatch Affidavit or certified German translation for your VFS Germany file? Our Delhi desk can assist.",
        ourServiceLinkPath: "/services/notary-public",
        ourServiceLinkLabel: "View Notary & Affidavit Services",
        whatsappCtaLabel: "Check Affidavit & Translation on WhatsApp",
      },
    ],
    humanTips: buildDefaultHumanTips("Germany", "Work Visa", false, "German"),
    relatedServiceLinks: [
      {
        label: "Germany Attestation & APS Guide",
        path: "/countries/germany-attestation",
        description:
          "Official guide to Germany's HCCH Article 12 objection, APS India, Embassy verification & sworn translation.",
      },
      {
        label: "Certified German Translation",
        path: "/translation/german-translation",
        description:
          "Certified English-to-German translations for VFS Germany, Standesamt, and ZAB/employer submissions.",
      },
      {
        label: "State HRD Attestation Guide",
        path: "/services/state-hrd-home-department-attestation",
        description:
          "University and State HRD document verification across India.",
      },
    ],
    disclaimerText: STANDARD_DISCLAIMER,
    faqs: [
      {
        question: "Is an Indian MEA Apostille valid for a Germany Work Visa or Blue Card?",
        answer:
          "No. The Federal Republic of Germany has lodged an official HCCH Article 12 objection to India's accession to the Hague Apostille Convention. Therefore, an Indian MEA Apostille sticker is NOT legally valid for German embassies, VFS, or German local authorities.",
      },
      {
        question:
          "What is required instead of an MEA Apostille for Germany?",
        answer:
          "For degrees, German authorities require Anabin H+ recognition or a ZAB Statement of Comparability (and mandatory APS India verification for student/academic admission routes). For civil records (Birth/Marriage), German Missions or Standesamt offices conduct official document verification (Urkundenüberprüfung) when required, paired with certified German translations.",
      },
      {
        question: "Can you help with certified German translation for this visa?",
        answer:
          "Yes. We provide certified German translations for Indian educational, marriage, birth, PCC, and affidavit documents formatted cleanly for VFS Germany, ZAB, and German municipal authorities.",
      },
      {
        question: "What is the Blocked Account (Sperrkonto) requirement for the Germany Opportunity Card?",
        answer:
          "For the Germany Opportunity Card (Chancenkarte), Indian applicants without a formal German obligation letter (Verpflichtungserklärung) or part-time job contract must show a Blocked Account (Sperrkonto) funded with €1,091 per month (€13,092 for 12 months).",
      },
      {
        question: "Do Marriage and Birth Certificates need MEA Apostille when bringing my spouse to Germany?",
        answer:
          "No—an Indian MEA Apostille is NOT accepted by Germany due to its Article 12 objection. Instead, submit clean original municipal/registrar Marriage and Birth Certificates (with certified German translation); depending on your case, the German Embassy/Consulate or Standesamt may initiate a formal Urkundenüberprüfung (document verification).",
      },
    ],
    ctaWhatsappMessage: "Hi, I need help with Germany Work Visa documents.",
  },

  "israel-work-visa": {
    slug: "/visa-checklist/israel-work-visa",
    slugParam: "israel-work-visa",
    countrySlug: "israel",
    countryName: "Israel",
    isoCode: "IL",
    visaType: "work-visa",
    visaTypeDisplay: "Work Visa",
    visaSubtypeNote:
      "Israel B/1 Work Visa · Caregiver, Construction, Expert & Employment Permit",
    submissionChannel:
      "Israel Visa Application Centre (IVP / VFS India — New Delhi, Mumbai, Bengaluru)",
    isHagueMember: true,
    seoTitle: "Israel Work Visa Checklist | Apostille & Translation",
    metaDescription:
      "Israel B/1 Work Visa document checklist for Indians. Check mandatory RPO PCC Apostille, ₹100 Family Details Affidavit Apostille, and approved medical tests.",
    h1: "Israel Work Visa Document Checklist",
    subtitle:
      "Simplified guide based on official VFS/Embassy requirements for Indian applicants. Check which documents need MEA Apostille and Translation.",
    importantInfoTitle:
      "Important Legalization Rule for Israel B/1 Work Visas",
    importantInfoText:
      "Israel is a Hague Convention member. For an Israel B/1 Work Visa, your RPO Police Clearance Certificate (PCC), Family Details Self-Affidavit (on ₹100 stamp paper), and Marriage Certificate MUST carry an original MEA Apostille sticker, alongside medical reports from an Embassy-approved clinic.",
    importantHighlights: [
      {
        label: "Mandatory PCC Rule",
        value: "Recent RPO/PSK Police Clearance Certificate with MEA Apostille",
      },
      {
        label: "Family Details Affidavit",
        value: "Self-Affidavit on ₹100 Stamp Paper + Notary + SDM + MEA Apostille",
      },
      {
        label: "Approved Medical Clinics",
        value: "East West Medical Center (Delhi) or V.M. Medical Centre (Mumbai)",
      },
    ],
    requirementCards: [
      {
        id: "israel-work-edu",
        categoryTitle: "Educational Documents",
        documentsText:
          "Caregiver / Nursing Training Diploma, Skill Certificate, or University Degree (for B/1 Expert Visa) & Experience Letters.",
        badgeText: "Requires SDM/HRD + MEA Apostille",
        badgeTone: "teal",
        helperPoints: [
          "Original Caregiver / Nursing training certificate or University Degree (for B/1 Foreign Expert category) verified via SDM/State HRD.",
          "Ministry of External Affairs (MEA) Hague Apostille sticker affixed on the original qualification certificate.",
          "Work experience certificates matching the Israeli employer's PIBA permit category.",
        ],
        weProvideService: true,
        ourServiceSummary:
          "We complete SDM/HRD verification and MEA Apostille for Nursing, Caregiver, Diploma, and Degree certificates for Israel.",
        ourServiceLinkPath: "/services/degree-certificate-apostille",
        ourServiceLinkLabel: "View Degree & Diploma Apostille Guide",
        whatsappCtaLabel: "Book Qualification Apostille for Israel",
      },
      {
        id: "israel-work-personal",
        categoryTitle: "Personal Documents",
        documentsText:
          "RPO Police Clearance Certificate (PCC), Marriage Certificate, Valid & Expired Passports (2–3 Years Validity), Aadhaar/PAN.",
        badgeText: "Mandatory MEA Apostille on PCC & Marriage Cert",
        badgeTone: "teal",
        helperPoints: [
          "Original Police Clearance Certificate (PCC) issued by the Regional Passport Office (RPO/PSK) within the last 1–3 months — MUST carry an MEA Apostille sticker.",
          "Original Marriage Certificate with MEA Apostille sticker (if married; spouse appearance/ID may also be required at IVP submission).",
          "All current and expired original passports (minimum 2–3 years validity remaining) plus white-background photographs (5.5 × 5.5 cm or 3.5 × 4.5 cm per category).",
        ],
        weProvideService: true,
        ourServiceSummary:
          "We provide express MEA Hague Apostille for RPO Police Clearance Certificates (PCC) and Marriage Certificates from our New Delhi desk.",
        ourServiceLinkPath: "/services/apostille",
        ourServiceLinkLabel: "View PCC & Personal Document Apostille",
        whatsappCtaLabel: "Get Israel PCC & Marriage Cert Apostilled",
      },
      {
        id: "israel-work-financial",
        categoryTitle: "Financial & Other Documents",
        documentsText:
          "Family Details Affidavit (₹100 Stamp Paper), Ministry of Interior (PIBA) Permit, Employment Contract & Approved Medical Report.",
        badgeText: "Family Affidavit Needs MEA Apostille + Approved Medical",
        badgeTone: "amber",
        helperPoints: [
          "Family Details Self-Affidavit drafted on ₹100 non-judicial stamp paper, notarized, SDM-authenticated, and legalized with an MEA Apostille sticker.",
          "Prior Work Permit Approval from the Israeli Ministry of Interior (Population and Immigration Authority - PIBA) and signed Employment Contract.",
          "Medical Fitness Report (Chest X-Ray for TB, HIV/AIDS, Hepatitis B/C, Blood Panel) strictly from Embassy-recognized centers: East West Medical Center (New Delhi) or V.M. Medical Centre (Mumbai).",
        ],
        weProvideService: true,
        ourServiceSummary:
          "We draft, notarize, SDM-verify, and MEA-Apostille the mandatory ₹100 Family Details Affidavit for Israel B/1 Work Visa files.",
        ourServiceLinkPath: "/services/notary-public",
        ourServiceLinkLabel: "View Affidavit & Notary Services",
        whatsappCtaLabel: "Get Israel Family Affidavit Apostilled",
      },
    ],
    humanTips: [
      {
        title: "RPO Police Clearance Certificate (PCC) Must Be Fresh & Apostilled",
        detail:
          "Israel Visa Application Centres (IVP/VFS) strictly check that your PCC was issued by the Regional Passport Office (RPO/PSK) — not a local police station — and carries an original MEA Hague Apostille sticker on the reverse.",
      },
      {
        title: "₹100 Stamp Paper Family Details Affidavit Must Also Be Apostilled",
        detail:
          "Many applicants only notarize their Family Details Affidavit and face file rejection at IVP. The ₹100 stamp paper affidavit declaring whether any family members reside in Israel must undergo Notary → SDM → MEA Apostille.",
      },
      {
        title: "Use Only Embassy-Recognized Medical Clinics",
        detail:
          "Medical reports from general hospitals are not accepted for Israel B/1 visas. Complete your medical screening (TB Chest X-Ray, HIV, Hepatitis, Blood tests) only at East West Medical Center (New Delhi) or V.M. Medical Centre (Mumbai).",
      },
      {
        title: "Print All Copies Single-Sided on A4 Paper",
        detail:
          "IVP/VFS Israel requires all passport copies (first and last page on a single A4 sheet), contract copies, and apostilled document copies to be printed strictly single-sided on A4 paper without staples.",
      },
    ],
    relatedServiceLinks: [
      {
        label: "MEA Apostille for PCC & Affidavits",
        path: "/services/apostille",
        description:
          "Fast-track MEA Hague Apostille for RPO PCC, Family Details Affidavit, and Marriage Certificates.",
      },
      {
        label: "Degree & Diploma Apostille",
        path: "/services/degree-certificate-apostille",
        description:
          "SDM/HRD + MEA Apostille for Caregiver, Nursing, and B/1 Expert qualifications.",
      },
      {
        label: "Certified Hebrew Translation",
        path: "/translation/hebrew-translation",
        description:
          "Certified Hebrew & English translation support for Israel visa documents.",
      },
    ],
    disclaimerText: STANDARD_DISCLAIMER,
    faqs: [
      {
        question: "Do I need to apostille my PCC and Family Affidavit for an Israel B/1 Work Visa?",
        answer:
          "Yes. Under official Embassy of Israel / IVP India guidelines, your RPO Police Clearance Certificate (PCC), your Family Details Self-Affidavit (on ₹100 stamp paper), and your Marriage Certificate (if married) must all carry an original MEA Hague Apostille sticker.",
      },
      {
        question:
          "What is the difference between Apostille and Embassy Attestation?",
        answer:
          "Israel is a member of the 1961 Hague Apostille Convention. Therefore, Indian public documents (PCC, affidavits, marriage certificates, and diplomas) are legalized via an MEA Apostille sticker from the Ministry of External Affairs rather than consular stamping.",
      },
      {
        question: "Can you help with translation for this visa?",
        answer:
          "Yes. If any of your civil, marriage, or training certificates are in Hindi or a regional Indian language, we provide certified English/Hebrew translations alongside MEA Apostille processing.",
      },
      {
        question: "How fast can you complete MEA Apostille on my Israel PCC and ₹100 Family Affidavit?",
        answer:
          "We complete direct MEA Hague Apostille on your RPO Police Clearance Certificate (PCC) and Notary + Delhi SDM + MEA Hague Apostille on your ₹100 Family Details Affidavit and Marriage Certificate within 2 to 3 working days at our New Delhi desk.",
      },
      {
        question: "Which medical centers in India are approved for the Israel B/1 Work Visa?",
        answer:
          "Medical screenings for Israel B/1 Work Visas must be performed at clinics recognized by the Embassy/Consulate of Israel in India, such as East West Medical Center in New Delhi or V.M. Medical Centre in Mumbai.",
      },
    ],
    ctaWhatsappMessage: "Hi, I need help with Israel Work Visa documents.",
  },
};

function buildSpecChecklist(
  spec: CountryVisaSpec,
  visaType: VisaTypeSlug
): VisaChecklistData {
  const key = `${spec.countrySlug}-${visaType}`;
  if (CURATED_CHECKLISTS[key]) {
    return CURATED_CHECKLISTS[key];
  }

  const isStudent = visaType === "student-visa";
  const isGermany = spec.countrySlug === "germany";
  const isSaudi = spec.countrySlug === "saudi-arabia";
  const isChina = spec.countrySlug === "china";
  const isCanada = spec.countrySlug === "canada";
  const visaTypeDisplay = isStudent ? "Student Visa" : "Work Visa";
  const slug = `/visa-checklist/${spec.countrySlug}-${visaType}`;
  const needsTranslation = spec.primaryLanguage !== "English";
  const translationPhrase = needsTranslation
    ? ` + ${spec.primaryLanguage} Translation`
    : " (Certified English Translation if Regional)";

  const shortCountryName = spec.countryName
    .replace(/\s*\([^)]*\)/g, "")
    .trim();

  const legalizationMethod = isGermany
    ? "APS India Verification & Sworn German Translation (No Indian MEA Apostille)"
    : spec.isHagueMember
    ? "MEA Hague Apostille"
    : `MEA Normal Attestation + ${spec.countryName} Embassy Legalization`;

  const importantInfoText = isStudent
    ? spec.studentImportantRule
    : spec.workImportantRule;

  const badgeAcademic = isStudent
    ? spec.studentBadgeAcademic
    : spec.workBadgeAcademic;

  const badgePersonal = isStudent
    ? spec.studentBadgePersonal
    : spec.workBadgePersonal;

  const badgeFinancial = isStudent
    ? spec.studentBadgeFinancial
    : spec.workBadgeFinancial;

  const academicRuleText = isStudent
    ? spec.studentAcademicRule
    : spec.workAcademicRule;

  const personalRuleText = isStudent
    ? spec.studentPersonalRule
    : spec.workPersonalRule;

  const financialRuleText = isStudent
    ? spec.studentFinancialRule
    : spec.workFinancialRule;

  const titleRouteTag = isGermany
    ? "APS India & Translation"
    : spec.specialTreatyNote
    ? "Embassy Legalization"
    : spec.isHagueMember
    ? "MEA Apostille"
    : "Embassy Attestation";

  const buildChecklistMetaDescription = (): string => {
    if (isGermany && isStudent) {
      return "Germany Student Visa checklist for Indian applicants. No MEA Apostille (Art. 12): check mandatory APS India certificate, Sperrkonto & German translation.";
    }
    if (isCanada && !isStudent) {
      return "Canada Work Visa checklist from India. Check university-sealed WES ECA rules vs. MEA Apostille for PCC, birth & marriage docs + English/French translation.";
    }
    if (isSaudi) {
      return `Saudi Arabia ${visaTypeDisplay} checklist from India. No Indian MEA Apostille: check State HRD, MEA Normal, SACM, Saudi Embassy, MOFA & Arabic translation.`;
    }
    if (isChina) {
      return `China ${visaTypeDisplay} document checklist from India. No MEA Apostille: check HRD/SDM, MEA Normal, Chinese Embassy legalization & Mandarin translation rules.`;
    }

    const docList = isStudent
      ? "degree, transcripts, birth cert & PCC"
      : "degree, PCC, marriage & birth certificates";

    let rawDesc: string;
    if (spec.specialTreatyNote) {
      rawDesc = `${shortCountryName} ${visaTypeDisplay} checklist from India. Check HRD/SDM, MEA Normal, Embassy legalization${
        needsTranslation ? ` & ${spec.primaryLanguage} translation` : ""
      } for ${docList}.`;
    } else if (spec.isHagueMember) {
      rawDesc = `${shortCountryName} ${visaTypeDisplay} document checklist from India. Check SDM/HRD, MEA Hague Apostille${
        needsTranslation ? ` & ${spec.primaryLanguage} translation` : " & VFS filing"
      } rules for ${docList}.`;
    } else {
      rawDesc = `${shortCountryName} ${visaTypeDisplay} document checklist from India. Check State HRD/SDM, MEA Normal, Embassy attestation${
        needsTranslation ? ` & ${spec.primaryLanguage} translation` : ""
      } for ${docList}.`;
    }

    if (rawDesc.length <= 158) {
      return rawDesc;
    }

    // Compact fallback preserving crisp 125–158 char CTR hook for long country/language names
    const shortDocList = isStudent
      ? "degrees, PCC & birth docs"
      : "degrees, PCC & civil docs";
    const isStrictStateHrdCountry =
      spec.countrySlug === "saudi-arabia" ||
      spec.countrySlug === "qatar" ||
      spec.countrySlug === "kuwait";
    const compact = spec.isHagueMember
      ? `${shortCountryName} ${visaTypeDisplay} checklist from India. Check SDM/HRD, MEA Apostille${
          needsTranslation ? ` & ${spec.primaryLanguage} translation` : ""
        } for ${shortDocList}.`
      : `${shortCountryName} ${visaTypeDisplay} checklist from India. Check ${
          isStrictStateHrdCountry ? "State HRD" : "HRD/SDM"
        }, MEA & Embassy attestation${
          needsTranslation ? ` + ${spec.primaryLanguage} translation` : ""
        } for ${shortDocList}.`;

    return compact.length <= 158
      ? compact
      : `${shortCountryName} ${visaTypeDisplay} checklist from India: check ${
          spec.isHagueMember ? "MEA Apostille" : "MEA & Embassy attestation"
        }${needsTranslation ? `, ${spec.primaryLanguage} translation` : ""} & VFS rules.`;
  };

  return {
    slug,
    slugParam: key,
    countrySlug: spec.countrySlug,
    countryName: spec.countryName,
    isoCode: spec.isoCode,
    visaType,
    visaTypeDisplay,
    visaSubtypeNote: isStudent ? spec.studentVisaCode : spec.workVisaCode,
    submissionChannel: spec.submissionChannel,
    isHagueMember: spec.isHagueMember,
    seoTitle: `${
      spec.countryName.includes("(UAE)") ? "UAE" : shortCountryName
    } ${visaTypeDisplay} Checklist | ${titleRouteTag}`,
    metaDescription: buildChecklistMetaDescription(),
    h1: `${spec.countryName} ${visaTypeDisplay} Document Checklist`,
    subtitle: `Official ${
      isStudent ? spec.studentVisaCode : spec.workVisaCode
    } document checklist for Indian applicants submitting via ${
      spec.submissionChannel
    }, covering ${legalizationMethod}${
      needsTranslation && !isGermany
        ? ` and certified ${spec.primaryLanguage} translation`
        : isGermany
        ? " and German Mission compliance"
        : " and regional-to-English certification"
    }.`,
    importantInfoTitle: `Important Legalization Rule for ${spec.countryName} ${visaTypeDisplay}s`,
    importantInfoText,
    importantHighlights: [
      {
        label: "Legalization Route",
        value: isGermany
          ? "No Indian MEA Apostille (HCCH Art. 12) · APS India & Consular Rules"
          : spec.specialTreatyNote
          ? "MEA Normal Attestation + Embassy Legalization (No Apostille)"
          : legalizationMethod,
      },
      {
        label: "Submission Channel",
        value: spec.submissionChannel,
      },
      {
        label: "Language & Translation",
        value: needsTranslation
          ? `Certified English to ${spec.primaryLanguage} Translation`
          : "English Accepted (Certified Translation if Regional)",
      },
    ],
    requirementCards: [
      {
        id: `${key}-edu`,
        categoryTitle: "Educational Documents",
        documentsText: isStudent
          ? "Degree Certificate, Consolidated Transcripts, Class 10 & 12 Mark Sheets, Official Admission / Offer Letter."
          : "University Degree Certificate, Technical Diploma, Transcripts & Work Experience Certificates.",
        badgeText: badgeAcademic,
        badgeTone: "teal",
        helperPoints: [
          academicRuleText,
          isGermany
            ? "Do NOT pay for an Indian MEA Apostille sticker—Germany maintains an HCCH Article 12 objection; students use APS India (aps-india.de) while work routes use Anabin/ZAB."
            : spec.countrySlug === "saudi-arabia"
            ? "Strictly authenticated via Issuing-State HRD (Delhi SDM is rejected for regular degrees), MEA Normal Attestation, Saudi Cultural Attaché (SACM), Royal Saudi Embassy, and Saudi MOFA."
            : spec.countrySlug === "qatar"
            ? "Strictly authenticated via Issuing-State HRD (Delhi SDM is rejected for Qatar degrees) along with Final Marksheets and University Bonafide Letter, followed by MEA Normal Attestation, Qatar Embassy, and Qatar MOFA."
            : spec.countrySlug === "kuwait"
            ? "Strictly authenticated via Issuing-State HRD (Delhi SDM is not accepted for Kuwait degrees), followed by MEA Normal Attestation, Embassy of Kuwait legalization, and Kuwait MOFA."
            : spec.isHagueMember
            ? `Authenticated via issuing State HRD or SDM followed by an official MEA Hague Apostille sticker.`
            : `Authenticated via issuing State HRD or SDM, MEA Normal Attestation, and ${spec.countryName} Embassy/Consulate legalization.`,
          needsTranslation
            ? `Accompanied by certified ${spec.primaryLanguage} translation for official submission.`
            : "Certified English translation required if any mark sheet or certificate is in a regional Indian language.",
        ],
        weProvideService: true,
        ourServiceSummary: isGermany
          ? isStudent
            ? "We assist with Sworn German Translation, Name Discrepancy Affidavits, and pre-verification document checks for Germany student & APS academic files."
            : "We assist with Sworn German Translation, Name Discrepancy Affidavits, and Anabin/ZAB & consular document readiness for Germany EU Blue Card & work visa files."
          : `We handle complete ${legalizationMethod}${translationPhrase} for Indian degrees, diplomas, and mark sheets.`,
        ourServiceLinkPath: isGermany
          ? "/countries/germany-attestation"
          : "/services/degree-certificate-apostille",
        ourServiceLinkLabel: isGermany
          ? "Read Full Germany APS & Legalization Guide"
          : "View Degree Attestation & Apostille Guide",
        whatsappCtaLabel: isGermany
          ? isStudent
            ? "Check Germany Student Docs on WhatsApp"
            : "Check Germany Work Docs on WhatsApp"
          : `Get Degree Legalized for ${spec.countryName}`,
      },
      {
        id: `${key}-personal`,
        categoryTitle: "Personal Documents",
        documentsText: isStudent
          ? "Birth Certificate, Police Clearance Certificate (PCC), Medical Report, Valid Passport & Biometric Photos."
          : "Police Clearance Certificate (PCC), Marriage Certificate, Children's Birth Certificates & Valid Passport.",
        badgeText: badgePersonal,
        badgeTone: "teal",
        helperPoints: [
          personalRuleText,
          isGermany
            ? "Indian civil certificates do NOT use an MEA Apostille sticker for Germany; German Missions or Standesamt offices may initiate Urkundenüberprüfung if required."
            : spec.isHagueMember
            ? `Original civil certificates and RPO/PSK PCC receive an MEA Hague Apostille sticker.`
            : `Original civil certificates undergo SDM/State Home verification (RPO/PSK PCC submits directly to MEA), followed by MEA Attestation and ${spec.countryName} Embassy legalization.`,
          needsTranslation
            ? `Certified ${spec.primaryLanguage} translation of ${isGermany ? "civil and personal" : "apostilled/attested personal"} documents.`
            : "Ensure passport has at least 2 blank pages and meets minimum validity rules.",
        ],
        weProvideService: true,
        ourServiceSummary: isGermany
          ? "We prepare certified German translations and pre-verification personal dossiers from our Mayur Vihar Phase 1, New Delhi office."
          : `We process PCC, Birth & Marriage Certificate ${legalizationMethod} from our Mayur Vihar Phase 1, New Delhi office.`,
        ourServiceLinkPath: isGermany
          ? "/translation/german-translation"
          : spec.isHagueMember
          ? "/services/apostille"
          : "/services/embassy-legalization",
        ourServiceLinkLabel: isGermany
          ? "View Certified German Translation"
          : spec.isHagueMember
          ? "View Personal Document Apostille"
          : "View Embassy Legalization Guide",
        whatsappCtaLabel: isGermany
          ? "Book German Translation on WhatsApp"
          : `Book PCC / Civil Docs for ${spec.countryName}`,
      },
      {
        id: `${key}-financial`,
        categoryTitle: "Financial & Other Documents",
        documentsText: isStudent
          ? "Parental Sponsorship Affidavit, 6-Month Bank Statements, ITRs, Tuition Receipt, Accommodation & Health Insurance."
          : "Work Permit / Visa Approval, Signed Employment Contract, Name Discrepancy Affidavit & Medical/Insurance Proof.",
        badgeText: badgeFinancial,
        badgeTone: "amber",
        helperPoints: [
          financialRuleText,
          "One-and-the-Same Person / Name Discrepancy Affidavit if your name spelling varies across passport and academic records.",
          isGermany
            ? "Supporting stamp-paper affidavits are notarized and paired with certified German translation where requested by VFS Germany."
            : spec.isHagueMember
            ? "Supporting stamp-paper affidavits are notarized, SDM-authenticated, and legalized with an MEA Apostille sticker."
            : `Supporting affidavits are notarized, SDM-authenticated, and legalized via MEA and the ${spec.countryName} Embassy.`,
        ],
        weProvideService: true,
        ourServiceSummary:
          "We draft, notarize, and legalize Sponsorship, Family Details & Name Discrepancy Affidavits.",
        ourServiceLinkPath: "/services/notary-public",
        ourServiceLinkLabel: "View Notary & Affidavit Services",
        whatsappCtaLabel: "Get Affidavit Notarized & Legalized",
      },
    ],
    humanTips: buildDefaultHumanTips(
      spec.countryName,
      visaTypeDisplay,
      spec.isHagueMember,
      spec.primaryLanguage
    ),
    relatedServiceLinks: [
      {
        label: isGermany
          ? "Germany APS & Treaty Exception Guide"
          : spec.isHagueMember
          ? "MEA Apostille Services"
          : "Embassy Legalization & MOFA",
        path: isGermany
          ? "/countries/germany-attestation"
          : spec.isHagueMember
          ? "/services/apostille"
          : "/services/embassy-legalization",
        description: `Complete ${legalizationMethod} workflow for Indian documents.`,
      },
      {
        label: needsTranslation
          ? `Certified ${spec.primaryLanguage} Translation`
          : "Certified Document Translation",
        path: spec.translationPath,
        description: `Certified translations accepted for ${spec.countryName} visa and official submissions.`,
      },
      {
        label: `${spec.countryName} Country Legalization Guide`,
        path: spec.countryGuidePath,
        description: `Detailed document authentication guide for ${spec.countryName}.`,
      },
    ],
    disclaimerText: STANDARD_DISCLAIMER,
    faqs: [
      {
        question: `Do I need to apostille my degree for a ${spec.countryName} ${visaTypeDisplay}?`,
        answer: isGermany
          ? "No. Germany maintains an official HCCH Article 12 objection to Indian MEA Apostilles, so an Indian Apostille sticker is NOT valid for German universities or VFS Germany. Indian students must obtain a mandatory APS India Certificate (aps-india.de) along with sworn German translation where required."
          : isSaudi
          ? "No—Indian MEA Apostille stickers are NOT accepted in Saudi Arabia. Your degree must follow the full 5-step embassy legalization chain: Issuing-State HRD (regular full-time degree; SDM rejected) → MEA Normal Attestation → Saudi Cultural Attaché (SACM) → Royal Saudi Embassy New Delhi → Saudi MOFA."
          : isCanada && !isStudent
          ? "For WES/IQAS Educational Credential Assessment (ECA), you do NOT need an MEA Apostille on your degree—your Indian university must send sealed electronic or physical transcripts directly to WES/IQAS. However, since Canada joined the Hague Convention on Jan 11, 2024, Indian Birth, Marriage, PCC, POA, and employer-requested documents use a standard MEA Apostille sticker."
          : spec.specialTreatyNote
          ? `${spec.specialTreatyNote} Your degree must be attested by State HRD/SDM, MEA New Delhi, and legalized by the ${spec.countryName} Embassy.`
          : spec.isHagueMember
          ? `Yes. Since ${spec.countryName} is a member of the 1961 Hague Apostille Convention, Indian educational degrees and personal certificates requiring international authentication must receive an MEA Apostille sticker${
              needsTranslation
                ? ` and certified ${spec.primaryLanguage} translation`
                : ""
            }.`
          : spec.countrySlug === "qatar"
          ? "No—because Qatar is a Non-Hague country, an Apostille sticker is not valid. Qatar Embassy New Delhi strictly mandates Issuing-State HRD (Delhi SDM is NOT accepted for degrees) along with your Final Marksheet and University Bonafide Letter, followed by MEA Normal Attestation, Qatar Embassy legalization, and Qatar MOFA."
          : spec.countrySlug === "kuwait"
          ? "No—because Kuwait is a Non-Hague country, an Apostille sticker is not valid. Kuwait Embassy mandates Issuing-State HRD authentication (Delhi SDM is NOT accepted for educational degrees), followed by MEA Normal Attestation, Embassy of Kuwait legalization, and Kuwait MOFA."
          : `No—because ${spec.countryName} is a Non-Hague country, an Apostille sticker is not valid. Your degree must go through State HRD/SDM verification, MEA Normal Attestation, and ${spec.countryName} Embassy legalization.`,
      },
      {
        question:
          "What is the difference between Apostille and Embassy Attestation?",
        answer:
          "An MEA Apostille is a QR-coded square sticker issued by the Ministry of External Affairs for Hague Convention member countries where the treaty is mutually in force with India (such as Italy, Austria, France, Netherlands, Israel, UK, USA, Canada, Spain, Portugal, Poland, and Vietnam from Sept 11, 2026). Embassy Attestation or bilateral verification is required for Non-Hague and Embassy-Required / Article 12 exception countries (such as the UAE, Saudi Arabia, Qatar, Kuwait, Mainland China, Germany, Malaysia, Thailand, and Egypt).",
      },
      {
        question: `Can you help with translation for my ${spec.countryName} ${visaTypeDisplay} documents?`,
        answer: needsTranslation
          ? `Yes. We provide certified ${spec.primaryLanguage} translations along with ${legalizationMethod} for all your educational, PCC, civil, and affidavit documents.`
          : "Yes. If any of your birth, marriage, PCC, or academic certificates are in Hindi or a regional Indian language, we provide certified English translations alongside MEA legalization.",
      },
      {
        question: `How many days does document legalization take for a ${spec.countryName} ${visaTypeDisplay}?`,
        answer: isGermany
          ? "Certified German translations and notarized affidavits typically take 2 to 4 working days at our New Delhi desk. Official APS India verification timelines are governed directly by APS India (aps-india.de) and depend on university verification queues."
          : spec.isHagueMember
          ? `SDM + MEA Hague Apostille processing takes 2 to 3 working days at our New Delhi desk. If your ${spec.countryName} visa route specifically requires State HRD pre-authentication on educational degrees, the timeline depends on university verification in the issuing state.`
          : `MEA Normal Attestation and ${spec.countryName} Embassy legalization in New Delhi typically take 5 to 10 working days depending on consular processing schedules.`,
      },
      {
        question: `Can I submit my documents from outside Delhi for ${spec.countryName} visa legalization?`,
        answer:
          "Yes. Our central processing office at Mayur Vihar Phase 1, New Delhi supports applicants across all Indian states and abroad via secure, trackable courier.",
      },
    ],
    ctaWhatsappMessage: `Hi, I need help with ${spec.countryName} ${visaTypeDisplay} documents.`,
  };
}

export const VISA_CHECKLIST_PAGES: VisaChecklistData[] =
  SORTED_COUNTRY_VISA_SPECS.flatMap((spec) => [
    buildSpecChecklist(spec, "student-visa"),
    buildSpecChecklist(spec, "work-visa"),
  ]);

/**
 * Generates static route parameters for every country + visa type slug
 * (e.g. [{ slug: "italy-student-visa" }, { slug: "germany-work-visa" }, ...]).
 */
export function generateStaticParams(): Array<{ slug: string }> {
  return VISA_CHECKLIST_PAGES.map((page) => ({
    slug: page.slugParam,
  }));
}

export function getVisaChecklistBySlug(
  slug: string
): VisaChecklistData | undefined {
  const cleanSlug = slug
    .trim()
    .toLowerCase()
    .replace(/^\/+/, "")
    .replace(/^visa-checklists\//, "")
    .replace(/^visa-checklist\//, "")
    .replace(/\/+$/, "");

  const aliasMap: Record<string, string> = {
    "germany-opportunity-card": "germany-work-visa",
    "uk-skilled-worker": "uk-work-visa",
    "uae-employment-visa": "uae-work-visa",
    "israel-b1-work-visa": "israel-work-visa",
  };
  const resolvedSlug = aliasMap[cleanSlug] || cleanSlug;

  return VISA_CHECKLIST_PAGES.find(
    (item) => item.slugParam === resolvedSlug
  );
}

const VISA_CHECKLIST_COUNTRY_ALIASES: Record<string, string> = {
  "united-arab-emirates": "uae",
  "uae-mofa-attestation": "uae",
  "uae-attestation": "uae",
  "united-kingdom": "uk",
  "uk-attestation": "uk",
  "united-states": "usa",
  "united-states-of-america": "usa",
  "usa-attestation": "usa",
  "saudi-arabia-attestation": "saudi-arabia",
};

export function getVisaChecklistByCountryAndType(
  countrySlug: string,
  visaType: VisaTypeSlug
): VisaChecklistData | undefined {
  const raw = (countrySlug || "").trim().toLowerCase();
  const stripped = raw.replace(
    /-(?:mofa-attestation|attestation|apostille|legalization)$/i,
    ""
  );
  const normalized =
    VISA_CHECKLIST_COUNTRY_ALIASES[raw] ||
    VISA_CHECKLIST_COUNTRY_ALIASES[stripped] ||
    stripped ||
    raw;

  return VISA_CHECKLIST_PAGES.find(
    (item) =>
      (item.countrySlug === raw || item.countrySlug === normalized) &&
      item.visaType === visaType
  );
}

export function getVisaChecklistByPath(
  path: string
): VisaChecklistData | undefined {
  const clean = path.replace(/\/+$/, "").toLowerCase();
  if (clean === "/visa-checklist" || clean === "/visa-checklists") {
    return undefined;
  }

  if (
    !clean.startsWith("/visa-checklist/") &&
    !clean.startsWith("/visa-checklists/")
  ) {
    return undefined;
  }

  return getVisaChecklistBySlug(clean);
}

/**
 * Returns `count` (default 4) popular items that rotate 10 times per 24-hour day
 * (every 144 minutes = 8,640,000 ms) from the priority pool at the start of `items`.
 */
export function getRotatingPopularItems<T>(
  items: T[],
  count: number = 4,
  poolLimit: number = 28
): T[] {
  if (items.length <= count) {
    return items;
  }
  const poolSize = Math.min(items.length, Math.max(count, poolLimit));
  const pool = items.slice(0, poolSize);

  // 24 hours / 10 = 2.4 hours = 8,640,000 ms per rotation slot
  const slot = Math.floor(Date.now() / 8640000);
  const startIndex = (slot * 3) % pool.length;

  const result: T[] = [];
  for (let i = 0; i < count; i++) {
    result.push(pool[(startIndex + i) % pool.length]);
  }
  return result;
}


