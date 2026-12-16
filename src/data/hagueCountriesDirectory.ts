export type TreatyStatus = "hague-apostille" | "embassy-mofa" | "hague-special-note";

export type CountryRegion =
  | "Europe"
  | "Middle East & GCC"
  | "Asia-Pacific"
  | "North & South America"
  | "Africa";

export interface HagueCountryEntry {
  name: string;
  region: CountryRegion;
  status: TreatyStatus;
  pathwayLabel: string;
  effectiveNote: string;
  practicalIndiaRule: string;
  countryGuidePath?: string;
}

export const HAGUE_COUNTRIES_DIRECTORY: ReadonlyArray<HagueCountryEntry> = [
  // Middle East & GCC
  {
    name: "United Arab Emirates (UAE)",
    region: "Middle East & GCC",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + MOFA Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State HRD/Home Dept or Delhi SDM -> MEA Normal Attestation -> UAE Embassy New Delhi -> UAE MOFA (formerly MOFAIC) attestation.",
    countryGuidePath: "/countries/uae-mofa-attestation",
  },
  {
    name: "Saudi Arabia",
    region: "Middle East & GCC",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + Mosadaqa + MOFA (Visa Filings)",
    effectiveNote: "Hague Member (Dec 7, 2022) — Embassy + MOFA Still Required for Most India Visa Filings",
    practicalIndiaRule:
      "Although Saudi Arabia joined the Hague Apostille Convention on Dec 7, 2022 (with no India Art. 12 objection), Saudi work/family visa filings, Saudi Cultural Attaché / QVP (Mosadaqa), and Royal Saudi Embassy New Delhi still mandate full Embassy Legalization: Degrees require Issuing-State HRD (no SDM) -> MEA Normal Attestation -> Saudi Cultural Attaché / Mosadaqa -> Royal Saudi Embassy -> Saudi MOFA; personal documents follow Home Dept/SDM -> MEA Normal -> Saudi Embassy -> Saudi MOFA.",
    countryGuidePath: "/countries/saudi-arabia-attestation",
  },
  {
    name: "Qatar",
    region: "Middle East & GCC",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + MOFA Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Strict State HRD (for degrees — Delhi SDM is typically rejected for Qatar degrees) + bona fide/marksheets -> MEA -> Qatar Embassy -> Qatar MOFA.",
    countryGuidePath: "/countries/qatar-attestation",
  },
  {
    name: "Kuwait",
    region: "Middle East & GCC",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + MOFA Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Mandatory Issuing-State HRD for educational degrees (Delhi SDM rejected) or Home Dept/SDM for personal certificates -> MEA Normal Attestation -> Kuwait Embassy -> Kuwait MOFA. PCC and Wafid medical mandatory for visa stamping.",
    countryGuidePath: "/countries/kuwait-attestation",
  },
  {
    name: "Oman",
    region: "Middle East & GCC",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 30, 2012",
    practicalIndiaRule:
      "Oman accepts Indian MEA QR Apostille directly for personal, educational, and corporate legal documents (POA/MOA) without Oman Embassy stamping. Exception (HCCH Art. 1(3)): Commercial Invoices and Certificates of Origin are excluded from Apostille and require Chamber of Commerce -> MEA Normal Attestation -> Embassy of Oman (New Delhi) -> Oman MOFA.",
    countryGuidePath: "/countries/oman-attestation",
  },
  {
    name: "Bahrain",
    region: "Middle East & GCC",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Dec 31, 2013",
    practicalIndiaRule:
      "Bahrain accepts Indian MEA Apostille directly without Bahrain Embassy legalization for standard employment, family, and commercial documents.",
    countryGuidePath: "/countries/bahrain-attestation",
  },
  {
    name: "Israel",
    region: "Middle East & GCC",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Aug 14, 1978",
    practicalIndiaRule:
      "Standard Indian State/SDM + MEA QR Apostille accepted for work, caregiver, study, and family visas.",
    countryGuidePath: "/countries/israel-attestation",
  },
  {
    name: "Jordan",
    region: "Middle East & GCC",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + MOFA Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Embassy of Jordan in New Delhi -> Jordan MOFA.",
  },
  {
    name: "Lebanon",
    region: "Middle East & GCC",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + MOFA Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Embassy of Lebanon in New Delhi.",
  },
  {
    name: "Iraq",
    region: "Middle East & GCC",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + MOFA Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Embassy of Iraq in New Delhi.",
  },
  {
    name: "Egypt",
    region: "Middle East & GCC",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + MOFA Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Embassy of Egypt in New Delhi.",
    countryGuidePath: "/countries/egypt-attestation",
  },
  {
    name: "Iran",
    region: "Middle East & GCC",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + MOFA Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Embassy of Iran in New Delhi.",
  },
  {
    name: "Yemen",
    region: "Middle East & GCC",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + MOFA Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Embassy of Yemen in New Delhi.",
  },

  // North & South America
  {
    name: "United States (USA)",
    region: "North & South America",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Oct 15, 1981",
    practicalIndiaRule:
      "State/SDM + MEA QR Apostille accepted for USCIS, marriage, birth, adoption, and corporate filings.",
    countryGuidePath: "/countries/usa-attestation",
  },
  {
    name: "Canada",
    region: "North & South America",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 11, 2024",
    practicalIndiaRule:
      "Canada officially joined the Hague Convention on Jan 11, 2024. Indian MEA Apostille replaces Canadian Embassy legalization for public/civil/corporate docs (note: PR ECA still uses WES/IQAS directly from universities).",
    countryGuidePath: "/countries/canada-attestation",
  },
  {
    name: "Mexico",
    region: "North & South America",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Aug 14, 1995",
    practicalIndiaRule:
      "Indian MEA Apostille + certified Spanish translation where requested by Mexican authorities.",
  },
  {
    name: "Brazil",
    region: "North & South America",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Aug 14, 2016",
    practicalIndiaRule:
      "Indian MEA Apostille accepted; sworn Portuguese translation often done in Brazil or via certified translator.",
  },
  {
    name: "Argentina",
    region: "North & South America",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Feb 18, 1988",
    practicalIndiaRule:
      "Indian MEA Apostille accepted; Spanish translation recommended for civil registry submissions.",
  },
  {
    name: "Chile",
    region: "North & South America",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Aug 30, 2016",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without Chilean Embassy legalization.",
  },
  {
    name: "Colombia",
    region: "North & South America",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 30, 2001",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for visas, study, and commercial filings.",
  },
  {
    name: "Peru",
    region: "North & South America",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Sep 30, 2010",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for civil, educational, and corporate documents.",
  },
  {
    name: "Costa Rica",
    region: "North & South America",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Dec 14, 2011",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without consular stamping.",
  },
  {
    name: "Ecuador",
    region: "North & South America",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Apr 2, 2005",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without consular legalization.",
  },
  {
    name: "Panama",
    region: "North & South America",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Aug 4, 1991",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for maritime, corporate, and residency filings.",
  },
  {
    name: "Uruguay",
    region: "North & South America",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Oct 14, 2012",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without embassy legalization.",
  },
  {
    name: "Cuba",
    region: "North & South America",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + MOFA Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Embassy of Cuba in New Delhi.",
  },

  // Europe
  {
    name: "United Kingdom (UK)",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 24, 1965",
    practicalIndiaRule:
      "Indian State/SDM + MEA QR Apostille accepted for UK legal, marriage, probate, and business filings.",
    countryGuidePath: "/countries/uk-attestation",
  },
  {
    name: "Germany",
    region: "Europe",
    status: "hague-special-note",
    pathwayLabel: "No Indian Apostille — APS / Urkundenüberprüfung",
    effectiveNote: "Germany Art. 12 Objection — Apostille NOT in force with India",
    practicalIndiaRule:
      "Germany lodged a formal HCCH Article 12 objection to India's accession, so Indian MEA Apostilles have NO legal effect in Germany; German Missions in India also suspended consular legalization in 2000. Students use APS India (aps-india.de), and German authorities request case-by-case document verification (Urkundenüberprüfung) directly for civil records.",
    countryGuidePath: "/countries/germany-attestation",
  },
  {
    name: "Italy",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille + Italian Translation",
    effectiveNote: "Hague Member since Feb 11, 1978",
    practicalIndiaRule:
      "Requires State HRD (preferred for DOV/study) or SDM -> MEA Apostille -> certified Italian translation & DOV via VFS/Consulate where required.",
    countryGuidePath: "/countries/italy-attestation",
  },
  {
    name: "France",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 24, 1965",
    practicalIndiaRule:
      "Indian MEA Apostille accepted; certified French translation required for Prefecture, CAF, and civil marriage filings.",
    countryGuidePath: "/countries/france-attestation",
  },
  {
    name: "Netherlands",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Oct 8, 1965",
    practicalIndiaRule:
      "Indian State/SDM + MEA Apostille accepted for IND, municipal BRP registration (birth/marriage), and Highly Skilled Migrant visas.",
    countryGuidePath: "/countries/netherlands-attestation",
  },
  {
    name: "Portugal",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Feb 4, 1969",
    practicalIndiaRule:
      "Indian MEA Apostille mandatory for D7, Job Seeker, Golden Visa, AIMA residency, PCC, and marriage/birth registration.",
    countryGuidePath: "/countries/portugal-attestation",
  },
  {
    name: "Spain",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille + Sworn Spanish Translation",
    effectiveNote: "Hague Member since Sep 25, 1978",
    practicalIndiaRule:
      "Indian MEA Apostille followed by sworn Spanish translation for student, Digital Nomad, and family reunification visas.",
    countryGuidePath: "/countries/spain-attestation",
  },
  {
    name: "Ireland",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Mar 9, 1999",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for Critical Skills work permits, family visas, and NMBI/CORU filings.",
    countryGuidePath: "/countries/ireland-attestation",
  },
  {
    name: "Poland",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Aug 14, 2005",
    practicalIndiaRule:
      "Indian State HRD/SDM + MEA Apostille required for Polish university admissions, NAWA recognition, and work permits.",
    countryGuidePath: "/countries/poland-attestation",
  },
  {
    name: "Austria",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 13, 1968",
    practicalIndiaRule:
      "Indian MEA Apostille accepted; State HRD + German translation commonly required for Austrian universities and Red-White-Red Card.",
    countryGuidePath: "/countries/austria-attestation",
  },
  {
    name: "Belgium",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Feb 9, 1976",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for Belgian Single Permit, family reunification, and municipal registration.",
  },
  {
    name: "Switzerland",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Mar 11, 1973",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for Cantonal residency, civil marriage registration, and corporate documents.",
  },
  {
    name: "Sweden",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since May 1, 1999",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for Migrationsverket and Skatteverket civil registration.",
  },
  {
    name: "Norway",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jul 29, 1983",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for UDI family/work permits and NOKUT degree recognition.",
  },
  {
    name: "Denmark",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Dec 29, 2006",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for SIRI permits and Danish civil registry filings.",
  },
  {
    name: "Finland",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Aug 26, 1985",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for Migri residency and DVV population register updates.",
  },
  {
    name: "Czech Republic (Czechia)",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille + Czech Translation",
    effectiveNote: "Hague Member since Mar 16, 1999",
    practicalIndiaRule:
      "Indian MEA Apostille + certified Czech translation required for Employee Card, study nostrification, and long-term visas.",
  },
  {
    name: "Hungary",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 18, 1973",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for Stipendium Hungaricum, work, and family visas.",
  },
  {
    name: "Malta",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Mar 3, 1968",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for Identità Malta work permits, MQRIC degree recognition, and family visas.",
  },
  {
    name: "Cyprus",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Apr 30, 1973",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for Cyprus work, study, and marriage filings.",
  },
  {
    name: "Greece",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since May 18, 1985",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for Golden Visa, work permits, and civil documents.",
  },
  {
    name: "Croatia",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 24, 1965 (succession)",
    practicalIndiaRule:
      "Indian MEA Apostille required for Croatian work visas, PCC, and marriage/birth records.",
  },
  {
    name: "Romania",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Mar 16, 2001",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for Romanian work permits, university admissions, and PCC.",
  },
  {
    name: "Bulgaria",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Apr 29, 2001",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for Bulgarian study, work, and residency visas.",
  },
  {
    name: "Slovakia",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Feb 18, 2002",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly; certified Slovak translation often needed for local submission.",
  },
  {
    name: "Slovenia",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 24, 1965 (succession)",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without consular legalization.",
  },
  {
    name: "Lithuania",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jul 19, 1997",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for Lithuanian work, TRP, and university applications.",
  },
  {
    name: "Latvia",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 30, 1996",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for Latvian AIC degree evaluation and residence permits.",
  },
  {
    name: "Estonia",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Sep 30, 2001",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for e-Residency, work, and study filings.",
  },
  {
    name: "Luxembourg",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jun 3, 1979",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for Luxembourg work and family permits.",
  },
  {
    name: "Iceland",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Nov 27, 2004",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without embassy legalization.",
  },
  {
    name: "Serbia",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 24, 1965 (succession)",
    practicalIndiaRule:
      "Indian MEA Apostille accepted; Serbian translation used where requested by local authorities.",
  },
  {
    name: "Russia",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since May 31, 1992",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for Russian MBBS/university admissions, work visas, and civil documents.",
  },
  {
    name: "Turkey",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Sep 29, 1985",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without Turkish Embassy legalization.",
  },
  {
    name: "Georgia",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since May 14, 2007",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for medical/MBBS admissions and residency filings.",
  },
  {
    name: "Armenia",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Aug 14, 1994",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without embassy stamping.",
  },
  {
    name: "Ukraine",
    region: "Europe",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Dec 22, 2003",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for civil and educational records.",
  },

  // Asia-Pacific
  {
    name: "Australia",
    region: "Asia-Pacific",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Mar 16, 1995",
    practicalIndiaRule:
      "Indian State/SDM + MEA QR Apostille accepted for legal, corporate, adoption, and civil filings.",
    countryGuidePath: "/countries/australia-attestation",
  },
  {
    name: "New Zealand",
    region: "Asia-Pacific",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Nov 22, 2001",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for civil, educational, and corporate submissions.",
    countryGuidePath: "/countries/new-zealand-attestation",
  },
  {
    name: "China (Mainland)",
    region: "Asia-Pacific",
    status: "hague-special-note",
    pathwayLabel: "MEA Normal + Chinese Embassy (Art. 12 Objection)",
    effectiveNote: "India Art. 12 Objection — NOT in force with India",
    practicalIndiaRule:
      "Although Mainland China acceded to the Hague Convention on Nov 7, 2023, the Republic of India lodged an official HCCH Article 12 objection on Sep 8, 2023. Indian MEA Apostilles are NOT accepted in Mainland China—documents still require State HRD/SDM -> MEA Normal Attestation -> Chinese Embassy / CVASC legalization. (Hong Kong & Macao SAR accept Indian MEA Apostille separately.)",
    countryGuidePath: "/countries/china-attestation",
  },
  {
    name: "Hong Kong & Macao SAR",
    region: "Asia-Pacific",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Convention applies via China",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without consular legalization.",
  },
  {
    name: "Singapore",
    region: "Asia-Pacific",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Sep 16, 2021",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for MOM work passes, corporate filings, and civil documents.",
  },
  {
    name: "Japan",
    region: "Asia-Pacific",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jul 27, 1970",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for COE, work, dependent, and corporate filings.",
    countryGuidePath: "/countries/japan-attestation",
  },
  {
    name: "South Korea",
    region: "Asia-Pacific",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jul 14, 2007",
    practicalIndiaRule:
      "Indian MEA Apostille required for E-2/E-7 work visas, university admissions, and PCC.",
  },
  {
    name: "Indonesia",
    region: "Asia-Pacific",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jun 4, 2022",
    practicalIndiaRule:
      "Indian MEA Apostille replaces Indonesian Embassy legalization for public and commercial documents.",
  },
  {
    name: "Philippines",
    region: "Asia-Pacific",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since May 14, 2019",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for study, marriage, and corporate documents.",
  },
  {
    name: "Kazakhstan",
    region: "Asia-Pacific",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 30, 2001",
    practicalIndiaRule:
      "Indian MEA Apostille accepted for study, medical degrees, and business filings.",
  },
  {
    name: "Uzbekistan",
    region: "Asia-Pacific",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Apr 15, 2012",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without consular legalization.",
  },
  {
    name: "Bangladesh",
    region: "Asia-Pacific",
    status: "hague-special-note",
    pathwayLabel: "Hague Member (New — Check Receiving Office)",
    effectiveNote: "Hague Member since Mar 30, 2025",
    practicalIndiaRule:
      "Bangladesh officially entered the Hague Convention on March 30, 2025. Verify with the receiving department whether MEA Apostille is directly accepted or if a specific bilateral check applies.",
  },
  {
    name: "Malaysia",
    region: "Asia-Pacific",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + MOFA Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State HRD/Home Dept or SDM -> MEA Normal Attestation -> Malaysian High Commission in New Delhi / Consulate.",
  },
  {
    name: "Vietnam",
    region: "Asia-Pacific",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Sep 11, 2026",
    practicalIndiaRule:
      "Vietnam officially entered the Hague Apostille Convention on September 11, 2026 (Decree 293/2026/ND-CP), with no objection from India. Indian MEA QR Apostille is accepted for standard public documents without Vietnamese Embassy legalization.",
  },
  {
    name: "Thailand",
    region: "Asia-Pacific",
    status: "embassy-mofa",
    pathwayLabel: "Embassy + MOFA (Until Feb 28, 2027)",
    effectiveNote: "Non-Hague until Feb 28, 2027 (HCCH Accession Jun 30, 2026)",
    practicalIndiaRule:
      "Until Thailand's Hague Apostille accession enters into force on February 28, 2027, documents require State/SDM -> MEA Normal Attestation -> Royal Thai Embassy in New Delhi (MEA Apostille applies from Feb 28, 2027 onward).",
  },
  {
    name: "Taiwan",
    region: "Asia-Pacific",
    status: "embassy-mofa",
    pathwayLabel: "TECC Legalization",
    effectiveNote: "Non-Hague Territory",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Taipei Economic and Cultural Center (TECC) in India.",
  },
  {
    name: "Sri Lanka",
    region: "Asia-Pacific",
    status: "embassy-mofa",
    pathwayLabel: "High Commission Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> High Commission of Sri Lanka in New Delhi.",
  },
  {
    name: "Nepal",
    region: "Asia-Pacific",
    status: "embassy-mofa",
    pathwayLabel: "Embassy Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Where legalization is specifically demanded, requires MEA Normal Attestation -> Embassy of Nepal in New Delhi.",
  },
  {
    name: "Maldives",
    region: "Asia-Pacific",
    status: "embassy-mofa",
    pathwayLabel: "High Commission Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> High Commission of Maldives in New Delhi.",
  },
  {
    name: "Brunei",
    region: "Asia-Pacific",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Dec 3, 1987",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without consular legalization.",
  },

  // Africa
  {
    name: "South Africa",
    region: "Africa",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Apr 30, 1995",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for work, study, and family visas.",
  },
  {
    name: "Mauritius",
    region: "Africa",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Mar 12, 1968",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for corporate, residency, and civil documents.",
  },
  {
    name: "Morocco",
    region: "Africa",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Aug 14, 2016",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without Moroccan Embassy stamping.",
  },
  {
    name: "Tunisia",
    region: "Africa",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Mar 30, 2018",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without embassy legalization.",
  },
  {
    name: "Rwanda",
    region: "Africa",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jun 5, 2024",
    practicalIndiaRule:
      "Rwanda joined the Hague Convention on June 5, 2024; Indian MEA Apostille applies for standard public documents.",
  },
  {
    name: "Seychelles",
    region: "Africa",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Mar 31, 1979",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly for offshore, work, and civil filings.",
  },
  {
    name: "Botswana",
    region: "Africa",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Sep 30, 1966",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without embassy legalization.",
  },
  {
    name: "Namibia",
    region: "Africa",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jan 30, 2001",
    practicalIndiaRule:
      "Indian MEA Apostille accepted directly without consular legalization.",
  },
  {
    name: "Nigeria",
    region: "Africa",
    status: "embassy-mofa",
    pathwayLabel: "High Commission Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Nigerian High Commission in New Delhi.",
  },
  {
    name: "Kenya",
    region: "Africa",
    status: "embassy-mofa",
    pathwayLabel: "High Commission Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Kenya High Commission in New Delhi.",
  },
  {
    name: "Ghana",
    region: "Africa",
    status: "embassy-mofa",
    pathwayLabel: "High Commission Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Ghana High Commission in New Delhi.",
  },
  {
    name: "Ethiopia",
    region: "Africa",
    status: "embassy-mofa",
    pathwayLabel: "Embassy Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Embassy of Ethiopia in New Delhi.",
  },
  {
    name: "Tanzania",
    region: "Africa",
    status: "embassy-mofa",
    pathwayLabel: "High Commission Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Tanzania High Commission in New Delhi.",
  },
  {
    name: "Uganda",
    region: "Africa",
    status: "embassy-mofa",
    pathwayLabel: "High Commission Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Uganda High Commission in New Delhi.",
  },
  {
    name: "Angola",
    region: "Africa",
    status: "embassy-mofa",
    pathwayLabel: "Embassy Legalization",
    effectiveNote: "Non-Hague Country",
    practicalIndiaRule:
      "Requires State/SDM -> MEA Normal Attestation -> Embassy of Angola in New Delhi (commonly required for oil/gas & work visas).",
  },
  {
    name: "Algeria",
    region: "Africa",
    status: "hague-apostille",
    pathwayLabel: "MEA Apostille",
    effectiveNote: "Hague Member since Jul 9, 2026",
    practicalIndiaRule:
      "Algeria entered the 1961 Hague Apostille Convention on July 9, 2026 (deposited Nov 5, 2025) with no objection from India. Indian MEA QR Apostille replaces routine Algerian Embassy legalization for covered public documents.",
    countryGuidePath: "/countries/algeria-attestation",
  },
];

export const HAGUE_COUNTRIES_FAQS: ReadonlyArray<{
  question: string;
  answer: string;
}> = [
  {
    question:
      "How do I know if my destination country needs an MEA Apostille or Embassy Attestation?",
    answer:
      "If your destination country is a contracting party to the 1961 Hague Apostille Convention mutually in force with India (such as the USA, UK, Canada, Italy, France, Netherlands, Australia, Oman, Bahrain, Singapore, or Vietnam since September 11, 2026), an Indian Ministry of External Affairs (MEA) QR Apostille sticker is sufficient. If the country is NOT a Hague member (such as the UAE, Qatar, Kuwait, Malaysia, Egypt, or Thailand) — or has a bilateral HCCH Article 12 objection with India (Mainland China and Germany) — your document requires MEA Normal Attestation + Embassy/MOFA legalization or special bilateral verification.",
  },
  {
    question:
      "Do Canada, Vietnam, and Mainland China accept Indian MEA Apostille?",
    answer:
      "Canada (effective January 11, 2024) and Vietnam (effective September 11, 2026) both accept Indian MEA Apostille stickers for covered public documents. However, while Mainland China joined the Hague Convention on November 7, 2023, India formally lodged an HCCH Article 12 objection on September 8, 2023—so Indian MEA Apostilles are NOT valid in Mainland China and still require MEA Normal Attestation plus Chinese Embassy / CVASC legalization (Hong Kong & Macao SAR accept Indian Apostille separately).",
  },
  {
    question:
      "Is Saudi Arabia a Hague Apostille country or does it still require Embassy / Mosadaqa attestation?",
    answer:
      "Although Saudi Arabia joined the 1961 Hague Apostille Convention on December 7, 2022 (with no HCCH Article 12 objection from India), in practice Saudi employment/family visa filings, Saudi Cultural Attaché (Mosadaqa / QVP), Tasheer, and Royal Saudi Embassy New Delhi still strictly require full Embassy Legalization (State HRD/Home Dept/Chamber -> MEA Normal Attestation -> Saudi Cultural Attaché / Mosadaqa for degrees -> Royal Saudi Embassy New Delhi -> Saudi MOFA). Always verify written sponsor requirements before skipping Embassy stamping.",
  },
  {
    question:
      "Are UAE, Qatar, and Kuwait members of the Hague Apostille Convention?",
    answer:
      "No. The United Arab Emirates (UAE), Qatar, and Kuwait are NOT members of the Hague Apostille Convention. Indian MEA Apostille stickers are rejected by their embassies and ministries; documents for UAE, Qatar, and Kuwait require State HRD/Home Dept (or eligible Delhi SDM) -> MEA Normal Attestation -> Destination Embassy Attestation -> Gulf MOFA Attestation.",
  },
  {
    question:
      "Is an Indian MEA Apostille valid forever, or does it expire?",
    answer:
      "An Indian MEA Apostille sticker itself does not carry a printed expiry date. However, the underlying document (especially Police Clearance Certificates, Single Status Certificates, or Medical Certificates) is typically treated as valid for only 3 to 6 months by foreign embassies and immigration authorities.",
  },
];
