import { product } from "@/config/product";

/**
 * Returns the validated external checkout URL, or null when it is missing or
 * invalid. Only absolute https:// links are accepted.
 */
export function getCheckoutUrl(): string | null {
  const raw = product.checkoutUrl.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/** Event fired when a buyer clicks a CTA while no checkout link is configured. */
export const CHECKOUT_UNAVAILABLE_EVENT = "checkout:unavailable";
