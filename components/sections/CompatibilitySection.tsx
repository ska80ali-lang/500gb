import { Info } from "lucide-react";
import { product } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CompatibilitySection() {
  return (
    <section id="compatibility" aria-labelledby="compat-title" className="section bg-ink-2">
      <div className="container-page">
        <SectionHeading
          id="compat-title"
          eyebrow="Compatibility"
          title="Resources for the way you edit."
          intro="Includes resources for multiple editing workflows, across desktop and mobile editors listed for this bundle."
        />

        <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-3 min-[400px]:grid-cols-2 md:mt-16 md:grid-cols-3">
          {product.software.map((s) => (
            <li key={s.name} className="surface reveal flex items-center gap-4 rounded-2xl p-4 md:p-5">
              <span
                aria-hidden
                className="grid size-12 shrink-0 place-items-center rounded-xl border border-line-2 bg-gradient-to-b from-white/[0.10] to-white/[0.02] text-sm font-bold tracking-tight text-fg"
              >
                {s.monogram}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug text-fg">{s.name}</span>
                <span className="block text-[13px] text-muted">{s.kind}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-accent/25 bg-accent/[0.06] p-5 text-left">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
          <p className="text-[15px] leading-relaxed text-fg/90">
            <strong className="font-semibold text-fg">Please note: </strong>
            {product.compatibilityDisclaimer}
          </p>
        </div>
        <p className="mx-auto mt-4 max-w-3xl text-center text-xs text-muted/80">
          Software names are used only to describe compatibility. This product is not affiliated with or endorsed by Adobe,
          Blackmagic Design, Apple, CapCut or VN.
        </p>
      </div>
    </section>
  );
}
