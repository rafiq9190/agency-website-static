import type { Metadata } from "next";
import { ArchitectureSection } from "@/components/custom-software/architecture-section";
import { BuilderSection } from "@/components/custom-software/builder-section";
import { ChallengesSection } from "@/components/custom-software/challenges-section";
import { CompareSection } from "@/components/custom-software/compare-section";
import { CustomSoftwareHero } from "@/components/custom-software/custom-software-hero";
import { EngineeringSection } from "@/components/custom-software/engineering-section";
import { FaqSection } from "@/components/custom-software/faq-section";
import { IndustriesSection } from "@/components/custom-software/industries-section";
import { PlannerSection } from "@/components/custom-software/planner-section";
import { ProcessSection } from "@/components/custom-software/process-section";
import { QualitySection } from "@/components/custom-software/quality-section";
import { SolutionsSection } from "@/components/custom-software/solutions-section";
import { StartCtaSection } from "@/components/custom-software/start-cta-section";
import { WorkSection } from "@/components/custom-software/work-section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Custom Software | ${site.name}`,
  description:
    "Portals, dashboards and internal tools that fit how your business works. Replace spreadsheets and disconnected software with one platform.",
};

export default function CustomSoftwarePage() {
  return (
    <>
      <CustomSoftwareHero />
      <ChallengesSection />
      <SolutionsSection />
      <BuilderSection />
      <ArchitectureSection />
      <CompareSection />
      <IndustriesSection />
      <EngineeringSection />
      <QualitySection />
      <WorkSection />
      <ProcessSection />
      <PlannerSection />
      <FaqSection />
      <StartCtaSection />
    </>
  );
}
