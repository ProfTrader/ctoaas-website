import { Hero } from "@/components/sections/Hero";
import { SocialProof } from "@/components/sections/SocialProof";
import { TinkeringSection } from "@/components/sections/TinkeringSection";
import { FeaturePillars } from "@/components/sections/FeaturePillars";
import { DashboardShowcase } from "@/components/sections/DashboardShowcase";
import { YourHouseYourRules } from "@/components/sections/YourHouseYourRules";
import { FullLifecycle } from "@/components/sections/FullLifecycle";
import { OutshineBlock } from "@/components/sections/OutshineBlock";
import { PlansTeaser } from "@/components/sections/PlansTeaser";
import { MarketplaceTeaser } from "@/components/sections/MarketplaceTeaser";
import { Testimonials } from "@/components/sections/Testimonials";
import { SecurityCompliance } from "@/components/sections/SecurityCompliance";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <TinkeringSection />
      <FeaturePillars />
      <DashboardShowcase />
      <YourHouseYourRules />
      <FullLifecycle />
      <OutshineBlock />
      <PlansTeaser />
      <MarketplaceTeaser />
      <Testimonials />
      <SecurityCompliance />
      <FAQ />
      <FinalCTA />
    </>
  );
}
