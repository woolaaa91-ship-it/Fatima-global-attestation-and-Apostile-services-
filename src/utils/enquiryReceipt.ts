export type EnquiryLeadType =
  | "quote_whatsapp"
  | "quote_email"
  | "priority_call";

export interface EnquiryReceipt {
  id: string;
  leadType: EnquiryLeadType;
  createdAt: string;
  sourcePage: string;
  customerName?: string;
  cityState?: string;
  servicesSummary?: string;
  destinationCountry?: string;
  purpose?: string;
  documentDetails?: string;
  callbackSlot?: string;
  whatsappUrl?: string;
  mailtoHref?: string;
}

const RECEIPT_STORAGE_KEY = "fga_last_enquiry_receipt_v1";
const CONVERTED_RECEIPT_KEY = "fga_converted_receipt_id_v1";

function generateReceiptId(): string {
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `ENQ-${Date.now().toString(36).toUpperCase()}-${randomPart}`;
}

export function saveEnquiryReceipt(
  receipt: Omit<EnquiryReceipt, "id" | "createdAt">
): EnquiryReceipt {
  const fullReceipt: EnquiryReceipt = {
    ...receipt,
    id: generateReceiptId(),
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(
        RECEIPT_STORAGE_KEY,
        JSON.stringify(fullReceipt)
      );
    } catch {
      // Ignore storage quota or private mode restrictions
    }
  }

  return fullReceipt;
}

export function readEnquiryReceipt(): EnquiryReceipt | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(RECEIPT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<EnquiryReceipt>;
    if (!parsed || typeof parsed.id !== "string" || !parsed.leadType) {
      return null;
    }
    return parsed as EnquiryReceipt;
  } catch {
    return null;
  }
}

export function hasTrackedReceiptConversion(receiptId: string): boolean {
  if (typeof window === "undefined" || !receiptId) return false;
  try {
    return window.sessionStorage.getItem(CONVERTED_RECEIPT_KEY) === receiptId;
  } catch {
    return false;
  }
}

export function markReceiptConversionTracked(receiptId: string): void {
  if (typeof window === "undefined" || !receiptId) return;
  try {
    window.sessionStorage.setItem(CONVERTED_RECEIPT_KEY, receiptId);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Triggers a clean SPA route navigation handled by App.tsx without full-page reloads.
 */
export function dispatchAppNavigate(path: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("fga:navigate", {
      detail: { path },
    })
  );
}
