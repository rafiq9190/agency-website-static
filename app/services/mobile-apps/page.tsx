import type { Metadata } from "next";
import { ArchitectureSection } from "@/components/mobile-apps/architecture-section";
import { ChallengesSection } from "@/components/mobile-apps/challenges-section";
import { CompareSection } from "@/components/mobile-apps/compare-section";
import { DesignSection } from "@/components/mobile-apps/design-section";
import { EngineeringSection } from "@/components/mobile-apps/engineering-section";
import { ExtendSection } from "@/components/mobile-apps/extend-section";
import { FeaturesSection } from "@/components/mobile-apps/features-section";
import { LabSection } from "@/components/mobile-apps/lab-section";
import { MobileAppsHero } from "@/components/mobile-apps/mobile-apps-hero";
import { MobileFaqSection } from "@/components/mobile-apps/mobile-faq-section";
import { PlannerSection } from "@/components/mobile-apps/planner-section";
import { ProcessSection } from "@/components/mobile-apps/process-section";
import { QualitySection } from "@/components/mobile-apps/quality-section";
import { ServicesMobSection } from "@/components/mobile-apps/services-mob-section";
import { StartCtaSection } from "@/components/mobile-apps/start-cta-section";
import { StartupsSection } from "@/components/mobile-apps/startups-section";
import { TypesSection } from "@/components/mobile-apps/types-section";
import { WorkSection } from "@/components/mobile-apps/work-section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Mobile App Development | ${site.name}`,
  description:
    "iOS and Android apps, progressive web apps and mobile extensions of the software you already use, connected to a reliable backend from day one.",
};

export default function MobileAppsPage() {
  return (
    <>
      <MobileAppsHero />
      <ChallengesSection />
      <ServicesMobSection />
      <LabSection />
      <CompareSection />
      <TypesSection />
      <ArchitectureSection />
      <FeaturesSection />
      <DesignSection />
      <EngineeringSection />
      <ExtendSection />
      <QualitySection />
      <WorkSection />
      <ProcessSection />
      <PlannerSection />
      <StartupsSection />
      <MobileFaqSection />
      <StartCtaSection />
    </>
  );
}
