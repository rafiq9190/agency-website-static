import type { Metadata } from "next";
import { ChallengesSection } from "@/components/ecommerce/challenges-section";
import { EcommerceHero } from "@/components/ecommerce/ecommerce-hero";
import { EcosystemSection } from "@/components/ecommerce/ecosystem-section";
import { FaqSection } from "@/components/ecommerce/faq-section";
import { FunctionalitySection } from "@/components/ecommerce/functionality-section";
import { JourneySection } from "@/components/ecommerce/journey-section";
import { PlatformsSection } from "@/components/ecommerce/platforms-section";
import { ProcessSection } from "@/components/ecommerce/process-section";
import { QualitySection } from "@/components/ecommerce/quality-section";
import { SelectorSection } from "@/components/ecommerce/selector-section";
import { StagesSection } from "@/components/ecommerce/stages-section";
import { StartCtaSection } from "@/components/ecommerce/start-cta-section";
import { TypesSection } from "@/components/ecommerce/types-section";
import { WorkSection } from "@/components/ecommerce/work-section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `E-commerce | ${site.name}`,
  description:
    "Stores that are easy to shop and easy to run. Launch a new store, fix the one you have, migrate platforms or add advanced features.",
};

export default function EcommercePage() {
  return (
    <>
      <EcommerceHero />
      <ChallengesSection />
      <StagesSection />
      <PlatformsSection />
      <JourneySection />
      <FunctionalitySection />
      <EcosystemSection />
      <TypesSection />
      <QualitySection />
      <WorkSection />
      <ProcessSection />
      <SelectorSection />
      <FaqSection />
      <StartCtaSection />
    </>
  );
}
