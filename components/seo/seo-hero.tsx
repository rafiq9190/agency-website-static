import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { seoHero } from "@/content/seo";

function HeroVisual() {
  const { visual } = seoHero;

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl bg-brand-900 shadow-[0_40px_90px_rgb(11_70_80/0.18)]">
        <div className="flex items-center justify-between gap-3 bg-brand-500 px-4 py-3">
          <span className="font-mono text-[11px] text-brand-200">{visual.label}</span>
          <span className="rounded-full bg-brand-900/40 px-2.5 py-1 text-[10px] text-white">{visual.metric}</span>
        </div>
        <ul className="m-0 flex flex-col gap-0 p-0">
          {visual.items.map((item, i) => (
            <li
              key={item}
              className="flex items-center gap-2.5 border-t border-white/10 px-4 py-3.5 text-[14px] font-medium text-white first:border-t-0"
            >
              <span className={`size-[7px] shrink-0 rounded-full ${i % 2 === 0 ? "bg-success-300" : "bg-gold-400"}`} />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <span className="absolute top-3 left-3 rounded-full border border-white/40 bg-brand-900/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-white uppercase backdrop-blur">
        Illustrative · fictional brand
      </span>
    </div>
  );
}

export function SeoHero() {
  return (
    <section id="top" className="pt-10 pb-16">
      <Container className="flex flex-col gap-7">
        <Breadcrumb items={seoHero.breadcrumb} />

        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="flex flex-col gap-5">
            <span className="text-[13px] font-semibold tracking-[0.08em] text-brand-500 uppercase">{seoHero.eyebrow}</span>
            <Heading variant="display" className="max-w-[560px]">
              {headingText({ title: seoHero.title, accent: seoHero.titleAccent })}
            </Heading>
            <p className="m-0 max-w-[520px] text-[19px] leading-relaxed text-muted">{seoHero.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={seoHero.primaryCta.href} size="lg" pulse arrow className="font-bold">
                {seoHero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={seoHero.secondaryCta.href} variant="outline" size="lg">
                {seoHero.secondaryCta.label}
              </ButtonLink>
            </div>
            <p className="m-0 text-[15px] text-muted">{seoHero.agencyNote}</p>
          </Reveal>

          <Reveal delay={120}>
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
