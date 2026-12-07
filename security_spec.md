# Firestore Security Specification — Fatima Global Attestation

## 1. Data Invariants & Access Matrix

1. **Default-Deny Catch-All**: Every path not explicitly matched is denied (`allow read, write: if false;`).
2. **Verified Admin Gate**: `isAdmin()` strictly requires `request.auth != null && request.auth.token.email_verified == true` AND either the bootstrapped founder email (`omfom099@gmail.com`) or membership in `/admins/{request.auth.uid}`. Unverified emails are always rejected.
3. **PII Split-Collection Isolation**:
   - `/tracking_orders/{fgaId}` stores sensitive customer PII (`customerName`, `customerDob`, `customerPhone`). Access (`get`, `list`, `create`, `update`, `delete`) is strictly `isAdmin()`.
   - `/tracking_public/{fgaId}` stores only masked non-PII status (`maskedCustomerName`, `status`, `delayReason`, `history`). Public `get` is permitted ONLY with a valid `FGA-YYYY-XXXXXXXX` ID; public `list` is strictly DENIED so tracking numbers cannot be enumerated or scraped.
   - Atomic sync: Admin creation of `/tracking_public/{fgaId}` checks `existsAfter(/databases/$(database)/documents/tracking_orders/$(fgaId))` to enforce synchronized creation in the same batch.
4. **Zero-Lead-Loss Public Intake (`/quote_leads/{leadId}`)**:
   - Public visitors can ONLY `create` a strictly validated document with `status == 'new'`, bounded string sizes, valid channel (`whatsapp` | `email`), and server-enforced timestamps (`createdAt == request.time && updatedAt == request.time`).
   - Public `get`, `list`, `update`, and `delete` are strictly DENIED to protect customer PII. Only `isAdmin()` can read, update status/notes, or delete leads.
5. **Public Blog CMS (`/blog_posts/{postId}`)**:
   - Public `get` and `list` are restricted strictly to `resource.data.status == 'published'` (drafts are visible only to `isAdmin()`).
   - `create`, `update`, and `delete` require `isAdmin()`, strict schema validation, bounded string/array sizes, `authorUid == request.auth.uid` on create, immutable `authorUid`/`createdAt`, and `request.time` timestamps.

## 2. The "Dirty Dozen" Adversarial Payloads

| # | Target Collection | Attack Vector | Expected Result |
|---|-------------------|---------------|-----------------|
| 1 | `/quote_leads/{id}` | Shadow field injection (`{ ..., isVerified: true }`) | `PERMISSION_DENIED` |
| 2 | `/quote_leads/{id}` | State shortcutting on create (`status: "converted"`) | `PERMISSION_DENIED` |
| 3 | `/quote_leads/{id}` | Public `get` / `list` PII scraping | `PERMISSION_DENIED` |
| 4 | `/quote_leads/{id}` | Client-forged `createdAt` timestamp (not `request.time`) | `PERMISSION_DENIED` |
| 5 | `/quote_leads/{id}` | Resource poisoning (`documentDetails` > 400 chars or 1.5KB doc ID) | `PERMISSION_DENIED` |
| 6 | `/tracking_orders/{id}` | Unauthenticated or non-admin `get` / `list` of customer DOB & phone | `PERMISSION_DENIED` |
| 7 | `/tracking_public/{id}` | Public `list` scraping of all FGA tracking records | `PERMISSION_DENIED` |
| 8 | `/tracking_public/{id}` | Spoofed admin email with `email_verified: false` writing a status | `PERMISSION_DENIED` |
| 9 | `/blog_posts/{id}` | Public `get` or `list` attempting to read `status: "draft"` | `PERMISSION_DENIED` |
| 10 | `/blog_posts/{id}` | Admin create with `authorUid` spoofed to another UID | `PERMISSION_DENIED` |
| 11 | `/blog_posts/{id}` | Update mutating immutable `createdAt` or `authorUid` | `PERMISSION_DENIED` |
| 12 | `/admins/{uid}` | Non-admin self-assigning `role: "super_admin"` | `PERMISSION_DENIED` |
