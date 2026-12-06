import { Check, X } from "lucide-react";
import { formatPrice, product } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckoutButton } from "@/components/ui/CheckoutButton";

/** "Stop searching" comparison plus a mid-page CTA. */
export function BenefitsSection() {
  const { without, with: withBundle } = product.comparison;
  return (
    <section id="benefits" aria-labelledby="benefits-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="benefits-title"
          eyebrow="Why this bundle"
          title={
            <>
              Stop searching. <span className="text-brand">Start editing.</span>
            </>
          }
          intro="Keep the resources you reach for most in one place, so more of your time goes into the edit itself."
        />

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 md:mt-14 md:grid-cols-2">
          <div className="rounded-3xl bg-ink-2 p-6 md:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">Without a library</h3>
            <ul className="mt-5 space-y-4">
              {without.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[16px] text-muted">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#ff3b30]/10 text-[#d70015]">
                    <X aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative rounded-3xl bg-[linear-gradient(135deg,#0071e3,#5e5ce6_60%,#bf5af2)] p-px shadow-[0_30px_60px_-30px_rgb(94_92_230/0.55)]">
            <div className="h-full rounded-[23px] bg-white p-6 md:p-8">
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">With the bundle</h3>
              <ul className="mt-5 space-y-4">
                {withBundle.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[16px] font-medium text-fg">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-white">
                      <Check aria-hidden className="size-3.5" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-5xl flex-col items-center justify-between gap-4 rounded-3xl bg-ink-2 px-6 py-5 text-center sm:flex-row sm:text-left md:px-8">
          <p className="text-lg font-semibold text-fg">
            All five asset categories, one bundle —{" "}
            <span className="whitespace-nowrap">
              just <span className="text-accent">{formatPrice()}</span>
            </span>
          </p>
          <CheckoutButton location="benefits_inline" className="w-full shrink-0 sm:w-auto">
            {product.cta.primary}
          </CheckoutButton>
        </div>
      </div>
    </section>
  );
}
