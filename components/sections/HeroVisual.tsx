import { AudioWaveform, Clapperboard, Flame, FolderOpen, Palette, Puzzle, Search } from "lucide-react";
import { product } from "@/config/product";

/**
 * Static, code-drawn product composition: a generic "asset library" window
 * showing the bundle's categories. No software branding, no video elements.
 */

const bars = [30, 55, 80, 45, 95, 60, 35, 70, 100, 50, 25, 65, 85, 40, 20, 55, 75, 45, 30, 60];

function TileArt({ kind }: { kind: "zoom" | "lut" | "sfx" | "fire" | "leak" | "tool" }) {
  switch (kind) {
    case "zoom":
      return (
        <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_50%,#3a3220,#121417_70%)]">
          {[88, 66, 46, 28].map((s, i) => (
            <span
              key={s}
              className="absolute rounded-[6px] border border-accent/70"
              style={{ width: `${s}%`, height: `${s * 0.62}%`, opacity: 0.25 + i * 0.22 }}
            />
          ))}
          <span className="absolute size-1.5 rounded-full bg-accent shadow-[0_0_14px_4px_rgb(246_201_69/0.7)]" />
        </div>
      );
    case "lut":
      return (
        <div className="absolute inset-0 flex">
          <div className="h-full w-1/2 bg-[linear-gradient(180deg,#9aa3a8_0%,#7d878b_55%,#5f6466_56%,#4b5052_100%)]" />
          <div className="h-full w-1/2 bg-[linear-gradient(180deg,#f2a65a_0%,#c4664a_45%,#1f4b57_56%,#0f2a33_100%)]" />
          <span className="absolute inset-y-0 left-1/2 w-px bg-white/80" />
        </div>
      );
    case "sfx":
      return (
        <div className="absolute inset-0 flex items-center justify-center gap-[3px] bg-[#10161d] px-3">
          {bars.map((h, i) => (
            <span key={i} className="w-full max-w-[4px] rounded-full bg-[#8FA8FF]" style={{ height: `${h * 0.6}%`, opacity: 0.55 + (h / 100) * 0.45 }} />
          ))}
        </div>
      );
    case "fire":
      return (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_100%,#ffd36b_0%,#ff7a2e_30%,#7a1c06_60%,#0b0b0c_85%)]">
          {[
            [18, 30],
            [70, 22],
            [40, 14],
            [82, 48],
            [28, 52],
          ].map(([x, y], i) => (
            <span key={i} className="absolute size-1 rounded-full bg-[#ffd9a0]" style={{ left: `${x}%`, top: `${y}%` }} />
          ))}
        </div>
      );
    case "leak":
      return (
        <div className="absolute inset-0 bg-[#0d0d10]">
          <div className="absolute -left-1/4 -top-1/4 h-[120%] w-[90%] rotate-12 bg-[radial-gradient(closest-side,rgb(255_150_80/0.95),rgb(255_80_120/0.35),transparent)]" />
          <div className="absolute -right-1/4 bottom-[-30%] h-[90%] w-[70%] bg-[radial-gradient(closest-side,rgb(255_220_140/0.6),transparent)]" />
        </div>
      );
    case "tool":
      return (
        <div className="absolute inset-0 flex flex-col justify-center gap-2.5 bg-[#13181b] px-4">
          {[72, 40, 58].map((w, i) => (
            <div key={i} className="relative h-1 rounded-full bg-white/15">
              <div className="h-full rounded-full bg-accent-2/80" style={{ width: `${w}%` }} />
              <span className="absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-white shadow" style={{ left: `calc(${w}% - 5px)` }} />
            </div>
          ))}
        </div>
      );
  }
}

const tiles = [
  { label: "Zoom transitions", art: "zoom" },
  { label: "Cinematic LUTs", art: "lut" },
  { label: "Whooshes & hits", art: "sfx" },
  { label: "Fire & smoke", art: "fire" },
  { label: "Light leaks", art: "leak" },
  { label: "Creative tools", art: "tool" },
] as const;

const sidebar = [
  { icon: Clapperboard, label: "Transitions" },
  { icon: Palette, label: "LUTs & Color" },
  { icon: AudioWaveform, label: "Sound Effects" },
  { icon: Flame, label: "VFX & Overlays" },
  { icon: Puzzle, label: "Plugins & Tools" },
];

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-5xl" aria-hidden>
      {/* soft light behind the window */}
      <div className="absolute inset-x-[10%] -top-10 bottom-0 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(246_201_69/0.22),transparent)] blur-2xl" />

      <div className="overflow-hidden rounded-[22px] border border-line-2 bg-[#0e1215] shadow-[0_0_0_1px_rgb(0_0_0/0.6),0_50px_100px_-30px_rgb(0_0_0/0.9),0_30px_80px_-40px_rgb(246_201_69/0.35)]">
        {/* title bar */}
        <div className="flex items-center gap-3 border-b border-line bg-[#14191c] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <div className="mx-auto flex h-7 w-full max-w-xs items-center gap-2 rounded-md bg-white/[0.05] px-3 text-[11px] text-muted">
            <Search className="size-3" />
            <span className="truncate">Search the bundle library</span>
          </div>
          <span className="hidden w-12 sm:block" />
        </div>

        <div className="flex">
          {/* sidebar */}
          <div className="hidden w-48 shrink-0 border-r border-line bg-[#111518] p-3 sm:block">
            <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted/70">Library</p>
            <ul className="space-y-0.5">
              {sidebar.map(({ icon: Icon, label }, i) => (
                <li
                  key={label}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[12px] ${i === 0 ? "bg-white/[0.07] text-fg" : "text-muted"}`}
                >
                  <Icon className={`size-3.5 ${i === 0 ? "text-accent" : ""}`} />
                  {label}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center gap-2 px-2 text-[12px] text-muted">
              <FolderOpen className="size-3.5" /> Course bonus
            </div>
          </div>

          {/* grid */}
          <div className="min-w-0 flex-1 p-3 sm:p-4">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3">
              {tiles.map((t, i) => (
                <div key={t.label} className={`overflow-hidden rounded-xl border border-line bg-card ${i > 3 ? "hidden md:block" : ""}`}>
                  <div className="relative aspect-[16/10]">
                    <TileArt kind={t.art} />
                  </div>
                  <div className="px-2.5 py-2 text-[11px] font-medium text-fg/90 sm:text-[12px]">{t.label}</div>
                </div>
              ))}
            </div>

            {/* storage strip */}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-line bg-white/[0.03] px-3 py-2.5 sm:mt-4">
              <span className="text-[12px] font-semibold text-fg">{product.stats.size.value}</span>
              <div className="h-1.5 min-w-16 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-accent to-accent-2" />
              </div>
              <span className="text-[12px] text-muted">{product.stats.files.value} files</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
