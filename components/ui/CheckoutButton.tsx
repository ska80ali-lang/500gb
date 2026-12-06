"use client";

import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { product } from "@/config/product";
import { CHECKOUT_UNAVAILABLE_EVENT, getCheckoutUrl } from "@/lib/checkout";
import { trackCtaClick } from "@/lib/analytics";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./Button";

type Props = {
  /** Where the button sits on the page, used for analytics click events. */
  location: string;
  children?: ReactNode;
  size?: ButtonSize;
  variant?: ButtonVariant;
  className?: string;
  showArrow?: boolean;
  onNavigate?: () => void;
};

/**
 * The ONLY purchase CTA on the site. Every purchase button renders this so all
 * of them share the same NEXT_PUBLIC_CHECKOUT_URL behaviour:
 * - URL set and valid → a normal link to the external checkout.
 * - URL empty/invalid → a button that shows "Purchase link will be available soon."
 */
export function CheckoutButton({
  location,
  children = product.cta.primary,
  size = "md",
  variant = "primary",
  className = "",
  showArrow = true,
  onNavigate,
}: Props) {
  const url = getCheckoutUrl();
  const classes = buttonClasses({ variant, size, className: `group ${className}` });
  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (url) {
    const newTab = product.checkoutOpensInNewTab;
    return (
      <a
        href={url}
        className={classes}
        target={newTab ? "_blank" : undefined}
        rel={newTab ? "noopener noreferrer" : "noopener"}
        onClick={() => {
          trackCtaClick(location);
          onNavigate?.();
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      onClick={() => {
        trackCtaClick(location);
        onNavigate?.();
        window.dispatchEvent(new CustomEvent(CHECKOUT_UNAVAILABLE_EVENT));
      }}
    >
      {content}
    </button>
  );
}
