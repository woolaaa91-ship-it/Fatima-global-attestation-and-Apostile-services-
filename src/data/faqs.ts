/**
 * FATIMA GLOBAL ATTESTATION - Comprehensive SEO FAQs Covering All Website Services
 * Covers:
 * 1. MEA Hague Apostille & Delhi SDM / State HRD Attestation
 * 2. Degree Certificate Apostille & e-Sanad Digital Verification
 * 3. UAE MOFA, Saudi Arabia, Qatar, Kuwait & Foreign Embassy Legalization
 * 4. Saudi Arabia Death Claim, Legal Heir (Warisa), Wakala POA & GOSI Benefits
 * 5. Commercial Document Attestation & Chamber of Commerce (PHDCCI / FICCI)
 * 6. Certified, Sworn & Regional-to-English Document Translation Services
 * 7. Notary Public Attestation & Student/Work Visa Document Checklists
 * 8. Quotes, PAN-India Courier Safety & Live FGA-2026 Order Tracking
 */

export type FAQCategory =
  | "Apostille & SDM"
  | "Embassy & Translation"
  | "Commercial"
  | "General"
  | "Process & Quotes"
  | "Saudi Death Claim";

export interface FAQItem {
  id: string;
  category: FAQCategory;
  serviceTag?: string;
  question: string;
  answer: string;
}

import {
  CONSULTANT_Q1_COURIER_SAFETY,
  CONSULTANT_Q2_MEA_FEE,
  CONSULTANT_Q3_TIMELINES,
  CONSULTANT_Q4_LAMINATION,
  CONSULTANT_Q5_SDM_VS_HRD,
  CONSULTANT_Q6_VISIT_MEA,
  CONSULTANT_Q7_SPELLING_MISTAKE,
  CONSULTANT_Q8_TRACKING_ID,
  CONSULTANT_Q9_GOV_AGENCY,
  CONSULTANT_Q10_ESANAD_ONLINE,
} from "./consultantFaqs.ts";

export const GENERAL_FAQS: FAQItem[] = [
  // === TOP TRUST & TRANSPARENCY FAQs (Q1, Q2, Q3, Q6) ===
  {
    id: "faq-1",
    category: "Process & Quotes",
    serviceTag: "Courier Safety & Unboxing Proof",
    question: CONSULTANT_Q1_COURIER_SAFETY.question,
    answer: CONSULTANT_Q1_COURIER_SAFETY.answer,
  },
  {
    id: "faq-2",
    category: "Process & Quotes",
    serviceTag: "Official MEA Fee & Transparency",
    question: CONSULTANT_Q2_MEA_FEE.question,
    answer: CONSULTANT_Q2_MEA_FEE.answer,
  },
  {
    id: "faq-3",
    category: "Process & Quotes",
    serviceTag: "Realistic Attestation Timelines",
    question: CONSULTANT_Q3_TIMELINES.question,
    answer: CONSULTANT_Q3_TIMELINES.answer,
  },
  {
    id: "faq-4",
    category: "Process & Quotes",
    serviceTag: "Authorized Delhi Submission",
    question: CONSULTANT_Q6_VISIT_MEA.question,
    answer: CONSULTANT_Q6_VISIT_MEA.answer,
  },

  // === 1. MEA APOSTILLE, DEGREE HRD & DELHI SDM SERVICES ===
  {
    id: "faq-mea-overview",
    category: "Apostille & SDM",
    serviceTag: "MEA Hague Apostille",
    question:
      "What is an MEA Apostille in India, and which countries accept it?",
    answer:
      "An Apostille is an official computer-generated square sticker affixed by the Ministry of External Affairs (MEA), Government of India, under the 1961 Hague Apostille Convention. It contains a unique e-Sanad registration number and QR code that verifies the authenticity of your Indian educational, personal, or commercial document across 120+ Hague member countries where the treaty is mutually in force with India—including Italy, Austria, France, Netherlands, Spain, Portugal, Poland, Lithuania, the UK, USA, Canada, Australia, New Zealand, South Korea, and Japan—without needing separate embassy attestation. (Note: Due to formal HCCH Article 12 treaty objections, Indian MEA Apostilles are NOT accepted by Germany or Mainland China.)",
  },
  {
    id: "faq-apostille-vs-attestation",
    category: "General",
    serviceTag: "Apostille vs. Attestation",
    question:
      "What is the difference between MEA Apostille and Embassy Attestation?",
    answer:
      "The difference depends entirely on your destination country:\n• MEA Apostille (Sticker): Accepted in 125+ Hague Convention member countries mutually in force with India (such as Italy, Austria, France, Netherlands, Spain, UK, USA, Canada, Australia, Bahrain, Oman for personal/educational records, Algeria since Jul 9, 2026, and Vietnam since Sept 11, 2026).\n• MEA Normal Attestation + Embassy Legalization (Ink Stamps): Required for Non-Hague & bilateral-exception countries (such as the UAE, Saudi Arabia, Qatar, Kuwait, Mainland China, Egypt, Malaysia, Thailand until Feb 28, 2027, Taiwan, and Oman commercial/customs invoices & COO under HCCH Art. 1(3)) where the destination Embassy in New Delhi (and MOFA abroad for Gulf states) must stamp the document.\n• Germany Exception (HCCH Article 12 Objection): Germany does not accept Indian MEA Apostilles; students require mandatory APS India verification, while civil/legal records follow German Mission verification rules.",
  },
  {
    id: "faq-sdm-vs-hrd",
    category: "Apostille & SDM",
    serviceTag: "SDM Route vs. State HRD Verification",
    question: CONSULTANT_Q5_SDM_VS_HRD.question,
    answer: CONSULTANT_Q5_SDM_VS_HRD.answer,
  },
  {
    id: "faq-degree-apostille",
    category: "Apostille & SDM",
    serviceTag: "Degree Certificate Apostille",
    question:
      "How do I get my Indian University Degree Certificate and Marksheets apostilled for study or work abroad?",
    answer:
      "To apostille a Degree Certificate, Diploma, or Transcripts from India:\n1) Share a clear scan of your degree and passport copy on WhatsApp for a pre-submission audit.\n2) Depending on your destination country's rule, your degree undergoes either Delhi SDM verification (fast 2–4 working days) or State HRD / e-Sanad university verification.\n3) The Ministry of External Affairs (MEA) affixes the official QR-coded Hague Apostille sticker on the reverse of the original degree.\n4) If your destination is Italy, Spain, France, or Portugal, we also coordinate required Sworn/Certified Translations after the Apostille (for Germany, which does not accept Indian MEA Apostille under HCCH Art. 12, we guide you on APS India / Anabin / ZAB & Sworn German Translations).",
  },
  {
    id: "faq-5",
    category: "Apostille & SDM",
    serviceTag: "Laminated Degree Preparation",
    question: CONSULTANT_Q4_LAMINATION.question,
    answer: CONSULTANT_Q4_LAMINATION.answer,
  },

  // === 2. e-SANAD DIGITAL VERIFICATION, IDENTITY & NOTARY SERVICES ===
  {
    id: "faq-6",
    category: "General",
    serviceTag: "e-Sanad Digital Apostille",
    question: CONSULTANT_Q10_ESANAD_ONLINE.question,
    answer: CONSULTANT_Q10_ESANAD_ONLINE.answer,
  },
  {
    id: "faq-gov-identity",
    category: "General",
    serviceTag: "Independent Private Agency",
    question: CONSULTANT_Q9_GOV_AGENCY.question,
    answer: CONSULTANT_Q9_GOV_AGENCY.answer,
  },
  {
    id: "faq-7",
    category: "General",
    serviceTag: "Notary Public Services",
    question:
      "What documents are covered under Notary Public Attestation Services in Delhi?",
    answer:
      "Notary Public attestation is the foundational legal step executed by a licensed Advocate Notary in India. We assist with drafting, stamp-paper execution, and notarization for:\n• Single Status / Unmarried (Bachelorhood) Affidavits for marriage abroad\n• Name Mismatch / One-and-the-Same Person Affidavits\n• Date & Place of Birth Affidavits\n• Sponsorship & Financial Support Declarations for Student Visas\n• General & Special Powers of Attorney (POA / Wakala)\n• True-copy notarization of Passports, Experience Certificates, and Translations prior to SDM and MEA authentication.",
  },

  // === 3. UAE MOFA, SAUDI ARABIA, QATAR, KUWAIT & EMBASSY LEGALIZATION ===
  {
    id: "faq-8",
    category: "Embassy & Translation",
    serviceTag: "UAE Embassy & MOFA",
    question:
      "What is the complete process for UAE Embassy & MOFA Attestation from India?",
    answer:
      "Because the United Arab Emirates (UAE) is not a member of the Hague Apostille Convention, Indian documents used for UAE employment visas, Golden Visas, family residence visas, or company formation must follow a mandatory 4-stage chain:\n1) Notary Public / Initial Verification in India\n2) Delhi SDM or State HRD / Chamber of Commerce Authentication\n3) Ministry of External Affairs (MEA) Normal Attestation Stamp in New Delhi\n4) UAE Embassy Legalization in New Delhi / Mumbai, followed by final UAE Ministry of Foreign Affairs (MOFA) attestation.",
  },
  {
    id: "faq-9",
    category: "Embassy & Translation",
    serviceTag: "Saudi Arabia Attestation",
    question:
      "Does Saudi Arabia accept an MEA Apostille sticker, or is Saudi Embassy Attestation still required?",
    answer:
      "No — do NOT pay for an MEA Apostille sticker for Saudi Arabia without checking first. Although Saudi Arabia joined the Hague Apostille Convention in December 2022 (with no HCCH Article 12 objection from India), in practice Saudi work/family visa filings, Cultural Attaché (Mosadaqa/QVP), Tasheer, and the Royal Saudi Embassy New Delhi still require full Embassy Legalization + Saudi MOFA (SAR 30) rather than an Indian MEA Apostille. Regular educational degrees require the full 5-step chain: State HRD (SDM is not accepted) → MEA Normal Attestation → Saudi Cultural Attaché → Royal Embassy of Saudi Arabia (New Delhi) → Saudi MOFA (SAR 30). Personal certificates (Marriage, Birth, PCC), Legal Heir (Warisana), Wakala POA, and commercial files also follow MEA Normal Attestation + Royal Saudi Embassy legalization + Saudi MOFA.",
  },
  {
    id: "faq-10",
    category: "Embassy & Translation",
    serviceTag: "Qatar, Kuwait & Embassy Legalization",
    question:
      "How does Embassy Legalization and MOFA Attestation work for Qatar, Kuwait, Egypt, Malaysia, and Taiwan?",
    answer:
      "For Non-Hague destinations such as Qatar, Kuwait, Egypt, Malaysia, and Taiwan (as well as UAE, Saudi Arabia, and Mainland China), an Apostille sticker is not valid. Your original document must first receive Issuing-State HRD (strictly mandatory for Qatar, Kuwait, and Saudi educational degrees — Delhi SDM is rejected; Qatar also enforces the 3-Document Bundle of Degree + Final Marksheets + University Bonafide Letter), Home Dept / SDM (for personal documents), or Chamber authentication (for commercial documents), followed by an MEA Normal Attestation ink stamp in New Delhi (₹0 statutory MEA fee) and Foreign Embassy legalization. (Note: Bahrain, Algeria, and Vietnam are Hague Apostille Convention members and accept an MEA Apostille sticker.)",
  },

  // === 4. SAUDI ARABIA DEATH CLAIM, LEGAL HEIR (WARISA), WAKALA POA & GOSI ===
  {
    id: "faq-11",
    category: "Saudi Death Claim",
    serviceTag: "Saudi Death Claim & Warisa",
    question:
      "What documents are required from India for a Saudi Arabia Death Claim, Legal Heir (Warisa), and GOSI compensation?",
    answer:
      "When an Indian national passes away in Saudi Arabia, the family in India must prepare a legally attested dossier to claim end-of-service benefits, unpaid salary, GOSI (General Organization for Social Insurance) pension/compensation, or traffic/workplace blood money (Diyah). The core documents required from India are:\n1) Official Legal Heir / Surviving Family Member Certificate (Warisa) issued by the Tehsildar, SDM, District Collector, or Civil Court.\n2) Special Power of Attorney (Wakala / Shariah POA) signed by all adult legal heirs appointing a trusted representative in Saudi Arabia.\n3) Guardianship Certificate (Wilayah) if minor children are among the heirs.\n4) Death Certificate, Police/Hospital Report, Passport copies, and Bank IBAN details.\nAll Indian documents must undergo SDM/Home Department authentication, MEA Attestation, certified Arabic Translation, and Royal Embassy of Saudi Arabia Legalization in New Delhi.",
  },
  {
    id: "faq-12",
    category: "Saudi Death Claim",
    serviceTag: "Wakala POA Attestation",
    question:
      "How is a Wakala (Power of Attorney) prepared and attested in India for use in Saudi Arabia Courts or GOSI?",
    answer:
      "A Wakala (Power of Attorney) for Saudi Arabia must clearly list the exact names and passport/Aadhaar numbers of all legal heirs in India and the Iqama/National ID number of the appointed attorney (Wakeel) in Saudi Arabia, along with specific powers to follow up with Saudi Labor Courts, Traffic Police, GOSI, and banks. Once executed before a Notary, we coordinate SDM/State Home Department verification, MEA Attestation, accurate Arabic legal translation, and Royal Embassy of Saudi Arabia attestation from our New Delhi desk.",
  },

  // === 5. COMMERCIAL DOCUMENT ATTESTATION & CHAMBER OF COMMERCE ===
  {
    id: "faq-13",
    category: "Commercial",
    serviceTag: "Commercial & Chamber Attestation",
    question:
      "How does Commercial Document Attestation work through the Chamber of Commerce and MEA?",
    answer:
      "All business, corporate, and export documents—such as Commercial Invoices, Certificates of Origin (COO), Packing Lists, Board Resolutions, Certificates of Incorporation (COI), Memorandum & Articles of Association (MOA/AOA), Agency Agreements, and Corporate Powers of Attorney—must first be verified and stamped by a recognized Indian Chamber of Commerce (such as PHDCCI, FICCI, ASSOCHAM, or FIEO). After Chamber endorsement, the document is submitted to the MEA for either a Commercial Hague Apostille sticker (for Hague countries) or MEA Normal Attestation + Foreign Embassy Legalization (for UAE, Saudi Arabia, Qatar, Kuwait, Egypt, and Oman customs/trade Invoices & COO excluded from Apostille under HCCH Art. 1(3)).",
  },
  {
    id: "faq-14",
    category: "Commercial",
    serviceTag: "Commercial Requirements",
    question:
      "What supporting documents are needed from a company for Chamber of Commerce and MEA Commercial Attestation?",
    answer:
      "To process commercial documents, companies need to provide:\n1) Original commercial documents printed on official company letterhead, bearing the authorized director/signatory's ink signature and company rubber stamp on every page.\n2) Covering / Request Letter on company letterhead addressed to the Chamber of Commerce and MEA.\n3) Copy of the Company PAN Card, IEC (Import Export Code), or Certificate of Incorporation (COI) / GST Certificate.\n4) Self-attested Passport or PAN copy of the signing Director / Authorized Signatory.",
  },

  // === 6. DOCUMENT TRANSLATION SERVICES (SWORN, ARABIC & REGIONAL TO ENGLISH) ===
  {
    id: "faq-15",
    category: "Embassy & Translation",
    serviceTag: "Sworn vs. Certified Translation",
    question:
      "What is the difference between a Sworn Translation (Germany, France, Italy, Spain) and a Standard Certified Translation?",
    answer:
      "Different destination countries enforce strict rules on who can legally translate your documents:\n• Germany: Requires a 'Beeidigter Übersetzer' (Sworn court-appointed translator in Germany).\n• France: Requires a 'Traducteur Assermenté' (Sworn translator registered with a French Court of Appeal).\n• Spain: Requires a 'Traductor-Intérprete Jurado' (Sworn translator appointed by the Spanish Ministry of Foreign Affairs - MAEC).\n• Italy: Requires a 'Traduttore Giurato' or 'Asseverazione' (Sworn translation legalized for Italian Consulate / DOV / CIMEA).\n• UAE, Saudi Arabia & Qatar: Require Approved Legal Arabic Translation (often paired with Notary, SDM, MEA, and Embassy attestation).\n• USA, UK, Canada & Australia: Accept a standard Certified English Translation accompanied by a signed Translator's Affidavit.\nSubmitting a generic translation without the required sworn certification can cause visa rejection. We coordinate the exact required translation format for your destination.",
  },
  {
    id: "faq-16",
    category: "Embassy & Translation",
    serviceTag: "Regional Language to English",
    question:
      "My Birth, Marriage, or Degree Certificate is in Hindi, Urdu, Punjabi, Marathi, Gujarati, or Tamil. How do I get it apostilled?",
    answer:
      "The Ministry of External Affairs (MEA) and foreign embassies do not directly apostille or attest certificates written solely in regional Indian scripts without an English version. We first prepare an A4 mirror-layout Regional-to-English Translation (covering Hindi, Urdu, Punjabi, Marathi, Gujarati, Tamil, Telugu, Kannada, Malayalam, Bangla, Odia, and Assamese to English), cross-checking all name spellings against your Passport. The English translation is then notarized, authenticated by the SDM, and apostilled/attested by the MEA alongside your original certificate.",
  },

  // === 7. VISA DOCUMENT CHECKLISTS (STUDENT & WORK VISAS) ===
  {
    id: "faq-17",
    category: "General",
    serviceTag: "Student & Work Visa Checklists",
    question:
      "How do your Country Student Visa and Work Visa Document Checklists help Indian applicants?",
    answer:
      "Our Visa Checklists hub (/visa-checklist) provides country-by-country document preparation guides for 100+ countries (200+ Student & Work Visa checklists)—including Italy Student Visa (DOV / CIMEA), Germany Student & Opportunity Card / EU Blue Card, Israel B/1 Work Visa (PCC & Medical rules), France Campus France, Spain BLS, Poland, Lithuania, Portugal, Greece, UK, USA, UAE, and Saudi Arabia. Note that we are a document authentication, apostille, attestation, and translation agency (not a visa grant agent or job recruiter)—we help you prepare, apostille, attest, and translate your mandatory civil, educational, and police clearance documents so your VFS or Embassy file is 100% compliant.",
  },

  // === 8. PROCESS, QUOTES, COURIER SAFETY & FGA LIVE ORDER TRACKING ===
  {
    id: "faq-18",
    category: "Process & Quotes",
    serviceTag: "Original vs. Scan Copy",
    question:
      "Do I need to send my original physical certificate, or can the process be done on a scanned copy?",
    answer:
      "It depends on the service and destination country:\n• Original Physical Certificate Required: For MEA Hague Apostille stickers, State HRD, and Gulf Embassy Legalization (UAE, Saudi Arabia, Qatar, Kuwait), the government stamps the backside of the original physical document.\n• Scan Copy Accepted: For standalone Certified Document Translations, e-Sanad digital checks, and specific commercial or affidavit copia attested routes, clear PDF scans are sufficient.\nAlways send a clear scan on WhatsApp (+91 93108 62661) first for a Pre-Submission Scan Audit before couriering any original document.",
  },
  {
    id: "faq-19",
    category: "Process & Quotes",
    serviceTag: "FGA Live Tracking Updates",
    question: CONSULTANT_Q8_TRACKING_ID.question,
    answer: CONSULTANT_Q8_TRACKING_ID.answer,
  },
  {
    id: "faq-20",
    category: "Process & Quotes",
    serviceTag: "Sticker Verification",
    question: "How can I verify that my MEA Apostille sticker is genuine?",
    answer:
      "You can verify your MEA Apostille sticker yourself in seconds:\n\n• Scan the QR Code: Every MEA Hague Apostille sticker carries a scannable QR code linking to the official Government of India record.\n• Verify on e-Sanad: Enter your Document ID (next to 'no.') on Check Status (esanad.nic.in/checkStatus) or your Apostille Number on e-Register (esanad.nic.in/eregister), or follow our step-by-step verification guide (/verify/apostille-certificate).",
  },
  {
    id: "faq-21",
    category: "Apostille & SDM",
    serviceTag: "Name Spelling & Scan Audit",
    question: CONSULTANT_Q7_SPELLING_MISTAKE.question,
    answer: CONSULTANT_Q7_SPELLING_MISTAKE.answer,
  },
  {
    id: "faq-22",
    category: "Process & Quotes",
    serviceTag: "Urgent VFS Slot vs. Slow HRD",
    question:
      "My VFS or Embassy visa appointment is in 5 to 7 days, and State HRD takes 3–4 weeks. What should I do?",
    answer:
      "We know how stressful it is when your university admission letter or job contract arrives late and your VFS slot is right around the corner. For over 90% of standard Hague and corporate destinations (including USA, UK, Canada, France, Spain, Netherlands, Poland, Australia, Oman, Bahrain, and standard UAE corporate/personal visas), our fast-track New Delhi SDM + MEA Apostille/Attestation route completes in just 2 to 3 working days where State HRD is not mandated. (Note: Qatar Embassy degrees, Saudi Cultural Attaché degrees, Kuwait degrees, and strict Italy DOV degrees strictly mandate Issuing-State HRD, while Germany uses APS India / Anabin H+ / ZAB instead of Indian MEA Apostille.) Message us your destination country and appointment date on WhatsApp so we can confirm the fastest compliant route immediately.",
  },
  {
    id: "faq-23",
    category: "Apostille & SDM",
    serviceTag: "Validity & Expiry Date",
    question:
      "Does an MEA Attestation or Hague Apostille stamp have an expiry date?",
    answer:
      "The MEA Apostille sticker or Normal Attestation stamp itself does NOT have a printed expiry date on educational degrees, diplomas, mark sheets, birth certificates, or marriage certificates—once authenticated on the original certificate, it remains valid permanently. However, for time-bound personal or commercial documents (such as a Police Clearance Certificate / PCC, Single Status Affidavit, Medical Fitness Certificate, or Commercial POA), foreign embassies and immigration authorities typically require the certificate and its attestation to be issued within the last 3 to 6 months.",
  },
  {
    id: "faq-24",
    category: "Process & Quotes",
    serviceTag: "MEA Statutory Rules",
    question:
      "Does the MEA legalize plain photocopies, and what happens if a submitted document is found to be fake or forged?",
    answer:
      "As per strict Ministry of External Affairs (MEA) statutory rules:\n1) Original Documents Only: The MEA does not legalize or attest plain photocopies of educational or personal certificates. Stamps and stickers are applied only after proper Regional/State authentication (HRD/SDM/Home Dept/Chamber of Commerce).\n2) Strict Anti-Forgery Policy: If a document or prior seal is found to be fake, altered, or forged, the document is liable to be seized by the Ministry of External Affairs (MEA) and legal action may be initiated against the applicant. Service charges are strictly non-refundable in cases of forged documents—which is why our New Delhi desk performs a mandatory Pre-Submission Scan Check before accepting any physical file.",
  },
  {
    id: "faq-25",
    category: "Apostille & SDM",
    serviceTag: "Italy & Germany Student Visas",
    question:
      "Is SDM attestation accepted for Italy or Germany student visas?",
    answer:
      "Both countries have distinct strict rules:\n• Italy Student Visas (DOV & CIMEA): While SDM + MEA Apostille may be accepted by some Italian universities for direct enrollment or personal birth/income papers, the Italian Embassy/Consulate in New Delhi and VFS Declaration of Value (DOV) / CIMEA workflows often prefer or explicitly ask for State HRD authentication prior to MEA Apostille on academic degrees.\n• Germany Student Visas (Article 12 Objection & APS): Germany maintains an active HCCH Article 12 objection to Indian Apostilles, so standard MEA Apostille (via SDM or HRD) is NOT recognized by German authorities. Indian students applying to German universities must complete mandatory APS India academic verification (aps-india.de) rather than Apostille.",
  },
  {
    id: "faq-26",
    category: "Apostille & SDM",
    serviceTag: "Delhi SDM vs. State HRD",
    question:
      "What is the difference between Delhi SDM and State HRD attestation for Gulf countries?",
    answer:
      "Both SDM (Sub-Divisional Magistrate, New Delhi) and State HRD (Higher Education Department of the degree-issuing state) serve as the pre-authentication step before MEA New Delhi stamping:\n• Delhi SDM Route (2–3 working days): Widely accepted for UAE (Dubai/Abu Dhabi corporate visas where MOE equivalency is not demanded), Oman, Bahrain, and Qatar personal civil certificates (Birth/Marriage) when State HRD/Home is not strictly mandated.\n• State HRD Route (15–30 working days): Verified directly through the home state Education Department and the awarding university. State HRD is mandatory for Qatar Embassy educational degrees (along with University Bonafide Letter + Final Marksheet), Kuwait Embassy degree attestation, Saudi Cultural Attaché / Mosadaqa / QVP degree categories, UAE MOE Equivalency / Golden Visa, and nursing/medical licensing authorities across the GCC.",
  },
  {
    id: "faq-27",
    category: "Embassy & Translation",
    serviceTag: "France & Germany Sworn Translators",
    question:
      "Do I need a sworn translator for France or Germany?",
    answer:
      "Often yes, depending on the receiving authority:\n• For France: Municipal Mairies (marriage), Prefectures (residency/citizenship), OFII, and CAF frequently require translations stamped by a French Court-authorized sworn translator ('Traducteur Assermenté') after your Indian original carries the MEA Hague Apostille.\n• For Germany: German Standesamt registries, Ausländerbehörde offices, and licensing boards generally request translations by a court-appointed 'Beeidigter Übersetzer' in Germany or Embassy-recognized certified translation. Send us a WhatsApp scan first so we confirm whether certified translation in India or sworn translation abroad is required for your submission.",
  },
  {
    id: "faq-28",
    category: "Process & Quotes",
    serviceTag: "Apostille & Attestation Charges",
    question:
      "What are the total Apostille and Embassy Attestation charges in India, and how is pricing calculated?",
    answer:
      "Every fee is broken down clearly in writing before you send any document:\n• Official MEA Government Statutory Fee: ₹50 per document for an MEA Hague Apostille sticker and ₹0 for MEA Normal Attestation.\n• Pre-Authentication & Outsourcing Costs: State HRD / Delhi SDM / Home Department / Chamber of Commerce fees, authorized MEA outsourcing center handling charges, and Foreign Embassy + MOFA consular fees (for Non-Hague countries like UAE, Saudi Arabia, Qatar, and Kuwait).\n• Transparent Written Quote: Because embassy consular fees and state HRD charges vary by country and issuing state, share your document scan and destination country on WhatsApp to receive an exact, all-inclusive fee breakdown with zero hidden charges.",
  },
  {
    id: "faq-29",
    category: "Apostille & SDM",
    serviceTag: "Police Clearance Certificate (PCC)",
    question:
      "How do I get my Indian Police Clearance Certificate (PCC) apostilled or attested for work or immigration visas?",
    answer:
      "A Passport Seva Kendra (PSK) or Regional Passport Office (RPO) issued PCC is the cleanest and fastest format for international authentication—and because it is already issued by an MEA Central Government Passport Authority, it goes directly to MEA (no Notary or Delhi SDM required; only local State Police PCCs require State Home Dept / SDM):\n• For Hague Countries (Portugal, Poland, Italy, France, Spain, Netherlands, Israel, Australia, Oman, Vietnam, etc.): Completed via Direct MEA Hague Apostille sticker in 2–3 working days.\n• For Non-Hague & Embassy-Required Gulf Countries (UAE, Qatar, Kuwait, and Saudi Embassy filings): Completed via Direct MEA Normal Attestation + Destination Embassy Legalization.\nNote: Most embassies treat PCCs as valid for only 3 to 6 months from the issue date, so we prioritize express turnaround once your original PSK PCC is received.",
  },
  {
    id: "faq-30",
    category: "Apostille & SDM",
    serviceTag: "Birth & Marriage Certificates",
    question:
      "How do I get a Birth Certificate or Marriage Certificate apostilled or attested from India?",
    answer:
      "Municipal Corporation, Gram Panchayat, or Registrar-issued Birth and Marriage Certificates are processed as personal civil documents:\n• Hague Convention Countries: Notary Public → Delhi SDM (or State Home Dept where requested) → MEA Hague Apostille Sticker (2–3 working days via SDM).\n• Gulf & Non-Hague Countries (UAE, Saudi Arabia, Qatar, Kuwait): Notary → SDM / State Home Dept → MEA Normal Attestation → Embassy Legalization → MOFA.\nBefore dispatching originals, share a WhatsApp scan so we check that parents' and spouses' spellings match your passports exactly.",
  },
  {
    id: "faq-31",
    category: "Embassy & Translation",
    serviceTag: "Saudi Cultural Attaché & QVP",
    question:
      "How does Saudi Cultural Attaché (SACM) and Embassy Attestation work for Indian degrees?",
    answer:
      "For Saudi Arabia work visas on Indian educational degrees (B.Tech, MBBS, MBA, Nursing, Diploma), standard Delhi SDM is NOT accepted by the Royal Embassy of Saudi Arabia. The mandatory sequence is:\n1) Issuing-State HRD authentication (from the state Education Department where your university is located)\n2) MEA Normal Attestation in New Delhi\n3) Saudi Cultural Attaché (SACM) verification (requiring original degree, final-year marksheets, job offer/contract copy, and passport)\n4) Royal Embassy of Saudi Arabia Legalization in New Delhi, followed by Saudi MOFA.\nWe also guide candidates on Saudi QVP (Qualification Verification Program) requirements before starting physical stamps.",
  },
  {
    id: "faq-32",
    category: "Saudi Death Claim",
    serviceTag: "GOSI & Death Claim Timeline",
    question:
      "How long does preparing and attesting Saudi Arabia Death Claim (Warisa / Wakala / GOSI) documents take in India?",
    answer:
      "Once your local Tehsildar/SDM/Court issues the Legal Heir Certificate (Warisa) and the adult heirs execute the Special Power of Attorney (Wakala), our New Delhi consular desk typically completes the full Indian authentication chain—Notary, SDM/Home Dept, MEA Attestation, Certified Arabic Legal Translation, and Royal Embassy of Saudi Arabia Legalization—within 5 to 8 working days. We handle bereaved family files with dedicated priority support and regular WhatsApp status updates at every stage.",
  },
  {
    id: "faq-33",
    category: "Commercial",
    serviceTag: "Export Invoices & COO Attestation",
    question:
      "Can you attest Commercial Invoices, Certificates of Origin (COO), and Free Sale Certificates urgently for export shipments?",
    answer:
      "Yes. We coordinate fast-track Chamber of Commerce endorsement (PHDCCI / FICCI / ASSOCHAM / FIEO) followed by MEA Commercial Apostille (for Hague countries) or MEA Normal Attestation + Embassy Legalization (for UAE, Saudi Arabia, Qatar, Kuwait, Egypt, Jordan, Iraq, and Oman Commercial Invoices / Certificates of Origin under HCCH Art. 1(3)). For urgent customs clearance shipments, Delhi Chamber + MEA Commercial Apostille can often be completed in 2 to 3 working days once signed letterhead originals and director KYC copies are received.",
  },
  {
    id: "faq-34",
    category: "General",
    serviceTag: "Avoid MEA & Embassy Rejection",
    question:
      "Why do MEA or Foreign Embassies reject Indian documents during apostille or attestation?",
    answer:
      "The five most common causes of government or embassy rejection are:\n1) Plastic Lamination: The MEA and Embassies cannot affix stamps or stickers onto laminated paper—lamination must be safely removed from the reverse side first.\n2) Name or DOB Mismatches: Spelling differences between your Degree/Birth/Marriage Certificate and your Passport.\n3) Wrong Pre-Authentication Route: Using Delhi SDM when State HRD is mandatory (such as Saudi Arabia, Qatar Embassy, or Kuwait degrees).\n4) Plain Photocopies or Unclear Seals: Submitting Xerox copies or faded university/registrar signatures.\n5) Unverified Translations: Submitting non-sworn translations to European embassies (France, Germany, Italy, Spain).\nOur free Pre-Submission Scan Audit catches all five issues before you ever courier your original.",
  },
  {
    id: "faq-35",
    category: "Process & Quotes",
    serviceTag: "PAN-India Courier Pickup & Return",
    question:
      "I live outside Delhi (Mumbai, Bangalore, Hyderabad, Chennai, Pune, Kerala, Punjab). How do I send my documents safely?",
    answer:
      "Over 80% of our clients live outside Delhi NCR or abroad. After your free WhatsApp scan pre-check, we arrange doorstep pickup via Blue Dart / DTDC / DHL or guide you to dispatch directly to our New Delhi processing office. The moment your envelope arrives, we record a live unboxing photo/video, assign your unique FGA tracking ID, send scanned proofs of every completed stamp, and return your originals via insured, tamper-proof express courier anywhere in India or internationally.",
  },
  {
    id: "faq-36",
    category: "Process & Quotes",
    serviceTag: "Payment Terms & Transparency",
    question:
      "How do payment terms and billing work—do I pay everything upfront?",
    answer:
      "We follow a transparent, milestone-friendly payment process. You never pay anything for your initial WhatsApp document scan check or route assessment. Once you approve the written all-inclusive quotation and your originals arrive safely at our New Delhi desk (verified with arrival confirmation and your FGA tracking ID), statutory submission fees are initiated, and we share digital scans of your completed MEA Apostille or Embassy stamps with official e-Sanad verification instructions before final return courier dispatch.",
  },
];

