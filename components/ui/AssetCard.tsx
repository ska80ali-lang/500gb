import { ArrowDownRight } from "lucide-react";
import type { AssetCategory, CategoryId } from "@/config/product";
import { categoryIcons } from "@/components/sections/categoryIcons";
import { AssetArt, type ArtKind } from "./AssetArt";

const art: Record<CategoryId, ArtKind> = {
  transitions: "zoom",
  luts: "lut",
  sfx: "sfx",
  vfx: "fire",
  plugins: "tool",
};

export function AssetCard({ category, large = false }: { category: AssetCategory; large?: boolean }) {
  const Icon = categoryIcons[category.id];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-ink-2 transition-transform duration-300 hover:-translate-y-1">
      <div className={`relative m-2 overflow-hidden rounded-[18px] ${large ? "h-44 md:h-52" : "h-36 md:h-40"}`}>
        <AssetArt kind={art[category.id]} />
        <span className="absolute left-3 top-3 grid size-10 place-items-center rounded-xl bg-white/90 shadow-sm backdrop-blur" style={{ color: category.tint }}>
          <Icon aria-hidden className="size-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-5 pb-6 pt-3 md:px-6">
        <h3 className={`font-bold tracking-[-0.02em] text-fg ${large ? "text-2xl" : "text-xl"}`}>{category.name}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{category.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${category.shortName} examples`}>
          {category.examples.map((ex) => (
            <li
              key={ex}
              className="rounded-full px-2.5 py-1 text-[13px] font-medium"
              style={{ color: category.tint, background: `color-mix(in srgb, ${category.tint} 10%, white)` }}
            >
              {ex}
            </li>
          ))}
        </ul>
        <a href={`#preview-${category.id}`} className="mt-auto inline-flex items-center gap-1 self-start pt-5 text-sm font-semibold text-accent hover:underline">
          See preview
          <ArrowDownRight aria-hidden className="size-4" />
          <span className="sr-only">of {category.name}</span>
        </a>
      </div>
    </article>
  );
}
