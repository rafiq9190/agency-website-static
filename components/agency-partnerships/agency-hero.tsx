import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { agencyPartnershipsHero } from "@/content/agency-partnerships";

function HeroVisual() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/illustrations/agency-hero.svg"
      alt=""
      width={640}
      height={480}
      className="mx-auto h-auto w-full max-w-[480px]"
    />
  );
}

export function AgencyHero() {
  return (
    <section id="top" className="pt-10 pb-16">
      <Container className="flex flex-col gap-7">
        <Breadcrumb items={agencyPartnershipsHero.breadcrumb} />

        <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="flex flex-col gap-5">
            <span className="text-[13px] font-semibold tracking-[0.08em] text-brand-500 uppercase">{agencyPartnershipsHero.eyebrow}</span>
            <Heading variant="display" className="max-w-[560px]">
              {headingText({ title: agencyPartnershipsHero.title, accent: agencyPartnershipsHero.titleAccent })}
            </Heading>
            <p className="m-0 max-w-[520px] text-[19px] leading-relaxed text-muted">{agencyPartnershipsHero.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={agencyPartnershipsHero.primaryCta.href} size="lg" pulse arrow className="font-bold">
                {agencyPartnershipsHero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={agencyPartnershipsHero.secondaryCta.href} variant="outline" size="lg">
                {agencyPartnershipsHero.secondaryCta.label}
              </ButtonLink>
            </div>
            <p className="m-0 flex items-center gap-2.5 text-[15px] text-muted">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-gold-400" />
              {agencyPartnershipsHero.note}
            </p>
          </Reveal>

          <Reveal delay={120} className="hidden min-w-0 md:block">
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
