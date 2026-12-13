"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { BulletList } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { paths } from "@/content/web-development";
import { cn } from "@/lib/cn";

export function PathsSection() {
  const [active, setActive] = useState(0);
  const path = paths.items[active];

  return (
    <Section id="paths" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={paths.intro} />

      <Reveal className="flex flex-col gap-4 md:flex-row md:items-stretch">
        <div className="flex gap-3 overflow-x-auto md:flex-col md:gap-3">
          {paths.items.map((p, i) => {
            const isActive = i === active;
            return (
              <button
                key={p.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(i)}
                className={cn(
                  "flex shrink-0 flex-col gap-2 rounded-[22px] border p-6 text-left transition-colors duration-200 md:w-[240px]",
                  isActive ? "border-brand-300 bg-white" : "border-sand-300 bg-brand-100 hover:border-brand-900",
                )}
              >
                <span className={cn("font-mono text-[13px]", isActive ? "text-brand-500" : "text-muted")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Heading variant="h4" as="h3">
                  {p.name}
                </Heading>
                <p className="m-0 text-[15px] leading-snug text-muted">{p.who}</p>
                {!isActive && <span className="mt-auto text-sm font-semibold text-brand-500">Open +</span>}
              </button>
            );
          })}
        </div>

        <div className="flex flex-1 flex-col justify-center gap-4 rounded-[22px] border border-sand-300 bg-white p-8">
          <p className="m-0 text-lg leading-relaxed text-brand-500">{path.outcome}</p>
          <BulletList items={path.items} className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" />
          <ButtonLink href="#selector" variant="primary" arrow className="mt-2 self-start">
            {path.cta}
          </ButtonLink>
        </div>
      </Reveal>
    </Section>
  );
}
