export type IndiaRegion =
  | "North India"
  | "West India"
  | "South India"
  | "East & Central India";

export interface StateRacEntry {
  id: string;
  stateName: string;
  region: IndiaRegion;
  deskCity: string;
  hrdAuthority: string;
  homeDeptRacAuthority: string;
  typicalHrdTimeline: string;
  sdmAlternativeNote: string;
  keyPrerequisites: string[];
  practicalDeskNote: string;
  locationSlug?: string;
}

export const STATE_RAC_DIRECTORY: StateRacEntry[] = [
  {
    id: "delhi",
    stateName: "Delhi (NCT)",
    region: "North India",
    deskCity: "New Delhi",
    hrdAuthority:
      "Directorate of Higher Education (DHE), Govt. of NCT of Delhi, Civil Lines",
    homeDeptRacAuthority:
      "Home Department / Sub-Divisional Magistrate (SDM), Govt. of NCT of Delhi",
    typicalHrdTimeline: "7–15 working days (University verification dependent)",
    sdmAlternativeNote:
      "Delhi SDM + MEA Apostille/Attestation is completed in 2–4 working days and accepted by most Hague and Embassy destinations unless State HRD is specifically requested.",
    keyPrerequisites: [
      "Original Degree / Certificate + all semester marksheets (for HRD)",
      "Self-attested Passport copy (front & back)",
      "University online verification fee receipt (DU, IPU, JNU, Jamia, IGNOU)",
    ],
    practicalDeskNote:
      "Delhi universities like DU, JNU, and Jamia often require online verification acknowledgement before Directorate of Higher Education signs off.",
    locationSlug: "/locations/delhi",
  },
  {
    id: "maharashtra",
    stateName: "Maharashtra",
    region: "West India",
    deskCity: "Mumbai (Mantralaya)",
    hrdAuthority:
      "Higher & Technical Education Department, Mantralaya, Mumbai",
    homeDeptRacAuthority:
      "Home Department (GAD / RAC), Mantralaya, Mumbai",
    typicalHrdTimeline: "15–30 working days",
    sdmAlternativeNote:
      "Delhi SDM + MEA takes 2–4 working days for most Hague countries & UAE; Mantralaya HRD is strictly needed for Italy DOV/CIMEA, Saudi work/medical visas, and select universities.",
    keyPrerequisites: [
      "Original Degree + Final Year Marksheet",
      "University verification confirmation (Mumbai, Pune/SPPU, Nagpur, Kolhapur)",
      "Passport copy + local address/ID proof",
    ],
    practicalDeskNote:
      "Maharashtra Mantralaya verifies university authenticity directly with the issuing registrar; older pre-2005 degrees can take longer if manual archive lookup is required.",
    locationSlug: "/locations/maharashtra",
  },
  {
    id: "kerala",
    stateName: "Kerala",
    region: "South India",
    deskCity: "Thiruvananthapuram, Ernakulam & Kozhikode",
    hrdAuthority:
      "NORKA-Roots (Authorized State HRD Authentication Agency, Govt. of Kerala)",
    homeDeptRacAuthority:
      "Home Department (GAD), Government Secretariat, Thiruvananthapuram",
    typicalHrdTimeline: "15–30 working days (via NORKA-Roots)",
    sdmAlternativeNote:
      "NORKA-Roots HRD is widely preferred by Gulf healthcare employers (DataFlow / SCFHS / DHA) and Italian embassies; Delhi SDM + MEA works for standard Hague Apostilles.",
    keyPrerequisites: [
      "Original Degree / Nursing Certificate + Marksheets",
      "NORKA-Roots portal registration & university verification fee",
      "Passport copy + 2 passport photographs (if applicable)",
    ],
    practicalDeskNote:
      "Kerala degrees from KUHS, KTU, MG University, Calicut, and Kerala University go through NORKA-Roots regional centres before MEA filing.",
    locationSlug: "/locations/kerala",
  },
  {
    id: "karnataka",
    stateName: "Karnataka",
    region: "South India",
    deskCity: "Bengaluru",
    hrdAuthority:
      "Higher Education Department, M.S. Building / Vidhana Soudha, Bengaluru",
    homeDeptRacAuthority:
      "Home Department / RAC, M.S. Building, Bengaluru",
    typicalHrdTimeline: "15–25 working days",
    sdmAlternativeNote:
      "Karnataka RAC/HRD is mandatory for Saudi, Kuwait, and Italy academic filings; Delhi SDM + MEA is a faster 2–4 working day option for standard European Apostilles.",
    keyPrerequisites: [
      "Original Degree + Consolidated / All-Semester Marksheets",
      "VTU / Bangalore University / RGUHS verification receipt",
      "Passport copy + offer letter (for priority employer cases)",
    ],
    practicalDeskNote:
      "VTU Belagavi and RGUHS degrees require clear registrar verification records before Bengaluru Secretariat stamping.",
    locationSlug: "/locations/karnataka",
  },
  {
    id: "tamil-nadu",
    stateName: "Tamil Nadu",
    region: "South India",
    deskCity: "Chennai",
    hrdAuthority:
      "Higher Education Department / Secretariat RAC, Fort St. George, Chennai",
    homeDeptRacAuthority:
      "Public Department (Foreigners / RAC), Secretariat, Chennai",
    typicalHrdTimeline: "15–30 working days",
    sdmAlternativeNote:
      "Tamil Nadu Secretariat HRD is required for Saudi Cultural Attaché, Kuwait Embassy, and strict Italian/Austrian universities; Delhi SDM + MEA is widely accepted for Hague Apostille.",
    keyPrerequisites: [
      "Original Degree + Provisional / Consolidated Marksheet",
      "Anna University / Madras University / Bharathiar verification slip",
      "Passport copy + authorization letter",
    ],
    practicalDeskNote:
      "Anna University and SRM/VIT private university graduates must ensure university genuineness verification is cleared first to avoid Secretariat return.",
    locationSlug: "/locations/tamil-nadu",
  },
  {
    id: "telangana",
    stateName: "Telangana",
    region: "South India",
    deskCity: "Hyderabad",
    hrdAuthority:
      "Higher Education Department / GAD Secretariat, Hyderabad",
    homeDeptRacAuthority:
      "General Administration Department (GAD / RAC), Hyderabad",
    typicalHrdTimeline: "12–25 working days",
    sdmAlternativeNote:
      "JNTU Hyderabad and Osmania University graduates going for Saudi/Qatar work visas often need Telangana HRD; Delhi SDM + MEA covers standard Hague Apostille in 2–4 working days.",
    keyPrerequisites: [
      "Original Degree + Consolidated Marks Memo (CMM)",
      "University genuineness verification (JNTUH / OU)",
      "Self-attested Passport copy",
    ],
    practicalDeskNote:
      "Confirm whether your pre-2014 degree falls under Telangana (Hyderabad) or Andhra Pradesh jurisdiction before filing State HRD.",
    locationSlug: "/locations/telangana",
  },
  {
    id: "andhra-pradesh",
    stateName: "Andhra Pradesh",
    region: "South India",
    deskCity: "Velagapudi / Amaravati",
    hrdAuthority:
      "Higher Education Department, AP Secretariat, Velagapudi",
    homeDeptRacAuthority:
      "General Administration Department (GAD / RAC), AP Secretariat",
    typicalHrdTimeline: "15–30 working days",
    sdmAlternativeNote:
      "Required for Saudi/Kuwait embassies and Italian DOV; Delhi SDM + MEA is accepted for most other Hague Apostille destinations.",
    keyPrerequisites: [
      "Original Degree + All Marksheets / CMM",
      "Andhra University / JNTUK / JNTUA verification confirmation",
      "Passport front & back copy",
    ],
    practicalDeskNote:
      "University verification speed varies across Andhra University, JNTUK, and SVU; share a scan first so we verify whether HRD is strictly required for your visa.",
    locationSlug: "/locations/andhra-pradesh",
  },
  {
    id: "gujarat",
    stateName: "Gujarat",
    region: "West India",
    deskCity: "Gandhinagar",
    hrdAuthority:
      "Education Department (HRD / RAC), New Sachivalaya, Gandhinagar",
    homeDeptRacAuthority:
      "General Administration Department (NRI / Home RAC), Gandhinagar",
    typicalHrdTimeline: "10–20 working days",
    sdmAlternativeNote:
      "Gujarat Sachivalaya authentication is well-structured for GTU and Gujarat University degrees; Delhi SDM + MEA remains available in 2–4 working days where HRD is not mandated.",
    keyPrerequisites: [
      "Original Degree / Birth / Marriage Certificate",
      "University verification letter (GTU, Gujarat Univ, MSU Baroda)",
      "Passport copy + local address proof",
    ],
    practicalDeskNote:
      "Older Gujarati-script birth or marriage certificates should be re-issued in bilingual English format or accompanied by a certified English translation before MEA.",
    locationSlug: "/locations/gujarat",
  },
  {
    id: "punjab",
    stateName: "Punjab",
    region: "North India",
    deskCity: "Chandigarh",
    hrdAuthority:
      "Department of Higher Education / NRI Affairs RAC, Punjab Civil Secretariat, Chandigarh",
    homeDeptRacAuthority:
      "Home / NRI Affairs Department (RAC), Chandigarh",
    typicalHrdTimeline: "15–25 working days",
    sdmAlternativeNote:
      "Punjab RAC is frequently used for Canada/Australia/Europe civil records and PTU/GNDU/LPU HRD; Delhi SDM + MEA is faster for urgent Apostille cases when State HRD is not explicitly demanded.",
    keyPrerequisites: [
      "Original Degree / Birth / Marriage Certificate + Marksheets",
      "Issuing university verification (PTU, PU, GNDU, LPU, Punjabi Univ)",
      "Self-attested Passport copy",
    ],
    practicalDeskNote:
      "Punjab NRI Department / Home RAC strictly checks registrar seals on older hand-written birth and marriage certificates; digital Sewa Kendra CRS extracts process much faster.",
    locationSlug: "/locations/punjab",
  },
  {
    id: "haryana",
    stateName: "Haryana",
    region: "North India",
    deskCity: "Chandigarh",
    hrdAuthority:
      "Directorate of Higher Education, Haryana, Panchkula / Chandigarh Secretariat",
    homeDeptRacAuthority:
      "Home Department (RAC), Haryana Civil Secretariat, Chandigarh",
    typicalHrdTimeline: "15–30 working days",
    sdmAlternativeNote:
      "Delhi SDM + MEA (2–4 working days) is accepted for most Hague and UAE destinations; Haryana HRD is needed for Saudi work visas and select European academic filings.",
    keyPrerequisites: [
      "Original Degree + Final Marksheet",
      "MDU Rohtak / Kurukshetra University verification record",
      "Passport copy + authorization letter",
    ],
    practicalDeskNote:
      "MDU Rohtak and Kurukshetra University degrees require physical or online registrar verification before Haryana HRD counter endorsement.",
    locationSlug: "/locations/haryana",
  },
  {
    id: "uttar-pradesh",
    stateName: "Uttar Pradesh",
    region: "North India",
    deskCity: "Lucknow",
    hrdAuthority:
      "Higher Education Department / Secretariat RAC, Bapu Bhawan, Lucknow",
    homeDeptRacAuthority:
      "Home Department / GAD (RAC), Uttar Pradesh Secretariat, Lucknow",
    typicalHrdTimeline: "20–40 working days",
    sdmAlternativeNote:
      "Because UP university verification (AKTU, CCSU, Kanpur, Lucknow Univ) takes longer, most Hague Apostille and UAE applicants use Delhi SDM + MEA (2–4 working days) unless UP HRD is strictly demanded.",
    keyPrerequisites: [
      "Original Degree + All-Year Marksheets",
      "University verification dispatch from AKTU / CCSU / State University",
      "Passport copy + 10th/12th copy (if requested by university)",
    ],
    practicalDeskNote:
      "Central universities in UP (AMU, BHU, Allahabad University) follow distinct verification channels compared to UP state universities like AKTU and CCSU.",
    locationSlug: "/locations/uttar-pradesh",
  },
  {
    id: "rajasthan",
    stateName: "Rajasthan",
    region: "North India",
    deskCity: "Jaipur",
    hrdAuthority:
      "Higher Education Department (HRD / RAC), Government Secretariat, Jaipur",
    homeDeptRacAuthority:
      "Home Department (RAC), Government Secretariat, Jaipur",
    typicalHrdTimeline: "15–30 working days",
    sdmAlternativeNote:
      "Rajasthan HRD is required for Saudi Cultural Attaché and strict EU university cases; Delhi SDM + MEA handles standard Hague Apostille in 2–4 working days.",
    keyPrerequisites: [
      "Original Degree + Marksheets",
      "University verification confirmation (RTU, RU Jaipur, Manipal Jaipur)",
      "Self-attested Passport copy",
    ],
    practicalDeskNote:
      "Verify that private university degrees from Rajasthan are UGC-approved and recognized by the issuing department before applying for State HRD.",
    locationSlug: "/locations/rajasthan",
  },
  {
    id: "west-bengal",
    stateName: "West Bengal",
    region: "East & Central India",
    deskCity: "Kolkata",
    hrdAuthority:
      "Department of Higher Education, Bikash Bhavan, Salt Lake, Kolkata",
    homeDeptRacAuthority:
      "Home & Hill Affairs Department (RAC), Nabanna / Writers' Buildings, Kolkata",
    typicalHrdTimeline: "15–30 working days",
    sdmAlternativeNote:
      "Bikash Bhavan HRD is mandatory for Saudi work visas and Italian DOV; Delhi SDM + MEA is widely accepted for Hague Apostilles and UAE employment visas.",
    keyPrerequisites: [
      "Original Degree + Marksheets (MAKAUT / Calcutta Univ / Jadavpur Univ)",
      "University verification slip or sealed verification report",
      "Passport copy + signed authorization letter",
    ],
    practicalDeskNote:
      "MAKAUT (formerly WBUT) and Calcutta University graduates should keep all semester grade cards ready alongside the final degree certificate.",
    locationSlug: "/locations/west-bengal",
  },
  {
    id: "bihar",
    stateName: "Bihar",
    region: "East & Central India",
    deskCity: "Patna",
    hrdAuthority:
      "Education Department (Higher Education / HRD), Vikas Bhawan, Patna",
    homeDeptRacAuthority:
      "Home Department (Special Branch / RAC), Sardar Patel Bhawan, Patna",
    typicalHrdTimeline: "20–45 working days",
    sdmAlternativeNote:
      "Bihar university verification is often manual and time-consuming; confirm with our Delhi desk whether Delhi SDM + MEA satisfies your destination before starting Bihar HRD.",
    keyPrerequisites: [
      "Original Degree + Final Marksheet + Registration Slip",
      "University verification letter (Patna Univ, Magadh, BEU/AKU, LNMU)",
      "Passport copy",
    ],
    practicalDeskNote:
      "Older Bihar university certificates should be checked for exact name and father's name consistency against your passport prior to filing.",
    locationSlug: "/locations/bihar",
  },
  {
    id: "madhya-pradesh",
    stateName: "Madhya Pradesh",
    region: "East & Central India",
    deskCity: "Bhopal",
    hrdAuthority:
      "Department of Higher Education, Vallabh Bhavan (Mantralaya), Bhopal",
    homeDeptRacAuthority:
      "Home Department (RAC), Vallabh Bhavan, Bhopal",
    typicalHrdTimeline: "15–30 working days",
    sdmAlternativeNote:
      "MP HRD is required for Saudi work visas and Italian academic verification; Delhi SDM + MEA works smoothly for standard Hague Apostille and UAE routes.",
    keyPrerequisites: [
      "Original Degree + Consolidated Marksheet (RGPV, DAVV, Barkatullah)",
      "University verification confirmation",
      "Passport front & back copy",
    ],
    practicalDeskNote:
      "RGPV Bhopal engineering degrees support streamlined verification when accompanied by enrollment number and final marksheet.",
    locationSlug: "/locations/madhya-pradesh",
  },
  {
    id: "odisha",
    stateName: "Odisha",
    region: "East & Central India",
    deskCity: "Bhubaneswar",
    hrdAuthority:
      "Higher Education Department / Home RAC, Lok Seva Bhavan / Kharavel Bhavan, Bhubaneswar",
    homeDeptRacAuthority:
      "Home Department (RAC), Lok Seva Bhavan, Bhubaneswar",
    typicalHrdTimeline: "15–30 working days",
    sdmAlternativeNote:
      "BPUT, Utkal University, and KIIT/SOA graduates use Odisha HRD when specifically requested by Saudi/Kuwait/Italy; Delhi SDM + MEA handles standard Apostille faster.",
    keyPrerequisites: [
      "Original Degree + Marksheets",
      "University verification confirmation",
      "Passport copy + authorization letter",
    ],
    practicalDeskNote:
      "Ensure the university registrar's signature and official seal are clear and un-laminated on the reverse before dispatch.",
    locationSlug: "/locations/odisha",
  },
  {
    id: "goa",
    stateName: "Goa",
    region: "West India",
    deskCity: "Porvorim (Panaji)",
    hrdAuthority:
      "Directorate of Higher Education / Under Secretary Home (RAC), Secretariat, Porvorim",
    homeDeptRacAuthority:
      "Home Department (Foreigners & Citizenship / RAC), Secretariat, Porvorim",
    typicalHrdTimeline: "5–12 working days",
    sdmAlternativeNote:
      "Goa Home RAC is especially important for Portuguese citizenship / civil registration (Birth, Marriage, PCC); Delhi SDM + MEA is also available for general Hague filings.",
    keyPrerequisites: [
      "Original Civil Registrar Birth/Marriage Certificate or Goa University Degree",
      "Passport copy + valid ID proof",
      "Collector / Under Secretary endorsement where applicable",
    ],
    practicalDeskNote:
      "Goa civil records destined for Portugal (Conservatória dos Registos Centrais) must have clear civil registrar signatures before MEA Apostille.",
    locationSlug: "/locations/goa",
  },
  {
    id: "uttarakhand",
    stateName: "Uttarakhand",
    region: "North India",
    deskCity: "Dehradun",
    hrdAuthority:
      "Higher Education Department / Secretariat RAC, Subhash Road, Dehradun",
    homeDeptRacAuthority:
      "Home Department (RAC), Uttarakhand Secretariat, Dehradun",
    typicalHrdTimeline: "15–25 working days",
    sdmAlternativeNote:
      "Delhi SDM + MEA takes 2–4 working days for most Hague Apostille destinations; Uttarakhand HRD is used when Gulf or European authorities mandate state-level HRD.",
    keyPrerequisites: [
      "Original Degree + Final Marksheet (UTU, HNBGU, Graphic Era, UPES)",
      "University verification confirmation",
      "Self-attested Passport copy",
    ],
    practicalDeskNote:
      "Deemed and private universities in Dehradun require direct registrar authentication prior to Secretariat counter sign-off.",
    locationSlug: "/locations/uttarakhand",
  },
  {
    id: "himachal-pradesh",
    stateName: "Himachal Pradesh",
    region: "North India",
    deskCity: "Shimla",
    hrdAuthority:
      "Department of Higher Education, HP Secretariat, Shimla",
    homeDeptRacAuthority:
      "Home Department (RAC), HP Secretariat, Shimla",
    typicalHrdTimeline: "15–30 working days",
    sdmAlternativeNote:
      "Delhi SDM + MEA covers most Hague Apostille needs in 2–4 working days; Shimla HRD is used for Saudi/Italy HRD-mandatory filings.",
    keyPrerequisites: [
      "Original Degree + Marksheets (HPU Shimla, HPTU, NIT Hamirpur)",
      "University verification proof",
      "Passport copy",
    ],
    practicalDeskNote:
      "Confirm UGC/AICTE recognition and original convocation degree issuance before initiating Himachal HRD.",
    locationSlug: "/locations/himachal-pradesh",
  },
  {
    id: "jharkhand",
    stateName: "Jharkhand",
    region: "East & Central India",
    deskCity: "Ranchi",
    hrdAuthority:
      "Department of Higher & Technical Education, Nepal House / Project Bhawan, Ranchi",
    homeDeptRacAuthority:
      "Home, Prison & Disaster Management Department (RAC), Ranchi",
    typicalHrdTimeline: "20–35 working days",
    sdmAlternativeNote:
      "Delhi SDM + MEA (2–4 working days) is widely used for Hague and UAE documents unless State HRD is specifically required by your embassy or employer.",
    keyPrerequisites: [
      "Original Degree + Final Year Marksheet (Ranchi Univ, BIT Mesra, VBU)",
      "University verification confirmation",
      "Passport front & back copy",
    ],
    practicalDeskNote:
      "Keep registration and passing year records handy for smooth verification with Jharkhand state universities.",
    locationSlug: "/locations/jharkhand",
  },
  {
    id: "assam",
    stateName: "Assam",
    region: "East & Central India",
    deskCity: "Dispur (Guwahati)",
    hrdAuthority:
      "Higher Education Department, Assam Secretariat (Janata Bhawan), Dispur",
    homeDeptRacAuthority:
      "Home & Political Department (RAC), Dispur, Guwahati",
    typicalHrdTimeline: "15–30 working days",
    sdmAlternativeNote:
      "Assam Secretariat HRD is required for Saudi/Kuwait work visas and Italy DOV; Delhi SDM + MEA handles standard Hague Apostilles faster.",
    keyPrerequisites: [
      "Original Degree + Marksheets (Gauhati Univ, Dibrugarh Univ, Tezpur Univ)",
      "University verification confirmation",
      "Passport copy",
    ],
    practicalDeskNote:
      "Ensure the degree carries the official registrar seal and matches passport spelling before couriering to New Delhi.",
    locationSlug: "/locations/assam",
  },
  {
    id: "chandigarh",
    stateName: "Chandigarh (UT)",
    region: "North India",
    deskCity: "Chandigarh",
    hrdAuthority:
      "Education Department / Home RAC, UT Secretariat, Sector 9, Chandigarh",
    homeDeptRacAuthority:
      "Home Department (RAC), UT Secretariat, Sector 9, Chandigarh",
    typicalHrdTimeline: "10–20 working days",
    sdmAlternativeNote:
      "UT Chandigarh RAC handles Panjab University & Chandigarh civil certificates cleanly; Delhi SDM + MEA is also accepted for most Hague Apostille destinations.",
    keyPrerequisites: [
      "Original Certificate / Degree + Marksheets",
      "Panjab University / UT Registrar verification",
      "Self-attested Passport copy",
    ],
    practicalDeskNote:
      "Panjab University graduates should verify whether their affiliated college falls under Chandigarh UT or Punjab State jurisdiction.",
    locationSlug: "/locations/chandigarh",
  },
];

export const STATE_RAC_DIRECTORY_FAQS = [
  {
    question: "What is a Regional Authentication Centre (RAC) in India?",
    answer:
      "A Regional Authentication Centre (RAC) is the designated State or Union Territory government department—typically the State Higher Education (HRD) Department for educational degrees and the State Home Department / General Administration Department (GAD) for personal certificates—responsible for pre-authenticating Indian documents before the Ministry of External Affairs (MEA) applies an Apostille or Normal Attestation stamp.",
  },
  {
    question: "Is State HRD mandatory for every MEA Apostille, or can Delhi SDM be used?",
    answer:
      "State HRD is not mandatory for every country. For most Hague Apostille countries (such as USA, UK, France, Spain, Netherlands, Australia, and Portugal) and many UAE corporate employment cases, Notary + Delhi SDM + MEA Apostille/Attestation is accepted and completes in 2–4 working days. However, State HRD IS strictly required for specific authorities such as Qatar Embassy educational degrees (along with University Bonafide Letter + Final Marksheet), Saudi Arabia Cultural Attaché / Mosadaqa, Kuwait Embassy degrees, UAE MOE Equivalency / Golden Visa, Italy DOV/CIMEA academic filings, and select Austrian or Gulf healthcare employers.",
  },
  {
    question: "Can I submit my degree directly to MEA New Delhi without State HRD or SDM?",
    answer:
      "No. The Ministry of External Affairs (MEA) never attests or apostilles raw Indian certificates directly. Every document must first be pre-authenticated by either the issuing State HRD / Home Department (RAC), Delhi SDM (where accepted), Chamber of Commerce (for commercial documents), or verified digitally via e-Sanad.",
  },
  {
    question: "Why does State HRD take 15 to 40 working days compared to Delhi SDM?",
    answer:
      "State HRD departments send your degree details back to your university's Examination Controller or Registrar for genuineness verification before affixing the HRD seal. Processing speed therefore depends on your university's internal archive and verification turnaround, excluding government gazetted holidays.",
  },
  {
    question: "Do I have to travel to my home state capital for State HRD or RAC attestation?",
    answer:
      "In most cases, no. Fatima Global Attestation coordinates state-level HRD/RAC verification and central MEA/Embassy legalization from our Mayur Vihar Phase 1, New Delhi desk using authorized filing procedures and insured courier logistics. Some specific universities occasionally request direct student portal confirmation or fee payment, which we guide you through step by step.",
  },
  {
    question: "What if my university is listed on e-Sanad / DigiLocker?",
    answer:
      "If your board or university (such as CBSE or digitally integrated institutions) is live on the MEA e-Sanad portal (esanad.nic.in) and your destination accepts electronic verification, contactless digital pre-verification may be possible. Always verify your receiving embassy or employer's acceptance rules first—many embassies still require physical original certificates with the MEA sticker.",
  },
];
