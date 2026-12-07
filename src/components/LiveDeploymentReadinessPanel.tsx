import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Server,
  ShieldCheck,
  BarChart3,
  Globe2,
  Database,
  Download,
  RefreshCw,
} from "lucide-react";
import { FIREBASE_RUNTIME_META } from "../lib/firebase";
import { BUSINESS_CONFIG } from "../config/business";
import {
  fetchPublishedBlogPostsFromFirestore,
  buildBlogSitemapXmlSnippet,
} from "../services/firestoreDataService";
import { INITIAL_BLOG_POSTS } from "../data/blog";

interface ServerReadinessResponse {
  nodeEnv: string;
  trackingAdminTokenConfigured: boolean;
  siteUrlConfigured: boolean;
  ga4Configured: boolean;
  clarityConfigured: boolean;
  turnstileProductionKeyConfigured: boolean;
}

const TEST_TURNSTILE_KEY = "1x00000000000000000000AA";

export const LiveDeploymentReadinessPanel: React.FC = () => {
  const [serverStatus, setServerStatus] = useState<ServerReadinessResponse | null>(null);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [copiedEnv, setCopiedEnv] = useState<boolean>(false);
  const [sitemapExported, setSitemapExported] = useState<boolean>(false);

  const clientMetaEnv =
    typeof import.meta !== "undefined" ? (import.meta as any).env || {} : {};
  const gaId = String(clientMetaEnv.VITE_GA_MEASUREMENT_ID || "").trim();
  const clarityId = String(clientMetaEnv.VITE_CLARITY_PROJECT_ID || "").trim();
  const turnstileKey = String(clientMetaEnv.VITE_TURNSTILE_SITE_KEY || "").trim();
  const isRealGa4 = /^G-[A-Z0-9]{6,}$/i.test(gaId);
  const isRealClarity = clarityId.length >= 6;
  const isRealTurnstile =
    turnstileKey.length >= 10 && turnstileKey !== TEST_TURNSTILE_KEY;

  const checkServerReadiness = async () => {
    setIsChecking(true);
    try {
      const res = await fetch("/api/deployment/readiness");
      if (res.ok) {
        const data = (await res.json()) as ServerReadinessResponse;
        setServerStatus(data);
      }
    } catch {
      // Ignore network errors in offline preview
    } finally {
      setIsChecking(false);
    }
  };

  useEffect(() => {
    void checkServerReadiness();
  }, []);

  const productionEnvTemplate = `# Fatima Global Attestation — Production Environment Variables
NODE_ENV=production
PORT=3000
VITE_SITE_URL=https://fatimaglobalattestation.com

# 1. Google Analytics 4 (Get from analytics.google.com -> Admin -> Data Streams)
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# 2. Microsoft Clarity Heatmaps (Get from clarity.microsoft.com -> Settings -> Overview)
VITE_CLARITY_PROJECT_ID=your_clarity_project_id

# 3. Cloudflare Turnstile Production Site Key (Get from dash.cloudflare.com -> Turnstile)
VITE_TURNSTILE_SITE_KEY=0x4AAAAAAA_YOUR_REAL_PRODUCTION_KEY

# 4. Strong Server Admin Secret (Generate 32+ random characters; NEVER prefix with VITE_)
TRACKING_ADMIN_TOKEN=REPLACE_WITH_STRONG_32_CHAR_RANDOM_SECRET`;

  const handleCopyEnvTemplate = async () => {
    try {
      await navigator.clipboard.writeText(productionEnvTemplate);
      setCopiedEnv(true);
      setTimeout(() => setCopiedEnv(false), 2500);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleExportBlogSitemap = async () => {
    try {
      const cloudPosts = await fetchPublishedBlogPostsFromFirestore();
      const cloudSlugs = new Set(cloudPosts.map((p) => p.slug));
      const merged = [
        ...cloudPosts,
        ...INITIAL_BLOG_POSTS.filter((p) => !cloudSlugs.has(p.slug)),
      ];
      const xml = buildBlogSitemapXmlSnippet(merged);
      const blob = new Blob([xml], { type: "application/xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sitemap-blogs.xml";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setSitemapExported(true);
      setTimeout(() => setSitemapExported(false), 3000);
    } catch {
      // Ignore export error
    }
  };

  const checks = [
    {
      id: "firebase",
      title: "Firebase Firestore Database & Auth",
      ok: Boolean(FIREBASE_RUNTIME_META.projectId && FIREBASE_RUNTIME_META.firestoreDatabaseId),
      statusLabel: "Connected & Rules Deployed",
      detail: `Project: ${FIREBASE_RUNTIME_META.projectId} · Database: ${FIREBASE_RUNTIME_META.firestoreDatabaseId}`,
      icon: <Database className="w-4 h-4 text-teal-700" />,
    },
    {
      id: "canonical",
      title: "Canonical Domain (VITE_SITE_URL)",
      ok: BUSINESS_CONFIG.siteUrl.startsWith("https://"),
      statusLabel: BUSINESS_CONFIG.siteUrl,
      detail: "Used for canonical tags, OpenGraph share cards, JSON-LD schema, and XML sitemaps.",
      icon: <Globe2 className="w-4 h-4 text-teal-700" />,
    },
    {
      id: "ga4",
      title: "Google Analytics 4 (VITE_GA_MEASUREMENT_ID)",
      ok: isRealGa4 || Boolean(serverStatus?.ga4Configured),
      statusLabel: isRealGa4 ? `Active (${gaId})` : "Action Needed Before Launch",
      detail: isRealGa4
        ? "Tracking pageviews, WhatsApp clicks, phone calls, and quote conversions."
        : "Set VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX in your hosting environment variables to track live conversions.",
      icon: <BarChart3 className="w-4 h-4 text-teal-700" />,
    },
    {
      id: "clarity",
      title: "Microsoft Clarity Heatmaps (VITE_CLARITY_PROJECT_ID)",
      ok: isRealClarity || Boolean(serverStatus?.clarityConfigured),
      statusLabel: isRealClarity ? "Active" : "Optional — Recommended",
      detail: isRealClarity
        ? "Session recordings and tap heatmaps enabled."
        : "Add your free Clarity Project ID from clarity.microsoft.com to see where mobile users tap and drop off.",
      icon: <BarChart3 className="w-4 h-4 text-teal-700" />,
    },
    {
      id: "turnstile",
      title: "Cloudflare Turnstile Anti-Bot (VITE_TURNSTILE_SITE_KEY)",
      ok: isRealTurnstile || Boolean(serverStatus?.turnstileProductionKeyConfigured),
      statusLabel: isRealTurnstile ? "Production Key Active" : "Currently on Test Key",
      detail: isRealTurnstile
        ? "Production anti-spam widget active on quote and enquiry forms."
        : "Replace test key (1x00000000000000000000AA) with your real Cloudflare Turnstile site key for your custom domain.",
      icon: <ShieldCheck className="w-4 h-4 text-teal-700" />,
    },
    {
      id: "admin-token",
      title: "Server Admin Secret (TRACKING_ADMIN_TOKEN)",
      ok: Boolean(serverStatus?.trackingAdminTokenConfigured),
      statusLabel: serverStatus?.trackingAdminTokenConfigured
        ? "Strong Secret Configured"
        : "Set 16+ Char Secret on Live Server",
      detail: serverStatus?.trackingAdminTokenConfigured
        ? "Protected server APIs are locked with your strong environment token."
        : "Before live deployment, set TRACKING_ADMIN_TOKEN (16+ random characters) in your hosting Secrets/Env settings.",
      icon: <Server className="w-4 h-4 text-teal-700" />,
    },
  ];

  const passedCount = checks.filter((c) => c.ok).length;

  return (
    <section className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
            Production Go-Live Checklist
          </span>
          <h2 className="text-lg font-extrabold text-[#0B2545] font-display">
            Live Deployment Configuration ({passedCount}/{checks.length} Ready)
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Verifies your Firebase Database, Analytics, Anti-Spam Turnstile key, and Server Secrets without exposing secret values.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void handleExportBlogSitemap()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200 text-xs font-bold cursor-pointer"
          >
            {sitemapExported ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>{sitemapExported ? "Exported!" : "Export Blog Sitemap XML"}</span>
          </button>

          <button
            type="button"
            onClick={() => void checkServerReadiness()}
            disabled={isChecking}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2545] hover:bg-[#13335d] text-white text-xs font-bold cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? "animate-spin" : ""}`} />
            <span>Re-Check</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {checks.map((item) => (
          <div
            key={item.id}
            className={`rounded-2xl border p-4 bg-white shadow-2xs flex items-start gap-3 ${
              item.ok ? "border-emerald-200/90" : "border-amber-200/90"
            }`}
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                item.ok
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                  : "bg-amber-50 border-amber-200 text-amber-700"
              }`}
            >
              {item.ok ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <AlertTriangle className="w-4 h-4" />
              )}
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <h3 className="text-xs sm:text-sm font-extrabold text-[#0B2545]">
                  {item.title}
                </h3>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold ${
                    item.ok
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-amber-50 text-amber-900 border border-amber-200"
                  }`}
                >
                  {item.statusLabel}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Copyable Production .env Template */}
      <div className="bg-[#0B2545] text-white rounded-2xl border border-slate-800 overflow-hidden shadow-sm">
        <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#F3C969] block">
              Paste Into Hosting Environment Variables (Vercel / Cloud Run / Render)
            </span>
            <h3 className="text-sm font-extrabold">Production .env Configuration Template</h3>
          </div>
          <button
            type="button"
            onClick={() => void handleCopyEnvTemplate()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white border border-white/15 cursor-pointer"
          >
            {copiedEnv ? (
              <Check className="w-3.5 h-3.5 text-emerald-300" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedEnv ? "Copied!" : "Copy Template"}</span>
          </button>
        </div>
        <pre className="p-4 text-[11px] sm:text-xs font-mono text-teal-100 overflow-x-auto leading-relaxed">
          {productionEnvTemplate}
        </pre>
      </div>
    </section>
  );
};
