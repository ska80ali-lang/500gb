import { Gauge, Layers, Search, Sparkles, WandSparkles } from "lucide-react";
import { product } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [Search, WandSparkles, Gauge, Sparkles, Layers];

export function BenefitsSection() {
  return (
    <section id="benefits" aria-labelledby="benefits-title" className="section">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="benefits-title"
              align="left"
              eyebrow="Why this bundle"
              title={
                <>
                  Less searching.
                  <br />
                  <span className="text-muted">More editing.</span>
                </>
              }
              intro="Practical reasons a single, broad collection of assets can make day-to-day editing smoother."
            />
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {product.benefits.map((b, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li
                  key={b.title}
                  className={`surface reveal rounded-3xl p-6 md:p-7 ${i === product.benefits.length - 1 ? "sm:col-span-2" : ""}`}
                >
                  <Icon aria-hidden className="size-6 text-accent" />
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.01em] text-fg md:text-xl">{b.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{b.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
