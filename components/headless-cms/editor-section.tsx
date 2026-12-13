import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/typography";
import { editor } from "@/content/headless-cms";
import { cn } from "@/lib/cn";

export function EditorSection() {
  const { mockup } = editor;

  return (
    <Section id="editor" tone="wash" containerClassName="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
      <Reveal
        role="img"
        aria-label="Illustration of a content editor screen showing a draft article with structured fields, an approval workflow, scheduled publishing, reusable blocks and a live preview button"
        className="flex flex-col gap-4 overflow-hidden rounded-[22px] border border-sand-300 bg-white p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[12px] text-muted">{mockup.doc}</span>
          <div className="flex gap-1.5 text-[11px]">
            {mockup.stages.map((stage, i) => (
              <span
                key={stage}
                className={cn(
                  "rounded-full px-2.5 py-1",
                  i < mockup.activeStages ? "bg-brand-900 font-semibold text-white" : "bg-sand-100 text-muted",
                )}
              >
                {stage}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] tracking-[0.08em] text-brand-500 uppercase">Title</span>
            <div className="rounded-lg border border-sand-200 px-3 py-2.5 text-[14px] text-brand-900">{mockup.title}</div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] tracking-[0.08em] text-brand-500 uppercase">Author</span>
            <div className="rounded-lg border border-sand-200 px-3 py-2.5 text-[14px] text-brand-900">◎ {mockup.author}</div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] tracking-[0.08em] text-brand-500 uppercase">Body blocks</span>
            <div className="flex flex-wrap gap-2">
              {mockup.blocks.map((block) => (
                <span key={block} className="rounded-lg border border-sand-200 px-3 py-2 text-[13px] text-brand-900">
                  {block}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-sand-100 pt-3.5">
            {mockup.actions.map((action, i) => (
              <span
                key={action}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[12px] font-semibold",
                  i === 0 ? "border border-brand-900 text-brand-900" : "bg-brand-900 text-white",
                )}
              >
                {action}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={100} className="flex flex-col gap-5">
        <Eyebrow>{editor.intro.eyebrow}</Eyebrow>
        <Heading variant="h2">{editor.intro.title}</Heading>
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {editor.items.map((item) => (
            <li key={item.title} className="flex flex-col gap-1">
              <span className="font-display text-[15px] font-bold text-brand-900">{item.title}</span>
              <span className="text-[14px] leading-relaxed text-muted">{item.text}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
