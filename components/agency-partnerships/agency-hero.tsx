import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { agencyPartnershipsHero } from "@/content/agency-partnerships";

function HeroVisual() {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-sand-300 bg-white p-6 shadow-[0_40px_90px_rgb(11_70_80/0.14)]">
      <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Your design → our build → your brand</span>
      <div className="mt-4 flex flex-col gap-3">
        <div className="flex items-center justify-between rounded-xl border border-sand-200 px-4 py-3 text-[14px]">
          <span className="font-semibold text-brand-900">Your design · Homepage</span>
          <span className="text-muted">Figma / design files</span>
        </div>
        <div className="flex items-center justify-center text-brand-300" aria-hidden="true">↓</div>
        <div className="flex items-center justify-between rounded-xl border border-brand-900 bg-brand-900 px-4 py-3 text-[14px] text-white">
          <span className="font-semibold">Hero.tsx</span>
          <span className="text-brand-200">Built by RivoraTech</span>
        </div>
        <div className="flex items-center justify-center text-brand-300" aria-hidden="true">↓</div>
        <div className="flex items-center justify-between rounded-xl border border-sand-200 px-4 py-3 text-[14px]">
          <span className="font-semibold text-brand-900">staging.youragency.com</span>
          <span className="rounded-full bg-gold-400 px-2.5 py-1 text-[11px] font-bold text-brand-900">Delivered as [Your Agency]</span>
        </div>
      </div>
      <p className="m-0 mt-4 text-[13px] text-muted">Illustrative preview</p>
    </div>
  );
}

export function AgencyHero() {
  return (
    <section id="top" className="pt-10 pb-16">
      <Container className="flex flex-col gap-7">
        <Breadcrumb items={agencyPartnershipsHero.breadcrumb} />

        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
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

          <Reveal delay={120}>
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
