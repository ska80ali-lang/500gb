import { GraduationCap } from "lucide-react";
import { product } from "@/config/product";
import { AssetImage } from "@/components/ui/AssetImage";

export function BonusSection() {
  return (
    <section id="bonus" aria-labelledby="bonus-title" className="section pt-0 md:pt-0">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] border border-accent/25 bg-[linear-gradient(135deg,#1f1a0c_0%,#13130f_45%,#0f1214_100%)] p-6 sm:p-10 md:p-14">
          <div aria-hidden className="absolute -left-24 -top-24 size-80 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-ink">
                <GraduationCap aria-hidden className="size-3.5" /> Bonus
              </p>
              <h2 id="bonus-title" className="mt-5 text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-fg sm:text-5xl">
                {product.bonus.hours} hours of{" "}
                <span className="text-accent">video editing courses.</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{product.bonus.summary}</p>
              <dl className="mt-8 flex flex-wrap gap-3">
                <div className="rounded-2xl border border-white/10 bg-black/25 px-5 py-3">
                  <dt className="text-xs text-muted">Advertised duration</dt>
                  <dd className="text-xl font-semibold text-fg">{product.bonus.hours} hours</dd>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/25 px-5 py-3">
                  <dt className="text-xs text-muted">Included with</dt>
                  <dd className="text-xl font-semibold text-fg">The bundle</dd>
                </div>
              </dl>
            </div>
            <AssetImage
              image={product.bonusImage}
              sizes="(min-width: 768px) 420px, 90vw"
              className="mx-auto aspect-square w-full max-w-sm rounded-3xl border border-white/10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
