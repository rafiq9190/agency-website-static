import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Heading, headingText } from "@/components/ui/heading";
import { Eyebrow } from "@/components/ui/typography";
import { customSoftwareFaq } from "@/content/custom-software";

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
    <Section id="faq" containerClassName="flex flex-wrap gap-12">
      <Reveal className="flex flex-[1_1_320px] flex-col gap-3.5">
        <Eyebrow>{customSoftwareFaq.eyebrow}</Eyebrow>
        <Heading variant="h3" as="h2">
          {headingText({ title: customSoftwareFaq.title, accent: customSoftwareFaq.titleAccent })}
        </Heading>
        <ButtonLink href={customSoftwareFaq.cta.href} variant="outline" className="self-start">
          {customSoftwareFaq.cta.label}
        </ButtonLink>
      </Reveal>
      <div className="flex flex-[2_1_520px] flex-col">
        {customSoftwareFaq.items.map((item) => (
          <FaqItem key={item.q} question={item.q} answer={item.a} />
        ))}
      </div>
    </Section>
  );
}
