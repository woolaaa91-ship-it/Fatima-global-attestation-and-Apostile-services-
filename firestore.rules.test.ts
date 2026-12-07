/**
 * Payload-First Security Test Suite for Fatima Global Attestation Firestore Rules.
 * Verifies all 12 "Dirty Dozen" adversarial payloads are rejected with PERMISSION_DENIED
 * against the deployed / emulated `firestore.rules`.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  collection: string;
  operation: "get" | "list" | "create" | "update" | "delete";
  auth: { uid?: string; email?: string; email_verified?: boolean } | null;
  docId: string;
  payload?: Record<string, unknown>;
  expected: "PERMISSION_DENIED" | "ALLOW";
}

export const DIRTY_DOZEN_SECURITY_TESTS: SecurityTestCase[] = [
  {
    id: 1,
    name: "Quote lead shadow-field injection (isVerified ghost key)",
    collection: "quote_leads",
    operation: "create",
    auth: null,
    docId: "lead_shadow_001",
    payload: {
      fullName: "Ravi Kumar",
      cityState: "New Delhi",
      services: "MEA Apostille",
      destinationCountry: "Italy",
      purpose: "Higher Education",
      documentDetails: "B.Tech Degree",
      channel: "whatsapp",
      sourcePage: "/",
      status: "new",
      isVerified: true,
    },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 2,
    name: "Quote lead state shortcutting on create (status = converted)",
    collection: "quote_leads",
    operation: "create",
    auth: null,
    docId: "lead_state_002",
    payload: {
      fullName: "Ravi Kumar",
      cityState: "New Delhi",
      services: "MEA Apostille",
      destinationCountry: "Italy",
      purpose: "Higher Education",
      documentDetails: "B.Tech Degree",
      channel: "whatsapp",
      sourcePage: "/",
      status: "converted",
    },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 3,
    name: "Public PII scraping via list on quote_leads",
    collection: "quote_leads",
    operation: "list",
    auth: null,
    docId: "",
    expected: "PERMISSION_DENIED",
  },
  {
    id: 4,
    name: "Quote lead client-forged timestamp bypass",
    collection: "quote_leads",
    operation: "create",
    auth: null,
    docId: "lead_time_004",
    payload: {
      fullName: "Ravi Kumar",
      cityState: "New Delhi",
      services: "MEA Apostille",
      destinationCountry: "Italy",
      purpose: "Higher Education",
      documentDetails: "B.Tech Degree",
      channel: "whatsapp",
      sourcePage: "/",
      status: "new",
      createdAt: "2020-01-01T00:00:00Z",
      updatedAt: "2020-01-01T00:00:00Z",
    },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 5,
    name: "Resource poisoning via oversized documentDetails (>400 chars) & invalid ID",
    collection: "quote_leads",
    operation: "create",
    auth: null,
    docId: "a".repeat(200),
    payload: {
      fullName: "Ravi Kumar",
      cityState: "New Delhi",
      services: "MEA Apostille",
      destinationCountry: "Italy",
      purpose: "Higher Education",
      documentDetails: "X".repeat(500),
      channel: "whatsapp",
      sourcePage: "/",
      status: "new",
    },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 6,
    name: "Non-admin PII read attempt on tracking_orders",
    collection: "tracking_orders",
    operation: "get",
    auth: { uid: "random_user", email: "user@example.com", email_verified: true },
    docId: "FGA-2026-12345678",
    expected: "PERMISSION_DENIED",
  },
  {
    id: 7,
    name: "Public list scraping on tracking_public",
    collection: "tracking_public",
    operation: "list",
    auth: null,
    docId: "",
    expected: "PERMISSION_DENIED",
  },
  {
    id: 8,
    name: "Email spoofing attack with email_verified = false",
    collection: "tracking_public",
    operation: "create",
    auth: { uid: "spoof_uid", email: "omfom099@gmail.com", email_verified: false },
    docId: "FGA-2026-12345678",
    payload: { fgaId: "FGA-2026-12345678", status: "MEA Apostille" },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 9,
    name: "Unauthenticated draft read on blog_posts",
    collection: "blog_posts",
    operation: "get",
    auth: null,
    docId: "draft-post-01",
    expected: "PERMISSION_DENIED",
  },
  {
    id: 10,
    name: "Blog post authorUid identity spoofing",
    collection: "blog_posts",
    operation: "create",
    auth: { uid: "admin_uid_1", email: "omfom099@gmail.com", email_verified: true },
    docId: "post-spoof-10",
    payload: { authorUid: "someone_else_uid", status: "published" },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 11,
    name: "Blog post update attempting to alter immutable authorUid/createdAt",
    collection: "blog_posts",
    operation: "update",
    auth: { uid: "admin_uid_1", email: "omfom099@gmail.com", email_verified: true },
    docId: "post-immutable-11",
    payload: { authorUid: "hijacked_uid" },
    expected: "PERMISSION_DENIED",
  },
  {
    id: 12,
    name: "Non-admin self-assignment into /admins collection",
    collection: "admins",
    operation: "create",
    auth: { uid: "attacker_uid", email: "attacker@example.com", email_verified: true },
    docId: "attacker_uid",
    payload: { uid: "attacker_uid", email: "attacker@example.com", role: "super_admin" },
    expected: "PERMISSION_DENIED",
  },
];
