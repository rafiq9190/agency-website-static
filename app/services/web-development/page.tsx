import type { Metadata } from "next";
import { BenefitsSection } from "@/components/web-development/benefits-section";
import { CompareSection } from "@/components/web-development/compare-section";
import { FeaturesSection } from "@/components/web-development/features-section";
import { PathsSection } from "@/components/web-development/paths-section";
import { ProcessStepsSection } from "@/components/web-development/process-steps-section";
import { SelectorSection } from "@/components/web-development/selector-section";
import { StartCtaSection } from "@/components/web-development/start-cta-section";
import { TechSection } from "@/components/web-development/tech-section";
import { TypesSection } from "@/components/web-development/types-section";
import { WebDevFaqSection } from "@/components/web-development/web-dev-faq-section";
import { WebDevHero } from "@/components/web-development/web-dev-hero";
import { WorkSection } from "@/components/web-development/work-section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Web Development | ${site.name}`,
  description:
    "Fast, professional websites that turn visitors into inquiries. New site, redesign or new features, built on the right platform for your business.",
};

export default function WebDevelopmentPage() {
  return (
    <>
      <WebDevHero />
      <BenefitsSection />
      <PathsSection />
      <TypesSection />
      <CompareSection />
      <FeaturesSection />
      <TechSection />
      <WorkSection />
      <ProcessStepsSection />
      <SelectorSection />
      <WebDevFaqSection />
      <StartCtaSection />
    </>
  );
}
