import { Info } from "lucide-react";
import { product } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CompatibilitySection() {
  return (
    <section id="compatibility" aria-labelledby="compat-title" className="stage section">
      <div className="container-page">
        <SectionHeading
          dark
          id="compat-title"
          eyebrow="Compatibility"
          title={
            <>
              Made for the way <span className="text-brand-light">you edit.</span>
            </>
          }
          intro="Includes resources for multiple editing workflows, across the desktop and mobile editors listed for this bundle."
        />

        <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 md:mt-14 md:grid-cols-3">
          {product.software.map((s) => (
            <li key={s.name} className="reveal flex items-center gap-3 rounded-2xl bg-[#1c1c1e] p-3.5 md:gap-4 md:p-5">
              <span
                aria-hidden
                className="grid size-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,#2997ff,#7d7aff)] text-sm font-bold tracking-tight text-white md:size-12"
              >
                {s.monogram}
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold leading-snug text-white md:text-base">{s.name}</span>
                <span className="block text-[13px] text-[#a1a1a6]">{s.kind}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-6 flex max-w-3xl items-start gap-3 rounded-2xl bg-[#1c1c1e] p-5 text-left">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-[#2997ff]" />
          <p className="text-[15px] leading-relaxed text-[#d2d2d7]">
            <strong className="font-semibold text-white">Please note: </strong>
            {product.compatibilityDisclaimer}
          </p>
        </div>
        <p className="mx-auto mt-4 max-w-3xl text-center text-xs text-[#86868b]">
          Software names are used only to describe compatibility. This product is not affiliated with or endorsed by Adobe,
          Blackmagic Design, Apple, CapCut or VN.
        </p>
      </div>
    </section>
  );
}
