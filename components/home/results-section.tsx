import { ParticleSlot } from "@/components/particles/particle-field";
import { AuditDrawerButton } from "@/components/audit/audit-drawer";
import { Card, CardTag } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Stars } from "@/components/ui/icons";
import { DataRow } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { results } from "@/content/home";

type CaseStudy = (typeof results.cases)[number];
type Testimonial = (typeof results.testimonials)[number];

function CaseCard({ item }: { item: CaseStudy }) {
  return (
    <Card as="article">
      <CardTag tone="muted">{item.meta}</CardTag>
      <p className="m-0 font-display text-[52px] font-extrabold leading-none text-success-700">{item.metric}</p>
      <Heading variant="h5" as="h3">
        {item.outcome}
      </Heading>
      {item.rows.map((row) => (
        <DataRow key={row.label} label={row.label} value={row.value} />
      ))}
    </Card>
  );
}

function PromoCard() {
  const { promo } = results;
  return (
    <Card as="article" variant="dark">
      <CardTag tone="light">{promo.eyebrow}</CardTag>
      <Heading variant="h4" as="h3">
        {promo.title}
      </Heading>
      <p className="m-0 flex-1 text-base leading-relaxed text-brand-200">{promo.text}</p>
      <AuditDrawerButton href={promo.cta.href} variant="accent" arrow className="self-start">
        {promo.cta.label}
      </AuditDrawerButton>
    </Card>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="m-0 flex h-full flex-col gap-3.5 rounded-[22px] bg-cream p-7 text-brand-900">
      <Stars />
      <blockquote className="m-0 font-serif text-[22px] leading-[1.4]">&ldquo;{item.quote}&rdquo;</blockquote>
      <figcaption className="flex items-center gap-3 text-sm text-muted">
        <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-brand-900 text-[13px] font-bold text-white">
          {item.initials}
        </span>
        <span>
          <strong className="text-brand-900">{item.name}</strong>
          <br />
          {item.business}
        </span>
      </figcaption>
    </figure>
  );
}

export function ResultsSection() {
  return (
    <Section id="results" tone="dark" containerClassName="flex flex-col gap-12">
      <SectionIntro
        intro={results.intro}
        tone="dark"
        aside={<ParticleSlot id="results" className="h-[210px] flex-[1_1_320px]" />}
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
        {results.cases.map((item, i) => (
          <Reveal key={i} delay={i * 80}>
            <CaseCard item={item} />
          </Reveal>
        ))}
        <Reveal delay={results.cases.length * 80}>
          <PromoCard />
        </Reveal>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
        {results.testimonials.map((item, i) => (
          <Reveal key={i} delay={i * 80}>
            <TestimonialCard item={item} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
