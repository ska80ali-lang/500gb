import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  align?: "center" | "left";
  /** Use on dark (.stage) sections. */
  dark?: boolean;
  className?: string;
};

export function SectionHeading({ eyebrow, title, intro, id, align = "center", dark = false, className = "" }: Props) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <p className={`mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] ${dark ? "text-[#2997ff]" : "text-accent"}`}>{eyebrow}</p>
      )}
      <h2
        id={id}
        className={`text-[2rem] leading-[1.06] font-bold tracking-[-0.035em] sm:text-5xl md:text-[3.5rem] ${dark ? "text-white" : "text-fg"}`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-4 text-[17px] leading-relaxed md:text-xl ${dark ? "text-[#a1a1a6]" : "text-muted"} ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
