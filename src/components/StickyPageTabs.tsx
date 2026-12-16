import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ShieldCheck,
  Layers,
  Workflow,
  HelpCircle,
  FileText,
  Compass,
} from "lucide-react";
import { isBodyScrollLocked } from "../utils/bodyScrollLock";

export interface PageTabItem {
  id: string;
  label: string;
  icon?: "services" | "safety" | "process" | "finder" | "faqs" | "quote";
}

interface StickyPageTabsProps {
  tabs?: PageTabItem[];
  quoteTargetId?: string;
}

const DEFAULT_HOMEPAGE_TABS: PageTabItem[] = [
  { id: "services", label: "Our Services", icon: "services" },
  { id: "document-safety-protocol", label: "Document Safety", icon: "safety" },
  { id: "route-finder", label: "Route Finder", icon: "finder" },
  { id: "proof-gallery", label: "Real Samples", icon: "services" },
  { id: "zero-risk-process", label: "How to Send", icon: "process" },
  { id: "fee-transparency", label: "Fees", icon: "quote" },
  { id: "faqs", label: "FAQs", icon: "faqs" },
  { id: "home-quote", label: "Get Quote", icon: "quote" },
];

export const StickyPageTabs: React.FC<StickyPageTabsProps> = ({
  tabs = DEFAULT_HOMEPAGE_TABS,
}) => {
  const [activeId, setActiveId] = useState<string>(tabs[0]?.id || "");
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const stickyBarRef = useRef<HTMLDivElement | null>(null);
  const mainHeaderRef = useRef<HTMLElement | null>(null);
  const lastStickyProgressRef = useRef<number>(-1);
  const lastHeaderDockRef = useRef<number>(-1);
  const lastShadowProgressRef = useRef<number>(-1);
  const navScrollRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Locks to prevent vertical page scroll and horizontal bar scroll from interfering with each other
  const isUserTouchingBarRef = useRef<boolean>(false);
  const isProgrammaticPageScrollRef = useRef<boolean>(false);
  const programmaticScrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const horizontalCenterDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Horizontally center a pill inside the sticky bar without causing any vertical movement
  const centerTabInBar = useCallback((id: string) => {
    if (isUserTouchingBarRef.current) return;
    const container = navScrollRef.current;
    const tabEl = tabRefs.current[id];
    if (!container || !tabEl) return;

    const targetLeft =
      tabEl.offsetLeft - container.clientWidth / 2 + tabEl.offsetWidth / 2;
    const maxScrollLeft = Math.max(
      0,
      container.scrollWidth - container.clientWidth
    );
    const clampedLeft = Math.max(0, Math.min(targetLeft, maxScrollLeft));

    if (Math.abs(container.scrollLeft - clampedLeft) < 4) return;

    container.scrollTo({
      left: clampedLeft,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId: number | null = null;
    const DOCK_SHRINK_DISTANCE = 36; // responsive 36px ease-out glide right as the bar docks
    const HEADER_SHADOW_HANDOFF_DISTANCE = 48; // header shadow smoothly fades out across final 48px before docking
    const TAB_SHADOW_LEAD_PX = 16; // tab bar bottom shadow begins smoothly handing off 16px before docking

    const getMainHeader = (): HTMLElement | null => {
      if (mainHeaderRef.current && mainHeaderRef.current.isConnected) {
        return mainHeaderRef.current;
      }
      const found = document.querySelector<HTMLElement>(
        'header[data-fga-main-header="true"]'
      );
      mainHeaderRef.current = found;
      return found;
    };

    const evaluateStickyAndActiveSection = () => {
      rafId = null;
      // Do not disturb docked state or shadows while a modal or mobile drawer locks body scroll
      if (isBodyScrollLocked()) return;

      // 1. Continuously compute 0 -> 1 dock compaction & seamless header shadow handoff
      //    (zero React re-render, zero root style recalc, 1:1 GPU opacity & transform)
      const sentinel = sentinelRef.current;
      const bar = stickyBarRef.current;
      if (sentinel && bar) {
        const stickyTop = parseFloat(window.getComputedStyle(bar).top) || 43;
        const sentinelTop = sentinel.getBoundingClientRect().top;

        // 1a. Tab bar compaction progress (0 -> 1 over 36px once docked)
        const linear = Math.min(
          1,
          Math.max(0, (stickyTop - sentinelTop) / DOCK_SHRINK_DISTANCE)
        );
        const progress = 1 - Math.pow(1 - linear, 1.5);
        if (Math.abs(progress - lastStickyProgressRef.current) >= 0.002) {
          lastStickyProgressRef.current = progress;
          bar.style.setProperty("--sp", progress.toFixed(4));
        }

        // 1b. Main header bottom shadow fade-out (smoothstep 0 -> 1 across 48px BEFORE docking,
        //     and smoothly back 1 -> 0 as StickyPageTabs separates on upward scroll)
        const dockLinear = Math.min(
          1,
          Math.max(
            0,
            (stickyTop + HEADER_SHADOW_HANDOFF_DISTANCE - sentinelTop) /
              HEADER_SHADOW_HANDOFF_DISTANCE
          )
        );
        const dockProgress = dockLinear * dockLinear * (3 - 2 * dockLinear);
        if (Math.abs(dockProgress - lastHeaderDockRef.current) >= 0.002) {
          lastHeaderDockRef.current = dockProgress;
          const mainHeader = getMainHeader();
          if (mainHeader) {
            mainHeader.style.setProperty("--hdr-dock", dockProgress.toFixed(4));
          }
        }

        // 1c. StickyPageTabs bottom shadow handoff (smoothstep 0 -> 1 from +16px before dock to -20px after dock)
        const shadowLinear = Math.min(
          1,
          Math.max(
            0,
            (stickyTop + TAB_SHADOW_LEAD_PX - sentinelTop) /
              (TAB_SHADOW_LEAD_PX + 20)
          )
        );
        const shadowProgress =
          shadowLinear * shadowLinear * (3 - 2 * shadowLinear);
        if (Math.abs(shadowProgress - lastShadowProgressRef.current) >= 0.002) {
          lastShadowProgressRef.current = shadowProgress;
          bar.style.setProperty("--sp-shadow", shadowProgress.toFixed(4));
        }
      }

      // 2. Evaluate active on-page section
      if (isProgrammaticPageScrollRef.current) return;

      const scrollPosition = window.scrollY + 140;
      let matchedId = tabs[0]?.id || "";

      for (let i = tabs.length - 1; i >= 0; i--) {
        const tab = tabs[i];
        const el = document.getElementById(tab.id);
        if (el) {
          const absoluteTop = el.getBoundingClientRect().top + window.scrollY;
          if (absoluteTop <= scrollPosition) {
            matchedId = tab.id;
            break;
          }
        }
      }

      if (matchedId) {
        setActiveId((prev) => {
          if (prev !== matchedId) {
            // Wait until vertical scrolling settles before nudging the horizontal bar
            // so vertical and horizontal scroll animations never fight each other
            if (horizontalCenterDebounceRef.current) {
              clearTimeout(horizontalCenterDebounceRef.current);
            }
            horizontalCenterDebounceRef.current = setTimeout(() => {
              if (!isUserTouchingBarRef.current) {
                centerTabInBar(matchedId);
              }
            }, 140);
          }
          return matchedId;
        });
      }
    };

    const handleScrollOrResize = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(evaluateStickyAndActiveSection);
      }
    };

    evaluateStickyAndActiveSection();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (horizontalCenterDebounceRef.current) {
        clearTimeout(horizontalCenterDebounceRef.current);
      }
      if (programmaticScrollTimeoutRef.current) {
        clearTimeout(programmaticScrollTimeoutRef.current);
      }
      // Always restore header shadow cleanly when navigating to pages without StickyPageTabs
      const mainHeader = getMainHeader();
      if (mainHeader) {
        mainHeader.style.setProperty("--hdr-dock", "0");
      }
    };
  }, [tabs, centerTabInBar]);

  const handleTabClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setActiveId(id);

    const targetEl = document.getElementById(id);
    if (targetEl && typeof window !== "undefined") {
      isProgrammaticPageScrollRef.current = true;
      if (programmaticScrollTimeoutRef.current) {
        clearTimeout(programmaticScrollTimeoutRef.current);
      }

      // Account for fixed Header + compact sticky Tab Bar height
      const stickyTop = stickyBarRef.current
        ? parseFloat(window.getComputedStyle(stickyBarRef.current).top) || 56
        : 56;
      const headerOffset = stickyTop + 52;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth",
      });

      centerTabInBar(id);

      programmaticScrollTimeoutRef.current = setTimeout(() => {
        isProgrammaticPageScrollRef.current = false;
      }, 650);
    } else {
      centerTabInBar(id);
    }
  };

  // Convert vertical mouse wheel over the horizontal tab bar into smooth horizontal scrolling on desktop
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const container = navScrollRef.current;
    if (!container) return;
    if (container.scrollWidth <= container.clientWidth) return;

    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    }
  };

  const renderIcon = (iconType?: PageTabItem["icon"], isActive?: boolean) => {
    const iconClass = `w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0 transition-colors ${
      isActive ? "text-teal-200" : "text-teal-700"
    }`;
    switch (iconType) {
      case "services":
        return <Layers className={iconClass} />;
      case "safety":
        return (
          <ShieldCheck
            className={`${iconClass} fga-safety-shield-pulse ${
              isActive ? "text-teal-200" : "text-[#0F766E]"
            }`}
          />
        );
      case "process":
        return <Workflow className={iconClass} />;
      case "finder":
        return <Compass className={iconClass} />;
      case "faqs":
        return <HelpCircle className={iconClass} />;
      case "quote":
        return <FileText className={iconClass} />;
      default:
        return null;
    }
  };

  const pillTransformStyle: React.CSSProperties = {
    touchAction: "pan-x pan-y",
    transform: "scale(calc(1 - var(--sp, 0) * 0.09))",
  };

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="h-0 w-full pointer-events-none"
      />
      <div
        ref={stickyBarRef}
        className="sticky top-[43px] sm:top-[53px] md:top-[57px] z-30 h-[58px] sm:h-[64px] pointer-events-none [--tab-shift:-11px] sm:[--tab-shift:-13px] [--tab-inner-shift:5.5px] sm:[--tab-inner-shift:6.5px]"
      >
        <div
          style={{
            transform:
              "translate3d(0, calc(var(--sp, 0) * var(--tab-shift, -11px)), 0)",
          }}
          className="relative h-[58px] sm:h-[64px] bg-white border-b border-slate-200 shadow-xs pointer-events-auto will-change-transform"
        >
          {/* Smooth scroll-linked elevation shadow handoff */}
          <div
            aria-hidden="true"
            style={{ opacity: "var(--sp-shadow, 0)" }}
            className="pointer-events-none absolute inset-0 shadow-[0_10px_24px_-5px_rgba(15,23,42,0.13),0_3px_8px_-2px_rgba(15,23,42,0.06)]"
          />
          <div className="relative max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-full">
            <nav
              ref={navScrollRef}
              aria-label="On-page section navigation"
              onTouchStart={() => {
                isUserTouchingBarRef.current = true;
              }}
              onTouchEnd={() => {
                setTimeout(() => {
                  isUserTouchingBarRef.current = false;
                }, 250);
              }}
              onTouchCancel={() => {
                isUserTouchingBarRef.current = false;
              }}
              onWheel={handleWheel}
              style={{
                touchAction: "pan-x pan-y",
                overscrollBehaviorX: "contain",
                transform:
                  "translate3d(0, calc(var(--sp, 0) * var(--tab-inner-shift, 5.5px)), 0)",
              }}
              className="fga-horizontal-scroll overscroll-x-contain h-full flex items-center gap-1.5 sm:gap-2 will-change-transform"
            >
              <span
                style={{
                  transform: "scale(calc(1 - var(--sp, 0) * 0.08))",
                }}
                className="hidden lg:inline-block text-xs font-extrabold uppercase tracking-wider text-slate-400 mr-1.5 select-none shrink-0 origin-left will-change-transform"
              >
                Jump To:
              </span>

              {tabs.map((tab) => {
                const isQuote = tab.icon === "quote";
                const isSafety = tab.icon === "safety";
                const isActive = activeId === tab.id;

                if (isQuote) {
                  return (
                    <a
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[tab.id] = el;
                      }}
                      href={`#${tab.id}`}
                      onClick={(e) => handleTabClick(e, tab.id)}
                      style={pillTransformStyle}
                      className={`shrink-0 inline-flex items-center gap-2 px-3.5 sm:px-4.5 py-2 sm:py-2.5 rounded-xl text-[13px] sm:text-sm font-extrabold border origin-center transition-colors duration-200 whitespace-nowrap cursor-pointer select-none will-change-transform ${
                        isActive
                          ? "bg-[#0B2545] text-white border-[#0B2545] shadow-sm"
                          : "bg-white hover:bg-slate-50 text-[#0B2545] border-slate-300 hover:border-[#0B2545] shadow-2xs"
                      }`}
                    >
                      {renderIcon(tab.icon, isActive)}
                      <span>{tab.label}</span>
                    </a>
                  );
                }

                if (isSafety) {
                  return (
                    <a
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[tab.id] = el;
                      }}
                      href={`#${tab.id}`}
                      onClick={(e) => handleTabClick(e, tab.id)}
                      style={pillTransformStyle}
                      className={`fga-safety-tab-glow shrink-0 inline-flex items-center gap-2 px-3.5 sm:px-4.5 py-2 sm:py-2.5 rounded-xl text-[13px] sm:text-sm font-extrabold border origin-center transition-colors duration-200 whitespace-nowrap cursor-pointer select-none will-change-transform ${
                        isActive
                          ? "bg-gradient-to-r from-[#0B2545] via-[#0E3A5A] to-[#0F766E] text-white border-teal-500 shadow-sm ring-2 ring-teal-500/25"
                          : "bg-teal-50/75 hover:bg-teal-100/75 text-[#0B2545] border-teal-300/90 hover:border-[#0F766E] shadow-2xs"
                      }`}
                    >
                      {renderIcon(tab.icon, isActive)}
                      <span>{tab.label}</span>
                    </a>
                  );
                }

                return (
                  <a
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    href={`#${tab.id}`}
                    onClick={(e) => handleTabClick(e, tab.id)}
                    style={pillTransformStyle}
                    className={`shrink-0 inline-flex items-center gap-2 px-3.5 sm:px-4.5 py-2 sm:py-2.5 rounded-xl text-[13px] sm:text-sm font-extrabold border origin-center transition-colors duration-200 whitespace-nowrap cursor-pointer select-none will-change-transform ${
                      isActive
                        ? "bg-gradient-to-r from-[#0B2545] via-[#0E3A5A] to-[#0F766E] text-white border-teal-600 shadow-sm ring-2 ring-teal-500/20"
                        : "bg-slate-100/90 hover:bg-teal-50/80 text-slate-800 hover:text-[#0B2545] border-slate-200/90 hover:border-teal-300"
                    }`}
                  >
                    {renderIcon(tab.icon, isActive)}
                    <span>{tab.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};
