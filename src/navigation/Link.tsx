import React from "react";
import {
  triggerAppNavigation,
  getNavigationSignalCount,
} from "./useRouter";
import {
  triggerHaptic,
  BUTTON_VISUAL_FEEDBACK_CLASSES,
  CARD_VISUAL_FEEDBACK_CLASSES,
} from "../utils/haptics";
import { preloadRoutePath } from "./routePreloader";

export interface LinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  onNavigate?: (path: string) => void;
  feedbackVariant?: "button" | "card" | "auto";
  children: React.ReactNode;
}

/**
 * SEO-friendly `<Link>` component compatible with `next/link`.
 * Renders an authentic `<a href={href}>` tag for search engine crawlers while
 * performing instant client-side navigation via `router.push(href)` on left-click,
 * complete with hover/touchstart route preloading, haptic feedback, and smooth visual feedback.
 */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      href,
      onClick,
      onPointerEnter,
      onTouchStart,
      onFocus,
      onNavigate,
      target,
      className = "",
      feedbackVariant = "auto",
      children,
      ...rest
    },
    ref
  ) => {
    const handlePreload = () => {
      preloadRoutePath(href);
    };

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      triggerHaptic();

      // Allow middle-click, Cmd/Ctrl+click, Shift+click, Alt+click, or _blank to open normally
      if (
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        target === "_blank"
      ) {
        if (onClick) onClick(e);
        return;
      }

      // External links (http://, https://, mailto:, tel:) use native browser behavior
      if (/^(?:https?:|mailto:|tel:)/i.test(href)) {
        if (onClick) onClick(e);
        return;
      }

      const signalBefore = getNavigationSignalCount();
      const urlBefore =
        typeof window !== "undefined"
          ? `${window.location.pathname}${window.location.search}${window.location.hash}`
          : "";

      if (onClick) {
        onClick(e);
      }

      e.preventDefault();

      const signalAfter = getNavigationSignalCount();
      const urlAfter =
        typeof window !== "undefined"
          ? `${window.location.pathname}${window.location.search}${window.location.hash}`
          : "";

      // If the custom onClick handler already performed navigation, do not push a duplicate history entry
      if (signalAfter !== signalBefore || urlAfter !== urlBefore) {
        return;
      }

      triggerAppNavigation(href, onNavigate);
    };

    const isCardLike =
      feedbackVariant === "card" ||
      (feedbackVariant === "auto" &&
        /\b(rounded-2xl|flex-col|group\s+bg-white|p-3\.5|p-4|p-5)\b/.test(
          className
        ));

    const visualFeedbackClass = isCardLike
      ? CARD_VISUAL_FEEDBACK_CLASSES
      : BUTTON_VISUAL_FEEDBACK_CLASSES;

    const focusVisibleClass =
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-1";

    return (
      <a
        ref={ref}
        href={href}
        target={target}
        onPointerEnter={(e) => {
          handlePreload();
          onPointerEnter?.(e);
        }}
        onTouchStart={(e) => {
          handlePreload();
          onTouchStart?.(e);
        }}
        onFocus={(e) => {
          handlePreload();
          onFocus?.(e);
        }}
        onClick={handleClick}
        className={`${visualFeedbackClass} ${focusVisibleClass} ${className}`.trim()}
        {...rest}
      >
        {children}
      </a>
    );
  }
);

Link.displayName = "Link";

export default Link;

