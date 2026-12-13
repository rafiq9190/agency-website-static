import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { businessSolutionsHero } from "@/content/business-solutions";

function HeroVisual() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/illustrations/business-hero.svg"
      alt=""
      width={640}
      height={480}
      className="mx-auto h-auto w-full max-w-[480px]"
    />
  );
}

export function BusinessHero() {
  return (
    <section id="top" className="pt-10 pb-16">
      <Container className="flex flex-col gap-7">
        <Breadcrumb items={businessSolutionsHero.breadcrumb} />

        <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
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

          <Reveal delay={120} className="hidden min-w-0 md:block">
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
