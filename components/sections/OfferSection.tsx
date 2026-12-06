import { Check, Infinity as InfinityIcon, ReceiptText, Zap } from "lucide-react";
import { formatPrice, product } from "@/config/product";
import { CheckoutButton } from "@/components/ui/CheckoutButton";

const accessIcons = [Zap, InfinityIcon, ReceiptText];

export function OfferSection() {
  const includes = [
    `${product.stats.size.value} of editing assets`,
    `${product.stats.files.value} ready-to-use files`,
    ...product.categories.map((c) => c.name),
    `Bonus: ${product.bonus.hours}-hour video editing courses`,
  ];

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section bg-ink-2">
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-20">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-accent">Access & pricing</p>
          <h2 id="pricing-title" className="text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-fg sm:text-5xl">
            One bundle. One simple price.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            After purchasing through the external checkout, access is advertised as instant, with lifetime access to the bundle.
          </p>
          <ul className="mt-10 space-y-6">
            {product.access.map((a, i) => {
              const Icon = accessIcons[i % accessIcons.length];
              return (
                <li key={a.title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-card text-accent">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-fg">{a.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{a.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative">
          <div aria-hidden className="absolute -inset-6 -z-0 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgb(246_201_69/0.16),transparent)] blur-xl" />
          <div className="relative rounded-[2rem] border border-line-2 bg-[linear-gradient(180deg,#1d252a,#151b1f)] p-7 shadow-[0_40px_100px_-40px_rgb(0_0_0/0.9)] sm:p-9">
            <p className="text-sm font-medium text-muted">{product.name}</p>
            <p className="mt-4 flex items-end gap-2">
              <span className="text-6xl font-semibold tracking-[-0.05em] text-fg md:text-7xl">{formatPrice()}</span>
              <span className="pb-2 text-sm text-muted">{product.currency}</span>
            </p>
            <div className="my-7 h-px bg-line" />
            <p className="text-sm font-semibold text-fg">What’s included</p>
            <ul className="mt-4 space-y-3">
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-fg/90">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/15">
                    <Check aria-hidden className="size-3.5 text-accent" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <CheckoutButton location="pricing_card" size="lg" className="mt-8 w-full">
              {product.cta.primary} · {formatPrice()}
            </CheckoutButton>
            <p className="mt-4 text-center text-[13px] leading-relaxed text-muted">
              You’ll complete your purchase on an external checkout page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
