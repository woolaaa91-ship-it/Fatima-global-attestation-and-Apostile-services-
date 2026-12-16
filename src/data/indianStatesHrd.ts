export interface IndianStateOption {
  name: string;
  slug: string;
}

export interface StateHrdAuthorityProfile {
  stateLabel: string;
  hrdAuthorityName: string;
  nodalCity: string;
  homeDeptName: string;
  majorUniversities: string;
  hrdTimeline: string;
  sdmAlternativeNote: string;
}

// Complete Pan-India list of all 28 States + 8 Union Territories (36 total)
export const ALL_36_INDIAN_STATES_AND_UTS: IndianStateOption[] = [
  { name: "Andaman & Nicobar Islands", slug: "/locations/andaman-and-nicobar-islands" },
  { name: "Andhra Pradesh", slug: "/locations/andhra-pradesh" },
  { name: "Arunachal Pradesh", slug: "/locations/arunachal-pradesh" },
  { name: "Assam", slug: "/locations/assam" },
  { name: "Bihar", slug: "/locations/bihar" },
  { name: "Chandigarh", slug: "/locations/chandigarh" },
  { name: "Chhattisgarh", slug: "/locations/chhattisgarh" },
  { name: "Dadra & Nagar Haveli and Daman & Diu", slug: "/locations/dadra-and-nagar-haveli-and-daman-and-diu" },
  { name: "Delhi NCR", slug: "/locations/delhi" },
  { name: "Goa", slug: "/locations/goa" },
  { name: "Gujarat", slug: "/locations/gujarat" },
  { name: "Haryana", slug: "/locations/haryana" },
  { name: "Himachal Pradesh", slug: "/locations/himachal-pradesh" },
  { name: "Jammu & Kashmir", slug: "/locations/kashmir" },
  { name: "Jharkhand", slug: "/locations/jharkhand" },
  { name: "Karnataka", slug: "/locations/karnataka" },
  { name: "Kerala", slug: "/locations/kerala" },
  { name: "Ladakh", slug: "/locations/ladakh" },
  { name: "Lakshadweep", slug: "/locations/lakshadweep" },
  { name: "Madhya Pradesh", slug: "/locations/madhya-pradesh" },
  { name: "Maharashtra", slug: "/locations/maharashtra" },
  { name: "Manipur", slug: "/locations/manipur" },
  { name: "Meghalaya", slug: "/locations/meghalaya" },
  { name: "Mizoram", slug: "/locations/mizoram" },
  { name: "Nagaland", slug: "/locations/nagaland" },
  { name: "Odisha", slug: "/locations/odisha" },
  { name: "Puducherry", slug: "/locations/puducherry" },
  { name: "Punjab", slug: "/locations/punjab" },
  { name: "Rajasthan", slug: "/locations/rajasthan" },
  { name: "Sikkim", slug: "/locations/sikkim" },
  { name: "Tamil Nadu", slug: "/locations/tamil-nadu" },
  { name: "Telangana", slug: "/locations/telangana" },
  { name: "Tripura", slug: "/locations/tripura" },
  { name: "Uttar Pradesh", slug: "/locations/uttar-pradesh" },
  { name: "Uttarakhand", slug: "/locations/uttarakhand" },
  { name: "West Bengal", slug: "/locations/west-bengal" },
];

export function getStateHrdAuthorityProfile(
  cityName: string
): StateHrdAuthorityProfile {
  const key = cityName.toLowerCase();

  if (
    key.includes("lucknow") ||
    key.includes("uttar pradesh") ||
    key.includes("noida") ||
    key.includes("ghaziabad") ||
    key.includes("varanasi") ||
    key.includes("kanpur")
  ) {
    return {
      stateLabel: "Uttar Pradesh (Lucknow HRD Secretariat)",
      hrdAuthorityName:
        "Department of Higher Education, UP Secretariat (Vidhan Bhawan, Lucknow) & Directorate of Higher Education",
      nodalCity: "Lucknow, Uttar Pradesh",
      homeDeptName: "UP Home Department / General Administration (Lucknow)",
      majorUniversities:
        "Lucknow University, Dr. A.P.J. Abdul Kalam Technical University (AKTU), BHU Varanasi, AMU Aligarh, CCSU Meerut, CSJMU Kanpur, DDU Gorakhpur, MJPRU Bareilly, Integral University, Amity University Noida",
      hrdTimeline: "10–18 working days (depends on university registrar confirmation)",
      sdmAlternativeNote:
        "For UP degrees where the foreign employer or Hague university does not strictly mandate Lucknow State HRD, our Delhi SDM + MEA route completes in 2–3 working days.",
    };
  }

  if (key.includes("patna") || key.includes("bihar")) {
    return {
      stateLabel: "Bihar (Patna Vikash Bhawan HRD)",
      hrdAuthorityName:
        "Directorate of Higher Education, Education Department, Vikash Bhawan (New Secretariat, Patna)",
      nodalCity: "Patna, Bihar",
      homeDeptName: "Home (Special) Department, Government of Bihar (Patna)",
      majorUniversities:
        "Patna University, Magadh University (Bodh Gaya), LNMU Darbhanga, Babasaheb Bhimrao Ambedkar Bihar University (Muzaffarpur), Aryabhatta Knowledge University (AKU), TMBU Bhagalpur, Jai Prakash University",
      hrdTimeline: "12–20 working days (subject to university verification reply)",
      sdmAlternativeNote:
        "If Patna HRD takes too long for your visa slot, we also offer the 2–3 working day Delhi SDM + MEA route accepted across most Hague countries and standard UAE visas (note: Qatar and Saudi degrees strictly require Issuing-State HRD).",
    };
  }

  if (
    key.includes("mumbai") ||
    key.includes("pune") ||
    key.includes("maharashtra")
  ) {
    return {
      stateLabel: "Maharashtra (Mantralaya Mumbai HRD)",
      hrdAuthorityName:
        "Department of Higher & Technical Education, Mantralaya (Madam Cama Road, Mumbai)",
      nodalCity: "Mumbai, Maharashtra",
      homeDeptName: "Home Department / General Administration Dept (Mantralaya, Mumbai)",
      majorUniversities:
        "University of Mumbai, Savitribai Phule Pune University (SPPU), RTM Nagpur University, Symbiosis International, SNDT Women's University, Shivaji University Kolhapur, BAMU Aurangabad, MSBTE",
      hrdTimeline: "7–14 working days",
      sdmAlternativeNote:
        "Both authentic Mantralaya Mumbai HRD + MEA and the 2–3 working day Delhi SDM + MEA route are coordinated with doorstep courier pickup from Mumbai and Pune.",
    };
  }

  if (
    key.includes("kerala") ||
    key.includes("kochi") ||
    key.includes("kozhikode") ||
    key.includes("thiruvananthapuram")
  ) {
    return {
      stateLabel: "Kerala (NORKA-Roots HRD Attestation)",
      hrdAuthorityName:
        "NORKA-Roots (Department of Non-Resident Keralites Affairs — Thiruvananthapuram, Ernakulam/Kochi & Kozhikode Regional Centres)",
      nodalCity: "Thiruvananthapuram / Kochi / Kozhikode",
      homeDeptName: "Home Department, Government Secretariat (Thiruvananthapuram)",
      majorUniversities:
        "University of Kerala, Mahatma Gandhi (MG) University Kottayam, University of Calicut, CUSAT Kochi, APJ Abdul Kalam Technological University (KTU), KUHS Thrissur, Kannur University",
      hrdTimeline: "5–12 working days via NORKA-Roots",
      sdmAlternativeNote:
        "We coordinate both NORKA-Roots HRD + MEA Embassy Legalization (for Saudi, Kuwait, UAE, Qatar) and 2–3 working day Delhi SDM + MEA Apostille.",
    };
  }

  if (
    key.includes("hyderabad") ||
    key.includes("telangana") ||
    key.includes("andhra")
  ) {
    return {
      stateLabel: "Telangana & Andhra Pradesh (GAD / Secretariat HRD)",
      hrdAuthorityName:
        "General Administration Department (GAD) / Higher Education Secretariat (Hyderabad & Velagapudi/Amaravati) & e-Sanad Nodal Desk",
      nodalCity: "Hyderabad / Amaravati",
      homeDeptName: "General Administration Department (GAD NRI Cell)",
      majorUniversities:
        "Osmania University, JNTU Hyderabad (JNTUH), JNTU Kakinada (JNTUK), Andhra University Visakhapatnam, Kakatiya University Warangal, University of Hyderabad, SVU Tirupati, GITAM",
      hrdTimeline: "7–15 working days (online/offline university verification)",
      sdmAlternativeNote:
        "For urgent USA/Europe Apostille or standard UAE work visas, our 2–3 working day Delhi SDM + MEA route provides a rapid, legally valid alternative (note: Qatar and Saudi degrees strictly require Issuing-State HRD).",
    };
  }

  if (key.includes("chennai") || key.includes("tamil nadu")) {
    return {
      stateLabel: "Tamil Nadu (Fort St. George Secretariat HRD)",
      hrdAuthorityName:
        "Higher Education Department / Public (Foreigners) Department, Secretariat (Fort St. George, Chennai)",
      nodalCity: "Chennai, Tamil Nadu",
      homeDeptName: "Public (Foreigners) Department, Secretariat, Chennai",
      majorUniversities:
        "Anna University Chennai, University of Madras, Bharathiar University Coimbatore, Bharathidasan University Trichy, SRM Institute, VIT Vellore, Madurai Kamaraj University, Tamil Nadu Dr. M.G.R. Medical University",
      hrdTimeline: "10–18 working days (with university genuineness certificate)",
      sdmAlternativeNote:
        "When Tamil Nadu Secretariat HRD genuineness takes 2–3 weeks, ask our team whether your destination country accepts the 2–3 working day Delhi SDM + MEA route.",
    };
  }

  if (key.includes("bangalore") || key.includes("bengaluru") || key.includes("karnataka")) {
    return {
      stateLabel: "Karnataka (Bengaluru Higher Education / Regional Commissioner HRD)",
      hrdAuthorityName:
        "Department of Higher Education / Office of the Regional Commissioner (Shantinagar, Bengaluru)",
      nodalCity: "Bengaluru, Karnataka",
      homeDeptName: "Home Department, Vidhana Soudha / Vikasa Soudha, Bengaluru",
      majorUniversities:
        "Visvesvaraya Technological University (VTU Belagavi), Bangalore University, Rajiv Gandhi University of Health Sciences (RGUHS), University of Mysore, Manipal Academy (MAHE), Christ University, Jain University",
      hrdTimeline: "7–15 working days",
      sdmAlternativeNote:
        "We coordinate both Bengaluru Regional Commissioner HRD and the 2–3 working day Delhi SDM + MEA fast-track route with doorstep courier across Bengaluru.",
    };
  }

  if (
    key.includes("punjab") ||
    key.includes("chandigarh") ||
    key.includes("jalandhar") ||
    key.includes("ludhiana") ||
    key.includes("amritsar") ||
    key.includes("haryana") ||
    key.includes("gurugram") ||
    key.includes("gurgaon") ||
    key.includes("faridabad")
  ) {
    return {
      stateLabel: "Punjab, Haryana & Chandigarh (Higher Education HRD)",
      hrdAuthorityName:
        "Department of Higher Education (Sector 17, Chandigarh & Shiksha Sadan, Panchkula)",
      nodalCity: "Chandigarh / Panchkula",
      homeDeptName: "Home Department, Punjab / Haryana Civil Secretariat, Chandigarh",
      majorUniversities:
        "Panjab University Chandigarh, I.K. Gujral Punjab Technical University (PTU Jalandhar), Guru Nanak Dev University (GNDU Amritsar), Punjabi University Patiala, Lovely Professional University (LPU), Kurukshetra University, MDU Rohtak",
      hrdTimeline: "7–14 working days",
      sdmAlternativeNote:
        "For Europe study visas (Italy, Austria, Poland, Lithuania) and Gulf work visas, we also execute the 2–3 working day Delhi SDM + MEA route (plus APS & sworn German translation guidance for Germany).",
    };
  }

  if (key.includes("kolkata") || key.includes("west bengal")) {
    return {
      stateLabel: "West Bengal (Bikash Bhavan Salt Lake HRD)",
      hrdAuthorityName:
        "Department of Higher Education, Bikash Bhavan (Salt Lake City, Kolkata)",
      nodalCity: "Kolkata, West Bengal",
      homeDeptName: "Home & Hill Affairs Department (Nabanna / Writers' Buildings, Kolkata)",
      majorUniversities:
        "University of Calcutta, Jadavpur University, MAKAUT (formerly WBUT), University of Burdwan, University of Kalyani, Visva-Bharati, West Bengal University of Health Sciences",
      hrdTimeline: "10–18 working days",
      sdmAlternativeNote:
        "We handle both Bikash Bhavan Kolkata HRD coordination and 2–3 working day Delhi SDM + MEA verification.",
    };
  }

  if (
    key.includes("ahmedabad") ||
    key.includes("surat") ||
    key.includes("gujarat")
  ) {
    return {
      stateLabel: "Gujarat (Gandhinagar Commissionerate of Higher Education HRD)",
      hrdAuthorityName:
        "Commissionerate of Higher Education, Dr. Jivraj Mehta Bhavan / New Sachivalaya (Gandhinagar)",
      nodalCity: "Gandhinagar / Ahmedabad",
      homeDeptName: "General Administration Department (GAD), Sachivalaya, Gandhinagar",
      majorUniversities:
        "Gujarat University Ahmedabad, Gujarat Technological University (GTU), M.S. University of Baroda (Vadodara), Veer Narmad South Gujarat University (Surat), Saurashtra University, Nirma University",
      hrdTimeline: "7–14 working days",
      sdmAlternativeNote:
        "We support both Gandhinagar HRD + MEA and the 2–3 working day Delhi SDM + MEA route for Gujarat degrees.",
    };
  }

  if (key.includes("jaipur") || key.includes("rajasthan")) {
    return {
      stateLabel: "Rajasthan (Jaipur Higher Education HRD)",
      hrdAuthorityName:
        "Directorate of College Education (Shiksha Sankul, JLN Marg, Jaipur) & Higher Education Secretariat",
      nodalCity: "Jaipur, Rajasthan",
      homeDeptName: "Home Department, Government Secretariat, Jaipur",
      majorUniversities:
        "University of Rajasthan (Jaipur), Rajasthan Technical University (RTU Kota), RUHS Jaipur, Jai Narain Vyas University (Jodhpur), MLSU Udaipur, MDSU Ajmer, BITS Pilani",
      hrdTimeline: "8–16 working days",
      sdmAlternativeNote:
        "We coordinate both Jaipur HRD verification and the fast-track 2–3 working day Delhi SDM + MEA route.",
    };
  }

  if (key.includes("bhopal") || key.includes("madhya pradesh")) {
    return {
      stateLabel: "Madhya Pradesh (Bhopal Higher Education HRD)",
      hrdAuthorityName:
        "Department of Higher Education, Satpura Bhawan / Vallabh Bhawan (Bhopal)",
      nodalCity: "Bhopal, Madhya Pradesh",
      homeDeptName: "Home Department, Mantralaya (Vallabh Bhawan, Bhopal)",
      majorUniversities:
        "Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV Bhopal), Barkatullah University Bhopal, Devi Ahilya Vishwavidyalaya (DAVV Indore), Jiwaji University Gwalior, Rani Durgavati University Jabalpur",
      hrdTimeline: "8–15 working days",
      sdmAlternativeNote:
        "Choose between Bhopal State HRD + MEA or our 2–3 working day Delhi SDM + MEA route based on your embassy requirement.",
    };
  }

  if (
    key.includes("kashmir") ||
    key.includes("srinagar") ||
    key.includes("jammu")
  ) {
    return {
      stateLabel: "Jammu & Kashmir (Civil Secretariat Higher Education HRD)",
      hrdAuthorityName:
        "Higher Education Department, J&K Civil Secretariat (Srinagar / Jammu)",
      nodalCity: "Srinagar / Jammu",
      homeDeptName: "General Administration Department (GAD) / Home Department, J&K",
      majorUniversities:
        "University of Kashmir (Srinagar), University of Jammu, Islamic University of Science & Technology (IUST Awantipora), Cluster University Srinagar, SKUAST, NIT Srinagar",
      hrdTimeline: "10–18 working days",
      sdmAlternativeNote:
        "We assist students and professionals from Srinagar and Jammu with both J&K HRD + Saudi/UAE Embassy legalization and the 2–3 working day Delhi SDM + MEA route.",
    };
  }

  if (key.includes("goa")) {
    return {
      stateLabel: "Goa (Porvorim Higher Education HRD)",
      hrdAuthorityName:
        "Directorate of Higher Education, Government of Goa (SCERT Building, Alto-Porvorim, Goa)",
      nodalCity: "Panaji / Porvorim, Goa",
      homeDeptName: "Home Department (Secretariat, Porvorim, Goa)",
      majorUniversities:
        "Goa University (Taleigao Plateau), BITS Pilani Goa Campus, Goa Institute of Management (GIM), NIT Goa",
      hrdTimeline: "7–14 working days",
      sdmAlternativeNote:
        "We assist Goa degree holders with both Porvorim State HRD + MEA and the 2–3 working day Delhi SDM + MEA route for European (Portugal, Italy, France, Austria) and Gulf visas.",
    };
  }

  if (key.includes("bhubaneswar") || key.includes("odisha")) {
    return {
      stateLabel: "Odisha (Bhubaneswar Higher Education HRD)",
      hrdAuthorityName:
        "Department of Higher Education, Government of Odisha, Lok Seva Bhawan (Secretariat, Bhubaneswar)",
      nodalCity: "Bhubaneswar, Odisha",
      homeDeptName: "Home Department, Lok Seva Bhawan, Bhubaneswar",
      majorUniversities:
        "Utkal University (Bhubaneswar), Ravenshaw University (Cuttack), BPUT Rourkela, KIIT Deemed University, Siksha 'O' Anusandhan (SOA), Sambalpur University, Berhampur University, VSSUT Burla",
      hrdTimeline: "8–16 working days",
      sdmAlternativeNote:
        "Both Bhubaneswar State HRD verification and the 2–3 working day Delhi SDM + MEA fast-track route are coordinated with secure courier pickup from Bhubaneswar and Cuttack.",
    };
  }

  if (key.includes("guwahati") || key.includes("assam")) {
    return {
      stateLabel: "Assam & Northeast (Guwahati Higher Education HRD)",
      hrdAuthorityName:
        "Directorate of Higher Education, Government of Assam (Kahilipara, Guwahati)",
      nodalCity: "Guwahati, Assam",
      homeDeptName: "Home & Political Department, Assam Secretariat (Janata Bhawan, Dispur, Guwahati)",
      majorUniversities:
        "Gauhati University, Dibrugarh University, Tezpur University, Assam University (Silchar), Assam Science & Technology University (ASTU), Assam Don Bosco University, Assam Down Town University",
      hrdTimeline: "10–18 working days",
      sdmAlternativeNote:
        "For students from Assam traveling abroad, we handle both Guwahati HRD authentication and the fast-track 2–3 working day Delhi SDM + MEA Apostille route.",
    };
  }

  if (key.includes("dehradun") || key.includes("uttarakhand")) {
    return {
      stateLabel: "Uttarakhand (Dehradun Higher Education HRD)",
      hrdAuthorityName:
        "Directorate of Higher Education / Higher Education Secretariat (Subhash Road, Dehradun)",
      nodalCity: "Dehradun, Uttarakhand",
      homeDeptName: "Home Department, Uttarakhand Secretariat (4 Subhash Road, Dehradun)",
      majorUniversities:
        "Hemwati Nandan Bahuguna (HNB) Garhwal University, Kumaun University Nainital, Uttarakhand Technical University (UTU Dehradun), Graphic Era University, UPES Dehradun, DIT University, Gurukula Kangri Haridwar",
      hrdTimeline: "8–15 working days",
      sdmAlternativeNote:
        "We arrange doorstep courier pickup in Dehradun and Haridwar for both Uttarakhand State HRD and 2–3 working day Delhi SDM + MEA Apostille.",
    };
  }

  if (key.includes("shimla") || key.includes("himachal")) {
    return {
      stateLabel: "Himachal Pradesh (Shimla Higher Education HRD)",
      hrdAuthorityName:
        "Directorate of Higher Education, Government of Himachal Pradesh (Lalpani, Shimla)",
      nodalCity: "Shimla, Himachal Pradesh",
      homeDeptName: "Home Department, HP Civil Secretariat, Shimla",
      majorUniversities:
        "Himachal Pradesh University (HPU Shimla), HP Technical University (HPTU Hamirpur), Dr. Y.S. Parmar UHF Nauni, Jaypee University of Information Technology (Waknaghat), Shoolini University Solan",
      hrdTimeline: "8–16 working days",
      sdmAlternativeNote:
        "We handle both Shimla State HRD verification and the 2–3 working day Delhi SDM + MEA route with doorstep courier pickup across Himachal.",
    };
  }

  if (key.includes("ranchi") || key.includes("jharkhand")) {
    return {
      stateLabel: "Jharkhand (Ranchi Higher Education HRD)",
      hrdAuthorityName:
        "Department of Higher & Technical Education, Government of Jharkhand (Yojna Bhawan / Nepal House, Doranda, Ranchi)",
      nodalCity: "Ranchi, Jharkhand",
      homeDeptName: "Home, Prison & Disaster Management Department, Project Building, Dhurwa, Ranchi",
      majorUniversities:
        "Ranchi University, Birla Institute of Technology (BIT Mesra), Kolhan University Chaibasa, Vinoba Bhave University (VBU Hazaribagh), Sido Kanhu Murmu University (Dumka), Jharkhand University of Technology (JUT)",
      hrdTimeline: "10–18 working days",
      sdmAlternativeNote:
        "We coordinate both Ranchi State HRD verification and the 2–3 working day Delhi SDM + MEA fast-track route with courier pickup from Ranchi and Jamshedpur.",
    };
  }

  if (key.includes("raipur") || key.includes("chhattisgarh")) {
    return {
      stateLabel: "Chhattisgarh (Nawa Raipur Higher Education HRD)",
      hrdAuthorityName:
        "Directorate of Higher Education, Block-3, Indravati Bhawan (Nawa Raipur, Atal Nagar)",
      nodalCity: "Raipur / Nawa Raipur, Chhattisgarh",
      homeDeptName: "Home Department, Mahanadi Bhawan (Mantralaya, Nawa Raipur)",
      majorUniversities:
        "Pt. Ravishankar Shukla University (PRSU Raipur), Chhattisgarh Swami Vivekanand Technical University (CSVTU Bhilai), Bilaspur University (ABVV), Guru Ghasidas Vishwavidyalaya (GGU Bilaspur), ITM University Raipur",
      hrdTimeline: "8–16 working days",
      sdmAlternativeNote:
        "We support both Nawa Raipur State HRD authentication and the 2–3 working day Delhi SDM + MEA route with doorstep pickup in Raipur and Bhilai.",
    };
  }

  if (key.includes("delhi")) {
    return {
      stateLabel: "Delhi NCR (NCT of Delhi Higher Education HRD & SDM)",
      hrdAuthorityName:
        "Directorate of Higher Education, Govt. of NCT of Delhi (Muni Maya Ram Marg, Pitampura) & Delhi SDM Office",
      nodalCity: "New Delhi",
      homeDeptName: "Home Department / SDM (NCT of Delhi)",
      majorUniversities:
        "University of Delhi (DU), Jawaharlal Nehru University (JNU), Jamia Millia Islamia (JMI), GGSIPU (IP University), DTU, NSUT, Ambedkar University Delhi (AUD), NIFT Delhi, IGNOU, Jamia Hamdard, AIIMS",
      hrdTimeline: "5–10 working days (Delhi HRD) or 2–3 working days (Delhi SDM)",
      sdmAlternativeNote:
        "With our main coordination desk in Mayur Vihar Phase 1, New Delhi, we provide same-day pickup across Delhi NCR for both Delhi HRD and 2–3 day SDM + MEA routes.",
    };
  }

  return {
    stateLabel: `${cityName} State Higher Education (HRD) & SDM Desk`,
    hrdAuthorityName: `State Department of Higher Education (HRD Secretariat) covering ${cityName}`,
    nodalCity: cityName,
    homeDeptName: `State Home Department / General Administration Department (GAD) — ${cityName}`,
    majorUniversities: `All UGC/AICTE recognized State, Central, and Private Universities in ${cityName}`,
    hrdTimeline: "7–15 working days (State HRD) or 2–3 working days (Delhi SDM)",
    sdmAlternativeNote: `We coordinate both authentic State HRD verification for ${cityName} degrees and the fast-track 2–3 working day Delhi SDM + MEA route.`,
  };
}
