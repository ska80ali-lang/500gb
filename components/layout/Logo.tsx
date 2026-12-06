import { site } from "@/config/site";

/** Text wordmark with a small storage-inspired glyph. */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden
        className="grid h-7 min-w-7 place-items-center rounded-[8px] bg-accent px-1.5 text-[11px] font-bold tracking-tight text-ink shadow-[0_0_0_1px_rgb(255_255_255/0.25)_inset]"
      >
        500
      </span>
      <span className={`font-semibold tracking-[-0.01em] text-fg ${compact ? "text-[15px]" : "text-base"}`}>
        {site.brand}
      </span>
    </span>
  );
}
