import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "./FAQAccordion";

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-title"
            align="left"
            eyebrow="FAQs"
            title={
              <>
                Questions, <span className="text-brand">answered.</span>
              </>
            }
            intro="Everything worth knowing before you get the bundle."
          />
        </div>
        <FAQAccordion />
      </div>
    </section>
  );
}
