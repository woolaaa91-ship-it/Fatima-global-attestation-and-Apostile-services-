export interface UgcFakeUniversityEntry {
  id: string;
  name: string;
  state: string;
  address: string;
}

export const UGC_FAKE_UNIVERSITIES_LIST: ReadonlyArray<UgcFakeUniversityEntry> =
  [
    // Delhi (12)
    {
      id: "dl-1",
      name: "Commercial University Ltd.",
      state: "Delhi",
      address: "Daryaganj, Delhi",
    },
    {
      id: "dl-2",
      name: "United Nations University",
      state: "Delhi",
      address: "Delhi",
    },
    {
      id: "dl-3",
      name: "Vocational University",
      state: "Delhi",
      address: "Delhi",
    },
    {
      id: "dl-4",
      name: "ADR-Centric Juridical University",
      state: "Delhi",
      address: "ADR House, 8J, Gopala Tower, 25 Rajendra Place, New Delhi",
    },
    {
      id: "dl-5",
      name: "Indian Institution of Science and Engineering",
      state: "Delhi",
      address: "New Delhi",
    },
    {
      id: "dl-6",
      name: "Viswakarma Open University for Self-employment, India",
      state: "Delhi",
      address: "Rozgar Sewasadan, 672 Sanjay Enclave, Opp. GTK Depot, New Delhi",
    },
    {
      id: "dl-7",
      name: "Adhyatmik Vishwavidyalaya (Spiritual University)",
      state: "Delhi",
      address: "351-352, Phase-1, Block-A, Vijay Vihar, Rithala, Rohini, Delhi",
    },
    {
      id: "dl-8",
      name: "All India Institute of Public & Physical Health Sciences (AIIPPHS)",
      state: "Delhi",
      address:
        "Office Kh. No. 608-609, 1st Floor, Sant Kripal Singh Public Trust Building, Near BDO Office, Alipur, Delhi",
    },
    {
      id: "dl-9",
      name: "World Peace of United Nations University (WPUNU)",
      state: "Delhi",
      address:
        "No.-201, 2nd Floor, Best Business Park, Netaji Subhash Place, Pitampura, Delhi",
    },
    {
      id: "dl-10",
      name: "Institute of Management and Engineering",
      state: "Delhi",
      address: "1810/4, 1st Floor, Kotla Mubarakpur, Delhi",
    },
    {
      id: "dl-11",
      name: "Mountain Institute of Management & Technology",
      state: "Delhi",
      address: "109 Madhuban Building, Krati Communications, 55 Nehru Place, New Delhi",
    },
    {
      id: "dl-12",
      name: "National Institute of Management Solution",
      state: "Delhi",
      address: "B-1/1, Janakpuri, New Delhi",
    },

    // Uttar Pradesh (4)
    {
      id: "up-1",
      name: "Gandhi Hindi Vidyapith",
      state: "Uttar Pradesh",
      address: "Prayag, Allahabad (Prayagraj), Uttar Pradesh",
    },
    {
      id: "up-2",
      name: "Netaji Subhash Chandra Bose University (Open University)",
      state: "Uttar Pradesh",
      address: "Achaltal, Aligarh, Uttar Pradesh",
    },
    {
      id: "up-3",
      name: "Bhartiya Shiksha Parishad",
      state: "Uttar Pradesh",
      address: "Bharat Bhawan, Matiyari Chinhat, Faizabad Road, Lucknow, Uttar Pradesh",
    },
    {
      id: "up-4",
      name: "Mahamaya Technical University (Unrecognised Noida Address)",
      state: "Uttar Pradesh",
      address: "PO - Maharishi Nagar, Distt. GB Nagar, Sector 110, Noida, Uttar Pradesh",
    },

    // Andhra Pradesh (2)
    {
      id: "ap-1",
      name: "Christ New Testament Deemed University",
      state: "Andhra Pradesh",
      address: "#32-23-2003, 7th Lane, Kakumanuvarithota, Guntur, Andhra Pradesh",
    },
    {
      id: "ap-2",
      name: "Bible Open University of India",
      state: "Andhra Pradesh",
      address: "H.No. 49-35-26, N.G.O's Colony, Visakhapatnam, Andhra Pradesh",
    },

    // Kerala (2)
    {
      id: "kl-1",
      name: "St. John's University",
      state: "Kerala",
      address: "Kishanattam, Kerala",
    },
    {
      id: "kl-2",
      name: "International Islamic University of Prophetic Medicine (IIUPM)",
      state: "Kerala",
      address: "Kunnamangalam, Kozhikode, Kerala",
    },

    // Maharashtra (2)
    {
      id: "mh-1",
      name: "Raja Arabic University",
      state: "Maharashtra",
      address: "Nagpur, Maharashtra",
    },
    {
      id: "mh-2",
      name: "National Backward Krushi Vidyapeeth",
      state: "Maharashtra",
      address: "Tadwal, Tal. Akkalkot, Dist. Solapur, Maharashtra",
    },

    // Puducherry (2)
    {
      id: "py-1",
      name: "Sree Bodhi Academy of Higher Education",
      state: "Puducherry",
      address: "No. 186, Thilaspet, Vazhuthavoor Road, Puducherry",
    },
    {
      id: "py-2",
      name: "Usha Latchumanan College of Education",
      state: "Puducherry",
      address: "T.V. Malai Road, Vazhapadiyar Nagar, Thirukkanur, Puducherry",
    },

    // West Bengal (2)
    {
      id: "wb-1",
      name: "Indian Institute of Alternative Medicine",
      state: "West Bengal",
      address: "80 Chowringhee Road, Kolkata, West Bengal",
    },
    {
      id: "wb-2",
      name: "Institute of Alternative Medicine and Research",
      state: "West Bengal",
      address:
        "8-A Diamond Harbor Road, Builtech Inn, 2nd Floor, Thakurpukur, Kolkata, West Bengal",
    },

    // Karnataka (2)
    {
      id: "ka-1",
      name: "Sarva Bharatiya Shiksha Peeth",
      state: "Karnataka",
      address:
        "Near S.K. Choultary, Devanur Main Road, Vijaya Nagara, Tumkur, Karnataka",
    },
    {
      id: "ka-2",
      name: "Global Human Peace University",
      state: "Karnataka",
      address:
        "#1035, 4th Block, Near Golden Heights, Dr. Rajkumar Road, Rajaji Nagar, Bengaluru, Karnataka",
    },

    // Arunachal Pradesh (1)
    {
      id: "ar-1",
      name: "Indian Institute of Alternative Medicine",
      state: "Arunachal Pradesh",
      address: "130/A, Secretariat S.O., Arunachal Pradesh",
    },

    // Haryana (1)
    {
      id: "hr-1",
      name: "Magic & Art University",
      state: "Haryana",
      address: "308A, Dashmesh Plaza, Mathura Road, Faridabad, Haryana",
    },

    // Jharkhand (1)
    {
      id: "jh-1",
      name: "Daksh University (Vocational and Life Skill Education)",
      state: "Jharkhand",
      address: "Bhaskar Path, New Pundag, Masihi Badi, Ranchi, Jharkhand",
    },

    // Rajasthan (1)
    {
      id: "rj-1",
      name: "Rajiv Gandhi Institute of Technology and Management",
      state: "Rajasthan",
      address: "Mansa Chowk, Bhiwadi, Dist. Alwar, Rajasthan",
    },
  ];

export const HRD_ELIGIBILITY_RULES = [
  {
    category: "UGC Central / State / Deemed Universities (Regular Mode)",
    hrdEligible: "Yes — Full State HRD & Delhi SDM eligible",
    meaApostille: "Eligible for MEA Apostille & Embassy Legalization",
    gulfNote:
      "Accepted by Qatar, UAE, Saudi Arabia (Mosadaqa/QVP), Kuwait, Oman, and European universities.",
  },
  {
    category: "UGC-DEB Approved Distance / Open Universities (e.g., IGNOU)",
    hrdEligible: "Conditional — State HRD varies by state; MEA eligible",
    meaApostille: "Eligible for MEA Apostille (Hague countries)",
    gulfNote:
      "Warning: Qatar & Saudi Arabia frequently reject distance/correspondence degrees for work visas even with MEA attestation. Verify employer rules first.",
  },
  {
    category: "AICTE / State Technical Board Diplomas (Polytechnic / ITI)",
    hrdEligible: "State Technical Board / HRD verification required",
    meaApostille: "Eligible for MEA Apostille & Embassy Attestation",
    gulfNote:
      "Must be issued by a recognized State Board of Technical Education or NCVT; private unrecognised institute diplomas are rejected by HRD.",
  },
  {
    category: "Autonomous Private Institutes (Non-UGC / Unaffiliated)",
    hrdEligible: "Not eligible for State HRD",
    meaApostille: "Usually rejected at State HRD; only AICTE PGDM may qualify",
    gulfNote:
      "Verify AIU Equivalence Certificate or AICTE approval before paying attestation fees.",
  },
  {
    category: "UGC-Listed Fake / Unrecognised Universities (Section 22 Violation)",
    hrdEligible: "Strictly Rejected — Zero legal authority to grant degrees",
    meaApostille: "Ineligible for State HRD, MEA, Mosadaqa, WES, or Embassies",
    gulfNote:
      "Never pay any agent claiming they can 'manage' HRD or Embassy stamping for a UGC fake university degree.",
  },
];

export const UGC_FAKE_UNIVERSITIES_FAQS: ReadonlyArray<{
  question: string;
  answer: string;
}> = [
  {
    question:
      "Can a degree from a UGC-listed fake university be attested by State HRD, MEA, or a foreign embassy?",
    answer:
      "No. Under Section 22 of the UGC Act, 1956, institutions on the UGC Fake Universities list have no legal authority to confer degrees. State HRD departments, MEA New Delhi, Saudi Mosadaqa/QVP, WES, and foreign embassies will reject such certificates outright.",
  },
  {
    question:
      "How can I verify if my Indian university is UGC-approved before paying for HRD or Apostille?",
    answer:
      "Visit the official University Grants Commission portal (ugc.gov.in) and check the Central, State, Private, or Deemed University registries under Section 2(f) and Section 3. For distance programs, also confirm UGC-DEB (Distance Education Bureau) recognition for your exact admission year.",
  },
  {
    question:
      "Will Qatar or Saudi Arabia accept my UGC-approved distance education degree?",
    answer:
      "Even when a distance university (like IGNOU or state open universities) is genuinely UGC-DEB recognized in India, Qatar Embassy/MOFA and Saudi Arabian authorities strictly require regular full-time attendance (with bona fide letters) for most professional employment visas. Always confirm with your overseas employer before starting attestation.",
  },
  {
    question:
      "What is the difference between a fake university and a genuine university facing a State HRD delay?",
    answer:
      "A genuine UGC-recognized university can still experience slow State HRD verification (2–6 weeks) simply due to registrar backlogs or manual dispatch. A fake university is legally unrecognised under the UGC Act and can never pass registrar verification.",
  },
  {
    question:
      "Can I get my certificate pre-checked before couriering my original degree?",
    answer:
      "Yes. You can share a clear front-and-back photo of your degree and final marksheet via WhatsApp with Fatima Global Attestation for a free pre-check of university eligibility, issuing state HRD rules, and destination country acceptance before sending originals.",
  },
];
