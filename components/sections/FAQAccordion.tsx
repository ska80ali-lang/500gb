"use client";

import { useState } from "react";
import { faqs } from "@/config/product";
import { FAQItem } from "@/components/ui/FAQItem";

/** One item open at a time. */
export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => (
        <FAQItem
          key={f.question}
          id={`faq-${i}`}
          number={i + 1}
          question={f.question}
          answer={f.answer}
          open={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? null : i)}
        />
      ))}
    </div>
  );
}
