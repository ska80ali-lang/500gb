import type { Metadata } from "next";
import { PolicyPlaceholder } from "@/components/layout/PolicyPlaceholder";

// PLACEHOLDER — replace with the owner’s real Refund Policy before launch.
export const metadata: Metadata = {
  title: "Refund Policy",
  robots: { index: false, follow: true },
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return <PolicyPlaceholder title="Refund Policy" />;
}
