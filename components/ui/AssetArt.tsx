/** Small code-drawn preview art for each asset type (no images needed). */

const bars = [30, 55, 80, 45, 95, 60, 35, 70, 100, 50, 25, 65, 85, 40, 20, 55, 75, 45, 90, 35, 60, 85, 40, 70, 25, 50, 95, 55];

export type ArtKind = "zoom" | "lut" | "sfx" | "fire" | "leak" | "tool";

export function AssetArt({ kind }: { kind: ArtKind }) {
  switch (kind) {
    case "zoom":
      return (
        <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle,#1d3a5c,#0c1118_75%)]">
          {[86, 62, 40, 22].map((s, i) => (
            <span key={s} className="absolute rounded-[4px] border border-[#5eb0ff]" style={{ width: `${s}%`, height: `${s * 0.66}%`, opacity: 0.25 + i * 0.22 }} />
          ))}
          <span className="absolute size-1 rounded-full bg-white shadow-[0_0_10px_3px_rgb(94_176_255/0.9)]" />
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
        <div className="absolute inset-0 flex items-center justify-center gap-[2px] bg-[#10131c] px-2">
          {bars.map((h, i) => (
            <span key={i} className="w-full max-w-[3px] rounded-full bg-[#8f8dff]" style={{ height: `${h * 0.6}%` }} />
          ))}
        </div>
      );
    case "fire":
      return <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_75%_at_50%_100%,#ffe08a_0%,#ff7a2e_32%,#7a1c06_62%,#0b0b0c_88%)]" />;
    case "leak":
      return (
        <div className="absolute inset-0 bg-[#0d0d10]">
          <div className="absolute -left-1/4 -top-1/4 h-[120%] w-[90%] rotate-12 bg-[radial-gradient(closest-side,rgb(255_150_80/0.95),rgb(255_80_120/0.35),transparent)]" />
        </div>
      );
    case "tool":
      return (
        <div className="absolute inset-0 flex flex-col justify-center gap-2 bg-[#14161a] px-2.5">
          {[72, 40, 58].map((w, i) => (
            <div key={i} className="relative h-[3px] rounded-full bg-white/15">
              <div className="h-full rounded-full bg-[#5eb0ff]" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
      );
  }
}
