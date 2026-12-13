import { Icon, type IconName } from "@/components/ui/icons";
import type { ServiceDetail } from "@/content/services";
import { cn } from "@/lib/cn";

/** Pentagon positions (percent) for the hub nodes, matching the design's hand-placed layout. */
const HUB_POSITIONS = [
  { left: "50%", top: "12%" },
  { left: "86.1%", top: "38.3%" },
  { left: "72.3%", top: "80.7%" },
  { left: "27.7%", top: "80.7%" },
  { left: "13.9%", top: "38.3%" },
];

/** Radial diagram: the business at the center, with the five services orbiting it. */
export function ServiceHub({ services }: { services: ServiceDetail[] }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]" role="img" aria-label={`Diagram: five services connected around your business: ${services.map((s) => s.nodeTitle).join(", ")}`}>
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <polygon
          points={HUB_POSITIONS.map((p) => `${parseFloat(p.left)},${parseFloat(p.top)}`).join(" ")}
          fill="none"
          stroke="currentColor"
          strokeWidth={0.3}
          strokeDasharray="1 1.4"
          className="text-brand-300/70"
        />
        {HUB_POSITIONS.map((p, i) => (
          <line
            key={i}
            x1="50"
            y1="50"
            x2={parseFloat(p.left)}
            y2={parseFloat(p.top)}
            strokeWidth={0.35}
            strokeDasharray="1.2 1.6"
            className="stroke-brand-900/70"
          />
        ))}
      </svg>

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 flex aspect-square w-[26%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-0.5 rounded-full border border-brand-300 bg-[radial-gradient(circle_at_50%_40%,#fff,var(--color-brand-100)_70%)] text-brand-900 shadow-[0_0_0_10px_rgb(28_140_140/0.06),0_0_80px_rgb(28_140_140/0.18)]"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-500">Your</span>
        <span className="font-display text-lg font-extrabold">business</span>
      </div>

      {services.map((service, i) => (
        <a
          key={service.id}
          href={`#${service.id}`}
          className="absolute flex w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-2xl border border-brand-200 bg-white px-1.5 py-2 text-center text-brand-900 no-underline transition-[border-color,translate,box-shadow] duration-300 hover:-translate-y-[54%] hover:border-brand-900 hover:shadow-[0_12px_30px_rgb(11_70_80/0.12)] sm:w-[138px] sm:px-2.5 sm:py-3"
          style={HUB_POSITIONS[i]}
        >
          <span className="flex size-[26px] items-center justify-center rounded-[10px] bg-brand-100 text-brand-400 sm:size-[34px]">
            <Icon name={service.icon} size={18} />
          </span>
          <span className="font-display text-[11px] font-bold leading-[1.15] sm:text-sm">{service.nodeTitle}</span>
          <span className="hidden text-xs text-muted sm:block">{service.nodeLabel}</span>
        </a>
      ))}
    </div>
  );
}

const TONE = {
  light: { box: "bg-brand-50", ring: "border-brand-300/70", core: "bg-brand-100", icon: "text-brand-500", dot: "bg-gold-400" },
  dark: { box: "bg-white/5", ring: "border-white/25", core: "bg-white/10", icon: "text-brand-200", dot: "bg-gold-400" },
} as const;

/** Row of all five service icons, staggered in on reveal and joined by a drawn line. "One team, five services." */
export function ServicesLineup({
  icons,
  tone = "light",
  className,
}: {
  icons: IconName[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const t = TONE[tone];
  return (
    <div className={cn("relative flex items-center justify-between gap-3", className)}>
      <svg aria-hidden="true" className="absolute inset-x-6 top-1/2 -z-0 h-px w-[calc(100%-3rem)]" preserveAspectRatio="none">
        <line
          x1="0"
          y1="0.5"
          x2="100%"
          y2="0.5"
          pathLength={1}
          strokeWidth={2}
          className={cn("animate-draw [stroke-dasharray:1] [stroke-dashoffset:1]", tone === "dark" ? "stroke-white/25" : "stroke-brand-300")}
        />
      </svg>
      {icons.map((icon, i) => (
        <span
          key={icon}
          className={cn("relative flex size-12 shrink-0 items-center justify-center rounded-full sm:size-16", t.core)}
          style={{ animation: `rise 0.8s cubic-bezier(0.2,0.7,0.2,1) both`, animationDelay: `${150 + i * 110}ms` }}
        >
          <Icon name={icon} size={24} strokeWidth={1.6} className={t.icon} />
        </span>
      ))}
    </div>
  );
}
