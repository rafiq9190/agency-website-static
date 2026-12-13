import { CheckItem } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { design } from "@/content/mobile-apps";

export function DesignSection() {
  const { visual } = design;

  return (
    <Section id="design" containerClassName="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
      <Reveal
        role="img"
        aria-label="Illustration: the same booking screen shown as a wireframe and as a finished design, next to design system tokens for colour, type and buttons"
        className="grid grid-cols-2 gap-4"
      >
        <div className="flex flex-col gap-2 rounded-[18px] border border-sand-300 bg-white p-5">
          <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{visual.wireframeLabel}</span>
          <div className="flex flex-col gap-2">
            <span className="h-3 w-2/3 rounded bg-sand-200" />
            <span className="h-5 w-1/2 rounded bg-sand-200" />
            <span className="h-8 w-full rounded bg-sand-200" />
            <span className="h-8 w-full rounded bg-sand-200" />
            <span className="h-9 w-1/3 rounded bg-sand-200" />
          </div>
        </div>
        <div className="col-span-2 flex flex-col gap-2 rounded-[18px] border border-sand-300 bg-white p-5 sm:col-span-1">
          <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{visual.designLabel}</span>
          <span className="font-display text-base font-bold text-brand-900">{visual.screen.title}</span>
          <span className="text-[13px] text-muted">{visual.screen.date}</span>
          <div className="flex gap-2 text-[12px]">
            {visual.screen.slots.map((s, i) => (
              <span key={s} className={i === 0 ? "rounded-lg bg-brand-900 px-2.5 py-1.5 text-white" : "rounded-lg bg-sand-100 px-2.5 py-1.5 text-muted"}>
                {s}
              </span>
            ))}
          </div>
          <span className="self-start rounded-full bg-brand-900 px-4 py-2 text-[12px] font-semibold text-white">{visual.screen.cta}</span>
        </div>
        <div className="col-span-2 flex items-center gap-4 rounded-[18px] border border-sand-300 bg-white p-5">
          <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Design system</span>
          <div className="flex gap-1.5">
            {visual.tokens.colors.map((c) => (
              <i key={c} className="size-5 rounded-full border border-sand-200" style={{ background: c }} />
            ))}
          </div>
          <span className="text-[12px] text-muted">{visual.tokens.type}</span>
          <span className="text-[12px] text-muted">{visual.tokens.button}</span>
        </div>
      </Reveal>

      <div className="flex flex-col gap-5">
        <SectionIntro intro={design.intro} />
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[16px]">
          {design.items.map((item) => (
            <CheckItem key={item.title}>
              <b className="font-semibold text-brand-900">{item.title}</b> <span className="text-muted">{item.text}</span>
            </CheckItem>
          ))}
        </ul>
      </div>
    </Section>
  );
}
