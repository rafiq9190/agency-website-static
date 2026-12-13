import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { architecture } from "@/content/mobile-apps";
import { cn } from "@/lib/cn";

export function ArchitectureSection() {
  return (
    <Section id="architecture" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={architecture.intro} />

      <Reveal
        role="img"
        aria-label="Architecture diagram: iOS app, Android app and web app connect through one API to business services, a database and an admin dashboard"
        className="grid gap-4 lg:grid-cols-3 lg:items-center"
      >
        {architecture.columns.map((col) => (
          <div key={col.label} className="flex flex-col gap-2.5 rounded-[22px] border border-sand-300 bg-white p-6">
            <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{col.label}</span>
            {col.items.map((item) => (
              <span
                key={item}
                className={cn(
                  "rounded-lg border px-3.5 py-2.5 text-[14px]",
                  "highlight" in col && item === col.highlight ? "border-brand-900 bg-brand-100 font-semibold text-brand-900" : "border-sand-200 text-muted",
                )}
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </Reveal>

      <p className="m-0 text-[15px] text-muted">
        Automate the steps after a booking with{" "}
        <a href="/services/ai-automation" className="font-semibold text-brand-900">
          AI &amp; Automation
        </a>
        , or manage in-app content with a{" "}
        <a href="/services/headless-cms" className="font-semibold text-brand-900">
          headless CMS
        </a>
        .
      </p>
    </Section>
  );
}
