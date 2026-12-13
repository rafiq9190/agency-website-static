import type { Metadata } from "next";
import { AgencyFaqSection } from "@/components/agency-partnerships/agency-faq-section";
import { AgencyHero } from "@/components/agency-partnerships/agency-hero";
import { CapabilitiesSection } from "@/components/agency-partnerships/capabilities-section";
import { ChallengesSection } from "@/components/agency-partnerships/challenges-section";
import { GrowSection } from "@/components/agency-partnerships/grow-section";
import { ModelsSection } from "@/components/agency-partnerships/models-section";
import { PartnerSection } from "@/components/agency-partnerships/partner-section";
import { PrinciplesSection } from "@/components/agency-partnerships/principles-section";
import { ProcessSection } from "@/components/agency-partnerships/process-section";
import { WorkSection } from "@/components/agency-partnerships/work-section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Agency Partnerships | ${site.name}`,
  description:
    "White-label, overflow and specialist development support for digital, SEO and marketing agencies. Your designs, built under your brand.",
};

export default function AgencyPartnershipsPage() {
  return (
    <>
      <AgencyHero />
      <ChallengesSection />
      <ModelsSection />
      <CapabilitiesSection />
      <ProcessSection />
      <PrinciplesSection />
      <GrowSection />
      <WorkSection />
      <AgencyFaqSection />
      <PartnerSection />
    </>
  );
}
