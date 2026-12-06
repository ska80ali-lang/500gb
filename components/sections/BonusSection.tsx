import { GraduationCap } from "lucide-react";
import { product } from "@/config/product";

export function BonusSection() {
  const ticks = Array.from({ length: 24 }, (_, i) => i);
  return (
    <section id="bonus" aria-labelledby="bonus-title" className="pb-16 md:pb-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#0071e3_0%,#5e5ce6_55%,#bf5af2_100%)] p-7 text-white shadow-[0_40px_80px_-40px_rgb(94_92_230/0.7)] sm:p-10 md:p-14">
          <div aria-hidden className="absolute -right-20 -top-20 size-80 rounded-full bg-white/15 blur-3xl" />
          <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#5e5ce6]">
                <GraduationCap aria-hidden className="size-3.5" /> Bonus
              </p>
              <h2 id="bonus-title" className="mt-5 text-[2.1rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
                {product.bonus.hours} hours of video editing courses.
              </h2>
              <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/85">{product.bonus.summary}</p>
            </div>

            {/* code-drawn 24-hour dial */}
            <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[17rem]">
              <div className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur-sm" />
              {ticks.map((i) => (
                <span
                  key={i}
                  className="absolute left-1/2 top-1/2 h-1/2 w-0 origin-top"
                  style={{ transform: `rotate(${i * 15 + 180}deg)` }}
                >
                  <span className={`absolute bottom-[6%] left-1/2 -translate-x-1/2 rounded-full bg-white ${i % 6 === 0 ? "h-4 w-1" : "h-2 w-0.5 opacity-60"}`} />
                </span>
              ))}
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <p className="text-7xl font-bold leading-none tracking-[-0.05em]">{product.bonus.hours}</p>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">Hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
