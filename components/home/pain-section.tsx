import { ParticleSlot } from "@/components/particles/particle-field";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Heading, headingText } from "@/components/ui/heading";
import { Eyebrow } from "@/components/ui/typography";
import { pain } from "@/content/home";
import { PainCarousel } from "./pain-carousel";

export function PainSection() {
  return (
    <Section tone="dark" containerClassName="flex flex-col gap-[72px]">
      <div className="flex flex-wrap items-center gap-16">
        <Reveal className="flex min-w-0 flex-[1_1_480px] flex-col gap-7">
          <Eyebrow tone="dark" rule>
            {pain.eyebrow}
          </Eyebrow>
          <Heading variant="h2">
            {headingText({ title: pain.title, accent: pain.titleAccent, accentClassName: "text-brand-200" })}
          </Heading>
          <PainCarousel points={pain.points} />
        </Reveal>
        <ParticleSlot id="pain" className="h-[240px] flex-[1_1_420px] md:h-[400px]" />
      </div>

      <Reveal className="flex flex-col gap-6">
        <Heading variant="h4" as="h3">
          {pain.costsTitle}
        </Heading>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
          {pain.costs.map((cost, i) => (
            <div key={cost.title} className="flex flex-col gap-2 rounded-[18px] border border-brand-700 bg-brand-800 p-6">
              <p className="m-0 font-mono text-[13px] text-gold-400">{String(i + 1).padStart(2, "0")}</p>
              <Heading variant="h6" as="h4" className="text-white">
                {cost.title}
              </Heading>
              <p className="m-0 text-[15px] leading-relaxed text-brand-200">{cost.text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
