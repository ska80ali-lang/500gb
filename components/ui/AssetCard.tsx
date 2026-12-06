import { ArrowDownRight } from "lucide-react";
import type { AssetCategory } from "@/config/product";
import { categoryIcons } from "@/components/sections/categoryIcons";

export function AssetCard({ category, large = false }: { category: AssetCategory; large?: boolean }) {
  const Icon = categoryIcons[category.id];
  return (
    <article
      className="surface group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-black/15 md:p-8"
      style={{ ["--tint" as string]: category.tint }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.08] blur-3xl transition-opacity duration-300 group-hover:opacity-[0.14]"
        style={{ background: category.tint }}
      />
      <span
        className="grid size-12 place-items-center rounded-2xl"
        style={{ background: `color-mix(in srgb, ${category.tint} 10%, white)`, color: category.tint }}
      >
        <Icon aria-hidden className="size-6" />
      </span>
      <h3 className={`mt-6 font-semibold tracking-[-0.02em] text-fg ${large ? "text-2xl md:text-[1.75rem]" : "text-xl md:text-2xl"}`}>
        {category.name}
      </h3>
      <p className="mt-2.5 text-[15px] leading-relaxed text-muted md:text-base">{category.description}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${category.shortName} examples`}>
        {category.examples.map((ex) => (
          <li key={ex} className="rounded-full bg-ink-2 px-3 py-1.5 text-[13px] text-fg/85">
            {ex}
          </li>
        ))}
      </ul>
      <a
        href={`#preview-${category.id}`}
        className="mt-auto inline-flex items-center gap-1.5 self-start pt-7 text-sm font-medium text-accent hover:underline"
      >
        See preview
        <ArrowDownRight aria-hidden className="size-4" style={{ color: category.tint }} />
        <span className="sr-only">of {category.name}</span>
      </a>
    </article>
  );
}
