import Image from "next/image";
import { Files, GraduationCap, Infinity as InfinityIcon } from "lucide-react";
import { product } from "@/config/product";
import { AssetArt as TileArt, type ArtKind as Art } from "@/components/ui/AssetArt";

/**
 * Static, code-drawn 3D product box for the hero. Pure CSS 3D transforms —
 * no images, no software branding, no video elements.
 */

const tiles: { label: string; art: Art }[] = [
  { label: "Transitions", art: "zoom" },
  { label: "LUTs", art: "lut" },
  { label: "Sound FX", art: "sfx" },
  { label: "Fire & smoke", art: "fire" },
  { label: "Light leaks", art: "leak" },
  { label: "Tools", art: "tool" },
];

/* Box dimensions in px; the whole scene is scaled per breakpoint. */
const W = 300;
const H = 380;
const D = 64;

function Chip({ icon: Icon, title, sub, className, delay }: { icon: typeof Files; title: string; sub: string; className: string; delay: string }) {
  return (
    <div
      aria-hidden
      style={{ animationDelay: delay }}
      className={`animate-float-chip absolute z-10 flex items-center gap-2 rounded-xl border border-line bg-white/90 py-1.5 pl-1.5 pr-3 shadow-[0_12px_30px_-12px_rgb(0_0_0/0.35)] backdrop-blur sm:gap-3 sm:rounded-2xl sm:py-2.5 sm:pl-2.5 sm:pr-4 ${className}`}
    >
      <span className="grid size-7 place-items-center rounded-lg bg-accent-soft text-accent sm:size-9 sm:rounded-xl">
        <Icon className="size-4 sm:size-[18px]" />
      </span>
      <span className="leading-tight">
        <span className="block text-[12px] font-semibold text-fg sm:text-sm">{title}</span>
        <span className="block text-[10.5px] text-muted sm:text-xs">{sub}</span>
      </span>
    </div>
  );
}

export function BundleBox() {
  const hero = product.heroImage;
  return (
    <div aria-hidden={hero.src ? undefined : true} className="relative mx-auto h-[350px] w-full max-w-[520px] min-[400px]:h-[390px] sm:h-[480px] lg:h-[540px]">
      {/* soft floor light + shadow */}
      <div className="absolute inset-x-[8%] bottom-[6%] h-[30%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(0_113_227/0.16),transparent)] blur-2xl" />
      <div className="animate-float-shadow absolute bottom-[11%] left-1/2 h-8 w-[52%] -translate-x-[46%] rounded-[50%] bg-black/35 blur-xl" />

      {hero.src ? (
        /* the real product mockup */
        <div className="animate-float absolute inset-x-0 bottom-[9%] top-[1%] flex justify-center">
          <Image
            src={hero.src}
            alt={hero.alt}
            width={hero.width}
            height={hero.height}
            priority
            sizes="(min-width: 1024px) 340px, (min-width: 640px) 300px, 230px"
            className="h-full w-auto max-w-full object-contain drop-shadow-[0_30px_40px_rgb(0_0_0/0.28)]"
          />
        </div>
      ) : (
      <div className="animate-float absolute left-1/2 top-1/2 [perspective:1400px]" style={{ width: W, height: H, marginLeft: -W / 2, marginTop: -H / 2 - 8 }}>
        <div className="scale-[0.74] min-[400px]:scale-[0.82] sm:scale-95 lg:scale-105">
          <div
            className="relative [transform-style:preserve-3d]"
            style={{ width: W, height: H, transform: "rotateX(-10deg) rotateY(-28deg)" }}
          >
            {/* front */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[6px] bg-[linear-gradient(160deg,#2c2c30_0%,#151517_55%,#0b0b0c_100%)] p-5 text-white [backface-visibility:hidden]"
              style={{ transform: `translateZ(${D / 2}px)` }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_20%_0%,rgb(94_176_255/0.28),transparent)]" />
              <div className="absolute inset-0 rounded-[6px] shadow-[inset_0_1px_0_rgb(255_255_255/0.18),inset_0_0_0_1px_rgb(255_255_255/0.06)]" />
              <div className="relative flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="rounded-[5px] bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#111]">500</span>
                  <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/55">Mega bundle</span>
                </div>
                <p className="mt-6 text-[64px] font-semibold leading-[0.9] tracking-[-0.05em]">
                  500<span className="text-[#5eb0ff]">GB</span>
                  <span className="text-white/60">+</span>
                </p>
                <p className="mt-2 text-[13px] font-medium text-white/85">Creator Editor Bundle</p>
                <p className="text-[11px] text-white/50">{product.stats.files.value} ready-to-use files</p>

                <div className="mt-auto grid grid-cols-3 gap-1.5">
                  {tiles.map((t) => (
                    <div key={t.label} className="overflow-hidden rounded-[5px] bg-white/5 ring-1 ring-white/10">
                      <div className="relative aspect-[4/3]">
                        <TileArt kind={t.art} />
                      </div>
                      <p className="truncate px-1.5 py-1 text-[8.5px] font-medium text-white/75">{t.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* right side */}
            <div
              className="absolute top-0 flex items-center justify-center rounded-[4px] bg-[linear-gradient(180deg,#1f1f22,#0a0a0b)]"
              style={{ width: D, height: H, left: W / 2 - D / 2, transform: `rotateY(90deg) translateZ(${W / 2}px)` }}
            >
              <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.3em] text-white/45 [writing-mode:vertical-rl]">
                The 500GB Creator Editor Bundle
              </span>
            </div>

            {/* top */}
            <div
              className="absolute left-0 rounded-[4px] bg-[linear-gradient(90deg,#4a4a4f,#2e2e32)]"
              style={{ width: W, height: D, top: H / 2 - D / 2, transform: `rotateX(90deg) translateZ(${H / 2}px)` }}
            />
          </div>
        </div>
      </div>
      )}

      {/* floating facts */}
      <Chip icon={Files} title={product.stats.files.value} delay="-1s" sub="Ready-to-use files" className="right-0 top-[3%] sm:left-0 sm:right-auto sm:top-[12%]" />
      <Chip icon={GraduationCap} title={`${product.bonus.hours}-hour bonus`} delay="-2.6s" sub="Video editing courses" className="left-0 top-[52%] sm:left-auto sm:right-0 sm:top-[46%]" />
      <Chip icon={InfinityIcon} title="Lifetime access" delay="-4s" sub="As advertised" className="bottom-[3%] right-[2%] sm:left-[4%] sm:right-auto sm:bottom-[4%]" />
    </div>
  );
}
