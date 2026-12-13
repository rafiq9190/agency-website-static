/**
 * Copy for /services/headless-cms. Sections render whatever is in here, so
 * adding a platform, FAQ or recommendation reason is a data change, not a
 * component change. Replace the [BRACKETED] placeholders with real client
 * work before launch.
 */
import type { Crumb } from "@/components/ui/breadcrumb";
import type { SectionIntro } from "./home";

export const headlessCmsHero = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Headless CMS" },
  ] satisfies Crumb[],
  eyebrow: "Headless CMS Development",
  title: "Write it once.",
  titleAccent: "Publish it everywhere.",
  description:
    "Structured content, a CMS your team enjoys using, and fast front-ends for your website, app and every other channel. We design, build and migrate headless platforms for businesses and agencies.",
  primaryCta: { label: "Discuss Your Headless Project", href: "#recommend" },
  secondaryCta: { label: "Explore Our Capabilities", href: "#services-cms" },
  agencyNote: "An agency? White-label headless builds.",
  visual: {
    system: "Content · Spring offer",
    status: "Draft",
    headline: "Spring deep clean: book this week",
    outputs: ["Website", "Mobile app", "In-store screen", "Email"],
  },
};

export type Problem = { quote: string; cause: string; fix: string };

export const challenges = {
  intro: {
    eyebrow: "Content challenges",
    title: "When content is trapped inside the website.",
    description:
      "Traditional CMS platforms tie your content to one website's templates. As you add channels, teams and pages, that starts to hurt.",
  } satisfies SectionIntro,
  items: [
    {
      quote: "Every small change needs a developer.",
      cause: "Content and layout are mixed together, so editors can't safely change one without the other.",
      fix: "Giving editors structured fields and live previews, while developers own the design system.",
    },
    {
      quote: "We copy the same content into the app.",
      cause: "The content only exists as website pages.",
      fix: "Serving the same content to the website, the app and other channels through one API.",
    },
    {
      quote: "The site is slow and plugins keep breaking.",
      cause: "Every page is assembled on request, with many plugins in the way.",
      fix: "Pre-rendering fast pages and keeping the CMS separate from the public site.",
    },
    {
      quote: "A redesign means rebuilding all our content.",
      cause: "Content was written for one theme's templates.",
      fix: "Keeping content independent, so new designs reuse it as-is.",
    },
  ] satisfies Problem[],
};

export const explain = {
  intro: {
    eyebrow: "Traditional vs headless, simply explained",
    title: "The difference is where your content lives.",
  } satisfies SectionIntro,
  traditional: {
    label: "Traditional CMS",
    flow: ["Content", "Templates & plugins", "Website"],
    out: "One website",
    pros: ["Quick to set up, many themes", "Editors know it already"],
    cons: ["Content tied to one website", "Harder to scale and secure"],
  },
  headless: {
    label: "Headless CMS",
    flow: ["Content", "API"],
    outs: ["Website", "App", "Screens", "Email"],
    pros: ["Content reused on every channel", "Fast, secure front-ends"],
    cons: ["Needs developers to set up", "More moving parts to maintain"],
  },
  honest: "Not every business needs headless. A simple brochure site with one editor is often better served by a well-built traditional CMS. We'll tell you which fits.",
};

export type Platform = {
  name: string;
  kind: string;
  what: string;
  best: string;
  edit: string;
  host: string;
  trade: string;
};

export const platforms = {
  intro: {
    eyebrow: "Platforms we work with",
    title: "Five headless platforms, honestly compared.",
    description: "Each one suits different teams, budgets and hosting needs. Choose one to see where it shines and where it doesn't.",
  } satisfies SectionIntro,
  items: [
    {
      name: "Headless WordPress",
      kind: "Open source · self-hosted",
      what: "Keep WordPress as the editing tool, and serve its content to a modern front-end through its REST or GraphQL API.",
      best: "Teams already comfortable with WordPress, and migrations that shouldn't change the editor.",
      edit: "The familiar WordPress editor, extended with custom fields.",
      host: "Self-hosted or managed WordPress hosting, plus front-end hosting.",
      trade: "Many plugins are built for traditional themes and won't work headless. Previews need extra setup.",
    },
    {
      name: "Strapi",
      kind: "Open source · self-hosted or cloud",
      what: "A Node.js headless CMS with a visual content-type builder and REST and GraphQL APIs.",
      best: "Projects that want open source, full control of their data and custom APIs.",
      edit: "A clean admin panel where editors work in structured forms and flexible zones.",
      host: "Your own server, or the vendor's cloud hosting.",
      trade: "When self-hosting, you are responsible for hosting, updates and backups.",
    },
    {
      name: "Sanity",
      kind: "Hosted content platform",
      what: "A hosted content backend with an editing studio that can be customized in React, and real-time collaboration.",
      best: "Content-rich sites and teams that want a flexible, tailored editing experience.",
      edit: "Highly customizable studio, real-time collaboration and live preview.",
      host: "Content is hosted by the vendor. The studio can be deployed with your site.",
      trade: "Usage-based pricing grows with scale. Queries use its own GROQ language, with GraphQL also available.",
    },
    {
      name: "Contentful",
      kind: "Hosted enterprise platform",
      what: "A mature hosted platform with strong roles, environments and localization.",
      best: "Larger organizations with many locales, teams and governance needs.",
      edit: "Polished structured editing, with advanced workflows on higher plans.",
      host: "Fully hosted as a service.",
      trade: "Plan limits and costs can rise quickly with content types, users and locales.",
    },
    {
      name: "Payload CMS",
      kind: "Open source · code-first",
      what: "A TypeScript headless CMS configured in code, which can run inside the same Next.js app as your website.",
      best: "Developer-led teams who want one codebase and full control.",
      edit: "A clean admin generated from your schema, with room for custom components.",
      host: "Self-hosted alongside your app, or managed cloud hosting.",
      trade: "Changes to the content model need developers. The ecosystem is younger than older platforms.",
    },
  ] satisfies Platform[],
  disclaimer: "Product names belong to their owners. Pricing and features change, so we check current plans during discovery.",
};

export type ServiceSpec = { number: string; title: string; summary: string; body: string; gets: string; linkLabel?: string; linkHref?: string };

export const servicesCms = {
  intro: {
    eyebrow: "Headless development services",
    title: "From content model to live front-end.",
  } satisfies SectionIntro,
  items: [
    {
      number: "01",
      title: "Headless website development",
      summary: "Fast Next.js websites powered by your CMS.",
      body: "Pre-rendered, accessible and responsive websites, built as reusable components editors can arrange.",
      gets: "Component library · Live preview · Fast pages",
      linkLabel: "Web Development",
      linkHref: "/services/web-development",
    },
    {
      number: "02",
      title: "Content architecture",
      summary: "Content models that make sense to editors.",
      body: "We design content types, fields, references and validation rules around how your team actually writes and publishes.",
      gets: "Content model · Editor guidelines · Roles",
    },
    {
      number: "03",
      title: "CMS migration",
      summary: "Move from WordPress or another CMS safely.",
      body: "Scripted content migration, media transfer and full redirect maps, so search visibility and content survive the move.",
      gets: "Migration scripts · Redirect map · QA report",
    },
    {
      number: "04",
      title: "Custom CMS development",
      summary: "When off-the-shelf doesn't fit.",
      body: "Custom editing interfaces, plugins and workflows on top of an existing platform, or a purpose-built CMS.",
      gets: "Custom fields · Workflows · Admin tools",
      linkLabel: "Custom Software",
      linkHref: "/services/custom-software",
    },
    {
      number: "05",
      title: "Omnichannel content delivery",
      summary: "One source for website, app and more.",
      body: "Content APIs for mobile apps, in-store screens, email and partner sites, with caching and webhooks for instant updates.",
      gets: "APIs · Webhooks · Caching",
    },
    {
      number: "06",
      title: "Headless SEO and performance",
      summary: "Fast pages search engines can read.",
      body: "Server rendering, metadata from the CMS, sitemaps, structured data and Core Web Vitals work.",
      gets: "SEO fields · Sitemaps · Speed",
      linkLabel: "SEO & Digital Growth",
      linkHref: "/services/seo",
    },
  ] satisfies ServiceSpec[],
};

export const studio = {
  intro: {
    eyebrow: "Content Studio Lab",
    title: "Edit the content. Watch every channel update.",
    description: "Change the headline, description, button or brand colour of a fictional brand, and see it travel through the API to a website and a mobile app.",
  } satisfies SectionIntro,
  tabs: ["Editor", "Content API", "Preview"],
  defaults: { headline: "Commercial cleaning, on your schedule", description: "Offices, clinics and retail spaces cleaned before you open, by a team you can rely on.", cta: "Get a quote" },
  swatches: [
    { name: "Teal", hex: "#157575" },
    { name: "Green", hex: "#1F7A55" },
    { name: "Orange", hex: "#C2571A" },
    { name: "Gold", hex: "#C99A1F" },
    { name: "Charcoal", hex: "#2A3335" },
  ],
  brand: "Brightline",
  url: "brightline.example",
  nav: ["Services", "Areas"],
  apiNote: "Each change is saved as structured fields, not page HTML. The website and the app request the same content and display it their own way.",
  footnote: "Illustrative demonstration. Runs in your browser only. Not connected to a real CMS, and nothing is saved.",
  resetLabel: "Reset",
};

export const architecture = {
  intro: {
    eyebrow: "Headless architecture",
    title: "How a headless platform fits together.",
    description: "Content and media live in the CMS. An API layer serves them. Front-ends fetch and render them. When content changes, a webhook refreshes only what needs updating.",
  } satisfies SectionIntro,
  columns: [
    { label: "Content sources", items: ["Headless CMS", "Media library", "Product or booking data"] },
    { label: "Delivery", items: ["Content API", "Cache & CDN", "Preview & webhooks"], highlight: "Content API" },
    { label: "Experiences", items: ["Next.js website", "Mobile app", "Screens, email, partners"] },
  ],
};

export type CompareRow = { label: string; traditional: string; headless: string };

export const compare = {
  intro: {
    eyebrow: "Traditional vs headless architecture",
    title: "The trade-offs, side by side.",
  } satisfies SectionIntro,
  columns: { traditional: "Traditional CMS", headless: "Headless CMS" },
  rows: [
    { label: "Cost to start", traditional: "Lower", headless: "Higher, more setup" },
    { label: "Page speed", traditional: "Depends on theme and plugins", headless: "Fast by design (pre-rendered)" },
    { label: "Security surface", traditional: "Admin and site on one server", headless: "CMS separated from the public site" },
    { label: "Multiple channels", traditional: "Website first, others are hard", headless: "Any channel through one API" },
    { label: "Design flexibility", traditional: "Within the theme's limits", headless: "Any front-end, any design" },
    { label: "Editor experience", traditional: "Familiar, page-based", headless: "Structured fields with live preview" },
    { label: "Ongoing upkeep", traditional: "Plugin and theme updates", headless: "Developer support for the front-end" },
    { label: "Best when", traditional: "One simple website, small team", headless: "Several channels, growing content, performance matters" },
  ] satisfies CompareRow[],
};

export const industries = {
  intro: {
    eyebrow: "Industries and use cases",
    title: "Where headless earns its place.",
  } satisfies SectionIntro,
  items: [
    { name: "Marketing websites", desc: "Campaign pages built by marketers from approved components." },
    { name: "Publishers and media", desc: "Articles, authors and topics reused across web, app and newsletters." },
    { name: "E-commerce brands", desc: "Rich storytelling around products, alongside your store.", linkLabel: "your store", linkHref: "/services/ecommerce" },
    { name: "Multi-location businesses", desc: "Shared content with local details for each location." },
    { name: "SaaS and startups", desc: "Marketing site, docs and in-app content from one source." },
    { name: "Multilingual organizations", desc: "Translations managed field by field, not page by page." },
  ],
};

export const editor = {
  intro: {
    eyebrow: "Content editor experience",
    title: "Built for the people who publish every day.",
  } satisfies SectionIntro,
  mockup: {
    doc: "Articles / Spring cleaning checklist",
    stages: ["Draft", "In review", "Scheduled", "Live"],
    activeStages: 2,
    title: "The spring cleaning checklist for offices",
    author: "Jamie (fictional)",
    blocks: ["Introduction", "Checklist block", "Image · focal point set", "Call-to-action block"],
    actions: ["Open live preview", "Schedule · Mon 09:00"],
  },
  items: [
    { title: "Live preview", text: "See exactly how a page will look before publishing." },
    { title: "Reusable blocks", text: "Build pages from approved components without breaking the design." },
    { title: "Roles and approvals", text: "Writers draft, editors review, and only approved content goes live." },
    { title: "Scheduled publishing", text: "Campaigns go live, and come down, on time." },
    { title: "Guardrails", text: "Character limits, required fields and image rules prevent mistakes." },
  ],
};

export const migration = {
  intro: {
    eyebrow: "CMS migration strategy",
    title: "Move platforms without losing content or rankings.",
    description: "Most migration risk comes from rushing. Every phase has a safeguard.",
  } satisfies SectionIntro,
  steps: [
    { number: "01", title: "Inventory", text: "Every page, post, media file and URL listed.", safeguard: "Nothing forgotten" },
    { number: "02", title: "Model", text: "New content types mapped from old pages and fields.", safeguard: "Cleaner content" },
    { number: "03", title: "Script", text: "Repeatable migration scripts, tested on copies first.", safeguard: "No hand copying" },
    { number: "04", title: "Redirect", text: "Every old URL mapped to its new address.", safeguard: "Search visibility" },
    { number: "05", title: "Parallel QA", text: "Old and new compared page by page before launch.", safeguard: "Accuracy" },
    { number: "06", title: "Launch & monitor", text: "Crawl errors, traffic and forms watched after go-live.", safeguard: "Fast fixes" },
  ],
};

export const engineering = {
  intro: {
    eyebrow: "Engineering and technology",
    title: "Modern front-ends on proven foundations.",
  } satisfies SectionIntro,
  columns: [
    { label: "Front-end", items: ["Next.js and React", "TypeScript", "Server and static rendering", "Component libraries"] },
    { label: "Content & APIs", items: ["REST and GraphQL", "Typed content schemas", "Webhooks and revalidation", "Draft and preview modes"] },
    { label: "Delivery", items: ["CDN and edge caching", "Image optimization", "Preview and production environments", "Monitoring and backups"] },
  ],
  note: "[Confirm the exact stack and hosting you offer.]",
};

export const seoHeadless = {
  intro: {
    eyebrow: "Technical SEO for headless",
    title: "Headless done right is great for search.",
    description: "Done carelessly, it can make content invisible to search engines. We build SEO into the CMS and the front-end from the start.",
  } satisfies SectionIntro,
  items: [
    { title: "Server-rendered content", text: "Search engines see the full page, not an empty shell." },
    { title: "SEO fields in the CMS", text: "Editors control titles, descriptions and social images." },
    { title: "Automatic sitemaps and structured data", text: "Generated from your content, always up to date." },
    { title: "Redirects managed by editors", text: "No developer needed when a URL changes." },
  ],
  code: {
    filename: "app/[slug]/page.tsx",
    lines: [
      "// Titles and descriptions come from the CMS",
      "export async function generateMetadata({ params }) {",
      "  const page = await cms.getPage(params.slug)",
      "  return {",
      "    title: page.seo.title,",
      "    description: page.seo.description,",
      "    alternates: { canonical: page.url },",
      "    openGraph: { images: [page.seo.image] }",
      "  }",
      "}",
    ],
    tag: "Illustrative code",
  },
};

export const agencies = {
  eyebrow: "For agencies",
  title: "Sell headless without hiring a headless team.",
  description: "Your clients ask for faster sites, better editing and more channels. We build the headless part under your brand, while you keep the client relationship.",
  cta: { label: "Discuss an Agency Partnership", href: "/?service=headless-cms-agency#audit" },
  items: [
    { number: "01", title: "White-label builds", text: "Next.js front-ends and CMS setup from your designs, delivered as your team's work." },
    { number: "02", title: "WordPress to headless", text: "Keep WordPress as the editor your clients know, with a fast front-end." },
    { number: "03", title: "Migrations for your clients", text: "Platform moves planned with redirect maps and QA your team can present." },
    { number: "04", title: "Overflow and retainers", text: "Extra headless capacity when your pipeline grows." },
  ],
  strip: ["Your brand on deliverables", "Your client, your relationship", "NDA on request", "Handover docs your team can use"],
};

export type HeadlessProject = { tag: string; meta: string; title: string; text: string };

export const work = {
  intro: {
    eyebrow: "Selected projects",
    title: "Headless work, clearly labeled.",
  } satisfies SectionIntro,
  featured: {
    tag: "Client project",
    meta: "Headless CMS · Next.js · SEO migration",
    title: "WordPress to Next.js migration",
    text: '[Client or "under NDA"]. Content moved to a headless setup with a Next.js front-end, with every legacy URL redirected. [Add verified measurements with dates and sources.]',
    metrics: [
      { label: "Mobile LCP", before: "[ ]", after: "[ ]", dates: "[ ]", source: "[PageSpeed / CrUX]" },
      { label: "Indexed pages", before: "[ ]", after: "[ ]", dates: "[ ]", source: "[Search Console]" },
    ],
  },
  projects: [
    { tag: "Client project", meta: "", title: "[Company website · Next.js + headless CMS]", text: "[Confirm permission to name the company, your role and what you built.]" },
    { tag: "Status: confirm", meta: "", title: "Custom content management platform", text: "[Content model, editor features, front-ends it powers.]" },
  ] satisfies HeadlessProject[],
};

export const process = {
  intro: {
    eyebrow: "Our process",
    title: "Content first, then code.",
  } satisfies SectionIntro,
  steps: [
    { title: "Discover", text: "Channels, editors, content volume and current platform." },
    { title: "Recommend", text: "Headless or not, and which platform, with reasons." },
    { title: "Model content", text: "Content types and fields, reviewed with your editors." },
    { title: "Design system", text: "Components editors can combine safely." },
    { title: "Build & migrate", text: "Front-end, CMS setup and scripted content migration." },
    { title: "Train & launch", text: "Editor training, redirects and careful go-live." },
    { title: "Support", text: "Updates, new components and new channels." },
  ],
};

export type RecommendOption = { value: string; label: string };
export type RecommendQuestion = { key: "editors" | "current" | "channels" | "size" | "priority"; label: string; options: RecommendOption[] };

export const recommend = {
  intro: {
    eyebrow: "CMS recommendation tool",
    title: "Which CMS could fit your project?",
    description: "Five quick questions for an initial suggestion. It's a starting point, not a final recommendation. We confirm it during discovery.",
  } satisfies SectionIntro,
  questions: [
    {
      key: "editors",
      label: "Who will edit content most?",
      options: [
        { value: "marketing", label: "Marketing or content team" },
        { value: "devs", label: "Developers" },
        { value: "mixed", label: "A mix of both" },
      ],
    },
    {
      key: "current",
      label: "What do you use today?",
      options: [
        { value: "wp", label: "WordPress" },
        { value: "other", label: "Another CMS" },
        { value: "custom", label: "A custom-built site" },
        { value: "none", label: "Nothing yet" },
      ],
    },
    {
      key: "channels",
      label: "Where will content appear?",
      options: [
        { value: "web", label: "Website only" },
        { value: "webapp", label: "Website and an app" },
        { value: "many", label: "Many channels" },
      ],
    },
    {
      key: "size",
      label: "How much content?",
      options: [
        { value: "small", label: "Under 50 pages" },
        { value: "mid", label: "50–1,000 pages" },
        { value: "large", label: "1,000+ or many languages" },
      ],
    },
    {
      key: "priority",
      label: "What matters most?",
      options: [
        { value: "budget", label: "Lower running costs" },
        { value: "ease", label: "Easiest editing" },
        { value: "control", label: "Own our data and hosting" },
        { value: "scale", label: "Scale and governance" },
      ],
    },
  ] satisfies RecommendQuestion[],
  names: {
    wp: "Headless WordPress",
    strapi: "Strapi",
    sanity: "Sanity",
    contentful: "Contentful",
    payload: "Payload CMS",
    trad: "A traditional CMS",
  },
  emptyLabel: "Answer a few questions to see which platforms could fit.",
  strongestTag: "Strongest fit",
  alsoTag: "Also worth a look",
  cta: { label: "Discuss Your Headless Project", href: "/#audit" },
  resetLabel: "Clear selections",
};

export const headlessCmsFaq = {
  eyebrow: "FAQs",
  title: "Headless CMS questions,",
  titleAccent: "answered.",
  cta: { label: "Get an initial suggestion", href: "#recommend" },
  items: [
    {
      q: "Do we need a headless CMS?",
      a: "Not always. If you have one simple website and a small team, a well-built traditional CMS may be the better choice. Headless pays off with several channels, growing content or strict performance needs.",
    },
    {
      q: "Will our editors find it harder to use?",
      a: "Usually the opposite. With live preview, reusable blocks and clear fields, editors work faster and with fewer mistakes. We train your team before launch.",
    },
    {
      q: "Can we keep WordPress?",
      a: "Yes. Headless WordPress keeps the editor your team knows, while the public website runs on a fast modern front-end.",
    },
    {
      q: "Is headless bad for SEO?",
      a: "Only when it's built carelessly. We use server rendering, CMS-managed metadata, sitemaps and redirects, so search engines see complete pages.",
    },
    {
      q: "How much does it cost?",
      a: "It depends on the platform, content model, number of templates, channels and migration size. You'll get a written proposal with a clear price after discovery. Some platforms also have their own subscription costs.",
    },
    {
      q: "How do you migrate our existing content?",
      a: "With tested scripts, not copy and paste, plus a full redirect map and page-by-page checks before launch.",
    },
    {
      q: "Do you work with agencies?",
      a: "Yes, it's a core part of our work: white-label builds, migrations and overflow support under your brand.",
    },
  ],
};

export const start = {
  title: "Let's free your content",
  titleAccent: "from a single website.",
  description: "Tell us about your content, editors and channels. We'll tell you honestly whether headless fits, and which platform we'd start with.",
  primaryCta: { label: "Discuss Your Headless Project", href: "#recommend" },
  secondaryCta: { label: "Explore Our Capabilities", href: "#services-cms" },
  agencyNote: "An agency? Discuss white-label headless support.",
};
