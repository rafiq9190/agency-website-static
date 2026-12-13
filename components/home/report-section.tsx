import { ParticleSlot } from "@/components/particles/particle-field";
import { CheckItem, DataRow } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Eyebrow, Lead } from "@/components/ui/typography";
import { report } from "@/content/home";
import { ReportChart } from "./report-chart";

function SampleReport() {
  const { sample } = report;
  return (
    <div className="flex flex-col gap-[22px] rounded-3xl bg-white p-7 shadow-[0_24px_60px_rgb(11_70_80/0.12)]">
      <div className="flex items-center justify-between gap-3">
        <Heading variant="h6" as="h3" className="text-lg">
          {sample.title}
        </Heading>
        <span className="rounded-full bg-success-100 px-3 py-1.5 text-[13px] font-semibold text-success-700">{sample.badge}</span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {sample.kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-[14px] bg-cream p-3.5">
            <p className="m-0 text-[13px] text-muted">{kpi.label}</p>
            <p className="m-0 mt-1 font-display text-[26px] font-extrabold">{kpi.value}</p>
          </div>
        ))}
      </div>

      <ReportChart bars={sample.bars} />

      <div className="flex flex-col gap-2.5">
        {sample.rows.map((row) => (
          <DataRow key={row.label} label={row.label} value={row.value} />
        ))}
      </div>

      <p className="m-0 text-sm text-muted">{sample.note}</p>
    </div>
  );
}

export function ReportSection() {
  return (
    <Section containerClassName="flex flex-wrap items-center gap-14">
      <Reveal className="flex min-w-0 flex-[1_1_420px] flex-col gap-[22px]">
        <Eyebrow>{report.eyebrow}</Eyebrow>
        <Heading variant="h3" as="h2">
          {report.title}
        </Heading>
        <Lead>{report.description}</Lead>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-5 gap-y-3 p-0 text-base sm:grid-cols-2">
          {report.covers.map((item) => (
            <CheckItem key={item}>{item}</CheckItem>
          ))}
        </ul>
        <ParticleSlot id="report" className="h-[190px]" />
      </Reveal>
      <Reveal className="min-w-0 flex-[1_1_460px]" delay={120}>
        <SampleReport />
      </Reveal>
    </Section>
  );
}
