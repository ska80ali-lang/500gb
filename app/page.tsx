import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { AssetShowcaseSection } from "@/components/sections/AssetShowcaseSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { CompatibilitySection } from "@/components/sections/CompatibilitySection";
import { AudienceSection } from "@/components/sections/AudienceSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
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
        <AssetShowcaseSection />
        <BenefitsSection />
        <CompatibilitySection />
        <AudienceSection />
        <HowItWorksSection />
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
