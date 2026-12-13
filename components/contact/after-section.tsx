import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { after } from "@/content/contact";

export function AfterSection() {
  return (
    <Section id="after" tone="dark" containerClassName="flex flex-col gap-14">
      <SectionIntro intro={after.intro} tone="dark" />

      <ol className="m-0 grid list-none gap-6 p-0 lg:grid-cols-4">
        {after.steps.map((step) => (
          <Reveal as="li" key={step.n} className="flex flex-col gap-3 rounded-[20px] border border-white/10 bg-white/5 p-7">
            <span className="font-mono text-[12px] font-semibold text-brand-300">{step.n}</span>
            <Heading variant="h5" as="h3" className="text-white">
              {step.title}
            </Heading>
            <p className="m-0 text-[15px] leading-relaxed text-brand-200">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
