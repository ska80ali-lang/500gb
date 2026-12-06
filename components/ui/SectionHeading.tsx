import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  align?: "center" | "left";
  className?: string;
};

export function SectionHeading({ eyebrow, title, intro, id, align = "center", className = "" }: Props) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-accent">{eyebrow}</p>
      )}
      <h2 id={id} className="text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-fg sm:text-5xl md:text-[3.5rem]">
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed text-muted md:text-xl ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
