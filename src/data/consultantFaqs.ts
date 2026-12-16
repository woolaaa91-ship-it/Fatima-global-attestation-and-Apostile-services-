/**
 * FATIMA GLOBAL ATTESTATION — Human-Centered Senior Consultant FAQs (Q1–Q10)
 *
 * Canonical source of truth used across:
 * 1. Homepage & /faqs (Q1, Q2, Q3, Q6 + complete reference)
 * 2. Service & Country pages (Q4, Q5, Q7, Q10 — Degree Apostille, UAE, France, etc.)
 * 3. Tracking / Admin portals (Q8 — FGA Tracking ID & live updates)
 * 4. Footer & About Us page (Q9 — Independent Private Agency transparency)
 *
 * All answers are formatted with clean paragraph breaks and bullet points (\n\n + •)
 * for scannable mobile reading while keeping clean plain text for FAQPage JSON-LD.
 */

export interface ConsultantFaqEntry {
  question: string;
  answer: string;
}

// === HOMEPAGE FAQs (Trust & Transparency) ===

export const CONSULTANT_Q1_COURIER_SAFETY: ConsultantFaqEntry = {
  question:
    "Is it safe to send original documents via courier? What if they get lost?",
  answer:
    "We completely understand your concern—your original certificates represent your life's hard work, and we treat every document with the utmost care.\n\n• Insured Courier Only: We always recommend sending originals via an insured, trackable courier (like BlueDart or DTDC) packed inside a protective folder.\n• Live Unboxing Video Proof: The moment your parcel reaches our Mayur Vihar Phase 1, New Delhi desk, we record a continuous unboxing video and send it straight to you on WhatsApp.\n• 100% Peace of Mind: Alongside your unique FGA Tracking ID, you get clear visual confirmation that your irreplaceable originals are safe with us.",
};

export const CONSULTANT_Q2_MEA_FEE: ConsultantFaqEntry = {
  question: "What is the official MEA fee, and are there any hidden charges?",
  answer:
    "We believe in 100% transparency from your very first inquiry.\n\n• Official Government Fee: Under Government of India rules, the official MEA Apostille fee is just ₹50 per document.\n• What Our Fee Covers: The remaining amount you pay is for our professional coordination, pre-submission document checks, Delhi SDM or State HRD handling, document pickup, and secure return delivery.\n• Written Quote Upfront: Before you send anything to us, we give you a clear, all-inclusive quote in writing on WhatsApp—no hidden charges, ever.",
};

export const CONSULTANT_Q3_TIMELINES: ConsultantFaqEntry = {
  question: "How long does the attestation process take?",
  answer:
    "It honestly depends on the verification route required by your destination country and issuing university:\n\n• Fast-Track Delhi SDM Route (MEA Apostille): Takes 2–3 working days once your document reaches our desk.\n• State HRD Verification Route: Usually takes 7–10 working days depending on university and state department response times.\n• Gulf Countries (Embassy + MOFA): Typically takes 10–15 working days for the complete attestation chain.\n\nOnce we review a clear photo of your document on WhatsApp, we give you the most realistic timeline—never a false promise.",
};

export const CONSULTANT_Q6_VISIT_MEA: ConsultantFaqEntry = {
  question: "Do I need to visit the MEA office in Delhi personally?",
  answer:
    "No—there is no need to travel to Delhi, stand in long government queues, or deal with counter red tape.\n\n• Authorized Channel Submission: In fact, the Ministry of External Affairs (MEA) does not accept documents directly from individuals at its counter.\n• Pan-India Courier Convenience: Fatima Global Attestation acts as your authorized coordination channel in New Delhi. You can courier your documents safely from any corner of India (or from abroad), and we handle all the legwork in Delhi for you.",
};

// === SERVICE & COUNTRY PAGES FAQs (Technical & Lamination) ===

export const CONSULTANT_Q4_LAMINATION: ConsultantFaqEntry = {
  question: "My original degree is laminated. Will MEA reject it?",
  answer:
    "Please don't try to peel the lamination yourself at home! Forceful peeling can tear the paper and damage the university seal or ink, making your original certificate invalid.\n\n• Why Laminated Degrees Get Rejected: The MEA and foreign Embassies reject laminated documents because official Apostille stickers and stamps must bond directly onto paper—not plastic.\n• Safe Expert Removal: Our specialists use professional micro-thermal tools to safely remove lamination (or open a clean reverse stamping window) without any damage.\n• See Real Proof First: You can view our real Before & After lamination removal results right on our website (/guides/remove-lamination) before sending your degree.",
};

export const CONSULTANT_Q5_SDM_VS_HRD: ConsultantFaqEntry = {
  question: "Should I choose the SDM route or the State HRD route?",
  answer:
    "The right choice between the SDM Route and State HRD Verification depends strictly on your destination country and visa rules:\n\n• Delhi SDM Route (Faster): For most European countries (like France, Italy, Spain, and the Netherlands) or personal documents (Birth, Marriage, PCC), the Delhi SDM route is faster (2–3 working days) and widely accepted.\n• State HRD Verification (Mandatory for Specific Visas): If you are moving to Gulf countries (like the UAE or Saudi Arabia) with a university degree—especially for Ministry equivalency, Golden Visa, or regulated engineering/medical roles—strict State HRD verification from your university's state is often mandatory.\n\nJust share your destination country and visa category on WhatsApp—we check the latest visa rules and put you on the exact right path so you don't waste time or money.",
};

export const CONSULTANT_Q7_SPELLING_MISTAKE: ConsultantFaqEntry = {
  question:
    "Will my document be rejected if there is a spelling mistake in my name?",
  answer:
    "Yes, there is a real risk of rejection—immigration officers and embassies match every letter of your name, father's/mother's name, and passport details.\n\n• Use Our Pre-Submission Scan Review First: Never courier your physical document without checking first. Simply send us a clear photo on WhatsApp for a Pre-Submission Scan Review.\n• Catch Problems Before Paying: We inspect your name spellings, seals, and lamination condition upfront before you spend money on courier or government fees.\n• Practical Solutions: If a minor initial or spelling difference can be resolved with a legal One-and-the-Same Person Affidavit (SDM + MEA Apostille), we guide you cleanly; if a university correction is mandatory first, we tell you honestly.",
};

export const CONSULTANT_Q10_ESANAD_ONLINE: ConsultantFaqEntry = {
  question: "Can I get an apostille online through the e-Sanad portal?",
  answer:
    "Whether you can complete an e-Sanad digital apostille online depends on your university or education board:\n\n• When e-Sanad Works Online: If your university or board (such as CBSE or onboarded digital universities) is integrated with the e-Sanad repository, your certificate can be verified and apostilled digitally without submitting physical paper.\n• When Physical Processing Is Mandatory: Most state universities and municipal certificates are still not integrated with e-Sanad, which makes physical processing (SDM or State HRD + MEA Apostille) mandatory.\n\nSend us a clear photo of your document on WhatsApp—we will check your board or university's e-Sanad status for you in seconds.",
};

// === TRACKING / ADMIN PAGE FAQ (Logistics) ===

export const CONSULTANT_Q8_TRACKING_ID: ConsultantFaqEntry = {
  question:
    "How can I track my document? Do I have to call repeatedly for updates?",
  answer:
    "No—you never have to worry or call repeatedly to ask where your file has reached.\n\n• Instant FGA Tracking ID: The moment your document arrives at our New Delhi desk, we generate your unique FGA Tracking ID (for example, FGA-2026-1234) and share it with you on WhatsApp.\n• Live Stage-by-Stage Tracking: You can check real-time progress right on our website (/track-document) across every milestone—Received, SDM / State HRD Pre-Auth, MEA Apostille, Embassy / MOFA, and Courier Dispatch with AWB details.\n• Dedicated WhatsApp Desk: Our WhatsApp line is always open if you ever want a quick personal update or copy of your stamped document.",
};

// === FOOTER / ABOUT PAGE FAQ (Company Identity) ===

export const CONSULTANT_Q9_GOV_AGENCY: ConsultantFaqEntry = {
  question: "Are you a government department?",
  answer:
    "To be 100% honest and transparent with you: no, Fatima Global Attestation is an independent private documentation assistance agency, not a government department, MEA office, or foreign embassy.\n\n• Direct Authorized Channels: We work directly with authorized MEA submission channels, Delhi SDM, State HRD offices, Chambers of Commerce, and foreign embassies in New Delhi.\n• What You Pay For: While the official MEA stamp fee is ₹50 per document, our service fee covers expert document pre-checking, daily counter coordination, and secure courier logistics—saving you days away from work and costly trips to Delhi.",
};

export const TECHNICAL_SERVICE_COUNTRY_FAQS: ConsultantFaqEntry[] = [
  CONSULTANT_Q4_LAMINATION,
  CONSULTANT_Q5_SDM_VS_HRD,
  CONSULTANT_Q7_SPELLING_MISTAKE,
  CONSULTANT_Q10_ESANAD_ONLINE,
];

export const ABOUT_COMPANY_FAQS: ConsultantFaqEntry[] = [
  CONSULTANT_Q9_GOV_AGENCY,
  CONSULTANT_Q1_COURIER_SAFETY,
  CONSULTANT_Q2_MEA_FEE,
  CONSULTANT_Q6_VISIT_MEA,
];

export const COMPANY_IDENTITY_FAQ: ConsultantFaqEntry =
  CONSULTANT_Q9_GOV_AGENCY;

/**
 * Merges base FAQs with additional consultant FAQs without duplicating any question
 * or overlapping topic already covered in the target array.
 */
export function mergeFaqsWithoutDuplicates<
  T extends { question: string; answer: string }
>(
  baseFaqs: T[],
  additions: ConsultantFaqEntry[],
  skipPatterns?: Array<{ matchQuestion: RegExp; ifExistingMatches: RegExp }>
): Array<{ question: string; answer: string }> {
  const result: Array<{ question: string; answer: string }> = [...baseFaqs];
  const existingQuestionsLower = new Set(
    result.map((item) => item.question.trim().toLowerCase())
  );
  const combinedExistingQuestions = result
    .map((item) => item.question.toLowerCase())
    .join("\n");

  for (const candidate of additions) {
    const candidateLower = candidate.question.trim().toLowerCase();
    if (existingQuestionsLower.has(candidateLower)) {
      continue;
    }

    const shouldSkipByTopic = skipPatterns?.some(
      (rule) =>
        rule.matchQuestion.test(candidateLower) &&
        rule.ifExistingMatches.test(combinedExistingQuestions)
    );
    if (shouldSkipByTopic) {
      continue;
    }

    existingQuestionsLower.add(candidateLower);
    result.push({
      question: candidate.question,
      answer: candidate.answer,
    });
  }

  return result;
}

/**
 * Shared FAQ array for the Safe Lamination Removal Guide (/guides/remove-lamination)
 * Consumed by both LaminationRemovalGuidePage.tsx and src/utils/seo.ts.
 */
export const LAMINATION_GUIDE_FAQS: ConsultantFaqEntry[] = [
  {
    question:
      "Why do the Ministry of External Affairs (MEA) and Embassies reject laminated certificates?",
    answer:
      "Official attestation stamps (State HRD, Sub-Divisional Magistrate, Notary) and the square MEA QR Apostille / Embassy stickers must bond directly into the cellulose paper fibers of your original certificate. When a certificate is covered in plastic lamination, ink rubs off easily and security stickers can be peeled off and transferred—so MEA and foreign embassies strictly refuse to stamp over plastic.",
  },
  {
    question:
      "Will removing lamination tear my original degree or damage the university hologram?",
    answer:
      "It can tear if pulled cold by hand or overheated with a household hairdryer or iron. At our Mayur Vihar Phase 1, New Delhi desk, we never pull cold plastic. Depending on your paper thickness and lamination age, we either create a precision reverse-side stamping window (leaving the front calligraphy, university logo, and gold hologram 100% protected under the front film) or use controlled micro-thermal softening to release the adhesive without lifting paper fibers.",
  },
  {
    question:
      "Should I try removing the lamination myself at home or at a local photocopy shop before couriering?",
    answer:
      "No—please NEVER attempt to peel lamination at home or at a local stationery/photocopy shop. Household irons and hairdryers have uneven heat spots (over 140°C) that melt the plastic into the ink or rip the top layer of university paper. Always courier your laminated certificate untouched to our New Delhi desk after a pre-submission WhatsApp photo audit.",
  },
  {
    question:
      "Do you charge extra for checking whether my laminated certificate can be safely attested?",
    answer:
      "No. Our initial WhatsApp photo assessment carries zero upfront obligation. Simply send us a clear photo of the front and back of your laminated degree, marksheet, birth certificate, or marriage certificate, and our senior technician will confirm the safest method before you send your file.",
  },
];

/**
 * Shared FAQ array for the Visa Checklist Directory Hub (/visa-checklist)
 * Consumed by both VisaChecklistDirectoryPage.tsx and src/utils/seo.ts.
 */
export const VISA_HUB_FAQS: ConsultantFaqEntry[] = [
  {
    question:
      "How do I check whether my Student or Work Visa requires State HRD or Delhi SDM + MEA Apostille?",
    answer:
      "Select your destination country and visa type (Student Visa or Work Visa) in the directory above to open its dedicated checklist page. Most Hague Convention countries accept the fast-track Delhi SDM + MEA Apostille route (2–3 working days), whereas specific European study routes (such as Italy New Delhi VFS DOV, Austria, and select EU university filings) require State Education Department (HRD) authentication before the MEA Apostille.",
  },
  {
    question:
      "What is the difference between Hague Apostille checklists and Gulf / Non-Hague Visa checklists?",
    answer:
      "For Hague Convention partner countries accepting Indian Apostilles (such as Italy, UK, USA, Canada, Australia, Portugal, Spain, Poland, France, Netherlands, Israel, Bahrain, Oman for personal/educational documents, and Vietnam), the Ministry of External Affairs (MEA) Hague Apostille sticker is the final government legalization step in India. For Non-Hague destinations and bilateral exception countries (such as UAE, Saudi Arabia, Qatar, Kuwait, Egypt, Thailand, and Mainland China—plus Germany's APS/consular verification rules), an Indian MEA Apostille is NOT accepted and documents require full MEA Normal Attestation + Embassy Legalization and destination MOFA ratification (or APS India for German study).",
  },
  {
    question:
      "Which documents are required for an overseas Work Visa vs. a Student Visa from India?",
    answer:
      "For a Student Visa, embassies and VFS centers primarily require your Degree/Diploma Certificate, All-Semester Marksheets/Transcripts, Birth Certificate, and Bank/Sponsorship Affidavits. For an Overseas Work Visa, authorities require your Highest Degree/Diploma Certificate, Police Clearance Certificate (PCC issued within 90–180 days), Experience Certificates, and Marriage/Birth Certificates (if sponsoring dependents).",
  },
  {
    question:
      "Should I get my documents translated before or after the MEA Apostille / Embassy Attestation?",
    answer:
      "Always complete State HRD/SDM and MEA Apostille (or Embassy Attestation) on your original Indian certificate first. Once the government stamps and QR Apostille sticker are affixed on the back of your document, we perform the certified translation (into Italian, Spanish, French, Portuguese, Greek, or Arabic) so that the translation also includes the official authentication serial numbers. (Note: for Germany, Indian MEA Apostille is not accepted under HCCH Art. 12, so Sworn German Translation is performed directly on the clean original certificate.)",
  },
  {
    question:
      "Can I send a scan of my documents on WhatsApp before couriering my originals to New Delhi?",
    answer:
      "Yes. Do not send your original certificates immediately. Click 'Send Scan for Pre-Check' to share a photo of your degree, birth certificate, or PCC on WhatsApp. Within 30 minutes, our New Delhi specialist desk verifies whether your document requires State HRD or Delhi SDM and sends you a transparent written quotation with zero obligation.",
  },
];

