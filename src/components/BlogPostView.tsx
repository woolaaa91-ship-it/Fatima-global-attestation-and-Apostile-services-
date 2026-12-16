import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BlogPost, INITIAL_BLOG_POSTS, getAllBlogPosts } from "../data/blog";
import { ArticleCategoryThumbnail } from "./BlogList";
import { QuoteForm } from "./QuoteForm";
import { getWhatsAppUrl } from "../config/business";
import {
  scrollToSectionById,
  useAccordionScrollAnchor,
  useImagePopupHistory,
} from "../utils/modalHistory";
import { useLaminationAfterAutoScroll } from "../hooks/useLaminationAfterAutoScroll";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useFaqJsonLd } from "../hooks/useFaqJsonLd";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  Share2,
  BookOpen,
  Camera,
  ZoomIn,
  X,
  Compass,
} from "lucide-react";

interface BlogPostViewProps {
  post: BlogPost;
  onNavigate: (path: string) => void;
}

interface TocEntry {
  id: string;
  title: string;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHref(rawHref: string): string | null {
  const trimmed = rawHref.trim();
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return null;
}

function renderInlineMarkdown(text: string): string {
  const escaped = escapeHtml(text);

  // Extract inline code spans first so inner asterisks/brackets stay literal
  const codeSegments: string[] = [];
  let tokenized = escaped.replace(/`([^`]+)`/g, (_match, code: string) => {
    const idx = codeSegments.length;
    codeSegments.push(
      `<code class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-900 font-mono text-[0.88em] border border-slate-200/80">${code}</code>`
    );
    return `\u0000CODE_${idx}\u0000`;
  });

  // Markdown links [label](href)
  const linkSegments: string[] = [];
  tokenized = tokenized.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_match, label: string, rawHref: string) => {
      const safeHref = sanitizeHref(rawHref);
      if (!safeHref) return label;
      const idx = linkSegments.length;
      const isInternal = safeHref.startsWith("/") || safeHref.startsWith("#");
      const htmlLink = isInternal
        ? `<a href="${escapeHtml(safeHref)}" data-internal-href="${escapeHtml(
            safeHref
          )}" class="font-semibold text-teal-700 hover:text-teal-900 underline decoration-teal-500/40 underline-offset-2 transition-colors">${label}</a>`
        : `<a href="${escapeHtml(
            safeHref
          )}" target="_blank" rel="noopener noreferrer" class="font-semibold text-teal-700 hover:text-teal-900 underline decoration-teal-500/40 underline-offset-2 transition-colors">${label}</a>`;
      linkSegments.push(htmlLink);
      return `\u0000LINK_${idx}\u0000`;
    }
  );

  // Bold (**text**) then italic (*text*)
  tokenized = tokenized.replace(
    /\*\*([^*]+)\*\*/g,
    '<strong class="text-slate-900 font-semibold">$1</strong>'
  );
  tokenized = tokenized.replace(
    /(^|[^*])\*([^*]+)\*(?!\*)/g,
    '$1<em class="italic text-slate-700">$2</em>'
  );

  // Restore links and code spans
  tokenized = tokenized.replace(/\u0000LINK_(\d+)\u0000/g, (_m, i) => linkSegments[Number(i)] || "");
  tokenized = tokenized.replace(/\u0000CODE_(\d+)\u0000/g, (_m, i) => codeSegments[Number(i)] || "");
  return tokenized;
}

function isTableSeparatorLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes("|")) return false;
  const cells = trimmed
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function splitTableCells(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function parseBlogContentToHtml(
  content: string,
  tableOfContents?: { id: string; title: string }[]
): { resolvedToc: TocEntry[]; html: string } {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const resolvedToc: TocEntry[] = [];
  const blocks: string[] = [];

  const stripNum = (s: string) => s.replace(/^\d+\.\s*/, "").trim().toLowerCase();

  let i = 0;
  let h2Count = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push('<hr class="my-6 border-t border-slate-200" />');
      i += 1;
      continue;
    }

    // H2 Heading
    if (trimmed.startsWith("## ")) {
      const headingText = trimmed.slice(3).trim();
      const matched =
        tableOfContents?.find(
          (t) =>
            t.title.trim().toLowerCase() === headingText.toLowerCase() ||
            stripNum(t.title) === stripNum(headingText)
        ) || tableOfContents?.[h2Count];
      const headingId = matched ? matched.id : `section-${h2Count + 1}`;
      h2Count += 1;
      resolvedToc.push({ id: headingId, title: headingText });
      blocks.push(
        `<h2 id="${escapeHtml(
          headingId
        )}" class="scroll-mt-24 text-xl sm:text-2xl font-bold text-slate-950 font-display mt-8 mb-3 pt-4 border-t border-slate-100 first:mt-0 first:pt-0 first:border-t-0">${renderInlineMarkdown(
          headingText
        )}</h2>`
      );
      i += 1;
      continue;
    }

    // H3 Heading
    if (trimmed.startsWith("### ")) {
      const subHeading = trimmed.slice(4).trim();
      blocks.push(
        `<h3 class="text-base sm:text-lg font-bold text-slate-900 font-display mt-5 mb-2">${renderInlineMarkdown(
          subHeading
        )}</h3>`
      );
      i += 1;
      continue;
    }

    // Markdown Pipe Table
    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      isTableSeparatorLine(lines[i + 1])
    ) {
      const headers = splitTableCells(trimmed);
      const alignments = splitTableCells(lines[i + 1]).map((cell) => {
        if (cell.startsWith(":") && cell.endsWith(":")) return "text-center";
        if (cell.endsWith(":")) return "text-right";
        return "text-left";
      });
      i += 2;
      const bodyRows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        bodyRows.push(splitTableCells(lines[i]));
        i += 1;
      }

      const theadHtml = `<thead class="bg-[#0A192F] text-white"><tr>${headers
        .map(
          (cell, colIdx) =>
            `<th class="px-3.5 py-2.5 font-bold ${
              alignments[colIdx] || "text-left"
            } border-b border-slate-700">${renderInlineMarkdown(cell)}</th>`
        )
        .join("")}</tr></thead>`;

      const tbodyHtml = `<tbody class="divide-y divide-slate-200 bg-white">${bodyRows
        .map(
          (row, rowIdx) =>
            `<tr class="${
              rowIdx % 2 === 1 ? "bg-slate-50/70" : "bg-white"
            } hover:bg-teal-50/40 transition-colors">${headers
              .map(
                (_h, colIdx) =>
                  `<td class="px-3.5 py-2.5 align-top text-slate-700 ${
                    alignments[colIdx] || "text-left"
                  }">${renderInlineMarkdown(row[colIdx] || "")}</td>`
              )
              .join("")}</tr>`
        )
        .join("")}</tbody>`;

      const mobileRowsHtml = bodyRows
        .map((row, rowIdx) => {
          const titleHtml = renderInlineMarkdown(row[0] || "");
          const previewHtml =
            headers.length > 2 && row[1]
              ? `<span class="block text-[11px] text-slate-500 mt-0.5 line-clamp-1">${renderInlineMarkdown(row[1])}</span>`
              : "";
          const detailsHtml = headers
            .slice(1)
            .map(
              (headerCell, offset) =>
                `<div class="space-y-0.5"><dt class="text-[10px] font-bold uppercase tracking-wider text-slate-500">${renderInlineMarkdown(headerCell)}</dt><dd class="text-xs text-slate-700 leading-relaxed">${renderInlineMarkdown(row[offset + 1] || "")}</dd></div>`
            )
            .join("");
          return `<details class="group bg-white"${
            rowIdx === 0 ? " open" : ""
          }><summary class="list-none cursor-pointer px-3.5 py-3 flex items-center justify-between gap-2.5 hover:bg-slate-50 transition-colors"><span class="min-w-0 flex-1"><span class="block text-sm font-bold text-[#0A192F] leading-snug">${titleHtml}</span>${previewHtml}</span><span class="shrink-0 text-slate-400 text-xs font-semibold group-open:rotate-180 transition-transform" aria-hidden="true">▾</span></summary><dl class="px-3.5 pb-3.5 pt-2.5 space-y-2.5 border-t border-slate-100 bg-slate-50/70">${detailsHtml}</dl></details>`;
        })
        .join("");

      const mobileHtml = `<div class="md:hidden my-5 rounded-xl border border-slate-200 shadow-2xs overflow-hidden"><div class="px-3.5 py-2 bg-[#0A192F] text-white flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider">${renderInlineMarkdown(
        headers[0] || "Comparison"
      )}</span><span class="text-[10px] text-teal-200 font-medium">Tap row to view</span></div><div class="divide-y divide-slate-200">${mobileRowsHtml}</div></div>`;

      const desktopHtml = `<div class="hidden md:block my-5 overflow-x-auto rounded-xl border border-slate-200 shadow-2xs"><table class="w-full text-left border-collapse text-xs sm:text-sm">${theadHtml}${tbodyHtml}</table></div>`;

      blocks.push(`${mobileHtml}${desktopHtml}`);
      continue;
    }

    // Blockquote (> ...)
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }
      blocks.push(
        `<blockquote class="my-5 p-4 sm:p-5 rounded-xl bg-teal-50/60 border-l-4 border-[#0F766E] text-slate-700 text-sm sm:text-[15px] leading-relaxed">${quoteLines
          .map((l) => renderInlineMarkdown(l))
          .join("<br />")}</blockquote>`
      );
      continue;
    }

    // Unordered List (- ... or * ...)
    if (/^[-*]\s+/.test(trimmed)) {
      const listItems: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        listItems.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i += 1;
      }
      blocks.push(
        `<ul class="my-4 pl-5 space-y-2 list-disc text-slate-700 leading-relaxed">${listItems
          .map((item) => `<li>${renderInlineMarkdown(item)}</li>`)
          .join("")}</ul>`
      );
      continue;
    }

    // Ordered List (1. ...)
    if (/^\d+\.\s+/.test(trimmed)) {
      const listItems: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        listItems.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push(
        `<ol class="my-4 pl-5 space-y-2 list-decimal text-slate-700 leading-relaxed">${listItems
          .map((item) => `<li>${renderInlineMarkdown(item)}</li>`)
          .join("")}</ol>`
      );
      continue;
    }

    // Paragraph (gather contiguous normal lines)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const nextTrimmed = lines[i].trim();
      if (
        !nextTrimmed ||
        nextTrimmed.startsWith("## ") ||
        nextTrimmed.startsWith("### ") ||
        nextTrimmed.startsWith(">") ||
        /^[-*]\s+/.test(nextTrimmed) ||
        /^\d+\.\s+/.test(nextTrimmed) ||
        /^(-{3,}|\*{3,})$/.test(nextTrimmed) ||
        (nextTrimmed.startsWith("|") &&
          i + 1 < lines.length &&
          isTableSeparatorLine(lines[i + 1]))
      ) {
        break;
      }
      paraLines.push(nextTrimmed);
      i += 1;
    }

    if (paraLines.length > 0) {
      blocks.push(
        `<p class="my-3.5 text-slate-700 leading-relaxed">${paraLines
          .map((line) => renderInlineMarkdown(line))
          .join(" ")}</p>`
      );
    }
  }

  return { resolvedToc, html: blocks.join("\n") };
}

export const BlogPostView: React.FC<BlogPostViewProps> = ({ post, onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const captureFaqBeforeOpen = useAccordionScrollAnchor(openFaqIndex);
  const [copied, setCopied] = useState<boolean>(false);
  const [zoomedProof, setZoomedProof] = useState<{
    imageSrc: string;
    label: string;
    caption: string;
    alt: string;
  } | null>(null);

  const [isLaminationModalOpen, setIsLaminationModalOpen] = useState(false);
  const [activeLaminationTab, setActiveLaminationTab] = useState<
    "both" | "before" | "after"
  >("both");
  const laminationSliderRef = useRef<HTMLDivElement | null>(null);
  const laminationModalBodyRef = useRef<HTMLDivElement | null>(null);

  const closeZoomedProof = useCallback(() => {
    setZoomedProof(null);
  }, []);

  const closeLaminationModal = useCallback(() => {
    setIsLaminationModalOpen(false);
  }, []);

  // Intercept browser/mobile Back button so pressing Back closes ONLY the popup without leaving the blog post
  useImagePopupHistory(
    Boolean(zoomedProof),
    closeZoomedProof,
    "blog-desk-proof-zoom"
  );
  useImagePopupHistory(
    isLaminationModalOpen,
    closeLaminationModal,
    "blog-lamination-proof-modal"
  );

  // One-time gentle smooth scroll inside the lamination popup 2s after landing on the After slide
  useLaminationAfterAutoScroll(
    isLaminationModalOpen,
    activeLaminationTab === "after",
    laminationModalBodyRef,
    2000
  );

  const openLaminationModal = (initialTab: "both" | "before" | "after" = "both") => {
    setActiveLaminationTab(initialTab);
    setIsLaminationModalOpen(true);
    setTimeout(() => {
      if (laminationModalBodyRef.current) {
        laminationModalBodyRef.current.scrollTop = 0;
      }
      if (initialTab !== "both") {
        const el = laminationSliderRef.current;
        if (!el) return;
        el.scrollTo({
          left: initialTab === "after" ? el.clientWidth : 0,
          behavior: "auto",
        });
      }
    }, 30);
  };

  const selectLaminationTab = (tab: "both" | "before" | "after") => {
    setActiveLaminationTab(tab);
    if (tab !== "both") {
      setTimeout(() => {
        const el = laminationSliderRef.current;
        if (!el) return;
        el.scrollTo({
          left: tab === "after" ? el.clientWidth : 0,
          behavior: "smooth",
        });
      }, 25);
    }
  };

  const handleLaminationSliderScroll = () => {
    const el = laminationSliderRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextTab = el.scrollLeft > el.clientWidth * 0.45 ? "after" : "before";
    if (nextTab !== activeLaminationTab) {
      setActiveLaminationTab(nextTab);
    }
  };

  useEffect(() => {
    if (!zoomedProof && !isLaminationModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomedProof(null);
        setIsLaminationModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomedProof, isLaminationModalOpen]);

  useFaqJsonLd(post.faqs, {
    title: `Frequently Asked Questions — ${post.title}`,
  });

  const { resolvedToc, html: renderedHtml } = useMemo(
    () => parseBlogContentToHtml(post.content, post.tableOfContents),
    [post.content, post.tableOfContents]
  );

  const { relatedArticles, prevArticle, nextArticle } = useMemo(() => {
    const allPosts =
      typeof window !== "undefined" ? getAllBlogPosts() : INITIAL_BLOG_POSTS;
    const currentIndex = allPosts.findIndex(
      (p) => p.slug === post.slug || p.id === post.id
    );
    const prev =
      currentIndex > 0 ? allPosts[currentIndex - 1] : allPosts[allPosts.length - 1];
    const next =
      currentIndex >= 0 && currentIndex < allPosts.length - 1
        ? allPosts[currentIndex + 1]
        : allPosts[0];
    const candidates = allPosts.filter(
      (p) => p.id !== post.id && p.slug !== post.slug
    );
    const sameCategory = candidates.filter((p) => p.category === post.category);
    const others = candidates.filter((p) => p.category !== post.category);
    return {
      relatedArticles: [...sameCategory, ...others].slice(0, 3),
      prevArticle: prev && prev.slug !== post.slug ? prev : null,
      nextArticle: next && next.slug !== post.slug && next.slug !== prev?.slug ? next : null,
    };
  }, [post.id, post.slug, post.category]);

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: post.title,
          text: post.metaDescription,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleProseClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    const anchor = target?.closest("a[data-internal-href]") as HTMLAnchorElement | null;
    if (!anchor) return;
    const href = anchor.getAttribute("data-internal-href");
    if (!href) return;
    e.preventDefault();
    if (href.startsWith("#")) {
      scrollToSectionById(href.slice(1), "smooth");
    } else {
      onNavigate(href);
    }
  };

  return (
    <article className="bg-slate-50 min-h-screen w-full max-w-full overflow-x-hidden">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <nav
            className="flex items-center gap-1.5 text-xs text-slate-500 flex-wrap min-w-0"
            aria-label="Breadcrumb"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              className="hover:text-slate-900 transition-colors"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/blog");
              }}
              className="hover:text-slate-900 transition-colors"
            >
              Knowledge Centre
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-900 font-semibold truncate max-w-xs sm:max-w-md">
              {post.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Article Header Banner */}
      <header className="bg-white border-b border-slate-200 py-8 sm:py-14">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 rounded-full border border-teal-200">
              {post.category}
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-500 font-medium">{post.readTime}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 font-display tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Author & Timestamp Bar */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-900 text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">
                F
              </div>
              <div>
                <span className="font-semibold text-slate-900 block">
                  {post.author.name}
                </span>
                <span className="text-[11px] text-slate-500">{post.author.role}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Updated: {post.updatedDate}</span>
              </div>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer text-xs"
                title="Share article"
              >
                <Share2 className="w-3 h-3" />
                <span>{copied ? "Link Copied!" : "Share"}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Main 8-Column Article Column */}
          <main className="lg:col-span-8 min-w-0 space-y-8 sm:space-y-10">
            {/* Featured 16:9 Article Banner */}
            <figure className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
              <div className="aspect-video w-full bg-slate-100 overflow-hidden">
                <ArticleCategoryThumbnail
                  post={post}
                  priority={true}
                  variant="hero"
                  sizes="(max-width: 767px) 96vw, 840px"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-3 bg-slate-50 text-xs text-slate-600 text-center border-t border-slate-100 leading-relaxed">
                {post.featuredImageCaption ||
                  `${post.title} — Procedural attestation and verification guide by Fatima Global Attestation, New Delhi.`}
              </figcaption>
            </figure>

            {/* 30-Second Quick Summary (Featured Snippet & Scannability Box) */}
            {post.quickTakeaways && post.quickTakeaways.points.length > 0 && (
              <section
                aria-label="Key Takeaways"
                className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0A192F] to-[#112A4A] text-white border border-teal-500/30 shadow-sm space-y-3.5"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-300 shrink-0" />
                  <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-teal-200">
                    {post.quickTakeaways.headline}
                  </h2>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-100 leading-relaxed">
                  {post.quickTakeaways.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Table of Contents */}
            {resolvedToc.length > 0 && (
              <div className="p-5 sm:p-6 bg-slate-100/90 border border-slate-200 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
                  <BookOpen className="w-4 h-4 text-teal-700" />
                  <span>Table of Contents</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {resolvedToc.map((toc) => (
                    <li key={toc.id}>
                      <a
                        href={`#${toc.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSectionById(toc.id, "smooth");
                        }}
                        className="hover:text-teal-700 hover:underline transition-colors block py-0.5"
                      >
                        {toc.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Structured Article Body */}
            <div
              onClick={handleProseClick}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-10 text-slate-800 leading-relaxed text-sm sm:text-base max-w-none overflow-x-hidden break-words"
              dangerouslySetInnerHTML={{ __html: renderedHtml }}
            />

            {/* Real New Delhi Desk Proof & Authentic Specimen Gallery (E-E-A-T First-Hand Evidence) */}
            {post.deskProof && post.deskProof.items.length > 0 && (
              post.deskProof.variant === "lamination-compare" &&
              post.deskProof.items.length >= 2 ? (
                <section
                  aria-label="Real Lamination Removal Before and After Desk Proof"
                  className="rounded-2xl overflow-hidden shadow-md border border-teal-500/30 bg-white"
                >
                  {/* Home-Style Navy-to-Teal Proof Header Bar */}
                  <div className="bg-gradient-to-r from-[#0B2545] via-[#0F2D52] to-[#0F766E] p-5 sm:p-7 text-white">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                      <div className="flex flex-col sm:flex-row items-start gap-4 min-w-0">
                        {/* Dual Clickable Before/After Preview Thumbnails */}
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => openLaminationModal("before")}
                            aria-label="Open Before Lamination Removal photo proof in popup"
                            className="relative group/thumb rounded-xl overflow-hidden border-2 border-amber-300 shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 active:scale-95 transition-transform"
                          >
                            <img
                              src={post.deskProof.items[0].imageSrc}
                              alt={`${post.deskProof.items[0].alt} (Compact Before thumbnail)`}
                              width={72}
                              height={72}
                              loading="lazy"
                              decoding="async"
                              className="w-16 h-16 sm:w-18 sm:h-18 object-cover group-hover/thumb:scale-105 transition-transform"
                            />
                            <span className="absolute inset-x-0 bottom-0 bg-amber-950/90 text-amber-200 text-[9px] font-extrabold uppercase tracking-wider text-center py-0.5">
                              Before
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => openLaminationModal("after")}
                            aria-label="Open After Safe Lamination Removal photo proof in popup"
                            className="relative group/thumb rounded-xl overflow-hidden border-2 border-emerald-400 shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-95 transition-transform"
                          >
                            <img
                              src={post.deskProof.items[1].imageSrc}
                              alt={`${post.deskProof.items[1].alt} (Compact After thumbnail)`}
                              width={72}
                              height={72}
                              loading="lazy"
                              decoding="async"
                              className="w-16 h-16 sm:w-18 sm:h-18 object-cover object-top group-hover/thumb:scale-105 transition-transform"
                            />
                            <span className="absolute inset-x-0 bottom-0 bg-emerald-950/90 text-emerald-200 text-[9px] font-extrabold uppercase tracking-wider text-center py-0.5">
                              After ✓
                            </span>
                          </button>
                        </div>

                        <div className="space-y-2 min-w-0">
                          <div className="space-y-1.5">
                            <h3 className="text-lg sm:text-2xl font-bold text-amber-300 font-display leading-tight tracking-tight">
                              {post.deskProof.title}
                            </h3>
                            <button
                              type="button"
                              onClick={() => openLaminationModal("both")}
                              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-300 text-[10.5px] sm:text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors"
                            >
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                              <span>{post.deskProof.badge}</span>
                            </button>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                            {post.deskProof.subtitle}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5 text-xs text-teal-100 font-medium">
                            <div className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span>Safe back-window opening (0% ink/seal damage)</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span>Ready for SDM, HRD, MEA &amp; Embassy stamps</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 shrink-0 md:w-56">
                        <button
                          type="button"
                          onClick={() => openLaminationModal("both")}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#0B2545] hover:bg-teal-50 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer shadow-xs"
                        >
                          <span>See Before &amp; After Proof</span>
                          <ArrowRight className="w-4 h-4 text-teal-700 shrink-0" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Home-Style Side-by-Side 1. Before (Plastic) vs 2. After (Stamped ✓) Cards */}
                  <div className="p-4 sm:p-6 space-y-5 bg-white">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Card 1: Before (Plastic) */}
                      <figure
                        onClick={() => openLaminationModal("before")}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openLaminationModal("before");
                          }
                        }}
                        className="rounded-xl border border-amber-300 bg-amber-50/40 overflow-hidden cursor-pointer group hover:shadow-md transition-all"
                      >
                        <div className="px-3 py-2 bg-amber-100/90 border-b border-amber-200 flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-amber-950 uppercase tracking-wide">
                            {post.deskProof.items[0].label}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-900">
                            <ZoomIn className="w-3.5 h-3.5" />
                            <span>Tap to Inspect</span>
                          </span>
                        </div>
                        <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                          <img
                            src={post.deskProof.items[0].imageSrc}
                            alt={post.deskProof.items[0].alt}
                            width={600}
                            height={450}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <figcaption className="p-3.5 bg-white text-xs text-slate-700 leading-relaxed border-t border-amber-100">
                          {post.deskProof.items[0].caption}
                        </figcaption>
                      </figure>

                      {/* Card 2: After (Stamped ✓) */}
                      <figure
                        onClick={() => openLaminationModal("after")}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openLaminationModal("after");
                          }
                        }}
                        className="rounded-xl border border-emerald-400 bg-emerald-50/40 overflow-hidden cursor-pointer group hover:shadow-md transition-all"
                      >
                        <div className="px-3 py-2 bg-emerald-100/90 border-b border-emerald-200 flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-emerald-950 uppercase tracking-wide">
                            {post.deskProof.items[1].label}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-900">
                            <ZoomIn className="w-3.5 h-3.5" />
                            <span>Tap to Inspect</span>
                          </span>
                        </div>
                        <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                          <img
                            src={post.deskProof.items[1].imageSrc}
                            alt={post.deskProof.items[1].alt}
                            width={600}
                            height={450}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <figcaption className="p-3.5 bg-white text-xs text-slate-700 leading-relaxed border-t border-emerald-100">
                          {post.deskProof.items[1].caption}
                        </figcaption>
                      </figure>
                    </div>

                    {/* Real Proof Action CTA Strip */}
                    <div className="rounded-xl bg-teal-50/80 border border-teal-200/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1 min-w-0">
                        <p className="text-xs sm:text-sm font-extrabold text-slate-950 leading-snug">
                          {post.deskProof.cta?.headline ||
                            "Send your document scan for a 2-minute New Delhi desk audit"}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {post.deskProof.cta?.subtext ||
                            "Original client details above are blurred for privacy. Share a clear photo on WhatsApp before couriering originals."}
                        </p>
                      </div>
                      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                        <a
                          href={getWhatsAppUrl(
                            post.deskProof.cta?.whatsappMessage ||
                              `Hello Fatima Global Attestation, I viewed the real document proof in your guide "${post.title}" and would like a pre-submission scan audit.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-extrabold shadow-xs transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                          <span>
                            {post.deskProof.cta?.whatsappLabel ||
                              "WhatsApp Scan Pre-Check"}
                          </span>
                        </a>
                        {post.deskProof.fullGuideHref && (
                          <a
                            href={post.deskProof.fullGuideHref}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(post.deskProof!.fullGuideHref!);
                            }}
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0A192F] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap"
                          >
                            <span>
                              {post.deskProof.fullGuideLabel || "Full Proof Guide"}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </section>
              ) : (
                <section
                  aria-label="Real Document Desk Proof"
                  className="bg-white rounded-2xl border-2 border-teal-600/25 shadow-sm overflow-hidden"
                >
                  <div className="bg-gradient-to-r from-[#0A192F] to-[#0F4C5C] px-5 sm:px-7 py-5 text-white space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-300">
                      <Camera className="w-3.5 h-3.5 shrink-0" />
                      <span>{post.deskProof.badge}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold font-display leading-snug text-white">
                      {post.deskProof.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {post.deskProof.subtitle}
                    </p>
                  </div>

                  <div className="p-5 sm:p-7 space-y-5">
                    <div
                      className={`grid grid-cols-1 ${
                        post.deskProof.items.length > 1 ? "sm:grid-cols-2" : ""
                      } gap-5`}
                    >
                      {post.deskProof.items.map((item, idx) => (
                        <figure
                          key={idx}
                          className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden flex flex-col justify-between group hover:border-teal-500/60 hover:shadow-md transition-all"
                        >
                          <button
                            type="button"
                            onClick={() => setZoomedProof(item)}
                            className="relative w-full text-left bg-slate-100 overflow-hidden cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                            aria-label={`Zoom real specimen: ${item.label}`}
                          >
                            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 flex items-center justify-center p-2">
                              <img
                                src={item.imageSrc}
                                alt={item.alt}
                                width={800}
                                height={1067}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                              />
                            </div>
                            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/85 text-white text-[11px] font-semibold backdrop-blur-xs">
                              <ZoomIn className="w-3 h-3 text-teal-300" />
                              <span>Tap to Inspect</span>
                            </span>
                          </button>
                          <figcaption className="p-3.5 sm:p-4 bg-white border-t border-slate-200 space-y-1">
                            <span className="text-xs sm:text-sm font-bold text-slate-950 block">
                              {item.label}
                            </span>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {item.caption}
                            </p>
                          </figcaption>
                        </figure>
                      ))}
                    </div>

                    <div className="text-[11.5px] text-slate-500 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                      <span>
                        Original client names, serial numbers, and QR codes are blurred to protect personal privacy.
                      </span>
                    </div>

                    {/* Dedicated Human-Touching CTA Directly Below Real Proof */}
                    <div className="rounded-xl bg-gradient-to-r from-slate-900 via-[#0B2545] to-[#0F4C5C] p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1 min-w-0">
                        <p className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                          {post.deskProof.cta?.headline ||
                            "Want our New Delhi desk to verify your certificate before you ship?"}
                        </p>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {post.deskProof.cta?.subtext ||
                            "Send a clear front & back photo on WhatsApp for a 2-minute stamp, route, and timeline audit."}
                        </p>
                      </div>
                      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                        <a
                          href={getWhatsAppUrl(
                            post.deskProof.cta?.whatsappMessage ||
                              `Hello Fatima Global Attestation, I inspected the real proof in your guide "${post.title}" and would like a pre-submission document audit.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-extrabold shadow-xs transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                          <span>
                            {post.deskProof.cta?.whatsappLabel ||
                              "WhatsApp Scan Pre-Check"}
                          </span>
                        </a>
                        {post.deskProof.fullGuideHref && (
                          <a
                            href={post.deskProof.fullGuideHref}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(post.deskProof!.fullGuideHref!);
                            }}
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold transition-colors max-w-full text-center whitespace-normal sm:whitespace-nowrap"
                          >
                            <span>
                              {post.deskProof.fullGuideLabel || "View Complete Guide"}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </section>
              )
            )}

            {/* E-E-A-T Editorial Verification & New Delhi Desk Trust Card */}
            <aside
              aria-label="Editorial Review and Verification"
              className="p-5 sm:p-6 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5 text-teal-700" />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold text-slate-950">
                      Fact-Checked by Our New Delhi Documentation Desk
                    </span>
                    <span className="text-[11px] font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded">
                      Verified {post.updatedDate}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Reviewed against live MEA, HCCH treaty tables, and Embassy desk protocols by our specialists at Mayur Vihar Phase 1, New Delhi.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap sm:flex-col items-stretch sm:items-end gap-2 shrink-0">
                <a
                  href="/#route-finder"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/");
                    setTimeout(() => scrollToSectionById("route-finder", "smooth"), 180);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-xs font-bold transition-colors"
                >
                  <Compass className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                  <span>Check Your Exact Route</span>
                </a>
                <a
                  href="/about-us"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/about-us");
                  }}
                  className="text-[11px] font-semibold text-teal-700 hover:underline text-center sm:text-right"
                >
                  About Fatima Global Desk →
                </a>
              </div>
            </aside>

            {/* Authoritative Government Citations */}
            {post.officialSources && post.officialSources.length > 0 && (
              <div className="p-5 bg-teal-50/70 border border-teal-200 rounded-xl space-y-2.5">
                <span className="text-xs font-bold text-teal-950 uppercase tracking-wider block">
                  Authoritative Government &amp; Legal Sources:
                </span>
                <ul className="space-y-1.5 text-xs text-teal-900">
                  {post.officialSources.map((source, idx) => (
                    <li key={idx}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:underline font-medium text-teal-800"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span>{source.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Article Specific FAQs */}
            {post.faqs && post.faqs.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
                <h3 className="text-lg font-bold text-slate-950 font-display">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-3 [overflow-anchor:none]">
                  {post.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-lg border border-slate-200 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            if (!isOpen) {
                              captureFaqBeforeOpen(e.currentTarget.parentElement);
                            }
                            setOpenFaqIndex(isOpen ? null : idx);
                          }}
                          className="w-full text-left px-4 py-3 bg-slate-50 flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-slate-900 cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="p-4 text-xs sm:text-sm text-slate-600 bg-white border-t border-slate-100 leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Story-Aligned SEO Call-To-Action & Internal Service Bridge */}
            {(post.cta || post.relatedServiceSlug) && (
              <section
                aria-label="Document Verification Call to Action"
                className="p-5 sm:p-7 rounded-2xl bg-gradient-to-br from-[#0A192F] via-[#0E2442] to-[#0F5257] text-white border border-teal-500/30 shadow-md space-y-4"
              >
                <div className="space-y-1.5">
                  <span className="inline-block text-[11px] font-bold text-amber-300 uppercase tracking-wider bg-amber-400/15 border border-amber-300/30 px-2.5 py-0.5 rounded-full">
                    {post.cta?.badge || "Direct Service Assistance"}
                  </span>
                  <h4 className="text-lg sm:text-xl font-extrabold text-white font-display leading-snug">
                    {post.cta?.headline ||
                      "Need professional handling for this exact document route?"}
                  </h4>
                  {post.cta?.description && (
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {post.cta.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={getWhatsAppUrl(
                      post.cta?.whatsappMessage ||
                        `Hello Fatima Global Attestation, I read your guide "${post.title}" and would like assistance with my documents.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-xl shadow-xs transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                    <span>{post.cta?.whatsappLabel || "Verify Document Scan on WhatsApp"}</span>
                  </a>

                  {post.relatedServiceSlug && (
                    <a
                      href={post.relatedServiceSlug}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(post.relatedServiceSlug);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs sm:text-sm font-bold text-slate-950 bg-teal-400 hover:bg-teal-300 rounded-xl shadow-xs transition-colors shrink-0"
                    >
                      <span>{post.cta?.serviceButtonLabel || "Explore Service Details"}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  )}
                </div>
              </section>
            )}

            {/* Sequential Previous / Next Guide Navigation (SEO Internal Crawlability) */}
            {(prevArticle || nextArticle) && (
              <nav
                aria-label="Previous and Next Knowledge Centre Guides"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                {prevArticle && (
                  <a
                    href={`/blog/${prevArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${prevArticle.slug}`);
                    }}
                    className="group p-4 rounded-xl bg-white border border-slate-200 hover:border-teal-600 transition-colors flex flex-col gap-1"
                  >
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 group-hover:text-teal-700">
                      <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                      <span>Previous Guide</span>
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-teal-800 line-clamp-2 leading-snug">
                      {prevArticle.title}
                    </span>
                  </a>
                )}
                {nextArticle && (
                  <a
                    href={`/blog/${nextArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${nextArticle.slug}`);
                    }}
                    className="group p-4 rounded-xl bg-white border border-slate-200 hover:border-teal-600 transition-colors flex flex-col gap-1 sm:text-right sm:items-end"
                  >
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 group-hover:text-teal-700">
                      <span>Next Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-teal-800 line-clamp-2 leading-snug">
                      {nextArticle.title}
                    </span>
                  </a>
                )}
              </nav>
            )}

            {/* More Guides from Fatima Knowledge Centre */}
            {relatedArticles.length > 0 && (
              <section className="space-y-4 pt-2" aria-label="More Knowledge Centre Guides">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 block">
                      Keep Reading
                    </span>
                    <h3 className="text-lg font-bold text-slate-950 font-display">
                      More Guides from Fatima Knowledge Centre
                    </h3>
                  </div>
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/blog");
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-slate-950 transition-colors shrink-0"
                  >
                    <span>All Guides</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedArticles.map((related) => {
                    const href = `/blog/${related.slug}`;
                    return (
                      <a
                        key={related.id}
                        href={href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(href);
                        }}
                        className="group rounded-xl bg-white border border-slate-200 hover:border-teal-600 shadow-2xs hover:shadow-md hover:shadow-slate-900/10 hover:-translate-y-1 transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:hover:translate-y-0 will-change-transform overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="aspect-video w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                            <ArticleCategoryThumbnail
                              post={related}
                              className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                            />
                          </div>
                          <div className="p-3.5 space-y-1.5">
                            <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200/70">
                              {related.category}
                            </span>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-950 group-hover:text-teal-800 transition-colors line-clamp-2 leading-snug">
                              {related.title}
                            </h4>
                            <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                              {related.excerpt}
                            </p>
                          </div>
                        </div>
                        <div className="px-3.5 pb-3.5 pt-1">
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 group-hover:text-slate-950 transition-colors">
                            <span>Read Guide ({related.readTime})</span>
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </section>
            )}
          </main>

          {/* Sticky 4-Column Sidebar: Fast WhatsApp Consultation & Quote Form */}
          <aside className="lg:col-span-4 min-w-0 space-y-6">
            {/* Quick WhatsApp Card */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm space-y-4">
              <span className="text-xs font-bold text-teal-400 uppercase tracking-wider block">
                {post.cta?.badge || "Direct Specialist Help"}
              </span>
              <h3 className="text-base font-bold text-white font-display">
                {post.cta?.headline ||
                  "Have questions about your specific certificate?"}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {post.cta?.description ||
                  "Connect with our verification desk to check your document category, destination mandates, and fee breakdown."}
              </p>
              <a
                href={getWhatsAppUrl(
                  post.cta?.whatsappMessage ||
                    `Hello Fatima Global Attestation, I read your guide "${post.title}" and would like assistance with my documents.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-xl shadow-xs transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>{post.cta?.whatsappLabel || "Chat on WhatsApp"}</span>
              </a>
            </div>

            {/* Contextual Quote Request Form */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 font-display">
                Request a Formal Quotation
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Provide your document type and receiving country for a transparent, itemized quote.
              </p>
              <QuoteForm
                className="!p-0 !border-0 !shadow-none"
                title="Get Estimated Quotation"
                subtitle="Submit details for quick assessment."
              />
            </div>

            {/* Disclaimer */}
            <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 text-[11px] leading-relaxed flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <span>
                Guides are provided for informational transparency based on current MEA and consular protocols. Final processing is subject to sovereign issuing departments.
              </span>
            </div>
          </aside>
        </div>
      </div>

      {/* Real Proof Click-to-Zoom Lightbox Modal (Back Button Closes Only Popup) */}
      {zoomedProof && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedProof.label}
          onClick={closeZoomedProof}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-3.5 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 bg-[#0A192F] text-white">
              <span className="text-xs sm:text-sm font-bold truncate">
                {zoomedProof.label}
              </span>
              <button
                type="button"
                onClick={closeZoomedProof}
                aria-label="Close specimen preview"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-auto bg-slate-100 p-2 sm:p-4 flex items-center justify-center">
              <img
                src={zoomedProof.imageSrc}
                alt={`${zoomedProof.alt} (Full-resolution inspection view)`}
                width={800}
                height={1067}
                loading="lazy"
                decoding="async"
                className="max-h-[65vh] w-auto object-contain rounded-lg shadow-sm"
              />
            </div>
            <div className="px-4 sm:px-5 py-3.5 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                {zoomedProof.caption}
              </p>
              <a
                href={getWhatsAppUrl(
                  post.deskProof?.cta?.whatsappMessage ||
                    `Hello Fatima Global Attestation, I inspected "${zoomedProof.label}" in your Knowledge Centre and would like a pre-submission document audit.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-extrabold transition-colors shrink-0"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" />
                <span>Verify My Document</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Home-Style Lamination Before & After Swipeable Popup Modal (Back Button Closes Only Popup) */}
      {isLaminationModalOpen &&
        post.deskProof?.variant === "lamination-compare" &&
        post.deskProof.items.length >= 2 && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Safe Lamination Removal Before and After Real Proof"
            onClick={closeLaminationModal}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 max-h-[92dvh] flex flex-col"
            >
              {/* Navy Header */}
              <div className="px-3.5 sm:px-5 py-3 bg-[#0A192F] text-white flex items-center justify-between gap-3 shrink-0">
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300 block truncate">
                    Real Delhi Desk Proof · 0% Ink or Paper Tear
                  </span>
                  <h3 className="text-xs sm:text-base font-extrabold text-white font-display truncate">
                    Safe Lamination Removal (Swipe Before &amp; After)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeLaminationModal}
                  aria-label="Close Before and After Lamination Proof popup"
                  className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Instant View Switcher Tabs */}
              <div className="px-3 sm:px-5 py-2 bg-slate-100 border-b border-slate-200 flex items-center gap-1.5 flex-wrap shrink-0">
                <button
                  type="button"
                  onClick={() => selectLaminationTab("before")}
                  className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer ${
                    activeLaminationTab === "before"
                      ? "bg-amber-600 text-white shadow-2xs"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  1. Before (Laminated)
                </button>
                <button
                  type="button"
                  onClick={() => selectLaminationTab("after")}
                  className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer ${
                    activeLaminationTab === "after"
                      ? "bg-emerald-700 text-white shadow-2xs"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  2. After (Stamped ✓)
                </button>
                <button
                  type="button"
                  onClick={() => selectLaminationTab("both")}
                  className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer ${
                    activeLaminationTab === "both"
                      ? "bg-[#0A192F] text-white shadow-2xs"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  Side-by-Side
                </button>
              </div>

              {/* Body: Side-by-Side OR Swipeable Carousel */}
              <div
                ref={laminationModalBodyRef}
                className="p-3 sm:p-4 space-y-2.5 overflow-y-auto overflow-x-hidden min-w-0"
              >
                {activeLaminationTab === "both" ? (
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 min-w-0">
                    <div
                      onClick={() => selectLaminationTab("before")}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          selectLaminationTab("before");
                        }
                      }}
                      className="rounded-xl border border-amber-300 bg-amber-50/40 overflow-hidden cursor-pointer group min-w-0"
                    >
                      <div className="px-2 py-1.5 bg-amber-100/90 border-b border-amber-200 flex items-center justify-between gap-1">
                        <span className="text-[10px] sm:text-xs font-extrabold text-amber-950 uppercase truncate">
                          1. Before (Plastic)
                        </span>
                        <span className="text-[9px] font-bold text-amber-800 shrink-0">
                          Tap
                        </span>
                      </div>
                      <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                        <img
                          src={post.deskProof.items[0].imageSrc}
                          alt={`${post.deskProof.items[0].alt} (Modal side-by-side Before view)`}
                          width={600}
                          height={450}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="p-2 bg-white text-[10.5px] sm:text-xs text-slate-700 leading-tight">
                        <strong className="text-slate-900 block">
                          Front 100% Untouched:
                        </strong>
                        Plastic blocks MEA ink &amp; QR sticker.
                      </div>
                    </div>

                    <div
                      onClick={() => selectLaminationTab("after")}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          selectLaminationTab("after");
                        }
                      }}
                      className="rounded-xl border border-emerald-400 bg-emerald-50/40 overflow-hidden cursor-pointer group min-w-0"
                    >
                      <div className="px-2 py-1.5 bg-emerald-100/90 border-b border-emerald-200 flex items-center justify-between gap-1">
                        <span className="text-[10px] sm:text-xs font-extrabold text-emerald-950 uppercase truncate">
                          2. After (Stamped ✓)
                        </span>
                        <span className="text-[9px] font-bold text-emerald-800 shrink-0">
                          Tap
                        </span>
                      </div>
                      <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                        <img
                          src={post.deskProof.items[1].imageSrc}
                          alt={`${post.deskProof.items[1].alt} (Modal side-by-side After view)`}
                          width={600}
                          height={450}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="p-2 bg-white text-[10.5px] sm:text-xs text-slate-700 leading-tight">
                        <strong className="text-emerald-950 block">
                          0% Paper Tear:
                        </strong>
                        Back window opened &amp; SDM/Notary stamped safely.
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-slate-200 bg-slate-950 overflow-hidden w-full min-w-0">
                    <div className="px-2.5 sm:px-3.5 py-2 bg-slate-900 text-white flex items-center justify-between gap-2 min-w-0">
                      <span className="text-[11px] sm:text-xs font-bold leading-snug min-w-0 flex-1">
                        {activeLaminationTab === "before"
                          ? "1/2 · Before: Original Laminated Certificate"
                          : "2/2 · After: Back Plastic Opened + SDM & Notary Stamps"}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => selectLaminationTab("before")}
                          aria-label="Slide to Before Laminated photo"
                          className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${
                            activeLaminationTab === "before"
                              ? "bg-white/10 text-slate-400 border-white/10"
                              : "bg-white/20 text-white border-white/30 hover:bg-white/30"
                          }`}
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => selectLaminationTab("after")}
                          aria-label="Slide to After Safely Stamped photo"
                          className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${
                            activeLaminationTab === "after"
                              ? "bg-white/10 text-slate-400 border-white/10"
                              : "bg-emerald-600 text-white border-emerald-400 hover:bg-emerald-500"
                          }`}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div
                      ref={laminationSliderRef}
                      onScroll={handleLaminationSliderScroll}
                      className="flex w-full overflow-x-auto snap-x snap-mandatory scroll-smooth select-none [&::-webkit-scrollbar]:hidden"
                    >
                      <figure className="w-full shrink-0 snap-center flex flex-col items-center justify-center p-2 sm:p-3 box-border">
                        <img
                          src={post.deskProof.items[0].imageSrc}
                          alt={`${post.deskProof.items[0].alt} (Swipeable Slide 1 full view)`}
                          width={700}
                          height={525}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="max-h-[40dvh] w-full max-w-full object-contain rounded-lg"
                        />
                        <figcaption className="mt-1.5 text-[11px] font-bold text-amber-300 text-center">
                          Slide Left → to see After (Safely Stamped)
                        </figcaption>
                      </figure>

                      <figure className="w-full shrink-0 snap-center flex flex-col items-center justify-center p-2 sm:p-3 box-border">
                        <img
                          src={post.deskProof.items[1].imageSrc}
                          alt={`${post.deskProof.items[1].alt} (Swipeable Slide 2 full view)`}
                          width={700}
                          height={525}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="max-h-[40dvh] w-full max-w-full object-contain rounded-lg"
                        />
                        <figcaption className="mt-1.5 text-[11px] font-bold text-emerald-300 text-center">
                          ← Slide Right to see Before (Laminated)
                        </figcaption>
                      </figure>
                    </div>

                    <div className="pb-2.5 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => selectLaminationTab("before")}
                        aria-label="Go to Slide 1 Before"
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          activeLaminationTab === "before"
                            ? "w-6 bg-amber-400"
                            : "w-2 bg-slate-600"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => selectLaminationTab("after")}
                        aria-label="Go to Slide 2 After"
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          activeLaminationTab === "after"
                            ? "w-6 bg-emerald-400"
                            : "w-2 bg-slate-600"
                        }`}
                      />
                    </div>
                  </div>
                )}

                {/* 3 Short Reassurance Lines */}
                <div className="rounded-xl bg-teal-50/90 border border-teal-200/80 p-2.5 sm:p-3 space-y-1.5 text-[11.5px] sm:text-xs text-slate-800">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Front Stays Safe:</strong> University text, photo &amp; gold seal are never touched.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Official Stamping Window:</strong> Back plastic is gently opened for SDM, HRD, MEA &amp; Embassy stamps.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Important:</strong> Never peel lamination at home with an iron or hairdryer.
                    </span>
                  </div>
                </div>

                {/* Dual Action Footer inside Popup */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                  <a
                    href={getWhatsAppUrl(
                      post.deskProof.cta?.whatsappMessage ||
                        "Hello Fatima Global Attestation, I viewed your Lamination Before & After proof and would like a pre-submission photo audit."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                    <span>Send Photo (Safety Check)</span>
                  </a>
                  {post.deskProof.fullGuideHref && (
                    <button
                      type="button"
                      onClick={() => {
                        closeLaminationModal();
                        onNavigate(post.deskProof!.fullGuideHref!);
                      }}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A192F] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      <span>Open Full Sub-Page Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
    </article>
  );
};
