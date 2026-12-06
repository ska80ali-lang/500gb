import type { Metadata } from "next";
import { PolicyPlaceholder } from "@/components/layout/PolicyPlaceholder";

// PLACEHOLDER — replace with the owner’s real Privacy Policy before launch.
export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false, follow: true },
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <PolicyPlaceholder title="Privacy Policy" />;
}
