import { site } from "@/config/site";
import { CheckoutButton } from "@/components/ui/CheckoutButton";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/70 backdrop-blur-xl backdrop-saturate-150 supports-[not(backdrop-filter:blur(0))]:bg-ink/95">
      <div className="container-page flex h-14 items-center justify-between gap-4 md:h-16">
        <a href="#top" className="-m-1 rounded-lg p-1" aria-label={`${site.brand} — back to top`}>
          <Logo compact />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:bg-white/[0.05] hover:text-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <CheckoutButton location="header" size="sm" showArrow={false} />
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
