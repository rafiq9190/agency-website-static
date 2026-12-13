import { AuditSection } from "@/components/home/audit-section";
import { ComparisonSection } from "@/components/home/comparison-section";
import { FaqSection } from "@/components/home/faq-section";
import { Hero } from "@/components/home/hero";
import { HomeParticles } from "@/components/home/home-particles";
import { IndustriesSection } from "@/components/home/industries-section";
import { IndustryMarquee } from "@/components/home/industry-marquee";
import { PainSection } from "@/components/home/pain-section";
import { PricingSection } from "@/components/home/pricing-section";
import { ProcessSection } from "@/components/home/process-section";
import { ReportSection } from "@/components/home/report-section";
import { ResultsSection } from "@/components/home/results-section";
import { ServicesSection } from "@/components/home/services-section";

export default function HomePage() {
  return (
    <HomeParticles>
      <Hero />
      <IndustryMarquee />
      <PainSection />
      <ServicesSection />
      <ComparisonSection />
      <ProcessSection />
      <ReportSection />
      <IndustriesSection />
      <ResultsSection />
      {/* <PricingSection /> */}
      <FaqSection />
      <AuditSection />
    </HomeParticles>
  );
}
