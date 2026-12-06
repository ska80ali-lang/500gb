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
      <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-16">
        <div className="text-center lg:text-left">
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">Access & pricing</p>
          <h2 id="pricing-title" className="text-[2rem] leading-[1.06] font-bold tracking-[-0.035em] text-fg sm:text-5xl md:text-[3.5rem]">
            Everything in the bundle. <span className="text-brand">One small price.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-muted md:text-xl lg:mx-0">
            After purchasing through the external checkout, access is advertised as instant, with lifetime access to the bundle.
          </p>
          <ul className="mx-auto mt-8 max-w-md space-y-3 text-left lg:mx-0">
            {product.access.map((a, i) => {
              const Icon = accessIcons[i % accessIcons.length];
              return (
                <li key={a.title} className="flex gap-4 rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04)]">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-fg">{a.title}</h3>
                    <p className="mt-0.5 text-[15px] leading-relaxed text-muted">{a.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative rounded-[2rem] bg-[linear-gradient(135deg,#0071e3,#5e5ce6_60%,#bf5af2)] p-[2px] shadow-[0_40px_80px_-30px_rgb(94_92_230/0.5)]">
          <div className="rounded-[calc(2rem-2px)] bg-white p-7 sm:p-9">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-fg">{product.name}</p>
              <span className="shrink-0 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">{product.priceLabel}</span>
            </div>
            <p className="mt-4 flex items-end gap-2">
              <span className="text-7xl font-bold tracking-[-0.05em] text-fg">{formatPrice()}</span>
              <span className="pb-2.5 text-sm font-medium text-muted">{product.currency}</span>
            </p>
            <div className="my-6 h-px bg-line" />
            <p className="text-sm font-bold text-fg">What’s included</p>
            <ul className="mt-4 space-y-2.5">
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-fg/90">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#34c759] text-white">
                    <Check aria-hidden className="size-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <CheckoutButton location="pricing_card" size="lg" className="mt-7 w-full">
              {product.cta.primary} · {formatPrice()}
            </CheckoutButton>
            <p className="mt-3 text-center text-[13px] leading-relaxed text-muted">
              You’ll complete your purchase on an external checkout page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
