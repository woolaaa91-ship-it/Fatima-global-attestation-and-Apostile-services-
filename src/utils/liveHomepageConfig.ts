import { useState, useEffect, useCallback } from "react";
import {
  COUNTRY_DIRECTORY,
  PRIORITY_12_COUNTRIES,
  type CountryDirectoryEntry,
} from "../data/countryDirectory";
import { VISA_CHECKLIST_COUNTRIES } from "../data/visaChecklists";

// Local Storage Keys (Static Admin-Curated Grids & Desk Copy Only — Zero Simulated Counters)
export const FGA_FIXED_COUNTRIES_STORAGE_KEY =
  "fga_homepage_fixed_countries_v1";
export const FGA_FIXED_VISA_COUNTRIES_STORAGE_KEY =
  "fga_homepage_fixed_visa_countries_v1";
export const FGA_STATIC_SERVICE_MESSAGES_STORAGE_KEY =
  "fga_static_service_messages_v1";
export const FGA_CUSTOM_EVENT_NAME = "fga-homepage-config-updated";

// Default 6 countries for the fixed homepage Attestation & Apostille country grid
export const DEFAULT_FIXED_6_COUNTRY_SLUGS: string[] =
  PRIORITY_12_COUNTRIES.slice(0, 6).map((c) => c.slug);

// Default 6 countries for the fixed homepage Visa Checklists (Student & Work Visa) grid
export const DEFAULT_FIXED_6_VISA_COUNTRY_SLUGS: string[] = [
  "italy",
  "germany",
  "israel",
  "uk",
  "portugal",
  "uae",
];

/**
 * Reads the 6 Admin-selected country slugs from Local Storage (with fallback to top 6 Priority Countries)
 */
export function getFixedHomepageCountrySlugs(): string[] {
  if (typeof window === "undefined") return DEFAULT_FIXED_6_COUNTRY_SLUGS;
  try {
    const raw = window.localStorage.getItem(FGA_FIXED_COUNTRIES_STORAGE_KEY);
    if (!raw) return DEFAULT_FIXED_6_COUNTRY_SLUGS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== 6) {
      return DEFAULT_FIXED_6_COUNTRY_SLUGS;
    }
    const validSlugs = parsed.filter(
      (s): s is string =>
        typeof s === "string" &&
        COUNTRY_DIRECTORY.some((c) => c.slug === s || c.canonicalSlug === s)
    );
    if (validSlugs.length === 6) {
      return validSlugs;
    }
    return DEFAULT_FIXED_6_COUNTRY_SLUGS;
  } catch {
    return DEFAULT_FIXED_6_COUNTRY_SLUGS;
  }
}

/**
 * Resolves the 6 fixed CountryDirectoryEntry objects for the Homepage Country Grid
 */
export function getFixedHomepageCountries(): CountryDirectoryEntry[] {
  const slugs = getFixedHomepageCountrySlugs();
  const entries: CountryDirectoryEntry[] = [];
  const usedSlugs = new Set<string>();

  for (const slug of slugs) {
    const found = COUNTRY_DIRECTORY.find(
      (c) => c.slug === slug || c.canonicalSlug === slug
    );
    if (found && !usedSlugs.has(found.slug)) {
      entries.push(found);
      usedSlugs.add(found.slug);
    }
  }

  for (const fallback of PRIORITY_12_COUNTRIES) {
    if (entries.length >= 6) break;
    if (!usedSlugs.has(fallback.slug)) {
      entries.push(fallback);
      usedSlugs.add(fallback.slug);
    }
  }

  return entries.slice(0, 6);
}

/**
 * Saves the 6 selected country slugs to Local Storage
 */
export function saveFixedHomepageCountrySlugs(slugs: string[]): string[] {
  const cleaned: string[] = [];
  const seen = new Set<string>();

  for (const slug of slugs) {
    const found = COUNTRY_DIRECTORY.find(
      (c) => c.slug === slug || c.canonicalSlug === slug
    );
    if (found && !seen.has(found.slug)) {
      cleaned.push(found.slug);
      seen.add(found.slug);
    }
  }

  for (const fallback of PRIORITY_12_COUNTRIES) {
    if (cleaned.length >= 6) break;
    if (!seen.has(fallback.slug)) {
      cleaned.push(fallback.slug);
      seen.add(fallback.slug);
    }
  }

  const finalSix = cleaned.slice(0, 6);

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        FGA_FIXED_COUNTRIES_STORAGE_KEY,
        JSON.stringify(finalSix)
      );
      window.dispatchEvent(new Event(FGA_CUSTOM_EVENT_NAME));
    } catch {}
  }

  return finalSix;
}

/**
 * Reads the 6 Admin-selected Visa Checklist country slugs from Local Storage
 */
export function getFixedVisaCountrySlugs(): string[] {
  if (typeof window === "undefined") return DEFAULT_FIXED_6_VISA_COUNTRY_SLUGS;
  try {
    const raw = window.localStorage.getItem(
      FGA_FIXED_VISA_COUNTRIES_STORAGE_KEY
    );
    if (!raw) return DEFAULT_FIXED_6_VISA_COUNTRY_SLUGS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== 6) {
      return DEFAULT_FIXED_6_VISA_COUNTRY_SLUGS;
    }
    const validSlugs = parsed.filter(
      (s): s is string =>
        typeof s === "string" &&
        VISA_CHECKLIST_COUNTRIES.some((c) => c.countrySlug === s)
    );
    if (validSlugs.length === 6) {
      return validSlugs;
    }
    return DEFAULT_FIXED_6_VISA_COUNTRY_SLUGS;
  } catch {
    return DEFAULT_FIXED_6_VISA_COUNTRY_SLUGS;
  }
}

/**
 * Saves the 6 selected Visa Checklist country slugs to Local Storage
 */
export function saveFixedVisaCountrySlugs(slugs: string[]): string[] {
  const cleaned: string[] = [];
  const seen = new Set<string>();

  for (const slug of slugs) {
    const found = VISA_CHECKLIST_COUNTRIES.find((c) => c.countrySlug === slug);
    if (found && !seen.has(found.countrySlug)) {
      cleaned.push(found.countrySlug);
      seen.add(found.countrySlug);
    }
  }

  for (const fallbackSlug of DEFAULT_FIXED_6_VISA_COUNTRY_SLUGS) {
    if (cleaned.length >= 6) break;
    if (!seen.has(fallbackSlug)) {
      cleaned.push(fallbackSlug);
      seen.add(fallbackSlug);
    }
  }

  for (const fallbackCountry of VISA_CHECKLIST_COUNTRIES) {
    if (cleaned.length >= 6) break;
    if (!seen.has(fallbackCountry.countrySlug)) {
      cleaned.push(fallbackCountry.countrySlug);
      seen.add(fallbackCountry.countrySlug);
    }
  }

  const finalSix = cleaned.slice(0, 6);

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        FGA_FIXED_VISA_COUNTRIES_STORAGE_KEY,
        JSON.stringify(finalSix)
      );
      window.dispatchEvent(new Event(FGA_CUSTOM_EVENT_NAME));
    } catch {}
  }

  return finalSix;
}

export interface StaticServiceMessages {
  saudiClaimTitle: string;
  saudiClaimBody: string;
  saudiClaimFooter: string;
  translationTitle: string;
  translationBody: string;
  translationFooter: string;
  updatedAt: string;
}

export const DEFAULT_STATIC_SERVICE_MESSAGES: StaticServiceMessages = {
  saudiClaimTitle: "SAUDI CLAIM SUPPORT · NEW DELHI DESK",
  saudiClaimBody:
    "Our Delhi team provides step-by-step assistance for Saudi Arabia death claims, legal heir (Warisa) documentation, Wakala POA, GOSI benefits and Arabic translations.",
  saudiClaimFooter: "Professional Guidance · Confidential Support",
  translationTitle: "CERTIFIED TRANSLATION DESK · NEW DELHI",
  translationBody:
    "Our Delhi team provides professional document translation services across 27+ international and Indian regional languages, including Arabic, German, Italian, French, Spanish, Greek, Urdu, and Hindi to English.",
  translationFooter: "Educational · Personal · Legal · Commercial Documents",
  updatedAt: "2026-12-15T00:00:00.000Z",
};

export function getStaticServiceMessages(): StaticServiceMessages {
  if (typeof window === "undefined") return DEFAULT_STATIC_SERVICE_MESSAGES;
  try {
    const raw = window.localStorage.getItem(
      FGA_STATIC_SERVICE_MESSAGES_STORAGE_KEY
    );
    if (!raw) return DEFAULT_STATIC_SERVICE_MESSAGES;
    const parsed = JSON.parse(raw);
    return {
      saudiClaimTitle:
        typeof parsed?.saudiClaimTitle === "string" &&
        parsed.saudiClaimTitle.trim()
          ? parsed.saudiClaimTitle.trim()
          : DEFAULT_STATIC_SERVICE_MESSAGES.saudiClaimTitle,
      saudiClaimBody:
        typeof parsed?.saudiClaimBody === "string" &&
        parsed.saudiClaimBody.trim()
          ? parsed.saudiClaimBody.trim()
          : DEFAULT_STATIC_SERVICE_MESSAGES.saudiClaimBody,
      saudiClaimFooter:
        typeof parsed?.saudiClaimFooter === "string" &&
        parsed.saudiClaimFooter.trim()
          ? parsed.saudiClaimFooter.trim()
          : DEFAULT_STATIC_SERVICE_MESSAGES.saudiClaimFooter,
      translationTitle:
        typeof parsed?.translationTitle === "string" &&
        parsed.translationTitle.trim()
          ? parsed.translationTitle.trim()
          : DEFAULT_STATIC_SERVICE_MESSAGES.translationTitle,
      translationBody:
        typeof parsed?.translationBody === "string" &&
        parsed.translationBody.trim()
          ? parsed.translationBody.trim()
          : DEFAULT_STATIC_SERVICE_MESSAGES.translationBody,
      translationFooter:
        typeof parsed?.translationFooter === "string" &&
        parsed.translationFooter.trim()
          ? parsed.translationFooter.trim()
          : DEFAULT_STATIC_SERVICE_MESSAGES.translationFooter,
      updatedAt: parsed?.updatedAt || new Date().toISOString(),
    };
  } catch {
    return DEFAULT_STATIC_SERVICE_MESSAGES;
  }
}

export function saveStaticServiceMessages(
  next: Partial<StaticServiceMessages>
): StaticServiceMessages {
  const current = getStaticServiceMessages();
  const updated: StaticServiceMessages = {
    saudiClaimTitle:
      next.saudiClaimTitle !== undefined
        ? next.saudiClaimTitle.trim() ||
          DEFAULT_STATIC_SERVICE_MESSAGES.saudiClaimTitle
        : current.saudiClaimTitle,
    saudiClaimBody:
      next.saudiClaimBody !== undefined
        ? next.saudiClaimBody.trim() ||
          DEFAULT_STATIC_SERVICE_MESSAGES.saudiClaimBody
        : current.saudiClaimBody,
    saudiClaimFooter:
      next.saudiClaimFooter !== undefined
        ? next.saudiClaimFooter.trim() ||
          DEFAULT_STATIC_SERVICE_MESSAGES.saudiClaimFooter
        : current.saudiClaimFooter,
    translationTitle:
      next.translationTitle !== undefined
        ? next.translationTitle.trim() ||
          DEFAULT_STATIC_SERVICE_MESSAGES.translationTitle
        : current.translationTitle,
    translationBody:
      next.translationBody !== undefined
        ? next.translationBody.trim() ||
          DEFAULT_STATIC_SERVICE_MESSAGES.translationBody
        : current.translationBody,
    translationFooter:
      next.translationFooter !== undefined
        ? next.translationFooter.trim() ||
          DEFAULT_STATIC_SERVICE_MESSAGES.translationFooter
        : current.translationFooter,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        FGA_STATIC_SERVICE_MESSAGES_STORAGE_KEY,
        JSON.stringify(updated)
      );
      window.dispatchEvent(new Event(FGA_CUSTOM_EVENT_NAME));
    } catch {}
  }

  return updated;
}

/**
 * Reactive React hook for static Admin-curated homepage country grids and
 * verified service desk descriptions.
 */
export function useHomepageLiveConfig() {
  const [fixedCountries, setFixedCountries] = useState<CountryDirectoryEntry[]>(
    () => getFixedHomepageCountries()
  );
  const [fixedCountrySlugs, setFixedCountrySlugs] = useState<string[]>(() =>
    getFixedHomepageCountrySlugs()
  );
  const [fixedVisaCountrySlugs, setFixedVisaCountrySlugs] = useState<string[]>(
    () => getFixedVisaCountrySlugs()
  );
  const [staticServiceMessages, setStaticServiceMessages] =
    useState<StaticServiceMessages>(() => getStaticServiceMessages());

  const refresh = useCallback(() => {
    setFixedCountries(getFixedHomepageCountries());
    setFixedCountrySlugs(getFixedHomepageCountrySlugs());
    setFixedVisaCountrySlugs(getFixedVisaCountrySlugs());
    setStaticServiceMessages(getStaticServiceMessages());
  }, []);

  useEffect(() => {
    refresh();
    const handleStorageOrCustom = () => refresh();
    window.addEventListener("storage", handleStorageOrCustom);
    window.addEventListener(FGA_CUSTOM_EVENT_NAME, handleStorageOrCustom);
    return () => {
      window.removeEventListener("storage", handleStorageOrCustom);
      window.removeEventListener(FGA_CUSTOM_EVENT_NAME, handleStorageOrCustom);
    };
  }, [refresh]);

  return {
    fixedCountries,
    fixedCountrySlugs,
    fixedVisaCountrySlugs,
    staticServiceMessages,
    refresh,
    updateFixedCountrySlugs: (slugs: string[]) => {
      const saved = saveFixedHomepageCountrySlugs(slugs);
      refresh();
      return saved;
    },
    updateFixedVisaCountrySlugs: (slugs: string[]) => {
      const saved = saveFixedVisaCountrySlugs(slugs);
      refresh();
      return saved;
    },
    updateStaticServiceMessages: (next: Partial<StaticServiceMessages>) => {
      const saved = saveStaticServiceMessages(next);
      refresh();
      return saved;
    },
  };
}

export type LiveActivityServiceType =
  | "shared"
  | "saudi-claim"
  | "visa-assistance"
  | "translation"
  | "country"
  | "location";

const COUNTRY_SPECIFIC_VISA_DESK_MESSAGES: Record<
  string,
  { student: string; work: string }
> = {
  italy: {
    student:
      "Our New Delhi desk personally helps Italy-bound students prepare Universitaly pre-enrollment files, State HRD or fast-track Delhi SDM verification, MEA Hague Apostille, and sworn Italian translations for DOV & CIMEA.",
    work:
      "Our New Delhi desk personally helps Italy Nulla Osta & Decreto Flussi work visa applicants complete degree and Police Clearance (PCC) MEA Apostille with certified Italian translation before VFS submission.",
  },
  germany: {
    student:
      "Our New Delhi desk personally guides Germany-bound students through APS India document preparation, Uni-Assist degree & transcript certification, and Sworn German Translation (NO Indian MEA Apostille required) without last-minute VFS rejections.",
    work:
      "Our New Delhi desk personally assists German Opportunity Card (Chancenkarte) and EU Blue Card professionals with Anabin H+ / ZAB Statement of Comparability sets, Consular Verification guidance, and Beeidigter Übersetzer German translations.",
  },
  france: {
    student:
      "Our New Delhi desk personally supports Campus France (Études en France) students with degree, marksheet, and birth certificate MEA Apostille alongside Traducteur Assermenté sworn French translations.",
    work:
      "Our New Delhi desk personally assists France Talent Passport and work permit applicants with degree, PCC, and civil certificate MEA Hague Apostille and certified French translations.",
  },
  spain: {
    student:
      "Our New Delhi desk personally helps Spain study visa applicants prepare fresh PCC & medical certificate MEA Hague Apostille and Traductor-Intérprete Jurado Spanish translations for BLS submission.",
    work:
      "Our New Delhi desk personally assists Spain work visa professionals with degree, Police Clearance (PCC), and employment contract MEA Apostille plus sworn Spanish translations.",
  },
  uk: {
    student:
      "Our New Delhi desk personally helps UK CAS & Student Route applicants verify university degrees, transcripts, birth certificates, and parental sponsorship documents for smooth VFS India submission.",
    work:
      "Our New Delhi desk personally supports UK Skilled Worker and Health & Care Visa professionals (NMC/GMC nurses & doctors) with fast-track degree, registration, and PCC MEA Apostille.",
  },
  usa: {
    student:
      "Our New Delhi desk personally assists US F-1 & J-1 student visa applicants with sealed university transcript verification, degree MEA Apostille, and financial sponsorship affidavits.",
    work:
      "Our New Delhi desk personally helps US H-1B, L-1, and EB-category professionals authenticate degrees, marriage certificates, and birth records with MEA Hague Apostille.",
  },
  canada: {
    student:
      "Our New Delhi desk personally helps Canada Study Permit (IRCC) students prepare WES academic verification sets, degree & birth certificate MEA Apostille, and sponsorship affidavits.",
    work:
      "Our New Delhi desk personally assists Canada LMIA Work Permit and Express Entry professionals with degree, experience letter, marriage certificate, and PCC MEA Apostille.",
  },
  australia: {
    student:
      "Our New Delhi desk personally guides Australia Subclass 500 student visa applicants through genuine academic degree, transcript, and financial sponsorship verification and MEA Apostille.",
    work:
      "Our New Delhi desk personally assists Australia Skills in Demand (SID) 482 & Skilled Migration professionals (VETASSESS / Engineers Australia) with degree, employment reference, and PCC MEA Apostille.",
  },
  uae: {
    student:
      "Our New Delhi desk personally helps Dubai & Abu Dhabi university students complete State HRD / SDM verification, MEA attestation, and UAE Embassy legalization in New Delhi.",
    work:
      "Our New Delhi desk personally coordinates UAE Employment Visa document legalization—handling State HRD / Delhi SDM, MEA stamping, UAE Embassy New Delhi attestation, and MOFA UAE.",
  },
  "saudi-arabia": {
    student:
      "Our New Delhi desk personally assists Saudi Arabia student and scholarship applicants with State HRD authentication, MEA Normal Attestation, Saudi Cultural Attaché, and Royal Embassy of Saudi Arabia legalization.",
    work:
      "Our New Delhi desk personally handles Saudi Work Visa & QVP (Qiwa) degree legalization—coordinating mandatory State HRD verification, MEA Normal Attestation, Saudi Cultural Attaché, Royal Saudi Embassy legalization, and Saudi MOFA.",
  },
  qatar: {
    student:
      "Our New Delhi desk personally helps Doha-bound students authenticate academic certificates and transcripts through State HRD, MEA Normal Attestation, and the Embassy of Qatar in New Delhi.",
    work:
      "Our New Delhi desk personally assists Qatar Work Visa engineers, nurses, and managers with complete 3-document set attestation (Degree, Consolidated Marksheets & Bonafide Letter) at the Qatar Embassy & MOFA.",
  },
  kuwait: {
    student:
      "Our New Delhi desk personally helps Kuwait student and family visa applicants complete birth and academic certificate State HRD, MEA Normal Attestation, and Kuwait Embassy New Delhi attestation.",
    work:
      "Our New Delhi desk personally coordinates Kuwait Article 18 Work Visa attestation—handling mandatory State HRD verification, MEA stamping, and Kuwait Embassy consular legalization.",
  },
  oman: {
    student:
      "Our New Delhi desk personally assists Oman student and dependent visa applicants with fast-track Delhi SDM / HRD verification and MEA Hague QR Apostille.",
    work:
      "Our New Delhi desk personally helps Muscat employment permit professionals complete degree, diploma, and PCC MEA Hague Apostille for Royal Oman Police (ROP) clearance.",
  },
  bahrain: {
    student:
      "Our New Delhi desk personally helps Bahrain student and dependent applicants complete educational and birth certificate MEA Hague Apostille from our New Delhi office.",
    work:
      "Our New Delhi desk personally assists Bahrain LMRA work permit professionals with degree, diploma, and Police Clearance (PCC) MEA Hague Apostille and Arabic translation.",
  },
  poland: {
    student:
      "Our New Delhi desk personally helps Poland NAWA & university applicants complete State HRD / Delhi SDM degree verification, MEA Hague Apostille, and sworn Polish translations.",
    work:
      "Our New Delhi desk personally assists Poland Voivodeship Work Permit applicants with degree, diploma, PCC, and experience certificate MEA Hague Apostille for VFS submission.",
  },
  portugal: {
    student:
      "Our New Delhi desk personally helps Portugal D4 student visa applicants prepare degree, birth certificate, and PCC MEA Hague Apostille with certified Portuguese translations.",
    work:
      "Our New Delhi desk personally assists Portugal Job Seeker, D1 & D3 Work Visa professionals with PSK Police Clearance (PCC), degree, and birth certificate MEA Hague Apostille and Portuguese translation.",
  },
  israel: {
    student:
      "Our New Delhi desk personally assists Israel university & fellowship scholars with degree, transcript, and birth certificate MEA Hague Apostille from our Mayur Vihar Phase 1 office.",
    work:
      "Our New Delhi desk personally helps Israel B/1 caregiving, construction, and skilled workers complete fast-track PSK Police Clearance (PCC), birth certificate, and diploma MEA Hague Apostille.",
  },
  lithuania: {
    student:
      "Our New Delhi desk personally helps Lithuania SKVC & university students complete degree, marksheet, and PCC MEA Hague Apostille for VFS TRP submission.",
    work:
      "Our New Delhi desk personally assists Lithuania work permit and EU Blue Card applicants with degree, vocational diploma, and PCC MEA Hague Apostille.",
  },
  latvia: {
    student:
      "Our New Delhi desk personally helps Latvia AIC academic recognition and student visa applicants complete degree, transcript, and PCC MEA Hague Apostille.",
    work:
      "Our New Delhi desk personally assists Latvia OCMA work visa professionals with degree, employment certificate, and Police Clearance (PCC) MEA Hague Apostille.",
  },
  malta: {
    student:
      "Our New Delhi desk personally helps Malta MQRIC & student visa applicants prepare degree, transcript, and financial sponsorship MEA Hague Apostille for Identità submission.",
    work:
      "Our New Delhi desk personally assists Malta Single Permit work visa applicants with diploma, experience letter, and PCC MEA Hague Apostille.",
  },
  netherlands: {
    student:
      "Our New Delhi desk personally helps Netherlands IND & Nuffic student applicants authenticate degrees, transcripts, and civil birth records with MEA Hague Apostille.",
    work:
      "Our New Delhi desk personally assists Netherlands Highly Skilled Migrant (HSM) professionals with degree, marriage, and birth certificate MEA Hague Apostille.",
  },
  japan: {
    student:
      "Our New Delhi desk personally helps Japan COE & MEXT student visa applicants complete degree, marksheet, and birth certificate MEA Hague Apostille and Japanese translation.",
    work:
      "Our New Delhi desk personally assists Japan Engineer / Specialist in Humanities & SSW work visa applicants with degree and experience verification plus MEA Hague Apostille.",
  },
  "south-korea": {
    student:
      "Our New Delhi desk personally helps South Korea D-2 & GKS scholarship students complete degree, transcript, and family relationship certificate MEA Hague Apostille for KVAC New Delhi.",
    work:
      "Our New Delhi desk personally assists South Korea E-7 skilled professionals with degree, career certificate, and PCC MEA Hague Apostille.",
  },
  russia: {
    student:
      "Our New Delhi desk personally helps MBBS and engineering students bound for Russia complete State HRD / SDM degree & 12th marksheet verification, MEA Hague Apostille, and notarized Russian translation.",
    work:
      "Our New Delhi desk personally assists Russia Highly Qualified Specialist (HQS) work visa professionals with degree and PCC MEA Hague Apostille and Russian translation.",
  },
  china: {
    student:
      "Our New Delhi desk personally helps Mainland China X1/X2 university & CSC scholarship students complete State HRD / SDM verification, MEA Normal Attestation (₹0 govt fee), and CVASC / Chinese Embassy New Delhi Legalization (India HCCH Art. 12 objection — Indian MEA Apostille is NOT valid for Mainland China) with certified Chinese translation.",
    work:
      "Our New Delhi desk personally assists Mainland China Z-Visa work permit professionals with degree, Police Clearance (PCC), and experience letter MEA Normal Attestation and CVASC / Chinese Embassy New Delhi Legalization (Indian MEA Apostille is NOT accepted for Mainland China).",
  },
  greece: {
    student:
      "Our New Delhi desk personally assists Greece Type D student visa & DOATAP academic recognition applicants with State HRD / Delhi SDM verification, MEA Hague QR Apostille, and certified Greek translation (completed after Apostille).",
    work:
      "Our New Delhi desk personally helps Greece Metaklisi Work Visa & Golden Visa applicants complete RPO Police Clearance (PCC), degree, birth, and marriage certificate MEA Hague Apostille plus certified Greek translation before VFS submission.",
  },
};

export function getCountryVisaLiveAssistanceMessage(options?: {
  countrySlug?: string;
  countryName?: string;
  visaType?: "student-visa" | "work-visa" | string;
  visaSubtypeNote?: string;
  isApostilleMember?: boolean;
}): { badgeTitle: string; bodyText: string; footerText: string } {
  const slug = (options?.countrySlug || "").trim().toLowerCase();
  const cName = (options?.countryName || "").trim();
  const isWork = options?.visaType === "work-visa";
  const isHague = options?.isApostilleMember !== false;

  if (slug && COUNTRY_SPECIFIC_VISA_DESK_MESSAGES[slug]) {
    const entry = COUNTRY_SPECIFIC_VISA_DESK_MESSAGES[slug];
    const isNonHagueOverride =
      slug === "china" ||
      slug === "germany" ||
      slug === "saudi-arabia" ||
      slug === "uae" ||
      slug === "qatar" ||
      slug === "kuwait";
    return {
      badgeTitle: `${cName ? cName.toUpperCase() : slug.toUpperCase()} ${
        isWork ? "WORK VISA" : "STUDENT VISA"
      } DESK · NEW DELHI`,
      bodyText: isWork ? entry.work : entry.student,
      footerText:
        isHague && !isNonHagueOverride
          ? "State HRD / Delhi SDM · MEA Hague QR Apostille · Sworn Translation · WhatsApp Scan Pre-Check"
          : slug === "germany"
          ? "APS India / Anabin / ZAB · Standesamt Verification Guidance · Sworn German Translation"
          : "State HRD / Delhi SDM · MEA Normal Attestation · New Delhi Embassy / CVASC Legalization",
    };
  }

  if (cName) {
    const subtypeLabel = options?.visaSubtypeNote
      ? ` (${options.visaSubtypeNote})`
      : "";
    const bodyText = isWork
      ? isHague
        ? `Our New Delhi desk personally assists ${cName} work visa applicants${subtypeLabel} with degree, diploma, Police Clearance (PCC), and experience letter verification via State HRD / Delhi SDM and MEA Hague QR Apostille.`
        : `Our New Delhi desk personally assists ${cName} employment visa applicants${subtypeLabel} with complete State HRD / SDM authentication, MEA Normal Attestation, and ${cName} Embassy consular legalization in New Delhi.`
      : isHague
      ? `Our New Delhi desk personally helps ${cName}-bound students${subtypeLabel} prepare university visa checklists, degree & marksheet verification, parental sponsorship affidavits, and MEA Hague QR Apostille before VFS submission.`
      : `Our New Delhi desk personally helps ${cName}-bound students${subtypeLabel} complete State HRD / SDM educational verification, MEA Normal Attestation, and ${cName} Embassy legalization in New Delhi.`;

    return {
      badgeTitle: `${cName.toUpperCase()} ${
        isWork ? "WORK VISA" : "STUDENT VISA"
      } DESK · NEW DELHI`,
      bodyText,
      footerText: isHague
        ? "WhatsApp Scan Pre-Check · State HRD / SDM · MEA Hague Apostille · Certified Translation"
        : "WhatsApp Scan Pre-Check · State HRD / SDM · MEA Normal Attestation & Embassy Legalization",
    };
  }

  return {
    badgeTitle: "VERIFIED NEW DELHI STUDENT & WORK VISA DOCUMENT DESK",
    bodyText:
      "Our Mayur Vihar Phase 1, New Delhi team personally reviews student and work visa checklists across 100+ countries—helping you confirm whether your university or employer requires State HRD, fast-track Delhi SDM, MEA Hague Apostille, Sworn Translation, or Embassy legalization.",
    footerText:
      "WhatsApp Scan Pre-Check · Zero Middlemen · PAN-India Insured Courier",
  };
}

export function useServiceLiveActivity(
  _serviceType: LiveActivityServiceType = "shared"
) {
  const { staticServiceMessages } = useHomepageLiveConfig();

  return {
    staticServiceMessages,
  };
}
