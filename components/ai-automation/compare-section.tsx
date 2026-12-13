import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { compare } from "@/content/ai-automation";
import { cn } from "@/lib/cn";

export function CompareSection() {
  return (
    <Section id="compare" containerClassName="flex flex-col gap-10">
      <SectionIntro intro={compare.intro} />

      <div className="grid gap-5 lg:grid-cols-3">
        {compare.columns.map((col, i) => (
          <Reveal
            key={col.name}
            delay={i * 80}
            className={cn(
              "flex flex-col gap-4 rounded-[22px] border p-7",
              i === 2 ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 bg-white",
            )}
          >
            <span className={cn("font-mono text-[11px] tracking-[0.08em] uppercase", i === 2 ? "text-brand-300" : "text-muted")}>
              {col.name}
            </span>
            <h3 className={cn("m-0 font-display text-xl font-bold", i === 2 ? "text-white" : "text-brand-900")}>{col.label}</h3>
            <pre
              className={cn(
                "m-0 overflow-x-auto rounded-xl p-3.5 font-mono text-[12.5px] leading-relaxed whitespace-pre-wrap",
                i === 2 ? "bg-white/10 text-brand-100" : "bg-brand-100 text-brand-900",
              )}
            >
              {col.example}
            </pre>
            <ul className={cn("m-0 flex list-none flex-col gap-2 p-0 text-[14px] leading-relaxed", i === 2 ? "text-brand-200" : "text-muted")}>
              {col.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span aria-hidden="true" className={cn("mt-2 size-1.5 shrink-0 rounded-full", i === 2 ? "bg-gold-400" : "bg-brand-400")} />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <p className="m-0 text-[15px] text-muted">
        <strong className="text-brand-900">Our rule of thumb:</strong> {compare.note.replace("Our rule of thumb: ", "")}
      </p>
    </Section>
  );
}
