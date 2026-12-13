import type { Metadata } from "next";
import { AiAutomationFaqSection } from "@/components/ai-automation/ai-automation-faq-section";
import { AiAutomationHero } from "@/components/ai-automation/ai-automation-hero";
import { CalculatorSection } from "@/components/ai-automation/calculator-section";
import { ChallengesSection } from "@/components/ai-automation/challenges-section";
import { CompareSection } from "@/components/ai-automation/compare-section";
import { ControlsSection } from "@/components/ai-automation/controls-section";
import { EcosystemSection } from "@/components/ai-automation/ecosystem-section";
import { ProcessSection } from "@/components/ai-automation/process-section";
import { SimulatorSection } from "@/components/ai-automation/simulator-section";
import { SolutionsSection } from "@/components/ai-automation/solutions-section";
import { StartCtaSection } from "@/components/ai-automation/start-cta-section";
import { TechSection } from "@/components/ai-automation/tech-section";
import { UsecasesSection } from "@/components/ai-automation/usecases-section";
import { WorkSection } from "@/components/ai-automation/work-section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `AI & Automation | ${site.name}`,
  description:
    "Connect your tools and automate the repetitive steps between them: capturing inquiries, sorting requests, updating systems and following up, with people in control.",
};

export default function AiAutomationPage() {
  return (
    <>
      <AiAutomationHero />
      <ChallengesSection />
      <SolutionsSection />
      <SimulatorSection />
      <CompareSection />
      <EcosystemSection />
      <UsecasesSection />
      <TechSection />
      <ControlsSection />
      <ProcessSection />
      <CalculatorSection />
      <WorkSection />
      <AiAutomationFaqSection />
      <StartCtaSection />
    </>
  );
}
