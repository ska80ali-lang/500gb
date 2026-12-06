import { CreditCard, Download, Send } from "lucide-react";
import { product } from "@/config/product";

const stepIcons = [CreditCard, Send, Download];

/** What happens after purchase: three steps that remove "will I actually get it?" doubt. */
export function HowItWorksSection() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="pb-16 md:pb-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#0071e3_0%,#5e5ce6_55%,#bf5af2_100%)] p-7 text-white shadow-[0_40px_80px_-40px_rgb(94_92_230/0.7)] sm:p-10 md:p-14">
          <div aria-hidden className="absolute -right-20 -top-20 size-80 rounded-full bg-white/15 blur-3xl" />
          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#5e5ce6]">
              <Send aria-hidden className="size-3.5" /> How it works
            </p>
            <h2 id="how-title" className="mt-5 max-w-2xl text-[2.1rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
              Pay once. Get your link instantly.
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/85">
              No waiting and no back-and-forth. Here’s exactly what happens after you buy.
            </p>

            <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              {product.steps.map((s, i) => {
                const Icon = stepIcons[i % stepIcons.length];
                return (
                  <li key={s.title} className="relative rounded-2xl bg-white/12 p-5 ring-1 ring-white/25 backdrop-blur-sm md:p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-[#5e5ce6]">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <span className="text-sm font-bold uppercase tracking-[0.14em] text-white/70">Step {i + 1}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-white/85">{s.body}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
