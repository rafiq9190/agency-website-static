import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { what } from "@/content/mvp";
import { cn } from "@/lib/cn";

export function WhatSection() {
  return (
    <Section id="what" containerClassName="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <Reveal className="flex flex-col gap-5">
        <SectionIntro intro={what.intro} />
        <p className="m-0 text-[17px] leading-relaxed text-muted">{what.extra}</p>
      </Reveal>

      <Reveal
        delay={100}
        role="img"
        aria-label="Diagram: a full product is wide across four layers, interface, logic, data and quality; an MVP is a narrow slice that still passes through all four layers, while a weak MVP is wide but only covers the interface layer"
        className="grid grid-cols-3 gap-4"
      >
        {what.columns.map((col) => (
          <div
            key={col.label}
            className={cn(
              "flex flex-col gap-2 rounded-[20px] border p-4",
              col.state === "mvp" ? "border-brand-900 bg-brand-100" : "border-sand-300 bg-white",
            )}
          >
            <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{col.label}</span>
            <div className="flex flex-col gap-1.5">
              {["Interface", "Logic", "Data", "Quality"].map((layer) => (
                <span
                  key={layer}
                  className={cn(
                    "rounded-md border px-2.5 py-2 text-center text-[12px]",
                    col.layers.includes(layer)
                      ? col.state === "mvp"
                        ? "border-brand-900 bg-brand-900 font-semibold text-white"
                        : "border-sand-300 bg-sand-50 text-brand-900"
                      : "border-dashed border-sand-200 text-sand-300",
                  )}
                >
                  {layer}
                </span>
              ))}
            </div>
            {col.note && <em className="text-[13px] text-muted not-italic">{col.note}</em>}
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
