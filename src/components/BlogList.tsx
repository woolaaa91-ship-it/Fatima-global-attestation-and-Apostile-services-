import React, { useState, useEffect, useRef } from "react";
import {
  BlogPost,
  BLOG_CATEGORIES,
  INITIAL_BLOG_POSTS,
  getAllBlogPosts,
  resolvePostThumbnail,
} from "../data/blog";
import { fetchPublishedBlogPostsFromFirestore } from "../services/firestoreDataService";
import { getWhatsAppUrl } from "../config/business";
import { usePersistedPageState } from "../utils/smartBackNavigation";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  PlusCircle,
  FileCheck2,
  Stamp,
  Laptop,
  Landmark,
  Briefcase,
  Languages,
  Globe2,
} from "lucide-react";

interface BlogListProps {
  onNavigate: (path: string) => void;
}

const CATEGORY_PLACEHOLDER_META: Record<
  string,
  { subtitle: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  "Apostille Guides": {
    subtitle: "Apostille Certificate & Document Authentication",
    Icon: FileCheck2,
  },
  "MEA & SDM Attestation": {
    subtitle: "Educational & Personal Documents",
    Icon: Stamp,
  },
  "e-Sanad": {
    subtitle: "Digital Document Verification",
    Icon: Laptop,
  },
  "e-Sanad & Education": {
    subtitle: "Digital Document Verification",
    Icon: Laptop,
  },
  "Embassy Legalization": {
    subtitle: "Embassy Legalization & Consular Documents",
    Icon: Landmark,
  },
  "Commercial Documents": {
    subtitle: "Invoices, Certificates of Origin & Export Paperwork",
    Icon: Briefcase,
  },
  "Translation": {
    subtitle: "Document Translation & Bilingual Paperwork",
    Icon: Languages,
  },
  "Document Translation": {
    subtitle: "Document Translation & Bilingual Paperwork",
    Icon: Languages,
  },
  "Country Guides": {
    subtitle: "International Documentation & Country Requirements",
    Icon: Globe2,
  },
  "B2B & Agency Guides": {
    subtitle: "White-Label Back-Office & Bulk Partner Workflows",
    Icon: Briefcase,
  },
};

export const ArticleCategoryThumbnail: React.FC<{
  post: BlogPost;
  className?: string;
  priority?: boolean;
  eager?: boolean;
  variant?: "card" | "hero";
  sizes?: string;
}> = ({
  post,
  className = "w-full h-full object-cover object-center",
  priority = false,
  eager = false,
}) => {
  const effectiveSrc = resolvePostThumbnail(post);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldPreload, setShouldPreload] = useState(priority || eager);

  useEffect(() => {
    setImgFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [effectiveSrc]);

  // Predictive warm-preload ~900px (~1.5 screens) ahead of viewport so cards are ready BEFORE scrolling to them
  useEffect(() => {
    if (priority || eager || shouldPreload) return;
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setShouldPreload(true);
      return;
    }
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldPreload(true);
          observer.disconnect();
        }
      },
      { rootMargin: "900px 0px", threshold: 0.01 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [priority, eager, shouldPreload]);

  if (effectiveSrc && !imgFailed) {
    return (
      <div
        ref={containerRef}
        className="relative w-full h-full bg-slate-100 overflow-hidden"
      >
        {/* Lightweight Shimmer Skeleton (eliminates dead dark-navy box & half-painted scanline lag) */}
        {!isLoaded && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-100 via-white to-teal-50/70 animate-pulse flex items-center justify-center"
          >
            <div className="flex flex-col items-center gap-2 opacity-60">
              <div className="w-10 h-10 rounded-xl bg-teal-600/10 border border-teal-500/20 flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-teal-700/60" />
              </div>
              <div className="h-1.5 w-20 rounded-full bg-slate-300/70" />
            </div>
          </div>
        )}

        <img
          ref={imgRef}
          src={effectiveSrc}
          alt={
            post.featuredImageAlt ||
            `Fatima Global Knowledge Centre - ${post.title} attestation and apostille guide`
          }
          width={1280}
          height={720}
          loading={priority || eager || shouldPreload ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            setImgFailed(true);
            setIsLoaded(true);
          }}
          className={`${className} transition-opacity duration-200 ease-out motion-reduce:transition-none ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    );
  }

  const meta = CATEGORY_PLACEHOLDER_META[post.category] || {
    subtitle: "Official Documentation & Procedural Guide",
    Icon: ShieldCheck,
  };
  const IconComponent = meta.Icon;
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0B2545] via-slate-900 to-teal-950 flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="w-12 h-12 rounded-xl bg-teal-500/15 border border-amber-400/40 flex items-center justify-center mb-3 shadow-xs">
        <IconComponent className="w-6 h-6 text-amber-300" />
      </div>
      <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
        {post.category}
      </span>
      <span className="text-[11px] text-slate-300 mt-1 max-w-[220px] leading-snug">
        {meta.subtitle}
      </span>
    </div>
  );
};

export const BlogList: React.FC<BlogListProps> = ({ onNavigate }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedCategory, setSelectedCategory] =
    usePersistedPageState<string>("blog_list_selected_category", "All Articles");

  useEffect(() => {
    let active = true;
    setPosts(getAllBlogPosts());
    void fetchPublishedBlogPostsFromFirestore()
      .then((cloudPosts) => {
        if (!active || cloudPosts.length === 0) return;
        const cloudSlugs = new Set(cloudPosts.map((p) => p.slug));
        const merged = [
          ...cloudPosts.map((p) => ({
            ...p,
            featuredImage: resolvePostThumbnail(p),
          })),
          ...INITIAL_BLOG_POSTS.filter((p) => !cloudSlugs.has(p.slug)),
        ];
        setPosts(merged);
      })
      .catch(() => {
        // Fallback already populated via getAllBlogPosts()
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredPosts = posts.filter((post) => {
    return (
      selectedCategory === "All Articles" ||
      post.category === selectedCategory ||
      (selectedCategory === "e-Sanad" && (post.category as string).includes("e-Sanad")) ||
      (selectedCategory === "Translation" && (post.category as string).includes("Translation"))
    );
  });

  return (
    <div className="bg-slate-50 min-h-screen w-full max-w-full overflow-x-hidden">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 min-w-0" aria-label="Breadcrumb">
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
            <span className="text-slate-900 font-semibold truncate">Knowledge Centre & Blog</span>
          </nav>
        </div>
      </div>

      {/* Header Banner */}
      <header className="bg-white border-b border-slate-200 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-teal-700" />
              <span>Authoritative Guidance</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight leading-tight">
              Documentation Knowledge Centre & Guides
            </h1>
            <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
              Step-by-step statutory guides, destination protocols, and procedural breakdowns for Indian personal, educational, and commercial document authentication.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-8">
        
        {/* Category Filter Controls */}
        <div className="space-y-4">
          {/* Category Tabs (Segmented Buttons) */}
          <div
            role="group"
            aria-label="Filter articles by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/80 rounded-xl"
          >
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-white text-slate-950 shadow-xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="sr-only" role="status" aria-live="polite">
            Showing {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"} in {selectedCategory}.
          </p>

        </div>

        {/* Articles Grid */}
        <div className="scroll-mt-24">
        {filteredPosts.length > 0 ? (
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 list-none m-0 p-0">
            {filteredPosts.map((post, index) => (
              <li key={post.id} className="flex min-w-0">
                <article
                  className="w-full bg-white rounded-2xl border border-slate-200/90 hover:border-teal-500/60 shadow-2xs hover:shadow-lg hover:shadow-slate-900/10 hover:-translate-y-1.5 transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:hover:translate-y-0 will-change-transform flex flex-col justify-between overflow-hidden group"
                >
                  {/* Featured 16:9 Banner Image */}
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="block relative aspect-video bg-slate-100 overflow-hidden cursor-pointer border-b border-slate-100"
                    aria-label={post.title}
                  >
                    <ArticleCategoryThumbnail
                      post={post}
                      priority={index < 2}
                      eager={index < 4}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </a>

                  {/* Article Card Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    
                    <div className="space-y-3">
                      {/* Category & Metadata Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md border ${
                            post.category === "B2B & Agency Guides"
                              ? "bg-[#0A192F] text-teal-300 border-slate-700"
                              : "bg-teal-50 text-teal-800 border-teal-200/80"
                          }`}
                        >
                          {post.category}
                        </span>
                        <div className="flex items-center gap-2.5 text-[11px] text-slate-500">
                          <span className="flex items-center gap-1">
                            <Calendar aria-hidden="true" className="w-3.5 h-3.5 text-slate-400" />
                            <span>{post.publishedDate}</span>
                          </span>
                          <span aria-hidden="true">•</span>
                          <span className="flex items-center gap-1">
                            <Clock aria-hidden="true" className="w-3.5 h-3.5 text-slate-400" />
                            <span>{post.readTime}</span>
                          </span>
                        </div>
                      </div>

                      {/* Headline */}
                      <h2 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors font-display line-clamp-2">
                        <a
                          href={`/blog/${post.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/blog/${post.slug}`);
                          }}
                        >
                          {post.title}
                        </a>
                      </h2>

                      {/* Excerpt */}
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Card Footer: Author + Read Link */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div
                          aria-hidden="true"
                          className="w-7 h-7 rounded-full bg-slate-900 text-teal-400 flex items-center justify-center text-xs font-bold shrink-0"
                        >
                          F
                        </div>
                        <span className="text-[11px] font-medium text-slate-600 truncate max-w-[120px]">
                          {post.author.name}
                        </span>
                      </div>

                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/blog/${post.slug}`);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 hover:text-teal-900 transition-colors"
                      >
                        <span>Read Guide</span>
                        <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </div>

                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3 text-slate-500 text-sm">
            <p>No guides found in this category yet.</p>
            <button
              type="button"
              onClick={() => setSelectedCategory("All Articles")}
              className="text-xs font-semibold text-teal-700 hover:underline cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        )}
        </div>

        {/* WhatsApp Consultation Prompt */}
        <div className="p-8 rounded-2xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-lg font-bold font-display text-white">
              Need a Custom Procedural Verification for Your Case?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Every embassy and university maintains nuanced criteria. Send clear scans on WhatsApp to verify the statutory sequence before dispatching documents.
            </p>
          </div>
          <a
            href={getWhatsAppUrl("Hello Fatima Global Attestation, I was reading your Knowledge Centre and need procedural guidance for my certificates.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold text-slate-950 bg-teal-400 hover:bg-teal-300 rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 text-slate-950" />
            <span>Ask a Specialist on WhatsApp</span>
          </a>
        </div>

      </main>
    </div>
  );
};
