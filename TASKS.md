# Website build tracker

Tracks every page from the design canvas
([Local Agency — Color Scheme & Presentation Plan](https://claude.ai/artifact/KMrgeDFHN7DXEJab8MPGY5)):
what's built, what's left, and which sections each page contains.

**How to use:** tick a box (`- [x]`) when a section is built, and update the page's
status in the overview table. Section names match the `id`s in the design files, so
`#challenges` in the design becomes `<Section id="challenges">` in the code.

**Status key:** ✅ Done · 🟡 In progress · ⬜ Not started · 📘 Reference only (not a page)

> Note: the home page uses the **Rivora** local-agency brand. The other pages in the
> design are branded **RivoraTech**. Decide on one name before building page 4 onwards.

---

## Overview

| #  | Page                    | Route (suggested)                | Design file            | Status | Sections |
|----|-------------------------|----------------------------------|------------------------|:------:|:--------:|
| 1  | Color scheme            | —                                | `Main.dc.html`         | 📘 | — |
| 2  | How we present it       | —                                | `Plan.dc.html`         | 📘 | — |
| 3  | **Homepage**            | `/`                              | `Home.dc.html`         | ✅ | 15/15 |
| 4  | Services                | `/services`                      | `Services.dc.html`     | ✅ | 9/9 |
| 5  | Business Solutions      | `/business-solutions`            | `LocBusiness.dc.html`  | ✅ | 9/9 |
| 6  | Agency Partnerships     | `/agency-partnerships`           | `LocAgency.dc.html`    | ✅ | 10/10 |
| 7  | Web Development         | `/services/web-development`      | `LocWeb.dc.html`       | ✅ | 12/12 |
| 8  | E-commerce              | `/services/ecommerce`            | `LocCommerce.dc.html`  | ✅ | 14/14 |
| 9  | AI & Automation         | `/services/ai-automation`        | `LocAutomation.dc.html`| ✅ | 14/14 |
| 10 | Custom Software         | `/services/custom-software`      | `LocSoftware.dc.html`  | ✅ | 14/14 |
| 11 | SEO & Digital Growth    | `/services/seo`                  | `LocSeo.dc.html`       | ✅ | 15/15 |
| 12 | Headless CMS            | `/services/headless-cms`         | `LocCms.dc.html`       | ✅ | 19/19 |
| 13 | Mobile App Development  | `/services/mobile-apps`          | `LocMobileApp.dc.html` | ✅ | 18/18 |
| 14 | MVP Development         | `/services/mvp`                  | `LocMvp.dc.html`       | ✅ | 20/20 |
| 15 | Work & Portfolio        | `/work`                          | `LocWork.dc.html`      | ⬜ | 0/6 |
| 16 | Case study (template)   | `/work/[slug]`                   | `LocCase.dc.html`      | ⬜ | 0/13 |
| 17 | Contact & Inquiry       | `/contact`                       | `LocContact.dc.html`   | ✅ | 4/4 |
| 18 | Inquiry confirmation    | `/contact/thank-you`             | `LocThanks.dc.html`    | ⬜ | 0/2 |
| 19 | Insights & Blog         | `/insights`                      | `LocInsights.dc.html`  | ⬜ | 0/8 |
| 20 | Article (template)      | `/insights/[slug]`               | `LocArticle.dc.html`   | ⬜ | 0/9 |
| 21 | Global navigation       | shared component                 | `LocNav.dc.html`       | 🟡 | 2/5 |
| 22 | Mobile menu             | shared component                 | `LocNavMenu.dc.html`   | 🟡 | 1/3 |

**Progress:** 13 of 18 pages done · 2 shared parts in progress

---

## Shared building blocks

These already exist in the code. Reuse them on every new page before writing anything new.

| Part | File | Status |
|------|------|:------:|
| Design tokens (colours, fonts, animations) | `app/globals.css` | ✅ |
| `Heading` + `HeadingAccent` (all heading sizes) | `components/ui/heading.tsx` | ✅ |
| `Eyebrow`, `Lead`, `SerifAccent` | `components/ui/typography.tsx` | ✅ |
| `Button`, `ButtonLink` | `components/ui/button.tsx` | ✅ |
| `Card`, `CardTag`, `CardFooter` | `components/ui/card.tsx` | ✅ |
| `Section`, `Container`, `SectionIntro` | `components/ui/` | ✅ |
| `BulletList`, `CheckItem`, `DataRow`, `Chip` | `components/ui/lists.tsx` | ✅ |
| `Field`, `SelectField` | `components/ui/form-field.tsx` | ✅ |
| `Reveal`, `useInView`, `DrawLine` | `components/ui/` | ✅ |
| `Icon`, `Stars` | `components/ui/icons.tsx` | ✅ |
| Particle field + `ParticleSlot` | `components/particles/`, `lib/particles/` | ✅ |
| Header, footer, announcement bar, logo | `components/layout/` | ✅ |
| Breadcrumb | `components/ui/breadcrumb.tsx` | ✅ |
| FAQ list (move out of `faq-section.tsx` into `ui/`) | — | ⬜ |
| Final "start a project" CTA band (`#start`, used on most pages) | — | ⬜ |
| Form handling (send form data somewhere) | — | ⬜ |
| Set real values for `[PHONE]`, `[EMAIL]`, `[YOUR PRICE]` | `content/` | ⬜ |

---

## 1 · Color scheme — 📘 reference only
- Palette and type choices. Already captured in `app/globals.css`.

## 2 · How we present it — 📘 reference only
- The plan for the homepage story: Hero → Sound familiar? → Services as outcomes → Proof → Full transparency → How it works → Packages → Who we help → FAQ + final ask.

---

## 3 · Homepage — ✅ Done
Route `/` · `app/page.tsx` · content in `content/home.ts`

- [x] Announcement bar — `components/layout/announcement-bar.tsx`
- [x] Header with nav, CTA and mobile menu — `components/layout/site-header.tsx`
- [x] Hero (`#top`): particle words, rising headline, chips, CTAs, trust badges — `hero.tsx`
- [x] Industries marquee — `industry-marquee.tsx`
- [x] Sound familiar? (pain points carousel + what it costs) — `pain-section.tsx`
- [x] Services (`#services`): particle showcase + 5 service cards — `services-section.tsx`
- [x] Compare your options (`#why`) table — `comparison-section.tsx`
- [x] How it works (`#how`): 3 steps — `process-section.tsx`
- [x] Full transparency: sample monthly report — `report-section.tsx`
- [x] Who we help (`#industries`): 6 industry cards — `industries-section.tsx`
- [x] Client results (`#results`): case studies + testimonials — `results-section.tsx`
- [x] Pricing (`#pricing`): 3 plans — `pricing-section.tsx`
- [x] FAQ (`#faq`) — `faq-section.tsx`
- [x] Free audit (`#audit`) + form — `audit-section.tsx`, `audit-form.tsx`
- [x] Footer — `components/layout/site-footer.tsx`

Still open on this page:
- [ ] Connect the audit form to a backend or form service
- [ ] Replace placeholders: rating, review count, case-study numbers, testimonials, prices

---

## 4 · Services — ✅ Done
Route `/services` · `app/services/page.tsx` · content in `content/services.ts`

- [x] `#top` — Hero + breadcrumb: "Five services. One team for local growth." — `services-hero.tsx`
- [x] `#pick` — Start with the problem. We'll match the service. — `pick-section.tsx`
- [x] `#seo` — Show up first when neighbors search. — `service-detail-section.tsx`
- [x] `#web` — A website that turns visitors into calls. — `service-detail-section.tsx`
- [x] `#ads` — Pay for leads, not just clicks. — `service-detail-section.tsx`
- [x] `#social` — Stay top of mind in your town. — `service-detail-section.tsx`
- [x] `#apps` — Your own app, in your customers' pockets. — `service-detail-section.tsx`
- [x] `#together` — One team, one plan, one monthly report. — `together-section.tsx`
- [x] `#audit` — Find out where you're losing customers. *(reused homepage `AuditSection`)*

Still open on this page:
- [ ] Replace `[YOUR PRICE]` placeholders with real prices

## 5 · Business Solutions — ✅ Done
Route `/business-solutions` · `LocBusiness.dc.html`

- [x] `#top` — Hero + breadcrumb: "A stronger digital presence starts with the right solution."
- [x] `#challenges` — Wherever your business is today, we can help you move forward.
- [x] `#solutions` — The right solution for your next stage.
- [x] `#build` — Everything your business needs to work better online.
- [x] `#work` — Built around real business needs.
- [x] `#process` — A clear process from first conversation to launch.
- [x] `#why` — A thoughtful partner for your digital growth.
- [x] `#faq` — A few things you may want to know.
- [x] `#start` — Let's build what your business needs next.

## 6 · Agency Partnerships — ✅ Done
Route `/agency-partnerships` · `LocAgency.dc.html`

- [x] `#top` — Hero + breadcrumb: "Your designs. Our development. Delivered under your brand."
- [x] `#challenges` — Great clients. Limited development capacity.
- [x] `#models` — Three ways to work together.
- [x] `#capabilities` — The stack your clients ask for.
- [x] `#process` — We plug into the way your agency already works.
- [x] `#principles` — Your client relationship is never at risk.
- [x] `#grow` — Try us on one task before you commit.
- [x] `#work` — The kind of work agencies bring us.
- [x] `#faq` — Questions agencies usually ask first.
- [x] `#partner` — Let's expand what your agency can deliver.

## 7 · Web Development — ✅ Done
Route `/services/web-development` · `LocWeb.dc.html`

- [x] `#top` — Hero + breadcrumb: "Websites that work as hard as your business does."
- [x] `#benefits` — What a professional website does for your business.
- [x] `#paths` — Launch, redesign or expand.
- [x] `#types` — Built for the way your business works.
- [x] `#compare` — Same business. A completely different first impression.
- [x] `#features` — Included in every website we build.
- [x] `#tech` — The right platform for each project.
- [x] `#work` — Websites built around real needs.
- [x] `#process` — From first call to launch, step by step.
- [x] `#selector` — Tell us what you need. Get a proposal. *(interactive)*
- [x] `#faq` — Website questions, answered honestly.
- [x] `#start` — Ready for a website that works for you?

## 8 · E-commerce — ✅ Done
Route `/services/ecommerce` · `LocCommerce.dc.html`

- [x] `#top` — Hero + breadcrumb: "Online stores where every click connects to your business."
- [x] `#challenges` — Is your store holding your business back?
- [x] `#stages` — Launch, optimize, scale.
- [x] `#platforms` — Choosing the right platform, in plain English.
- [x] `#journey` — Follow one order, from first click to fulfilment. *(interactive)*
- [x] `#functionality` — When your store needs to do more.
- [x] `#ecosystem` — One order. Every system updated.
- [x] `#types` — Stores for every kind of product.
- [x] `#quality` — Tested before a single customer checks out.
- [x] `#work` — Commerce work, honestly labeled.
- [x] `#process` — A careful path from plan to first order.
- [x] `#selector` — Tell us about your store. *(interactive)*
- [x] `#faq` — E-commerce questions, answered.
- [x] `#start` — Let's build a store that runs smoothly.

## 9 · AI & Automation — ✅ Done
Route `/services/ai-automation` · `LocAutomation.dc.html`

- [x] `#top` — Hero + breadcrumb: "Less busywork. Faster responses. People in control."
- [x] `#challenges` — Where your team's time quietly disappears.
- [x] `#solutions` — Five ways to take work off your team's plate.
- [x] `#simulator` — Watch one request become a finished process. *(interactive)*
- [x] `#compare` — Rules where you need certainty. AI where you need judgement.
- [x] `#ecosystem` — Your tools, finally talking to each other.
- [x] `#usecases` — What changes, team by team.
- [x] `#tech` — Built in layers you can understand.
- [x] `#controls` — Automation you can trust, check and switch off.
- [x] `#process` — Start small, prove it works, then expand.
- [x] `#calculator` — How much time could you get back? *(interactive)*
- [x] `#work` — Automation work, honestly labeled.
- [x] `#faq` — AI and automation questions, answered.
- [x] `#start` — Let's find the work your team shouldn't be doing.

## 10 · Custom Software — ✅ Done
Route `/services/custom-software` · `LocSoftware.dc.html`

- [x] `#top` — Hero + breadcrumb: "Software shaped around how your business works."
- [x] `#challenges` — When your business outgrows its tools.
- [x] `#solutions` — What we build.
- [x] `#builder` — Build your platform, one module at a time. *(interactive)*
- [x] `#architecture` — Built in layers, so it can grow without starting over.
- [x] `#compare` — Custom isn't always the answer. Here's how to decide.
- [x] `#industries` — Practical systems for real operations.
- [x] `#engineering` — Modern, well-supported technology you won't be locked into.
- [x] `#quality` — Every change is checked before it reaches your team.
- [x] `#work` — Software we've built and are building.
- [x] `#process` — Working software early, and often.
- [x] `#planner` — Tell us about your project. *(interactive)*
- [x] `#faq` — Custom software questions, answered.
- [x] `#start` — Let's build the system your business runs on.

## 11 · SEO & Digital Growth — ✅ Done
Route `/services/seo` · `LocSeo.dc.html`

- [x] `#top` — Hero + breadcrumb: "Be easier to find. Easier to choose. Easy to measure."
- [x] `#challenges` — A good business with a website that isn't pulling its weight.
- [x] `#services-seo` — Six areas, one goal: more of the right customers.
- [x] `#lab` — See what an audit finds, and what fixing it changes. *(interactive)*
- [x] `#local` — Be the obvious choice nearby.
- [x] `#ecosystem` — Growth is a loop, not a one-off fix.
- [x] `#types` — Different businesses, different first priorities.
- [x] `#engineering` — SEO done by people who build websites.
- [x] `#tools` — Measured with standard tools, reported in plain language.
- [x] `#audit` — Request a website audit. *(form)*
- [x] `#models` — Work with us once, or keep improving together.
- [x] `#work` — Results shown with dates and sources, or not at all.
- [x] `#process` — Fix the foundations, then keep improving.
- [x] `#faq` — SEO questions, answered honestly.
- [x] `#start` — Let's find out what's holding your website back.

## 12 · Headless CMS — ✅ Done
Route `/services/headless-cms` · `LocCms.dc.html`

- [x] `#top` — Hero + breadcrumb: "Write it once. Publish it everywhere."
- [x] `#challenges` — When content is trapped inside the website.
- [x] `#explain` — The difference is where your content lives.
- [x] `#platforms` — Five headless platforms, honestly compared.
- [x] `#services-cms` — From content model to live front-end.
- [x] `#studio` — Edit the content. Watch every channel update. *(interactive)*
- [x] `#architecture` — How a headless platform fits together.
- [x] `#compare` — The trade-offs, side by side.
- [x] `#industries` — Where headless earns its place.
- [x] `#editor` — Built for the people who publish every day.
- [x] `#migration` — Move platforms without losing content or rankings.
- [x] `#engineering` — Modern front-ends on proven foundations.
- [x] `#seo-headless` — Headless done right is great for search.
- [x] `#agencies` — Sell headless without hiring a headless team.
- [x] `#work` — Headless work, clearly labeled.
- [x] `#process` — Content first, then code.
- [x] `#recommend` — Which CMS could fit your project? *(interactive)*
- [x] `#faq` — Headless CMS questions, answered.
- [x] `#start` — Let's free your content from a single website.

## 13 · Mobile App Development — ✅ Done
Route `/services/mobile-apps` · `LocMobileApp.dc.html`

- [x] `#top` — Hero + breadcrumb: "From app idea to the app your customers keep."
- [x] `#challenges` — Why so many apps get deleted, or never launched.
- [x] `#services-mob` — What we build for mobile.
- [x] `#lab` — Tap through an app. See what happens behind it. *(interactive)*
- [x] `#compare` — Three ways to build an app. The right one depends on your app.
- [x] `#types` — Apps that earn a place on the home screen.
- [x] `#architecture` — The app is the front door. The backend runs the house.
- [x] `#features` — The features that make an app worth installing.
- [x] `#design` — Designed for thumbs, not just screens.
- [x] `#engineering` — A practical, proven mobile stack.
- [x] `#extend` — Already have software? Give it a mobile app.
- [x] `#quality` — Tested on real devices before your users see it.
- [x] `#work` — Mobile work, labelled honestly.
- [x] `#process` — From first sketch to the app stores.
- [x] `#planner` — Tell us about your app. *(interactive)*
- [x] `#startups` — Have an app idea? Prove it before you build all of it.
- [x] `#faq` — Mobile app questions, answered.
- [x] `#start` — Let's put your business in your customers' pockets.

## 14 · MVP Development — ✅ Done
Route `/services/mvp` · `LocMvp.dc.html`

- [x] `#top` — Hero + breadcrumb: "Build the version that proves your idea."
- [x] `#challenges` — Most products don't fail because of code.
- [x] `#what` — Small in scope. Not small in quality.
- [x] `#services-mvp` — From first conversation to first customers.
- [x] `#scope` — Decide what goes into version one. *(interactive)*
- [x] `#types` — Different products, different first versions.
- [x] `#compare` — Build only as much as the question needs.
- [x] `#validation` — Test the riskiest assumption first, as cheaply as possible.
- [x] `#prioritize` — Value first, effort second, opinions last.
- [x] `#architecture` — A small product on a foundation that can grow.
- [x] `#business` — The product has to work as a business, too.
- [x] `#engineering` — Modern tools that keep your options open.
- [x] `#process` — From idea to learning, in clear stages.
- [x] `#method` — You always know what's done, what's next, and why.
- [x] `#models` — Start where you are.
- [x] `#work` — Real product decisions, clearly labeled.
- [x] `#ownership` — Your idea, your code, your product.
- [x] `#planner` — Tell us about your product idea. *(interactive)*
- [x] `#faq` — MVP questions, answered.
- [x] `#start` — Let's find the smallest version worth building.

## 15 · Work & Portfolio — ⬜ Not started
Route `/work` · `LocWork.dc.html`

- [ ] `#top` — Hero: "Real work. Honestly labeled. Explained in depth."
- [ ] `#featured` — Featured project: Home Services Management Platform
- [ ] `#projects` — Browse by what you need. *(filterable grid)*
- [ ] `#anatomy` — What's behind one website.
- [ ] `#capabilities` — Business understanding and engineering, together.
- [ ] `#start` — Planning something like this?

## 16 · Case study (template) — ⬜ Not started
Route `/work/[slug]` · `LocCase.dc.html` · one template, content per project

- [ ] `#top` — Hero + breadcrumb: "[Project name]: [outcome headline]"
- [ ] `#overview` — Short overview
- [ ] `#challenge` — What needed to change
- [ ] `#solution` — How we approached it
- [ ] `#design` — Design approach
- [ ] `#walkthrough` — Key features, step by step
- [ ] `#architecture` — How it's built
- [ ] `#decisions` — Challenges and the choices we made
- [ ] `#results` — What changed, with evidence
- [ ] `#contribution` — Who did what
- [ ] `#tech` — Tech stack
- [ ] `#related` — Related projects
- [ ] `#cta` — Planning something similar?

## 17 · Contact & Inquiry — ✅ Done
Route `/contact` · `LocContact.dc.html`

- [x] `#top` — "Let's talk about what you're building." Inquiry form with a "Just say hello" option and an in-page thank-you state *(form)*
- [x] `#alternatives` — Whatever's easiest for you (other ways to reach us).
- [x] `#after` — What happens next.
- [x] `#faq` — Before you get in touch.

## 18 · Inquiry confirmation — ⬜ Not started
Route `/contact/thank-you` · `LocThanks.dc.html`

- [ ] `#top` — "Thank you, [first name]. We've got your inquiry."
- [ ] Related work and services links

## 19 · Insights & Blog — ⬜ Not started
Route `/insights` · `LocInsights.dc.html`

- [ ] `#top` — Hero: "Practical thinking on building, growing and running digital businesses."
- [ ] `#featured` — Featured article
- [ ] `#browse` — Browse all articles *(filters)*
- [ ] `#objectives` — What are you trying to do?
- [ ] `#industries` — Reading for your kind of business.
- [ ] `#resources` — From reading to doing.
- [ ] `#newsletter` — New guides, now and then. *(form)*
- [ ] `#start` — Have a question we haven't answered?

## 20 · Article (template) — ⬜ Not started
Route `/insights/[slug]` · `LocArticle.dc.html` · sample article: WordPress → Next.js migration

- [ ] `#top` — Article header + breadcrumb
- [ ] `#why` — Why migrations lose rankings
- [ ] `#inventory` — Step 1: Make a complete inventory
- [ ] `#map` — Step 2: Map old URLs to new ones
- [ ] `#architecture` — Step 3: Keep content and SEO data together
- [ ] `#checklist` — Step 4: Check everything before launch
- [ ] `#after` — Step 5: Watch closely after launch
- [ ] `#faq-a` — Questions people ask
- [ ] Keep reading (related articles)

---

## 21 · Global navigation (desktop) — 🟡 In progress
Shared · `LocNav.dc.html`

- [x] Basic sticky header with nav links and CTA (homepage version)
- [x] Services directory drop-down
- [ ] All header states from the design (8 preview states)
- [ ] Breadcrumbs component for inner pages
- [x] "Let's Talk" button on every page (global CTA + footer + nav links now use absolute `/#...` hrefs so they resolve correctly from any route)

## 22 · Mobile menu — 🟡 In progress
Shared · `LocNavMenu.dc.html`

- [x] Basic drop-down menu below `lg` (homepage version)
- [x] Full-screen touch menu as designed (Services + Solutions accordions, pinned CTA)
- [x] Current-page heading inside the menu
