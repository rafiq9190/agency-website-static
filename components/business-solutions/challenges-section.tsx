import { ButtonLink } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { challenges } from "@/content/business-solutions";

export function ChallengesSection() {
  return (
    <Section id="challenges" tone="dark" containerClassName="flex flex-col gap-14">
      <SectionIntro intro={challenges.intro} tone="dark" />

      <div className="grid gap-6 lg:grid-cols-3">
        {challenges.items.map((item) => (
          <Reveal key={item.n} className="flex flex-col gap-3.5 rounded-[22px] border border-brand-700 bg-brand-800 p-7">
            <span className="font-mono text-[12px] text-brand-300">{item.n}</span>
            <Heading variant="h5" as="h3" className="text-white">
              {item.title}
            </Heading>
            <p className="m-0 text-[15px] leading-relaxed text-brand-200">{item.text}</p>
            <ButtonLink href="#solutions" variant="outline-light" className="mt-auto self-start">
              {item.fit}
            </ButtonLink>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
