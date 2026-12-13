import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { challenges } from "@/content/seo";
import { cn } from "@/lib/cn";

const severityTone: Record<(typeof challenges.items)[number]["severity"], string> = {
  High: "border-gold-400/50 bg-gold-400/15 text-gold-400",
  Medium: "border-brand-300/50 bg-brand-300/15 text-brand-300",
  Low: "border-white/25 bg-white/10 text-brand-200",
};

export function ChallengesSection() {
  return (
    <Section id="challenges" tone="dark" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={challenges.intro} tone="dark" />
      <ol className="m-0 flex list-none flex-col gap-0 p-0">
        {challenges.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.quote}
            delay={i * 60}
            className="grid gap-4 border-t border-white/15 py-5 sm:grid-cols-[1fr_auto_1.2fr] sm:items-center"
          >
            <q className="m-0 font-display text-lg font-bold text-white not-italic">{item.quote}</q>
            <span
              className={cn(
                "w-fit shrink-0 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] uppercase",
                severityTone[item.severity],
              )}
            >
              {item.severity}
            </span>
            <p className="m-0 text-[15px] leading-relaxed text-brand-200">{item.fix}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
