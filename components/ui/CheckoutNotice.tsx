"use client";

import { useEffect, useRef, useState } from "react";
import { Clock3, X } from "lucide-react";
import { product } from "@/config/product";
import { CHECKOUT_UNAVAILABLE_EVENT } from "@/lib/checkout";

/** Small toast shown when a purchase CTA is clicked before the checkout link is configured. */
export function CheckoutNotice() {
  const [open, setOpen] = useState(false);
  const [tick, setTick] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const show = () => {
      setOpen(true);
      setTick((t) => t + 1);
    };
    window.addEventListener(CHECKOUT_UNAVAILABLE_EVENT, show);
    return () => window.removeEventListener(CHECKOUT_UNAVAILABLE_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 5000);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      if (timer.current) clearTimeout(timer.current);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, tick]);

  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-0 z-[70]">
      {open && (
        <div
          key={tick}
          className="pointer-events-auto fixed left-1/2 bottom-[calc(env(safe-area-inset-bottom)+6rem)] md:bottom-8 w-[min(calc(100vw-2rem),26rem)] -translate-x-1/2 animate-[toast-in_220ms_ease-out] rounded-2xl border border-line-2 bg-card-2/95 p-4 pr-12 shadow-[0_24px_60px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
              <Clock3 aria-hidden className="size-4" />
            </span>
            <div>
              <p className="font-semibold text-fg">{product.cta.unavailableMessage}</p>
              <p className="mt-0.5 text-sm text-muted">Please check back shortly to get the bundle.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-2 top-2 grid size-9 place-items-center rounded-full text-muted hover:bg-white/10 hover:text-fg"
            aria-label="Dismiss message"
          >
            <X aria-hidden className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
