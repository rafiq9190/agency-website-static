"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { lab } from "@/content/mobile-apps";
import { cn } from "@/lib/cn";

const STEP_COUNT = lab.screens.length;

function PhoneScreen({ index }: { index: number }) {
  switch (lab.screens[index].key) {
    case "home":
      return (
        <div className="flex flex-col gap-3">
          <span className="text-[15px] font-semibold text-brand-900">Hi, Maya</span>
          <b className="font-display text-lg font-bold text-brand-900">What needs cleaning?</b>
          <div className="rounded-lg bg-sand-100 px-3 py-2 text-[13px] text-muted">⌕ Search services</div>
          <div className="grid grid-cols-2 gap-2">
            {["🏠 Home", "🏢 Office", "🪟 Windows", "🧽 Deep clean"].map((o) => (
              <span key={o} className="rounded-lg bg-sand-100 px-2.5 py-2 text-center text-[13px] text-brand-900">
                {o}
              </span>
            ))}
          </div>
        </div>
      );
    case "services":
      return (
        <div className="flex flex-col gap-2.5">
          <span className="text-[13px] text-muted">← Home cleaning</span>
          <b className="font-display text-lg font-bold text-brand-900">Choose a service</b>
          {[
            { t: "Standard clean", s: "2–3 hours · regular upkeep" },
            { t: "Deep clean", s: "4–5 hours · kitchen & bathrooms", hi: true },
            { t: "Move-out clean", s: "Full property" },
          ].map((r) => (
            <div
              key={r.t}
              className={cn("flex items-center justify-between rounded-lg border px-3 py-2.5", r.hi ? "border-brand-900 bg-brand-100" : "border-sand-200")}
            >
              <span>
                <b className="text-[14px] text-brand-900">{r.t}</b>
                <em className="block text-[12px] not-italic text-muted">{r.s}</em>
              </span>
              <i className="text-muted">›</i>
            </div>
          ))}
        </div>
      );
    case "detail":
      return (
        <div className="flex flex-col gap-2.5">
          <span className="text-[13px] text-muted">← Services</span>
          <b className="font-display text-lg font-bold text-brand-900">Deep clean</b>
          <div className="h-20 rounded-lg bg-sand-100" />
          <span className="text-[13px] text-muted">Kitchen, bathrooms, inside appliances and hard-to-reach areas.</span>
          <div className="flex gap-2 text-[12px]">
            <span className="rounded-full bg-brand-900 px-2.5 py-1 text-white">2 bedrooms</span>
            <span className="rounded-full bg-sand-100 px-2.5 py-1 text-muted">3 bedrooms</span>
            <span className="rounded-full bg-sand-100 px-2.5 py-1 text-muted">+ Oven</span>
          </div>
          <span className="self-start rounded-full bg-brand-900 px-4 py-2 text-[12px] font-semibold text-white">Choose a time</span>
        </div>
      );
    case "time":
      return (
        <div className="flex flex-col gap-2.5">
          <span className="text-[13px] text-muted">← Deep clean</span>
          <b className="font-display text-lg font-bold text-brand-900">Pick a time</b>
          <div className="flex gap-2 text-[12px]">
            {["Wed 9", "Thu 10", "Fri 11", "Sat 12"].map((d) => (
              <span key={d} className={cn("rounded-lg px-2.5 py-1.5", d === "Thu 10" ? "bg-brand-900 text-white" : "bg-sand-100 text-brand-900")}>
                {d}
              </span>
            ))}
          </div>
          <div className="flex gap-2 text-[12px]">
            {["08:00", "10:30", "13:00", "15:30"].map((t) => (
              <span key={t} className={cn("rounded-lg px-2.5 py-1.5", t === "10:30" ? "bg-brand-900 text-white" : "bg-sand-100 text-brand-900")}>
                {t}
              </span>
            ))}
          </div>
          <span className="self-start rounded-full bg-brand-900 px-4 py-2 text-[12px] font-semibold text-white">Confirm Thu 10:30</span>
        </div>
      );
    case "confirm":
      return (
        <div className="flex flex-col items-center gap-2.5 py-4 text-center">
          <span className="flex size-10 items-center justify-center rounded-full bg-success-100 text-success-700">✓</span>
          <b className="font-display text-lg font-bold text-brand-900">You&rsquo;re booked!</b>
          <span className="text-[13px] text-muted">
            Deep clean · Thu 10 · 10:30
            <br />
            Ref BL-2048
          </span>
          <span className="rounded-full bg-sand-100 px-4 py-2 text-[12px] font-semibold text-brand-900">View my bookings</span>
        </div>
      );
    case "activity":
      return (
        <div className="flex flex-col gap-2.5">
          <b className="font-display text-lg font-bold text-brand-900">Activity</b>
          {[
            { t: "Booked", s: "Today 09:41", done: true },
            { t: "Cleaner assigned", s: "Sam (fictional)", done: true },
            { t: "On the way", s: "Thu · live updates", now: true },
            { t: "Completed", s: "Rate your clean" },
          ].map((r) => (
            <div key={r.t} className="flex items-center gap-2 text-[13px]">
              <span className={cn("size-2 shrink-0 rounded-full", r.done ? "bg-success-700" : r.now ? "bg-gold-500" : "bg-sand-300")} />
              <b className="text-brand-900">{r.t}</b>
              <span className="text-muted">{r.s}</span>
            </div>
          ))}
        </div>
      );
    default:
      return (
        <div className="flex flex-col gap-2.5">
          <b className="font-display text-lg font-bold text-brand-900">Account</b>
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-brand-900 text-[13px] font-semibold text-white">M</span>
            <span>
              <b className="block text-[14px] text-brand-900">Maya R.</b>
              <em className="text-[12px] not-italic text-muted">maya@example.com</em>
            </span>
          </div>
          {[
            ["Saved addresses", "2"],
            ["Payment methods", "Card ••42"],
            ["Notifications", "On"],
            ["Booking history", "6"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between border-t border-sand-100 py-1.5 text-[13px]">
              <span className="text-muted">{k}</span>
              <span className="text-brand-900">{v}</span>
            </div>
          ))}
        </div>
      );
  }
}

export function LabSection() {
  const [stepIndex, setStepIndex] = useState(0);
  const screen = lab.screens[stepIndex];

  function next() {
    setStepIndex((i) => Math.min(STEP_COUNT - 1, i + 1));
  }
  function prev() {
    setStepIndex((i) => Math.max(0, i - 1));
  }

  return (
    <Section id="lab" tone="wash" containerClassName="flex flex-col gap-9">
      <SectionIntro intro={lab.intro} />

      <Reveal className="flex flex-wrap gap-2" role="group" aria-label="App screens">
        {lab.screens.map((s, i) => (
          <button
            key={s.key}
            type="button"
            aria-current={i === stepIndex}
            onClick={() => setStepIndex(i)}
            className={cn(
              "min-h-10 rounded-full border px-4 text-[14px] transition-colors duration-200",
              i === stepIndex ? "border-brand-900 bg-brand-900 font-semibold text-white" : "border-sand-300 bg-white text-muted hover:border-brand-900 hover:text-brand-900",
            )}
          >
            <span className="mr-1.5 font-mono text-[11px] opacity-70">{i + 1}</span>
            {s.name}
          </button>
        ))}
      </Reveal>

      <Reveal className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="mx-auto overflow-hidden rounded-[28px] border-[6px] border-brand-900 bg-white shadow-[0_30px_70px_rgb(11_70_80/0.16)]">
          <div className="flex items-center justify-between bg-brand-900 px-4 py-2 text-[11px] text-white">
            <span>9:41</span>
            <span>● ● ●</span>
          </div>
          <div className="min-h-[340px] p-4">
            <PhoneScreen index={stepIndex} />
          </div>
          <div className="flex items-center justify-around border-t border-sand-200 py-2.5 text-muted">
            <span>⌂</span>
            <span>☰</span>
            <span>◯</span>
          </div>
        </div>

        <div aria-live="polite" className="flex flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-6">
          <span className="font-mono text-[11px] text-brand-500 uppercase">
            Behind the screen · step {stepIndex + 1} of {STEP_COUNT}
          </span>
          <b className="font-display text-xl font-bold text-brand-900">{screen.name}</b>
          <p className="m-0 text-[14px] text-muted">{screen.app}</p>

          <div className="flex flex-col gap-0">
            {[
              { k: "App", v: screen.app },
              { k: "API", v: screen.api, mono: true },
              { k: "Business logic", v: screen.logic },
              { k: "Database", v: screen.db },
              { k: "Admin dashboard", v: screen.admin },
            ].map((row) => (
              <div key={row.k} className="flex items-start justify-between gap-3 border-t border-sand-100 py-2.5 text-[13.5px] first:border-t-0">
                <span className="w-[120px] shrink-0 font-mono text-[11px] text-brand-500 uppercase">{row.k}</span>
                <span className={cn("text-right text-brand-900", row.mono && "font-mono text-[13px]")}>{row.v}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              aria-label="Previous screen"
              onClick={prev}
              className="flex size-10 items-center justify-center rounded-full border border-sand-300 bg-white text-brand-900 hover:border-brand-900"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next screen"
              onClick={next}
              className="flex size-10 items-center justify-center rounded-full border border-sand-300 bg-white text-brand-900 hover:border-brand-900"
            >
              →
            </button>
            <span className="font-mono text-[11px] text-muted uppercase">{lab.disclaimer}</span>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
