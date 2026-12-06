import { BriefcaseBusiness, Building, Smartphone, Sprout, Tv, UserRound } from "lucide-react";
import { product } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [BriefcaseBusiness, Smartphone, Tv, UserRound, Sprout, Building];

export function AudienceSection() {
  return (
    <section id="audience" aria-labelledby="audience-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="audience-title"
          eyebrow="Who it’s for"
          title="Made for people who edit."
          intro="Whether you cut reels on your phone or deliver client projects, the bundle gives you more resources to work with. It complements your editing skills — it doesn’t replace them."
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          {product.audience.map((a, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={a.title} className="bg-white p-6 transition-colors hover:bg-ink-2 md:p-8">
                <Icon aria-hidden className="size-6 text-accent" />
                <h3 className="mt-5 text-lg font-semibold text-fg md:text-xl">{a.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{a.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
