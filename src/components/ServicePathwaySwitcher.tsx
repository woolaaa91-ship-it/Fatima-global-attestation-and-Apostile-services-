import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { preloadRoutePath } from "../navigation/routePreloader";
import {
  BookOpen,
  Briefcase,
  Building2,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileBadge,
  FileCheck2,
  FileText,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Languages,
  ScrollText,
  ShieldCheck,
  Stamp,
  Stethoscope,
  Users,
} from "lucide-react";

export interface DedicatedServiceOption {
  label: string;
  shortLabel: string;
  slug: string;
  iconKey:
    | "apostille"
    | "degree"
    | "personal"
    | "hrd"
    | "single-status"
    | "poa"
    | "death"
    | "experience-medical"
    | "safety"
    | "commercial"
    | "embassy"
    | "translation"
    | "notary"
    | "esanad"
    | "saudi-claim"
    | "mofa"
    | "uae"
    | "saudi"
    | "visa";
  aliases?: string[];
}

export const CORE_DEDICATED_SERVICES: DedicatedServiceOption[] = [
  {
    label: "Apostille Services in India (MEA Hague Sticker)",
    shortLabel: "MEA Apostille",
    slug: "/services/apostille",
    iconKey: "apostille",
    aliases: ["/apostille-services-india", "/sdm-apostille", "/apostille-only"],
  },
  {
    label: "Degree Certificate Apostille (HRD, SDM & e-Sanad)",
    shortLabel: "Degree Apostille",
    slug: "/services/degree-certificate-apostille",
    iconKey: "degree",
    aliases: ["/educational-document-attestation"],
  },
  {
    label: "Personal Document Attestation (Birth, Marriage, PCC, NOC)",
    shortLabel: "Personal Documents",
    slug: "/personal-document-attestation",
    iconKey: "personal",
    aliases: [
      "/services/personal-document-attestation",
      "/sdm-apostille-services",
    ],
  },
  {
    label: "Document Safety & 100% Safe Originals Protocol",
    shortLabel: "Document Safety",
    slug: "/document-safety",
    iconKey: "safety",
    aliases: ["/services/document-safety"],
  },
  {
    label: "Safe Lamination Removal for Degree & Certificate Attestation",
    shortLabel: "Lamination Removal",
    slug: "/guides/remove-lamination",
    iconKey: "safety",
    aliases: [
      "/remove-lamination-from-degree",
      "/lamination-removal-attestation",
    ],
  },
  {
    label: "Commercial Document & Chamber of Commerce Attestation",
    shortLabel: "Commercial Attestation",
    slug: "/services/commercial-document-attestation",
    iconKey: "commercial",
    aliases: [
      "/commercial-document-attestation",
      "/chamber-of-commerce-apostille",
      "/chamber-of-commerce-mea-attestation",
    ],
  },
  {
    label: "Embassy Legalization Services (Non-Hague Countries)",
    shortLabel: "Embassy Legalization",
    slug: "/services/embassy-legalization",
    iconKey: "embassy",
    aliases: [
      "/embassy-legalisation-india",
      "/embassy-legalization-services",
      "/sdm-mea-attestation",
    ],
  },
  {
    label: "Certified Document & Language Translation (27 Languages)",
    shortLabel: "Document Translation",
    slug: "/services/document-translation",
    iconKey: "translation",
    aliases: [
      "/document-translation-services",
      "/services/language-translation",
      "/language-translation-services",
    ],
  },
  {
    label: "Notary Public & Affidavit Attestation",
    shortLabel: "Notary Public",
    slug: "/services/notary-public",
    iconKey: "notary",
    aliases: ["/notary-attestation-india", "/notary-public-attestation"],
  },
  {
    label: "e-Sanad Portal Guide & Verification",
    shortLabel: "e-Sanad Guide",
    slug: "/guides/e-sanad",
    iconKey: "esanad",
    aliases: [
      "/e-sanad-guide",
      "/e-sanad-status",
      "/e-sanad-paper-documents",
    ],
  },
  {
    label: "Saudi Arabia Death Claim & Legal Heir Assistance",
    shortLabel: "Saudi Death Claim",
    slug: "/services/saudi-arabia-death-claim",
    iconKey: "saudi-claim",
    aliases: [
      "/services/saudi-death-claim",
      "/saudi-arabia-death-claim-assistance",
      "/saudi-death-claim-assistance",
      "/saudi-death-compensation-documents",
    ],
  },
  {
    label: "MOFA Attestation Services (UAE, Saudi, Qatar, Kuwait)",
    shortLabel: "MOFA Attestation",
    slug: "/services/mofa-attestation",
    iconKey: "mofa",
    aliases: [
      "/mofa-attestation",
      "/mofa-attestation-services",
      "/gulf-mofa-attestation",
    ],
  },
  {
    label: "UAE Embassy & MOFA Attestation",
    shortLabel: "UAE Attestation",
    slug: "/countries/uae-mofa-attestation",
    iconKey: "uae",
    aliases: ["/uae-attestation-services"],
  },
  {
    label: "Saudi Arabia Embassy & Cultural Attestation",
    shortLabel: "Saudi Attestation",
    slug: "/countries/saudi-arabia-attestation",
    iconKey: "saudi",
    aliases: ["/saudi-arabia-attestation"],
  },
  {
    label: "State HRD & Home Department (GAD) Attestation",
    shortLabel: "State HRD / Home Dept",
    slug: "/services/state-hrd-home-department-attestation",
    iconKey: "hrd",
    aliases: [
      "/state-hrd-attestation",
      "/home-department-attestation",
      "/gad-attestation-india",
    ],
  },
  {
    label: "Single Status / Bachelorhood Certificate Apostille",
    shortLabel: "Single Status",
    slug: "/services/single-status-certificate-apostille",
    iconKey: "single-status",
    aliases: [
      "/single-status-certificate-apostille",
      "/bachelorhood-certificate-apostille",
      "/unmarried-certificate-apostille",
    ],
  },
  {
    label: "Power of Attorney (POA) & Affidavit Apostille",
    shortLabel: "Power of Attorney",
    slug: "/services/power-of-attorney-apostille",
    iconKey: "poa",
    aliases: [
      "/power-of-attorney-apostille",
      "/poa-attestation-india",
      "/affidavit-noc-apostille",
    ],
  },
  {
    label: "Death Certificate Apostille & Attestation",
    shortLabel: "Death Certificate",
    slug: "/services/death-certificate-apostille",
    iconKey: "death",
    aliases: [
      "/death-certificate-apostille",
      "/death-certificate-attestation-india",
    ],
  },
  {
    label: "Experience Letter & Medical Certificate Apostille",
    shortLabel: "Experience & Medical",
    slug: "/services/experience-medical-certificate-apostille",
    iconKey: "experience-medical",
    aliases: [
      "/experience-certificate-attestation",
      "/medical-certificate-apostille",
    ],
  },
  {
    label: "Country-Wise Visa Checklists (100 Countries)",
    shortLabel: "Visa Checklists",
    slug: "/visa-checklist",
    iconKey: "visa",
    aliases: ["/visa-checklists"],
  },
];

function renderServiceOptionIcon(
  iconKey: DedicatedServiceOption["iconKey"],
  isSelected: boolean
) {
  const iconClass = `w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-colors duration-200 ${
    isSelected
      ? "text-[#0F766E]"
      : "text-slate-500 group-hover:text-[#0A192F]"
  }`;

  switch (iconKey) {
    case "apostille":
      return <FileCheck2 className={iconClass} />;
    case "degree":
      return <GraduationCap className={iconClass} />;
    case "personal":
      return <Users className={iconClass} />;
    case "hrd":
      return <Building2 className={iconClass} />;
    case "single-status":
      return <FileText className={iconClass} />;
    case "poa":
      return <ScrollText className={iconClass} />;
    case "death":
      return <HeartHandshake className={iconClass} />;
    case "experience-medical":
      return <Stethoscope className={iconClass} />;
    case "safety":
      return <ShieldCheck className={iconClass} />;
    case "commercial":
      return <Briefcase className={iconClass} />;
    case "embassy":
      return <Landmark className={iconClass} />;
    case "translation":
      return <Languages className={iconClass} />;
    case "notary":
      return <Stamp className={iconClass} />;
    case "esanad":
      return <BookOpen className={iconClass} />;
    case "saudi-claim":
      return <HeartHandshake className={iconClass} />;
    case "mofa":
    case "uae":
      return <Globe2 className={iconClass} />;
    case "saudi":
      return <ShieldCheck className={iconClass} />;
    case "visa":
      return <FileBadge className={iconClass} />;
  }
}

interface ServicePathwaySwitcherProps {
  currentPath: string;
  onNavigate?: (path: string) => void;
  variant?: "dark" | "light";
  embedded?: boolean;
}

export const ServicePathwaySwitcher: React.FC<ServicePathwaySwitcherProps> = ({
  currentPath,
  onNavigate,
  embedded = false,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const totalServicesCount = CORE_DEDICATED_SERVICES.length;

  // 3-cycle track gives generous runway on both left and right for endless silky sliding
  const LOOPED_DEDICATED_SERVICES = [
    ...CORE_DEDICATED_SERVICES,
    ...CORE_DEDICATED_SERVICES,
    ...CORE_DEDICATED_SERVICES,
  ];

  const isOptionActive = useCallback(
    (item: DedicatedServiceOption) => {
      if (currentPath === item.slug) return true;
      if (item.aliases && item.aliases.includes(currentPath)) return true;
      if (
        item.slug === "/visa-checklist" &&
        currentPath.startsWith("/visa-checklist/")
      ) {
        return true;
      }
      return false;
    },
    [currentPath]
  );

  const matchedServiceIdx = CORE_DEDICATED_SERVICES.findIndex((item) =>
    isOptionActive(item)
  );
  const initialActiveIdx = matchedServiceIdx >= 0 ? matchedServiceIdx : 0;

  const virtualIndexRef = useRef<number>(totalServicesCount + initialActiveIdx);
  const targetVirtualIndexRef = useRef<number>(
    totalServicesCount + initialActiveIdx
  );
  const exactScrollLeftRef = useRef<number>(0);
  const isPausedByUserRef = useRef<boolean>(false);
  const isTouchingRef = useRef<boolean>(false);
  const isTouchGesturePendingRef = useRef<boolean>(false);
  const isUserHorizontalScrollRef = useRef<boolean>(false);
  const touchStartXRef = useRef<number>(0);
  const touchStartYRef = useRef<number>(0);
  const lastTouchTimestampRef = useRef<number>(0);
  const isProgrammaticScrollRef = useRef<boolean>(false);
  const programmaticScrollTimeoutRef = useRef<ReturnType<
    typeof setTimeout
  > | null>(null);
  const touchPendingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  const scrollIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const hasInitializedRef = useRef<boolean>(false);

  // Desktop mouse click-and-drag state (100% free normal glide)
  const isDraggingRef = useRef<boolean>(false);
  const didDragRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartScrollLeftRef = useRef<number>(0);

  // Active service sitting in the left-most anchor slot (exact position of Document Translation in screenshot)
  const [activeSlotIndex, setActiveSlotIndex] =
    useState<number>(initialActiveIdx);

  // Compute scrollLeft that aligns a pill neatly into the left-most anchor slot (px-1 = 4px offset)
  const getLeftAlignedScrollLeft = useCallback(
    (container: HTMLDivElement, targetPill: HTMLAnchorElement): number => {
      const maxScrollLeft = Math.max(
        0,
        container.scrollWidth - container.clientWidth
      );
      const idealLeft = Math.max(0, targetPill.offsetLeft - 4);
      return Math.min(idealLeft, maxScrollLeft);
    },
    []
  );

  // Find which pill is currently occupying the left-most anchor slot
  const findLeftAnchorVirtualIndex = useCallback((): number => {
    const container = scrollContainerRef.current;
    if (!container) return virtualIndexRef.current;

    // A pill becomes the active left-slot service once it glides into the front left focal zone
    const leftFocalX = container.scrollLeft + 44;
    let closestVirtualIdx = virtualIndexRef.current;
    let minDistance = Number.POSITIVE_INFINITY;

    pillRefs.current.forEach((el, idx) => {
      if (!el) return;
      const pillStart = el.offsetLeft;
      const dist = Math.abs(pillStart - leftFocalX);
      if (dist < minDistance) {
        minDistance = dist;
        closestVirtualIdx = idx;
      }
    });

    return closestVirtualIdx;
  }, []);

  // Measure the exact pixel width of one full service cycle (Cycle 0 -> Cycle 1)
  const getOneCycleWidth = useCallback((): number => {
    const first = pillRefs.current[0];
    const second = pillRefs.current[totalServicesCount];
    if (!first || !second) return 0;
    return second.offsetLeft - first.offsetLeft;
  }, [totalServicesCount]);

  /**
   * Aligns a pill cleanly into the left anchor slot (used on initial mount, route change,
   * clicking a service, or stepping via < / > buttons).
   */
  const alignPillToLeftSlot = useCallback(
    (targetVirtualIdx: number, behavior: ScrollBehavior = "smooth") => {
      const container = scrollContainerRef.current;
      const targetPill = pillRefs.current[targetVirtualIdx];
      if (!container || !targetPill) return;

      const clampedLeft = getLeftAlignedScrollLeft(container, targetPill);
      const logicalIdx =
        ((targetVirtualIdx % totalServicesCount) + totalServicesCount) %
        totalServicesCount;

      targetVirtualIndexRef.current = targetVirtualIdx;
      setActiveSlotIndex(logicalIdx);

      if (behavior === "instant") {
        virtualIndexRef.current = targetVirtualIdx;
        exactScrollLeftRef.current = clampedLeft;
      }

      isProgrammaticScrollRef.current = true;
      if (programmaticScrollTimeoutRef.current) {
        clearTimeout(programmaticScrollTimeoutRef.current);
      }

      container.scrollTo({
        left: clampedLeft,
        behavior,
      });

      const settleMs = behavior === "instant" ? 40 : 440;
      programmaticScrollTimeoutRef.current = setTimeout(() => {
        const middleVirtualIdx = totalServicesCount + logicalIdx;
        let finalScrollLeft = clampedLeft;
        if (targetVirtualIdx !== middleVirtualIdx) {
          const middlePill = pillRefs.current[middleVirtualIdx];
          if (middlePill && scrollContainerRef.current) {
            finalScrollLeft = getLeftAlignedScrollLeft(
              scrollContainerRef.current,
              middlePill
            );
            scrollContainerRef.current.scrollTo({
              left: finalScrollLeft,
              behavior: "instant" as ScrollBehavior,
            });
          }
        }
        virtualIndexRef.current = middleVirtualIdx;
        targetVirtualIndexRef.current = middleVirtualIdx;
        exactScrollLeftRef.current =
          scrollContainerRef.current?.scrollLeft ?? finalScrollLeft;
        isProgrammaticScrollRef.current = false;
      }, settleMs);
    },
    [getLeftAlignedScrollLeft, totalServicesCount]
  );

  // Align the current route's service neatly into the left anchor slot on mount & route changes
  useEffect(() => {
    const matchedIdx = CORE_DEDICATED_SERVICES.findIndex((item) =>
      isOptionActive(item)
    );
    const targetLogicalIdx = matchedIdx >= 0 ? matchedIdx : 0;
    const middleVirtualIdx = totalServicesCount + targetLogicalIdx;

    const behavior: ScrollBehavior = hasInitializedRef.current
      ? "smooth"
      : ("instant" as ScrollBehavior);

    const frameId = requestAnimationFrame(() => {
      alignPillToLeftSlot(middleVirtualIdx, behavior);
      hasInitializedRef.current = true;
    });

    return () => cancelAnimationFrame(frameId);
  }, [currentPath, isOptionActive, alignPillToLeftSlot, totalServicesCount]);

  // Brief calm pause right after route change so user clearly sees the active service, then start smooth gentle glide
  useEffect(() => {
    isPausedByUserRef.current = true;
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      const container = scrollContainerRef.current;
      if (container) {
        exactScrollLeftRef.current = container.scrollLeft;
      }
      isPausedByUserRef.current = false;
    }, 1800);

    return () => {
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, [currentPath]);

  // Continuous, calm, silky 60fps gentle auto-glide ("aaram aaram se") when user is not interacting.
  // Automatically syncs from exact current scroll position upon resume so there is ZERO jump.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (totalServicesCount <= 1) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId: number | null = null;
    let lastTimestamp: number | null = null;
    // Calm, executive, comfortably readable glide speed ("aaram aaram se")
    const SPEED_PX_PER_SEC = prefersReducedMotion ? 16 : 26;

    const tick = (timestamp: number) => {
      if (lastTimestamp === null) {
        lastTimestamp = timestamp;
      }
      const deltaSec = Math.min((timestamp - lastTimestamp) / 1000, 0.08);
      lastTimestamp = timestamp;

      const container = scrollContainerRef.current;
      if (
        container &&
        !document.hidden &&
        !isPausedByUserRef.current &&
        !isDraggingRef.current &&
        !isTouchGesturePendingRef.current &&
        !isUserHorizontalScrollRef.current &&
        !isProgrammaticScrollRef.current
      ) {
        // Keep sub-pixel accumulator aligned if external scroll moved it
        if (Math.abs(container.scrollLeft - exactScrollLeftRef.current) > 2) {
          exactScrollLeftRef.current = container.scrollLeft;
        }

        exactScrollLeftRef.current += SPEED_PX_PER_SEC * deltaSec;

        const oneCycleWidth = getOneCycleWidth();
        if (oneCycleWidth > 0 && exactScrollLeftRef.current >= oneCycleWidth * 2) {
          exactScrollLeftRef.current -= oneCycleWidth;
        }

        container.scrollLeft = exactScrollLeftRef.current;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (programmaticScrollTimeoutRef.current) {
        clearTimeout(programmaticScrollTimeoutRef.current);
      }
      if (touchPendingTimerRef.current) {
        clearTimeout(touchPendingTimerRef.current);
      }
      if (scrollIdleTimerRef.current) {
        clearTimeout(scrollIdleTimerRef.current);
      }
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, [getOneCycleWidth, totalServicesCount]);

  const pauseAutoScrollImmediately = useCallback(() => {
    isPausedByUserRef.current = true;
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  // Resume smooth slow auto-glide shortly after manual swipe/momentum settles
  const scheduleHorizontalScrollIdleResume = useCallback((idleDelayMs = 260) => {
    if (scrollIdleTimerRef.current) {
      clearTimeout(scrollIdleTimerRef.current);
    }
    scrollIdleTimerRef.current = setTimeout(() => {
      scrollIdleTimerRef.current = null;
      if (isTouchingRef.current) return;
      const container = scrollContainerRef.current;
      if (container) {
        exactScrollLeftRef.current = container.scrollLeft;
      }
      isUserHorizontalScrollRef.current = false;
      isPausedByUserRef.current = false;
    }, idleDelayMs);
  }, []);

  // Gracefully resume smooth slow auto-glide after explicit arrow step or desktop drag
  const scheduleAutoScrollResume = useCallback((idleDelayMs = 700) => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      const container = scrollContainerRef.current;
      if (container) {
        exactScrollLeftRef.current = container.scrollLeft;
      }
      isUserHorizontalScrollRef.current = false;
      isPausedByUserRef.current = false;
    }, idleDelayMs);
  }, []);

  // Manual step left (-1) or right (+1) via < and > arrow buttons (aligns straight to left slot)
  const handleManualStep = (delta: -1 | 1) => {
    pauseAutoScrollImmediately();

    const baseVirtual = isProgrammaticScrollRef.current
      ? targetVirtualIndexRef.current
      : findLeftAnchorVirtualIndex();
    let targetVirtual = baseVirtual + delta;
    if (targetVirtual < 1 || targetVirtual > totalServicesCount * 3 - 2) {
      const currentLogical =
        ((baseVirtual % totalServicesCount) + totalServicesCount) %
        totalServicesCount;
      targetVirtual = totalServicesCount + currentLogical + delta;
    }
    alignPillToLeftSlot(targetVirtual, "smooth");
    scheduleAutoScrollResume(4200);
  };

  /**
   * Free natural scroll observer:
   * - Highlights whichever service smoothly glides into the left-most anchor slot.
   * - NEVER snaps back or interrupts user's manual swipe/drag momentum.
   * - Silently wraps scrollLeft ONLY near extreme far edges for infinite bidirectional scrolling.
   */
  const handleContainerScroll = () => {
    const containerNow = scrollContainerRef.current;
    if (
      containerNow &&
      !isProgrammaticScrollRef.current &&
      (isUserHorizontalScrollRef.current ||
        (isTouchingRef.current &&
          Math.abs(containerNow.scrollLeft - exactScrollLeftRef.current) > 3))
    ) {
      isUserHorizontalScrollRef.current = true;
      exactScrollLeftRef.current = containerNow.scrollLeft;
      if (!isTouchingRef.current) {
        scheduleHorizontalScrollIdleResume(260);
      }
    }

    if (scrollRafRef.current !== null) return;

    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const container = scrollContainerRef.current;
      if (!container) return;

      if (!isProgrammaticScrollRef.current) {
        const oneCycleWidth = getOneCycleWidth();
        const maxScrollLeft = container.scrollWidth - container.clientWidth;
        if (oneCycleWidth > 0) {
          if (container.scrollLeft < 80) {
            container.scrollLeft += oneCycleWidth;
            exactScrollLeftRef.current = container.scrollLeft;
          } else if (container.scrollLeft > maxScrollLeft - 80) {
            container.scrollLeft -= oneCycleWidth;
            exactScrollLeftRef.current = container.scrollLeft;
          }
        }
      }

      const leftVirtualIdx = findLeftAnchorVirtualIndex();
      const logicalIdx =
        ((leftVirtualIdx % totalServicesCount) + totalServicesCount) %
        totalServicesCount;
      virtualIndexRef.current = leftVirtualIdx;
      setActiveSlotIndex((prev) => (prev === logicalIdx ? prev : logicalIdx));
    });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    if (container.scrollWidth <= container.clientWidth) return;

    if (Math.abs(e.deltaX) > 2 || e.shiftKey) {
      isUserHorizontalScrollRef.current = true;
      scheduleHorizontalScrollIdleResume(450);
    }
  };

  // Smooth desktop mouse click-and-drag (ignore synthetic mouse events from touch)
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if (
      isTouchingRef.current ||
      Date.now() - lastTouchTimestampRef.current < 500
    ) {
      return;
    }
    const container = scrollContainerRef.current;
    if (!container) return;
    isProgrammaticScrollRef.current = false;
    if (programmaticScrollTimeoutRef.current) {
      clearTimeout(programmaticScrollTimeoutRef.current);
    }
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.pageX - container.offsetLeft;
    dragStartScrollLeftRef.current = container.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const container = scrollContainerRef.current;
    if (!container) return;

    const x = e.pageX - container.offsetLeft;
    const walk = x - dragStartXRef.current;
    if (Math.abs(walk) > 5) {
      didDragRef.current = true;
      pauseAutoScrollImmediately();
      e.preventDefault();
      container.scrollLeft = dragStartScrollLeftRef.current - walk;
      exactScrollLeftRef.current = container.scrollLeft;
    }
  };

  const handleMouseUpOrLeave = () => {
    const wasDragging = isDraggingRef.current && didDragRef.current;
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      setTimeout(() => {
        didDragRef.current = false;
      }, 60);
    }
    if (wasDragging) {
      scheduleAutoScrollResume(700);
    }
  };

  // Preload adjacent visible service pills (±2) quietly so switching services is instant (0ms skeleton)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    const baseIdx = ((activeSlotIndex % totalServicesCount) + totalServicesCount) % totalServicesCount;
    const offsets = [0, 1, 2, -1];
    const timers: number[] = [];

    offsets.forEach((offset, idx) => {
      const targetIdx = (baseIdx + offset + totalServicesCount) % totalServicesCount;
      const slug = CORE_DEDICATED_SERVICES[targetIdx]?.slug;
      if (!slug) return;
      timers.push(
        window.setTimeout(() => {
          preloadRoutePath(slug);
        }, idx * 140)
      );
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [activeSlotIndex, totalServicesCount]);

  return (
    <div
      className={
        embedded
          ? "rounded-2xl bg-slate-50/95 border border-slate-200/90 px-3 sm:px-4 py-2.5 sm:py-3 mb-5 sm:mb-6 shadow-2xs overflow-hidden"
          : "bg-white border-b border-slate-200/90 shadow-[0_2px_10px_-3px_rgba(15,23,42,0.06)]"
      }
    >
      <div
        className={
          embedded
            ? "w-full"
            : "max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-2.5"
        }
      >
        <nav
          aria-label="Explore attestation and apostille services"
          className="flex flex-col xl:flex-row xl:items-center gap-2 xl:gap-3 min-w-0"
        >
          {/* Header Badge + Mobile/Tablet Step Controls (<  1/20  >) */}
          <div className="flex items-center justify-between xl:justify-start gap-2 min-w-0 shrink-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#0A192F] text-white shrink-0 select-none shadow-2xs">
              <Compass className="w-3.5 h-3.5 text-[#F3C969] shrink-0" />
              <span className="text-[10.5px] sm:text-xs font-extrabold uppercase tracking-wide sm:tracking-wider whitespace-nowrap">
                Explore Our Services:
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 xl:hidden shrink-0">
              <span className="text-[11px] font-bold text-slate-500 tabular-nums px-0.5 select-none">
                {(activeSlotIndex % totalServicesCount) + 1}/
                {totalServicesCount}
              </span>
              <button
                type="button"
                onClick={() => handleManualStep(-1)}
                aria-label="Slide services left"
                title="Previous service"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border bg-white hover:bg-teal-50 text-[#0A192F] hover:text-[#0F766E] border-slate-200 hover:border-teal-300 shadow-2xs flex items-center justify-center shrink-0 transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
              >
                <ChevronLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>
              <button
                type="button"
                onClick={() => handleManualStep(1)}
                aria-label="Slide services right"
                title="Next service"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border bg-white hover:bg-teal-50 text-[#0A192F] hover:text-[#0F766E] border-slate-200 hover:border-teal-300 shadow-2xs flex items-center justify-center shrink-0 transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
              >
                <ChevronRight className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>
            </div>
          </div>

          {/* Wide Desktop Left Step Button (<) */}
          <button
            type="button"
            onClick={() => handleManualStep(-1)}
            aria-label="Slide services left"
            title="Previous service"
            className="hidden xl:flex w-8 h-8 rounded-xl border bg-white hover:bg-teal-50 text-[#0A192F] hover:text-[#0F766E] border-slate-200 hover:border-teal-300 shadow-2xs items-center justify-center shrink-0 transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Smooth Continuous Auto-Glide & Free Natural Manual Sliding Track */}
          <div className="relative flex-1 w-full min-w-0">
            <div
              ref={scrollContainerRef}
              onScroll={handleContainerScroll}
              onWheel={handleWheel}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") {
                  handleMouseUpOrLeave();
                }
              }}
              onTouchStart={(e) => {
                const touch = e.touches[0];
                isTouchingRef.current = true;
                lastTouchTimestampRef.current = Date.now();
                touchStartXRef.current = touch ? touch.clientX : 0;
                touchStartYRef.current = touch ? touch.clientY : 0;
                isProgrammaticScrollRef.current = false;
                if (programmaticScrollTimeoutRef.current) {
                  clearTimeout(programmaticScrollTimeoutRef.current);
                }
                if (scrollIdleTimerRef.current) {
                  clearTimeout(scrollIdleTimerRef.current);
                  scrollIdleTimerRef.current = null;
                }
                // Brief 120ms yield lets browser initiate native horizontal swipe cleanly
                // without ever freezing on a tap or vertical page scroll
                isTouchGesturePendingRef.current = true;
                if (touchPendingTimerRef.current) {
                  clearTimeout(touchPendingTimerRef.current);
                }
                touchPendingTimerRef.current = setTimeout(() => {
                  isTouchGesturePendingRef.current = false;
                  touchPendingTimerRef.current = null;
                }, 120);
              }}
              onTouchMove={(e) => {
                const touch = e.touches[0];
                if (!touch) return;
                const dx = Math.abs(touch.clientX - touchStartXRef.current);
                const dy = Math.abs(touch.clientY - touchStartYRef.current);
                if (dx > 4 && dx >= dy) {
                  // Confirmed horizontal swipe: let native touch scroll & momentum run freely
                  isTouchGesturePendingRef.current = false;
                  if (touchPendingTimerRef.current) {
                    clearTimeout(touchPendingTimerRef.current);
                    touchPendingTimerRef.current = null;
                  }
                  isUserHorizontalScrollRef.current = true;
                } else if (dy > 6 && dy > dx) {
                  // Confirmed vertical page scroll: keep auto-glide running smoothly
                  isTouchGesturePendingRef.current = false;
                  if (touchPendingTimerRef.current) {
                    clearTimeout(touchPendingTimerRef.current);
                    touchPendingTimerRef.current = null;
                  }
                }
              }}
              onTouchEnd={() => {
                isTouchingRef.current = false;
                lastTouchTimestampRef.current = Date.now();
                isTouchGesturePendingRef.current = false;
                if (touchPendingTimerRef.current) {
                  clearTimeout(touchPendingTimerRef.current);
                  touchPendingTimerRef.current = null;
                }
                if (isUserHorizontalScrollRef.current) {
                  scheduleHorizontalScrollIdleResume(260);
                }
              }}
              onTouchCancel={() => {
                isTouchingRef.current = false;
                lastTouchTimestampRef.current = Date.now();
                isTouchGesturePendingRef.current = false;
                if (touchPendingTimerRef.current) {
                  clearTimeout(touchPendingTimerRef.current);
                  touchPendingTimerRef.current = null;
                }
                if (isUserHorizontalScrollRef.current) {
                  scheduleHorizontalScrollIdleResume(260);
                }
              }}
              className="fga-services-carousel flex items-center gap-2.5 py-1.5 px-1 min-w-0 cursor-grab active:cursor-grabbing"
            >
              {LOOPED_DEDICATED_SERVICES.map((item, idx) => {
                const cycle = Math.floor(idx / totalServicesCount);
                const isPrimaryCycle = cycle === 1;
                const logicalIdx = idx % totalServicesCount;
                const isCurrentRoute = isOptionActive(item);
                const isLeftSlotActive =
                  logicalIdx === activeSlotIndex % totalServicesCount;

                return (
                  <Link
                    key={`${item.slug}-c${cycle}`}
                    ref={(el) => {
                      pillRefs.current[idx] = el;
                    }}
                    href={item.slug}
                    draggable={false}
                    tabIndex={isPrimaryCycle ? undefined : -1}
                    aria-hidden={isPrimaryCycle ? undefined : true}
                    onClick={(e) => {
                      if (didDragRef.current) {
                        e.preventDefault();
                        return;
                      }
                      alignPillToLeftSlot(idx, "smooth");
                      scheduleAutoScrollResume(900);
                      onNavigate?.(item.slug);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
                        e.preventDefault();
                        alignPillToLeftSlot(idx, "smooth");
                        scheduleAutoScrollResume(900);
                        if (onNavigate) {
                          onNavigate(item.slug);
                        } else {
                          window.location.href = item.slug;
                        }
                      }
                    }}
                    aria-current={
                      isCurrentRoute && isPrimaryCycle ? "page" : undefined
                    }
                    className={`group inline-flex items-center min-h-[44px] gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs sm:text-[12.5px] font-bold whitespace-nowrap transition-colors duration-300 ease-out shrink-0 cursor-pointer select-none border focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1 ${
                      isLeftSlotActive
                        ? "bg-teal-50 text-[#0A192F] border-[#0F766E] shadow-xs ring-1 ring-teal-500/25"
                        : "bg-white hover:bg-slate-50 text-slate-700 hover:text-[#0A192F] border-slate-200/90 hover:border-slate-300"
                    }`}
                  >
                    {renderServiceOptionIcon(item.iconKey, isLeftSlotActive)}
                    <span>{item.shortLabel}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Wide Desktop Right Step Button (>) */}
          <button
            type="button"
            onClick={() => handleManualStep(1)}
            aria-label="Slide services right"
            title="Next service"
            className="hidden xl:flex w-8 h-8 rounded-xl border bg-white hover:bg-teal-50 text-[#0A192F] hover:text-[#0F766E] border-slate-200 hover:border-teal-300 shadow-2xs items-center justify-center shrink-0 transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </nav>
      </div>
    </div>
  );
};
