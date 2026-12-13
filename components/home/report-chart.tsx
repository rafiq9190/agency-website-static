"use client";

import { useInView } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

type Bar = { height: number; tone: "low" | "mid" | "high" };

const toneClass: Record<Bar["tone"], string> = {
  low: "bg-brand-200",
  mid: "bg-success-200",
  high: "bg-success-500",
};

/** Simple bar chart whose bars grow up when scrolled into view. */
export function ReportChart({ bars }: { bars: Bar[] }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <div ref={ref} aria-hidden="true" className="flex h-40 items-end gap-2.5 border-b-[1.5px] border-sand-200 px-1">
      {bars.map((bar, i) => (
        <div
          key={i}
          className={cn(
            "flex-1 origin-bottom rounded-t-md transition-transform duration-[1400ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none",
            toneClass[bar.tone],
            inView ? "scale-y-100" : "scale-y-0",
          )}
          style={{ height: `${bar.height}%`, transitionDelay: `${i * 60}ms` }}
        />
      ))}
    </div>
  );
}
