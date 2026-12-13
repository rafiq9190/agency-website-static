import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { seoHeadless } from "@/content/headless-cms";

export function SeoHeadlessSection() {
  return (
    <Section id="seo-headless" containerClassName="grid gap-14 lg:grid-cols-2 lg:items-center">
      <Reveal className="flex flex-col gap-5">
        <SectionIntro intro={seoHeadless.intro} />
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {seoHeadless.items.map((item) => (
            <li key={item.title} className="flex flex-col gap-1">
              <span className="font-display text-[15px] font-bold text-brand-900">{item.title}</span>
              <span className="text-[14px] leading-relaxed text-muted">{item.text}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal
        delay={90}
        role="img"
        aria-label="Code example: page metadata generated from CMS fields"
        className="overflow-hidden rounded-[22px] border border-brand-700 bg-brand-900"
      >
        <div className="flex items-center gap-1.5 bg-brand-800 px-3.5 py-2.5">
          <span className="size-[8px] rounded-full bg-brand-700" />
          <span className="size-[8px] rounded-full bg-brand-700" />
          <span className="size-[8px] rounded-full bg-brand-700" />
          <span className="ml-3 rounded-md bg-brand-900 px-2.5 py-[3px] font-mono text-[11px] text-brand-200">{seoHeadless.code.filename}</span>
        </div>
        <pre className="m-0 overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-brand-200">
          {seoHeadless.code.lines.join("\n")}
        </pre>
        <span className="m-4 mt-0 inline-block rounded-full border border-brand-700 px-2.5 py-1 text-[11px] text-brand-300">{seoHeadless.code.tag}</span>
      </Reveal>
    </Section>
  );
}
