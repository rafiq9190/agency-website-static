import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { comparison } from "@/content/home";
import { cn } from "@/lib/cn";

export function ComparisonSection() {
  const { columns, rows, highlight } = comparison;

  return (
    <Section id="why" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={comparison.intro} />
      <Reveal className="overflow-x-auto rounded-[22px] border-[1.5px] border-sand-200 bg-white">
        <table className="w-full min-w-[720px] border-collapse text-base">
          <thead>
            <tr>
              <th scope="col" className="border-b-[1.5px] border-sand-200 px-5 py-[18px] text-left font-display">
                What you get
              </th>
              {columns.map((col, i) => (
                <th
                  key={col}
                  scope="col"
                  className={cn(
                    "border-b-[1.5px] border-sand-200 px-5 py-[18px] text-center font-display",
                    i === highlight && "bg-brand-900 text-white",
                  )}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="border-b border-sand-100 px-5 py-4 text-left font-semibold">
                  {row.label}
                </th>
                {row.values.map((value, i) => (
                  <td
                    key={columns[i]}
                    className={cn(
                      "border-b border-sand-100 px-5 py-4 text-center",
                      i === highlight ? "bg-brand-50 font-bold text-brand-900" : "text-muted",
                    )}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </Section>
  );
}
