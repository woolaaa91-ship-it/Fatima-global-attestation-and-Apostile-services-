import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
  type Timestamp,
} from "firebase/firestore";
import { db, auth, OperationType, handleFirestoreError } from "../lib/firebase";
import type { BlogPost } from "../data/blog";
import { BLOG_CATEGORY_IMAGES } from "../data/blog";
import type {
  FgaOrderRecord,
  FgaWorkflowStatus,
  FgaOrderHistoryItem,
} from "../utils/fgaTrackingStorage";
import { BUSINESS_CONFIG } from "../config/business";

// =============================================================================
// DEFENSIVE PAYLOAD SANITIZERS (Synchronized Verbatim with firebase-blueprint.json)
// =============================================================================
function clampStr(val: string | undefined | null, maxLen: number, fallback = ""): string {
  const cleaned = String(val ?? "").replace(/\s+/g, " ").trim();
  const base = cleaned || fallback;
  return base.slice(0, maxLen);
}

function clampMultiline(val: string | undefined | null, maxLen: number, fallback = ""): string {
  const cleaned = String(val ?? "").trim();
  const base = cleaned || fallback;
  return base.slice(0, maxLen);
}

function sanitizeSafeId(raw: string, prefix: string): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9_\-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120);
  return cleaned || `${prefix}_${Date.now()}`;
}

function sanitizeSlug(raw: string): string {
  const slug = raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 160);
  return slug.length >= 2 ? slug : `guide-${Date.now()}`;
}

export function maskCustomerNameForPublic(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "Client";
  return parts
    .map((part) => {
      if (part.length <= 2) return `${part[0]}*`;
      return `${part.slice(0, 2)}${"*".repeat(Math.min(4, part.length - 2))}`;
    })
    .join(" ")
    .slice(0, 100);
}

function timestampToIso(ts: unknown, fallbackIso?: string): string {
  if (ts && typeof ts === "object" && typeof (ts as Timestamp).toDate === "function") {
    return (ts as Timestamp).toDate().toISOString();
  }
  if (typeof ts === "string" && ts.length >= 10) return ts;
  return fallbackIso || new Date().toISOString();
}

// =============================================================================
// 1.1 BLOG CMS FIRESTORE PERSISTENCE (/blog_posts)
// =============================================================================
export interface FirestoreBlogPost extends BlogPost {
  status: "published" | "draft";
  authorUid: string;
}

function mapDocToBlogPost(docId: string, data: Record<string, unknown>): FirestoreBlogPost {
  const category = String(data.category || "Apostille Guides");
  const rawTags = Array.isArray(data.tags)
    ? data.tags.filter((t): t is string => typeof t === "string").slice(0, 12)
    : [];
  const rawFaqs: BlogPost["faqs"] = Array.isArray(data.faqs)
    ? data.faqs
        .filter(
          (f): f is { question: string; answer: string } =>
            Boolean(f && typeof f === "object" && typeof (f as any).question === "string")
        )
        .map((f) => ({ question: f.question, answer: String(f.answer || "") }))
        .slice(0, 15)
    : [];
  const rawSources = Array.isArray(data.officialSources)
    ? data.officialSources
        .filter(
          (s): s is { name: string; url: string } =>
            Boolean(s && typeof s === "object" && typeof (s as any).name === "string")
        )
        .map((s) => ({ name: s.name, url: String(s.url || "https://mea.gov.in") }))
        .slice(0, 10)
    : [];

  return {
    id: String(data.id || docId),
    slug: String(data.slug || docId),
    title: String(data.title || "Untitled Guide"),
    seoTitle: String(data.seoTitle || data.title || "Untitled Guide"),
    metaDescription: String(data.metaDescription || data.excerpt || ""),
    category: category as BlogPost["category"],
    excerpt: String(data.excerpt || ""),
    featuredImage: String(
      data.featuredImage || BLOG_CATEGORY_IMAGES[category] || BLOG_CATEGORY_IMAGES["Apostille Guides"]
    ),
    author: {
      name: String(data.authorName || "Fatima Global Documentation Team"),
      role: String(data.authorRole || "Consular & Legalization Compliance"),
    },
    publishedDate: String(data.publishedDate || new Date().toISOString().split("T")[0]),
    updatedDate: String(data.updatedDate || new Date().toISOString().split("T")[0]),
    readTime: String(data.readTime || "5 min read"),
    tags: rawTags,
    tableOfContents: [],
    content: String(data.content || ""),
    faqs: rawFaqs,
    relatedServiceSlug: String(data.relatedServiceSlug || "/sdm-apostille-services"),
    officialSources: rawSources,
    isCustom: true,
    status: data.status === "draft" ? "draft" : "published",
    authorUid: String(data.authorUid || ""),
  };
}

export async function fetchPublishedBlogPostsFromFirestore(): Promise<FirestoreBlogPost[]> {
  const colPath = "blog_posts";
  try {
    const q = query(
      collection(db, colPath),
      where("status", "==", "published"),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapDocToBlogPost(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colPath);
  }
}

export async function fetchAllBlogPostsForAdminFromFirestore(): Promise<FirestoreBlogPost[]> {
  const colPath = "blog_posts";
  try {
    const q = query(collection(db, colPath), limit(200));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapDocToBlogPost(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => b.updatedDate.localeCompare(a.updatedDate));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colPath);
  }
}

export async function saveBlogPostToFirestore(
  post: BlogPost,
  status: "published" | "draft" = "published"
): Promise<FirestoreBlogPost> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Please sign in with your verified Google Admin account first.");
  }

  const today = new Date().toISOString().split("T")[0];
  const safeId = sanitizeSafeId(post.id || `blog_${Date.now()}`, "blog");
  const safeSlug = sanitizeSlug(post.slug || post.title || safeId);
  const docPath = `blog_posts/${safeId}`;
  const docRef = doc(db, "blog_posts", safeId);

  const safeCategory = clampStr(post.category, 80, "Apostille Guides");
  const safeTitle = clampStr(post.title, 200, "Untitled Documentation Guide");
  const safeExcerpt = clampStr(
    post.excerpt,
    500,
    `${safeTitle} — practical official attestation and apostille guidance from New Delhi.`
  );
  const safeMeta = clampStr(post.metaDescription, 360, safeExcerpt);
  const safeContent = clampMultiline(
    post.content,
    60000,
    `${safeTitle}\n\n${safeExcerpt}`
  );
  const safeTags = (post.tags || [])
    .map((t) => clampStr(t, 40))
    .filter(Boolean)
    .slice(0, 12);
  const safeFaqs = (post.faqs || [])
    .filter((f) => f.question?.trim() && f.answer?.trim())
    .slice(0, 15)
    .map((f) => ({
      question: clampStr(f.question, 220),
      answer: clampStr(f.answer, 800),
    }));
  const safeSources = (post.officialSources || [])
    .filter((s) => s.name?.trim() && s.url?.trim())
    .slice(0, 10)
    .map((s) => ({
      name: clampStr(s.name, 140),
      url: clampStr(s.url, 300),
    }));

  const commonFields = {
    slug: safeSlug,
    title: safeTitle.length >= 3 ? safeTitle : "Attestation Guide",
    seoTitle: clampStr(post.seoTitle || safeTitle, 200, safeTitle),
    metaDescription: safeMeta.length >= 10 ? safeMeta : `${safeTitle} official process guide.`,
    category: safeCategory.length >= 2 ? safeCategory : "Apostille Guides",
    excerpt: safeExcerpt.length >= 10 ? safeExcerpt : `${safeTitle} complete guide.`,
    featuredImage: clampStr(
      post.featuredImage || BLOG_CATEGORY_IMAGES[safeCategory] || "/og-share-card.jpg",
      500,
      "/og-share-card.jpg"
    ),
    authorName: clampStr(post.author?.name, 120, "Fatima Global Documentation Team"),
    authorRole: clampStr(post.author?.role, 120, "Consular & Legalization Compliance"),
    publishedDate: clampStr(post.publishedDate || today, 32, today),
    updatedDate: today,
    readTime: clampStr(post.readTime, 40, "5 min read"),
    tags: safeTags,
    content: safeContent.length >= 20 ? safeContent : `${safeContent} — Fatima Global Attestation New Delhi.`,
    relatedServiceSlug: clampStr(post.relatedServiceSlug, 160, "/sdm-apostille-services"),
    faqs: safeFaqs,
    officialSources: safeSources,
    status,
  };

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      await updateDoc(docRef, {
        ...commonFields,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        id: safeId,
        authorUid: user.uid,
        ...commonFields,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return mapDocToBlogPost(safeId, {
      id: safeId,
      authorUid: existingSnap.exists()
        ? String(existingSnap.data()?.authorUid || user.uid)
        : user.uid,
      ...commonFields,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function deleteBlogPostFromFirestore(postId: string): Promise<void> {
  const safeId = sanitizeSafeId(postId, "blog");
  const docPath = `blog_posts/${safeId}`;
  try {
    await deleteDoc(doc(db, "blog_posts", safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

export function buildBlogSitemapXmlSnippet(posts: BlogPost[]): string {
  const baseUrl = BUSINESS_CONFIG.siteUrl.replace(/\/+$/, "");
  const urls = posts
    .map((p) => {
      const lastmod = p.updatedDate || p.publishedDate || new Date().toISOString().split("T")[0];
      return `  <url>\n    <loc>${baseUrl}/blog/${p.slug}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// =============================================================================
// 1.2 PERMANENT TRACKING ORDERS FIRESTORE PERSISTENCE (PII-ISOLATED SPLIT)
// =============================================================================
export async function upsertTrackingOrderToFirestore(
  record: FgaOrderRecord
): Promise<boolean> {
  const user = auth.currentUser;
  if (!user) return false;

  const fgaId = record.fgaId.trim().toUpperCase();
  const adminRef = doc(db, "tracking_orders", fgaId);
  const publicRef = doc(db, "tracking_public", fgaId);

  const safeHistory: FgaOrderHistoryItem[] = (
    record.history && record.history.length > 0
      ? record.history
      : [{ status: record.status, updatedAt: record.updatedAt }]
  )
    .slice(0, 40)
    .map((entry) => ({
      status: clampStr(entry.status, 80, "Received at Delhi Desk") as FgaWorkflowStatus,
      ...(entry.delayReason ? { delayReason: clampStr(entry.delayReason, 240) } : {}),
      updatedAt: clampStr(entry.updatedAt, 40, new Date().toISOString()),
    }));

  const safeName = clampStr(record.customerName, 100, "Client");
  const safeDob = clampStr(record.customerDob, 24, "N/A");
  const safeStatus = clampStr(record.status, 80, "Received at Delhi Desk");
  const safeCreatedIso = clampStr(record.createdAt, 40, new Date().toISOString());
  const safeUpdatedIso = clampStr(record.updatedAt, 40, new Date().toISOString());

  try {
    const existingAdminSnap = await getDoc(adminRef);
    const batch = writeBatch(db);

    if (existingAdminSnap.exists()) {
      const adminUpdate: Record<string, unknown> = {
        customerName: safeName,
        customerDob: safeDob,
        status: safeStatus,
        history: safeHistory,
        updatedByUid: user.uid,
        updatedAtIso: safeUpdatedIso,
        updatedAt: serverTimestamp(),
      };
      if (record.customerPhone?.trim()) {
        adminUpdate.customerPhone = clampStr(record.customerPhone, 24);
      }
      if (record.delayReason?.trim()) {
        adminUpdate.delayReason = clampStr(record.delayReason, 240);
      }
      if (record.documentNote?.trim()) {
        adminUpdate.documentNote = clampStr(record.documentNote, 200);
      }

      const publicUpdate: Record<string, unknown> = {
        maskedCustomerName: maskCustomerNameForPublic(safeName),
        status: safeStatus,
        history: safeHistory,
        updatedByUid: user.uid,
        updatedAtIso: safeUpdatedIso,
        updatedAt: serverTimestamp(),
      };
      if (record.delayReason?.trim()) {
        publicUpdate.delayReason = clampStr(record.delayReason, 240);
      }

      batch.update(adminRef, adminUpdate);
      batch.update(publicRef, publicUpdate);
    } else {
      const adminCreate: Record<string, unknown> = {
        fgaId,
        customerName: safeName,
        customerDob: safeDob,
        status: safeStatus,
        history: safeHistory,
        updatedByUid: user.uid,
        createdAtIso: safeCreatedIso,
        updatedAtIso: safeUpdatedIso,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (record.customerPhone?.trim()) {
        adminCreate.customerPhone = clampStr(record.customerPhone, 24);
      }
      if (record.delayReason?.trim()) {
        adminCreate.delayReason = clampStr(record.delayReason, 240);
      }
      if (record.documentNote?.trim()) {
        adminCreate.documentNote = clampStr(record.documentNote, 200);
      }

      const publicCreate: Record<string, unknown> = {
        fgaId,
        maskedCustomerName: maskCustomerNameForPublic(safeName),
        status: safeStatus,
        history: safeHistory,
        updatedByUid: user.uid,
        createdAtIso: safeCreatedIso,
        updatedAtIso: safeUpdatedIso,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (record.delayReason?.trim()) {
        publicCreate.delayReason = clampStr(record.delayReason, 240);
      }

      batch.set(adminRef, adminCreate);
      batch.set(publicRef, publicCreate);
    }

    await batch.commit();
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `tracking_orders/${fgaId}`);
  }
}

export async function deleteTrackingOrderFromFirestore(fgaId: string): Promise<boolean> {
  if (!auth.currentUser) return false;
  const normalized = fgaId.trim().toUpperCase();
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, "tracking_orders", normalized));
    batch.delete(doc(db, "tracking_public", normalized));
    await batch.commit();
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `tracking_orders/${normalized}`);
  }
}

export async function fetchAllTrackingOrdersFromFirestore(): Promise<FgaOrderRecord[]> {
  if (!auth.currentUser) return [];
  const colPath = "tracking_orders";
  try {
    const q = query(collection(db, colPath), orderBy("updatedAt", "desc"), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        fgaId: String(data.fgaId || d.id),
        customerName: String(data.customerName || "Client"),
        customerDob: String(data.customerDob || "N/A"),
        customerPhone: typeof data.customerPhone === "string" ? data.customerPhone : undefined,
        status: String(data.status || "Received at Delhi Desk") as FgaWorkflowStatus,
        delayReason: typeof data.delayReason === "string" ? data.delayReason : undefined,
        documentNote: typeof data.documentNote === "string" ? data.documentNote : undefined,
        createdAt: timestampToIso(data.createdAt, data.createdAtIso),
        updatedAt: timestampToIso(data.updatedAt, data.updatedAtIso),
        history: Array.isArray(data.history) ? (data.history as FgaOrderHistoryItem[]) : [],
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colPath);
  }
}

export async function lookupTrackingPublicFromFirestore(
  fgaId: string
): Promise<FgaOrderRecord | null> {
  const normalized = fgaId.trim().toUpperCase();
  const docPath = `tracking_public/${normalized}`;
  try {
    const snap = await getDoc(doc(db, "tracking_public", normalized));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      fgaId: String(data.fgaId || normalized),
      customerName: String(data.maskedCustomerName || "Verified Client"),
      customerDob: "",
      status: String(data.status || "Received at Delhi Desk") as FgaWorkflowStatus,
      delayReason: typeof data.delayReason === "string" ? data.delayReason : undefined,
      createdAt: timestampToIso(data.createdAt, data.createdAtIso),
      updatedAt: timestampToIso(data.updatedAt, data.updatedAtIso),
      history: Array.isArray(data.history) ? (data.history as FgaOrderHistoryItem[]) : [],
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }
}

// =============================================================================
// 1.3 QUOTE LEADS CRM FIRESTORE PERSISTENCE (/quote_leads)
// =============================================================================
export type QuoteLeadStatus = "new" | "contacted" | "converted" | "closed";

export interface QuoteLeadRecord {
  id: string;
  fullName: string;
  cityState: string;
  services: string;
  destinationCountry: string;
  purpose: string;
  documentDetails: string;
  channel: "whatsapp" | "email";
  sourcePage: string;
  status: QuoteLeadStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubmitQuoteLeadInput {
  fullName: string;
  cityState: string;
  services: string;
  destinationCountry: string;
  purpose: string;
  documentDetails: string;
  channel: "whatsapp" | "email";
  sourcePage: string;
}

export async function submitQuoteLeadToFirestore(
  input: SubmitQuoteLeadInput
): Promise<string> {
  const randomSuffix = Math.random().toString(36).slice(2, 8);
  const leadId = sanitizeSafeId(`lead_${Date.now()}_${randomSuffix}`, "lead");
  const docPath = `quote_leads/${leadId}`;

  const payload = {
    fullName: clampStr(input.fullName, 100, "Client"),
    cityState: clampStr(input.cityState, 120, "India"),
    services: clampStr(input.services, 240, "Attestation Enquiry"),
    destinationCountry: clampStr(input.destinationCountry, 120, "Not Specified"),
    purpose: clampStr(input.purpose, 120, "General"),
    documentDetails: clampStr(input.documentDetails, 400, "Document Consultation"),
    channel: input.channel === "email" ? "email" : "whatsapp",
    sourcePage: clampStr(input.sourcePage, 200, "/"),
    status: "new",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, "quote_leads", leadId), payload);
    return leadId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export async function fetchQuoteLeadsFromFirestore(): Promise<QuoteLeadRecord[]> {
  if (!auth.currentUser) return [];
  const colPath = "quote_leads";
  try {
    const q = query(collection(db, colPath), orderBy("createdAt", "desc"), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        fullName: String(data.fullName || ""),
        cityState: String(data.cityState || ""),
        services: String(data.services || ""),
        destinationCountry: String(data.destinationCountry || ""),
        purpose: String(data.purpose || ""),
        documentDetails: String(data.documentDetails || ""),
        channel: data.channel === "email" ? "email" : "whatsapp",
        sourcePage: String(data.sourcePage || "/"),
        status: (data.status as QuoteLeadStatus) || "new",
        adminNotes: typeof data.adminNotes === "string" ? data.adminNotes : "",
        createdAt: timestampToIso(data.createdAt),
        updatedAt: timestampToIso(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colPath);
  }
}

export async function updateQuoteLeadInFirestore(
  leadId: string,
  status: QuoteLeadStatus,
  adminNotes: string
): Promise<void> {
  const safeId = sanitizeSafeId(leadId, "lead");
  const docPath = `quote_leads/${safeId}`;
  try {
    await updateDoc(doc(db, "quote_leads", safeId), {
      status,
      adminNotes: clampStr(adminNotes, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deleteQuoteLeadFromFirestore(leadId: string): Promise<void> {
  const safeId = sanitizeSafeId(leadId, "lead");
  const docPath = `quote_leads/${safeId}`;
  try {
    await deleteDoc(doc(db, "quote_leads", safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
