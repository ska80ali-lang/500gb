import { Check } from "lucide-react";
import { product } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AssetImage } from "@/components/ui/AssetImage";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { categoryIcons } from "./categoryIcons";

const imageSizes = "(min-width: 1024px) 600px, (min-width: 768px) 50vw, 100vw";

export function AssetShowcaseSection() {
  return (
    <section id="inside" aria-labelledby="inside-title" className="section bg-ink-2">
      <div className="container-page">
        <SectionHeading
          id="inside-title"
          eyebrow="What’s inside"
          title={
            <>
              Five categories. <span className="text-brand">One library.</span>
            </>
          }
          intro="The resources editors reach for most — from the first cut to the final sound hit — collected in one bundle."
        />

        {/* quick jump to each category */}
        <nav aria-label="Bundle categories" className="mt-8 flex flex-wrap justify-center gap-2">
          {product.categories.map((c) => {
            const Icon = categoryIcons[c.id];
            return (
              <a
                key={c.id}
                href={`#preview-${c.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium text-fg shadow-sm transition-colors hover:border-line-2"
              >
                <Icon aria-hidden className="size-4" style={{ color: c.tint }} />
                {c.shortName}
              </a>
            );
          })}
        </nav>

        <div className="mt-10 space-y-14 md:mt-16 md:space-y-20">
          {product.categories.map((c, i) => {
            const Icon = categoryIcons[c.id];
            const flip = i % 2 === 1;
            return (
              <article
                key={c.id}
                id={`preview-${c.id}`}
                aria-labelledby={`preview-${c.id}-title`}
                className="reveal grid scroll-mt-24 grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16"
              >
                <figure className={flip ? "md:order-2" : ""}>
                  <div className="overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-30px_rgb(0_0_0/0.3)] ring-1 ring-line">
                    {c.id === "luts" ? (
                      <BeforeAfter before={product.lutBeforeImage} after={c.showcase.image} sizes={imageSizes} />
                    ) : (
                      <AssetImage image={c.showcase.image} sizes={imageSizes} className="aspect-[16/10]" />
                    )}
                  </div>
                  {c.showcase.note && <figcaption className="mt-3 text-[13px] text-muted">{c.showcase.note}</figcaption>}
                </figure>

                <div className={flip ? "md:order-1" : ""}>
                  <p className="flex items-center gap-2 text-sm font-semibold" style={{ color: c.tint }}>
                    <Icon aria-hidden className="size-4" />
                    {c.showcase.eyebrow}
                  </p>
                  <h3
                    id={`preview-${c.id}-title`}
                    className="mt-2 text-3xl font-bold leading-tight tracking-[-0.03em] text-fg md:text-[2.5rem]"
                  >
                    {c.showcase.title}
                  </h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-muted">{c.showcase.body}</p>
                  <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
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
