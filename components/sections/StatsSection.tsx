import { product } from "@/config/product";

export function StatsSection() {
  const stats = Object.values(product.stats);
  return (
    <section aria-label="The bundle at a glance" className="border-y border-line bg-ink-2">
      <div className="container-page">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse justify-end gap-1.5 px-2 py-8 text-center md:py-12 ${i % 2 === 1 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="text-sm leading-snug text-muted md:text-base">{s.label}</dt>
              <dd className="text-[2rem] font-semibold tracking-[-0.04em] text-fg tabular-nums min-[400px]:text-4xl md:text-5xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="pb-6 text-center text-xs text-muted/80">Figures describe the bundle as advertised.</p>
      </div>
    </section>
  );
}
