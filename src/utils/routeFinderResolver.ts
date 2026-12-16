/**
 * FATIMA GLOBAL ATTESTATION — Smart Country & Purpose Resolver for Document Route Finder
 *
 * Ensures that ANY country typed in "Other" (aliases like China, UAE, Dubai, Israel,
 * Vietnam, Thailand, Switzerland, Hong Kong, or even unknown/custom text like "xyz")
 * AND ANY purpose typed in "Other" resolves accurately using our verified Single Source
 * of Truth (INITIAL_KNOWLEDGE_RECORDS + 72-country COUNTRY_DIRECTORY + global HCCH table).
 */

import {
  COUNTRY_DIRECTORY,
  type CountryDirectoryEntry,
} from "../data/countryDirectory";
import {
  type DocumentCategory,
  type KnowledgeRecord,
  buildKnowledgeRecordId,
} from "../data/knowledgeBase";
import { getKnowledgeBaseFallbackCategory } from "../data/documentCatalog";
import {
  isBlockedDestinationQuery,
  isHiddenDropdownCountry,
} from "./countryRestrictions";

// Normalize user-entered strings for resilient matching (case, punctuation, extra spaces)
function normalizeQuery(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/['’.,()/-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// High-intent abbreviations, city names, demonyms, and common spellings mapped to canonical lookup keys
const COUNTRY_ALIAS_MAP: Record<string, string> = {
  // Priority & Gulf
  uae: "united-arab-emirates",
  "u a e": "united-arab-emirates",
  emirates: "united-arab-emirates",
  "united arab emirates": "united-arab-emirates",
  dubai: "united-arab-emirates",
  "abu dhabi": "united-arab-emirates",
  abudhabi: "united-arab-emirates",
  sharjah: "united-arab-emirates",
  ajman: "united-arab-emirates",

  ksa: "saudi-arabia",
  "k s a": "saudi-arabia",
  saudi: "saudi-arabia",
  "saudi arabia": "saudi-arabia",
  "kingdom of saudi arabia": "saudi-arabia",
  riyadh: "saudi-arabia",
  jeddah: "saudi-arabia",
  dammam: "saudi-arabia",

  doha: "qatar",
  kuwait: "kuwait",
  "kuwait city": "kuwait",
  muscat: "oman",
  manama: "bahrain",
  bahrein: "bahrain",

  // Major Western / Anglosphere
  usa: "united-states",
  us: "united-states",
  "u s": "united-states",
  "u s a": "united-states",
  america: "united-states",
  "united states": "united-states",
  "united states of america": "united-states",

  uk: "united-kingdom",
  "u k": "united-kingdom",
  britain: "united-kingdom",
  "great britain": "united-kingdom",
  england: "united-kingdom",
  scotland: "united-kingdom",
  wales: "united-kingdom",
  london: "united-kingdom",
  "united kingdom": "united-kingdom",

  nz: "new-zealand",
  newzealand: "new-zealand",
  auckland: "new-zealand",
  sydney: "australia",
  melbourne: "australia",
  toronto: "canada",
  vancouver: "canada",

  // Europe
  deutschland: "germany",
  berlin: "germany",
  munich: "germany",
  frankfurt: "germany",
  holland: "netherlands",
  "the netherlands": "netherlands",
  amsterdam: "netherlands",
  swiss: "switzerland",
  zurich: "switzerland",
  geneva: "switzerland",
  vienna: "austria",
  paris: "france",
  rome: "italy",
  milan: "italy",
  madrid: "spain",
  barcelona: "spain",
  lisbon: "portugal",
  warsaw: "poland",
  dublin: "ireland",
  brussels: "belgium",
  stockholm: "sweden",
  oslo: "norway",
  copenhagen: "denmark",
  helsinki: "finland",
  athens: "greece",
  czech: "czech-republic",
  czechia: "czech-republic",
  prague: "czech-republic",
  budapest: "hungary",
  bucharest: "romania",
  zagreb: "croatia",
  moscow: "russia",
  "russian federation": "russia",
  turkiye: "turkey",
  "türkiye": "turkey",
  istanbul: "turkey",

  // Asia & Middle East
  prc: "china",
  "mainland china": "china",
  "peoples republic of china": "china",
  "people s republic of china": "china",
  beijing: "china",
  shanghai: "china",
  shenzhen: "china",
  guangzhou: "china",

  israel: "israel",
  isreal: "israel",
  "tel aviv": "israel",
  jerusalem: "israel",
  "juhi israel": "israel",

  korea: "south-korea",
  "south korea": "south-korea",
  "republic of korea": "south-korea",
  seoul: "south-korea",
  tokyo: "japan",
  osaka: "japan",
  hanoi: "vietnam",
  "ho chi minh": "vietnam",
  viet: "vietnam",
  bangkok: "thailand",
  manila: "philippines",
  phillipines: "philippines",
  philipines: "philippines",
  "kuala lumpur": "malaysia",
  singapur: "singapore",
  taipei: "taiwan",
  cairo: "egypt",
  baghdad: "iraq",
  amman: "jordan",
  beirut: "lebanon",
  dhaka: "bangladesh",
  jakarta: "indonesia",
  colombo: "sri-lanka",
  kathmandu: "nepal",
  nairobi: "kenya",
  lagos: "nigeria",
  johannesburg: "south-africa",
};

interface SupplementalCountryRule {
  name: string;
  aliases: string[];
  isoCode: string;
  isHagueMember: boolean;
  treatyNote: string;
  translationHint: string;
  specialNote?: string;
}

/**
 * Supplemental HCCH 1961 Hague Convention & Non-Hague registry for countries not yet
 * given full pages in COUNTRY_DIRECTORY, ensuring "Other" works globally.
 */
const SUPPLEMENTAL_GLOBAL_COUNTRIES: SupplementalCountryRule[] = [
  // Hague Apostille SARs & European / CIS / Americas / Africa / Pacific members
  {
    name: "Hong Kong SAR",
    aliases: ["hong kong", "hongkong", "hk", "hong kong sar"],
    isoCode: "HK",
    isHagueMember: true,
    treatyNote:
      "Hong Kong SAR continues to apply the 1961 Hague Apostille Convention independently of Mainland China (India's Article 12 objection applies only to Mainland China). Indian documents for Hong Kong require an MEA Hague Apostille sticker.",
    translationHint:
      "English or Traditional Chinese accepted; Indian certificates in English generally require no translation.",
    specialNote:
      "Confirm whether your receiving authority is in Hong Kong SAR (Apostille) vs. Mainland China (Embassy Legalization).",
  },
  {
    name: "Macao SAR",
    aliases: ["macao", "macau", "macao sar", "macau sar"],
    isoCode: "MO",
    isHagueMember: true,
    treatyNote:
      "Macao SAR applies the 1961 Hague Apostille Convention independently of Mainland China. Indian public documents require an MEA Hague Apostille sticker.",
    translationHint: "Portuguese, Chinese, or English depending on receiving office.",
  },
  {
    name: "Luxembourg",
    aliases: ["luxembourg", "luxemburg"],
    isoCode: "LU",
    isHagueMember: true,
    treatyNote:
      "Luxembourg is a 1961 Hague Apostille Convention member with India. Indian documents require an MEA Hague Apostille QR sticker without Embassy legalization.",
    translationHint: "French, German, or English depending on municipal/ministry request.",
  },
  {
    name: "Slovakia",
    aliases: ["slovakia", "slovak republic", "bratislava"],
    isoCode: "SK",
    isHagueMember: true,
    treatyNote:
      "Slovakia is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Sworn Slovak translation is commonly required after MEA Apostille.",
  },
  {
    name: "Slovenia",
    aliases: ["slovenia", "ljubljana"],
    isoCode: "SI",
    isHagueMember: true,
    treatyNote:
      "Slovenia is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Slovenian translation is typically requested after Apostille.",
  },
  {
    name: "Bulgaria",
    aliases: ["bulgaria", "sofia"],
    isoCode: "BG",
    isHagueMember: true,
    treatyNote:
      "Bulgaria is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Bulgarian translation is usually required after Apostille.",
  },
  {
    name: "Lithuania",
    aliases: ["lithuania", "vilnius"],
    isoCode: "LT",
    isHagueMember: true,
    treatyNote:
      "Lithuania is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Lithuanian translation may be required by migration authorities.",
  },
  {
    name: "Latvia",
    aliases: ["latvia", "riga"],
    isoCode: "LV",
    isHagueMember: true,
    treatyNote:
      "Latvia is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Latvian translation may be required after Apostille.",
  },
  {
    name: "Estonia",
    aliases: ["estonia", "tallinn"],
    isoCode: "EE",
    isHagueMember: true,
    treatyNote:
      "Estonia is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English is widely accepted for many Estonian filings; check if Estonian translation is requested.",
  },
  {
    name: "Iceland",
    aliases: ["iceland", "reykjavik"],
    isoCode: "IS",
    isHagueMember: true,
    treatyNote:
      "Iceland is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English or Icelandic accepted depending on authority.",
  },
  {
    name: "Serbia",
    aliases: ["serbia", "belgrade"],
    isoCode: "RS",
    isHagueMember: true,
    treatyNote:
      "Serbia is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Serbian translation is typically required after Apostille.",
  },
  {
    name: "Albania",
    aliases: ["albania", "tirana"],
    isoCode: "AL",
    isHagueMember: true,
    treatyNote:
      "Albania is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Albanian translation is usually requested after Apostille.",
  },
  {
    name: "Bosnia and Herzegovina",
    aliases: ["bosnia", "bosnia and herzegovina", "sarajevo"],
    isoCode: "BA",
    isHagueMember: true,
    treatyNote:
      "Bosnia and Herzegovina is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Bosnian/Croatian/Serbian translation after Apostille.",
  },
  {
    name: "Montenegro",
    aliases: ["montenegro", "podgorica"],
    isoCode: "ME",
    isHagueMember: true,
    treatyNote:
      "Montenegro is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Montenegrin translation after Apostille.",
  },
  {
    name: "North Macedonia",
    aliases: ["north macedonia", "macedonia", "skopje"],
    isoCode: "MK",
    isHagueMember: true,
    treatyNote:
      "North Macedonia is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Macedonian translation after Apostille.",
  },
  {
    name: "Moldova",
    aliases: ["moldova", "republic of moldova", "chisinau"],
    isoCode: "MD",
    isHagueMember: true,
    treatyNote:
      "Moldova is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Romanian translation after Apostille.",
  },
  {
    name: "Belarus",
    aliases: ["belarus", "minsk"],
    isoCode: "BY",
    isHagueMember: true,
    treatyNote:
      "Belarus is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Russian or Belarusian translation after Apostille.",
  },
  {
    name: "Azerbaijan",
    aliases: ["azerbaijan", "baku"],
    isoCode: "AZ",
    isHagueMember: true,
    treatyNote:
      "Azerbaijan is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Azerbaijani translation after Apostille.",
  },
  {
    name: "Kyrgyzstan",
    aliases: ["kyrgyzstan", "kyrgyz republic", "bishkek"],
    isoCode: "KG",
    isHagueMember: true,
    treatyNote:
      "Kyrgyzstan is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Russian or Kyrgyz translation may be requested.",
  },
  {
    name: "Tajikistan",
    aliases: ["tajikistan", "dushanbe"],
    isoCode: "TJ",
    isHagueMember: true,
    treatyNote:
      "Tajikistan is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Tajik or Russian translation may be requested.",
  },
  {
    name: "Mongolia",
    aliases: ["mongolia", "ulaanbaatar"],
    isoCode: "MN",
    isHagueMember: true,
    treatyNote:
      "Mongolia is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Mongolian translation may be requested.",
  },
  {
    name: "Panama",
    aliases: ["panama"],
    isoCode: "PA",
    isHagueMember: true,
    treatyNote:
      "Panama is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Spanish translation is typically required after Apostille.",
  },
  {
    name: "Costa Rica",
    aliases: ["costa rica", "costarica"],
    isoCode: "CR",
    isHagueMember: true,
    treatyNote:
      "Costa Rica is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Spanish translation is required after Apostille.",
  },
  {
    name: "Ecuador",
    aliases: ["ecuador", "quito"],
    isoCode: "EC",
    isHagueMember: true,
    treatyNote:
      "Ecuador is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Spanish translation after Apostille.",
  },
  {
    name: "Uruguay",
    aliases: ["uruguay", "montevideo"],
    isoCode: "UY",
    isHagueMember: true,
    treatyNote:
      "Uruguay is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Spanish translation after Apostille.",
  },
  {
    name: "Paraguay",
    aliases: ["paraguay", "asuncion"],
    isoCode: "PY",
    isHagueMember: true,
    treatyNote:
      "Paraguay is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Spanish translation after Apostille.",
  },
  {
    name: "Bolivia",
    aliases: ["bolivia"],
    isoCode: "BO",
    isHagueMember: true,
    treatyNote:
      "Bolivia is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Spanish translation after Apostille.",
  },
  {
    name: "Dominican Republic",
    aliases: ["dominican republic", "santo domingo"],
    isoCode: "DO",
    isHagueMember: true,
    treatyNote:
      "Dominican Republic is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Spanish translation after Apostille.",
  },
  {
    name: "Jamaica",
    aliases: ["jamaica", "kingston"],
    isoCode: "JM",
    isHagueMember: true,
    treatyNote:
      "Jamaica is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English documents accepted directly after Apostille.",
  },
  {
    name: "Barbados",
    aliases: ["barbados"],
    isoCode: "BB",
    isHagueMember: true,
    treatyNote:
      "Barbados is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English documents accepted directly after Apostille.",
  },
  {
    name: "Bahamas",
    aliases: ["bahamas", "the bahamas", "nassau"],
    isoCode: "BS",
    isHagueMember: true,
    treatyNote:
      "The Bahamas is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English documents accepted directly after Apostille.",
  },
  {
    name: "Trinidad and Tobago",
    aliases: ["trinidad", "trinidad and tobago", "trinidad & tobago"],
    isoCode: "TT",
    isHagueMember: true,
    treatyNote:
      "Trinidad and Tobago is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English documents accepted directly after Apostille.",
  },
  {
    name: "Guyana",
    aliases: ["guyana", "georgetown"],
    isoCode: "GY",
    isHagueMember: true,
    treatyNote:
      "Guyana is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English documents accepted directly after Apostille.",
  },
  {
    name: "Rwanda",
    aliases: ["rwanda", "kigali"],
    isoCode: "RW",
    isHagueMember: true,
    treatyNote:
      "Rwanda is a Hague Apostille Convention member (entered into force June 2024). Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English or French accepted.",
  },
  {
    name: "Senegal",
    aliases: ["senegal", "dakar"],
    isoCode: "SN",
    isHagueMember: true,
    treatyNote:
      "Senegal is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified French translation is commonly requested after Apostille.",
  },
  {
    name: "Botswana",
    aliases: ["botswana", "gaborone"],
    isoCode: "BW",
    isHagueMember: true,
    treatyNote:
      "Botswana is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English documents accepted directly after Apostille.",
  },
  {
    name: "Namibia",
    aliases: ["namibia", "windhoek"],
    isoCode: "NA",
    isHagueMember: true,
    treatyNote:
      "Namibia is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English documents accepted directly after Apostille.",
  },
  {
    name: "Seychelles",
    aliases: ["seychelles"],
    isoCode: "SC",
    isHagueMember: true,
    treatyNote:
      "Seychelles is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English or French documents accepted after Apostille.",
  },
  {
    name: "Fiji",
    aliases: ["fiji", "suva"],
    isoCode: "FJ",
    isHagueMember: true,
    treatyNote:
      "Fiji is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English documents accepted directly after Apostille.",
  },
  {
    name: "Brunei",
    aliases: ["brunei", "brunei darussalam"],
    isoCode: "BN",
    isHagueMember: true,
    treatyNote:
      "Brunei Darussalam is a Hague Apostille Convention member. Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "English or Malay accepted depending on ministry.",
  },
  {
    name: "Algeria",
    aliases: ["algeria", "algiers"],
    isoCode: "DZ",
    isHagueMember: true,
    treatyNote:
      "Algeria is a Hague Apostille Convention member (entered into force July 9, 2026 with no India objection). Indian documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Arabic or French translation may be requested after Apostille.",
  },
  {
    name: "Cyprus",
    aliases: ["cyprus", "republic of cyprus", "nicosia", "limassol", "larnaca"],
    isoCode: "CY",
    isHagueMember: true,
    treatyNote:
      "Cyprus (EU Member State) is a 1961 Hague Apostille Convention member with India. Indian documents require an MEA Hague Apostille QR sticker without Embassy legalization.",
    translationHint:
      "English is widely accepted by Cyprus ministries; certified Greek translation (PIO Sworn Translator) may be requested for civil registry or court filings after Apostille.",
  },
  {
    name: "Malta",
    aliases: ["malta", "republic of malta", "valletta"],
    isoCode: "MT",
    isHagueMember: true,
    treatyNote:
      "Malta (EU Member State) is a 1961 Hague Apostille Convention member with India. Indian documents for Identità work permits, MQRIC, and family visas require an MEA Hague Apostille QR sticker.",
    translationHint: "English is an official language of Malta; Indian certificates in English require no translation after Apostille.",
  },
  {
    name: "Hungary",
    aliases: ["hungary", "budapest"],
    isoCode: "HU",
    isHagueMember: true,
    treatyNote:
      "Hungary (EU Member State) is a 1961 Hague Apostille Convention member with India. Indian documents require an MEA Hague Apostille QR sticker without Embassy legalization.",
    translationHint: "Certified Hungarian translation (OFFI where mandated) may be requested after MEA Apostille.",
  },
  {
    name: "Croatia",
    aliases: ["croatia", "zagreb"],
    isoCode: "HR",
    isHagueMember: true,
    treatyNote:
      "Croatia (EU & Schengen Member State) is a 1961 Hague Apostille Convention member with India. Indian documents for work permits and residency require an MEA Hague Apostille QR sticker.",
    translationHint: "Sworn Croatian court interpreter translation is commonly required after MEA Apostille.",
  },
  {
    name: "Georgia",
    aliases: ["georgia", "tbilisi", "batumi"],
    isoCode: "GE",
    isHagueMember: true,
    treatyNote:
      "Georgia is a 1961 Hague Apostille Convention member with India. Indian educational (MBBS/degree) and personal documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Georgian translation (notarized in Tbilisi) is often required after MEA Apostille.",
  },
  {
    name: "Armenia",
    aliases: ["armenia", "yerevan"],
    isoCode: "AM",
    isHagueMember: true,
    treatyNote:
      "Armenia is a 1961 Hague Apostille Convention member with India. Indian educational and civil documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Armenian translation is commonly required for local university or residency filings after Apostille.",
  },
  {
    name: "Kazakhstan",
    aliases: ["kazakhstan", "astana", "almaty", "nur-sultan"],
    isoCode: "KZ",
    isHagueMember: true,
    treatyNote:
      "Kazakhstan is a 1961 Hague Apostille Convention member with India. Indian educational (MBBS/degree) and civil documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Russian or Kazakh translation is typically required after MEA Apostille.",
  },
  {
    name: "Chile",
    aliases: ["chile", "santiago"],
    isoCode: "CL",
    isHagueMember: true,
    treatyNote:
      "Chile is a 1961 Hague Apostille Convention member with India. Indian public documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Spanish translation is required after MEA Apostille.",
  },
  {
    name: "Colombia",
    aliases: ["colombia", "bogota", "medellin"],
    isoCode: "CO",
    isHagueMember: true,
    treatyNote:
      "Colombia is a 1961 Hague Apostille Convention member with India. Indian public documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Official Spanish translation is required after MEA Apostille.",
  },
  {
    name: "Peru",
    aliases: ["peru", "lima"],
    isoCode: "PE",
    isHagueMember: true,
    treatyNote:
      "Peru is a 1961 Hague Apostille Convention member with India. Indian public documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified Spanish translation is required after MEA Apostille.",
  },
  {
    name: "Tunisia",
    aliases: ["tunisia", "tunis"],
    isoCode: "TN",
    isHagueMember: true,
    treatyNote:
      "Tunisia is a 1961 Hague Apostille Convention member with India. Indian public documents require an MEA Hague Apostille QR sticker.",
    translationHint: "Certified French or Arabic translation may be requested after MEA Apostille.",
  },
  // Non-Hague Countries (Embassy Legalization Required)
  {
    name: "Cambodia",
    aliases: ["cambodia", "phnom penh"],
    isoCode: "KH",
    isHagueMember: false,
    treatyNote:
      "Cambodia is a Non-Hague country. Indian documents do NOT use an Apostille sticker — they require MEA Normal Attestation followed by Royal Embassy of Cambodia legalization in New Delhi.",
    translationHint: "English or Khmer translation depending on receiving ministry.",
  },
  {
    name: "Laos",
    aliases: ["laos", "lao pdr", "vientiane"],
    isoCode: "LA",
    isHagueMember: false,
    treatyNote:
      "Laos is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Lao Embassy legalization in New Delhi.",
    translationHint: "English or Lao translation as requested.",
  },
  {
    name: "Iran",
    aliases: ["iran", "tehran"],
    isoCode: "IR",
    isHagueMember: false,
    treatyNote:
      "Iran is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Embassy of the Islamic Republic of Iran legalization in New Delhi.",
    translationHint: "Certified Persian (Farsi) translation is often requested.",
  },
  {
    name: "Yemen",
    aliases: ["yemen", "sanaa", "aden"],
    isoCode: "YE",
    isHagueMember: false,
    treatyNote:
      "Yemen is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Yemen Embassy legalization in New Delhi.",
    translationHint: "Certified Arabic translation may be required for legal/commercial records.",
  },
  {
    name: "Ghana",
    aliases: ["ghana", "accra"],
    isoCode: "GH",
    isHagueMember: false,
    treatyNote:
      "Ghana is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Ghana High Commission legalization in New Delhi.",
    translationHint: "English documents accepted.",
  },
  {
    name: "Ethiopia",
    aliases: ["ethiopia", "addis ababa"],
    isoCode: "ET",
    isHagueMember: false,
    treatyNote:
      "Ethiopia is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Embassy of Ethiopia legalization in New Delhi.",
    translationHint: "English documents accepted for most filings.",
  },
  {
    name: "Tanzania",
    aliases: ["tanzania", "dar es salaam"],
    isoCode: "TZ",
    isHagueMember: false,
    treatyNote:
      "Tanzania is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Tanzania High Commission legalization in New Delhi.",
    translationHint: "English documents accepted.",
  },
  {
    name: "Uganda",
    aliases: ["uganda", "kampala"],
    isoCode: "UG",
    isHagueMember: false,
    treatyNote:
      "Uganda is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Uganda High Commission legalization in New Delhi.",
    translationHint: "English documents accepted.",
  },
  {
    name: "Zambia",
    aliases: ["zambia", "lusaka"],
    isoCode: "ZM",
    isHagueMember: false,
    treatyNote:
      "Zambia is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Zambia High Commission legalization in New Delhi.",
    translationHint: "English documents accepted.",
  },
  {
    name: "Zimbabwe",
    aliases: ["zimbabwe", "harare"],
    isoCode: "ZW",
    isHagueMember: false,
    treatyNote:
      "Zimbabwe is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Embassy of Zimbabwe legalization in New Delhi.",
    translationHint: "English documents accepted.",
  },
  {
    name: "Maldives",
    aliases: ["maldives", "male"],
    isoCode: "MV",
    isHagueMember: false,
    treatyNote:
      "Maldives is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Maldives High Commission legalization in New Delhi.",
    translationHint: "English documents accepted.",
  },
  {
    name: "Bhutan",
    aliases: ["bhutan", "thimphu"],
    isoCode: "BT",
    isHagueMember: false,
    treatyNote:
      "Bhutan is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Royal Bhutanese Embassy verification where mandated.",
    translationHint: "English documents accepted.",
  },
  {
    name: "Afghanistan",
    aliases: ["afghanistan", "kabul"],
    isoCode: "AF",
    isHagueMember: false,
    treatyNote:
      "Afghanistan is a Non-Hague country. Indian documents require MEA Normal Attestation and confirmation of current consular legalization channel.",
    translationHint: "English / Dari / Pashto depending on receiving office.",
  },
  {
    name: "Cuba",
    aliases: ["cuba", "havana"],
    isoCode: "CU",
    isHagueMember: false,
    treatyNote:
      "Cuba is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Embassy of the Republic of Cuba legalization in New Delhi.",
    translationHint: "Certified Spanish translation is typically required for Cuban consular legalization.",
  },
  {
    name: "Angola",
    aliases: ["angola", "luanda"],
    isoCode: "AO",
    isHagueMember: false,
    treatyNote:
      "Angola is a Non-Hague country. Indian documents require MEA Normal Attestation followed by Embassy of the Republic of Angola legalization in New Delhi.",
    translationHint: "Certified Portuguese translation is generally required for Angolan consular filings.",
  },
];

export type ResolvedCountrySource =
  | "knowledge_exact"
  | "knowledge_category"
  | "knowledge_general"
  | "directory"
  | "supplemental"
  | "custom_unknown";

export interface ResolvedRouteMatch {
  source: ResolvedCountrySource;
  matchedRecord: KnowledgeRecord | null;
  directoryEntry: CountryDirectoryEntry | null;
  recognizedCountryName: string;
  countryCode: string;
  isHagueConventionApplicable: boolean | null; // null only for truly unknown custom text like "xyz"
  isGermany: boolean;
  isChina: boolean;
  isSaudi: boolean;
  inlineStatusBadge: string;
  inlineStatusTone: "emerald" | "amber" | "slate";
  recommendedGuideSlug?: string;
  recommendedGuideLabel?: string;
}

export interface RouteFinderCountryOption {
  label: string;
  isHagueLabel: string;
  searchKeywords: string[];
  isoCode: string;
}

const PRIORITY_ROUTE_FINDER_COUNTRIES: Array<{
  slug: string;
  label: string;
  isHagueLabel: string;
  extraKeywords?: string[];
}> = [
  { slug: "united-arab-emirates", label: "United Arab Emirates (UAE)", isHagueLabel: "Embassy Attestation + MOFA", extraKeywords: ["uae", "dubai", "abu dhabi", "sharjah", "emirates"] },
  { slug: "saudi-arabia", label: "Kingdom of Saudi Arabia (KSA)", isHagueLabel: "NO MEA Apostille — Full Embassy & MOFA", extraKeywords: ["saudi", "ksa", "riyadh", "jeddah"] },
  { slug: "qatar", label: "Qatar", isHagueLabel: "Embassy Attestation + MOFA", extraKeywords: ["doha"] },
  { slug: "kuwait", label: "Kuwait", isHagueLabel: "Embassy Attestation + MOFA", extraKeywords: ["kuwait city"] },
  { slug: "oman", label: "Oman", isHagueLabel: "Hague Apostille", extraKeywords: ["muscat"] },
  { slug: "united-states", label: "United States of America (USA)", isHagueLabel: "Hague Apostille", extraKeywords: ["usa", "us", "america", "united states"] },
  { slug: "united-kingdom", label: "United Kingdom (UK)", isHagueLabel: "Hague Apostille", extraKeywords: ["uk", "britain", "england", "london", "scotland"] },
  { slug: "germany", label: "Germany", isHagueLabel: "NO MEA Apostille — APS / Consular Rule", extraKeywords: ["deutschland", "berlin", "munich"] },
  { slug: "austria", label: "Austria", isHagueLabel: "Hague Apostille (No Embassy Needed)", extraKeywords: ["vienna"] },
  { slug: "france", label: "France", isHagueLabel: "Hague Apostille", extraKeywords: ["paris"] },
  { slug: "italy", label: "Italy", isHagueLabel: "Hague Apostille", extraKeywords: ["rome", "milan"] },
  { slug: "netherlands", label: "Netherlands", isHagueLabel: "Hague Apostille", extraKeywords: ["holland", "amsterdam"] },
  { slug: "portugal", label: "Portugal", isHagueLabel: "Hague Apostille", extraKeywords: ["lisbon"] },
  { slug: "spain", label: "Spain", isHagueLabel: "Hague Apostille", extraKeywords: ["madrid", "barcelona"] },
  { slug: "poland", label: "Poland", isHagueLabel: "Hague Apostille", extraKeywords: ["warsaw"] },
  { slug: "ireland", label: "Ireland", isHagueLabel: "Hague Apostille", extraKeywords: ["dublin"] },
  { slug: "australia", label: "Australia", isHagueLabel: "Hague Apostille", extraKeywords: ["sydney", "melbourne"] },
  { slug: "new-zealand", label: "New Zealand", isHagueLabel: "Hague Apostille", extraKeywords: ["nz", "auckland"] },
  { slug: "canada", label: "Canada", isHagueLabel: "Hague Apostille", extraKeywords: ["toronto", "vancouver"] },
  { slug: "china", label: "China", isHagueLabel: "NO MEA Apostille — Embassy Legalization", extraKeywords: ["prc", "mainland china", "beijing", "shanghai"] },
  { slug: "egypt", label: "Egypt", isHagueLabel: "Embassy Attestation", extraKeywords: ["cairo"] },
  { slug: "bahrain", label: "Bahrain", isHagueLabel: "Hague Apostille", extraKeywords: ["manama"] },
  { slug: "japan", label: "Japan", isHagueLabel: "Hague Apostille", extraKeywords: ["tokyo", "osaka"] },
];

let cachedRouteFinderCountryOptions: RouteFinderCountryOption[] | null = null;

/**
 * Returns the complete searchable Destination Country list for RouteFinder:
 * Priority 23 popular destinations first + all remaining 72-country directory entries
 * (including Israel, Switzerland, Singapore, Malaysia, Thailand, Vietnam, etc.)
 * + all 55+ supplemental HCCH/Non-Hague global countries.
 */
export function getAllRouteFinderCountryOptions(): RouteFinderCountryOption[] {
  if (cachedRouteFinderCountryOptions) {
    return cachedRouteFinderCountryOptions;
  }

  // Reverse index of COUNTRY_ALIAS_MAP by canonical slug
  const aliasesBySlug = new Map<string, string[]>();
  for (const [alias, targetSlug] of Object.entries(COUNTRY_ALIAS_MAP)) {
    const list = aliasesBySlug.get(targetSlug) || [];
    list.push(alias);
    aliasesBySlug.set(targetSlug, list);
  }

  const seenSlugs = new Set<string>();
  const seenNamesLower = new Set<string>();
  const options: RouteFinderCountryOption[] = [];

  // 1. Priority destinations in exact familiar order
  for (const preset of PRIORITY_ROUTE_FINDER_COUNTRIES) {
    const dir = COUNTRY_DIRECTORY.find(
      (c) => c.slug === preset.slug || c.canonicalSlug === preset.slug
    );
    seenSlugs.add(preset.slug);
    if (dir) {
      seenSlugs.add(dir.slug);
      seenSlugs.add(dir.canonicalSlug);
      seenNamesLower.add(dir.name.toLowerCase());
      seenNamesLower.add(dir.shortName.toLowerCase());
    }
    seenNamesLower.add(preset.label.toLowerCase());

    const kwSet = new Set<string>([
      preset.label.toLowerCase(),
      preset.slug.replace(/-/g, " "),
      ...(preset.extraKeywords || []),
      ...(dir ? [dir.name.toLowerCase(), dir.shortName.toLowerCase(), dir.isoCode.toLowerCase(), ...dir.aliases.map((a) => a.toLowerCase())] : []),
      ...(aliasesBySlug.get(preset.slug) || []),
    ]);

    options.push({
      label: preset.label,
      isHagueLabel: preset.isHagueLabel,
      searchKeywords: Array.from(kwSet),
      isoCode: dir?.isoCode || "",
    });
  }

  // 2. Remaining COUNTRY_DIRECTORY entries (alphabetically — excludes restricted regions)
  const remainingDir = COUNTRY_DIRECTORY.filter(
    (c) =>
      !seenSlugs.has(c.slug) &&
      !seenSlugs.has(c.canonicalSlug) &&
      !isHiddenDropdownCountry({
        slug: c.slug,
        canonicalSlug: c.canonicalSlug,
        name: c.name,
        shortName: c.shortName,
        isoCode: c.isoCode,
      })
  ).sort((a, b) => a.name.localeCompare(b.name));

  for (const dir of remainingDir) {
    seenSlugs.add(dir.slug);
    seenSlugs.add(dir.canonicalSlug);
    seenNamesLower.add(dir.name.toLowerCase());
    seenNamesLower.add(dir.shortName.toLowerCase());

    const isHagueLabel = dir.isApostilleMember
      ? "Hague Apostille"
      : dir.routeBadge || "Embassy Legalization";

    const kwSet = new Set<string>([
      dir.name.toLowerCase(),
      dir.shortName.toLowerCase(),
      dir.slug.replace(/-/g, " "),
      dir.isoCode.toLowerCase(),
      ...dir.aliases.map((a) => a.toLowerCase()),
      ...(aliasesBySlug.get(dir.slug) || []),
      ...(aliasesBySlug.get(dir.canonicalSlug) || []),
    ]);

    options.push({
      label: dir.name,
      isHagueLabel,
      searchKeywords: Array.from(kwSet),
      isoCode: dir.isoCode,
    });
  }

  // 3. Supplemental global countries (alphabetically — excludes restricted regions)
  const remainingSupp = [...SUPPLEMENTAL_GLOBAL_COUNTRIES]
    .filter(
      (s) =>
        !seenNamesLower.has(s.name.toLowerCase()) &&
        !isHiddenDropdownCountry({
          name: s.name,
          isoCode: s.isoCode,
        })
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  for (const supp of remainingSupp) {
    seenNamesLower.add(supp.name.toLowerCase());
    const kwSet = new Set<string>([
      supp.name.toLowerCase(),
      supp.isoCode.toLowerCase(),
      ...supp.aliases.map((a) => a.toLowerCase()),
    ]);

    options.push({
      label: supp.name,
      isHagueLabel: supp.isHagueMember
        ? "Hague Apostille"
        : "Embassy Legalization",
      searchKeywords: Array.from(kwSet),
      isoCode: supp.isoCode,
    });
  }

  cachedRouteFinderCountryOptions = options;
  return options;
}

/**
 * Resolve any typed or selected country string against:
 * 1) COUNTRY_DIRECTORY (72 countries)
 * 2) SUPPLEMENTAL_GLOBAL_COUNTRIES (55+ additional countries)
 */
export function lookupCountryEntity(rawCountry: string): {
  directoryEntry: CountryDirectoryEntry | null;
  supplemental: SupplementalCountryRule | null;
  canonicalName: string;
  countryCode: string;
} {
  const norm = normalizeQuery(rawCountry);
  if (!norm || isBlockedDestinationQuery(rawCountry)) {
    return {
      directoryEntry: null,
      supplemental: null,
      canonicalName: "",
      countryCode: "",
    };
  }

  // 1. Direct alias lookup -> directory slug
  const aliasSlug = COUNTRY_ALIAS_MAP[norm];
  if (aliasSlug) {
    const dirByAlias = COUNTRY_DIRECTORY.find(
      (c) => c.slug === aliasSlug || c.canonicalSlug === aliasSlug
    );
    if (dirByAlias) {
      return {
        directoryEntry: dirByAlias,
        supplemental: null,
        canonicalName: dirByAlias.name,
        countryCode: dirByAlias.isoCode,
      };
    }
  }

  // 2. Exact match in COUNTRY_DIRECTORY (name, shortName, slug, canonicalSlug, aliases, 2-letter isoCode)
  const exactDir = COUNTRY_DIRECTORY.find((c) => {
    const candidates = [
      c.name,
      c.shortName,
      c.slug.replace(/-/g, " "),
      c.canonicalSlug.replace(/-/g, " "),
      ...c.aliases,
    ].map(normalizeQuery);
    if (candidates.includes(norm)) return true;
    if (norm.length === 2 && c.isoCode.toLowerCase() === norm) return true;
    return false;
  });
  if (exactDir) {
    return {
      directoryEntry: exactDir,
      supplemental: null,
      canonicalName: exactDir.name,
      countryCode: exactDir.isoCode,
    };
  }

  // 3. Exact match in SUPPLEMENTAL_GLOBAL_COUNTRIES
  const exactSupp = SUPPLEMENTAL_GLOBAL_COUNTRIES.find((s) => {
    if (normalizeQuery(s.name) === norm) return true;
    if (s.aliases.some((a) => normalizeQuery(a) === norm)) return true;
    if (norm.length === 2 && s.isoCode.toLowerCase() === norm) return true;
    return false;
  });
  if (exactSupp) {
    return {
      directoryEntry: null,
      supplemental: exactSupp,
      canonicalName: exactSupp.name,
      countryCode: exactSupp.isoCode,
    };
  }

  // 4. Resilient partial / token match for multi-word inputs or minor extra words (e.g. "china visa", "juhi israel", "south korea work")
  if (norm.length >= 4) {
    // Check alias tokens inside user input (e.g. "juhi israel" -> contains "israel")
    for (const [aliasKey, slug] of Object.entries(COUNTRY_ALIAS_MAP)) {
      if (aliasKey.length >= 4 && new RegExp(`\\b${aliasKey}\\b`, "i").test(norm)) {
        const dirHit = COUNTRY_DIRECTORY.find(
          (c) => c.slug === slug || c.canonicalSlug === slug
        );
        if (dirHit) {
          return {
            directoryEntry: dirHit,
            supplemental: null,
            canonicalName: dirHit.name,
            countryCode: dirHit.isoCode,
          };
        }
      }
    }

    const fuzzyDir = COUNTRY_DIRECTORY.find((c) => {
      const nameNorm = normalizeQuery(c.name);
      const shortNorm = normalizeQuery(c.shortName);
      if (
        (shortNorm.length >= 4 &&
          (norm.includes(shortNorm) || shortNorm.startsWith(norm))) ||
        (nameNorm.length >= 4 &&
          (norm.includes(nameNorm) || nameNorm.startsWith(norm)))
      ) {
        return true;
      }
      return c.aliases.some((a) => {
        const aNorm = normalizeQuery(a);
        return aNorm.length >= 4 && (norm.includes(aNorm) || aNorm === norm);
      });
    });
    if (fuzzyDir) {
      return {
        directoryEntry: fuzzyDir,
        supplemental: null,
        canonicalName: fuzzyDir.name,
        countryCode: fuzzyDir.isoCode,
      };
    }

    const fuzzySupp = SUPPLEMENTAL_GLOBAL_COUNTRIES.find((s) => {
      const sNorm = normalizeQuery(s.name);
      if (sNorm.length >= 4 && (norm.includes(sNorm) || sNorm.startsWith(norm))) {
        return true;
      }
      return s.aliases.some((a) => {
        const aNorm = normalizeQuery(a);
        return aNorm.length >= 4 && (norm.includes(aNorm) || aNorm.startsWith(norm));
      });
    });
    if (fuzzySupp) {
      return {
        directoryEntry: null,
        supplemental: fuzzySupp,
        canonicalName: fuzzySupp.name,
        countryCode: fuzzySupp.isoCode,
      };
    }
  }

  return {
    directoryEntry: null,
    supplemental: null,
    canonicalName: rawCountry.trim(),
    countryCode: "",
  };
}

function buildSynthesizedRecordFromDirectory(
  entry: CountryDirectoryEntry,
  docCategory: DocumentCategory,
  docType: string
): KnowledgeRecord {
  const fallbackCat = getKnowledgeBaseFallbackCategory(docCategory);
  const categoryGuideText =
    fallbackCat === "commercial"
      ? entry.categoryGuidance.commercial
      : fallbackCat === "educational"
      ? entry.categoryGuidance.educational
      : entry.categoryGuidance.personal;

  const isPcc =
    docType.toLowerCase().includes("pcc") ||
    docType.toLowerCase().includes("police clearance");

  const isOmanCommercialExport =
    entry.isoCode.toUpperCase() === "OM" &&
    fallbackCat === "commercial" &&
    /(invoice|certificate of origin|\bcoo\b|packing list|bill of lading|customs|export shipment|free sale|\bfsc\b|shipping)/i.test(
      docType
    );

  const effectiveIsApostille =
    entry.isApostilleMember && !isOmanCommercialExport;

  const steps: KnowledgeRecord["stepByStepSequence"] =
    effectiveIsApostille
      ? fallbackCat === "commercial"
        ? [
            {
              stepNumber: 1,
              authority: "Accredited Chamber of Commerce (India)",
              description:
                "Commercial & corporate documents must be pre-authenticated by an MEA-recognized Chamber of Commerce before MEA submission.",
              isMandatory: true,
            },
            {
              stepNumber: 2,
              authority: "Ministry of External Affairs (MEA) — Hague Apostille",
              description: `Official MEA Hague Apostille QR sticker affixed in New Delhi (₹50 govt fee + authorized center charge). Accepted directly in ${entry.shortName}.`,
              isMandatory: true,
            },
            {
              stepNumber: 3,
              authority: `Translation & Submission Check (${entry.shortName})`,
              description: entry.translationRequirement,
              isMandatory: false,
            },
          ]
        : fallbackCat === "educational"
        ? [
            {
              stepNumber: 1,
              authority: "State HRD or Delhi SDM Pre-Authentication",
              description: categoryGuideText,
              isMandatory: true,
            },
            {
              stepNumber: 2,
              authority: "Ministry of External Affairs (MEA) — Hague Apostille",
              description: `Official MEA Hague Apostille QR sticker affixed in New Delhi (₹50 govt fee). No ${entry.shortName} Embassy legalization required.`,
              isMandatory: true,
            },
            {
              stepNumber: 3,
              authority: `Translation & Receiving Authority Check (${entry.shortName})`,
              description: entry.translationRequirement,
              isMandatory: false,
            },
          ]
        : [
            {
              stepNumber: 1,
              authority: isPcc
                ? "RPO / PSK PCC (or State Police + Home Dept / SDM)"
                : "Notary Public + Delhi SDM or Issuing-State Home Dept (GAD)",
              description: isPcc
                ? "Passport Seva Kendra (RPO) PCC goes directly to MEA without SDM; State Police PCC requires Home Dept / SDM counter-verification first."
                : categoryGuideText,
              isMandatory: true,
            },
            {
              stepNumber: 2,
              authority: "Ministry of External Affairs (MEA) — Hague Apostille",
              description: `Official MEA Hague Apostille QR sticker affixed in New Delhi (₹50 govt fee). Directly recognized in ${entry.shortName}.`,
              isMandatory: true,
            },
            {
              stepNumber: 3,
              authority: `Translation & Validity Check (${entry.shortName})`,
              description: entry.translationRequirement,
              isMandatory: false,
            },
          ]
      : fallbackCat === "commercial"
      ? [
          {
            stepNumber: 1,
            authority: "Accredited Chamber of Commerce (India)",
            description:
              "Mandatory commercial pre-verification by an MEA-recognized Chamber of Commerce in India.",
            isMandatory: true,
          },
          {
            stepNumber: 2,
            authority: "Ministry of External Affairs (MEA) — Normal Attestation",
            description:
              "MEA Normal Attestation ink endorsement (₹0 govt fee + authorized center charge). Do NOT apply an Apostille sticker.",
            isMandatory: true,
          },
          {
            stepNumber: 3,
            authority: `${entry.shortName} Embassy / Diplomatic Mission Legalization`,
            description: entry.missionNote,
            isMandatory: true,
          },
        ]
      : fallbackCat === "educational"
      ? [
          {
            stepNumber: 1,
            authority: "State HRD / Regional Authentication Centre (or SDM where permitted)",
            description: categoryGuideText,
            isMandatory: true,
          },
          {
            stepNumber: 2,
            authority: "Ministry of External Affairs (MEA) — Normal Attestation",
            description:
              "MEA Normal Attestation ink endorsement (₹0 govt fee). Apostille stickers are NOT accepted by Non-Hague Embassies.",
            isMandatory: true,
          },
          {
            stepNumber: 3,
            authority: `${entry.shortName} Embassy / Consular Legalization`,
            description: entry.missionNote,
            isMandatory: true,
          },
        ]
      : [
          {
            stepNumber: 1,
            authority: isPcc
              ? "RPO / PSK PCC (or State Police + Home Dept / SDM)"
              : "Notary Public + State Home Department / Delhi SDM",
            description: isPcc
              ? "RPO/PSK PCC goes directly to MEA Normal Attestation; local/state Police PCC requires State Home Dept / SDM verification first."
              : categoryGuideText,
            isMandatory: true,
          },
          {
            stepNumber: 2,
            authority: "Ministry of External Affairs (MEA) — Normal Attestation",
            description:
              "MEA Normal Attestation ink endorsement (₹0 govt fee). Never apply an Apostille sticker for a Non-Hague embassy.",
            isMandatory: true,
          },
          {
            stepNumber: 3,
            authority: `${entry.shortName} Embassy / Consular Legalization`,
            description: entry.missionNote,
            isMandatory: true,
          },
        ];

  return {
    id: `dir-${entry.slug}-${fallbackCat}`,
    destinationCountry: entry.name,
    countryCode: entry.isoCode,
    documentCategory: fallbackCat,
    documentType: docType,
    isHagueConventionApplicable: effectiveIsApostille,
    treatyStatusNote: isOmanCommercialExport
      ? "Oman accepts MEA Hague Apostille for personal & educational certificates, but excludes Commercial Invoices, Packing Lists & Certificates of Origin under HCCH Article 1(3) — requiring Chamber of Commerce → MEA Normal Attestation (₹0 govt fee) → Embassy of Oman (New Delhi) → Oman MOFA."
      : entry.routeOverview || entry.summary,
    authenticationRouteTitle: isOmanCommercialExport
      ? "Oman Commercial / Customs Exception (Chamber → MEA Normal → Oman Embassy → MOFA)"
      : effectiveIsApostille
      ? `${entry.shortName} Hague Apostille Route (${
          fallbackCat === "commercial"
            ? "Chamber → MEA Apostille"
            : fallbackCat === "educational"
            ? "HRD / SDM → MEA Apostille"
            : isPcc
            ? "RPO / Home Dept → MEA Apostille"
            : "Notary + SDM / Home → MEA Apostille"
        })`
      : `${entry.shortName} Embassy Legalization Route (${
          fallbackCat === "commercial"
            ? "Chamber → MEA Normal → Embassy"
            : fallbackCat === "educational"
            ? "HRD / SDM → MEA Normal → Embassy"
            : "SDM / Home → MEA Normal → Embassy"
        })`,
    stepByStepSequence: steps,
    verifiedStatutoryRules: [entry.routeOverview || entry.summary],
    itemsRequiringConfirmation: entry.itemsRequiringConfirmation || [],
    translationRequirement: {
      required: !entry.translationRequirement.toLowerCase().includes("no translation"),
      details: entry.translationRequirement,
    },
    specialCountryRequirements: entry.importantLegalNotice
      ? [
          `${entry.importantLegalNotice.heading}: ${entry.importantLegalNotice.requiredText}`,
        ]
      : entry.expertTip
      ? [entry.expertTip.keyTakeaway]
      : [entry.missionNote],
    verificationStatus:
      entry.verificationStatus === "Verified"
        ? "verified"
        : "partially_verified",
    lastVerifiedDate: entry.lastCheckedDate || "2026-11-26",
    issuingState:
      fallbackCat === "commercial"
        ? "All 36 Indian States & UTs (Chamber of Commerce + MEA New Delhi)"
        : fallbackCat === "educational"
        ? "All 36 Indian States & UTs (Issuing-State HRD or Delhi SDM)"
        : "All 36 Indian States & UTs (Issuing-State Home Dept / GAD or Delhi SDM)",
    requiredSupportingDocuments:
      fallbackCat === "commercial"
        ? [
            "Original commercial / corporate document printed on company letterhead",
            "Company covering letter requesting Chamber & MEA authentication",
            "Authorized signatory passport / PAN copy & Certificate of Incorporation (COI) copy",
          ]
        : fallbackCat === "educational"
        ? [
            `Original ${docType} (un-laminated on reverse side)`,
            "All semester / consolidated marksheets copy",
            "Applicant passport copy (front & back pages)",
            ...(entry.isApostilleMember
              ? []
              : ["Offer letter / university verification or Bonafide letter (if requested by Embassy)"]),
          ]
        : [
            `Original ${docType} issued by competent municipal/registrar/police authority`,
            "Applicant passport copy (front & back pages)",
            "Supporting family passport copies (spouse/parents where applicable for Birth/Marriage)",
          ],
    nextReviewDate: "2027-05-26",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage:
      fallbackCat === "commercial"
        ? "/services/commercial-document-attestation"
        : fallbackCat === "educational"
        ? "/services/degree-certificate-apostille"
        : entry.isApostilleMember
        ? "/services/apostille"
        : "/services/embassy-legalization",
    applicableLocationPage: "/locations/delhi",
    officialSources: (entry.officialLinks || []).map((l) => ({
      title: l.title,
      url: l.url,
      authorityType: l.url.includes("hcch.net")
        ? ("HCCH" as const)
        : l.url.includes("mea.gov.in")
        ? ("MEA_INDIA" as const)
        : ("GOVERNMENT_PORTAL" as const),
    })),
  };
}

function buildSynthesizedRecordFromSupplemental(
  rule: SupplementalCountryRule,
  docCategory: DocumentCategory,
  docType: string
): KnowledgeRecord {
  const fallbackCat = getKnowledgeBaseFallbackCategory(docCategory);
  const isPcc =
    docType.toLowerCase().includes("pcc") ||
    docType.toLowerCase().includes("police clearance");

  const steps: KnowledgeRecord["stepByStepSequence"] = rule.isHagueMember
    ? [
        {
          stepNumber: 1,
          authority:
            fallbackCat === "commercial"
              ? "Accredited Chamber of Commerce (India)"
              : fallbackCat === "educational"
              ? "State HRD or Delhi SDM Verification"
              : isPcc
              ? "RPO / PSK PCC (or State Police + Home Dept / SDM)"
              : "Notary Public + Delhi SDM or State Home Dept (GAD)",
          description:
            fallbackCat === "commercial"
              ? "Commercial documents require Chamber of Commerce pre-verification before MEA Apostille."
              : fallbackCat === "educational"
              ? "Educational certificates undergo State HRD or Delhi SDM verification depending on receiving institution requirements."
              : isPcc
              ? "RPO/PSK PCC goes directly to MEA; State Police PCC requires Home Dept/SDM pre-verification."
              : "Personal/civil certificates are verified by Notary + Delhi SDM or issuing-state Home Department.",
          isMandatory: true,
        },
        {
          stepNumber: 2,
          authority: "Ministry of External Affairs (MEA) — Hague Apostille",
          description: `Official MEA Hague Apostille QR sticker affixed in New Delhi (₹50 govt fee). Directly valid in ${rule.name} without Embassy stamping.`,
          isMandatory: true,
        },
        {
          stepNumber: 3,
          authority: `Translation & Submission (${rule.name})`,
          description: rule.translationHint,
          isMandatory: false,
        },
      ]
    : [
        {
          stepNumber: 1,
          authority:
            fallbackCat === "commercial"
              ? "Accredited Chamber of Commerce (India)"
              : fallbackCat === "educational"
              ? "State HRD / SDM Verification"
              : "Notary Public + State Home Dept / Delhi SDM",
          description:
            "Mandatory Indian state/chamber pre-authentication prior to Ministry of External Affairs submission.",
          isMandatory: true,
        },
        {
          stepNumber: 2,
          authority: "Ministry of External Affairs (MEA) — Normal Attestation",
          description:
            "MEA Normal Attestation ink endorsement (₹0 govt fee). Do NOT apply an Apostille sticker for a Non-Hague country.",
          isMandatory: true,
        },
        {
          stepNumber: 3,
          authority: `${rule.name} Embassy / High Commission Legalization`,
          description: `Consular legalization at the ${rule.name} diplomatic mission in New Delhi (plus destination MOFA if requested locally).`,
          isMandatory: true,
        },
      ];

  return {
    id: `supp-${rule.isoCode.toLowerCase()}-${fallbackCat}`,
    destinationCountry: rule.name,
    countryCode: rule.isoCode,
    documentCategory: fallbackCat,
    documentType: docType,
    isHagueConventionApplicable: rule.isHagueMember,
    treatyStatusNote: rule.treatyNote,
    authenticationRouteTitle: rule.isHagueMember
      ? `${rule.name} Hague Apostille Route (${
          fallbackCat === "commercial"
            ? "Chamber → MEA Apostille"
            : fallbackCat === "educational"
            ? "HRD / SDM → MEA Apostille"
            : "SDM / Home → MEA Apostille"
        })`
      : `${rule.name} Embassy Legalization Route (${
          fallbackCat === "commercial"
            ? "Chamber → MEA Normal → Embassy"
            : fallbackCat === "educational"
            ? "HRD / SDM → MEA Normal → Embassy"
            : "SDM / Home → MEA Normal → Embassy"
        })`,
    stepByStepSequence: steps,
    verifiedStatutoryRules: [rule.treatyNote],
    itemsRequiringConfirmation: [
      "Receiving authority preference for State HRD vs. Delhi SDM",
      "Certified translation language requirement (if non-English)",
    ],
    translationRequirement: {
      required: !rule.translationHint.toLowerCase().includes("accepted directly"),
      details: rule.translationHint,
    },
    specialCountryRequirements: rule.specialNote ? [rule.specialNote] : [],
    verificationStatus: "verified",
    lastVerifiedDate: "2026-11-26",
    issuingState:
      fallbackCat === "commercial"
        ? "All 36 Indian States & UTs (Chamber of Commerce + MEA New Delhi)"
        : fallbackCat === "educational"
        ? "All 36 Indian States & UTs (Issuing-State HRD or Delhi SDM)"
        : "All 36 Indian States & UTs (Issuing-State Home Dept / GAD or Delhi SDM)",
    requiredSupportingDocuments:
      fallbackCat === "commercial"
        ? [
            "Original commercial document on official company letterhead",
            "Company covering letter + signatory passport / PAN copy",
          ]
        : fallbackCat === "educational"
        ? [
            `Original ${docType} (clean reverse side without plastic lamination)`,
            "All semester / consolidated marksheets copy",
            "Applicant passport copy (front & back pages)",
          ]
        : [
            `Original ${docType} issued by competent Indian authority`,
            "Applicant passport copy (front & back pages)",
          ],
    nextReviewDate: "2027-05-26",
    contentReviewer: "Azad K — Founder & Lead Consular Specialist, Fatima Global Attestation",
    applicableServicePage:
      fallbackCat === "commercial"
        ? "/services/commercial-document-attestation"
        : fallbackCat === "educational"
        ? "/services/degree-certificate-apostille"
        : rule.isHagueMember
        ? "/services/apostille"
        : "/services/embassy-legalization",
    applicableLocationPage: "/locations/delhi",
    officialSources: [
      {
        title: "HCCH 1961 Apostille Convention Status Table",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
        authorityType: "HCCH",
      },
      {
        title: "MEA Official Apostille & Attestation Guidelines",
        url: "https://www.mea.gov.in/apostille-and-attestation.htm",
        authorityType: "MEA_INDIA",
      },
    ],
  };
}

/**
 * Full Route Resolution Engine: works identically whether user picks a dropdown country
 * OR selects "Other" and types ANY country name, alias, city, or unknown text.
 */
export function resolveDestinationRoute(params: {
  rawCountry: string;
  docCategory: "" | DocumentCategory;
  docType: string;
  knowledgeRecords: KnowledgeRecord[];
}): ResolvedRouteMatch {
  const { rawCountry, docCategory, docType, knowledgeRecords } = params;
  const trimmedCountry = rawCountry.trim();

  if (!trimmedCountry || isBlockedDestinationQuery(trimmedCountry)) {
    return {
      source: "custom_unknown",
      matchedRecord: null,
      directoryEntry: null,
      recognizedCountryName: "",
      countryCode: "",
      isHagueConventionApplicable: null,
      isGermany: false,
      isChina: false,
      isSaudi: false,
      inlineStatusBadge: "",
      inlineStatusTone: "slate",
    };
  }

  // First normalize via our directory + global alias lookup
  const entity = lookupCountryEntity(trimmedCountry);
  const canonicalName = entity.canonicalName || trimmedCountry;
  const isoUpper = (entity.countryCode || "").toUpperCase();

  const isGermany =
    isoUpper === "DE" ||
    normalizeQuery(canonicalName).includes("germany");
  const isChina =
    isoUpper === "CN" ||
    (normalizeQuery(canonicalName).includes("china") &&
      !normalizeQuery(canonicalName).includes("hong kong") &&
      !normalizeQuery(canonicalName).includes("macao") &&
      !normalizeQuery(canonicalName).includes("taiwan"));
  const isSaudi =
    isoUpper === "SA" ||
    normalizeQuery(canonicalName).includes("saudi") ||
    normalizeQuery(canonicalName) === "ksa";

  // Helper to check whether a KnowledgeRecord belongs to the resolved country
  const recordMatchesCountry = (r: KnowledgeRecord): boolean => {
    if (isoUpper && r.countryCode && r.countryCode.toUpperCase() === isoUpper) {
      return true;
    }
    const rNorm = normalizeQuery(r.destinationCountry);
    const rawNorm = normalizeQuery(trimmedCountry);
    const canNorm = normalizeQuery(canonicalName);
    return rNorm === rawNorm || rNorm === canNorm || rNorm.includes(canNorm) || canNorm.includes(rNorm);
  };

  if (docCategory && docType) {
    const fallbackCategory = getKnowledgeBaseFallbackCategory(docCategory);

    // 1. Exact ID match in KnowledgeBase
    const exactId = buildKnowledgeRecordId(trimmedCountry, docCategory, docType);
    const exactRecord = knowledgeRecords.find((r) => r.id === exactId);
    if (exactRecord) {
      return {
        source: "knowledge_exact",
        matchedRecord: exactRecord,
        directoryEntry: entity.directoryEntry,
        recognizedCountryName: exactRecord.destinationCountry,
        countryCode: exactRecord.countryCode || isoUpper,
        isHagueConventionApplicable: exactRecord.isHagueConventionApplicable,
        isGermany,
        isChina,
        isSaudi,
        inlineStatusBadge: getCountryBadgeText(
          exactRecord.destinationCountry,
          exactRecord.isHagueConventionApplicable,
          isGermany,
          isChina,
          isSaudi
        ),
        inlineStatusTone: isGermany || isChina || isSaudi ? "amber" : "emerald",
        recommendedGuideSlug: entity.directoryEntry
          ? `/countries/${entity.directoryEntry.canonicalSlug}`
          : undefined,
        recommendedGuideLabel: entity.directoryEntry
          ? `Open ${entity.directoryEntry.shortName} Official Guide`
          : undefined,
      };
    }

    // 2. Country + Category match in KnowledgeBase (works for "China", "Dubai", "UAE", "Saudi", "USA", "UK", etc.!)
    const catRecord = knowledgeRecords.find(
      (r) =>
        recordMatchesCountry(r) &&
        (r.documentCategory === docCategory ||
          r.documentCategory === fallbackCategory)
    );
    if (catRecord) {
      return {
        source: "knowledge_category",
        matchedRecord: catRecord,
        directoryEntry: entity.directoryEntry,
        recognizedCountryName: catRecord.destinationCountry,
        countryCode: catRecord.countryCode || isoUpper,
        isHagueConventionApplicable: catRecord.isHagueConventionApplicable,
        isGermany,
        isChina,
        isSaudi,
        inlineStatusBadge: getCountryBadgeText(
          catRecord.destinationCountry,
          catRecord.isHagueConventionApplicable,
          isGermany,
          isChina,
          isSaudi
        ),
        inlineStatusTone: isGermany || isChina || isSaudi ? "amber" : "emerald",
        recommendedGuideSlug: entity.directoryEntry
          ? `/countries/${entity.directoryEntry.canonicalSlug}`
          : undefined,
        recommendedGuideLabel: entity.directoryEntry
          ? `Open ${entity.directoryEntry.shortName} Official Guide`
          : undefined,
      };
    }

    // 3. Verified 72-Country Directory Match (e.g., Israel, Vietnam, Thailand, Singapore, Malaysia, Switzerland, Russia, Philippines, etc.)
    if (entity.directoryEntry) {
      const synth = buildSynthesizedRecordFromDirectory(
        entity.directoryEntry,
        docCategory,
        docType
      );
      const isOmanCommercialException =
        entity.directoryEntry.isoCode.toUpperCase() === "OM" &&
        !synth.isHagueConventionApplicable;
      return {
        source: "directory",
        matchedRecord: synth,
        directoryEntry: entity.directoryEntry,
        recognizedCountryName: entity.directoryEntry.name,
        countryCode: entity.directoryEntry.isoCode,
        isHagueConventionApplicable: synth.isHagueConventionApplicable,
        isGermany,
        isChina,
        isSaudi,
        inlineStatusBadge: isOmanCommercialException
          ? "Recognized: Oman — Commercial / Customs Exception (MEA Normal + Oman Embassy)"
          : getCountryBadgeText(
              entity.directoryEntry.name,
              synth.isHagueConventionApplicable,
              isGermany,
              isChina,
              isSaudi
            ),
        inlineStatusTone:
          isGermany || isChina || isSaudi || isOmanCommercialException
            ? "amber"
            : "emerald",
        recommendedGuideSlug: `/countries/${entity.directoryEntry.canonicalSlug}`,
        recommendedGuideLabel: `Open ${entity.directoryEntry.shortName} Official Guide`,
      };
    }

    // 4. Supplemental Global HCCH/Non-Hague Registry Match (e.g., Hong Kong, Luxembourg, Slovakia, Cambodia, Ghana, etc.)
    if (entity.supplemental) {
      const synth = buildSynthesizedRecordFromSupplemental(
        entity.supplemental,
        docCategory,
        docType
      );
      return {
        source: "supplemental",
        matchedRecord: synth,
        directoryEntry: null,
        recognizedCountryName: entity.supplemental.name,
        countryCode: entity.supplemental.isoCode,
        isHagueConventionApplicable: entity.supplemental.isHagueMember,
        isGermany: false,
        isChina: false,
        isSaudi: false,
        inlineStatusBadge: getCountryBadgeText(
          entity.supplemental.name,
          entity.supplemental.isHagueMember,
          false,
          false,
          false
        ),
        inlineStatusTone: "emerald",
      };
    }

    // 5. General country match in KnowledgeBase
    const generalRecord = knowledgeRecords.find((r) => recordMatchesCountry(r));
    if (generalRecord) {
      return {
        source: "knowledge_general",
        matchedRecord: generalRecord,
        directoryEntry: entity.directoryEntry,
        recognizedCountryName: generalRecord.destinationCountry,
        countryCode: generalRecord.countryCode || isoUpper,
        isHagueConventionApplicable: generalRecord.isHagueConventionApplicable,
        isGermany,
        isChina,
        isSaudi,
        inlineStatusBadge: getCountryBadgeText(
          generalRecord.destinationCountry,
          generalRecord.isHagueConventionApplicable,
          isGermany,
          isChina,
          isSaudi
        ),
        inlineStatusTone: isGermany || isChina || isSaudi ? "amber" : "emerald",
      };
    }
  } else {
    // Live inline preview while user is typing in "Other" country box even before docType is selected
    if (entity.directoryEntry) {
      return {
        source: "directory",
        matchedRecord: null,
        directoryEntry: entity.directoryEntry,
        recognizedCountryName: entity.directoryEntry.name,
        countryCode: entity.directoryEntry.isoCode,
        isHagueConventionApplicable: entity.directoryEntry.isApostilleMember,
        isGermany,
        isChina,
        isSaudi,
        inlineStatusBadge: getCountryBadgeText(
          entity.directoryEntry.name,
          entity.directoryEntry.isApostilleMember,
          isGermany,
          isChina,
          isSaudi
        ),
        inlineStatusTone: isGermany || isChina || isSaudi ? "amber" : "emerald",
        recommendedGuideSlug: `/countries/${entity.directoryEntry.canonicalSlug}`,
        recommendedGuideLabel: `Open ${entity.directoryEntry.shortName} Official Guide`,
      };
    }
    if (entity.supplemental) {
      return {
        source: "supplemental",
        matchedRecord: null,
        directoryEntry: null,
        recognizedCountryName: entity.supplemental.name,
        countryCode: entity.supplemental.isoCode,
        isHagueConventionApplicable: entity.supplemental.isHagueMember,
        isGermany: false,
        isChina: false,
        isSaudi: false,
        inlineStatusBadge: getCountryBadgeText(
          entity.supplemental.name,
          entity.supplemental.isHagueMember,
          false,
          false,
          false
        ),
        inlineStatusTone: "emerald",
      };
    }
  }

  // 6. Truly unrecognized custom text (e.g., "xyz" or rare territory)
  return {
    source: "custom_unknown",
    matchedRecord: null,
    directoryEntry: null,
    recognizedCountryName: trimmedCountry,
    countryCode: "",
    isHagueConventionApplicable: null,
    isGermany: false,
    isChina: false,
    isSaudi: false,
    inlineStatusBadge: `Custom destination "${trimmedCountry}" — standard pre-verification route & New Delhi desk audit`,
    inlineStatusTone: "slate",
  };
}

function getCountryBadgeText(
  countryName: string,
  isHague: boolean,
  isGermany: boolean,
  isChina: boolean,
  isSaudi: boolean
): string {
  if (isGermany) {
    return `Recognized: Germany — NO MEA Apostille (APS / Consular Rule)`;
  }
  if (isChina) {
    return `Recognized: China (Mainland) — NO MEA Apostille (Embassy Legalization)`;
  }
  if (isSaudi) {
    return `Recognized: Saudi Arabia — NO MEA Apostille (5-Step Embassy & MOFA)`;
  }
  if (isHague) {
    return `Recognized: ${countryName} — Hague Apostille Country`;
  }
  return `Recognized: ${countryName} — Non-Hague (Embassy Legalization)`;
}

export interface PurposeGuidanceResult {
  intentLabel: string;
  guidanceText: string;
  checklistFocus: string;
  isCustomRecognized: boolean;
}

/**
 * Intelligent Purpose Analyzer — works for both preset purposes and ANY free-text
 * custom purpose entered under "Other" (e.g., "Nursing License", "Court Marriage",
 * "NRI Property Sale", "Medical Treatment", "Death Claim", "XYZ", etc.).
 */
export function resolvePurposeGuidance(params: {
  rawPurpose: string;
  isCustomOther: boolean;
  docCategory: "" | DocumentCategory;
  countryName: string;
  isGermany: boolean;
  isSaudi: boolean;
  isQatar?: boolean;
  isKuwait?: boolean;
}): PurposeGuidanceResult | null {
  const clean = params.rawPurpose.trim();
  if (!clean) return null;

  const p = clean.toLowerCase();
  const countryLabel = params.countryName || "your destination";

  // 1. Employment / Work / Licensing / Nursing / Healthcare / Engineering
  if (
    /\b(work|employ|job|salary|offer|permit|blue card|chancenkarte|nurs|doctor|medic|health|dataflow|qiwa|qvp|mohre|engineer|teacher|teach|caregiver|driver|technician|license|licence|registration|skilled|contract|career)/i.test(
      p
    )
  ) {
    const special = params.isSaudi
      ? "For Saudi employment, regular full-time degrees require issuing-state HRD (Delhi SDM is rejected) + Saudi Cultural Attaché + Embassy + MOFA."
      : params.isQatar
      ? "For Qatar employment, educational degrees strictly require Issuing-State HRD (Delhi SDM is rejected) alongside the 3-Document Bundle (Original Degree + Final/Consolidated Marksheets + University Bonafide Letter confirming regular full-time mode) → MEA Normal → Qatar Embassy → Qatar MOFA."
      : params.isKuwait
      ? "For Kuwait employment, educational degrees strictly require Issuing-State HRD (Delhi SDM is rejected) → MEA Normal Attestation → Kuwait Embassy New Delhi → Kuwait MOFA (plus RPO PCC & Wafid medical for work visas)."
      : params.isGermany
      ? "For Germany work / EU Blue Card, verify your university H+ rating on Anabin (or ZAB comparability) instead of applying an Indian MEA Apostille."
      : `For "${clean}" in ${countryLabel}, confirm whether your employer or licensing council mandates issuing-state HRD or accepts fast-track Delhi SDM before MEA submission.`;
    return {
      intentLabel: "Employment & Licensing Focus",
      guidanceText: special,
      checklistFocus:
        "Ensure your exact name on the degree/certificate matches your passport and keep final-year/consolidated marksheets ready.",
      isCustomRecognized: true,
    };
  }

  // 2. Study / Higher Education / Admission / Scholarship
  if (
    /\b(stud|universit|colleg|admis|master|bachelor|phd|degree|school|scholar|academic|dov|cimea|aps|student|intake|course|transcript)/i.test(
      p
    )
  ) {
    const special = params.isGermany
      ? "For Germany admissions, complete APS India verification (aps-india.de) first — Indian MEA Apostilles are not accepted by German universities."
      : `For "${clean}" in ${countryLabel}, universities frequently check both your Original Degree/Provisional and Consolidated Marksheet (plus Bonafide/MOI where requested).`;
    return {
      intentLabel: "Academic & Admission Focus",
      guidanceText: special,
      checklistFocus:
        "Verify your intake deadline early — State HRD takes 2–4 weeks whereas Delhi SDM + MEA completes in 2–4 working days where accepted.",
      isCustomRecognized: true,
    };
  }

  // 3. Family / Marriage / Spouse / Dependent / Birth / Child / Single Status
  if (
    /\b(famil|spous|wife|husband|marri|wedd|depend|reuni|child|baby|birth|divorc|single|bachelor|cenomar|adopt|parent|guardian)/i.test(
      p
    )
  ) {
    return {
      intentLabel: "Family & Civil Registry Focus",
      guidanceText: `For "${clean}" in ${countryLabel}, immigration and marriage registrars verify exact spelling across both spouses'/parents' passports and civil records — even a missing middle name can pause approval.`,
      checklistFocus:
        "Check validity windows: Single Status / Bachelorhood certificates and PCCs are usually accepted only if issued within the last 3–6 months.",
      isCustomRecognized: true,
    };
  }

  // 4. PR / Immigration / Citizenship / Visa / Residency
  if (
    /\b(pr\b|permanent|residenc|citizen|immigra|visa|golden|express|migrat|settlement|pcc|police)/i.test(
      p
    )
  ) {
    return {
      intentLabel: "PR, Visa & Immigration Focus",
      guidanceText: `For "${clean}" in ${countryLabel}, always verify whether your visa authority requires an RPO/PSK Police Clearance Certificate (PCC) and certified destination-language translation after MEA stamping.`,
      checklistFocus:
        "Never apostille or attest a PCC older than 3–6 months, and always complete MEA Apostille BEFORE certified translation so the MEA sticker is translated too.",
      isCustomRecognized: true,
    };
  }

  // 5. Business / Corporate / Export / Trade / Pharma / Company Setup
  if (
    /\b(busines|compan|corporat|export|import|trade|tender|custom|ship|invoice|coo\b|pharma|fsc\b|copp|gmp\b|branch|setup|incorporat|trademark|patent|agency|dealer|distributor|commercial|vendor|kyc)/i.test(
      p
    )
  ) {
    return {
      intentLabel: "Corporate & Commercial Focus",
      guidanceText: `For "${clean}" in ${countryLabel}, MEA classifies business documents under Commercial Attestation — they must be pre-endorsed by an accredited Chamber of Commerce in India (never Delhi SDM).`,
      checklistFocus:
        "Attach signed company authorization letter, IEC/GST copy where required, and keep multi-page annexures (FSC/COPP/MOA) intact.",
      isCustomRecognized: true,
    };
  }

  // 6. Legal / Property / POA / Wakala / Court / Death Claim / Insurance / Bank
  if (
    /\b(poa\b|power of attorney|wakala|propert|land|flat|house|sell|sale|bank|account|court|legal|heir|waris|death|claim|insur|pension|gosi|inherit|will\b|litigat|affidavit|notary)/i.test(
      p
    )
  ) {
    const special = params.isSaudi
      ? `For "${clean}" in Saudi Arabia, Legal Heir (Warisana), Shariah Wakala, and Guardianship records require Certified Arabic Translation, MEA Normal Attestation, and Royal Saudi Embassy legalization (no MEA Apostille).`
      : params.isGermany
      ? `For "${clean}" in Germany, Powers of Attorney (Vollmacht) generally require direct signature certification at the German Mission in India rather than an MEA Apostille sticker.`
      : `For "${clean}" in ${countryLabel}, confirm the exact receiving-court or bank POA/affidavit format BEFORE notarization so your document is never rejected on wording.`;
    return {
      intentLabel: "Legal, Property & Claim Focus",
      guidanceText: special,
      checklistFocus:
        "Never staple or laminate original stamped legal sheets; confirm whether personal vs. corporate Chamber route applies before signing.",
      isCustomRecognized: true,
    };
  }

  // 7. Generic / Custom Free-Text Purpose (e.g., travel, pet relocation, religious, or "xyz")
  return {
    intentLabel: params.isCustomOther ? "Custom Purpose Checklist" : "Submission Checklist Focus",
    guidanceText: `Tailored for "${clean}" (${countryLabel}): share a quick photo of your document on WhatsApp before couriering so our New Delhi desk verifies exact issuing-authority stamps, name spelling, and whether translation is needed for this specific submission.`,
    checklistFocus:
      "Confirm original vs. copy eligibility and make sure the reverse side of your certificate is unlaminated so official MEA / Embassy seals adhere cleanly.",
    isCustomRecognized: false,
  };
}
