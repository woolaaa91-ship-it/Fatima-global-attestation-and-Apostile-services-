import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ShieldCheck,
  Layers,
  Workflow,
  HelpCircle,
  FileText,
  Compass,
} from "lucide-react";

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

    const evaluateActiveSection = () => {
      rafId = null;
      if (isProgrammaticPageScrollRef.current) return;

      const scrollPosition = window.scrollY + 152;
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

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(evaluateActiveSection);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (horizontalCenterDebounceRef.current) {
        clearTimeout(horizontalCenterDebounceRef.current);
      }
      if (programmaticScrollTimeoutRef.current) {
        clearTimeout(programmaticScrollTimeoutRef.current);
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

      // Account for sticky Header (~64px) + sticky Tab Bar (~60px)
      const headerOffset = 126;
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

  return (
    <div className="sticky top-[52px] sm:top-[64px] md:top-[68px] z-30 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 relative">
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
          style={{ touchAction: "pan-x pan-y", overscrollBehaviorX: "contain" }}
          className="fga-horizontal-scroll overscroll-x-contain flex items-center gap-2 sm:gap-2.5 py-2.5 sm:py-3"
        >
          <span className="hidden lg:inline-block text-xs font-extrabold uppercase tracking-wider text-slate-400 mr-1.5 select-none shrink-0">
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
                  style={{ touchAction: "pan-x pan-y" }}
                  className={`shrink-0 inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-[13px] sm:text-sm font-extrabold border transition-colors duration-200 whitespace-nowrap cursor-pointer select-none ${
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
                  style={{ touchAction: "pan-x pan-y" }}
                  className={`fga-safety-tab-glow shrink-0 inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-[13px] sm:text-sm font-extrabold border transition-all duration-200 hover:-translate-y-[1px] active:scale-[0.985] whitespace-nowrap cursor-pointer select-none ${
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
                style={{ touchAction: "pan-x pan-y" }}
                className={`shrink-0 inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-[13px] sm:text-sm font-extrabold border transition-colors duration-200 whitespace-nowrap cursor-pointer select-none ${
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
  );
};
