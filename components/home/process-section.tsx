import { ParticleSlot } from "@/components/particles/particle-field";
import { BulletList } from "@/components/ui/lists";
import { Heading } from "@/components/ui/heading";
import { DrawLine } from "@/components/ui/draw-line";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { howItWorks } from "@/content/home";
import { cn } from "@/lib/cn";

export function ProcessSection() {
  const lastStep = howItWorks.steps.length - 1;

  return (
    <Section id="how" tone="dark" containerClassName="flex flex-col gap-14">
      <SectionIntro
        intro={howItWorks.intro}
        tone="dark"
        aside={<ParticleSlot id="how" className="h-[210px] flex-[1_1_320px]" />}
      />

      <div className="relative">
        <DrawLine className="absolute inset-x-0 top-10 hidden h-0.5 bg-brand-300 md:block" />
        <ol className="relative m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-7 p-0 md:gap-y-16">
          {howItWorks.steps.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i * 120}
              className="relative flex flex-col gap-3 rounded-[22px] border-[1.5px] border-sand-200 bg-white p-7 text-brand-900"
            >
              <span
                className={cn(
                  "flex size-16 items-center justify-center rounded-full border-[6px] border-cream font-display text-[22px] font-extrabold md:-mt-[60px]",
                  i === lastStep ? "bg-gold-400 text-brand-900" : "bg-brand-900 text-white",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-brand-500">{step.when}</span>
              <Heading variant="h5" as="h3">
                {step.title}
              </Heading>
              <p className="m-0 text-base leading-relaxed text-muted">{step.text}</p>
              <BulletList items={step.points} />
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
