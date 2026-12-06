"use client";

import { useEffect } from "react";
import { product } from "@/config/product";
import { trackPixel } from "@/lib/metaPixel";

/**
 * Sends one Meta Pixel ViewContent event per page view, when the visitor
 * scrolls to the pricing section (#pricing). Renders nothing.
 */
export function ViewContentTracker({ targetId = "pricing" }: { targetId?: string }) {
  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target || !("IntersectionObserver" in window)) return;

    let sent = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (sent || !entries.some((e) => e.isIntersecting)) return;
        sent = true;
        observer.disconnect();
        trackPixel("ViewContent", {
          content_name: product.name,
          content_type: "product",
          value: product.price,
          currency: product.currency,
        });
      },
      { threshold: 0.25 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  return null;
}
