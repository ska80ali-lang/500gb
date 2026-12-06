import { product } from "@/config/product";

export function StatsSection() {
  const stats = Object.values(product.stats);
  return (
    <section aria-label="The bundle at a glance" className="stage">
      <div className="container-page py-10 md:py-14">
        <dl className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse justify-end gap-1 px-2 text-center ${i % 2 === 1 ? "border-l border-white/10" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="text-sm leading-snug text-[#a1a1a6] md:text-base">{s.label}</dt>
              <dd className="text-brand-light text-[2.1rem] font-bold tracking-[-0.04em] tabular-nums min-[400px]:text-4xl md:text-[3.25rem]">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
