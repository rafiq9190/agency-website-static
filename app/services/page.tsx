import type { Metadata } from "next";
import { AuditSection } from "@/components/home/audit-section";
import { PickSection } from "@/components/services/pick-section";
import { ServiceDetailSection } from "@/components/services/service-detail-section";
import { ServicesHero } from "@/components/services/services-hero";
import { ServicesLineup } from "@/components/services/service-art";
import { TogetherSection } from "@/components/services/together-section";
import { serviceDetails } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Services | ${site.name}`,
  description:
    "Local SEO, website development, paid ads, social media and mobile apps for US local businesses, all run by one team.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <PickSection />
      {serviceDetails.map((service, i) => (
        <ServiceDetailSection
          key={service.id}
          service={service}
          tone={i % 2 === 0 ? "cream" : "wash"}
          reverse={i % 2 === 1}
        />
      ))}
      <TogetherSection />
      <AuditSection
        visual={
          <ServicesLineup
            icons={serviceDetails.map((s) => s.icon)}
            tone="dark"
            className="mx-auto w-full max-w-[520px]"
          />
        }
      />
    </>
  );
}
