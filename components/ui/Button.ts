/** Shared button styles. One primary style for purchase actions, one quieter secondary style. */

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap select-none transition-[background-color,box-shadow,transform,color,border-color] duration-200 ease-out active:scale-[0.98] disabled:opacity-60";

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-7 text-base",
} as const;

const variants = {
  primary:
    "bg-accent text-ink hover:bg-[#ffd75c] shadow-[0_1px_0_0_rgb(255_255_255/0.5)_inset,0_10px_30px_-12px_rgb(246_201_69/0.6)] hover:shadow-glow",
  secondary: "border border-line-2 bg-white/[0.04] text-fg hover:bg-white/[0.08] hover:border-white/25",
  ghost: "text-fg hover:bg-white/[0.06]",
} as const;

export type ButtonSize = keyof typeof sizes;
export type ButtonVariant = keyof typeof variants;

export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}): string {
  return [base, sizes[size], variants[variant], className].filter(Boolean).join(" ");
}
