import type { Metadata } from "next";
import { ArchitectureSection } from "@/components/mvp/architecture-section";
import { BusinessSection } from "@/components/mvp/business-section";
import { ChallengesSection } from "@/components/mvp/challenges-section";
import { CompareSection } from "@/components/mvp/compare-section";
import { EngineeringSection } from "@/components/mvp/engineering-section";
import { MethodSection } from "@/components/mvp/method-section";
import { ModelsSection } from "@/components/mvp/models-section";
import { MvpFaqSection } from "@/components/mvp/mvp-faq-section";
import { MvpHero } from "@/components/mvp/mvp-hero";
import { OwnershipSection } from "@/components/mvp/ownership-section";
import { PlannerSection } from "@/components/mvp/planner-section";
import { PrioritizeSection } from "@/components/mvp/prioritize-section";
import { ProcessSection } from "@/components/mvp/process-section";
import { ScopeSection } from "@/components/mvp/scope-section";
import { ServicesMvpSection } from "@/components/mvp/services-mvp-section";
import { StartCtaSection } from "@/components/mvp/start-cta-section";
import { TypesSection } from "@/components/mvp/types-section";
import { ValidationSection } from "@/components/mvp/validation-section";
import { WhatSection } from "@/components/mvp/what-section";
import { WorkSection } from "@/components/mvp/work-section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `MVP Development | ${site.name}`,
  description:
    "We help founders and businesses turn ideas into focused, well-built first products: the smallest version that real users can use, pay for and learn from, on a foundation that can grow.",
};

export default function MvpPage() {
  return (
    <>
      <MvpHero />
      <ChallengesSection />
      <WhatSection />
      <ServicesMvpSection />
      <ScopeSection />
      <TypesSection />
      <CompareSection />
      <ValidationSection />
      <PrioritizeSection />
      <ArchitectureSection />
      <BusinessSection />
      <EngineeringSection />
      <ProcessSection />
      <MethodSection />
      <ModelsSection />
      <WorkSection />
      <OwnershipSection />
      <PlannerSection />
      <MvpFaqSection />
      <StartCtaSection />
    </>
  );
}
