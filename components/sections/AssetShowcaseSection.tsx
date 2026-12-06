import { Check } from "lucide-react";
import { product } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AssetImage } from "@/components/ui/AssetImage";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { categoryIcons } from "./categoryIcons";

const imageSizes = "(min-width: 1024px) 600px, (min-width: 768px) 50vw, 100vw";

export function AssetShowcaseSection() {
  return (
    <section aria-labelledby="showcase-title" className="section bg-ink-2">
      <div className="container-page">
        <SectionHeading
          id="showcase-title"
          eyebrow="A closer look"
          title="See what each category brings."
          intro="Static previews to show the kind of resources in each part of the bundle."
        />

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {product.categories.map((c, i) => {
            const Icon = categoryIcons[c.id];
            const flip = i % 2 === 1;
            return (
              <article
                key={c.id}
                id={`preview-${c.id}`}
                aria-labelledby={`preview-${c.id}-title`}
                className="reveal grid scroll-mt-24 grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-20"
              >
                <figure className={flip ? "md:order-2" : ""}>
                  <div className="overflow-hidden rounded-3xl border border-line bg-card shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)]">
                    {c.id === "luts" ? (
                      <BeforeAfter before={product.lutBeforeImage} after={c.showcase.image} sizes={imageSizes} />
                    ) : (
                      <AssetImage image={c.showcase.image} sizes={imageSizes} className="aspect-[16/10]" />
                    )}
                  </div>
                  <figcaption className="mt-3 text-[13px] text-muted/80">
                    {c.showcase.note ?? "Illustrative preview."}
                    {c.id === "luts" && " Drag the slider to compare."}
                  </figcaption>
                </figure>

                <div className={flip ? "md:order-1" : ""}>
                  <p className="flex items-center gap-2 text-sm font-semibold" style={{ color: c.tint }}>
                    <Icon aria-hidden className="size-4" />
                    {c.showcase.eyebrow}
                  </p>
                  <h3
                    id={`preview-${c.id}-title`}
                    className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.03em] text-fg md:text-[2.5rem]"
                  >
                    {c.showcase.title}
                  </h3>
                  <p className="mt-4 text-[17px] leading-relaxed text-muted">{c.showcase.body}</p>
                  <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {c.showcase.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[15px] text-fg/90">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0" style={{ color: c.tint }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
