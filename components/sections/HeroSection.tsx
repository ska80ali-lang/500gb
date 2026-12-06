import { GraduationCap, Infinity as InfinityIcon, Zap } from "lucide-react";
import { formatPrice, product } from "@/config/product";
import { CheckoutButton } from "@/components/ui/CheckoutButton";
import { buttonClasses } from "@/components/ui/Button";
import { BundleBox } from "./BundleBox";

export function HeroSection() {
  const assurances = [
    { icon: Zap, label: "Instant access" },
    { icon: InfinityIcon, label: "Lifetime access" },
    { icon: GraduationCap, label: `${product.bonus.hours}-hour course bonus` },
  ];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_55%,#f5f5f7_100%)]"
    >
      <div className="container-page grid grid-cols-1 items-center gap-6 pb-14 pt-10 sm:pt-14 md:pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="text-center lg:text-left">
          <h1 id="hero-title">
            <span className="inline-flex items-center gap-2 rounded-full bg-ink-2 px-3.5 py-1.5 text-[13px] font-medium text-fg">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              {product.name}
            </span>
            <span className="text-gradient mt-6 block text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] min-[400px]:text-5xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]">
              Everything your edits need.{" "}
              <span className="whitespace-nowrap text-accent [-webkit-text-fill-color:currentColor]">In one bundle.</span>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl lg:mx-0">
            Transitions, LUTs, sound effects, VFX overlays and editing tools —{" "}
            <span className="font-medium text-fg">{product.stats.size.value}</span> and{" "}
            <span className="font-medium text-fg">{product.stats.files.value} ready-to-use files</span> for reels, YouTube and
            client work.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <CheckoutButton location="hero" size="lg" className="w-full sm:w-auto">
              {product.cta.primary} · {formatPrice()}
            </CheckoutButton>
            <a href="#inside" className={buttonClasses({ variant: "secondary", size: "lg", className: "w-full sm:w-auto" })}>
              {product.cta.secondary}
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted lg:justify-start">
            {assurances.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon aria-hidden className="size-4 text-accent" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <BundleBox />
      </div>
    </section>
  );
}
