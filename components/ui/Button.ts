/** Shared button styles. One primary style for purchase actions, one quieter secondary style. */

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap select-none transition-[background-color,box-shadow,transform,color,border-color] duration-200 ease-out active:scale-[0.98] disabled:opacity-60";

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-7 text-base",
} as const;

const variants = {
  primary: "bg-accent text-white hover:bg-accent-hover shadow-[0_8px_24px_-12px_rgb(0_113_227/0.6)] hover:shadow-glow",
  secondary: "border border-line-2 bg-white text-fg hover:bg-black/[0.03] hover:border-black/25",
  ghost: "text-fg hover:bg-black/[0.04]",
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
