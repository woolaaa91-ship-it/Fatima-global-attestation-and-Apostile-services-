import { getWhatsAppUrl } from "../config/business";

export interface CountryTranslationRule {
  countryKey: string;
  countryName: string;
  shortName: string;
  officialLanguage: string;
  certificationTypeBadge: string;
  swornTerm: string;
  requirementRule: string;
  authorityDetails: string;
  countryPageSlug: string;
  category: "sworn-eu" | "gcc-arabic" | "english-affidavit" | "other-certified";
}

export const COUNTRY_TRANSLATION_MANDATORY_NOTE =
  "Submitting a standard translation without the required sworn certification can lead to visa rejection. We coordinate with authorized translators for this destination.";

export function buildTranslationWhatsAppUrl(countryName: string): string {
  return getWhatsAppUrl(
    `Hi, I need a certified translation for ${countryName.trim()}`
  );
}

/**
 * Central mapping of countries to their exact official Language & Translation Requirements.
 * Targets high-intent SEO queries such as "Sworn translator for Germany (Beeidigter Übersetzer)",
 * "Traductor Jurado for Spain", "Traducteur Assermenté for France", and "Traduttore Giurato for Italy".
 */
export const COUNTRY_TRANSLATION_RULES: Record<string, CountryTranslationRule> = {
  france: {
    countryKey: "france",
    countryName: "France",
    shortName: "France",
    officialLanguage: "French",
    certificationTypeBadge: "Sworn Court-Certified Translation",
    swornTerm: "Traducteur Assermenté",
    requirementRule:
      'French. Requires a "Traducteur Assermenté" (Sworn/Court-certified translator in France).',
    authorityDetails:
      "Recognized by French Courts of Appeal (Cour d'Appel), Campus France, OFII, Prefectures, and VFS France.",
    countryPageSlug: "france-attestation",
    category: "sworn-eu",
  },
  germany: {
    countryKey: "germany",
    countryName: "Germany",
    shortName: "Germany",
    officialLanguage: "German",
    certificationTypeBadge: "Sworn Court-Certified Translation",
    swornTerm: "Beeidigter Übersetzer",
    requirementRule:
      'German. Requires a "Beeidigter Übersetzer" (Sworn translator in Germany).',
    authorityDetails:
      "Publicly appointed and sworn translator (Vereidigter / Ermächtigter Übersetzer) for German Embassy, APS India, Uni-Assist, and Standesamt.",
    countryPageSlug: "germany-attestation",
    category: "sworn-eu",
  },
  italy: {
    countryKey: "italy",
    countryName: "Italy",
    shortName: "Italy",
    officialLanguage: "Italian",
    certificationTypeBadge: "Sworn Translation & Asseverazione",
    swornTerm: "Traduttore Giurato / Asseverazione",
    requirementRule:
      'Italian. Requires "Traduttore Giurato" or "Asseverazione" (Sworn translation at an Italian court or consulate).',
    authorityDetails:
      "Required after MEA Apostille for DOV (Dichiarazione di Valore), CIMEA, Study Visa, Nulla Osta Family Reunion, and Italian Consulate filings.",
    countryPageSlug: "italy-attestation",
    category: "sworn-eu",
  },
  spain: {
    countryKey: "spain",
    countryName: "Spain",
    shortName: "Spain",
    officialLanguage: "Spanish",
    certificationTypeBadge: "MAEC Sworn Translation",
    swornTerm: "Traductor-Intérprete Jurado",
    requirementRule:
      'Spanish. Requires a "Traductor-Intérprete Jurado" (Sworn translator appointed by the Spanish Ministry of Foreign Affairs).',
    authorityDetails:
      "Official MAEC-accredited Traductor Jurado seal and signature required by BLS Spain, Spanish Consulate, and Ministry of Justice in Spain.",
    countryPageSlug: "spain-attestation",
    category: "sworn-eu",
  },
  portugal: {
    countryKey: "portugal",
    countryName: "Portugal",
    shortName: "Portugal",
    officialLanguage: "Portuguese",
    certificationTypeBadge: "Certified & Notarized Translation",
    swornTerm: "Tradução Certificada",
    requirementRule:
      'Portuguese. Requires a "Tradução Certificada" (Certified translation).',
    authorityDetails:
      "Certified Portuguese translation with translator certification and notarial/apostille authentication for VFS Portugal, AIMA/SEF, and D7/Work visas.",
    countryPageSlug: "portugal-attestation",
    category: "sworn-eu",
  },
  uae: {
    countryKey: "uae",
    countryName: "United Arab Emirates (UAE)",
    shortName: "UAE",
    officialLanguage: "Arabic",
    certificationTypeBadge: "Approved Legal Arabic Translation",
    swornTerm: "Approved Legal Translator (MOJ / Embassy)",
    requirementRule:
      "Arabic. Requires translation from an approved legal translator, often needing Embassy/Ministry of Justice attestation.",
    authorityDetails:
      "Mandatory for UAE Ministry of Justice (MOJ), UAE Courts, Golden Visa, PoA, and UAE Embassy / UAE MOFA legal filings.",
    countryPageSlug: "uae-mofa-attestation",
    category: "gcc-arabic",
  },
  "saudi-arabia": {
    countryKey: "saudi-arabia",
    countryName: "Saudi Arabia",
    shortName: "Saudi Arabia",
    officialLanguage: "Arabic",
    certificationTypeBadge: "Approved Legal Arabic Translation",
    swornTerm: "Approved Legal Translator (Embassy / MOJ)",
    requirementRule:
      "Arabic. Requires translation from an approved legal translator, often needing Embassy/Ministry of Justice attestation.",
    authorityDetails:
      "Required for Saudi Embassy New Delhi/Mumbai, Wakala POA, Warisa (Legal Heir), GOSI Death Claims, Iqama Family Residence, and Saudi MOFA.",
    countryPageSlug: "saudi-arabia-attestation",
    category: "gcc-arabic",
  },
  qatar: {
    countryKey: "qatar",
    countryName: "Qatar",
    shortName: "Qatar",
    officialLanguage: "Arabic",
    certificationTypeBadge: "Approved Legal Arabic Translation",
    swornTerm: "Approved Legal Translator (Embassy / MOFA)",
    requirementRule:
      "Arabic. Requires translation from an approved legal translator, often needing Embassy/Ministry of Justice attestation.",
    authorityDetails:
      "Accepted by Qatar Embassy New Delhi, Qatar Ministry of Foreign Affairs (MOFA), UPDA/MMUP Engineering, and Qatar Family/Employment Visa.",
    countryPageSlug: "qatar-attestation",
    category: "gcc-arabic",
  },
  kuwait: {
    countryKey: "kuwait",
    countryName: "Kuwait",
    shortName: "Kuwait",
    officialLanguage: "Arabic",
    certificationTypeBadge: "Approved Legal Arabic Translation",
    swornTerm: "Approved Legal Translator (Embassy / MOJ)",
    requirementRule:
      "Arabic. Requires translation from an approved legal translator, often needing Embassy/Ministry of Justice attestation.",
    authorityDetails:
      "Accepted by Kuwait Embassy, Kuwait MOFA, and Ministry of Justice for employment, family joining, and commercial legalization.",
    countryPageSlug: "kuwait-attestation",
    category: "gcc-arabic",
  },
  oman: {
    countryKey: "oman",
    countryName: "Oman",
    shortName: "Oman",
    officialLanguage: "Arabic",
    certificationTypeBadge: "Approved Legal Arabic Translation",
    swornTerm: "Approved Legal Translator",
    requirementRule:
      "Arabic (when required by Oman ministries or courts). Oman is a Hague Apostille member—Indian originals require MEA Hague Apostille, paired with approved legal Arabic translation when a local ministry or court requests Arabic text.",
    authorityDetails:
      "Accepted by Oman ministries, Royal Oman Police (ROP), and courts for family visas, employment permits, and commercial registration after Indian MEA Hague Apostille.",
    countryPageSlug: "oman-attestation",
    category: "gcc-arabic",
  },
  bahrain: {
    countryKey: "bahrain",
    countryName: "Bahrain",
    shortName: "Bahrain",
    officialLanguage: "Arabic",
    certificationTypeBadge: "Approved Legal Arabic Translation",
    swornTerm: "Approved Legal Translator",
    requirementRule:
      "Arabic (when required by Bahrain ministries or courts). Bahrain is a Hague Apostille member—Indian originals require MEA Hague Apostille, paired with approved legal Arabic translation for Arabic-language legal or civil filings.",
    authorityDetails:
      "Accepted by Kingdom of Bahrain authorities, LMRA, and courts for non-English civil and commercial certificates after Indian MEA Hague Apostille.",
    countryPageSlug: "bahrain-attestation",
    category: "gcc-arabic",
  },
  usa: {
    countryKey: "usa",
    countryName: "United States (USA)",
    shortName: "USA",
    officialLanguage: "English",
    certificationTypeBadge: "Certified Translation + Affidavit",
    swornTerm: "Certified Translation with Translator's Affidavit",
    requirementRule:
      'English. Usually requires standard "Certified Translation" with a translator\'s affidavit (no specific sworn translator needed unless requested by the court).',
    authorityDetails:
      "Complies with 8 CFR 103.2(b)(3) USCIS requirements, NVC, WES credential evaluation, and US university admissions.",
    countryPageSlug: "usa-attestation",
    category: "english-affidavit",
  },
  uk: {
    countryKey: "uk",
    countryName: "United Kingdom (UK)",
    shortName: "UK",
    officialLanguage: "English",
    certificationTypeBadge: "Certified Translation + Affidavit",
    swornTerm: "Certified Translation with Translator's Affidavit",
    requirementRule:
      'English. Usually requires standard "Certified Translation" with a translator\'s affidavit (no specific sworn translator needed unless requested by the court).',
    authorityDetails:
      "Complies with UKVI (Home Office), ENIC/NARIC, GMC/NMC healthcare registration, and UK court affidavit standards.",
    countryPageSlug: "uk-attestation",
    category: "english-affidavit",
  },
  australia: {
    countryKey: "australia",
    countryName: "Australia",
    shortName: "Australia",
    officialLanguage: "English",
    certificationTypeBadge: "Certified Translation + Affidavit",
    swornTerm: "Certified Translation with Translator's Affidavit",
    requirementRule:
      'English. Usually requires standard "Certified Translation" with a translator\'s affidavit (no specific sworn translator needed unless requested by the court).',
    authorityDetails:
      "Accepted by Department of Home Affairs (Subclass 500, 189, 190, 482), VETASSESS, AHPRA, and Engineers Australia.",
    countryPageSlug: "australia-attestation",
    category: "english-affidavit",
  },
  canada: {
    countryKey: "canada",
    countryName: "Canada",
    shortName: "Canada",
    officialLanguage: "English / French",
    certificationTypeBadge: "Certified Translation + Affidavit",
    swornTerm: "Certified Translation with Translator's Affidavit",
    requirementRule:
      'English. Usually requires standard "Certified Translation" with a translator\'s affidavit (no specific sworn translator needed unless requested by the court).',
    authorityDetails:
      "Complies with IRCC (Express Entry, Study Permit, Spousal Sponsorship) and WES Canada certified translation + affidavit rules.",
    countryPageSlug: "canada-attestation",
    category: "english-affidavit",
  },
  netherlands: {
    countryKey: "netherlands",
    countryName: "Netherlands",
    shortName: "Netherlands",
    officialLanguage: "Dutch / English",
    certificationTypeBadge: "Sworn Translation (Beëdigde Vertaling)",
    swornTerm: "Beëdigd Vertaler (Sworn Translator)",
    requirementRule:
      'Dutch or English. Requires a "Beëdigd Vertaler" (Sworn translator) or apostilled certified translation for municipal IND & BRP registration.',
    authorityDetails:
      "Required for IND Kennismigrant (Highly Skilled Migrant), Municipality (Gemeente) BRP registration, and Nuffic.",
    countryPageSlug: "netherlands-attestation",
    category: "sworn-eu",
  },
  poland: {
    countryKey: "poland",
    countryName: "Poland",
    shortName: "Poland",
    officialLanguage: "Polish",
    certificationTypeBadge: "Sworn Polish Translation",
    swornTerm: "Tłumacz Przysięgły (Sworn Translator)",
    requirementRule:
      'Polish. Requires a "Tłumacz Przysięgły" (Sworn translator registered with the Polish Ministry of Justice) or Consulate-attested translation.',
    authorityDetails:
      "Mandatory for Polish National Visa (D-Type), NAWA academic recognition, and Voivodeship Work Permit filings.",
    countryPageSlug: "poland-attestation",
    category: "sworn-eu",
  },
  austria: {
    countryKey: "austria",
    countryName: "Austria",
    shortName: "Austria",
    officialLanguage: "German",
    certificationTypeBadge: "Sworn Court-Certified Translation",
    swornTerm: "Allgemein beeideter und gerichtlich zertifizierter Dolmetscher",
    requirementRule:
      'German. Requires a "Beeidigter Übersetzer / Gerichtlich zertifizierter Dolmetscher" (Sworn court-certified translator).',
    authorityDetails:
      "Required for Red-White-Red Card (Rot-Weiß-Rot-Karte), Austrian Residence Permits (MA 35), and Austrian Universities.",
    countryPageSlug: "austria-attestation",
    category: "sworn-eu",
  },
  belgium: {
    countryKey: "belgium",
    countryName: "Belgium",
    shortName: "Belgium",
    officialLanguage: "French / Dutch / German",
    certificationTypeBadge: "Sworn Translation (Traduction Jurée)",
    swornTerm: "Traducteur Juré / Beëdigd Vertaler",
    requirementRule:
      'French, Dutch, or German. Requires a "Traducteur Juré / Beëdigd Vertaler" (Sworn translator registered in the Belgian National Register).',
    authorityDetails:
      "Required for Belgian Single Permit, Family Reunification, Equivalence of Diplomas, and Commune registration.",
    countryPageSlug: "belgium-attestation",
    category: "sworn-eu",
  },
  switzerland: {
    countryKey: "switzerland",
    countryName: "Switzerland",
    shortName: "Switzerland",
    officialLanguage: "German / French / Italian",
    certificationTypeBadge: "Notarized & Apostilled Certified Translation",
    swornTerm: "Beglaubigte Übersetzung / Traduction Certifiée",
    requirementRule:
      "German, French, or Italian. Requires an officially certified and notarized translation matching the target Swiss Canton's official language.",
    authorityDetails:
      "Accepted by Swiss Cantonal Migration Offices, Civil Status Offices (Zivilstandsamt), and Swiss Embassy New Delhi.",
    countryPageSlug: "switzerland-attestation",
    category: "sworn-eu",
  },
  greece: {
    countryKey: "greece",
    countryName: "Greece",
    shortName: "Greece",
    officialLanguage: "Greek",
    certificationTypeBadge: "Official Certified Greek Translation",
    swornTerm: "Greek MFA Certified Translator (Metafraseis) / Greek Bar Lawyer",
    requirementRule:
      "Greek. Requires an officially certified Greek translation (via the Greek Ministry of Foreign Affairs Certified Translators Register / Greek Bar lawyer or embassy-accepted translator) after Indian MEA Hague Apostille.",
    authorityDetails:
      "Required for Embassy of Greece New Delhi (GVCW/VFS), Greece Type D Work Visa (Metaklisi), Student Visa, Golden Visa, DOATAP academic recognition, and Greek municipal civil registries.",
    countryPageSlug: "greece-attestation",
    category: "sworn-eu",
  },
  cyprus: {
    countryKey: "cyprus",
    countryName: "Cyprus",
    shortName: "Cyprus",
    officialLanguage: "Greek / English",
    certificationTypeBadge: "Certified Greek / English Translation",
    swornTerm: "Sworn Translator (PIO Cyprus) / Certified Legal Translator",
    requirementRule:
      "Greek or English. Cyprus accepts MEA-apostilled English Indian certificates for most High Commission/VFS visa filings; official Greek translation is required when requested by Cypriot courts, ministries, or municipalities.",
    authorityDetails:
      "Accepted by High Commission of the Republic of Cyprus, Cyprus Civil Registry & Migration Department, and Cypriot courts after Indian MEA Hague Apostille.",
    countryPageSlug: "",
    category: "sworn-eu",
  },
};

/**
 * Primary featured country rules shown on the main Translation Services page
 * to capture high-intent searches and educate applicants on Sworn vs. Certified rules.
 */
export const FEATURED_COUNTRY_TRANSLATION_RULES: CountryTranslationRule[] = [
  COUNTRY_TRANSLATION_RULES.france,
  COUNTRY_TRANSLATION_RULES.germany,
  COUNTRY_TRANSLATION_RULES.italy,
  COUNTRY_TRANSLATION_RULES.spain,
  COUNTRY_TRANSLATION_RULES.portugal,
  COUNTRY_TRANSLATION_RULES.uae,
  COUNTRY_TRANSLATION_RULES["saudi-arabia"],
  COUNTRY_TRANSLATION_RULES.qatar,
  COUNTRY_TRANSLATION_RULES.usa,
  COUNTRY_TRANSLATION_RULES.uk,
  COUNTRY_TRANSLATION_RULES.australia,
  COUNTRY_TRANSLATION_RULES.poland,
  COUNTRY_TRANSLATION_RULES.greece,
];

/**
 * Resolves the exact translation rule for any country slug or country name.
 * Falls back intelligently based on region/language if a country is outside the primary list.
 */
export function getCountryTranslationRule(
  countrySlugOrKey: string,
  countryNameFallback?: string
): CountryTranslationRule {
  const normalized = countrySlugOrKey
    .toLowerCase()
    .trim()
    .replace(/^\/countries\//, "")
    .replace(/-mofa-attestation$/, "")
    .replace(/-attestation$/, "");

  if (COUNTRY_TRANSLATION_RULES[normalized]) {
    return COUNTRY_TRANSLATION_RULES[normalized];
  }

  // Handle common slug aliases
  if (
    normalized === "united-arab-emirates" ||
    normalized === "uae-mofa" ||
    normalized === "dubai"
  ) {
    return COUNTRY_TRANSLATION_RULES.uae;
  }
  if (normalized === "ksa" || normalized === "saudi") {
    return COUNTRY_TRANSLATION_RULES["saudi-arabia"];
  }
  if (
    normalized === "united-states" ||
    normalized === "united-states-of-america" ||
    normalized === "us"
  ) {
    return COUNTRY_TRANSLATION_RULES.usa;
  }
  if (
    normalized === "united-kingdom" ||
    normalized === "great-britain" ||
    normalized === "england"
  ) {
    return COUNTRY_TRANSLATION_RULES.uk;
  }

  const displayCountry =
    countryNameFallback ||
    normalized
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  // English-speaking destinations
  const englishSlugs = new Set([
    "new-zealand",
    "ireland",
    "singapore",
    "malta",
    "south-africa",
    "mauritius",
  ]);
  if (englishSlugs.has(normalized)) {
    return {
      countryKey: normalized,
      countryName: displayCountry,
      shortName: displayCountry,
      officialLanguage: "English",
      certificationTypeBadge: "Certified Translation + Affidavit",
      swornTerm: "Certified Translation with Translator's Affidavit",
      requirementRule:
        'English. Usually requires standard "Certified Translation" with a translator\'s affidavit (no specific sworn translator needed unless requested by the court).',
      authorityDetails: `Accepted by ${displayCountry} immigration authorities, credential evaluators, universities, and consulates for regional-language Indian documents.`,
      countryPageSlug: countrySlugOrKey,
      category: "english-affidavit",
    };
  }

  // Arabic / MENA destinations
  const arabicSlugs = new Set([
    "egypt",
    "jordan",
    "iraq",
    "lebanon",
    "morocco",
    "algeria",
    "tunisia",
    "libya",
    "yemen",
    "syria",
    "sudan",
  ]);
  if (arabicSlugs.has(normalized)) {
    return {
      countryKey: normalized,
      countryName: displayCountry,
      shortName: displayCountry,
      officialLanguage: "Arabic",
      certificationTypeBadge: "Approved Legal Arabic Translation",
      swornTerm: "Approved Legal Translator (Embassy / MOJ)",
      requirementRule:
        "Arabic. Requires translation from an approved legal translator, often needing Embassy/Ministry of Justice attestation.",
      authorityDetails: `Accepted by the Embassy of ${displayCountry} in New Delhi and destination Ministry of Foreign Affairs / Ministry of Justice.`,
      countryPageSlug: countrySlugOrKey,
      category: "gcc-arabic",
    };
  }

  // Spanish-speaking Latin America
  const spanishSlugs = new Set([
    "mexico",
    "argentina",
    "chile",
    "colombia",
    "peru",
    "ecuador",
    "uruguay",
    "costa-rica",
    "panama",
  ]);
  if (spanishSlugs.has(normalized)) {
    return {
      countryKey: normalized,
      countryName: displayCountry,
      shortName: displayCountry,
      officialLanguage: "Spanish",
      certificationTypeBadge: "Sworn / Certified Spanish Translation",
      swornTerm: "Traductor Jurado / Perito Traductor Oficial",
      requirementRule: `Spanish. Requires an official certified or sworn Spanish translation ("Traductor Jurado / Traducción Oficial") paired with MEA Apostille or Embassy legalization.`,
      authorityDetails: `Accepted by ${displayCountry} Consulates, Immigration Authorities, and Ministries of Education/Foreign Affairs.`,
      countryPageSlug: countrySlugOrKey,
      category: "other-certified",
    };
  }

  // Afghanistan (Dari / Pashto / English)
  if (normalized === "afghanistan") {
    return {
      countryKey: normalized,
      countryName: displayCountry,
      shortName: displayCountry,
      officialLanguage: "Dari / Pashto / English",
      certificationTypeBadge: "Certified Dari / Pashto / English Translation",
      swornTerm: "Certified Translation (Confirm Receiving Authority Requirement)",
      requirementRule:
        "Dari, Pashto, or English depending on the receiving institution or diplomatic authority. Confirm language preference before MEA Normal Attestation and consular submission.",
      authorityDetails:
        "Accepted by receiving academic, civil, and commercial authorities after confirming current consular submission guidelines.",
      countryPageSlug: countrySlugOrKey,
      category: "other-certified",
    };
  }

  // Myanmar (English / Burmese)
  if (normalized === "myanmar" || normalized === "burma") {
    return {
      countryKey: "myanmar",
      countryName: displayCountry,
      shortName: "Myanmar",
      officialLanguage: "English / Burmese (Myanmar)",
      certificationTypeBadge: "Certified English / Burmese Translation",
      swornTerm: "Certified Translator (Embassy / Receiving Authority)",
      requirementRule:
        "English originals are widely accepted for Embassy of Myanmar legalization; certified Burmese translation is arranged when mandated by a local ministry or court.",
      authorityDetails:
        "Accepted by the Embassy of the Republic of the Union of Myanmar in New Delhi and destination authorities in Yangon / Naypyidaw.",
      countryPageSlug: countrySlugOrKey,
      category: "other-certified",
    };
  }

  // Default international rule for any other destination
  return {
    countryKey: normalized,
    countryName: displayCountry,
    shortName: displayCountry,
    officialLanguage: `Official Language of ${displayCountry} / English`,
    certificationTypeBadge: "Sworn / Embassy-Certified Translation",
    swornTerm: "Authorized Sworn / Certified Legal Translator",
    requirementRule: `Requires an official Certified or Sworn Translation into the official language of ${displayCountry} (or English with translator's affidavit) as mandated by the ${displayCountry} Embassy, Consulate, or receiving authority.`,
    authorityDetails: `Coordinated directly with authorized destination-specific translators after Indian State HRD/SDM and MEA authentication.`,
    countryPageSlug: countrySlugOrKey,
    category: "other-certified",
  };
}
