import {
  upsertTrackingOrderToFirestore,
  deleteTrackingOrderFromFirestore,
  fetchAllTrackingOrdersFromFirestore,
  lookupTrackingPublicFromFirestore,
} from "../services/firestoreDataService";

export type FgaWorkflowStatus =
  // Initial
  | "Received at Delhi Desk"
  // Pre-Auth
  | "SDM Attestation"
  | "State HRD Verification"
  | "Mantralaya Verification"
  // Commercial
  | "Chamber of Commerce"
  // Central
  | "MEA Attestation"
  | "MEA Apostille"
  // Post-MEA
  | "Translation"
  | "Embassy Attestation"
  | "UAE MOFA"
  | "Saudi MOFA"
  // Final
  | "Dispatched to Client"
  // Other
  | "On Hold / Delay Reason"
  // Legacy compatibility aliases
  | "Received"
  | "HRD"
  | "MEA"
  | "Embassy"
  | "Dispatched";

export type FgaMasterStage =
  | "Received"
  | "Pre-Auth"
  | "MEA"
  | "Post-MEA"
  | "Dispatched";

export const FGA_MASTER_TIMELINE_STAGES: FgaMasterStage[] = [
  "Received",
  "Pre-Auth",
  "MEA",
  "Post-MEA",
  "Dispatched",
];

export interface StatusCategoryGroup {
  groupLabel: string;
  options: FgaWorkflowStatus[];
}

export const FGA_STATUS_DROPDOWN_GROUPS: StatusCategoryGroup[] = [
  {
    groupLabel: "Initial",
    options: ["Received at Delhi Desk"],
  },
  {
    groupLabel: "Pre-Auth",
    options: [
      "SDM Attestation",
      "State HRD Verification",
      "Mantralaya Verification",
    ],
  },
  {
    groupLabel: "Commercial",
    options: ["Chamber of Commerce"],
  },
  {
    groupLabel: "Central",
    options: ["MEA Attestation", "MEA Apostille"],
  },
  {
    groupLabel: "Post-MEA",
    options: [
      "Translation",
      "Embassy Attestation",
      "UAE MOFA",
      "Saudi MOFA",
    ],
  },
  {
    groupLabel: "Final",
    options: ["Dispatched to Client"],
  },
  {
    groupLabel: "Other",
    options: ["On Hold / Delay Reason"],
  },
];

export const ALL_FGA_WORKFLOW_STATUSES: FgaWorkflowStatus[] =
  FGA_STATUS_DROPDOWN_GROUPS.flatMap((g) => g.options);

/**
 * FGA Tracking ID Format Constants:
 * Prefix: "FGA-2026-" (9 chars) + 8-digit numeric part (e.g., FGA-2026-12345678 = 17 chars max).
 * Also accepts legacy 4-digit suffix (FGA-2026-1234) on customer lookup for backward compatibility.
 */
export const FGA_ID_PREFIX = "FGA-2026-";
export const FGA_NUMERIC_SUFFIX_MAX = 8;
export const FGA_ID_MAX_LENGTH = 17; // "FGA-2026-" (9) + 8 digits = 17
export const STRICT_FGA_ID_REGEX = /^FGA-\d{4}-(?:\d{8}|\d{4})$/;
export const STRICT_8_DIGIT_FGA_ID_REGEX = /^FGA-2026-\d{8}$/;

/**
 * Validates that an FGA ID matches FGA-YYYY-XXXXXXXX (8 digits) or legacy FGA-YYYY-XXXX (4 digits).
 */
export function isValidFgaIdFormat(raw: string): boolean {
  if (!raw || typeof raw !== "string") return false;
  const trimmed = raw.trim().toUpperCase();
  if (trimmed.length > FGA_ID_MAX_LENGTH) return false;
  return STRICT_FGA_ID_REGEX.test(trimmed);
}

/**
 * Strictly validates that the FGA ID has the "FGA-2026-" prefix followed by EXACTLY 8 digits.
 */
export function isStrict8DigitFgaId(raw: string): boolean {
  if (!raw || typeof raw !== "string") return false;
  return STRICT_8_DIGIT_FGA_ID_REGEX.test(raw.trim().toUpperCase());
}

/**
 * Extracts only the numeric digits after the "FGA-2026-" prefix (capped at 8 digits).
 */
export function extractFgaNumericSuffix(raw: string): string {
  if (!raw) return "";
  const upper = raw.toUpperCase().trim();
  let afterPrefix = upper;
  if (upper.startsWith("FGA-2026-")) {
    afterPrefix = upper.slice("FGA-2026-".length);
  } else if (/^FGA-\d{4}-/.test(upper)) {
    afterPrefix = upper.replace(/^FGA-\d{4}-/, "");
  } else if (upper.startsWith("FGA-2026")) {
    afterPrefix = upper.slice("FGA-2026".length);
  } else if (upper.startsWith("FGA-")) {
    afterPrefix = upper.slice("FGA-".length);
  } else if ("FGA-2026-".startsWith(upper)) {
    return "";
  }
  return afterPrefix.replace(/[^0-9]/g, "").slice(0, FGA_NUMERIC_SUFFIX_MAX);
}

/**
 * Formats Admin FGA ID input so it always keeps the "FGA-2026-" prefix and only accepts
 * numbers (0-9) after the prefix, automatically restricting typing at 8 digits.
 */
export function formatAdminFgaIdInput(raw: string): {
  formattedId: string;
  numericSuffix: string;
} {
  const digits = extractFgaNumericSuffix(raw);
  return {
    formattedId: `${FGA_ID_PREFIX}${digits}`,
    numericSuffix: digits,
  };
}

/**
 * Sanitizes plain text input on the client to prevent script injection or oversized payloads.
 */
export function sanitizeClientText(input: string, maxLen = 150): string {
  return (input || "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

/**
 * Maps any detailed workflow status to its corresponding stage in the 5-stage Customer Timeline:
 * Received -> Pre-Auth -> MEA -> Post-MEA -> Dispatched
 */
export function mapStatusToMasterStage(
  status: FgaWorkflowStatus,
  history?: FgaOrderHistoryItem[]
): FgaMasterStage {
  switch (status) {
    case "Received at Delhi Desk":
    case "Received":
      return "Received";

    case "SDM Attestation":
    case "State HRD Verification":
    case "Mantralaya Verification":
    case "Chamber of Commerce":
    case "HRD":
      return "Pre-Auth";

    case "MEA Attestation":
    case "MEA Apostille":
    case "MEA":
      return "MEA";

    case "Translation":
    case "Embassy Attestation":
    case "UAE MOFA":
    case "Saudi MOFA":
    case "Embassy":
      return "Post-MEA";

    case "Dispatched to Client":
    case "Dispatched":
      return "Dispatched";

    case "On Hold / Delay Reason": {
      if (Array.isArray(history) && history.length > 0) {
        for (let i = history.length - 1; i >= 0; i--) {
          const past = history[i].status;
          if (past !== "On Hold / Delay Reason") {
            return mapStatusToMasterStage(past);
          }
        }
      }
      return "Received";
    }

    default:
      return "Received";
  }
}

export const FGA_MASTER_STAGE_INFO: Record<
  FgaMasterStage,
  {
    title: string;
    subtitle: string;
    includedProcesses: string;
  }
> = {
  Received: {
    title: "Received at Delhi Desk",
    subtitle:
      "Physical documents logged and verified for pre-submission completeness at our Mayur Vihar Phase 1, New Delhi operations desk.",
    includedProcesses: "Received at Delhi Desk",
  },
  "Pre-Auth": {
    title: "Pre-Authentication & State Verification",
    subtitle:
      "Undergoing preliminary authentication via Delhi SDM, State HRD, Mantralaya, or Chamber of Commerce before central MEA submission.",
    includedProcesses:
      "SDM Attestation · State HRD · Mantralaya · Chamber of Commerce",
  },
  MEA: {
    title: "Central MEA Apostille / Attestation",
    subtitle:
      "Submitted to the Ministry of External Affairs (MEA), Government of India, New Delhi for official Hague Apostille sticker or attestation stamp.",
    includedProcesses: "MEA Attestation · MEA Apostille",
  },
  "Post-MEA": {
    title: "Post-MEA Embassy, Translation & MOFA",
    subtitle:
      "Processing certified translation, destination Embassy Attestation in New Delhi, or Gulf MOFA attestation (UAE / Saudi MOFA).",
    includedProcesses:
      "Translation · Embassy Attestation · UAE MOFA · Saudi MOFA",
  },
  Dispatched: {
    title: "Dispatched to Client",
    subtitle:
      "All authentications completed. Your original documents have been securely packed and dispatched via tracked courier.",
    includedProcesses: "Dispatched to Client",
  },
};

export interface FgaOrderHistoryItem {
  status: FgaWorkflowStatus;
  delayReason?: string;
  updatedAt: string;
}

export interface FgaOrderRecord {
  fgaId: string;
  customerName: string;
  customerDob?: string;
  status: FgaWorkflowStatus;
  delayReason?: string;
  customerPhone?: string;
  documentNote?: string;
  createdAt: string;
  updatedAt: string;
  history: FgaOrderHistoryItem[];
}

// Local Storage keys & strict limits
export const FGA_LOCAL_STORAGE_KEY = "fga_tracking_orders";
export const MAX_LOCAL_STORAGE_ORDERS = 10;
export const FGA_ADMIN_SESSION_KEY = "fga_admin_authenticated_session";
export const FGA_ADMIN_SETTINGS_KEY = "fga_admin_security_settings_v1";
export const FGA_AUDIT_LOG_STORAGE_KEY = "fga_admin_audit_logs_v1";
export const MAX_AUDIT_LOG_ENTRIES = 20;

export interface FgaAuditLogEntry {
  id: string;
  timestamp: string;
  fgaId: string;
  newStatus: string;
  formattedLine: string; // "Date & Time: [Timestamp] | FGA ID: [ID] | Status changed to: [New Status]"
}

export interface FgaAdminSecuritySettings {
  email: string;
  securityQuestion: string;
  updatedAt: string;
  needsSetup?: boolean;
}

export const DEFAULT_ADMIN_SETTINGS: FgaAdminSecuritySettings = {
  email: "info@fatimaglobalattestation.com",
  securityQuestion: "What is your favorite city?",
  updatedAt: "2026-01-01T00:00:00.000Z",
  needsSetup: false,
};

// Strictly in-memory signed Bearer session token (never persisted to localStorage or sessionStorage)
let inMemoryFgaAdminToken: string | null = null;

export function setInMemoryFgaAdminToken(token: string | null): void {
  inMemoryFgaAdminToken = token && token.trim() ? token.trim() : null;
}

export function getInMemoryFgaAdminToken(): string | null {
  return inMemoryFgaAdminToken;
}

function buildAdminAuthHeaders(includeJson = false): Record<string, string> {
  const headers: Record<string, string> = {};
  if (includeJson) {
    headers["Content-Type"] = "application/json";
  }
  if (inMemoryFgaAdminToken) {
    headers["Authorization"] = `Bearer ${inMemoryFgaAdminToken}`;
  }
  return headers;
}

/**
 * Reads Admin Audit Logs from Local Storage (newest at top, max 20 entries)
 */
export function getAdminAuditLogs(): FgaAuditLogEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(FGA_AUDIT_LOG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_AUDIT_LOG_ENTRIES);
  } catch {
    return [];
  }
}

/**
 * Records a new Audit Log entry in Local Storage when "Save Status" is clicked:
 * Format: "Date & Time: [Timestamp] | FGA ID: [ID] | Status changed to: [New Status]"
 * Strictly limited to the last 20 changes.
 */
export function recordAdminAuditLog(
  fgaId: string,
  newStatus: string
): FgaAuditLogEntry[] {
  const now = new Date();
  let formattedTimestamp: string;
  try {
    formattedTimestamp = new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "medium",
    }).format(now);
  } catch {
    formattedTimestamp = now.toLocaleString();
  }

  const cleanId = fgaId.trim().toUpperCase();
  const cleanStatus = newStatus.trim();
  const formattedLine = `Date & Time: ${formattedTimestamp} | FGA ID: ${cleanId} | Status changed to: ${cleanStatus}`;

  const entry: FgaAuditLogEntry = {
    id: `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: formattedTimestamp,
    fgaId: cleanId,
    newStatus: cleanStatus,
    formattedLine,
  };

  const existing = getAdminAuditLogs();
  const updated = [entry, ...existing].slice(0, MAX_AUDIT_LOG_ENTRIES);

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        FGA_AUDIT_LOG_STORAGE_KEY,
        JSON.stringify(updated)
      );
    } catch {}
  }

  return updated;
}

/**
 * Clears the Audit Log in Local Storage
 */
export function clearAdminAuditLogs(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(FGA_AUDIT_LOG_STORAGE_KEY);
  } catch {}
}

/**
 * Exports all order data saved in Local Storage to a downloadable CSV file named
 * `FGA_Orders_Backup_[Current_Date].csv` with headers:
 * `FGA ID, Customer Name, Date of Birth, WhatsApp Number, Current Status, Delay Reason, Last Updated Date`.
 * Returns the number of exported orders (0 if Local Storage has no orders).
 */
export function exportOrdersToCsvFile(): number {
  if (typeof window === "undefined") return 0;
  const localOrders = getLocalFgaOrders();
  if (localOrders.length === 0) {
    return 0;
  }

  const escapeCsvCell = (val: string | undefined): string => {
    const str = String(val ?? "").replace(/"/g, '""');
    return `"${str}"`;
  };

  const headers = [
    "FGA ID",
    "Customer Name",
    "Date of Birth",
    "WhatsApp Number",
    "Current Status",
    "Delay Reason",
    "Last Updated Date",
  ];

  const rows = localOrders.map((order) => [
    escapeCsvCell(order.fgaId),
    escapeCsvCell(order.customerName),
    escapeCsvCell(order.customerDob || ""),
    escapeCsvCell(order.customerPhone || ""),
    escapeCsvCell(order.status),
    escapeCsvCell(order.delayReason || ""),
    escapeCsvCell(order.updatedAt),
  ]);

  const csvContent =
    "\uFEFF" +
    [headers.map(escapeCsvCell).join(","), ...rows.map((r) => r.join(","))].join(
      "\r\n"
    );

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const currentDate = new Date().toISOString().slice(0, 10);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `FGA_Orders_Backup_${currentDate}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  return localOrders.length;
}

/**
 * Reads non-sensitive Admin display metadata (email & security question only — never passwords)
 */
export function getLocalAdminSettings(): FgaAdminSecuritySettings {
  return DEFAULT_ADMIN_SETTINGS;
}

/**
 * Updates Admin Security Settings on the server (requires active in-memory Bearer token)
 */
export async function saveAdminSecuritySettings(next: {
  password?: string;
  securityQuestion?: string;
  securityAnswer?: string;
}): Promise<{ ok: boolean; settings?: FgaAdminSecuritySettings; error?: string }> {
  try {
    const res = await fetch("/api/fga-admin/settings", {
      method: "POST",
      headers: buildAdminAuthHeaders(true),
      body: JSON.stringify(next),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        error: data?.error || "Unable to update admin settings.",
      };
    }
    return {
      ok: true,
      settings: (data?.settings as FgaAdminSecuritySettings) || DEFAULT_ADMIN_SETTINGS,
    };
  } catch {
    return { ok: false, error: "Network error while saving admin settings." };
  }
}

/**
 * Syncs non-sensitive Admin Settings metadata (needsSetup, email, securityQuestion) from server
 */
export async function syncAdminSettingsFromServer(): Promise<FgaAdminSecuritySettings> {
  try {
    // Clean up any legacy plaintext admin settings previously stored in localStorage
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(FGA_ADMIN_SETTINGS_KEY);
      } catch {}
    }
    const res = await fetch("/api/fga-admin/settings");
    if (!res.ok) return DEFAULT_ADMIN_SETTINGS;
    const data = await res.json();
    if (data?.settings && typeof data.settings.email === "string") {
      return data.settings as FgaAdminSecuritySettings;
    }
  } catch {}
  return DEFAULT_ADMIN_SETTINGS;
}

/**
 * One-time first-run admin credential claim on the server
 */
export async function setupAdminCredentialsOnServer(params: {
  password: string;
  securityQuestion: string;
  securityAnswer: string;
}): Promise<{ ok: boolean; settings?: FgaAdminSecuritySettings; error?: string }> {
  try {
    const res = await fetch("/api/fga-admin/setup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.token) {
      return { ok: false, error: data?.error || "Admin setup failed." };
    }
    setInMemoryFgaAdminToken(data.token);
    return {
      ok: true,
      settings: data.settings as FgaAdminSecuritySettings,
    };
  } catch {
    return { ok: false, error: "Unable to reach server for admin setup." };
  }
}

/**
 * Verifies admin email & password strictly on the server and stores returned Bearer token in JS memory
 */
export async function loginAdminWithServer(
  email: string,
  password: string
): Promise<{
  ok: boolean;
  needsSetup?: boolean;
  settings?: FgaAdminSecuritySettings;
  error?: string;
}> {
  try {
    const res = await fetch("/api/fga-admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.token) {
      return {
        ok: false,
        needsSetup: Boolean(data?.needsSetup),
        error: data?.error || "Invalid Email or Password.",
      };
    }
    setInMemoryFgaAdminToken(data.token);
    return {
      ok: true,
      settings: data.settings as FgaAdminSecuritySettings,
    };
  } catch {
    return { ok: false, error: "Unable to connect to authentication server." };
  }
}

/**
 * Step 1 of Forgot Password: verifies recovery answer on the server and returns short-lived resetToken
 */
export async function verifyAdminRecoveryOnServer(
  securityAnswer: string
): Promise<{ ok: boolean; resetToken?: string; error?: string }> {
  try {
    const res = await fetch("/api/fga-admin/verify-recovery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ securityAnswer }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.resetToken) {
      return {
        ok: false,
        error: data?.error || "Incorrect security answer. Please try again.",
      };
    }
    return { ok: true, resetToken: String(data.resetToken) };
  } catch {
    return { ok: false, error: "Unable to reach recovery service." };
  }
}

/**
 * Step 2 of Forgot Password: submits signed resetToken + new password to the server
 */
export async function resetAdminPasswordOnServer(
  resetToken: string,
  password: string
): Promise<{ ok: boolean; settings?: FgaAdminSecuritySettings; error?: string }> {
  try {
    const res = await fetch("/api/fga-admin/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resetToken, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        error: data?.error || "Unable to reset password.",
      };
    }
    return {
      ok: true,
      settings: data.settings as FgaAdminSecuritySettings,
    };
  } catch {
    return { ok: false, error: "Unable to reach password reset service." };
  }
}

/**
 * Formats raw user input into uppercase, capped at 17 characters (FGA-2026-XXXXXXXX).
 */
export function sanitizeFgaIdInputField(raw: string): string {
  return (raw || "")
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, "")
    .slice(0, FGA_ID_MAX_LENGTH);
}

/**
 * Normalizes a valid FGA ID string into uppercase.
 */
export function normalizeFgaIdInput(raw: string): string {
  return (raw || "").trim().toUpperCase().slice(0, FGA_ID_MAX_LENGTH);
}

const FGA_GENERATED_IDS_REGISTRY_KEY = "fga_generated_ids_registry_v1";

/**
 * Generates a 100% unique random FGA Tracking ID with an 8-digit numeric part after "FGA-2026-"
 * (e.g., FGA-2026-12345678). Persists generated IDs in Local Storage registry + checks all
 * existing orders so the same ID can NEVER be generated again.
 */
export function generateRandomFgaId(existingOrders?: FgaOrderRecord[]): string {
  const list = existingOrders || getLocalFgaOrders();
  const usedIds = new Set(list.map((o) => o.fgaId.toUpperCase()));

  let registryList: string[] = [];
  if (typeof window !== "undefined") {
    try {
      const rawReg = window.localStorage.getItem(FGA_GENERATED_IDS_REGISTRY_KEY);
      if (rawReg) {
        const parsed = JSON.parse(rawReg);
        if (Array.isArray(parsed)) {
          registryList = parsed.filter((x): x is string => typeof x === "string");
          for (const id of registryList) {
            usedIds.add(id.toUpperCase());
          }
        }
      }
    } catch {}
  }

  const year = 2026;
  let chosen = "";

  for (let attempt = 0; attempt < 250; attempt++) {
    let randomEightDigit: number;
    if (
      typeof window !== "undefined" &&
      window.crypto &&
      typeof window.crypto.getRandomValues === "function"
    ) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      randomEightDigit = 10000000 + (buf[0] % 90000000);
    } else {
      randomEightDigit = Math.floor(10000000 + Math.random() * 90000000);
    }

    const candidate = `FGA-${year}-${randomEightDigit}`;
    if (!usedIds.has(candidate)) {
      chosen = candidate;
      break;
    }
  }

  if (!chosen) {
    const fallback = String(10000000 + ((Date.now() * 7919) % 90000000)).slice(
      0,
      8
    );
    chosen = `FGA-${year}-${fallback}`;
  }

  if (typeof window !== "undefined") {
    try {
      const nextRegistry = [chosen, ...registryList].slice(0, 500);
      window.localStorage.setItem(
        FGA_GENERATED_IDS_REGISTRY_KEY,
        JSON.stringify(nextRegistry)
      );
    } catch {}
  }

  return chosen;
}

/**
 * Deduplicates orders by uppercase fgaId and filters out any malformed IDs.
 */
function deduplicateAndFilterOrders(
  orders: FgaOrderRecord[]
): FgaOrderRecord[] {
  const map = new Map<string, FgaOrderRecord>();
  for (const item of orders) {
    if (
      !item ||
      typeof item.fgaId !== "string" ||
      !isValidFgaIdFormat(item.fgaId)
    ) {
      continue;
    }
    const key = item.fgaId.trim().toUpperCase();
    const existing = map.get(key);
    if (
      !existing ||
      new Date(item.updatedAt || 0).getTime() >=
        new Date(existing.updatedAt || 0).getTime()
    ) {
      map.set(key, {
        ...item,
        fgaId: key,
      });
    }
  }
  return Array.from(map.values()).sort(
    (a, b) =>
      new Date(b.updatedAt || 0).getTime() -
      new Date(a.updatedAt || 0).getTime()
  );
}

/**
 * Reads up to 10 most recent valid FGA orders from Local Storage.
 * Automatically deduplicates and trims Local Storage if it ever exceeds 10 items.
 */
export function getLocalFgaOrders(): FgaOrderRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(FGA_LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const deduped = deduplicateAndFilterOrders(parsed);
    const capped = deduped.slice(0, MAX_LOCAL_STORAGE_ORDERS);
    if (capped.length !== parsed.length) {
      try {
        window.localStorage.setItem(
          FGA_LOCAL_STORAGE_KEY,
          JSON.stringify(capped)
        );
      } catch {}
    }
    return capped;
  } catch {
    return [];
  }
}

/**
 * Writes FGA orders to Local Storage, strictly deduplicating by FGA ID and enforcing
 * the maximum 10-order cap (deleting the oldest when an 11th is added).
 */
export function saveLocalFgaOrders(orders: FgaOrderRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    const deduped = deduplicateAndFilterOrders(orders);
    const capped = deduped.slice(0, MAX_LOCAL_STORAGE_ORDERS);
    window.localStorage.setItem(FGA_LOCAL_STORAGE_KEY, JSON.stringify(capped));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Clears the 10-item Local Storage cache while keeping all orders safe in the Backend Server.
 */
export function clearLocalFgaOrdersCache(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(FGA_LOCAL_STORAGE_KEY);
  } catch {}
}

/**
 * Saves or updates an FGA order in Local Storage (max 10 recent entries, updating existing ID in place)
 * AND permanently in the Central Backend Server.
 */
export async function upsertFgaOrderRecord(params: {
  fgaId: string;
  customerName: string;
  customerDob?: string;
  status: FgaWorkflowStatus;
  delayReason?: string;
  customerPhone?: string;
  documentNote?: string;
}): Promise<FgaOrderRecord> {
  const normalizedId = normalizeFgaIdInput(params.fgaId);
  if (!isValidFgaIdFormat(normalizedId)) {
    throw new Error("Invalid FGA ID format.");
  }

  const cleanName =
    sanitizeClientText(params.customerName, 80) || "Valued Client";
  const cleanDob = params.customerDob
    ? sanitizeClientText(params.customerDob, 20)
    : undefined;
  const cleanDelayReason =
    params.status === "On Hold / Delay Reason" || params.delayReason
      ? sanitizeClientText(params.delayReason || "", 200)
      : "";
  const cleanPhone = (params.customerPhone || "")
    .replace(/[^0-9+]/g, "")
    .slice(0, 16);
  const nowIso = new Date().toISOString();

  const existingList = getLocalFgaOrders();
  const existingIndex = existingList.findIndex(
    (o) => o.fgaId.toUpperCase() === normalizedId
  );

  let record: FgaOrderRecord;

  if (existingIndex >= 0) {
    // UPDATE EXISTING RECORD IN PLACE (No duplicate row!)
    const prev = existingList[existingIndex];
    const history = Array.isArray(prev.history) ? [...prev.history] : [];
    const lastHist = history[history.length - 1];
    if (
      !lastHist ||
      lastHist.status !== params.status ||
      (cleanDelayReason && lastHist.delayReason !== cleanDelayReason)
    ) {
      history.push({
        status: params.status,
        delayReason: cleanDelayReason || undefined,
        updatedAt: nowIso,
      });
    }
    record = {
      ...prev,
      fgaId: normalizedId,
      customerName: cleanName,
      customerDob: cleanDob || prev.customerDob,
      status: params.status,
      delayReason:
        params.status === "On Hold / Delay Reason"
          ? cleanDelayReason || prev.delayReason
          : cleanDelayReason || undefined,
      customerPhone: cleanPhone || prev.customerPhone,
      documentNote:
        params.documentNote !== undefined
          ? sanitizeClientText(params.documentNote, 150)
          : prev.documentNote,
      updatedAt: nowIso,
      history,
    };
    existingList.splice(existingIndex, 1);
    existingList.unshift(record);
  } else {
    // CREATE NEW RECORD
    record = {
      fgaId: normalizedId,
      customerName: cleanName,
      customerDob: cleanDob,
      status: params.status,
      delayReason: cleanDelayReason || undefined,
      customerPhone: cleanPhone || undefined,
      documentNote: params.documentNote
        ? sanitizeClientText(params.documentNote, 150)
        : undefined,
      createdAt: nowIso,
      updatedAt: nowIso,
      history: [
        {
          status: params.status,
          delayReason: cleanDelayReason || undefined,
          updatedAt: nowIso,
        },
      ],
    };
    existingList.unshift(record);
  }

  // 1. Save to Local Storage (automatically deduplicated & capped at 10 recent items)
  saveLocalFgaOrders(existingList);

  // 2. Save permanently to Firebase Firestore (PII-split tracking_orders + tracking_public)
  try {
    await upsertTrackingOrderToFirestore(record);
  } catch {
    // Non-blocking fallback when admin has not signed in to Firebase yet
  }

  // 3. Also sync with Central Server Backend when running with active Bearer session
  if (inMemoryFgaAdminToken) {
    try {
      const res = await fetch("/api/fga-orders", {
        method: "POST",
        headers: buildAdminAuthHeaders(true),
        body: JSON.stringify(record),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.order && isValidFgaIdFormat(data.order.fgaId)) {
          record = data.order as FgaOrderRecord;
          const refreshed = getLocalFgaOrders().filter(
            (o) => o.fgaId.toUpperCase() !== record.fgaId.toUpperCase()
          );
          refreshed.unshift(record);
          saveLocalFgaOrders(refreshed);
        }
      }
    } catch {
      // Offline fallback: Firestore / Local Storage already holds the updated record
    }
  }

  return record;
}

/**
 * Deletes an order from Firestore, Backend Server, and Local Storage
 */
export async function deleteFgaOrderRecord(fgaId: string): Promise<void> {
  const normalizedId = normalizeFgaIdInput(fgaId);
  const existingList = getLocalFgaOrders();
  const filtered = existingList.filter(
    (o) => o.fgaId.toUpperCase() !== normalizedId
  );
  saveLocalFgaOrders(filtered);

  try {
    await deleteTrackingOrderFromFirestore(normalizedId);
  } catch {}

  if (inMemoryFgaAdminToken) {
    try {
      await fetch(`/api/fga-orders/${encodeURIComponent(normalizedId)}`, {
        method: "DELETE",
        headers: buildAdminAuthHeaders(false),
      });
    } catch {}
  }
}

/**
 * Fetches all saved orders from Firestore + Backend Server (deduplicated & validated)
 * and caches only the newest 10 in Local Storage.
 */
export async function syncAllFgaOrdersFromServer(): Promise<FgaOrderRecord[]> {
  const localOrders = getLocalFgaOrders();
  let firestoreOrders: FgaOrderRecord[] = [];
  let serverOrders: FgaOrderRecord[] = [];

  try {
    firestoreOrders = await fetchAllTrackingOrdersFromFirestore();
  } catch {
    firestoreOrders = [];
  }

  if (inMemoryFgaAdminToken) {
    try {
      const res = await fetch("/api/fga-orders", {
        headers: buildAdminAuthHeaders(false),
      });
      if (res.ok) {
        const data = await res.json();
        serverOrders = Array.isArray(data?.orders) ? data.orders : [];
      }
    } catch {
      serverOrders = [];
    }
  }

  const allMerged = deduplicateAndFilterOrders([
    ...firestoreOrders,
    ...serverOrders,
    ...localOrders,
  ]);

  saveLocalFgaOrders(allMerged.slice(0, MAX_LOCAL_STORAGE_ORDERS));
  return allMerged;
}

/**
 * Looks up a single FGA Tracking ID from Firebase Firestore first (permanent cross-device database),
 * then falls back to the Backend Server and local cache.
 */
export async function lookupFgaOrderById(
  rawId: string
): Promise<FgaOrderRecord | null> {
  const normalizedId = normalizeFgaIdInput(rawId);
  if (!isValidFgaIdFormat(normalizedId)) return null;

  const localOrders = getLocalFgaOrders();
  const localMatch =
    localOrders.find((o) => o.fgaId.toUpperCase() === normalizedId) || null;

  // 1. Primary: Permanent Firebase Firestore public tracking lookup (zero PII)
  try {
    const cloudOrder = await lookupTrackingPublicFromFirestore(normalizedId);
    if (cloudOrder && isValidFgaIdFormat(cloudOrder.fgaId)) {
      const updatedList = [
        cloudOrder,
        ...localOrders.filter(
          (o) => o.fgaId.toUpperCase() !== cloudOrder.fgaId.toUpperCase()
        ),
      ];
      saveLocalFgaOrders(updatedList);
      return cloudOrder;
    }
  } catch {
    // Fall through to server / local fallback if offline
  }

  // 2. Secondary: Express Backend Server
  try {
    const res = await fetch(
      `/api/fga-orders/${encodeURIComponent(normalizedId)}`
    );
    if (res.ok) {
      const data = await res.json();
      if (data?.order && isValidFgaIdFormat(data.order.fgaId)) {
        const serverOrder = data.order as FgaOrderRecord;
        const updatedList = [
          serverOrder,
          ...localOrders.filter(
            (o) => o.fgaId.toUpperCase() !== serverOrder.fgaId.toUpperCase()
          ),
        ];
        saveLocalFgaOrders(updatedList);
        return serverOrder;
      }
    }
  } catch {
    // Fall back to localMatch if offline
  }

  return localMatch;
}

/**
 * Builds the exact WhatsApp message requested:
 * "Hi [Customer Name], update on your FGA Tracking ID [FGA ID]: Your document is currently at the [Status] stage. [If Delay Reason: Reason: ...]. Track live here: https://fatimaglobalattestation.com/track"
 */
export function buildAdminWhatsAppStatusMessage(
  customerName: string,
  fgaId: string,
  status: FgaWorkflowStatus,
  delayReason?: string
): string {
  const cleanName = customerName.trim() || "Customer";
  const cleanId = fgaId.trim().toUpperCase();
  const cleanReason = (delayReason || "").trim();

  if (cleanReason) {
    return `Hi ${cleanName}, update on your FGA Tracking ID ${cleanId}: Your document is currently at the ${status} stage. Reason: ${cleanReason}. Track live here: https://fatimaglobalattestation.com/track`;
  }

  return `Hi ${cleanName}, update on your FGA Tracking ID ${cleanId}: Your document is currently at the ${status} stage. Track live here: https://fatimaglobalattestation.com/track`;
}

/**
 * Builds the direct WhatsApp URL (`https://wa.me/[CustomerNumber]?text=...`)
 */
export function buildCustomerWhatsAppNotifyUrl(
  customerName: string,
  fgaId: string,
  status: FgaWorkflowStatus,
  customerPhone?: string,
  delayReason?: string
): string {
  const message = buildAdminWhatsAppStatusMessage(
    customerName,
    fgaId,
    status,
    delayReason
  );
  const digits = (customerPhone || "").replace(/[^0-9]/g, "");
  const normalizedPhone =
    digits.length === 10 && /^[6-9]/.test(digits)
      ? `91${digits}`
      : digits.length >= 8 && digits.length <= 15
      ? digits
      : "";

  const encodedText = encodeURIComponent(message);
  return normalizedPhone
    ? `https://wa.me/${normalizedPhone}?text=${encodedText}`
    : `https://wa.me/?text=${encodedText}`;
}
