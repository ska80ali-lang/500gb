"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { formatPrice, product } from "@/config/product";
import { CheckoutButton } from "./CheckoutButton";

/**
 * Mobile-only bar with the price and the purchase CTA. It appears after the
 * hero, hides while the pricing, FAQ, final CTA or footer are on screen (so it
 * never covers their controls), and can be dismissed.
 */
export function StickyMobileCTA() {
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const avoid = ["pricing", "faq", "get-started"]
      .map((id) => document.getElementById(id))
      .concat(document.querySelector("footer"))
      .filter((el): el is HTMLElement => Boolean(el));

    const heroObserver = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
    if (hero) heroObserver.observe(hero);

    const visible = new Set<Element>();
    const avoidObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setBlocked(visible.size > 0);
    });
    avoid.forEach((el) => avoidObserver.observe(el));

    return () => {
      heroObserver.disconnect();
      avoidObserver.disconnect();
    };
  }, []);

  const show = pastHero && !blocked && !dismissed;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] transition-[transform,opacity] duration-300 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"}`}
      inert={!show}
    >
      <div className="flex items-center gap-3 rounded-2xl border border-line-2 bg-card-2/90 p-2.5 pl-4 shadow-[0_20px_50px_-10px_rgb(0_0_0/0.9)] backdrop-blur-xl">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] text-muted">{product.stats.size.value} bundle</p>
          <p className="text-lg font-semibold leading-tight text-fg">{formatPrice()}</p>
        </div>
        <CheckoutButton location="sticky_mobile" size="md" showArrow={false}>
          {product.cta.primary}
        </CheckoutButton>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-white/10 hover:text-fg"
          aria-label="Hide purchase bar"
        >
          <X aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}
