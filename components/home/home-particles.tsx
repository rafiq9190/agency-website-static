"use client";

import type { ReactNode } from "react";
import { ParticleField } from "@/components/particles/particle-field";
import type { SlotConfig } from "@/lib/particles/engine";
import { shapes, textShape as t } from "@/lib/particles/shapes";

/** Which shapes appear in each home-page slot, top to bottom. */
const homeSlots = (): Record<string, SlotConfig> => ({
  hero: { sources: ["found.", "calls.", "booked."].map(t), interval: 4800 },
  pain: { sources: [t("$?"), shapes.pin, shapes.chat, shapes.monitor], sync: true },
  services: { sources: [shapes.pin, shapes.monitor, shapes.target, shapes.chat, shapes.phone], interval: 3000 },
  how: { sources: [t("1 · 2 · 3"), t("easy.")], interval: 3600 },
  report: { sources: [shapes.chart, t("100%")], interval: 3800 },
  results: { sources: [shapes.stars, t("results.")], interval: 3800 },
  pricing: { sources: [t("$"), t("fair.")], interval: 3800 },
  faq: { sources: [t("?"), t("honest.")], interval: 3800 },
  cta: { sources: ["your turn.", "let’s grow."].map(t), interval: 3800 },
});

export function HomeParticles({ children }: { children: ReactNode }) {
  return <ParticleField slots={homeSlots}>{children}</ParticleField>;
}
