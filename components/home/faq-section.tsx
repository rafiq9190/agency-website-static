import { ParticleSlot } from "@/components/particles/particle-field";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Eyebrow, SerifAccent } from "@/components/ui/typography";
import { faq } from "@/content/home";

/** One question; uses native <details> so it works without JavaScript. */
function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border-b border-sand-200 py-[22px]">
      <summary className="flex cursor-pointer list-none justify-between gap-4 [&::-webkit-details-marker]:hidden">
        <Heading variant="h6" as="h3">
          {question}
        </Heading>
        <Icon
          name="plus"
          size={24}
          className="shrink-0 text-brand-400 transition-transform duration-200 group-open:rotate-45"
        />
      </summary>
      <p className="m-0 mt-3 text-base leading-relaxed text-muted">{answer}</p>
    </details>
  );
}

export function FaqSection() {
  return (
    <Section id="faq" tone="wash" containerClassName="flex flex-wrap gap-12">
      <Reveal className="flex flex-[1_1_320px] flex-col gap-3.5">
        <Eyebrow>{faq.eyebrow}</Eyebrow>
        <Heading variant="h3" as="h2">
          {faq.title}
        </Heading>
        <SerifAccent className="text-xl text-muted">{faq.subtitle}</SerifAccent>
        <ParticleSlot id="faq" className="h-[220px]" />
      </Reveal>
      <div className="flex flex-[2_1_520px] flex-col">
        {faq.items.map((item) => (
          <FaqItem key={item.q} question={item.q} answer={item.a} />
        ))}
      </div>
    </Section>
  );
}
