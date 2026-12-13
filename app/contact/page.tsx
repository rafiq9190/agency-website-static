import type { Metadata } from "next";
import { AfterSection } from "@/components/contact/after-section";
import { AlternativesSection } from "@/components/contact/alternatives-section";
import { ContactFaqSection } from "@/components/contact/contact-faq-section";
import { ContactHero } from "@/components/contact/contact-hero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Contact | ${site.name}`,
  description: "Tell us about your project, or just say hello. We reply by email with questions or a time to talk.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <AlternativesSection />
      <AfterSection />
      <ContactFaqSection />
    </>
  );
}
