import { product } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AssetCard } from "@/components/ui/AssetCard";

export function BundleOverviewSection() {
  return (
    <section id="inside" aria-labelledby="inside-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="inside-title"
          eyebrow="What’s inside"
          title={
            <>
              Five categories. <span className="text-brand">One library.</span>
            </>
          }
          intro="The resources editors reach for most — from the first cut to the final sound hit — collected in one bundle."
        />
        <ul className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-6">
          {product.categories.map((c, i) => (
            <li key={c.id} className={`reveal ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
              <AssetCard category={c} large={i < 2} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
