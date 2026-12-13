import { Suspense, type ReactNode } from "react";
import { ParticleSlot } from "@/components/particles/particle-field";
import { CheckItem } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Heading, headingText } from "@/components/ui/heading";
import { audit } from "@/content/home";
import { AuditForm } from "./audit-form";

export function AuditSection({ visual }: { visual?: ReactNode }) {
  return (
    <Section id="audit" tone="dark" containerClassName="flex flex-col gap-12">
      {visual ?? <ParticleSlot id="cta" className="h-[160px] w-full md:h-[220px]" />}
      <div className="flex flex-wrap items-start gap-14">
        <Reveal className="flex min-w-0 flex-[1_1_420px] flex-col gap-[22px]">
          <Heading variant="h1" as="h2">
            {headingText({ title: audit.title, accent: audit.titleAccent, accentClassName: "text-brand-300" })}
          </Heading>
          <p className="m-0 text-[19px] leading-relaxed text-brand-200">{audit.description}</p>
          <Heading variant="h6" as="h3" className="mt-2">
            {audit.includesTitle}
          </Heading>
          <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[17px] text-brand-100">
            {audit.includes.map((item) => (
              <CheckItem key={item} tone="dark">
                {item}
              </CheckItem>
            ))}
          </ul>
        </Reveal>
        <Reveal className="min-w-0 flex-[1_1_420px]" delay={120}>
          <Suspense fallback={null}>
            <AuditForm form={audit.form} />
          </Suspense>
        </Reveal>
      </div>
    </Section>
  );
}
