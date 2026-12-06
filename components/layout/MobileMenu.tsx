"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site";
import { formatPrice } from "@/config/product";
import { CheckoutButton } from "@/components/ui/CheckoutButton";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={toggleRef}
        type="button"
        className="-mr-2 grid size-11 place-items-center rounded-full text-fg hover:bg-white/[0.06]"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
      </button>

      {open && (
        <>
          <div
            aria-hidden
            className="fixed inset-x-0 bottom-0 top-14 z-40 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div
            ref={panelRef}
            id="mobile-menu"
            className="fixed inset-x-0 top-14 z-50 max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-line bg-ink-2/98 px-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] pt-2 shadow-2xl"
          >
            <nav aria-label="Mobile">
              <ul className="divide-y divide-line">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-13 items-center text-lg font-medium text-fg"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <CheckoutButton
              location="mobile_menu"
              size="lg"
              className="mt-4 w-full"
              onNavigate={() => setOpen(false)}
            >
              Get the Bundle · {formatPrice()}
            </CheckoutButton>
          </div>
        </>
      )}
    </div>
  );
}
