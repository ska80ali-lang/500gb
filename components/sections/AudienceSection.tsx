import { BriefcaseBusiness, Building, Smartphone, Sprout, Tv, UserRound } from "lucide-react";
import { product } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";

const items = [
  { icon: BriefcaseBusiness, color: "#0071e3" },
  { icon: Smartphone, color: "#d93a1f" },
  { icon: Tv, color: "#c2620a" },
  { icon: UserRound, color: "#5e5ce6" },
  { icon: Sprout, color: "#248a3d" },
  { icon: Building, color: "#0e7c72" },
];

export function AudienceSection() {
  return (
    <section id="audience" aria-labelledby="audience-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="audience-title"
          eyebrow="Who it’s for"
          title={
            <>
              Made for <span className="text-brand">people who edit.</span>
            </>
          }
          intro="Whether you cut reels on your phone or deliver client projects, you get more resources to work with. It complements your editing skills — it doesn’t replace them."
        />
        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
          {product.audience.map((a, i) => {
            const { icon: Icon, color } = items[i % items.length];
            return (
              <li key={a.title} className="reveal flex gap-4 rounded-3xl bg-ink-2 p-5 md:p-6">
                <span
                  className="grid size-12 shrink-0 place-items-center rounded-2xl"
                  style={{ color, background: `color-mix(in srgb, ${color} 12%, white)` }}
                >
                  <Icon aria-hidden className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg font-bold tracking-[-0.01em] text-fg">{a.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{a.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
