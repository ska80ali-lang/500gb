import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { AssetShowcaseSection } from "@/components/sections/AssetShowcaseSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { CompatibilitySection } from "@/components/sections/CompatibilitySection";
import { AudienceSection } from "@/components/sections/AudienceSection";
import { OfferSection } from "@/components/sections/OfferSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { CheckoutNotice } from "@/components/ui/CheckoutNotice";
import { StickyMobileCTA } from "@/components/ui/StickyMobileCTA";
import { ViewContentTracker } from "@/components/analytics/ViewContentTracker";

export default function HomePage() {
  // A real wrapper element lets Next.js scroll to the top when someone returns
  // to this page from a policy page (it scrolls the first element into view).
  return (
    <div>
      <Header />
      <main id="main" className="overflow-x-clip">
        <HeroSection />
        <StatsSection />
        <AssetShowcaseSection />
        <BenefitsSection />
        <CompatibilitySection />
        <AudienceSection />
        <OfferSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
      <StickyMobileCTA />
      <CheckoutNotice />
      <ViewContentTracker />
    </div>
  );
}
