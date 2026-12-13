import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { businessSolutionsHero } from "@/content/business-solutions";

function HeroVisual() {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-sand-300 bg-white p-6 shadow-[0_40px_90px_rgb(11_70_80/0.14)]">
      <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Your website → your growth</span>
      <div className="mt-4 flex flex-col gap-3">
        <div className="flex items-center justify-between rounded-xl border border-sand-200 px-4 py-3 text-[14px]">
          <span className="font-semibold text-brand-900">Launch</span>
          <span className="text-muted">A first website customers trust</span>
        </div>
        <div className="flex items-center justify-center text-brand-300" aria-hidden="true">↓</div>
        <div className="flex items-center justify-between rounded-xl border border-sand-200 px-4 py-3 text-[14px]">
          <span className="font-semibold text-brand-900">Redesign</span>
          <span className="text-muted">A sharper, faster site</span>
        </div>
        <div className="flex items-center justify-center text-brand-300" aria-hidden="true">↓</div>
        <div className="flex items-center justify-between rounded-xl border border-brand-900 bg-brand-900 px-4 py-3 text-[14px] text-white">
          <span className="font-semibold">Expand</span>
          <span className="text-brand-200">Selling, booking, automating</span>
        </div>
      </div>
      <p className="m-0 mt-4 text-[13px] text-muted">Illustrative preview</p>
    </div>
  );
}

export function BusinessHero() {
  return (
    <section id="top" className="pt-10 pb-16">
      <Container className="flex flex-col gap-7">
        <Breadcrumb items={businessSolutionsHero.breadcrumb} />

        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="flex flex-col gap-5">
            <span className="text-[13px] font-semibold tracking-[0.08em] text-brand-500 uppercase">{businessSolutionsHero.eyebrow}</span>
            <Heading variant="display" className="max-w-[560px]">
              {headingText({ title: businessSolutionsHero.title, accent: businessSolutionsHero.titleAccent })}
            </Heading>
            <p className="m-0 max-w-[520px] text-[19px] leading-relaxed text-muted">{businessSolutionsHero.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={businessSolutionsHero.primaryCta.href} size="lg" pulse arrow className="font-bold">
                {businessSolutionsHero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={businessSolutionsHero.secondaryCta.href} variant="outline" size="lg">
                {businessSolutionsHero.secondaryCta.label}
              </ButtonLink>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[14px] text-muted">{businessSolutionsHero.jumpLabel}</span>
              {businessSolutionsHero.jumpLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-full border border-sand-300 px-3.5 py-1.5 text-[13px] font-semibold text-brand-900 no-underline hover:border-brand-900"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
