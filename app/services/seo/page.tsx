import type { Metadata } from "next";
import { AuditSection } from "@/components/home/audit-section";
import { ChallengesSection } from "@/components/seo/challenges-section";
import { EcosystemSection } from "@/components/seo/ecosystem-section";
import { EngineeringSection } from "@/components/seo/engineering-section";
import { LabSection } from "@/components/seo/lab-section";
import { LocalSection } from "@/components/seo/local-section";
import { ModelsSection } from "@/components/seo/models-section";
import { ProcessSection } from "@/components/seo/process-section";
import { SeoFaqSection } from "@/components/seo/seo-faq-section";
import { SeoHero } from "@/components/seo/seo-hero";
import { ServicesSeoSection } from "@/components/seo/services-seo-section";
import { StartCtaSection } from "@/components/seo/start-cta-section";
import { ToolsSection } from "@/components/seo/tools-section";
import { TypesSection } from "@/components/seo/types-section";
import { WorkSection } from "@/components/seo/work-section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `SEO & Digital Growth | ${site.name}`,
  description:
    "Technical SEO, local search, content and measurement for US local businesses. Find what's holding a website back, fix it, and report the results honestly.",
};

export default function SeoPage() {
  return (
    <>
      <SeoHero />
      <ChallengesSection />
      <ServicesSeoSection />
      <LabSection />
      <LocalSection />
      <EcosystemSection />
      <TypesSection />
      <EngineeringSection />
      <ToolsSection />
      <AuditSection />
      <ModelsSection />
      <WorkSection />
      <ProcessSection />
      <SeoFaqSection />
      <StartCtaSection />
    </>
  );
}
