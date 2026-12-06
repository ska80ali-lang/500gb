import { GraduationCap, Infinity as InfinityIcon, Zap } from "lucide-react";
import { formatPrice, product } from "@/config/product";
import { CheckoutButton } from "@/components/ui/CheckoutButton";
import { buttonClasses } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";

export function HeroSection() {
  const assurances = [
    { icon: Zap, label: "Instant access" },
    { icon: InfinityIcon, label: "Lifetime access" },
    { icon: GraduationCap, label: `${product.bonus.hours}-hour course bonus` },
  ];

  return (
    <section id="top" aria-labelledby="hero-title" className="grain relative overflow-hidden">
      {/* restrained top light */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgb(246_201_69/0.10),transparent_70%)]" />

      <div className="container-page pb-16 pt-12 text-center sm:pt-20 md:pb-24 md:pt-24">
        <h1 id="hero-title">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-[13px] font-medium text-muted">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden />
            {product.name}
          </span>
          <span className="text-gradient mx-auto mt-6 block max-w-4xl text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] min-[400px]:text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            Everything your edits need. <span className="text-accent [-webkit-text-fill-color:currentColor]">In one bundle.</span>
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          Transitions, LUTs, sound effects, VFX overlays and editing tools —{" "}
          <span className="text-fg">{product.stats.size.value}</span> and{" "}
          <span className="text-fg">{product.stats.files.value} ready-to-use files</span> for reels, YouTube and client work.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CheckoutButton location="hero" size="lg" className="w-full sm:w-auto">
            {product.cta.primary} · {formatPrice()}
          </CheckoutButton>
          <a href="#inside" className={buttonClasses({ variant: "secondary", size: "lg", className: "w-full sm:w-auto" })}>
            {product.cta.secondary}
          </a>
        </div>

        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
          {assurances.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon aria-hidden className="size-4 text-accent" />
              {label}
            </li>
          ))}
        </ul>

        <div className="mt-14 md:mt-20">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
