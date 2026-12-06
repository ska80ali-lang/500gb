import { formatPrice, product } from "@/config/product";
import { CheckoutButton } from "@/components/ui/CheckoutButton";

export function FinalCTASection() {
  return (
    <section id="get-started" aria-labelledby="final-title" className="pb-16 md:pb-24">
      <div className="container-page">
        <div className="stage relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-10 md:py-20">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_120%,rgb(94_92_230/0.55),transparent_70%)]" />
          <div aria-hidden className="absolute -left-20 -top-20 size-72 rounded-full bg-[#0071e3]/25 blur-3xl" />
          <div className="relative">
            <p className="text-sm font-semibold text-[#a1a1a6]">{product.name}</p>
            <h2 id="final-title" className="mx-auto mt-3 max-w-3xl text-[2.2rem] font-bold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              Give your next edit a <span className="text-brand-light">professional upgrade.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-[#a1a1a6] md:text-lg">
              Transitions, color presets, sound effects, overlays and tools — brought together in one bundle, with a{" "}
              {product.bonus.hours}-hour course bonus.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <CheckoutButton location="final_cta" size="lg" className="w-full sm:w-auto sm:px-10">
                {product.cta.final} · {formatPrice()}
              </CheckoutButton>
              <p className="text-sm text-[#a1a1a6]">Instant access · Lifetime access</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
