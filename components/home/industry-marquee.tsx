import { Icon } from "@/components/ui/icons";
import { industriesMarquee } from "@/content/home";

function Track({ hidden }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {industriesMarquee.map((name) => (
        <span key={name} className="flex items-center gap-10">
          <span>{name}</span>
          <Icon name="sparkle" size={22} className="text-brand-400" />
        </span>
      ))}
    </div>
  );
}

/** Endless scrolling strip of industries. The list is rendered twice for a seamless loop. */
export function IndustryMarquee() {
  return (
    <section aria-label="Industries we help" className="overflow-hidden border-y border-brand-200 bg-brand-100 py-[26px]">
      <div className="flex w-max animate-marquee whitespace-nowrap font-display text-[30px] font-bold text-brand-900 motion-reduce:animate-none">
        <Track />
        <Track hidden />
      </div>
    </section>
  );
}
