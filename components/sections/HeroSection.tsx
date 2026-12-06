import { Check, Sparkles } from "lucide-react";
import { formatPrice, product } from "@/config/product";
import { CheckoutButton } from "@/components/ui/CheckoutButton";
import { buttonClasses } from "@/components/ui/Button";
import { BundleBox } from "./BundleBox";

export function HeroSection() {
  const compareAt = product.compareAtPrice && product.compareAtPrice > product.price ? product.compareAtPrice : null;
  const savePercent = compareAt ? Math.round((1 - product.price / compareAt) * 100) : 0;
  const assurances = ["Instant access", "Lifetime access", `${product.bonus.hours}-hour course bonus`];

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      {/* colour light behind the product */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute -right-24 top-24 size-[30rem] rounded-full bg-[#0071e3]/20 blur-[100px] lg:right-[8%]" />
        <div className="absolute bottom-0 right-[22%] size-[22rem] rounded-full bg-[#bf5af2]/15 blur-[100px]" />
        <div className="absolute -left-32 -top-32 size-[24rem] rounded-full bg-[#5e5ce6]/10 blur-[100px]" />
      </div>

      <div className="container-page relative grid grid-cols-1 items-center gap-4 pb-10 pt-8 sm:pt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-16 lg:pt-14">
        <div className="text-center lg:text-left">
          <h1 id="hero-title">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-[13px] font-semibold text-fg shadow-sm backdrop-blur">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              {product.name}
            </span>
            <span className="mt-5 block text-[2.6rem] leading-[1.02] font-bold tracking-[-0.045em] text-fg min-[400px]:text-5xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.6rem]">
              Everything your edits need. <span className="text-brand whitespace-nowrap">In one bundle.</span>
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-muted md:text-xl lg:mx-0">
            Transitions, LUTs, sound effects, VFX overlays and editing tools —{" "}
            <strong className="font-semibold text-fg">{product.stats.size.value}</strong> and{" "}
            <strong className="font-semibold text-fg">{product.stats.files.value} ready-to-use files</strong> for reels, YouTube
            and client work.
          </p>

          <div className="mt-6 flex flex-col items-center lg:items-start">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-[12px] font-bold uppercase tracking-[0.08em] text-accent">
              <Sparkles aria-hidden className="size-3.5" />
              {product.priceLabel}
            </span>
            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 lg:justify-start">
              <span className="sr-only">{product.priceLabel}: </span>
              <span className="text-5xl font-bold tracking-[-0.04em] text-fg md:text-6xl">{formatPrice()}</span>
              {compareAt && (
                <>
                  <s className="text-2xl font-semibold text-muted decoration-[#d70015]/70 decoration-2 md:text-[1.75rem]">
                    <span className="sr-only">Regular price </span>
                    {formatPrice(compareAt)}
                  </s>
                  <span className="rounded-full bg-[#34c759]/15 px-2.5 py-1 text-[13px] font-bold text-[#1a7f37]">Save {savePercent}%</span>
                </>
              )}
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <CheckoutButton location="hero" size="lg" className="w-full sm:w-auto sm:px-9">
              {product.cta.primary}
            </CheckoutButton>
            <a href="#inside" className={buttonClasses({ variant: "secondary", size: "lg", className: "w-full sm:w-auto" })}>
              {product.cta.secondary}
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-fg/80 lg:justify-start">
            {assurances.map((label) => (
              <li key={label} className="flex items-center gap-1.5">
                <span className="grid size-[18px] place-items-center rounded-full bg-[#34c759] text-white">
                  <Check aria-hidden className="size-3" strokeWidth={3} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <BundleBox />
      </div>
    </section>
  );
}
