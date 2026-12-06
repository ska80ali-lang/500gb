import { formatPrice, product } from "@/config/product";
import { CheckoutButton } from "@/components/ui/CheckoutButton";

export function FinalCTASection() {
  return (
    <section id="get-started" aria-labelledby="final-title" className="section pt-0 md:pt-0">
      <div className="container-page">
        <div className="grain relative overflow-hidden rounded-[2rem] border border-line-2 bg-card px-6 py-16 text-center sm:px-10 md:py-24">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_80%_at_50%_120%,rgb(246_201_69/0.22),transparent_70%)]" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
          <p className="text-sm font-medium text-muted">{product.name}</p>
          <h2 id="final-title" className="text-gradient mx-auto mt-4 max-w-3xl text-[2.2rem] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl md:text-6xl">
            Give your next edit a professional upgrade.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Transitions, color presets, sound effects, overlays and tools — brought together in one bundle, with a{" "}
            {product.bonus.hours}-hour course bonus.
          </p>
          <div className="mt-9 flex flex-col items-center gap-3">
            <CheckoutButton location="final_cta" size="lg" className="w-full sm:w-auto">
              {product.cta.final} · {formatPrice()}
            </CheckoutButton>
            <p className="text-sm text-muted">Instant access · Lifetime access</p>
          </div>
        </div>
      </div>
    </section>
  );
}
