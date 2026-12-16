import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "../config/business";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  FileCheck2,
  GraduationCap,
  Users,
  Briefcase,
  Landmark,
  Globe2,
  Languages,
  Stamp,
  HeartHandshake,
  BookOpen,
  FileBadge,
  MapPin,
  Search,
  SearchCheck,
  Home,
  Phone,
  ShieldCheck,
  Building2,
  Calculator,
  Info,
  Compass,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { AccessibilityControls } from "./AccessibilityControls";
import {
  useImagePopupHistory,
  suppressNextPopupScrollRestore,
} from "../utils/modalHistory";
import { useOverlayBackHandler } from "../utils/overlayBackStack";
import { incrementNavigationSignalCount } from "../navigation/useRouter";
import { isBodyScrollLocked } from "../utils/bodyScrollLock";

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

interface CuratedServiceNavItem {
  title: string;
  compactTitle?: string;
  subtitle: string;
  slug: string;
  aliases?: string[];
  badge?: string;
  tier: "core" | "specialized";
  iconBg: string;
  iconColor: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CURATED_SERVICE_MENU_ITEMS: CuratedServiceNavItem[] = [
  {
    title: "Apostille Services in India",
    subtitle: "MEA Hague Stamp · 120+ Countries",
    slug: "/services/apostille",
    aliases: ["/apostille-services-india"],
    badge: "Popular",
    tier: "core",
    iconBg: "bg-blue-50 border-blue-200/70",
    iconColor: "text-blue-700",
    icon: FileCheck2,
  },
  {
    title: "Degree & Educational Apostille",
    subtitle: "Degrees, Diplomas & Marksheets",
    slug: "/services/degree-certificate-apostille",
    aliases: ["/educational-document-attestation"],
    tier: "core",
    iconBg: "bg-emerald-50 border-emerald-200/70",
    iconColor: "text-emerald-700",
    icon: GraduationCap,
  },
  {
    title: "State HRD & Home Dept Attestation",
    subtitle: "State Education HRD, GAD & Home Dept",
    slug: "/services/state-hrd-home-department-attestation",
    aliases: ["/state-hrd-attestation"],
    tier: "core",
    iconBg: "bg-cyan-50 border-cyan-200/70",
    iconColor: "text-cyan-700",
    icon: Building2,
  },
  {
    title: "Personal Document Attestation",
    subtitle: "Birth, Marriage, PCC, Death & POA",
    slug: "/personal-document-attestation",
    aliases: ["/services/personal-document-attestation"],
    tier: "core",
    iconBg: "bg-rose-50 border-rose-200/70",
    iconColor: "text-rose-700",
    icon: Users,
  },
  {
    title: "Commercial Document Attestation",
    subtitle: "Invoices, COO, POA & Chamber Stamp",
    slug: "/services/commercial-document-attestation",
    aliases: [
      "/commercial-document-attestation",
      "/chamber-of-commerce-apostille",
      "/chamber-of-commerce-mea-attestation",
    ],
    tier: "core",
    iconBg: "bg-indigo-50 border-indigo-200/70",
    iconColor: "text-indigo-700",
    icon: Briefcase,
  },
  {
    title: "Embassy Legalization Services",
    compactTitle: "Embassy Legalization",
    subtitle: "Non-Hague Consular Stamping",
    slug: "/services/embassy-legalization",
    aliases: [
      "/embassy-legalisation-india",
      "/embassy-legalization-services",
      "/embassy-legalization-all-countries",
    ],
    tier: "specialized",
    iconBg: "bg-purple-50 border-purple-200/70",
    iconColor: "text-purple-700",
    icon: Landmark,
  },
  {
    title: "MOFA Attestation Services",
    compactTitle: "MOFA Attestation",
    subtitle: "UAE, Saudi, Qatar, Kuwait",
    slug: "/services/mofa-attestation",
    aliases: ["/mofa-attestation", "/gulf-mofa-attestation"],
    tier: "specialized",
    iconBg: "bg-amber-50 border-amber-200/70",
    iconColor: "text-amber-700",
    icon: Globe2,
  },
  {
    title: "Language Translation Services",
    compactTitle: "Language Translation",
    subtitle: "Arabic, European & Regional",
    slug: "/services/document-translation",
    aliases: ["/document-translation-services", "/language-translation-services"],
    tier: "specialized",
    iconBg: "bg-orange-50 border-orange-200/70",
    iconColor: "text-orange-700",
    icon: Languages,
  },
  {
    title: "Notary Public & SDM Attestation",
    compactTitle: "Notary & Delhi SDM",
    subtitle: "Affidavits, Single Status & POA",
    slug: "/services/notary-public",
    aliases: ["/notary-attestation-india", "/notary-public-attestation"],
    tier: "specialized",
    iconBg: "bg-slate-100 border-slate-200/80",
    iconColor: "text-slate-800",
    icon: Stamp,
  },
  {
    title: "Saudi Arabia Death Claim Assistance",
    compactTitle: "Saudi Death Claim",
    subtitle: "Warisana & Shariah Wakala",
    slug: "/services/saudi-arabia-death-claim",
    aliases: ["/saudi-arabia-death-claim-assistance"],
    tier: "specialized",
    iconBg: "bg-teal-50 border-teal-200/70",
    iconColor: "text-teal-700",
    icon: HeartHandshake,
  },
  {
    title: "Corporate & B2B HR Services",
    compactTitle: "Corporate & HR Desk",
    subtitle: "Bulk Germany APS, Saudi QVP & UAE MOFA",
    slug: "/corporate-hr-services",
    tier: "specialized",
    iconBg: "bg-sky-50 border-sky-200/80",
    iconColor: "text-sky-700",
    icon: Building2,
  },
  {
    title: "NRI Document Services (From Abroad)",
    compactTitle: "NRI Remote Services",
    subtitle: "USA, UK, Canada, UAE & EU via DHL",
    slug: "/nri-services",
    tier: "specialized",
    iconBg: "bg-indigo-50 border-indigo-200/80",
    iconColor: "text-indigo-700",
    icon: Globe2,
  },
  {
    title: "DataFlow PSV & WES Transcripts",
    compactTitle: "DataFlow & WES",
    subtitle: "DHA, DOH, SCFHS, QCHP & Universities",
    slug: "/services/dataflow-wes-transcript-verification",
    tier: "specialized",
    iconBg: "bg-teal-50 border-teal-200/80",
    iconColor: "text-teal-700",
    icon: GraduationCap,
  },
  {
    title: "Single Status & Magistrate Affidavits",
    compactTitle: "Single Status & Affidavits",
    subtitle: "Bachelorhood, Name Mismatch & SDM",
    slug: "/services/affidavit-single-status-magistrate",
    tier: "specialized",
    iconBg: "bg-amber-50 border-amber-200/80",
    iconColor: "text-amber-700",
    icon: Stamp,
  },
  {
    title: "Saudi Visa Stamping & Wakala",
    compactTitle: "Saudi Visa & Wakala",
    subtitle: "Work / Family Visa, QVP & Wafid Prep",
    slug: "/services/saudi-visa-stamping-wakala",
    tier: "specialized",
    iconBg: "bg-emerald-50 border-emerald-200/80",
    iconColor: "text-emerald-700",
    icon: FileBadge,
  },
  {
    title: "Schedule Doorstep Pickup",
    compactTitle: "Schedule Pickup",
    subtitle: "Delhi NCR Same-Day & Pan-India Courier",
    slug: "/book-pickup",
    aliases: ["/schedule-pickup"],
    tier: "specialized",
    iconBg: "bg-cyan-50 border-cyan-200/80",
    iconColor: "text-cyan-700",
    icon: MapPin,
  },
  {
    title: "Document Safety & Security Protocol",
    compactTitle: "Document Safety",
    subtitle: "CCTV Unboxing & Tracking",
    slug: "/document-safety",
    aliases: ["/services/document-safety", "/guides/remove-lamination"],
    tier: "specialized",
    iconBg: "bg-emerald-50 border-emerald-200/80",
    iconColor: "text-emerald-700",
    icon: ShieldCheck,
  },
];

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [trackDropdownOpen, setTrackDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const headerRef = React.useRef<HTMLElement | null>(null);
  const lastProgressRef = React.useRef<number>(-1);
  const trackDropdownRef = React.useRef<HTMLDivElement | null>(null);
  const deferredNavTimerRef = React.useRef<number | null>(null);

  const handleA11yOpenChange = useCallback((open: boolean) => {
    if (open) {
      setTrackDropdownOpen(false);
      setServicesDropdownOpen(false);
      setMobileMenuOpen(false);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (deferredNavTimerRef.current !== null) {
        window.clearTimeout(deferredNavTimerRef.current);
      }
    };
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const closeServicesDropdown = useCallback(() => {
    setServicesDropdownOpen(false);
  }, []);

  const closeTrackDropdown = useCallback(() => {
    setTrackDropdownOpen(false);
  }, []);

  // Allow hardware/browser Back button on mobile to close the open navigation drawer
  useImagePopupHistory(
    mobileMenuOpen,
    closeMobileMenu,
    "mobile-navigation-drawer"
  );

  // Register Header dropdowns so mobile Back & Escape close them before navigating away
  useOverlayBackHandler(servicesDropdownOpen, closeServicesDropdown, {
    id: "header-services-dropdown",
    level: "dropdown",
  });

  useOverlayBackHandler(trackDropdownOpen, closeTrackDropdown, {
    id: "header-track-dropdown",
    level: "dropdown",
  });

  useEffect(() => {
    let rafId: number | null = null;
    const SCROLL_SHRINK_DISTANCE = 56; // responsive 0 -> 56px window so compaction begins immediately and finishes smoothly

    const evaluateScroll = () => {
      rafId = null;
      // Do not shift header progress when body scroll is locked (modals / mobile drawer open)
      if (isBodyScrollLocked()) return;
      const y = window.scrollY || window.pageYOffset || 0;
      const linear = Math.min(1, Math.max(0, y / SCROLL_SHRINK_DISTANCE));
      // Gentle ease-out so compaction responds immediately on initial scroll and settles imperceptibly
      const progress = 1 - Math.pow(1 - linear, 1.6);

      if (
        headerRef.current &&
        Math.abs(progress - lastProgressRef.current) >= 0.002
      ) {
        lastProgressRef.current = progress;
        headerRef.current.style.setProperty("--hp", progress.toFixed(4));
      }
    };
    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(evaluateScroll);
      }
    };
    evaluateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Automatically close menus when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setTrackDropdownOpen(false);
  }, [currentPath]);

  // Close Track & Verify dropdown on outside click (Escape & Back handled by overlayBackStack)
  useEffect(() => {
    if (!trackDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (
        trackDropdownRef.current &&
        target &&
        !trackDropdownRef.current.contains(target)
      ) {
        setTrackDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [trackDropdownOpen]);

  // Close mobile navigation drawer or services dropdown on Escape key
  useEffect(() => {
    if (!mobileMenuOpen && !servicesDropdownOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          const toggleBtn = document.querySelector<HTMLButtonElement>(
            'button[aria-controls="mobile-navigation-drawer"]'
          );
          window.requestAnimationFrame(() => toggleBtn?.focus());
        }
        if (servicesDropdownOpen) {
          setServicesDropdownOpen(false);
        }
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [mobileMenuOpen, servicesDropdownOpen]);

  const handleNavClick = (path: string) => {
    const isHashTarget = path.startsWith("#") || path.includes("#");
    const wasMobileMenuOpen = mobileMenuOpen;

    if (deferredNavTimerRef.current !== null) {
      window.clearTimeout(deferredNavTimerRef.current);
      deferredNavTimerRef.current = null;
    }

    if (wasMobileMenuOpen && isHashTarget) {
      // Tell Link.tsx this click is handled so it does not fire a synchronous duplicate navigation
      incrementNavigationSignalCount();
      // Keep the drawer's history.back() cleanup intact, but stop it from yanking scroll back to savedScrollY
      suppressNextPopupScrollRestore(800);
      setMobileMenuOpen(false);
      setServicesDropdownOpen(false);
      setTrackDropdownOpen(false);
      deferredNavTimerRef.current = window.setTimeout(() => {
        deferredNavTimerRef.current = null;
        onNavigate(path);
      }, 90);
      return;
    }

    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setTrackDropdownOpen(false);
    onNavigate(path);
  };

  const isTrackVerifyHubActive = currentPath === "/track-and-verify";
  const isTrackDocActive =
    currentPath === "/track-document" ||
    currentPath === "/track" ||
    currentPath === "/track-order" ||
    currentPath === "/verify-document";
  const isApostilleVerifyActive =
    currentPath === "/verify/apostille-certificate" ||
    currentPath === "/apostille-tracking";
  const isUaeMofaVerifyActive =
    currentPath === "/verify/uae-mofa-attestation" ||
    currentPath === "/mofa-verification" ||
    currentPath === "/mofa-tracking" ||
    currentPath === "/verify-mofa" ||
    currentPath === "/guides/mofa-verification";
  const isTrackVerifyActive =
    isTrackVerifyHubActive ||
    isTrackDocActive ||
    isApostilleVerifyActive ||
    isUaeMofaVerifyActive;

  const handleTrackMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(
      e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]')
    );
    if (items.length === 0) return;
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = items[(currentIndex + 1) % items.length];
      next?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = items[(currentIndex - 1 + items.length) % items.length];
      prev?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Our Services", path: "/#services", hasDropdown: true },
    { label: "Personal Docs", path: "/personal-document-attestation" },
    { label: "Countries", path: "/countries" },
    { label: "Visa Checklist", path: "/visa-checklist" },
    { label: "UAE Attestation", path: "/countries/uae-mofa-attestation" },
    { label: "e-Sanad Guide", path: "/guides/e-sanad" },
    { label: "Contact Us", path: "/contact-us" },
  ];

  const isServiceRouteActive =
    currentPath.startsWith("/services/") ||
    currentPath.startsWith("/apostille-") ||
    currentPath.startsWith("/sdm-") ||
    currentPath.startsWith("/hrd-") ||
    currentPath.startsWith("/embassy-") ||
    currentPath.startsWith("/chamber-") ||
    currentPath.startsWith("/notary-") ||
    currentPath.startsWith("/personal-document-") ||
    currentPath.startsWith("/educational-document-") ||
    currentPath.startsWith("/commercial-document-") ||
    currentPath.startsWith("/document-translation") ||
    currentPath.startsWith("/language-translation") ||
    currentPath.startsWith("/saudi-arabia-death-claim") ||
    currentPath.startsWith("/saudi-death-claim") ||
    currentPath.startsWith("/locations/") ||
    currentPath.startsWith("/guides/") ||
    currentPath.startsWith("/documents/") ||
    currentPath.startsWith("/translation/") ||
    currentPath === "/corporate-hr-services" ||
    currentPath === "/nri-services" ||
    currentPath === "/book-pickup" ||
    currentPath === "/schedule-pickup";

  const isMenuItemActive = (item: CuratedServiceNavItem) =>
    currentPath === item.slug ||
    Boolean(item.aliases && item.aliases.includes(currentPath));

  return (
    <header
      ref={headerRef}
      data-fga-main-header="true"
      style={{
        transform:
          "translate3d(0, calc(var(--hp, 0) * var(--hdr-shift, -8px)), 0)",
      }}
      className="print:hidden fixed top-0 left-0 right-0 w-full z-50 bg-white border-b border-slate-200/85 will-change-transform [--hdr-shift:-8px] sm:[--hdr-shift:-10px] [--hdr-inner-shift:4px] sm:[--hdr-inner-shift:5px] [--hdr-logo-shrink:0.11] sm:[--hdr-logo-shrink:0.13]"
    >
      {/* Continuous GPU-opacity scroll shadow (fades smoothly to 0 just before StickyPageTabs docks, and returns smoothly on undock) */}
      <div
        aria-hidden="true"
        style={{
          opacity: "calc(var(--hp, 0) * (1 - var(--hdr-dock, 0)))",
        }}
        className="pointer-events-none absolute inset-0 shadow-[0_10px_24px_-4px_rgba(15,23,42,0.14),0_3px_8px_-2px_rgba(15,23,42,0.06)]"
      />
      <div className="relative max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-[51px] sm:h-[63px] md:h-[67px] flex items-center">
        <div
          style={{
            transform:
              "translate3d(0, calc(var(--hp, 0) * var(--hdr-inner-shift, 4px)), 0)",
          }}
          className="w-full flex items-center justify-between gap-1.5 sm:gap-4 xl:gap-5 min-w-0 will-change-transform"
        >
          {/* Zone 1: Official Brand Logo Lockup */}
          <Link
            href="/"
            onClick={() => handleNavClick("/")}
            style={{
              transform:
                "scale(calc(1 - var(--hp, 0) * var(--hdr-logo-shrink, 0.11)))",
            }}
            className="flex items-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-sm group py-0.5 cursor-pointer min-w-0 shrink origin-left will-change-transform"
            aria-label="Fatima Global Attestation Home"
          >
            <BrandLogo
              variant="compact"
              className="h-[31px] sm:h-[44px] md:h-[48px]"
            />
          </Link>

          {/* Right Side Wrapper: Desktop Nav Links + Unified Action Cluster (Track & Verify + Aa + Mobile Menu) */}
          <div className="flex items-center gap-1.5 sm:gap-2 xl:gap-3 2xl:gap-4 shrink-0">
            {/* Zone 2: Desktop Navigation Links (xl+ ensures zero overflow at 1024px–1279px and zoomed laptops) */}
            <nav
              aria-label="Primary navigation"
              className="hidden xl:flex items-center gap-3 2xl:gap-4.5 text-[13px] 2xl:text-sm font-medium text-slate-600 min-w-0"
            >
            {navItems.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <Link
                      href="/#services"
                      onClick={() => handleNavClick("/#services")}
                      className={`flex items-center gap-1.5 py-1 whitespace-nowrap transition-colors hover:text-[#0A192F] ${
                        isServiceRouteActive
                          ? "text-[#0F766E] font-semibold"
                          : ""
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesDropdownOpen
                            ? "rotate-180 text-[#0F766E]"
                            : "text-slate-400"
                        }`}
                      />
                    </Link>

                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-[420px] max-w-[calc(100vw-2rem)] pt-2 z-50">
                        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                          <div className="px-4 py-2.5 border-b border-slate-100 bg-[#0A192F] text-white flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
                              Core Attestation &amp; Apostille Services
                            </span>
                            <Link
                              href="/#services"
                              onClick={() => handleNavClick("/#services")}
                              className="text-[11px] font-bold text-amber-300 hover:underline"
                            >
                              View All Grid →
                            </Link>
                          </div>
                          <ul className="max-h-[min(440px,calc(100dvh-160px))] overflow-y-auto p-2 space-y-1 list-none m-0">
                            {CURATED_SERVICE_MENU_ITEMS.map((serviceItem) => {
                              const IconComp = serviceItem.icon;
                              const active = isMenuItemActive(serviceItem);
                              return (
                                <li key={serviceItem.slug}>
                                  <Link
                                    href={serviceItem.slug}
                                    onClick={() => handleNavClick(serviceItem.slug)}
                                    className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-start gap-3 group ${
                                      active
                                        ? "bg-teal-50/90 border border-teal-200"
                                        : "hover:bg-slate-50 border border-transparent"
                                    }`}
                                  >
                                    <div
                                      aria-hidden="true"
                                      className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${serviceItem.iconBg}`}
                                    >
                                      <IconComp
                                        aria-hidden="true"
                                        className={`w-4 h-4 ${serviceItem.iconColor}`}
                                      />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <div className="flex items-center justify-between gap-2">
                                        <span
                                          className={`text-xs font-extrabold truncate ${
                                            active
                                              ? "text-[#0F766E]"
                                              : "text-[#0A192F] group-hover:text-[#0F766E]"
                                          }`}
                                        >
                                          {serviceItem.title}
                                        </span>
                                        {serviceItem.badge && (
                                          <span className="text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-[#0F766E] border border-teal-200/80 shrink-0">
                                            {serviceItem.badge}
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-[11px] text-slate-500 leading-snug truncate mt-0.5">
                                        {serviceItem.subtitle}
                                      </p>
                                    </div>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                          <div className="px-3.5 py-2.5 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-2 text-[11px]">
                            <Link
                              href="/countries"
                              onClick={() => handleNavClick("/countries")}
                              className="font-bold text-[#0A192F] hover:text-[#0F766E] transition-colors whitespace-nowrap"
                            >
                              120+ Countries →
                            </Link>
                            <Link
                              href="/pricing"
                              onClick={() => handleNavClick("/pricing")}
                              className="font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors whitespace-nowrap"
                            >
                              Fee Matrix →
                            </Link>
                            <Link
                              href="/apostille-attestation-cost-calculator"
                              onClick={() =>
                                handleNavClick(
                                  "/apostille-attestation-cost-calculator"
                                )
                              }
                              className="font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors whitespace-nowrap"
                            >
                              Cost Calculator →
                            </Link>
                            <Link
                              href="/about-us"
                              onClick={() => handleNavClick("/about-us")}
                              className="font-bold text-slate-700 hover:text-[#0F766E] transition-colors whitespace-nowrap"
                            >
                              About &amp; Why Us →
                            </Link>
                            <Link
                              href="/blog"
                              onClick={() => handleNavClick("/blog")}
                              className="font-bold text-slate-700 hover:text-[#0F766E] transition-colors whitespace-nowrap"
                            >
                              Blog →
                            </Link>
                            <Link
                              href="/visa-checklist"
                              onClick={() => handleNavClick("/visa-checklist")}
                              className="font-bold text-[#0F766E] hover:text-[#0A192F] transition-colors whitespace-nowrap"
                            >
                              Checklists →
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const isActive =
                item.path === "/"
                  ? currentPath === "/"
                  : item.path === "/visa-checklist"
                  ? currentPath.startsWith("/visa-checklist")
                  : item.path === "/personal-document-attestation"
                  ? currentPath === "/personal-document-attestation" ||
                    currentPath === "/services/personal-document-attestation"
                  : item.path.startsWith("#")
                  ? false
                  : currentPath === item.path;

              return (
                <Link
                  key={item.label}
                  href={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`py-1 whitespace-nowrap transition-colors hover:text-[#0A192F] ${
                    isActive ? "text-[#0F766E] font-semibold" : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            </nav>

            {/* Zone 3: Unified Action Cluster — Track & Verify + Compact Aa Display & Vision + Mobile Menu */}
            <div className="flex items-center gap-1 sm:gap-1.5 xl:gap-2 shrink-0">
              {/* Track & Verify Dropdown (Responsive Mobile & Desktop) */}
              <div
                ref={trackDropdownRef}
                className="relative shrink-0"
                onMouseEnter={() => {
                  if (typeof window !== "undefined" && window.innerWidth >= 1280) {
                    setTrackDropdownOpen(true);
                  }
                }}
                onMouseLeave={() => {
                  if (typeof window !== "undefined" && window.innerWidth >= 1280) {
                    setTrackDropdownOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={trackDropdownOpen}
                  onClick={() => setTrackDropdownOpen((prev) => !prev)}
                  style={{
                    transform: "scale(calc(1 - var(--hp, 0) * 0.06))",
                  }}
                  className={`px-2 sm:px-2.5 xl:px-3 2xl:px-3.5 py-1.5 2xl:py-2 rounded-lg text-[10.5px] sm:text-xs font-bold whitespace-nowrap transition-colors shadow-2xs shrink-0 inline-flex items-center gap-1 xl:gap-1.5 cursor-pointer origin-center will-change-transform ${
                    isTrackVerifyActive
                      ? "bg-[#0F766E] text-white"
                      : "bg-[#0A192F] text-white hover:bg-slate-900"
                  }`}
                >
                  <span>Track &amp; Verify</span>
                  <ChevronDown
                    className={`w-3 h-3 xl:w-3.5 xl:h-3.5 transition-transform duration-200 ${
                      trackDropdownOpen ? "rotate-180 text-teal-200" : "text-teal-300"
                    }`}
                  />
                </button>

                {trackDropdownOpen && (
                  <div
                    className="fixed top-[54px] right-3 sm:absolute sm:top-full sm:right-0 w-[min(320px,calc(100vw-24px))] sm:w-80 sm:pt-2 z-50"
                    onKeyDown={handleTrackMenuKeyDown}
                  >
                    <div
                      role="menu"
                      aria-label="Track and Verify Options"
                      className="bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden p-1.5 space-y-1"
                    >
                      <Link
                        href="/track-document"
                        role="menuitem"
                        onClick={() => handleNavClick("/track-document")}
                        className={`w-full text-left px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-lg transition-colors flex items-start gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                          isTrackDocActive
                            ? "bg-slate-100 border border-[#0B2545]/25"
                            : "hover:bg-slate-50 border border-transparent"
                        }`}
                      >
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#0B2545] flex items-center justify-center shrink-0 mt-0.5">
                          <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-300" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span
                            className={`text-xs font-extrabold block leading-snug ${
                              isTrackDocActive
                                ? "text-[#0B2545]"
                                : "text-[#0A192F] group-hover:text-[#0F766E]"
                            }`}
                          >
                            Track My Document
                          </span>
                          <span className="text-[10.5px] sm:text-[11px] text-slate-500 block leading-snug mt-0.5">
                            Track your Fatima Global Attestation order.
                          </span>
                        </div>
                      </Link>

                      <div
                        role="separator"
                        aria-hidden="true"
                        className="my-1 border-t border-slate-100"
                      />

                      <Link
                        href="/verify/apostille-certificate"
                        role="menuitem"
                        onClick={() =>
                          handleNavClick("/verify/apostille-certificate")
                        }
                        className={`w-full text-left px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-lg transition-colors flex items-start gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                          isApostilleVerifyActive
                            ? "bg-teal-50 border border-teal-200"
                            : "hover:bg-slate-50 border border-transparent"
                        }`}
                      >
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-teal-50 border border-teal-200/80 flex items-center justify-center shrink-0 mt-0.5">
                          <FileCheck2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0F766E]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span
                            className={`text-xs font-extrabold block leading-snug ${
                              isApostilleVerifyActive
                                ? "text-[#0F766E]"
                                : "text-[#0A192F] group-hover:text-[#0F766E]"
                            }`}
                          >
                            Apostille Certificate Verification
                          </span>
                          <span className="text-[10.5px] sm:text-[11px] text-slate-500 block leading-snug mt-0.5">
                            Verify Indian MEA Apostille certificates and access
                            relevant e-Sanad verification guidance.
                          </span>
                        </div>
                      </Link>

                      <Link
                        href="/mofa-verification"
                        role="menuitem"
                        onClick={() =>
                          handleNavClick("/mofa-verification")
                        }
                        className={`w-full text-left px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-lg transition-colors flex items-start gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#D49B27] ${
                          isUaeMofaVerifyActive
                            ? "bg-[#FDF9EE] border border-[#D49B27]/50"
                            : "hover:bg-slate-50 border border-transparent"
                        }`}
                      >
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-50 border border-[#D49B27]/50 flex items-center justify-center shrink-0 mt-0.5">
                          <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B4821E]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span
                            className={`text-xs font-extrabold block leading-snug ${
                              isUaeMofaVerifyActive
                                ? "text-[#0B2545]"
                                : "text-[#0A192F] group-hover:text-[#0F766E]"
                            }`}
                          >
                            UAE MOFA Verification
                          </span>
                          <span className="text-[10.5px] sm:text-[11px] text-slate-500 block leading-snug mt-0.5">
                            Verify UAE MOFA attestation using the AEDA reference
                            number.
                          </span>
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Subtle Compact Aa Display & Vision Control (Mobile & Desktop) */}
              <AccessibilityControls
                variant="header"
                onOpenChange={handleA11yOpenChange}
              />

              {/* Mobile & Compact-Laptop Navigation Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{
                  transform: "scale(calc(1 - var(--hp, 0) * 0.08))",
                }}
                className="xl:hidden w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-slate-800 hover:text-slate-950 hover:bg-slate-100 rounded-lg transition-colors origin-center will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 cursor-pointer shrink-0"
                aria-label={
                  mobileMenuOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                {mobileMenuOpen ? (
                  <X aria-hidden="true" className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
                ) : (
                  <Menu aria-hidden="true" className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          REDESIGNED MOBILE NAVIGATION DRAWER
          Clean, categorized, icon-guided, and immediately understandable
         ===================================================================== */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          data-fga-scroll-lock="true"
          className="xl:hidden border-t border-slate-200 bg-slate-50 px-3.5 pt-3 pb-12 shadow-2xl overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] space-y-3.5 max-h-[calc(100dvh-44px)] sm:max-h-[calc(100dvh-54px)]"
        >
          {/* 1. Primary Core Services Section (Open by default, clear titles + 1-line subtitles) */}
          <div className="rounded-2xl border border-slate-200/95 bg-white shadow-2xs overflow-hidden">
            <div className="px-3 py-2.5 bg-[#0A192F] text-white flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex items-center gap-1.5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded-md min-w-0 flex-1"
              >
                <FileCheck2 aria-hidden="true" className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wide text-white">
                  Attestation &amp; Apostille Services
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 text-teal-300 transition-transform duration-200 shrink-0 ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <Link
                href="/#services"
                onClick={() => handleNavClick("/#services")}
                className="text-[11px] text-teal-300 font-bold hover:text-white shrink-0 whitespace-nowrap"
              >
                All Services →
              </Link>
            </div>

            {mobileServicesOpen && (
              <div className="p-2 space-y-2">
                {/* Tier 1: Core Pathways (Clean, readable full-width rows without cutoff clutter) */}
                <ul className="divide-y divide-slate-100 list-none m-0 p-0">
                  {CURATED_SERVICE_MENU_ITEMS.filter((i) => i.tier === "core").map(
                    (serviceItem) => {
                      const IconComp = serviceItem.icon;
                      const active = isMenuItemActive(serviceItem);
                      return (
                        <li key={serviceItem.slug}>
                          <Link
                            href={serviceItem.slug}
                            onClick={() => handleNavClick(serviceItem.slug)}
                            className={`w-full text-left px-2.5 py-2 rounded-xl transition-all flex items-center justify-between gap-2.5 active:scale-[0.98] ${
                              active
                                ? "bg-teal-50/90 text-[#0F766E]"
                                : "hover:bg-slate-50 text-[#0A192F]"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0 flex-1">
                              <div
                                aria-hidden="true"
                                className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${serviceItem.iconBg}`}
                              >
                                <IconComp
                                  aria-hidden="true"
                                  className={`w-4 h-4 ${serviceItem.iconColor}`}
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span
                                    className={`text-xs font-extrabold leading-snug ${
                                      active ? "text-[#0F766E]" : "text-[#0A192F]"
                                    }`}
                                  >
                                    {serviceItem.title}
                                  </span>
                                  {serviceItem.badge && (
                                    <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-teal-50 text-[#0F766E] border border-teal-200/80 shrink-0">
                                      {serviceItem.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                                  {serviceItem.subtitle}
                                </p>
                              </div>
                            </div>
                            <ChevronRight
                              aria-hidden="true"
                              className={`w-4 h-4 shrink-0 ${
                                active ? "text-[#0F766E]" : "text-slate-400"
                              }`}
                            />
                          </Link>
                        </li>
                      );
                    }
                  )}
                </ul>

                {/* Tier 2: Consular, Translation & Specialized (Compact 2-Col Grid for low scroll height) */}
                <div className="pt-2 border-t border-slate-100">
                  <span className="px-1.5 pb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                    Embassy, MOFA, Translation &amp; Legal
                  </span>
                  <ul className="grid grid-cols-2 gap-1.5 list-none m-0 p-0">
                    {CURATED_SERVICE_MENU_ITEMS.filter(
                      (i) => i.tier === "specialized"
                    ).map((serviceItem) => {
                      const IconComp = serviceItem.icon;
                      const active = isMenuItemActive(serviceItem);
                      return (
                        <li key={serviceItem.slug} className="flex min-w-0">
                          <Link
                            href={serviceItem.slug}
                            onClick={() => handleNavClick(serviceItem.slug)}
                            className={`w-full p-2 rounded-xl border transition-all flex items-start gap-2 active:scale-[0.98] ${
                              active
                                ? "bg-teal-50/90 border-teal-300 text-[#0F766E]"
                                : "bg-slate-50/70 hover:bg-slate-50 border-slate-200/80 text-[#0A192F]"
                            }`}
                          >
                            <div
                              aria-hidden="true"
                              className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${serviceItem.iconBg}`}
                            >
                              <IconComp
                                aria-hidden="true"
                                className={`w-3.5 h-3.5 ${serviceItem.iconColor}`}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span
                                className={`text-[11.5px] font-extrabold block leading-tight ${
                                  active ? "text-[#0F766E]" : "text-[#0A192F]"
                                }`}
                              >
                                {serviceItem.compactTitle || serviceItem.title}
                              </span>
                              <span className="text-[10px] text-slate-500 block leading-tight mt-0.5">
                                {serviceItem.subtitle}
                              </span>
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* 2. Country Guides & Visa Checklists (2x2 Visual Cards) */}
          <div className="space-y-1.5">
            <span className="px-1 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500 block">
              Destinations &amp; Visa Checklists
            </span>
            <ul className="grid grid-cols-2 gap-2 list-none m-0 p-0">
              {[
                {
                  title: "UAE Attestation",
                  sub: "Embassy + UAE MOFA",
                  path: "/countries/uae-mofa-attestation",
                  icon: Globe2,
                  activeMatch:
                    currentPath === "/countries/uae-mofa-attestation" ||
                    currentPath === "/uae-attestation-services",
                },
                {
                  title: "Saudi Attestation",
                  sub: "HRD, Embassy & MOFA",
                  path: "/countries/saudi-arabia-attestation",
                  icon: Landmark,
                  activeMatch:
                    currentPath === "/countries/saudi-arabia-attestation" ||
                    currentPath === "/saudi-arabia-attestation-services",
                },
                {
                  title: "All Countries (A–Z)",
                  sub: "120+ Country Guides",
                  path: "/countries",
                  icon: Globe2,
                  activeMatch: currentPath === "/countries",
                },
                {
                  title: "Visa Checklists",
                  sub: "Student & Work (100)",
                  path: "/visa-checklist",
                  icon: FileBadge,
                  activeMatch: currentPath.startsWith("/visa-checklist"),
                },
              ].map((dest) => {
                const DestIcon = dest.icon;
                return (
                  <li key={dest.path} className="flex min-w-0">
                    <Link
                      href={dest.path}
                      onClick={() => handleNavClick(dest.path)}
                      className={`w-full p-2.5 rounded-xl border transition-all flex items-start gap-2.5 active:scale-[0.98] ${
                        dest.activeMatch
                          ? "bg-[#0F766E] text-white border-[#0F766E] shadow-xs"
                          : "bg-white text-[#0A192F] border-slate-200/90 hover:border-[#0F766E]"
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                          dest.activeMatch
                            ? "bg-white/15 text-white"
                            : "bg-teal-50 text-[#0F766E]"
                        }`}
                      >
                        <DestIcon aria-hidden="true" className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span
                          className={`text-xs font-extrabold block leading-snug truncate ${
                            dest.activeMatch ? "text-white" : "text-[#0A192F]"
                          }`}
                        >
                          {dest.title}
                        </span>
                        <span
                          className={`text-[10.5px] block truncate ${
                            dest.activeMatch ? "text-teal-100" : "text-slate-500"
                          }`}
                        >
                          {dest.sub}
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* 3. Quick Navigation & Trust Links (Balanced 2x4 Grid including About Us) */}
          <div className="space-y-1.5">
            <span className="px-1 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500 block">
              Quick Navigation &amp; Trust
            </span>
            <div className="grid grid-cols-2 gap-2">
              {[
                {
                  label: "Home",
                  path: "/",
                  icon: Home,
                  active: currentPath === "/",
                },
                {
                  label: "About & Why Us",
                  path: "/about-us",
                  icon: Info,
                  active:
                    currentPath === "/about-us" ||
                    currentPath === "/about" ||
                    currentPath === "/why-choose-us",
                },
                {
                  label: "Track & Verify Hub",
                  path: "/track-and-verify",
                  icon: ShieldCheck,
                  active: isTrackVerifyHubActive,
                },
                {
                  label: "Track My Document",
                  path: "/track-document",
                  icon: SearchCheck,
                  active: isTrackDocActive,
                },
                {
                  label: "Apostille Verification",
                  path: "/verify/apostille-certificate",
                  icon: FileCheck2,
                  active: isApostilleVerifyActive,
                },
                {
                  label: "UAE MOFA Verification",
                  path: "/mofa-verification",
                  icon: ShieldCheck,
                  active: isUaeMofaVerifyActive,
                },
                {
                  label: "e-Sanad Portal Guide",
                  path: "/guides/e-sanad",
                  icon: BookOpen,
                  active:
                    currentPath === "/guides/e-sanad" ||
                    currentPath === "/e-sanad-paper-documents",
                },
                {
                  label: "Knowledge Centre",
                  path: "/blog",
                  icon: BookOpen,
                  active:
                    currentPath === "/blog" || currentPath.startsWith("/blog/"),
                },
                {
                  label: "Delhi (Mayur Vihar) Desk",
                  path: "/locations/delhi",
                  icon: MapPin,
                  active:
                    currentPath === "/locations/delhi" ||
                    currentPath === "/locations/apostille-agent-delhi",
                },
                {
                  label: "Document Route Finder",
                  path: "/document-route-finder",
                  icon: Compass,
                  active:
                    currentPath === "/document-route-finder" ||
                    currentPath === "/route-finder",
                },
                {
                  label: "Pricing & Fee Matrix",
                  path: "/pricing",
                  icon: FileBadge,
                  active:
                    currentPath === "/pricing" ||
                    currentPath === "/fees" ||
                    currentPath === "/attestation-charges" ||
                    currentPath === "/apostille-fees",
                },
                {
                  label: "Cost & Time Calculator",
                  path: "/apostille-attestation-cost-calculator",
                  icon: Calculator,
                  active:
                    currentPath === "/apostille-attestation-cost-calculator" ||
                    currentPath === "/cost-calculator" ||
                    currentPath === "/attestation-cost-calculator" ||
                    currentPath === "/apostille-cost-calculator" ||
                    currentPath === "/processing-time-calculator",
                },
                {
                  label: "Frequently Asked Questions",
                  path: "/faqs",
                  icon: FileCheck2,
                  active: currentPath === "/faqs",
                },
                {
                  label: "Contact & Timings",
                  path: "/contact-us",
                  icon: Phone,
                  active: currentPath === "/contact-us",
                },
              ].map((navLink, idx, arr) => {
                const NavIcon = navLink.icon;
                const isLastOdd = idx === arr.length - 1 && arr.length % 2 === 1;
                return (
                  <Link
                    key={navLink.path}
                    href={navLink.path}
                    onClick={() => handleNavClick(navLink.path)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 active:scale-[0.98] ${
                      isLastOdd ? "col-span-2 justify-center" : ""
                    } ${
                      navLink.active
                        ? "bg-teal-50 text-[#0F766E] border-teal-300 shadow-2xs"
                        : "bg-white text-[#0A192F] border-slate-200/90 hover:bg-slate-50"
                    }`}
                  >
                    <NavIcon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        navLink.active ? "text-[#0F766E]" : "text-slate-500"
                      }`}
                    />
                    <span className="truncate">{navLink.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* 4. Direct Action Footer inside Mobile Drawer */}
          <div className="pt-2 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-2">
            <a
              href={getWhatsAppUrl(
                "Hello Fatima Global Attestation, I would like to send a scan of my document for a pre-submission audit."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-extrabold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-xl shadow-xs transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
              <span>Send Scan for Pre-Check</span>
            </a>
            <a
              href={`tel:${BUSINESS_CONFIG.telPhone}`}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-[#0A192F] bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
              <span>Call Delhi Desk: {BUSINESS_CONFIG.displayPhone}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
