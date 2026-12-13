/**
 * Copy for /agency-partnerships. Sections render whatever is in here, so
 * adding a model, capability or FAQ is a data change, not a component
 * change. Replace the [BRACKETED] placeholders with real details.
 */
import type { Crumb } from "@/components/ui/breadcrumb";
import type { SectionIntro } from "./home";

export const agencyPartnershipsHero = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Solutions", href: "/services" },
    { label: "For Agencies" },
  ] satisfies Crumb[],
  eyebrow: "Agency Partnerships",
  title: "Your designs. Our development.",
  titleAccent: "Delivered under your brand.",
  description:
    "RivoraTech is the development partner behind digital, SEO and marketing agencies and branding studios. We turn your approved designs into fast, reliable websites and platforms, so you can say yes to more client work.",
  primaryCta: { label: "Discuss a Partnership", href: "#partner" },
  secondaryCta: { label: "See How We Work", href: "#process" },
  note: "White-label by default. We never contact your clients.",
};

export type ChallengeRow = { n: string; when: string; risk: string; help: string };

export const challenges = {
  intro: {
    eyebrow: "The agency reality",
    title: "Great clients. Limited development capacity.",
    description: "Winning the work is only half the job. These are the moments where a reliable development partner makes the difference.",
  } satisfies SectionIntro,
  columns: ["When this happens", "What it puts at risk", "How we help"],
  rows: [
    {
      n: "01",
      when: "Three projects land in the same month.",
      risk: "Deadlines slip, or you turn work away.",
      help: "Overflow developers who take on full projects or sprints during the crunch.",
    },
    {
      n: "02",
      when: "A client asks for something your team rarely builds.",
      risk: "Saying no, or learning on a paid project.",
      help: "Specialists for headless CMS, Shopify, integrations and tracking.",
    },
    {
      n: "03",
      when: "You need developers, but hiring is slow and risky.",
      risk: "Fixed salaries for uneven workloads.",
      help: "Capacity per project or per month. Start with one small task.",
    },
    {
      n: "04",
      when: "The build doesn't match the design you sold.",
      risk: "Client trust and your reputation.",
      help: "Design-accurate builds, staging reviews and a QA checklist before handover.",
    },
  ] satisfies ChallengeRow[],
};

export type ModelKind = "whitelabel" | "overflow" | "specialist";
export type Model = {
  n: string;
  short: string;
  name: string;
  how: string;
  best: string;
  get: string[];
  engage: string;
  kind: ModelKind;
  diagLabel: string;
};

export const models = {
  intro: {
    eyebrow: "Partnership models",
    title: "Three ways to work together.",
  } satisfies SectionIntro,
  items: [
    {
      n: "01",
      short: "White-Label",
      name: "White-Label",
      how: "We build under your agency's name. Your client only ever deals with you; we stay in the background.",
      best: "Agencies who sell the full project and want development handled end to end, invisibly.",
      get: [
        "Staging links on your domain",
        "Documents and handover notes branded for you",
        "No RivoraTech mention anywhere your client can see",
        "One named lead developer for the project",
      ],
      engage: "Per project",
      kind: "whitelabel",
      diagLabel: "Your client talks only to your agency; RivoraTech delivers behind the scenes",
    },
    {
      n: "02",
      short: "Overflow",
      name: "Overflow Capacity",
      how: "Our developers slot into your existing delivery team when you're at capacity, working alongside your PM and developers.",
      best: "Agencies with a steady pipeline who need extra hands during a busy stretch, not a permanent hire.",
      get: [
        "Developers who join your stack and standards",
        "Flexible capacity, scaled up or down by month",
        "Your PM stays in control of the project",
        "No recruiting, onboarding or severance overhead",
      ],
      engage: "Per sprint or month",
      kind: "overflow",
      diagLabel: "RivoraTech developers join your existing delivery team as added capacity",
    },
    {
      n: "03",
      short: "Specialist",
      name: "Specialist Support",
      how: "You bring the client relationship and the rest of the build. We handle the one piece your team doesn't do often: headless CMS, Shopify or a tricky integration.",
      best: "Agencies who are strong generalists but occasionally need deep expertise on one module.",
      get: [
        "A specialist for the exact piece you need",
        "Clear handoff back into your build",
        "Documentation so your team can maintain it",
        "No ongoing commitment beyond the task",
      ],
      engage: "Per task",
      kind: "specialist",
      diagLabel: "RivoraTech supplies one specialist module inside your agency's build",
    },
  ] satisfies Model[],
};

export type Capability = { n: string; name: string; intro: string; requests: string[]; file: string; code: string };

export const capabilities = {
  intro: {
    eyebrow: "Technical capabilities",
    title: "The stack your clients ask for.",
    description: "Pick a platform to see the kind of agency requests we take on.",
  } satisfies SectionIntro,
  items: [
    {
      n: "01",
      name: "WordPress",
      intro: "Custom themes, plugin development and performance fixes on the platform most agency clients already run.",
      requests: ["Custom theme builds from an approved design", "Plugin conflicts and performance audits", "Headless WordPress with a Next.js front end", "Security hardening and migrations"],
      file: "functions.php",
      code: "add_action('after_setup_theme', function () {\n  add_theme_support('post-thumbnails');\n});",
    },
    {
      n: "02",
      name: "Shopify",
      intro: "Custom storefronts, theme edits and app integrations for agency clients running Shopify stores.",
      requests: ["Custom storefronts beyond the theme editor", "Checkout and app integrations", "Speed and Core Web Vitals fixes", "Migrations from another platform"],
      file: "sections/hero.liquid",
      code: "{% schema %}\n{ \"name\": \"Hero\", \"settings\": [...] }\n{% endschema %}",
    },
    {
      n: "03",
      name: "Headless CMS",
      intro: "Decoupled front ends on Sanity, Contentful or similar, for clients who want editorial control without a monolithic CMS.",
      requests: ["Content modelling for marketing teams", "Next.js front end on a headless CMS", "Multi-site and multi-locale setups", "Preview and visual editing"],
      file: "lib/cms.ts",
      code: "export const getPage = (slug: string) =>\n  client.fetch(PAGE_QUERY, { slug });",
    },
    {
      n: "04",
      name: "Next.js / React",
      intro: "Modern, fast front ends for clients who need something beyond what a page builder can deliver.",
      requests: ["Marketing sites with custom interactions", "Dashboards and client portals", "Migrations off WordPress or Webflow", "Performance-critical rebuilds"],
      file: "app/page.tsx",
      code: "export default async function Page() {\n  const data = await getPage('home');\n  return <Hero data={data} />;\n}",
    },
    {
      n: "05",
      name: "Webflow",
      intro: "Custom code and integrations layered onto Webflow builds for clients who want to keep editing visually.",
      requests: ["Custom interactions beyond native Webflow", "CMS structure for larger content sets", "Form and API integrations", "Handoff to your client's editing team"],
      file: "webflow.json",
      code: "{ \"interactions\": [{ \"trigger\": \"scroll\", \"target\": \"#hero\" }] }",
    },
    {
      n: "06",
      name: "Integrations & APIs",
      intro: "Connecting the software a client already runs, so their new site doesn't become another disconnected system.",
      requests: ["CRM and email platform sync", "Booking and payment integrations", "Custom API endpoints for client tools", "Webhooks between platforms"],
      file: "api/webhook.ts",
      code: "export async function POST(req: Request) {\n  const event = await req.json();\n  await syncToCrm(event);\n}",
    },
    {
      n: "07",
      name: "Analytics & tracking",
      intro: "Reliable conversion tracking so a client's marketing spend can actually be measured.",
      requests: ["Server-side tagging and deduplication", "GA4 and ads conversion setup", "Consent-mode and privacy compliance", "Dashboard reporting for the client"],
      file: "tracking/purchase.ts",
      code: "sendEvent('Purchase', order, {\n  eventId: order.id,\n  dedupe: true,\n});",
    },
    {
      n: "08",
      name: "Performance & Core Web Vitals",
      intro: "Speed and vitals fixes for sites a client is already running, usually ahead of an ads or SEO push.",
      requests: ["Image and font optimization", "Render-blocking script audits", "Core Web Vitals remediation", "Before/after performance reports"],
      file: "next.config.js",
      code: "module.exports = {\n  images: { formats: ['image/avif', 'image/webp'] },\n};",
    },
    {
      n: "09",
      name: "Accessibility",
      intro: "WCAG remediation for clients in regulated industries or facing an accessibility complaint.",
      requests: ["WCAG 2.1 AA audits and fixes", "Keyboard and screen-reader testing", "Accessible forms and components", "Ongoing compliance monitoring"],
      file: "a11y/report.md",
      code: "## Findings\n- Missing alt text: 4 images\n- Low contrast: 2 buttons",
    },
  ] satisfies Capability[],
  codeNote: "Code samples are illustrative.",
};

export type ProcessStep = { n: string; title: string; text: string; gets: string };

export const process = {
  intro: {
    eyebrow: "Collaboration & delivery",
    title: "We plug into the way your agency already works.",
  } satisfies SectionIntro,
  steps: [
    { n: "01", title: "Brief & estimate", text: "Share designs, scope and deadline. You get a written estimate and plan within [X] business days.", gets: "You get: scope, estimate, timeline" },
    { n: "02", title: "Kickoff in your tools", text: "We join your Slack, project board and repository, and follow your naming, branching and code standards.", gets: "You get: one named lead developer" },
    { n: "03", title: "Build in milestones", text: "Regular progress updates and staging links on your domain, so you can review before your client does.", gets: "You get: async updates, staging previews" },
    { n: "04", title: "QA & handover", text: "Design-accuracy, cross-browser, mobile, speed and accessibility checks, then documentation for your team.", gets: "You get: QA checklist, handover notes" },
    { n: "05", title: "Support & next phase", text: "Post-launch fixes, then we're ready for the next project or phase.", gets: "You get: support window, priority booking" },
  ] satisfies ProcessStep[],
  toolsLabel: "We work inside:",
  tools: ["Slack", "Jira", "Asana", "ClickUp", "Trello", "GitHub", "Bitbucket", "Your design files"],
};

export type Principle = { n: string; title: string; text: string; doc: string };

export const principles = {
  intro: {
    eyebrow: "Trust & partnership principles",
    title: "Your client relationship is never at risk.",
    description: "These aren't marketing promises. Each one is written into our NDA, partnership agreement or proposal.",
  } satisfies SectionIntro,
  items: [
    { n: "01", title: "Your client stays yours", text: "We never contact, pitch or work directly with your clients.", doc: "Partnership agreement · non-solicitation" },
    { n: "02", title: "Your brand, not ours", text: "No RivoraTech branding on anything your client sees: staging links, emails or documents.", doc: "Partnership agreement" },
    { n: "03", title: "Confidential by default", text: "An NDA is signed before you share any client details.", doc: "NDA" },
    { n: "04", title: "You own the work", text: "Code, assets and documentation transfer to you on payment.", doc: "Proposal · IP terms" },
    { n: "05", title: "Clear, agreed estimates", text: "A written scope before work begins. Any change is agreed in writing first.", doc: "Proposal · change requests" },
    { n: "06", title: "Documented handover", text: "Setup notes and a walkthrough, so your team can maintain the work without us.", doc: "Handover checklist" },
  ] satisfies Principle[],
};

export type GrowStage = { stage: string; title: string; text: string; chip: string };

export const grow = {
  intro: {
    eyebrow: "Start small, grow together",
    title: "Try us on one task before you commit.",
    description: "Trust is earned on real work. Start with something small, then grow the partnership when it's working for you.",
  } satisfies SectionIntro,
  stages: [
    { stage: "Stage 01", title: "Pilot task", text: "A small, real piece of work, such as one template, a set of fixes or an integration. You see our communication, code and QA up close.", chip: "Low commitment" },
    { stage: "Stage 02", title: "First full project", text: "A complete build under your brand, with milestones, staging reviews and a documented handover.", chip: "Fixed scope" },
    { stage: "Stage 03", title: "Ongoing partnership", text: "Reserved monthly capacity and priority scheduling, so you can quote with confidence.", chip: "Monthly capacity" },
  ] satisfies GrowStage[],
  cta: { label: "Start with a pilot task", href: "#partner" },
};

export type AgencyProject = {
  tag: string;
  title: string;
  file: string;
  code: string;
  context: string;
  challenge: string;
  approach: string;
  stack: string;
  result: string;
};

export const work = {
  intro: {
    eyebrow: "Selected technical work",
    title: "The kind of work agencies bring us.",
  } satisfies SectionIntro,
  viewAllCta: { label: "View All Work", href: "/" },
  projects: [
    {
      tag: "Client project",
      title: "WordPress to Next.js migration",
      file: "next.config.js",
      code: "// every legacy URL keeps its ranking\nasync redirects() {\n  return legacyUrls.map(toNextRoute)\n}\n// content from the headless CMS\nexport const revalidate = 60",
      context: "[Client name, or \"under NDA\"]",
      challenge: "A slow WordPress site that was hard to scale, with search rankings that had to be protected.",
      approach: "Rebuilt on Next.js with a headless CMS, keeping URLs and SEO intact.",
      stack: "Next.js · Headless CMS · Vercel",
      result: "[Add a verified result]",
    },
    {
      tag: "Client project",
      title: "Headless Shopify storefront + tracking",
      file: "tracking/purchase.ts",
      code: "// server-side purchase event, deduplicated\nsendEvent(\"Purchase\", order, {\n  eventId: order.id,\n  dedupe: true\n})",
      context: "[Client name, or \"under NDA\"]",
      challenge: "[A store that needed a faster custom storefront and reliable conversion tracking]",
      approach: "[Custom storefront on Shopify with server-side tracking]",
      stack: "Shopify · Next.js · Server-side tracking",
      result: "[Add a verified result]",
    },
    {
      tag: "Concept",
      title: "Design-to-build QA checklist",
      file: "",
      code: "",
      context: "What it is",
      challenge: "How we compare every built page against your design file before handover.",
      approach: "What you sold is what your client receives.",
      stack: "",
      result: "Concept. No client results.",
    },
  ] satisfies AgencyProject[],
};

export const agencyFaq = {
  eyebrow: "Partnership FAQs",
  title: "Questions agencies",
  titleAccent: "usually ask first.",
  cta: { label: "Ask us something else", href: "#partner" },
  items: [
    { q: "How does white-label development work?", a: "You own the client relationship. We build under your agency's name, using your staging domains, documents and tools. Your client only ever deals with you." },
    { q: "Will you ever contact our clients?", a: "No. We don't contact, pitch or work directly with your clients, and our partnership agreement includes a non-solicitation clause." },
    { q: "Who owns the code and assets?", a: "You do. Code, assets and documentation transfer to you (or your client, as you prefer) on payment." },
    { q: "How do you estimate and bill?", a: "Fixed-scope projects get a written estimate before work starts. Ongoing work can be billed as reserved monthly capacity. Changes to scope are agreed in writing first." },
    { q: "Which tools and platforms do you work with?", a: "WordPress, Shopify, headless CMS platforms, Next.js and React, plus common integrations and analytics tools. We work inside your project management, chat and code tools." },
    { q: "What hours do you work?", a: "We're a remote team with set hours that overlap your working day. [Add your exact hours and time zones.]" },
    { q: "Can we start with a small task?", a: "Yes, and we recommend it. A pilot task is the easiest way to see how we communicate and build before a larger project." },
    { q: "What if the client changes requirements mid-project?", a: "We flag the impact on time and cost straight away and only continue once you've approved the change in writing." },
  ],
};

export const partner = {
  eyebrow: "Become a partner",
  title: "Let's expand what your agency can",
  titleAccent: "deliver.",
  description: "Tell us about your agency and the support you need. We'll reply to arrange a short call, with an NDA first if you'd like.",
  steps: [
    "Send the form. It takes about 2 minutes.",
    "A short intro call, with an NDA first if needed.",
    "A pilot task or first project estimate.",
  ],
  form: {
    title: "Partnership inquiry",
    fields: [
      { name: "agency", label: "Agency name", type: "text" as const, autoComplete: "organization", required: true },
      { name: "name", label: "Your name", type: "text" as const, autoComplete: "name", required: true },
      { name: "email", label: "Work email", type: "email" as const, autoComplete: "email", required: true },
      { name: "website", label: "Agency website (optional)", type: "url" as const, placeholder: "https://" },
    ],
    modelLabel: "Type of support",
    modelOptions: ["White-label", "Overflow", "Specialist", "Not sure yet"],
    stackLabel: "Platforms involved (optional)",
    stackOptions: ["WordPress", "Shopify", "Headless CMS", "Next.js / React", "Integrations", "Mobile app", "MVP / product"],
    timelineLabel: "Timeline",
    timelineOptions: ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"],
    descLabel: "Project or partnership details (optional)",
    descPlaceholder: "Current project, typical workload, or what you'd like help with.",
    submit: "Discuss a Partnership",
    footnote: "Sent as a partnership inquiry, separate from business project inquiries. Your details stay confidential.",
    successDescription: "We'll reply by email within [1 business day] to set up an intro call. Need an NDA first? Just reply and say so.",
    resetLabel: "Send another inquiry",
  },
};
