import Image from "next/image";
import { AuditDrawerButton } from "@/components/audit/audit-drawer";
import { ParticleSlot } from "@/components/particles/particle-field";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardTag } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Icon, Stars } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { results, type PortfolioItem, type Review } from "@/content/home";
import { cn } from "@/lib/cn";

/** Upwork track record: job success, rating, jobs and hours, with a link to the profile. */
function UpworkStats() {
  const { upwork } = results;
  return (
    <Reveal className="flex flex-col gap-5 rounded-[22px] border border-brand-700 bg-brand-800 p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
      <dl className="m-0 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
        {upwork.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse gap-1">
            <dt className="text-sm leading-snug text-brand-200">{stat.label}</dt>
            <dd className="m-0 font-display text-[32px] font-extrabold leading-none text-white">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <ButtonLink
        href={upwork.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        variant="outline-light"
        size="sm"
        className="shrink-0 self-start lg:self-auto"
      >
        {upwork.linkLabel}
        <Icon name="external" size={16} />
        <span className="sr-only">(opens in a new tab)</span>
      </ButtonLink>
    </Reveal>
  );
}

function WorkCard({ item }: { item: PortfolioItem }) {
  return (
    <Card as="article" padding="md" className="gap-0 overflow-hidden p-0 md:p-0">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-sand-200 bg-sand-100">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(min-width: 1200px) 280px, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <CardTag>{item.tag}</CardTag>
          {item.client && (
            <span className="rounded-full bg-success-100 px-2.5 py-1 text-xs font-semibold text-success-700">Client project</span>
          )}
        </div>
        <Heading variant="h6" as="h3">
          {item.title}
        </Heading>
        <p className="m-0 flex-1 text-[15px] leading-relaxed text-muted">{item.text}</p>
        <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {item.stack.map((tech) => (
            <li key={tech} className="rounded-full bg-brand-100 px-2.5 py-1 text-xs font-medium text-brand-900">
              {tech}
            </li>
          ))}
        </ul>
        {item.href && (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1.5 self-start text-[15px] font-semibold text-brand-500 underline-offset-4 hover:underline"
          >
            Visit live site
            <Icon name="external" size={16} />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </div>
    </Card>
  );
}

function PromoBanner() {
  const { promo } = results;
  return (
    <Reveal className="flex flex-col gap-5 rounded-[22px] bg-gold-400 p-7 text-brand-900 md:flex-row md:items-center md:justify-between md:p-9">
      <div className="flex max-w-[620px] flex-col gap-2">
        <span className="text-[13px] font-semibold uppercase tracking-[0.08em]">{promo.eyebrow}</span>
        <Heading variant="h4" as="h3">
          {promo.title}
        </Heading>
        <p className="m-0 text-base leading-relaxed">{promo.text}</p>
      </div>
      <AuditDrawerButton href={promo.cta.href} arrow className="shrink-0 self-start md:self-auto">
        {promo.cta.label}
      </AuditDrawerButton>
    </Reveal>
  );
}

function ReviewCard({ review, featured }: { review: Review; featured?: boolean }) {
  return (
    <figure
      className={cn("m-0 flex h-full flex-col gap-4 rounded-[22px] bg-cream p-7 text-brand-900", featured && "md:p-9")}
    >
      <div className="flex items-center gap-2.5">
        <Stars rating={review.rating} />
        <span className="text-sm font-bold">{review.rating.toFixed(1)}</span>
        <span className="sr-only">out of 5</span>
      </div>
      {review.quote ? (
        <blockquote className={cn("m-0 font-serif leading-[1.4]", featured ? "text-[24px]" : "text-[22px]")}>
          &ldquo;{review.quote}&rdquo;
        </blockquote>
      ) : (
        <p className="m-0 text-[15px] leading-relaxed text-muted">{review.summary}</p>
      )}
      <figcaption className="mt-auto flex flex-col gap-0.5 border-t border-sand-200 pt-4 text-sm text-muted">
        {review.author && <strong className="text-brand-900">{review.author}</strong>}
        <span>
          {review.project} · {review.date} · via Upwork
        </span>
      </figcaption>
    </figure>
  );
}

export function ResultsSection() {
  const [featured, ...others] = results.reviews;

  return (
    <Section id="results" tone="dark" containerClassName="flex flex-col gap-12">
      <SectionIntro
        intro={results.intro}
        tone="dark"
        aside={<ParticleSlot id="results" className="h-[210px] flex-[1_1_320px]" />}
      />

      <UpworkStats />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {results.work.map((item, i) => (
          <Reveal key={item.title} delay={(i % 4) * 80}>
            <WorkCard item={item} />
          </Reveal>
        ))}
      </div>

      <div className="flex flex-col gap-6">
        <Heading variant="h4" as="h3" className="text-white">
          {results.reviewsTitle}
        </Heading>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Reveal className="md:col-span-3">
            <ReviewCard review={featured} featured />
          </Reveal>
          {others.map((review, i) => (
            <Reveal key={review.project} delay={(i + 1) * 80}>
              <ReviewCard review={review} />
            </Reveal>
          ))}
        </div>
      </div>

      <PromoBanner />
    </Section>
  );
}
