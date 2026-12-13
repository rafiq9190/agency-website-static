import type { Metadata } from "next";
import { AgenciesSection } from "@/components/headless-cms/agencies-section";
import { ArchitectureSection } from "@/components/headless-cms/architecture-section";
import { ChallengesSection } from "@/components/headless-cms/challenges-section";
import { CompareSection } from "@/components/headless-cms/compare-section";
import { EditorSection } from "@/components/headless-cms/editor-section";
import { EngineeringSection } from "@/components/headless-cms/engineering-section";
import { ExplainSection } from "@/components/headless-cms/explain-section";
import { HeadlessCmsFaqSection } from "@/components/headless-cms/headless-cms-faq-section";
import { HeadlessCmsHero } from "@/components/headless-cms/headless-cms-hero";
import { IndustriesSection } from "@/components/headless-cms/industries-section";
import { MigrationSection } from "@/components/headless-cms/migration-section";
import { PlatformsSection } from "@/components/headless-cms/platforms-section";
import { ProcessSection } from "@/components/headless-cms/process-section";
import { RecommendSection } from "@/components/headless-cms/recommend-section";
import { SeoHeadlessSection } from "@/components/headless-cms/seo-headless-section";
import { ServicesCmsSection } from "@/components/headless-cms/services-cms-section";
import { StartCtaSection } from "@/components/headless-cms/start-cta-section";
import { StudioSection } from "@/components/headless-cms/studio-section";
import { WorkSection } from "@/components/headless-cms/work-section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Headless CMS | ${site.name}`,
  description:
    "Structured content, a CMS your team enjoys using, and fast front-ends for your website, app and every other channel. We design, build and migrate headless platforms.",
};

export default function HeadlessCmsPage() {
  return (
    <>
      <HeadlessCmsHero />
      <ChallengesSection />
      <ExplainSection />
      <PlatformsSection />
      <ServicesCmsSection />
      <StudioSection />
      <ArchitectureSection />
      <CompareSection />
      <IndustriesSection />
      <EditorSection />
      <MigrationSection />
      <EngineeringSection />
      <SeoHeadlessSection />
      <AgenciesSection />
      <WorkSection />
      <ProcessSection />
      <RecommendSection />
      <HeadlessCmsFaqSection />
      <StartCtaSection />
    </>
  );
}
