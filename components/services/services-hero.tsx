import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { ServiceHub } from "@/components/services/service-art";
import { serviceDetails, servicesHero } from "@/content/services";
import { site } from "@/content/site";

export function ServicesHero() {
  return (
    <section id="top" className="pb-16 pt-10">
      <Container className="flex flex-col gap-7">
        <Breadcrumb items={servicesHero.breadcrumb} />

        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="flex flex-col gap-5">
            <Heading variant="display" className="max-w-[900px]">
              {headingText({ title: servicesHero.title, accent: servicesHero.titleAccent, end: servicesHero.titleEnd })}
            </Heading>
            <p className="m-0 max-w-[540px] text-[19px] leading-relaxed text-muted">{servicesHero.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={site.primaryCta.href} size="lg" pulse arrow className="font-bold">
                {site.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={servicesHero.secondaryCta.href} variant="outline" size="lg">
                {servicesHero.secondaryCta.label}
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/illustrations/services-hero.svg"
              alt=""
              width={640}
              height={480}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full scale-110 object-contain opacity-30 md:block"
            />
            <ServiceHub services={serviceDetails} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
