import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { BundleOverviewSection } from "@/components/sections/BundleOverviewSection";
import { AssetShowcaseSection } from "@/components/sections/AssetShowcaseSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { CompatibilitySection } from "@/components/sections/CompatibilitySection";
import { AudienceSection } from "@/components/sections/AudienceSection";
import { BonusSection } from "@/components/sections/BonusSection";
import { OfferSection } from "@/components/sections/OfferSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { CheckoutNotice } from "@/components/ui/CheckoutNotice";
import { StickyMobileCTA } from "@/components/ui/StickyMobileCTA";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main" className="overflow-x-clip">
        <HeroSection />
        <StatsSection />
        <BundleOverviewSection />
        <AssetShowcaseSection />
        <BenefitsSection />
        <CompatibilitySection />
        <AudienceSection />
        <BonusSection />
        <OfferSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
      <StickyMobileCTA />
      <CheckoutNotice />
    </>
  );
}
