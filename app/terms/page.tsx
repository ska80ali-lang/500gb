import type { Metadata } from "next";
import { PolicyPlaceholder } from "@/components/layout/PolicyPlaceholder";

// PLACEHOLDER — replace with the owner’s real Terms & Conditions before launch.
export const metadata: Metadata = {
  title: "Terms & Conditions",
  robots: { index: false, follow: true },
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <PolicyPlaceholder title="Terms & Conditions" />;
}
