import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { customSoftwareHero } from "@/content/custom-software";

function HeroVisual() {
  const { visual } = customSoftwareHero;

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl bg-brand-900 shadow-[0_40px_90px_rgb(11_70_80/0.18)]">
        <div className="flex h-8 items-center gap-1.5 bg-brand-500 px-3">
          <span className="size-[9px] rounded-full bg-brand-700" />
          <span className="size-[9px] rounded-full bg-brand-700" />
          <span className="size-[9px] rounded-full bg-brand-700" />
          <span className="ml-3 rounded-md bg-brand-900 px-2.5 py-[3px] font-mono text-[11px] text-brand-200">
            {visual.url}
          </span>
        </div>
        <div className="flex flex-col gap-4 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-bold text-brand-900">{visual.brand}</span>
            <span className="rounded-full bg-brand-900 px-3 py-1.5 text-[10px] text-white">{visual.cta}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="flex min-w-[200px] flex-1 flex-col justify-center gap-2">
              <span className="text-[9px] font-bold tracking-[0.1em] text-brand-500 uppercase">{visual.tagline}</span>
              <span className="font-display text-xl leading-tight font-semibold text-brand-900">{visual.headline}</span>
              <span className="self-start rounded-full bg-brand-500 px-3 py-[7px] text-[10px] font-semibold text-white">
                {visual.cta}
              </span>
            </div>
            <div className="h-[118px] min-w-[140px] flex-1 rounded-xl bg-brand-100" />
          </div>
          <div className="flex items-center justify-between rounded-lg bg-brand-50 px-3.5 py-3">
            <span className="text-[12px] font-semibold text-brand-900">{visual.stat.name}</span>
            <span className="text-[12px] font-semibold text-brand-500">{visual.stat.value}</span>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2 border-t border-sand-300 bg-brand-900 px-4 py-3">
          {visual.steps.map((step, i) => (
            <span
              key={step}
              className={`font-mono text-[10px] tracking-[0.06em] uppercase ${i === 0 ? "text-brand-200" : "text-brand-subtle"}`}
            >
              {step}
            </span>
          ))}
        </div>
      </div>
      <span className="absolute top-3 left-3 rounded-full border border-white/40 bg-brand-900/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-white uppercase backdrop-blur">
        Illustrative concept
      </span>
    </div>
  );
}

export function CustomSoftwareHero() {
  return (
    <section id="top" className="pt-10 pb-16">
      <Container className="flex flex-col gap-7">
        <Breadcrumb items={customSoftwareHero.breadcrumb} />

        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="flex flex-col gap-5">
            <span className="text-[13px] font-semibold tracking-[0.08em] text-brand-500 uppercase">
              {customSoftwareHero.eyebrow}
            </span>
            <Heading variant="display" className="max-w-[620px]">
              {headingText({ title: customSoftwareHero.title, accent: customSoftwareHero.titleAccent })}
            </Heading>
            <p className="m-0 max-w-[520px] text-[19px] leading-relaxed text-muted">{customSoftwareHero.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={customSoftwareHero.primaryCta.href} size="lg" pulse arrow className="font-bold">
                {customSoftwareHero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={customSoftwareHero.secondaryCta.href} variant="outline" size="lg">
                {customSoftwareHero.secondaryCta.label}
              </ButtonLink>
            </div>
            <p className="m-0 text-[15px] text-muted">{customSoftwareHero.agencyNote}</p>
          </Reveal>

          <Reveal delay={120}>
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
