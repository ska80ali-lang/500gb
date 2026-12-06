import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { termsAndConditions } from "@/config/legal";

export const metadata: Metadata = {
  title: termsAndConditions.title,
  description: termsAndConditions.description,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage doc={termsAndConditions} />;
}
