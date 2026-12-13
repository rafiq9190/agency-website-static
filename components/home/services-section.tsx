import { Card, CardFooter, CardTag } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Icon } from "@/components/ui/icons";
import { BulletList } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { services, type Service } from "@/content/home";
import { ServiceShowcase } from "./service-showcase";

function ServiceCard({ service }: { service: Service }) {
  return (
    <Card as="a" href={service.href} interactive>
      <span className="flex size-[52px] items-center justify-center rounded-[14px] bg-brand-100 text-brand-400">
        <Icon name={service.icon} size={26} />
      </span>
      <CardTag>{service.tag}</CardTag>
      <Heading variant="h5" as="h3" className="font-extrabold">
        {service.title}
      </Heading>
      <BulletList items={service.points} className="flex-1" />
      <CardFooter start={service.price} end="Learn more" />
    </Card>
  );
}

export function ServicesSection() {
  return (
    <Section id="services" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={services.intro} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
        <Reveal>
          <ServiceShowcase />
        </Reveal>
        {services.items.map((service, i) => (
          <Reveal key={service.tag} delay={(i % 3) * 80}>
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
