import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { headlessCmsHero } from "@/content/headless-cms";

function HeroVisual() {
  const { visual } = headlessCmsHero;

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl bg-brand-900 shadow-[0_40px_90px_rgb(11_70_80/0.18)]">
        <div className="flex items-center justify-between gap-3 bg-brand-500 px-4 py-3">
          <span className="font-mono text-[11px] text-brand-200">{visual.system}</span>
          <span className="flex items-center gap-1.5 rounded-full bg-brand-900/40 px-2.5 py-1 text-[10px] text-white">
            <span className="size-[6px] rounded-full bg-gold-400" />
            {visual.status}
          </span>
        </div>
        <div className="flex flex-col gap-2.5 bg-white p-4">
          <span className="font-mono text-[10px] tracking-[0.08em] text-brand-500 uppercase">Headline</span>
          <p className="m-0 rounded-lg border border-sand-200 px-3 py-2.5 text-[14px] font-medium text-brand-900">
            {visual.headline}
          </p>
          <span className="self-end rounded-full bg-brand-900 px-3 py-1.5 text-[10px] font-semibold text-white">
            Publish
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2 border-t border-sand-300 bg-brand-900 px-4 py-3">
          {visual.outputs.map((out, i) => (
            <div key={out} className="flex flex-col gap-1">
              <span
                className={`font-mono text-[9px] tracking-[0.05em] uppercase ${i === 0 ? "text-brand-200" : "text-brand-subtle"}`}
              >
                {out}
              </span>
              <span className="text-[10px] font-semibold text-white">{visual.headline}</span>
            </div>
          ))}
        </div>
      </div>
      <span className="absolute top-3 left-3 rounded-full border border-white/40 bg-brand-900/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-white uppercase backdrop-blur">
        Illustrative · fictional brand
      </span>
    </div>
  );
}

export function HeadlessCmsHero() {
  return (
    <section id="top" className="pt-10 pb-16">
      <Container className="flex flex-col gap-7">
        <Breadcrumb items={headlessCmsHero.breadcrumb} />

        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="flex flex-col gap-5">
            <span className="text-[13px] font-semibold tracking-[0.08em] text-brand-500 uppercase">
              {headlessCmsHero.eyebrow}
            </span>
            <Heading variant="display" className="max-w-[560px]">
              {headingText({ title: headlessCmsHero.title, accent: headlessCmsHero.titleAccent })}
            </Heading>
            <p className="m-0 max-w-[520px] text-[19px] leading-relaxed text-muted">{headlessCmsHero.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={headlessCmsHero.primaryCta.href} size="lg" pulse arrow className="font-bold">
                {headlessCmsHero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={headlessCmsHero.secondaryCta.href} variant="outline" size="lg">
                {headlessCmsHero.secondaryCta.label}
              </ButtonLink>
            </div>
            <p className="m-0 text-[15px] text-muted">{headlessCmsHero.agencyNote}</p>
          </Reveal>

          <Reveal delay={120}>
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
