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

function Chip({ icon: Icon, title, sub, className }: { icon: typeof Files; title: string; sub: string; className: string }) {
  return (
    <div className={`absolute z-10 hidden items-center sm:flex gap-3 rounded-2xl border border-line bg-white/90 py-2.5 pl-2.5 pr-4 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.3)] backdrop-blur ${className}`}>
      <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent">
        <Icon className="size-[18px]" />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold text-fg">{title}</span>
        <span className="block text-xs text-muted">{sub}</span>
      </span>
    </div>
  );
}

export function BundleBox() {
  return (
    <div aria-hidden className="relative mx-auto h-[330px] w-full max-w-[520px] min-[400px]:h-[370px] sm:h-[480px] lg:h-[540px]">
      {/* soft floor light + shadow */}
      <div className="absolute inset-x-[8%] bottom-[6%] h-[30%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(0_113_227/0.16),transparent)] blur-2xl" />
      <div className="absolute bottom-[11%] left-1/2 h-8 w-[52%] -translate-x-[46%] rounded-[50%] bg-black/35 blur-xl" />

      {/* the box */}
      <div className="absolute left-1/2 top-1/2 [perspective:1400px]" style={{ width: W, height: H, marginLeft: -W / 2, marginTop: -H / 2 - 8 }}>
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

      {/* floating facts */}
      <Chip icon={Files} title={product.stats.files.value} sub="Ready-to-use files" className="left-0 top-[12%]" />
      <Chip icon={GraduationCap} title={`${product.bonus.hours}-hour bonus`} sub="Video editing courses" className="right-0 top-[46%]" />
      <Chip icon={InfinityIcon} title="Lifetime access" sub="As advertised" className="bottom-[4%] left-[4%]" />
    </div>
  );
}
