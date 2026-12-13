# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Marketing site for **Rivora** ("digital growth for US local businesses"), built with Next.js
App Router, React 19, TypeScript and Tailwind CSS v4. Only the homepage (`/`) is built so far;
`TASKS.md` tracks every other page from the original design canvas and what sections each needs.

`TASKS.md` is the source of truth for what to build next — read it before starting new page work.

## Design files

The original page designs are copied into `design/pages/*.dc.html` (one file per page), so they
can be read without access to the claude.ai canvas. `design/README.md` explains how to read them
and maps each file to its page and route. Before building a page, open its design file and
rebuild it section by section (`<section id="…">` ids match the `TASKS.md` checklists). Treat the
inline styles in those files as the visual spec: translate them to the tokens in
`app/globals.css` and the primitives in `components/ui/`, never copy them into the code.
When a section from `TASKS.md` is implemented, tick its checkbox and update the page's status in
the overview table.

## Commands

```bash
npm run dev      # start dev server (Turbopack, localhost:3000)
npm run build    # production build
npm run start    # run the production build
npm run lint      # eslint
```

There is no test suite configured.

## Important: this is a pre-release Next.js version

`package.json` pins `next@16.5.1` and `react@19.3.1` — newer than most training data and with
breaking changes vs. the Next.js you may know. Before writing Next.js-specific code (routing,
data fetching, caching, config), check `node_modules/next/dist/docs/` for current behavior rather
than assuming prior knowledge. Notable non-default flags enabled in `next.config.ts`:
`experimental.agentFeedback`, `cacheComponents`, `partialPrefetching`. `AGENTS.md` is
auto-managed by `next dev`/`next build` (regenerated agent-rules/upgrade/feedback blocks) —
commit it as-is rather than editing its content.

## Architecture

**Content/component split.** Page copy lives in `content/*.ts` (e.g. `content/home.ts`,
`content/site.ts`), fully typed, separate from the components that render it. Adding a service
card, FAQ entry or pricing plan is a data edit in `content/`, not a component change. Placeholder
values that still need real data are wrapped in `[BRACKETS]` (e.g. `site.contact.phone`,
`hero.trust[0].strong`) — grep for `[` in `content/` to find what's still a placeholder.

**Section components.** Each homepage section is a standalone component under
`components/home/*-section.tsx` (or `hero.tsx`), imported and ordered in `app/page.tsx`. A
section is a thin shell: it pulls its copy from the matching export in `content/home.ts` and
composes shared UI primitives. Section `id`s (e.g. `id="top"`, `id="pricing"`) match the anchor
IDs used in `content/site.ts` nav links and in the original `.dc.html` design files referenced
from `TASKS.md` — keep them in sync when building new pages.

**UI primitives** (`components/ui/`) are the only building blocks sections should use for layout
and typography: `Section`/`Container`/`SectionIntro`, `Heading`/`HeadingAccent`, `Eyebrow`/`Lead`/`SerifAccent`,
`Button`/`ButtonLink`, `Card`, `BulletList`/`CheckItem`/`DataRow`/`Chip`, `Field`/`SelectField`,
`Reveal`/`DrawLine`, `Icon`/`Stars`. Check this directory before adding a new low-level pattern —
most are already there. `cn()` in `lib/cn.ts` is the only classname helper: it filters falsy
values and runs `tailwind-merge`, so a `className` prop passed to a component overrides that
component's conflicting defaults (`cn("text-2xl", "text-4xl")` → `text-4xl`).

**Headings.** Every heading uses `Heading` from `components/ui/heading.tsx`. All heading sizes are
defined there as variants — `display`, `h1`–`h6`, `label` — and nowhere else. `variant` sets the
look, `as` sets the HTML tag when it should differ (e.g. a card title: `variant="h5" as="h3"`), and
`className` adds or overrides styles. Keep one `h1` per page, `h2` per section, `h3` inside.

**Design tokens live in `app/globals.css`**, not in component files. All colors (brand teal scale,
warm neutrals, gold/success accents), fonts, and keyframe animations are defined once via
Tailwind v4 `@theme`, then consumed as plain utility classes (`bg-brand-900`, `font-display`,
`animate-rise`, …). Change a token there, not inline. Fonts are loaded via `next/font/google` in
`app/layout.tsx` (Inter, Plus Jakarta Sans, Instrument Serif) and exposed as the CSS variables
`globals.css` maps to `--font-sans`/`--font-display`/`--font-serif`.

**Particle field.** `components/particles/particle-field.tsx` + `lib/particles/engine.ts`. Each
`<ParticleSlot id="...">` draws its own small canvas inside its own section: the dots form that
slot's shape (`lib/particles/shapes.ts`), morph between its shapes on a timer, and scroll with the
section. Particles never travel between sections, and a slot only animates while it's on screen. A
page wraps its content in a `*Particles` client component (see `components/home/home-particles.tsx`)
that declares the `slots` map — this is the one place that defines which shapes appear where. A slot
inside a `data-particle-dark` element (set automatically by `<Section tone="dark">`) uses the light
palette. Outside a `*Particles` wrapper, a `ParticleSlot` is just an empty box.

**Free-audit drawer.** `components/audit/audit-drawer.tsx` slides a free-audit form in from the
right. `AuditDrawerProvider` wraps the site in `app/layout.tsx`; use `<AuditDrawerButton href="…">`
(same props as `ButtonLink`, `href` is the no-JavaScript fallback) for any "free audit" button, or
`useAuditDrawer().open()` from a client component.

**Path alias:** `@/*` maps to the project root (`tsconfig.json`), e.g. `@/content/home`,
`@/components/ui/button`.

## Conventions

- `AnnouncementBar`, `SiteHeader`, `<main>` and `SiteFooter` are rendered once in `app/layout.tsx`
  and wrap every route. A new page's component only returns its ordered list of section
  components (wrapped in a `*Particles` component first, if the page needs the particle effect) —
  do not re-import or re-render the shared chrome per page.
- Keep copy out of components — add it to the relevant `content/*.ts` file and import it.
- Style with Tailwind utilities only: no `<style>` tags, no custom CSS class names, and no inline
  `style` except for values computed at runtime (animation delays, chart bar heights).
- Don't set font sizes on headings by hand; pick a `Heading` variant (or add one in `heading.tsx`).
- Keep `[BRACKETED]` placeholders from the design; never invent numbers, reviews or prices.
- Reuse shared sections across pages where `TASKS.md` notes it (e.g. `AuditSection` is reused
  on `/services`) rather than duplicating markup.
