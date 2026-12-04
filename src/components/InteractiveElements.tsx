import React from "react";
import {
  triggerHaptic,
  BUTTON_VISUAL_FEEDBACK_CLASSES,
  CARD_VISUAL_FEEDBACK_CLASSES,
} from "../utils/haptics";

export {
  triggerHaptic,
  BUTTON_VISUAL_FEEDBACK_CLASSES,
  CARD_VISUAL_FEEDBACK_CLASSES,
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  disableHaptic?: boolean;
}

/**
 * Reusable `<Button>` component with combined Tailwind visual feedback
 * (`active:opacity-70 active:scale-95 transition-all duration-150`) and 50ms haptic vibration on click only (never on scroll/touchStart).
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = "",
      onClick,
      disableHaptic = false,
      type = "button",
      children,
      ...rest
    },
    ref
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!disableHaptic) {
        triggerHaptic(50);
      }
      if (onClick) {
        onClick(e);
      }
    };

    return (
      <button
        ref={ref}
        type={type}
        onClick={handleClick}
        className={`${BUTTON_VISUAL_FEEDBACK_CLASSES} focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-1 ${className}`.trim()}
        {...rest}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  clickable?: boolean;
  disableHaptic?: boolean;
}

/**
 * Reusable `<Card>` component with combined Tailwind visual feedback
 * (`active:scale-[0.98] active:bg-gray-50 transition-all duration-150`), 50ms haptic vibration on click only,
 * and built-in keyboard accessibility (`role="button"`, `tabIndex={0}`, Enter/Space activation, focus-visible ring).
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className = "",
      onClick,
      onKeyDown,
      role,
      tabIndex,
      clickable = true,
      disableHaptic = false,
      children,
      ...rest
    },
    ref
  ) => {
    const isInteractive = Boolean(clickable && onClick);

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (clickable && !disableHaptic) {
        triggerHaptic(50);
      }
      if (onClick) {
        onClick(e);
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (onKeyDown) {
        onKeyDown(e);
      }
      if (
        isInteractive &&
        !e.defaultPrevented &&
        (e.key === "Enter" || e.key === " ")
      ) {
        e.preventDefault();
        if (!disableHaptic) {
          triggerHaptic(50);
        }
        onClick?.(e as unknown as React.MouseEvent<HTMLDivElement>);
      }
    };

    const feedbackClass = clickable ? CARD_VISUAL_FEEDBACK_CLASSES : "";
    const focusClass = isInteractive
      ? "focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
      : "";

    return (
      <div
        ref={ref}
        role={role ?? (isInteractive ? "button" : undefined)}
        tabIndex={tabIndex ?? (isInteractive ? 0 : undefined)}
        onClick={handleClick}
        onKeyDown={isInteractive || onKeyDown ? handleKeyDown : undefined}
        className={`${feedbackClass} ${focusClass} ${className}`.trim()}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
