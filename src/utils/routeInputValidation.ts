/**
 * FATIMA GLOBAL ATTESTATION — Strict Input Validation & Autocomplete Registry
 *
 * Prevents gibberish (e.g., "LIIIIIIII", "asdfgh", "12345", "@@##") from generating
 * false attestation/apostille routes in both the Degree Route Checker and the
 * Homepage / State Document Route Finder.
 *
 * - Validates Custom University / State inputs (min 4 letters, letters & spaces only,
 *   anti-gibberish linguistic checks, plus 130+ Indian Universities/States/Boards Combobox).
 * - Validates Custom Destination Country inputs strictly against our verified
 *   `countryMasterProfiles` / `COUNTRY_DIRECTORY` + global HCCH country registry.
 */

import {
  INITIAL_KNOWLEDGE_RECORDS,
  type DocumentCategory,
} from "../data/knowledgeBase";
import { getCountryMasterProfile } from "../data/countryMasterProfiles";
import {
  getAllRouteFinderCountryOptions,
  resolveDestinationRoute,
  type ResolvedRouteMatch,
  type RouteFinderCountryOption,
} from "./routeFinderResolver";
import {
  BLOCKED_DESTINATION_MESSAGE,
  isBlockedDestinationQuery,
} from "./countryRestrictions";
import { scoreCountryFuzzyMatch } from "./fuzzyCountrySearch";

export interface UniversitySuggestionItem {
  label: string;
  stateKey: string;
  category: "State / UT" | "Central Board" | "University / Institute";
  keywords: string[];
}

export const INDIAN_UNIVERSITY_AND_STATE_SUGGESTIONS: UniversitySuggestionItem[] = [
  // All 36 Indian States & UTs
  { label: "Delhi NCR", stateKey: "Delhi NCR", category: "State / UT", keywords: ["delhi", "new delhi", "ncr"] },
  { label: "Maharashtra", stateKey: "Maharashtra", category: "State / UT", keywords: ["maharashtra", "mumbai", "pune", "nagpur"] },
  { label: "Karnataka", stateKey: "Karnataka", category: "State / UT", keywords: ["karnataka", "bengaluru", "bangalore", "mysore", "manipal"] },
  { label: "Tamil Nadu", stateKey: "Tamil Nadu", category: "State / UT", keywords: ["tamil nadu", "tamilnadu", "chennai", "madras", "coimbatore"] },
  { label: "Telangana", stateKey: "Telangana", category: "State / UT", keywords: ["telangana", "hyderabad", "warangal"] },
  { label: "Andhra Pradesh", stateKey: "Andhra Pradesh", category: "State / UT", keywords: ["andhra pradesh", "andhra", "visakhapatnam", "vijayawada", "tirupati"] },
  { label: "Kerala", stateKey: "Kerala", category: "State / UT", keywords: ["kerala", "kochi", "trivandrum", "calicut", "kozhikode", "thrissur"] },
  { label: "Uttar Pradesh", stateKey: "Uttar Pradesh", category: "State / UT", keywords: ["uttar pradesh", "up", "lucknow", "noida", "varanasi", "kanpur", "aligarh", "meerut"] },
  { label: "Bihar", stateKey: "Bihar", category: "State / UT", keywords: ["bihar", "patna", "gaya", "muzaffarpur", "darbhanga"] },
  { label: "Punjab", stateKey: "Punjab", category: "State / UT", keywords: ["punjab", "jalandhar", "amritsar", "patiala", "ludhiana", "mohali"] },
  { label: "Haryana", stateKey: "Haryana", category: "State / UT", keywords: ["haryana", "rohtak", "kurukshetra", "hisar", "gurugram", "gurgaon", "faridabad"] },
  { label: "Gujarat", stateKey: "Gujarat", category: "State / UT", keywords: ["gujarat", "ahmedabad", "surat", "vadodara", "baroda", "gandhinagar", "rajkot"] },
  { label: "Rajasthan", stateKey: "Rajasthan", category: "State / UT", keywords: ["rajasthan", "jaipur", "kota", "jodhpur", "udaipur", "ajmer", "pilani"] },
  { label: "West Bengal", stateKey: "West Bengal", category: "State / UT", keywords: ["west bengal", "kolkata", "calcutta", "howrah", "burdwan"] },
  { label: "Madhya Pradesh", stateKey: "Madhya Pradesh", category: "State / UT", keywords: ["madhya pradesh", "mp", "bhopal", "indore", "gwalior", "jabalpur"] },
  { label: "Odisha", stateKey: "Odisha", category: "State / UT", keywords: ["odisha", "orissa", "bhubaneswar", "cuttack", "rourkela"] },
  { label: "Assam", stateKey: "Assam", category: "State / UT", keywords: ["assam", "guwahati", "gauhati", "dibrugarh", "tezpur"] },
  { label: "Jharkhand", stateKey: "Jharkhand", category: "State / UT", keywords: ["jharkhand", "ranchi", "jamshedpur", "dhanbad"] },
  { label: "Chhattisgarh", stateKey: "Chhattisgarh", category: "State / UT", keywords: ["chhattisgarh", "raipur", "bhilai", "bilaspur"] },
  { label: "Uttarakhand", stateKey: "Uttarakhand", category: "State / UT", keywords: ["uttarakhand", "dehradun", "roorkee", "nainital", "haridwar"] },
  { label: "Himachal Pradesh", stateKey: "Himachal Pradesh", category: "State / UT", keywords: ["himachal pradesh", "himachal", "shimla", "hamirpur", "solan"] },
  { label: "Goa", stateKey: "Goa", category: "State / UT", keywords: ["goa", "panaji", "panjim"] },
  { label: "Jammu & Kashmir", stateKey: "Jammu & Kashmir", category: "State / UT", keywords: ["jammu", "kashmir", "srinagar"] },
  { label: "Chandigarh", stateKey: "Chandigarh", category: "State / UT", keywords: ["chandigarh"] },
  { label: "Puducherry", stateKey: "Puducherry", category: "State / UT", keywords: ["puducherry", "pondicherry"] },
  { label: "Sikkim", stateKey: "Sikkim", category: "State / UT", keywords: ["sikkim", "gangtok"] },
  { label: "Tripura", stateKey: "Tripura", category: "State / UT", keywords: ["tripura", "agartala"] },
  { label: "Meghalaya", stateKey: "Meghalaya", category: "State / UT", keywords: ["meghalaya", "shillong"] },
  { label: "Manipur", stateKey: "Manipur", category: "State / UT", keywords: ["manipur", "imphal"] },
  { label: "Mizoram", stateKey: "Mizoram", category: "State / UT", keywords: ["mizoram", "aizawl"] },
  { label: "Nagaland", stateKey: "Nagaland", category: "State / UT", keywords: ["nagaland", "kohima"] },
  { label: "Arunachal Pradesh", stateKey: "Arunachal Pradesh", category: "State / UT", keywords: ["arunachal pradesh", "arunachal", "itanagar"] },
  { label: "Ladakh", stateKey: "Ladakh", category: "State / UT", keywords: ["ladakh", "leh"] },
  { label: "Andaman & Nicobar Islands", stateKey: "Andaman & Nicobar Islands", category: "State / UT", keywords: ["andaman", "nicobar", "port blair"] },
  { label: "Dadra & Nagar Haveli and Daman & Diu", stateKey: "Dadra & Nagar Haveli and Daman & Diu", category: "State / UT", keywords: ["dadra", "nagar haveli", "daman", "diu"] },
  { label: "Lakshadweep", stateKey: "Lakshadweep", category: "State / UT", keywords: ["lakshadweep", "kavaratti"] },

  // Central Boards & National Open Universities
  { label: "CBSE Board (New Delhi)", stateKey: "CBSE Board (New Delhi)", category: "Central Board", keywords: ["cbse", "central board of secondary education"] },
  { label: "ICSE / ISC (CISCE Board)", stateKey: "ICSE / ISC (CISCE Board)", category: "Central Board", keywords: ["icse", "isc", "cisce"] },
  { label: "IGNOU (Central Open University)", stateKey: "IGNOU (Central Open University)", category: "Central Board", keywords: ["ignou", "indira gandhi national open university"] },
  { label: "NIOS (National Open Schooling)", stateKey: "NIOS (National Open Schooling)", category: "Central Board", keywords: ["nios", "national institute of open schooling"] },

  // Major Dedicated Indian Universities & Institutes (for instant Combobox search)
  { label: "University of Delhi (DU)", stateKey: "Delhi NCR", category: "University / Institute", keywords: ["delhi university", "university of delhi", "du"] },
  { label: "Jawaharlal Nehru University (JNU)", stateKey: "Delhi NCR", category: "University / Institute", keywords: ["jnu", "jawaharlal nehru university"] },
  { label: "Guru Gobind Singh Indraprastha University (IPU)", stateKey: "Delhi NCR", category: "University / Institute", keywords: ["ipu", "ggsipu", "indraprastha university"] },
  { label: "Jamia Millia Islamia (JMI)", stateKey: "Delhi NCR", category: "University / Institute", keywords: ["jamia", "jamia millia islamia", "jmi"] },
  { label: "Delhi Technological University (DTU)", stateKey: "Delhi NCR", category: "University / Institute", keywords: ["dtu", "delhi technological university", "dce"] },
  { label: "Netaji Subhas University of Technology (NSUT)", stateKey: "Delhi NCR", category: "University / Institute", keywords: ["nsut", "nsit"] },
  { label: "IIT Delhi", stateKey: "Central Autonomous Institute (IIT / NIT / IIM / AIIMS)", category: "University / Institute", keywords: ["iit delhi", "indian institute of technology delhi"] },
  { label: "IIT Bombay", stateKey: "Central Autonomous Institute (IIT / NIT / IIM / AIIMS)", category: "University / Institute", keywords: ["iit bombay", "iit mumbai"] },
  { label: "IIT Madras", stateKey: "Central Autonomous Institute (IIT / NIT / IIM / AIIMS)", category: "University / Institute", keywords: ["iit madras", "iit chennai"] },
  { label: "IIT Kanpur", stateKey: "Central Autonomous Institute (IIT / NIT / IIM / AIIMS)", category: "University / Institute", keywords: ["iit kanpur"] },
  { label: "IIT Kharagpur", stateKey: "Central Autonomous Institute (IIT / NIT / IIM / AIIMS)", category: "University / Institute", keywords: ["iit kharagpur", "iit kgp"] },
  { label: "IIT Roorkee", stateKey: "Central Autonomous Institute (IIT / NIT / IIM / AIIMS)", category: "University / Institute", keywords: ["iit roorkee"] },
  { label: "IIT Guwahati", stateKey: "Central Autonomous Institute (IIT / NIT / IIM / AIIMS)", category: "University / Institute", keywords: ["iit guwahati"] },
  { label: "AIIMS New Delhi", stateKey: "Central Autonomous Institute (IIT / NIT / IIM / AIIMS)", category: "University / Institute", keywords: ["aiims", "aiims delhi", "all india institute of medical sciences"] },
  { label: "University of Mumbai", stateKey: "Maharashtra", category: "University / Institute", keywords: ["mumbai university", "university of mumbai"] },
  { label: "Savitribai Phule Pune University (SPPU)", stateKey: "Maharashtra", category: "University / Institute", keywords: ["pune university", "sppu", "savitribai phule pune university"] },
  { label: "RTM Nagpur University", stateKey: "Maharashtra", category: "University / Institute", keywords: ["nagpur university", "rtmnu"] },
  { label: "Symbiosis International University", stateKey: "Maharashtra", category: "University / Institute", keywords: ["symbiosis", "siu pune"] },
  { label: "SNDT Women's University", stateKey: "Maharashtra", category: "University / Institute", keywords: ["sndt", "sndt university"] },
  { label: "Shivaji University Kolhapur", stateKey: "Maharashtra", category: "University / Institute", keywords: ["shivaji university", "kolhapur"] },
  { label: "MSBTE (Maharashtra Technical Board)", stateKey: "Maharashtra", category: "University / Institute", keywords: ["msbte"] },
  { label: "Visvesvaraya Technological University (VTU)", stateKey: "Karnataka", category: "University / Institute", keywords: ["vtu", "visvesvaraya technological university", "belgaum", "belagavi"] },
  { label: "Bangalore University", stateKey: "Karnataka", category: "University / Institute", keywords: ["bangalore university", "bengaluru university"] },
  { label: "Manipal Academy of Higher Education (MAHE)", stateKey: "Karnataka", category: "University / Institute", keywords: ["manipal", "manipal university", "mahe"] },
  { label: "University of Mysore", stateKey: "Karnataka", category: "University / Institute", keywords: ["mysore university", "university of mysore"] },
  { label: "Christ University Bengaluru", stateKey: "Karnataka", category: "University / Institute", keywords: ["christ university"] },
  { label: "Jain University Bengaluru", stateKey: "Karnataka", category: "University / Institute", keywords: ["jain university"] },
  { label: "RGUHS Karnataka (Rajiv Gandhi Health Sciences)", stateKey: "Karnataka", category: "University / Institute", keywords: ["rguhs", "rajiv gandhi university of health sciences"] },
  { label: "Anna University Chennai", stateKey: "Tamil Nadu", category: "University / Institute", keywords: ["anna university", "anna univ"] },
  { label: "University of Madras", stateKey: "Tamil Nadu", category: "University / Institute", keywords: ["madras university", "university of madras"] },
  { label: "SRM Institute of Science and Technology", stateKey: "Tamil Nadu", category: "University / Institute", keywords: ["srm", "srm university", "srmist"] },
  { label: "Vellore Institute of Technology (VIT)", stateKey: "Tamil Nadu", category: "University / Institute", keywords: ["vit", "vit vellore", "vellore institute of technology"] },
  { label: "Bharathiar University", stateKey: "Tamil Nadu", category: "University / Institute", keywords: ["bharathiar university"] },
  { label: "Bharathidasan University", stateKey: "Tamil Nadu", category: "University / Institute", keywords: ["bharathidasan university"] },
  { label: "NIT Trichy (Tiruchirappalli)", stateKey: "Tamil Nadu", category: "University / Institute", keywords: ["nit trichy", "nitt"] },
  { label: "JNTU Hyderabad (JNTUH)", stateKey: "Telangana", category: "University / Institute", keywords: ["jntu", "jntuh", "jntu hyderabad"] },
  { label: "Osmania University", stateKey: "Telangana", category: "University / Institute", keywords: ["osmania", "osmania university"] },
  { label: "Kakatiya University", stateKey: "Telangana", category: "University / Institute", keywords: ["kakatiya", "kakatiya university"] },
  { label: "JNTU Kakinada (JNTUK)", stateKey: "Andhra Pradesh", category: "University / Institute", keywords: ["jntuk", "jntu kakinada"] },
  { label: "Andhra University", stateKey: "Andhra Pradesh", category: "University / Institute", keywords: ["andhra university"] },
  { label: "Sri Venkateswara University (SVU)", stateKey: "Andhra Pradesh", category: "University / Institute", keywords: ["svu", "sri venkateswara university"] },
  { label: "APJ Abdul Kalam Technological University (KTU Kerala)", stateKey: "Kerala", category: "University / Institute", keywords: ["ktu", "ktu kerala", "apj abdul kalam technological university"] },
  { label: "University of Kerala", stateKey: "Kerala", category: "University / Institute", keywords: ["kerala university", "university of kerala"] },
  { label: "University of Calicut", stateKey: "Kerala", category: "University / Institute", keywords: ["calicut university", "university of calicut"] },
  { label: "Mahatma Gandhi University (MG Univ Kerala)", stateKey: "Kerala", category: "University / Institute", keywords: ["mg university", "mahatma gandhi university", "mgu kerala"] },
  { label: "CUSAT (Cochin University)", stateKey: "Kerala", category: "University / Institute", keywords: ["cusat", "cochin university"] },
  { label: "KUHS (Kerala University of Health Sciences)", stateKey: "Kerala", category: "University / Institute", keywords: ["kuhs"] },
  { label: "AKTU Lucknow (Dr. APJ Abdul Kalam Technical Univ)", stateKey: "Uttar Pradesh", category: "University / Institute", keywords: ["aktu", "uptu", "abdul kalam technical university"] },
  { label: "Banaras Hindu University (BHU Varanasi)", stateKey: "Uttar Pradesh", category: "University / Institute", keywords: ["bhu", "banaras hindu university"] },
  { label: "Aligarh Muslim University (AMU)", stateKey: "Uttar Pradesh", category: "University / Institute", keywords: ["amu", "aligarh muslim university"] },
  { label: "University of Lucknow", stateKey: "Uttar Pradesh", category: "University / Institute", keywords: ["lucknow university", "university of lucknow"] },
  { label: "Chaudhary Charan Singh University (CCSU Meerut)", stateKey: "Uttar Pradesh", category: "University / Institute", keywords: ["ccsu", "ccs university", "meerut university"] },
  { label: "CSJMU Kanpur (Kanpur University)", stateKey: "Uttar Pradesh", category: "University / Institute", keywords: ["csjmu", "kanpur university"] },
  { label: "Amity University Noida", stateKey: "Uttar Pradesh", category: "University / Institute", keywords: ["amity", "amity university"] },
  { label: "Sharda University", stateKey: "Uttar Pradesh", category: "University / Institute", keywords: ["sharda", "sharda university"] },
  { label: "Galgotias University", stateKey: "Uttar Pradesh", category: "University / Institute", keywords: ["galgotias", "galgotias university"] },
  { label: "University of Allahabad", stateKey: "Uttar Pradesh", category: "University / Institute", keywords: ["allahabad university", "university of allahabad"] },
  { label: "Integral University Lucknow", stateKey: "Uttar Pradesh", category: "University / Institute", keywords: ["integral university"] },
  { label: "Patna University", stateKey: "Bihar", category: "University / Institute", keywords: ["patna university"] },
  { label: "Magadh University", stateKey: "Bihar", category: "University / Institute", keywords: ["magadh university"] },
  { label: "Lalit Narayan Mithila University (LNMU)", stateKey: "Bihar", category: "University / Institute", keywords: ["lnmu", "mithila university"] },
  { label: "Aryabhatta Knowledge University (AKU Patna)", stateKey: "Bihar", category: "University / Institute", keywords: ["aku", "aryabhatta knowledge university"] },
  { label: "Panjab University Chandigarh", stateKey: "Chandigarh", category: "University / Institute", keywords: ["panjab university", "punjab university chandigarh"] },
  { label: "I.K. Gujral Punjab Technical University (PTU)", stateKey: "Punjab", category: "University / Institute", keywords: ["ptu", "ikgptu", "punjab technical university"] },
  { label: "Guru Nanak Dev University (GNDU Amritsar)", stateKey: "Punjab", category: "University / Institute", keywords: ["gndu", "guru nanak dev university"] },
  { label: "Punjabi University Patiala", stateKey: "Punjab", category: "University / Institute", keywords: ["punjabi university", "patiala university"] },
  { label: "Lovely Professional University (LPU)", stateKey: "Punjab", category: "University / Institute", keywords: ["lpu", "lovely professional university"] },
  { label: "Chandigarh University", stateKey: "Punjab", category: "University / Institute", keywords: ["chandigarh university"] },
  { label: "Thapar Institute (TIET Patiala)", stateKey: "Punjab", category: "University / Institute", keywords: ["thapar", "thapar university"] },
  { label: "Maharshi Dayanand University (MDU Rohtak)", stateKey: "Haryana", category: "University / Institute", keywords: ["mdu", "mdu rohtak", "maharshi dayanand university"] },
  { label: "Kurukshetra University", stateKey: "Haryana", category: "University / Institute", keywords: ["kurukshetra university", "kuk"] },
  { label: "Gujarat Technological University (GTU)", stateKey: "Gujarat", category: "University / Institute", keywords: ["gtu", "gujarat technological university"] },
  { label: "Gujarat University", stateKey: "Gujarat", category: "University / Institute", keywords: ["gujarat university"] },
  { label: "Maharaja Sayajirao University (MSU Baroda)", stateKey: "Gujarat", category: "University / Institute", keywords: ["msu", "msu baroda", "maharaja sayajirao university"] },
  { label: "Nirma University", stateKey: "Gujarat", category: "University / Institute", keywords: ["nirma", "nirma university"] },
  { label: "University of Rajasthan", stateKey: "Rajasthan", category: "University / Institute", keywords: ["rajasthan university", "university of rajasthan"] },
  { label: "Rajasthan Technical University (RTU Kota)", stateKey: "Rajasthan", category: "University / Institute", keywords: ["rtu", "rtu kota", "rajasthan technical university"] },
  { label: "BITS Pilani", stateKey: "Rajasthan", category: "University / Institute", keywords: ["bits", "bits pilani", "birla institute of technology"] },
  { label: "University of Calcutta", stateKey: "West Bengal", category: "University / Institute", keywords: ["calcutta university", "university of calcutta"] },
  { label: "Jadavpur University", stateKey: "West Bengal", category: "University / Institute", keywords: ["jadavpur", "jadavpur university"] },
  { label: "MAKAUT (WBUT West Bengal)", stateKey: "West Bengal", category: "University / Institute", keywords: ["makaut", "wbut"] },
  { label: "RGPV Bhopal (Rajiv Gandhi Proudyogiki)", stateKey: "Madhya Pradesh", category: "University / Institute", keywords: ["rgpv", "rgpv bhopal"] },
  { label: "Devi Ahilya Vishwavidyalaya (DAVV Indore)", stateKey: "Madhya Pradesh", category: "University / Institute", keywords: ["davv", "devi ahilya university"] },
  { label: "Barkatullah University Bhopal", stateKey: "Madhya Pradesh", category: "University / Institute", keywords: ["barkatullah", "barkatullah university"] },
  { label: "Utkal University Odisha", stateKey: "Odisha", category: "University / Institute", keywords: ["utkal university"] },
  { label: "BPUT Odisha (Biju Patnaik Technical Univ)", stateKey: "Odisha", category: "University / Institute", keywords: ["bput"] },
  { label: "KIIT University Bhubaneswar", stateKey: "Odisha", category: "University / Institute", keywords: ["kiit", "kiit university"] },
  { label: "Gauhati University", stateKey: "Assam", category: "University / Institute", keywords: ["gauhati university", "guwahati university"] },
  { label: "Goa University", stateKey: "Goa", category: "University / Institute", keywords: ["goa university"] },
  { label: "Ranchi University", stateKey: "Jharkhand", category: "University / Institute", keywords: ["ranchi university"] },
  { label: "BIT Mesra", stateKey: "Jharkhand", category: "University / Institute", keywords: ["bit mesra"] },
  { label: "Sikkim Manipal University (SMU)", stateKey: "Sikkim", category: "University / Institute", keywords: ["sikkim manipal", "smu"] },
  { label: "UPES Dehradun", stateKey: "Uttarakhand", category: "University / Institute", keywords: ["upes", "upes dehradun"] },
  { label: "Graphic Era University", stateKey: "Uttarakhand", category: "University / Institute", keywords: ["graphic era"] },
  { label: "Himachal Pradesh University (HPU Shimla)", stateKey: "Himachal Pradesh", category: "University / Institute", keywords: ["hpu", "hpu shimla", "himachal pradesh university"] },
  { label: "University of Kashmir", stateKey: "Jammu & Kashmir", category: "University / Institute", keywords: ["kashmir university", "university of kashmir"] },
  { label: "University of Jammu", stateKey: "Jammu & Kashmir", category: "University / Institute", keywords: ["jammu university", "university of jammu"] },
  { label: "Pondicherry University", stateKey: "Puducherry", category: "University / Institute", keywords: ["pondicherry university", "puducherry university"] },
];

// Known legitimate Indian university/board acronyms allowed even without vowels
const KNOWN_EDU_ACRONYMS = new Set([
  "aktu", "amu", "bhu", "bits", "bput", "cbse", "ccsu", "cisce", "csjmu",
  "csvtu", "cusat", "davv", "dtu", "gju", "gndu", "gtu", "hnbgu", "hptu",
  "hpu", "icse", "ignou", "iiit", "iim", "iit", "ipu", "jmi", "jnu",
  "jntu", "jntuh", "jntuk", "kiit", "ktu", "kuhs", "kuk", "lnmu", "lpu",
  "mahe", "makaut", "mdu", "mgu", "mjpru", "msbte", "msu", "nehu", "nios",
  "nit", "nitt", "nsit", "nsut", "pec", "prsu", "ptu", "rgpv", "rguhs",
  "rtmnu", "rtu", "ruhs", "smu", "sndt", "sppu", "srm", "svu", "tiet",
  "tmbu", "upes", "uptu", "utu", "vit", "vtu", "wbut", "aiims", "ugc",
]);

const DUMMY_OR_MASH_TOKENS = new Set([
  "test", "testing", "abcd", "abcde", "abcdef", "qwerty", "qwert", "asdf",
  "asdfg", "asdfgh", "zxcv", "zxcvb", "zxcvbn", "hjkl", "qazwsx", "poiuy",
  "lkjh", "mnbv", "blah", "blabla", "dummy", "sample", "none", "null",
  "undefined", "random", "gibberish", "hello", "world", "asdfghjkl", "qwertyuiop",
]);

function normalizeAlphaSpace(raw: string): string {
  return raw.trim().replace(/\s+/g, " ");
}

function normalizeLookup(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Search suggestions for the University / State Combobox.
 */
export function filterUniversitySuggestions(
  query: string,
  limit = 7
): UniversitySuggestionItem[] {
  const q = normalizeLookup(query);
  if (!q) {
    return INDIAN_UNIVERSITY_AND_STATE_SUGGESTIONS.slice(0, limit);
  }
  const scored: Array<{ item: UniversitySuggestionItem; score: number }> = [];
  for (const item of INDIAN_UNIVERSITY_AND_STATE_SUGGESTIONS) {
    const lbl = normalizeLookup(item.label);
    const st = normalizeLookup(item.stateKey);
    let score = 0;
    if (lbl === q || item.keywords.some((k) => normalizeLookup(k) === q)) {
      score = 100;
    } else if (lbl.startsWith(q) || st.startsWith(q)) {
      score = 80;
    } else if (item.keywords.some((k) => normalizeLookup(k).startsWith(q))) {
      score = 70;
    } else if (
      lbl.includes(q) ||
      st.includes(q) ||
      item.keywords.some((k) => normalizeLookup(k).includes(q))
    ) {
      score = 50;
    }
    if (score > 0) {
      scored.push({ item, score });
    }
  }
  return scored
    .sort((a, b) => b.score - a.score || a.item.label.localeCompare(b.item.label))
    .slice(0, limit)
    .map((s) => s.item);
}

/**
 * Checks whether a single word looks like keyboard gibberish (e.g., "LIIIIIIII",
 * "bcdfgh", "ababab", "qwerty", "zzzz").
 */
function isGibberishWord(wordLower: string): boolean {
  if (KNOWN_EDU_ACRONYMS.has(wordLower)) return false;
  if (DUMMY_OR_MASH_TOKENS.has(wordLower)) return true;

  // 3+ identical consecutive letters (catches "LIIIIIIII", "aaaaa", "boooook")
  if (/(.)\1{2,}/.test(wordLower)) return true;

  // Repeating 2- or 3-letter pattern (catches "lilili", "ababab", "dfdfdf")
  if (/^(.{1,3})\1{2,}$/.test(wordLower)) return true;
  if (/(..)\1{2,}/.test(wordLower)) return true;

  // Keyboard mash sequences
  if (/(qwerty|asdf|zxcv|hjkl|qazwsx|poiuy|lkjhg|mnbv)/.test(wordLower)) {
    return true;
  }

  // Words of 4+ chars must contain at least one vowel (a, e, i, o, u, y)
  if (wordLower.length >= 4 && !/[aeiouy]/.test(wordLower)) {
    return true;
  }

  // Impossible consonant cluster (5+ consecutive consonants)
  if (/[bcdfghjklmnpqrstvwxz]{5,}/.test(wordLower)) {
    return true;
  }

  // Impossible vowel cluster (4+ consecutive vowels)
  if (/[aeiou]{4,}/.test(wordLower)) {
    return true;
  }

  // Long word with very low character variety (e.g., "liilii", "tititi", "ababab")
  const uniqueChars = new Set(wordLower.split("")).size;
  if (wordLower.length >= 5 && uniqueChars < 3) {
    return true;
  }

  // Extreme vowel ratio on long words (e.g., "LIIIIIIII" -> 88.9% vowels)
  if (wordLower.length >= 6) {
    const vowelCount = (wordLower.match(/[aeiouy]/g) || []).length;
    const ratio = vowelCount / wordLower.length;
    if (ratio < 0.14 || ratio > 0.78) {
      return true;
    }
  }

  return false;
}

export interface CustomUniversityValidationResult {
  status: "empty" | "invalid" | "matched_known" | "valid_custom_unlisted";
  errorMessage?: string;
  matchedEntry?: UniversitySuggestionItem;
  cleanedValue: string;
}

/**
 * Validates the "Other" University / State / Board input strictly:
 * - Minimum 4 letter characters
 * - Letters and spaces only (no numbers or random symbols)
 * - Rejects gibberish ("LIIIIIIII", "asdfgh", "aaaa", "bcdfg", etc.)
 * - Distinguishes between known Indian States/Universities vs. valid unlisted universities
 *   (so unlisted valid universities trigger the exact WhatsApp scan fallback instead of fake data).
 */
export function validateCustomUniversityOrState(
  rawInput: string
): CustomUniversityValidationResult {
  const cleanedValue = normalizeAlphaSpace(rawInput);

  if (!cleanedValue) {
    return {
      status: "empty",
      cleanedValue: "",
    };
  }

  // 1. Check exact match against our Combobox list BEFORE strict punctuation strip
  //    (so clicking a Combobox item like "Delhi NCR" or "ICSE / ISC (CISCE Board)" always passes cleanly)
  const exactComboboxMatch = INDIAN_UNIVERSITY_AND_STATE_SUGGESTIONS.find(
    (item) =>
      normalizeLookup(item.label) === normalizeLookup(cleanedValue) ||
      normalizeLookup(item.stateKey) === normalizeLookup(cleanedValue) ||
      item.keywords.some((k) => normalizeLookup(k) === normalizeLookup(cleanedValue))
  );
  if (exactComboboxMatch) {
    return {
      status: "matched_known",
      matchedEntry: exactComboboxMatch,
      cleanedValue: exactComboboxMatch.label,
    };
  }

  // 2. Allow letters, spaces, and standard institutional punctuation (periods, apostrophes, hyphens, ampersands)
  //    so real Indian institutions like "Dr. B.R. Ambedkar University", "St. Xavier's College", or "S.N.D.T. Women's University" pass cleanly.
  if (!/^[\p{L}\s.'’&-]+$/u.test(cleanedValue)) {
    return {
      status: "invalid",
      errorMessage:
        "Use valid institution letters only (no numbers or random symbols). Pick a state/university from the list or enter a valid name.",
      cleanedValue,
    };
  }

  const asciiFolded = cleanedValue
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const lettersOnly = asciiFolded.replace(/[^A-Za-z]/g, "");

  // 3. Minimum 4 letters
  if (lettersOnly.length < 4) {
    return {
      status: "invalid",
      errorMessage:
        "Enter at least 4 letters (e.g., Goa University, Amity University, or select from the list).",
      cleanedValue,
    };
  }

  // 4. Whole-string gibberish check (avoid cross-word triple-letter false positives like "Shree Engineering College";
  //    per-word triple-letter gibberish like "LIIIIIIII" is caught strictly inside `isGibberishWord(w)` below).
  const lowerCompact = lettersOnly.toLowerCase();
  if (
    new Set(lowerCompact.split("")).size < 3 ||
    DUMMY_OR_MASH_TOKENS.has(lowerCompact)
  ) {
    return {
      status: "invalid",
      errorMessage:
        "Please enter a valid Indian State, University, or Board name (avoid repeated or random characters).",
      cleanedValue,
    };
  }

  // 5. Per-word anti-gibberish check (skip standard institutional honorifics/initials like Dr., St., Ch., B.R., S.N.D.T.)
  const words = asciiFolded
    .toLowerCase()
    .split(/[\s.'’&-]+/)
    .map((w) => w.replace(/[^a-z]/g, ""))
    .filter(Boolean);
  for (const w of words) {
    if (w.length <= 2) continue;
    if (isGibberishWord(w)) {
      return {
        status: "invalid",
        errorMessage:
          "Unrecognized or invalid University / State name. Check spelling or pick from the suggestions below.",
        cleanedValue,
      };
    }
  }

  // 6. Check if the input clearly mentions one of our known states/universities as a phrase
  const normQuery = normalizeLookup(cleanedValue);
  const partialKnown = INDIAN_UNIVERSITY_AND_STATE_SUGGESTIONS.find((item) => {
    const lbl = normalizeLookup(item.label);
    return (
      (lbl.length >= 5 && normQuery.includes(lbl)) ||
      item.keywords.some((k) => {
        const nk = normalizeLookup(k);
        return nk.length >= 5 && normQuery.includes(nk);
      })
    );
  });

  if (partialKnown) {
    return {
      status: "matched_known",
      matchedEntry: partialKnown,
      cleanedValue,
    };
  }

  // 7. Valid-looking custom university/board that is not in our dedicated dataset
  //    (Require either a recognized institution word OR at least two valid words / valid proper noun >= 5 chars)
  const hasEduKeyword =
    /\b(univ|university|college|institute|institution|board|academy|school|vidyapith|vishwavidyalaya|polytechnic|council|deemed|campus|national|state|tech|technological|medical|engineering|law|open)\b/i.test(
      cleanedValue
    );

  if (!hasEduKeyword && words.length === 1 && lettersOnly.length < 5) {
    return {
      status: "invalid",
      errorMessage:
        "Please enter the full University, Board, or State name (e.g., Shoolini University or Goa University).",
      cleanedValue,
    };
  }

  if (containsAbusiveLanguage(cleanedValue)) {
    return {
      status: "invalid",
      errorMessage:
        "Invalid input. Please enter a valid University, Board, or State name.",
      cleanedValue,
    };
  }

  return {
    status: "valid_custom_unlisted",
    cleanedValue,
  };
}

export interface CustomCountryValidationResult {
  status: "empty" | "invalid" | "valid";
  errorMessage?: string;
  canonicalCountryName?: string;
  resolvedRoute?: ResolvedRouteMatch;
  hasMasterProfile?: boolean;
  suggestions: RouteFinderCountryOption[];
}

export const COUNTRY_NOT_RECOGNIZED_ERROR =
  "Country not recognized. Please check the spelling or contact us on WhatsApp.";

/**
 * Filter country autocomplete suggestions for the "Other" Destination Country Combobox.
 */
export function filterCountrySuggestions(
  query: string,
  limit = 6
): RouteFinderCountryOption[] {
  if (isBlockedDestinationQuery(query)) {
    return [];
  }
  const q = normalizeLookup(query);
  const all = getAllRouteFinderCountryOptions();
  if (!q) {
    return all.slice(0, limit);
  }

  const scored: Array<{ item: RouteFinderCountryOption; score: number }> = [];
  for (const item of all) {
    const lbl = normalizeLookup(item.label);
    let score = 0;
    if (lbl === q || item.isoCode.toLowerCase() === q) {
      score = 1000;
    } else if (item.searchKeywords.some((k) => normalizeLookup(k) === q)) {
      score = 950;
    } else if (lbl.startsWith(q)) {
      score = 860;
    } else if (item.searchKeywords.some((k) => normalizeLookup(k).startsWith(q))) {
      score = 780;
    } else if (
      q.length >= 3 &&
      (lbl.includes(q) || item.searchKeywords.some((k) => normalizeLookup(k).includes(q)))
    ) {
      score = 700;
    } else if (q.length >= 3) {
      const fuzzy = scoreCountryFuzzyMatch(query, {
        name: item.label,
        isoCode: item.isoCode,
        aliases: item.searchKeywords,
      });
      if (fuzzy.matched) {
        score = fuzzy.score;
      }
    }
    if (score > 0) {
      scored.push({ item, score });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score || a.item.label.localeCompare(b.item.label))
    .slice(0, limit)
    .map((s) => s.item);
}

/**
 * Validates the "Other" Destination Country input strictly against our verified
 * `countryMasterProfiles` (COUNTRY_DIRECTORY) & global HCCH country registry.
 * Rejects gibberish ("LIIIIIIII", "asdfgh", "1234", "xyz") with exact error copy.
 */
export function validateCustomCountryInput(
  rawInput: string,
  docCategory: "" | DocumentCategory = "educational",
  docType = "Degree Certificate"
): CustomCountryValidationResult {
  const trimmed = normalizeAlphaSpace(rawInput);

  if (!trimmed) {
    return {
      status: "empty",
      suggestions: [],
    };
  }

  if (isBlockedDestinationQuery(trimmed)) {
    return {
      status: "invalid",
      errorMessage: BLOCKED_DESTINATION_MESSAGE,
      suggestions: [],
    };
  }

  const suggestions = filterCountrySuggestions(trimmed, 6);

  // Reject abusive language, numbers/random symbols, or repeated gibberish immediately
  const countryAscii = trimmed
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  if (
    containsAbusiveLanguage(trimmed) ||
    !/^[\p{L}\s().&'’–—-]+$/u.test(trimmed) ||
    countryAscii.replace(/[^A-Za-z]/g, "").length < 2 ||
    /(.)\1{3,}/i.test(countryAscii.replace(/\s+/g, ""))
  ) {
    return {
      status: "invalid",
      errorMessage: COUNTRY_NOT_RECOGNIZED_ERROR,
      suggestions,
    };
  }

  const norm = normalizeLookup(trimmed);
  const allOptions = getAllRouteFinderCountryOptions();

  // Require an exact canonical match (country name, 2-letter ISO code, or verified alias/city keyword)
  // so partial typos or random words cannot masquerade as a real country.
  const exactOption = allOptions.find((opt) => {
    if (normalizeLookup(opt.label) === norm) return true;
    if (opt.isoCode && opt.isoCode.toLowerCase() === norm) return true;
    return opt.searchKeywords.some((kw) => normalizeLookup(kw) === norm);
  });

  if (!exactOption) {
    return {
      status: "invalid",
      errorMessage: COUNTRY_NOT_RECOGNIZED_ERROR,
      suggestions,
    };
  }

  const resolved = resolveDestinationRoute({
    rawCountry: exactOption.label,
    docCategory,
    docType,
    knowledgeRecords: INITIAL_KNOWLEDGE_RECORDS,
  });

  if (resolved.source === "custom_unknown") {
    return {
      status: "invalid",
      errorMessage: COUNTRY_NOT_RECOGNIZED_ERROR,
      suggestions,
    };
  }

  // Confirm countryMasterProfiles backing when directoryEntry is present
  const hasMasterProfile = resolved.directoryEntry
    ? Boolean(getCountryMasterProfile(resolved.directoryEntry))
    : false;

  return {
    status: "valid",
    canonicalCountryName: resolved.recognizedCountryName || exactOption.label,
    resolvedRoute: resolved,
    hasMasterProfile,
    suggestions,
  };
}

export type CustomTextFieldKind =
  | "document"
  | "purpose"
  | "name"
  | "city"
  | "details";

export interface CustomTextValidationResult {
  status: "empty" | "invalid" | "valid";
  errorMessage?: string;
  cleanedValue: string;
}

const VALID_SHORT_DOMAIN_ACRONYMS = new Set<string>([
  "pcc",
  "poa",
  "noc",
  "coo",
  "coi",
  "moa",
  "aoa",
  "hrd",
  "sdm",
  "mea",
  "mofa",
  "dov",
  "aps",
  "wes",
  "qvp",
  "gosi",
  "eosb",
  "gst",
  "pan",
  "llp",
  "inc",
  "nmc",
  "pci",
  "rto",
  "rpo",
  "psk",
  "cbse",
  "icse",
  "btech",
  "mbbs",
  "bsc",
  "msc",
  "mba",
  "phd",
  "gnm",
  "pgdm",
  "hsc",
  "ssc",
  "slc",
  "cgpa",
  "kyc",
  "fsc",
  "gmp",
  "copp",
  "lmra",
  "sacm",
  "vfs",
  "bls",
  "nri",
  "oci",
  "pio",
  "frro",
  "visa",
  "mcom",
  "bcom",
  "llb",
  "llm",
  "bds",
  "mds",
  "bpt",
  "dpharm",
  "bpharm",
  "mpharm",
  "cimea",
  "dha",
  "doh",
  "haad",
  "moh",
  "mohap",
  "scfhs",
  "qchp",
  "dataflow",
  "pr",
  "job",
  "h1b",
  "l1",
  "f1",
  "b1",
  "b2",
  "d7",
  "e1",
  "e2",
  "o1",
  "uk",
  "usa",
  "uae",
  "ksa",
  "eu",
  "gcc",
  "iso",
  "iec",
  "cin",
  "din",
  "udyam",
  "udin",
  "aqcs",
  "vci",
  "aiu",
  "moi",
  "nok",
  "lhc",
  "crs",
  "rbd",
  "lic",
  "epfo",
  "bank",
  "work",
  "study",
  "court",
  "trade",
  "tax",
  "trc",
  "ncr",
  "up",
  "mp",
  "hp",
  "ap",
  "tn",
  "wb",
  "jk",
  "mh",
  "dl",
  "du",
  "jnu",
  "ipu",
  "dtu",
  "jmi",
  "vtu",
  "ktu",
  "gtu",
  "rtu",
  "bhu",
  "amu",
  "iit",
  "nit",
  "iim",
  "vit",
  "srm",
  "lpu",
  "sppu",
  "aktu",
  "jntu",
  "ignou",
]);

export const MAX_CUSTOM_DOCUMENT_CHARS = 30;
export const CUSTOM_DOCUMENT_INVALID_ERROR =
  "Invalid input. Please enter a valid document name.";
export const MAX_FORM_DETAILS_CHARS = 150;
export const MAX_FORM_DETAILS_WORDS = 20;

/**
 * Common English & Romanized Hindi/Hinglish abusive/profanity words blacklist.
 * Matched against tokenized words (and long unambiguous roots) to prevent spam
 * while avoiding false positives on legitimate words like "Assam", "Class", or "Passport".
 */
const ABUSIVE_WORDS_EXACT = new Set<string>([
  "fuck",
  "fucker",
  "fucking",
  "fucked",
  "fck",
  "fuk",
  "shit",
  "shitty",
  "bullshit",
  "bitch",
  "bitches",
  "bastard",
  "asshole",
  "dick",
  "dickhead",
  "cock",
  "pussy",
  "cunt",
  "whore",
  "slut",
  "motherfucker",
  "mofo",
  "dumbass",
  "jackass",
  "idiot",
  "moron",
  "retard",
  "stupid",
  "scam",
  "scammer",
  "fraud",
  "porn",
  "porno",
  "nude",
  "nudes",
  "sex",
  "sexy",
  "boobs",
  "penis",
  "vagina",
  "wtf",
  "stfu",
  "lmao",
  "lmfao",
  "madarchod",
  "mc",
  "behenchod",
  "bhenchod",
  "bhosdike",
  "bhosdi",
  "bsdk",
  "chutiya",
  "chutiye",
  "chut",
  "gandu",
  "gand",
  "gaand",
  "harami",
  "haramzada",
  "kamina",
  "kamine",
  "kutta",
  "kutte",
  "kutti",
  "saala",
  "sala",
  "randi",
  "lodu",
  "lauda",
  "lavda",
  "lund",
  "chodu",
  "chod",
  "bakchod",
  "bakchodi",
  "ullu",
  "gadha",
  "bewakoof",
  "nalayak",
  "suar",
  "suwar",
  "tatti",
]);

const ABUSIVE_SUBSTRING_ROOTS: string[] = [
  "fuck",
  "bitch",
  "bastard",
  "asshole",
  "motherf",
  "madarchod",
  "behenchod",
  "bhenchod",
  "bhosdi",
  "chutiya",
  "haramzad",
  "bakchod",
  "dickhead",
  "bullshit",
];

export function countWords(rawInput: string): number {
  const trimmed = rawInput.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function containsAbusiveLanguage(rawInput: string): boolean {
  if (!rawInput || !rawInput.trim()) return false;
  const lower = rawInput.toLowerCase();
  const tokens = lower
    .split(/[^a-z0-9]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  for (const token of tokens) {
    if (ABUSIVE_WORDS_EXACT.has(token)) {
      return true;
    }
    // Collapse repeated letters to catch obfuscations like "fuuuuck", "chuttttiya"
    const deduped = token.replace(/(.)\1{2,}/g, "$1");
    if (ABUSIVE_WORDS_EXACT.has(deduped)) {
      return true;
    }
    for (const root of ABUSIVE_SUBSTRING_ROOTS) {
      if (token.includes(root) || deduped.includes(root)) {
        return true;
      }
    }
  }

  // Also check compact letters (e.g. "f u c k", "b h e n c h o d")
  const compactLetters = lower.replace(/[^a-z]/g, "");
  if (compactLetters.length >= 4) {
    for (const root of ABUSIVE_SUBSTRING_ROOTS) {
      if (compactLetters.includes(root)) {
        return true;
      }
    }
  }

  return false;
}

export const MAX_CUSTOM_LOCATION_CHARS = 50;
export const MAX_CUSTOM_LOCATION_WORDS = 5;

/**
 * Detects URLs, domains, HTML tags, or script injection payloads in free-text inputs.
 */
export function containsUrlOrHtmlOrScript(rawInput: string): boolean {
  const text = rawInput.trim();
  if (!text) return false;

  // HTML tags / angle brackets / script or event handler injection
  if (
    /<[^>]*>|<\/|javascript\s*:|data\s*:|vbscript\s*:|\bon(?:error|load|click|mouseover|focus)\s*=/i.test(
      text
    )
  ) {
    return true;
  }

  // URLs or domain-like patterns (e.g., https://..., www.site.com, example.com)
  if (
    /\b(?:https?:\/\/|ftp:\/\/|www\.)\S+/i.test(text) ||
    /\b[a-z0-9-]{2,}\.(?:com|in|org|net|io|co|gov|edu|info|biz|xyz|me|uk|us|ae|sa)\b/i.test(
      text
    )
  ) {
    return true;
  }

  return false;
}

/**
 * Validates custom manual city / location input for "Other / Enter City Manually":
 * - Trims unnecessary spaces
 * - Max 5 words & max 50 characters
 * - Blocks abusive / vulgar / offensive language
 * - Rejects URLs, HTML, and script input
 * - Accepts legitimate Indian & international city / place names without false rejections
 */
export function validateCustomLocationInput(
  rawInput: string
): CustomTextValidationResult {
  const cleanedValue = rawInput.replace(/\s+/g, " ").trim();

  if (!cleanedValue) {
    return { status: "empty", cleanedValue: "" };
  }

  if (containsUrlOrHtmlOrScript(cleanedValue)) {
    return {
      status: "invalid",
      errorMessage:
        "Please enter only your city or location name (links or HTML are not allowed).",
      cleanedValue,
    };
  }

  if (containsAbusiveLanguage(cleanedValue)) {
    return {
      status: "invalid",
      errorMessage:
        "Please enter a valid city or location name without inappropriate language.",
      cleanedValue,
    };
  }

  const wordCount = countWords(cleanedValue);
  if (
    cleanedValue.length > MAX_CUSTOM_LOCATION_CHARS ||
    wordCount > MAX_CUSTOM_LOCATION_WORDS
  ) {
    return {
      status: "invalid",
      errorMessage: `Please keep your location within ${MAX_CUSTOM_LOCATION_WORDS} words and ${MAX_CUSTOM_LOCATION_CHARS} characters.`,
      cleanedValue,
    };
  }

  if (cleanedValue.length < 2) {
    return {
      status: "invalid",
      errorMessage:
        "Please enter a valid city or location name (e.g., Noida, Navi Mumbai, Dubai).",
      cleanedValue,
    };
  }

  // Allow international Latin letters (e.g., Zürich, São Paulo), spaces, digits (Sector 62 / Phase 1), and standard punctuation
  if (!/^[\p{L}0-9\s.,/()&'’-]+$/u.test(cleanedValue)) {
    return {
      status: "invalid",
      errorMessage:
        "Please enter a valid city or location name without special symbols.",
      cleanedValue,
    };
  }

  const locationAscii = cleanedValue
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const lettersOnly = locationAscii.replace(/[^A-Za-z]/g, "");
  if (lettersOnly.length < 2) {
    return {
      status: "invalid",
      errorMessage:
        "Please enter a real city or location name (e.g., Noida, Surat, Dubai).",
      cleanedValue,
    };
  }

  const lowerCompact = lettersOnly.toLowerCase();
  if (
    /(.)\1{3,}/.test(lowerCompact) ||
    new Set(lowerCompact.split("")).size < 2 ||
    DUMMY_OR_MASH_TOKENS.has(lowerCompact)
  ) {
    return {
      status: "invalid",
      errorMessage:
        "Please enter a valid city or location name (e.g., Noida, Navi Mumbai, Dubai).",
      cleanedValue,
    };
  }

  return {
    status: "valid",
    cleanedValue,
  };
}

/**
 * Strict anti-gibberish & anti-abuse validator for custom text fields across Route Finder,
 * DirectWhatsAppConsultationBox, QuoteForm, and BookPriorityCallModal.
 * - For `document`: strictly <= 30 chars, ONLY letters and spaces, no abusive words, no gibberish.
 * - For `details`: strictly <= 150 chars & <= 20 words, no abusive words, no gibberish.
 * - Rejects URLs/HTML/scripts, weird symbols, meaningless digit strings, repeated characters ("LIIIIIIII"),
 *   keyboard mashes ("asdfgh", "qwerty"), and vowel/consonant gibberish.
 */
export function validateCustomTextInput(
  rawInput: string,
  kind: CustomTextFieldKind
): CustomTextValidationResult {
  const cleanedValue = rawInput.replace(/\s+/g, " ").trim();
  const isDocKind = kind === "document";
  const label = isDocKind
    ? "document name"
    : kind === "purpose"
    ? "purpose"
    : kind === "name"
    ? "full name"
    : kind === "city"
    ? "city or state name"
    : "document details";
  const validPhrase = kind === "details" ? `valid ${label}` : `a valid ${label}`;
  const example = isDocKind
    ? "e.g., Adoption Deed, Transfer Certificate, Bonafide"
    : kind === "purpose"
    ? "e.g., Nursing License, Marriage Abroad, Work Visa"
    : kind === "name"
    ? "e.g., Mohammed Tariq, Priya Sharma"
    : kind === "city"
    ? "e.g., New Delhi, Noida, Mumbai, Dubai"
    : "e.g., B.Tech Degree (Delhi University) + Birth Certificate";

  const makeInvalid = (fallbackMessage: string): CustomTextValidationResult => ({
    status: "invalid",
    errorMessage: isDocKind ? CUSTOM_DOCUMENT_INVALID_ERROR : fallbackMessage,
    cleanedValue,
  });

  if (!cleanedValue) {
    return {
      status: "empty",
      cleanedValue: "",
    };
  }

  // 0. Block URLs, HTML tags, and script payloads across ALL custom inputs
  if (containsUrlOrHtmlOrScript(cleanedValue)) {
    return makeInvalid(
      isDocKind
        ? CUSTOM_DOCUMENT_INVALID_ERROR
        : `Please enter ${validPhrase} without links or HTML.`
    );
  }

  // 1. Block abusive / profanity words across ALL custom inputs
  if (containsAbusiveLanguage(cleanedValue)) {
    return makeInvalid(
      isDocKind
        ? CUSTOM_DOCUMENT_INVALID_ERROR
        : `Invalid input. Please enter ${validPhrase} without inappropriate language.`
    );
  }

  // 2. Enforce strict length & word limits
  if (isDocKind || kind === "purpose") {
    if (cleanedValue.length > MAX_CUSTOM_DOCUMENT_CHARS) {
      return makeInvalid(
        `Invalid input. Maximum ${MAX_CUSTOM_DOCUMENT_CHARS} characters allowed.`
      );
    }
  }

  if (kind === "details") {
    const wordCount = countWords(cleanedValue);
    if (
      cleanedValue.length > MAX_FORM_DETAILS_CHARS ||
      wordCount > MAX_FORM_DETAILS_WORDS
    ) {
      return {
        status: "invalid",
        errorMessage: `Please keep your message within ${MAX_FORM_DETAILS_WORDS} words and ${MAX_FORM_DETAILS_CHARS} characters.`,
        cleanedValue,
      };
    }
  }

  const minLength = kind === "name" ? 2 : 3;

  // Must meet minimum character length
  if (cleanedValue.length < minLength) {
    return makeInvalid(
      `Please enter ${validPhrase} (at least ${minLength} characters — ${example}).`
    );
  }

  // 3. Allowed character set per field kind
  // Strict rule for `document` & `purpose`: ONLY letters and spaces allowed (no numbers/symbols).
  // For `details`: allow standard sentence punctuation (?, !, –, —, →, quotes) & international letters (e.g., Türkiye)
  // while continuing to block spam symbols (@, #, $, %, ^, *, <, >, {, }, [, ], ~, |, =).
  const allowedPattern =
    isDocKind || kind === "purpose"
      ? /^[A-Za-z\s]+$/
      : kind === "name"
      ? /^[\p{L}\s.'’-]+$/u
      : kind === "city"
      ? /^[\p{L}\s.,/()&'’-]+$/u
      : /^[\p{L}\p{N}\s./&(),'’"`:+;?!–—→-]+$/u;

  if (!allowedPattern.test(cleanedValue)) {
    return makeInvalid(
      isDocKind || kind === "purpose"
        ? `Invalid input. Please enter ${validPhrase} using letters and spaces only.`
        : kind === "name"
        ? `Please enter ${validPhrase} using letters and spaces only (${example}).`
        : `Please enter ${validPhrase} without special symbols (${example}).`
    );
  }

  // Fold accented Latin letters (e.g., Türkiye -> Turkiye, São -> Sao) before linguistic checks
  const asciiFolded = cleanedValue
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const lettersOnly = asciiFolded.replace(/[^A-Za-z]/g, "");
  const digitsOnly = asciiFolded.replace(/[^0-9]/g, "");
  const minLetters = kind === "name" ? 2 : 3;

  // Reject pure numbers or strings with too few letters / excessive random digits
  if (
    lettersOnly.length < minLetters ||
    (kind !== "details" && digitsOnly.length > 0) ||
    (kind === "details" &&
      (digitsOnly.length > 16 || digitsOnly.length > lettersOnly.length))
  ) {
    return makeInvalid(
      `Please enter ${validPhrase} using real words (${example}).`
    );
  }

  const lowerCompact = lettersOnly.toLowerCase();

  // Reject whole-string dummy tokens or single-char spam without triggering false positives
  // across word boundaries (e.g., "Degree Evaluation" or "Fee Estimate"); per-word triple-letter
  // gibberish (e.g., "LIIIIIIII", "aaaa") is caught strictly inside `isGibberishWord(w)` below.
  if (
    new Set(lowerCompact.split("")).size < 2 ||
    (lowerCompact.length >= 4 && new Set(lowerCompact.split("")).size < 3) ||
    DUMMY_OR_MASH_TOKENS.has(lowerCompact)
  ) {
    return makeInvalid(`Please enter ${validPhrase} (${example}).`);
  }

  // Per-word anti-gibberish validation
  const words = asciiFolded
    .toLowerCase()
    .split(/[\s/(),.&'’"`:;?!–—→+-]+/)
    .map((w) => w.replace(/[^a-z]/g, ""))
    .filter((w) => w.length > 0);

  if (words.length === 0) {
    return makeInvalid(`Please enter ${validPhrase} (${example}).`);
  }

  for (const w of words) {
    if (VALID_SHORT_DOMAIN_ACRONYMS.has(w)) {
      continue;
    }
    if (w.length <= 2) {
      if (kind === "name") {
        if (w.length === 1 && words.length > 1) continue;
        if (w.length === 2 && /[aeiouy]/.test(w)) continue;
        if (words.length === 1) {
          return makeInvalid(`Please enter ${validPhrase} (${example}).`);
        }
        continue;
      }
      if (
        /^(of|to|in|at|by|on|or|no|id|my|for|ba|ma|ca|cs|pr|uk|us|eu|pg|ug|tc|lc|it|hr|dr|mr|ms)$/i.test(
          w
        )
      ) {
        continue;
      }
      if (words.length === 1) {
        return makeInvalid(`Please enter ${validPhrase} (${example}).`);
      }
      continue;
    }

    if (isGibberishWord(w)) {
      return makeInvalid(`Please enter ${validPhrase} (${example}).`);
    }
  }

  return {
    status: "valid",
    cleanedValue,
  };
}

