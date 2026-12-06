import { Mail } from "lucide-react";
import { product } from "@/config/product";
import { site } from "@/config/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  const hasContact = Boolean(site.contact.email || site.contact.url);

  return (
    <footer className="border-t border-line bg-ink-2 pb-[env(safe-area-inset-bottom)]">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div className="col-span-2 max-w-sm md:col-span-1">
          <Logo />
          <p className="mt-4 text-[15px] leading-relaxed text-muted">{product.description}</p>
          {site.contact.email && (
            <p className="mt-4 text-[15px] text-muted">
              Support:{" "}
              <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
                <Mail aria-hidden className="size-4" />
                {site.contact.email}
              </a>
            </p>
          )}
          {site.social.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-[15px] text-muted hover:text-fg">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-fg">Explore</h2>
          <ul className="mt-4 space-y-1">
            {[...site.nav, { label: "Pricing", href: "#pricing" }].map((item) => (
              <li key={item.href}>
                <a href={`/${item.href}`} className="inline-flex min-h-10 items-center text-[15px] text-muted hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-fg">Policies & support</h2>
          <ul className="mt-4 space-y-1">
            {site.policies.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-10 items-center text-[15px] text-muted hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
            {!site.contact.email && site.contact.url && (
              <li>
                <a href={site.contact.url} rel="noopener noreferrer" target="_blank" className="inline-flex min-h-10 items-center text-[15px] text-muted hover:text-fg">
                  Contact
                </a>
              </li>
            )}
          </ul>
          {!hasContact && (
            <p className="mt-3 text-sm leading-relaxed text-muted/80">
              For help with an order, use the support details provided with your purchase.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-muted/80 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {product.name}. All rights reserved.
          </p>
          <p>Software names are trademarks of their respective owners. No affiliation or endorsement is implied.</p>
        </div>
      </div>
    </footer>
  );
}
