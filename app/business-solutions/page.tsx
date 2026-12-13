import type { Metadata } from "next";
import { BusinessFaqSection } from "@/components/business-solutions/business-faq-section";
import { BusinessHero } from "@/components/business-solutions/business-hero";
import { BusinessWorkSection } from "@/components/business-solutions/business-work-section";
import { BuildSection } from "@/components/business-solutions/build-section";
import { ChallengesSection } from "@/components/business-solutions/challenges-section";
import { ProcessSection } from "@/components/business-solutions/process-section";
import { SolutionsSection } from "@/components/business-solutions/solutions-section";
import { StartSection } from "@/components/business-solutions/start-section";
import { WhySection } from "@/components/business-solutions/why-section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Business Solutions | ${site.name}`,
  description:
    "Websites, redesigns and digital solutions for local businesses: launch a first site, redesign an existing one, or expand with e-commerce, booking and integrations.",
};

export default function BusinessSolutionsPage() {
  return (
    <>
      <BusinessHero />
      <ChallengesSection />
      <SolutionsSection />
      <BuildSection />
      <BusinessWorkSection />
      <ProcessSection />
      <WhySection />
      <BusinessFaqSection />
      <StartSection />
    </>
  );
}
