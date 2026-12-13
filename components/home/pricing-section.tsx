import { ParticleSlot } from "@/components/particles/particle-field";
import { AuditDrawerButton } from "@/components/audit/audit-drawer";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { BulletList } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { pricing, type Plan } from "@/content/home";
import { cn } from "@/lib/cn";

function PlanCard({ plan }: { plan: Plan }) {
  const featured = Boolean(plan.featured);
  return (
    <Card
      variant={featured ? "brand" : "light"}
      data-particle-dark={featured ? "" : undefined}
      padding="lg"
      className="relative"
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-8 rounded-full bg-gold-400 px-3.5 py-1.5 text-[13px] font-bold text-brand-900">
          {plan.badge}
        </span>
      )}
      <Heading variant="h5" as="h3">
        {plan.name}
      </Heading>
      <p className={cn("m-0 text-[15px] leading-normal", featured ? "text-brand-200" : "text-muted")}>{plan.summary}</p>
      <p className="m-0 font-display text-[34px] font-extrabold">
        {plan.price}
        <span className={cn("text-base font-medium", featured ? "text-brand-200" : "text-muted")}>{plan.period}</span>
      </p>
      <BulletList items={plan.features} tone={featured ? "dark" : "light"} className="flex-1" />
      <AuditDrawerButton href={plan.cta.href} variant={featured ? "accent" : "outline"} fullWidth className="mt-auto">
        {plan.cta.label}
      </AuditDrawerButton>
    </Card>
  );
}

export function PricingSection() {
  return (
    <Section id="pricing" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={pricing.intro} aside={<ParticleSlot id="pricing" className="h-[210px] flex-[1_1_320px]" />} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(290px,1fr))] items-stretch gap-5">
        {pricing.plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 80}>
            <PlanCard plan={plan} />
          </Reveal>
        ))}
      </div>
      <p className="m-0 text-[15px] text-muted">{pricing.note}</p>
    </Section>
  );
}
