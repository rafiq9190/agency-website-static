import { Icon } from "@/components/ui/icons";
import { Heading } from "@/components/ui/heading";
import { CheckItem } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/typography";
import { local } from "@/content/seo";

function LocalListing() {
  const { card } = local;

  return (
    <div
      role="img"
      aria-label="Illustration of a complete local business listing"
      className="relative overflow-hidden rounded-[22px] border border-sand-300 bg-white p-6"
    >
      <div className="mb-4 flex items-center gap-3 rounded-xl bg-brand-100 p-3">
        <Icon name="pin" size={20} className="shrink-0 text-brand-900" />
        <span className="text-[13px] font-medium text-brand-900">Three nearby listings, one highlighted</span>
      </div>
      <div className="flex flex-col gap-2.5 rounded-xl border border-sand-200 p-4">
        <div className="flex items-center justify-between">
          <b className="text-[16px] text-brand-900">{card.name}</b>
          <span className="font-mono text-[11px] text-muted">{card.kind}</span>
        </div>
        <dl className="m-0 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13px]">
          <dt className="font-semibold text-muted">Hours</dt>
          <dd className="m-0 text-brand-900">{card.hours}</dd>
          <dt className="font-semibold text-muted">Areas</dt>
          <dd className="m-0 text-brand-900">{card.areas}</dd>
          <dt className="font-semibold text-muted">Services</dt>
          <dd className="m-0 text-brand-900">{card.services}</dd>
          <dt className="font-semibold text-muted">Reviews</dt>
          <dd className="m-0 text-brand-900">{card.reviews}</dd>
        </dl>
        <div className="mt-1 flex gap-2">
          <span className="rounded-full bg-brand-900 px-3 py-1.5 text-[11px] font-semibold text-white">Call</span>
          <span className="rounded-full border border-sand-300 px-3 py-1.5 text-[11px] font-semibold text-brand-900">Website</span>
          <span className="rounded-full border border-sand-300 px-3 py-1.5 text-[11px] font-semibold text-brand-900">Directions</span>
        </div>
      </div>
      <span className="absolute bottom-4 left-4 rounded-full border border-sand-300 bg-white px-3 py-1 font-mono text-[10px] uppercase text-muted">
        {card.tag}
      </span>
    </div>
  );
}

export function LocalSection() {
  return (
    <Section id="local" containerClassName="grid items-center gap-14 lg:grid-cols-2">
      <Reveal>
        <LocalListing />
      </Reveal>
      <Reveal delay={120} className="flex flex-col gap-[22px]">
        <Eyebrow>{local.intro.eyebrow}</Eyebrow>
        <Heading variant="h2">{local.intro.title}</Heading>
        <p className="m-0 text-[17px] leading-relaxed text-muted">{local.intro.description}</p>
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[16px] text-brand-900">
          {local.items.map((item) => (
            <CheckItem key={item.title}>
              <b className="font-semibold">{item.title}</b>{" "}
              <span className="text-muted">{item.text}</span>
            </CheckItem>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
