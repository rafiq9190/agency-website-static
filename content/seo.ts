/**
 * Copy for /services/seo. Sections render whatever is in here, so adding an
 * issue, tool or FAQ is a data change, not a component change. Replace the
 * [BRACKETED] placeholders with real client work before launch.
 */
import type { Crumb } from "@/components/ui/breadcrumb";
import type { SectionIntro } from "./home";

export const seoHero = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "SEO & Digital Growth" },
  ] satisfies Crumb[],
  eyebrow: "SEO & Digital Growth",
  title: "Be easier to find.",
  titleAccent: "Easier to choose. Easy to measure.",
  description:
    "Technical SEO, local search, content and measurement, built by people who can also fix the website itself. We find what's holding a site back, fix it, and show the numbers.",
  primaryCta: { label: "Request a Website Audit", href: "#audit" },
  secondaryCta: { label: "See What We Check", href: "#services-seo" },
  agencyNote: "An agency? We handle the technical side while you lead strategy.",
  visual: {
    label: "Search visibility",
    metric: "Indexing · Speed · Rankings",
    items: ["Crawl errors fixed", "Core Web Vitals improved", "Local listing completed", "Tracking connected"],
  },
};

export type Problem = { quote: string; severity: "High" | "Medium" | "Low"; fix: string };

export const challenges = {
  intro: {
    eyebrow: "Common issues",
    title: "A good business with a website that isn't pulling its weight.",
    description:
      "Most of the sites we review have the same handful of problems. None of them are complicated to fix, once someone actually finds them.",
  } satisfies SectionIntro,
  items: [
    { quote: "We don't show up for our own name on maps.", severity: "High", fix: "Completing and verifying the business profile." },
    { quote: "The site is slow on mobile.", severity: "High", fix: "Fixing images, scripts and rendering at the source." },
    { quote: "We have no idea what's actually working.", severity: "Medium", fix: "Connecting Search Console, Analytics and call tracking." },
    { quote: "Old pages vanished after our last redesign.", severity: "Medium", fix: "Rebuilding the redirect map and resubmitting sitemaps." },
    { quote: "Every quote request is a guess at what they need.", severity: "Low", fix: "Clearer service pages and shorter forms." },
  ] satisfies Problem[],
};

export type ServiceSpec = { number: string; title: string; summary: string; body: string; gets: string; linkLabel?: string; linkHref?: string };

export const servicesSeo = {
  intro: {
    eyebrow: "SEO & growth services",
    title: "Six areas, one goal: more of the right customers.",
  } satisfies SectionIntro,
  items: [
    {
      number: "01",
      title: "Technical SEO",
      summary: "The foundation search engines actually read.",
      body: "Crawling, indexing, sitemaps, canonical tags and clean URL structures, fixed in the code.",
      gets: "Technical audit · Fixes · Monitoring",
    },
    {
      number: "02",
      title: "Local SEO",
      summary: "Found nearby, on the map and in search.",
      body: "A complete business profile, service-area pages and a review process that keeps details consistent everywhere.",
      gets: "Business profile · Local pages · Reviews",
    },
    {
      number: "03",
      title: "On-page & content",
      summary: "Pages that match what people search for.",
      body: "Titles, headings, structured data and content built around real search intent, not keyword stuffing.",
      gets: "Page plans · Structured data · Copy guidance",
    },
    {
      number: "04",
      title: "Site speed & Core Web Vitals",
      summary: "Fast pages, on real devices.",
      body: "Loading, responsiveness and layout stability, fixed at the source rather than papered over with plugins.",
      gets: "Performance audit · Fixes · Before/after data",
    },
    {
      number: "05",
      title: "Migrations & redesigns",
      summary: "Keep the visibility you already earned.",
      body: "URL inventories and full redirect maps for redesigns and platform moves, including WordPress to Next.js.",
      gets: "URL inventory · Redirect map · Post-launch checks",
      linkLabel: "Headless CMS",
      linkHref: "/services/headless-cms",
    },
    {
      number: "06",
      title: "Measurement & reporting",
      summary: "Know what's working, with sources and dates.",
      body: "Search Console, Analytics and call or form tracking set up correctly, reported in plain language every month.",
      gets: "Tracking setup · Monthly reports · Dashboards",
    },
  ] satisfies ServiceSpec[],
};

export type LabArea = { key: string; label: string; before: number; after: number; beforeNote: string; afterNote: string };

export const lab = {
  intro: {
    eyebrow: "Website Health Lab",
    title: "See what an audit finds, and what fixing it changes.",
    description:
      "Pick an area of a fictional business website, then compare it before and after an audit's fixes. The scores and findings below are illustrative, not a guarantee of your own results.",
  } satisfies SectionIntro,
  brand: "Brightline Facilities",
  url: "brightline.example",
  areas: [
    {
      key: "speed",
      label: "Speed",
      before: 38,
      after: 91,
      beforeNote: "Large unoptimized images and render-blocking scripts slow every page down.",
      afterNote: "Images resized and lazy-loaded, scripts deferred. Pages load fast on mobile.",
    },
    {
      key: "indexing",
      label: "Indexing",
      before: 54,
      after: 96,
      beforeNote: "No sitemap, broken canonical tags, and several pages blocked by accident.",
      afterNote: "Clean sitemap, correct canonical tags, and every real page crawlable.",
    },
    {
      key: "mobile",
      label: "Mobile experience",
      before: 61,
      after: 94,
      beforeNote: "Tap targets too small, text too small to read without zooming.",
      afterNote: "Readable text and spacing, with a sticky call button on every page.",
    },
    {
      key: "content",
      label: "Content & structure",
      before: 47,
      after: 88,
      beforeNote: "Generic titles, missing headings, and one page per service that's never updated.",
      afterNote: "Clear titles and headings, with structured data describing each service.",
    },
    {
      key: "tracking",
      label: "Tracking",
      before: 22,
      after: 90,
      beforeNote: "Analytics installed twice, no conversion events, calls not tracked at all.",
      afterNote: "One clean Analytics setup, with calls, forms and quote requests tracked.",
    },
  ] satisfies LabArea[],
  before: {
    tag: "Before",
    issues: ["3.2s+ load time on mobile", "14 pages not indexed", "No call tracking"],
  },
  after: {
    tag: "After",
    issues: ["Under 1.5s load time on mobile", "All real pages indexed", "Calls and forms tracked"],
  },
  disclaimer: "Illustrative demonstration with a fictional business. Scores are for this example only, not a promise about your website.",
};

export const local = {
  intro: {
    eyebrow: "Local business growth",
    title: "Be the obvious choice nearby.",
    description: "For service businesses, the map results and your business listing often matter more than your homepage.",
  } satisfies SectionIntro,
  card: {
    name: "Brightline Facilities",
    kind: "Commercial cleaning service",
    hours: "Open · Mon–Sat",
    areas: "Downtown, Harbor District, Westside",
    services: "Office · Clinic · Retail cleaning",
    reviews: "[Real customer reviews only]",
    tag: "Illustrative listing",
  },
  items: [
    { title: "A complete business profile", text: "Correct categories, services, hours, photos and service areas." },
    { title: "Pages for each area you serve", text: "Useful local pages, not copy-pasted city lists." },
    { title: "A simple review process", text: "Ask happy customers at the right moment, and reply to every review." },
    { title: "Consistent details everywhere", text: "Name, address and phone the same across directories." },
    { title: "Calls and directions tracked", text: "Know which inquiries came from local search." },
  ],
};

export type LoopStep = { title: string; text: string; linkLabel: string; linkHref: string };

export const ecosystem = {
  intro: {
    eyebrow: "Connected digital growth",
    title: "Growth is a loop, not a one-off fix.",
    description:
      "Search, your website, your follow-up and your data all affect each other. We look at the whole loop, and connect you with the right Rivora service when a step needs more than SEO.",
  } satisfies SectionIntro,
  loop: [
    { title: "Found", text: "Search & maps", linkLabel: "Local SEO", linkHref: "#local" },
    { title: "Visit", text: "Fast, clear website", linkLabel: "Web Development", linkHref: "/services/web-development" },
    { title: "Convert", text: "Call, quote or order", linkLabel: "E-commerce", linkHref: "/services/ecommerce" },
    { title: "Follow up", text: "Fast replies", linkLabel: "AI & Automation", linkHref: "/services/ai-automation" },
    { title: "Measure", text: "What worked", linkLabel: "Analytics", linkHref: "#tools" },
  ] satisfies LoopStep[],
  footnote: { text: "Content that is hard to update slows SEO down.", linkLabel: "Headless CMS", linkHref: "/services/headless-cms", end: "lets your team publish and update pages quickly, without a developer." },
};

export type BusinessTypeRow = { type: string; matters: string; steps: string };

export const types = {
  intro: {
    eyebrow: "Business types and use cases",
    title: "Different businesses, different first priorities.",
  } satisfies SectionIntro,
  columns: { type: "Business type", matters: "What usually matters most", steps: "Typical first steps" },
  rows: [
    { type: "Local service businesses", matters: "Map results, calls and quote requests", steps: "Business profile, service-area pages, click-to-call" },
    { type: "Multi-location businesses", matters: "Each location found on its own", steps: "Location pages, consistent listings, structured data" },
    { type: "Online stores", matters: "Product and category visibility, fast pages", steps: "Crawl fixes, product data, speed, duplicate pages" },
    { type: "Professional and B2B firms", matters: "Being found for specific expertise", steps: "Service pages, clear proof, contact paths" },
    { type: "Startups and SaaS", matters: "A strong technical foundation from day one", steps: "Site structure, rendering, measurement setup" },
    { type: "Sites being redesigned or migrated", matters: "Keeping the visibility you already have", steps: "URL inventory, redirect map, post-launch checks" },
  ] satisfies BusinessTypeRow[],
};

export const engineering = {
  intro: {
    eyebrow: "Technical SEO engineering",
    title: "SEO done by people who build websites.",
    description: "Many SEO problems are development problems. We fix them in the code, not just in a report.",
  } satisfies SectionIntro,
  items: [
    { title: "Crawling and indexing", text: "Sitemaps, robots rules, canonical tags and clean URL structures." },
    { title: "Structured data", text: "Business, service, product and FAQ data search engines can read." },
    { title: "Core Web Vitals", text: "Loading, responsiveness and layout stability, fixed at the source." },
    { title: "JavaScript sites", text: "Making sure modern frameworks render content search engines can see." },
    { title: "Safe migrations", text: "Redesigns and platform moves, including WordPress to Next.js, with full redirect maps." },
  ],
  agencyNote: "Agencies: we can handle the technical side while your team leads strategy and content.",
  code: {
    tabs: ["schema.json", "redirects.ts"],
    schema: [
      '// Tells search engines who you are',
      "{",
      '  "@type": "LocalBusiness",',
      '  "name": "Brightline Facilities",',
      '  "areaServed": ["Downtown", "Westside"],',
      '  "openingHours": "Mo-Sa 07:00-19:00"',
      "}",
    ],
    redirects: [
      "// Old pages keep their search visibility",
      '["/services.php?id=3", "/services/office-cleaning"],',
      '["/about-us.html",      "/about"],',
      '["/contact.html",       "/contact"]',
    ],
    tag: "Illustrative code · fictional business",
  },
};

export const tools = {
  intro: {
    eyebrow: "Tools and measurement",
    title: "Measured with standard tools, reported in plain language.",
    description: "Every report says where the numbers come from and which dates they cover, so you can check them yourself.",
  } satisfies SectionIntro,
  report: {
    title: "Monthly report · Brightline Facilities",
    meta: "[Date range] · fictional",
    stats: [
      { label: "Search impressions", value: "[value]", source: "Search Console" },
      { label: "Search clicks", value: "[value]", source: "Search Console" },
      { label: "Calls from listing", value: "[value]", source: "Business profile" },
      { label: "Quote requests", value: "[value]", source: "Analytics events" },
    ],
    changed: "Added 3 service-area pages · Fixed duplicate URLs · Shortened quote form",
    next: "Review request process · Clinic cleaning page",
  },
  items: [
    { title: "Google Search Console", text: "How you appear in search, and technical errors" },
    { title: "Google Analytics 4", text: "Visits, behaviour and conversions" },
    { title: "Google Tag Manager", text: "Reliable event and conversion tracking" },
    { title: "PageSpeed Insights & Lighthouse", text: "Performance and Core Web Vitals" },
    { title: "Site crawlers", text: "Broken links, duplicates and missing tags [confirm tool]" },
    { title: "Business profile insights", text: "Calls, directions and website visits from local search" },
  ],
};

export type EngagementModel = { number: string; title: string; text: string; bestFor: string; highlight?: boolean };

export const models = {
  intro: {
    eyebrow: "Engagement models",
    title: "Work with us once, or keep improving together.",
  } satisfies SectionIntro,
  items: [
    { number: "01", title: "Audit & action plan", text: "A full review of your website with prioritised recommendations.", bestFor: "Knowing where you stand" },
    { number: "02", title: "Technical fix project", text: "We implement the fixes: speed, structure, indexing, structured data or a migration.", bestFor: "A clear set of problems" },
    { number: "03", title: "Ongoing growth", text: "Monthly improvements to pages, local presence and conversions, with a report each month.", bestFor: "Steady, measured progress", highlight: true },
    { number: "04", title: "Agency support", text: "White-label technical SEO and implementation for your agency's clients.", bestFor: "Agencies without in-house developers" },
  ] satisfies EngagementModel[],
  honest: "We don't guarantee rankings or traffic. No one honestly can. We don't currently offer paid advertising or link-building campaigns. We focus on what we can build, fix and measure.",
};

export type SeoMetric = { label: string; before: string; after: string; dates: string; source: string };
export type SeoProject = { tag: string; title: string; text: string };

export const work = {
  intro: {
    eyebrow: "Selected projects",
    title: "Results shown with dates and sources, or not at all.",
    description: "Case studies appear only with genuine before-and-after measurements, the dates they cover and where the data came from.",
  } satisfies SectionIntro,
  featured: {
    tag: "Client project",
    meta: "Migration · Technical SEO · Performance",
    title: "WordPress to Next.js migration",
    text: '[Client or "under NDA"]. A slow WordPress site rebuilt on Next.js, with every legacy URL redirected to protect existing search visibility.',
    metrics: [
      { label: "Largest Contentful Paint (mobile)", before: "[ ]", after: "[ ]", dates: "[ ]", source: "[PageSpeed Insights / CrUX]" },
      { label: "Indexed pages", before: "[ ]", after: "[ ]", dates: "[ ]", source: "[Search Console]" },
      { label: "Search clicks (28 days)", before: "[ ]", after: "[ ]", dates: "[ ]", source: "[Search Console]" },
    ] satisfies SeoMetric[],
  },
  projects: [
    { tag: "Client project", title: "[Local SEO project]", text: "[Business type, what changed, measured result with dates and source.]" },
    { tag: "Reserved", title: "Reserved", text: "Space for a future technical SEO or performance case study." },
  ] satisfies SeoProject[],
};

export const process = {
  intro: {
    eyebrow: "Our process",
    title: "Fix the foundations, then keep improving.",
  } satisfies SectionIntro,
  steps: [
    { title: "Audit", text: "Technical, on-page, local, speed and tracking review." },
    { title: "Prioritise", text: "Fixes ranked by likely impact and effort, agreed with you." },
    { title: "Measure first", text: "Tracking fixed, so there is a baseline with dates." },
    { title: "Fix foundations", text: "Technical issues, speed and mobile experience." },
    { title: "Improve pages", text: "Service pages, local pages and calls to action." },
    { title: "Report", text: "What changed, what moved, with sources and dates." },
    { title: "Repeat", text: "Next priorities, based on real data." },
  ],
};

export const seoFaq = {
  eyebrow: "FAQs",
  title: "SEO questions,",
  titleAccent: "answered honestly.",
  cta: { label: "Request a Website Audit", href: "#audit" },
  items: [
    { q: "Can you guarantee first-page rankings?", a: "No, and you should be wary of anyone who does. Search engines decide rankings. We fix what's in your control and measure the results honestly." },
    { q: "How long until we see results?", a: "Technical fixes can show up in search data within weeks. Content and local improvements usually take longer, and depend on competition. We report progress each month." },
    { q: "Is the audit free?", a: "We'll confirm the scope, and any cost, before we start. You won't be charged for anything you haven't agreed to. [Confirm the audit model before launch.]" },
    { q: "Do I need a new website?", a: "Often not. Many issues can be fixed on your current site. If a rebuild would serve you better, we'll explain why and plan it to protect your search visibility." },
    { q: "Which platforms do you work with?", a: "WordPress, Shopify, WooCommerce, Next.js and other modern frameworks, plus headless CMS setups." },
    { q: "Do you offer ads or link building?", a: "Not at the moment. We focus on technical SEO, on-page and local improvements, performance, conversion and measurement." },
    { q: "What's in a monthly report?", a: "What we changed, what the data shows, where each number comes from and the dates it covers, and what we plan next." },
    { q: "Can you work with our agency or developer?", a: "Yes. We can handle technical SEO and implementation alongside your team, or white-label for agencies." },
  ],
};

export const start = {
  title: "Let's find out what's",
  titleAccent: "holding your website back.",
  description: "Send us your website address and your main goal. We'll review it and reply with clear findings and the fixes we'd prioritise.",
  primaryCta: { label: "Request a Website Audit", href: "#audit" },
  secondaryCta: { label: "See What We Check", href: "#services-seo" },
  agencyNote: "An agency? We handle the technical side while you lead strategy.",
};
