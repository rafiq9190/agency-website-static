/**
 * Copy for /services/web-development. Sections render whatever is in here,
 * so adding a path, platform or FAQ is a data change, not a component change.
 * Replace the [BRACKETED] placeholders with real client work before launch.
 */
import type { Crumb } from "@/components/ui/breadcrumb";
import type { SectionIntro } from "./home";

export const webDevHero = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Web Development" },
  ] satisfies Crumb[],
  eyebrow: "Web Development",
  title: "Websites that work as hard as",
  titleAccent: "your business does.",
  description:
    "We design and build fast, professional websites that explain what you do, earn trust and turn visitors into inquiries, on every screen. New site, redesign or new features: we'll help you choose the right path.",
  primaryCta: { label: "Get a Website Proposal", href: "#selector" },
  secondaryCta: { label: "Explore Our Work", href: "#work" },
  agencyNote: "An agency? We build websites white-label too.",
  visual: {
    url: "brightwaterdental.com",
    steps: ["Outdated site", "Wireframe", "New design", "Every screen"],
    brand: "Brightwater",
    tagline: "Family dentistry",
    headline: "Gentle care for the whole family.",
    cta: "Book an appointment",
    services: ["Check-ups", "Whitening", "Emergency"],
  },
};

export const benefits = {
  intro: {
    eyebrow: "Why it matters",
    title: "What a professional website does",
    titleAccent: "for your business.",
    description:
      "Your website is often the first conversation a customer has with you. These are the jobs it should be doing.",
  } satisfies SectionIntro,
  items: [
    {
      title: "Builds trust before the first call",
      text: "People judge a business by its website. A clear, modern site shows you're established and careful with details.",
    },
    {
      title: "Works around the clock",
      text: "It answers common questions, shows your work and takes inquiries, even when you're closed.",
    },
    {
      title: "Turns visitors into inquiries",
      text: "Obvious next steps, such as call, book or request a quote, make it easy to say yes.",
    },
    {
      title: "Helps customers find you",
      text: "Search-friendly structure and speed give you a better chance of appearing when people search.",
    },
    {
      title: "Grows with your business",
      text: "Add pages, bookings, a store or integrations later without starting over.",
    },
  ],
};

export type Path = {
  key: string;
  name: string;
  who: string;
  outcome: string;
  items: string[];
  cta: string;
};

export const paths = {
  intro: {
    eyebrow: "Where are you starting?",
    title: "Launch, redesign or",
    titleAccent: "expand.",
  } satisfies SectionIntro,
  items: [
    {
      key: "launch",
      name: "Launch",
      who: "For businesses without a professional website yet.",
      outcome:
        "A professional website that explains what you do and makes it easy for customers to contact you.",
      items: [
        "Essential pages: home, services, about, contact",
        "Contact and lead forms",
        "Responsive design for every screen",
        "Search-ready setup and analytics",
      ],
      cta: "Plan my new website",
    },
    {
      key: "redesign",
      name: "Redesign",
      who: "For businesses whose website no longer fits.",
      outcome:
        "A clearer message, a better experience and a site that's easier to manage, without losing what already works.",
      items: [
        "UX and visual refresh",
        "Faster, mobile-friendly pages",
        "Clearer content structure",
        "SEO-safe migration",
      ],
      cta: "Plan my redesign",
    },
    {
      key: "expand",
      name: "Expand",
      who: "For websites that need to do more.",
      outcome: "New functionality that saves time or brings in revenue, added to your existing site or a new one.",
      items: [
        "Online booking and scheduling",
        "E-commerce and payments",
        "CRM and tool integrations",
        "Customer logins and custom features",
      ],
      cta: "Plan new features",
    },
  ] satisfies Path[],
};

export const types = {
  intro: {
    eyebrow: "Types of websites",
    title: "Built for the way",
    titleAccent: "your business works.",
  } satisfies SectionIntro,
  items: [
    { name: "Business websites", desc: "Clear, credible sites for established companies." },
    { name: "Local & home services", desc: "Service areas, quote forms and click-to-call." },
    { name: "Professional services", desc: "Law, finance, consulting and healthcare." },
    { name: "Restaurants & hospitality", desc: "Menus, reservations and location info." },
    { name: "Landing pages", desc: "Focused pages for campaigns and launches." },
    { name: "Portfolio & creative", desc: "Show work beautifully and win commissions." },
    { name: "Multi-location businesses", desc: "Location pages that each rank locally." },
    { name: "E-commerce-ready sites", desc: "Start with a site, add a store when ready." },
  ],
};

export const compare = {
  intro: {
    eyebrow: "Before and after",
    title: "Same business.",
    titleAccent: "A completely different first impression.",
  } satisfies SectionIntro,
  before: {
    label: "Before",
    business: "Summit Roofing Co.",
    points: [
      "Dense, cluttered layout from another era",
      "No clear way to request a quote",
      "Unreadable on a phone",
    ],
  },
  after: {
    label: "After",
    tag: "Roof repair & replacement",
    headline: "Roofs built to handle every season.",
    description: "Free inspections. Licensed and insured. Fast quotes.",
    primaryCta: "Get a free quote",
    secondaryCta: "Call now",
    annotations: ["Clear headline", "Visible call to action", "Fast, mobile-friendly"],
  },
  note: "Illustrative redesign. [Add a verified before/after from real client work.]",
};

export type SpecRow = { feature: string; meaning: string; detail: string };

export const features = {
  intro: {
    eyebrow: "Features & deliverables",
    title: "Included in every",
    titleAccent: "website we build.",
    description: "What it means for you, and the technical detail behind it.",
  } satisfies SectionIntro,
  rows: [
    {
      feature: "Responsive design",
      meaning: "Looks and works right on phones, tablets and desktops.",
      detail: "Mobile-first layouts, tested at key breakpoints",
    },
    {
      feature: "Speed",
      meaning: "Pages load quickly, so visitors don't give up.",
      detail: "Optimized images, caching, Core Web Vitals checks",
    },
    {
      feature: "Search-ready structure",
      meaning: "Easier for Google to understand and show your pages.",
      detail: "Semantic HTML, meta tags, sitemap, structured data",
    },
    {
      feature: "Accessibility",
      meaning: "Usable by more people, including keyboard and screen-reader users.",
      detail: "WCAG-informed contrast, focus states and labels",
    },
    {
      feature: "Easy editing",
      meaning: "Update text, images and pages yourself.",
      detail: "WordPress or headless CMS, with editor training",
    },
    {
      feature: "Forms & integrations",
      meaning: "Inquiries reach you, and connect to the tools you use.",
      detail: "Validated forms, spam protection, CRM and email hooks",
    },
    {
      feature: "Analytics",
      meaning: "See how many people visit and get in touch.",
      detail: "GA4 and conversion events set up",
    },
    {
      feature: "Security & backups",
      meaning: "Your site stays safe and recoverable.",
      detail: "SSL, updates, backups and secure hosting setup",
    },
  ] satisfies SpecRow[],
  deliverablesLabel: "You receive",
  deliverables: [
    "Approved design",
    "Staging site to review",
    "Launched website",
    "Editor walkthrough",
    "Handover documentation",
    "Post-launch support window",
  ],
};

export type Platform = { name: string; bestFor: string; points: string[]; featured?: boolean };

export const tech = {
  intro: {
    eyebrow: "Technology & engineering",
    title: "The right platform",
    titleAccent: "for each project.",
    description: "We recommend a platform based on what you need to do, not on habit.",
  } satisfies SectionIntro,
  platforms: [
    {
      name: "WordPress",
      bestFor: "business sites your team edits often.",
      points: ["Familiar editor, custom blocks", "Large plugin ecosystem, used carefully", "Custom themes built from your design"],
    },
    {
      name: "Next.js + headless CMS",
      bestFor: "speed, scale and custom experiences.",
      points: ["Very fast, modern front-end", "Content managed in Sanity, Contentful or Strapi", "Ideal for growing or multi-channel brands"],
      featured: true,
    },
    {
      name: "Shopify",
      bestFor: "websites that sell products.",
      points: ["Reliable checkout and payments", "Custom themes and sections", "Headless options for advanced stores"],
    },
  ] satisfies Platform[],
  everyBuildLabel: "On every build:",
  everyBuild: [
    "Git version control",
    "Code review",
    "Staging environment",
    "Performance budget",
    "Accessibility checks",
    "Documented handover",
  ],
};

export type WorkProject = { tag: string; meta: string; title: string; text: string };

export const work = {
  intro: {
    eyebrow: "Selected web projects",
    title: "Websites built around",
    titleAccent: "real needs.",
  } satisfies SectionIntro,
  projects: [
    {
      tag: "Concept",
      meta: "Restaurant · Launch",
      title: "Harbor & Pine",
      text: "Mobile-first menu, reservations and directions. Concept project, no client results.",
    },
    {
      tag: "Concept",
      meta: "Home services · Redesign",
      title: "Oakline Home Services",
      text: "Clear services, service areas and a booking flow. Concept project.",
    },
    {
      tag: "Concept",
      meta: "Professional services · Launch",
      title: "Northbridge Law",
      text: "A credible, consultation-focused site for a law firm. Concept project.",
    },
    {
      tag: "Client project",
      meta: "Migration · Expand",
      title: "WordPress to Next.js",
      text: "[Client or \"under NDA\"]. Rebuilt for speed while protecting rankings. [Add a verified result.]",
    },
  ] satisfies WorkProject[],
};

export const process = {
  intro: {
    eyebrow: "How we build your website",
    title: "From first call to launch,",
    titleAccent: "step by step.",
  } satisfies SectionIntro,
  steps: [
    {
      title: "Discover",
      text: "A conversation about your business, customers, goals and what the website needs to do.",
    },
    {
      title: "Plan",
      text: "Sitemap, page content outline, features and a fixed-scope proposal with milestones.",
    },
    {
      title: "Design",
      text: "Homepage and key page designs for your feedback, then the remaining pages.",
    },
    {
      title: "Build & test",
      text: "Development on a private staging link, with checks across devices, speed and accessibility.",
    },
    {
      title: "Launch & support",
      text: "Go live, a walkthrough of the editor, handover notes and a support window after launch.",
    },
  ],
};

export type SelectorOption = { value: string; label: string };
export type SelectorQuestion = {
  key: "type" | "stage" | "pages" | "features" | "content";
  label: string;
  hint?: string;
  multi?: boolean;
  options: SelectorOption[];
};

export const selector = {
  intro: {
    eyebrow: "Plan your website",
    title: "Tell us what you need.",
    titleAccent: "Get a proposal.",
    description: "Pick what fits. We'll carry your answers to the contact form, so you don't have to type them twice.",
  } satisfies SectionIntro,
  questions: [
    {
      key: "type",
      label: "What type of website?",
      options: [
        { value: "business", label: "Business website" },
        { value: "local", label: "Local service" },
        { value: "pro", label: "Professional services" },
        { value: "landing", label: "Landing page" },
        { value: "other", label: "Something else" },
      ],
    },
    {
      key: "stage",
      label: "Where are you starting?",
      options: [
        { value: "new", label: "New website" },
        { value: "redesign", label: "Redesign" },
        { value: "expand", label: "Add features" },
      ],
    },
    {
      key: "pages",
      label: "About how many pages?",
      options: [
        { value: "1-5", label: "1–5 pages" },
        { value: "6-15", label: "6–15 pages" },
        { value: "16+", label: "16+ pages" },
        { value: "unsure", label: "Not sure" },
      ],
    },
    {
      key: "features",
      label: "Features you need",
      hint: "(choose any)",
      multi: true,
      options: [
        { value: "forms", label: "Contact forms" },
        { value: "booking", label: "Booking" },
        { value: "store", label: "Online store" },
        { value: "blog", label: "Blog" },
        { value: "lang", label: "Multiple languages" },
        { value: "crm", label: "CRM integration" },
        { value: "login", label: "Customer login" },
      ],
    },
    {
      key: "content",
      label: "Is your content ready?",
      options: [
        { value: "ready", label: "Content is ready" },
        { value: "partly", label: "Partly ready" },
        { value: "help", label: "Need help with content" },
      ],
    },
  ] satisfies SelectorQuestion[],
  briefTitle: "Your project brief",
  briefLabels: {
    type: "Website type",
    stage: "Starting point",
    pages: "Size",
    features: "Features",
    content: "Content",
  },
  readyTip: "Nice, that's everything. We'll turn this into a written proposal.",
  cta: { label: "Get a Website Proposal", href: "/#audit" },
  resetLabel: "Clear selections",
};

export const webDevFaq = {
  eyebrow: "FAQs",
  title: "Website questions,",
  titleAccent: "answered honestly.",
  cta: { label: "Plan your website", href: "#selector" },
  items: [
    {
      q: "How much does a website cost?",
      a: "It depends on the number of pages, features and content needs. Use the planner above, and we'll send a written proposal with a clear price before any work starts.",
    },
    {
      q: "How long does it take to build a website?",
      a: "It depends on scope and how quickly content and feedback arrive. Your proposal includes a timeline with milestones, so you know what to expect.",
    },
    {
      q: "Can you redesign my current website without losing my Google rankings?",
      a: "We plan redesigns to protect search visibility: keeping or redirecting URLs, preserving important content and checking indexing after launch.",
    },
    {
      q: "Will I be able to update the website myself?",
      a: "Yes. We set up an editor that suits your team and walk you through it at handover.",
    },
    {
      q: "Do I need to provide the content?",
      a: "If you have content, great. If not, we can help structure and refine it. Tell us in the planner and we'll include it in the proposal.",
    },
    {
      q: "Which platform should I use?",
      a: "We'll recommend WordPress, Next.js with a headless CMS, or Shopify based on how you'll use the site, not on habit.",
    },
    {
      q: "Do you offer support after launch?",
      a: "Yes. Every project includes a post-launch support window, and ongoing care can be arranged.",
    },
    {
      q: "Do you build websites for agencies?",
      a: "Yes, white-label. See our Agency Partnerships page for how that works.",
    },
  ],
};

export const start = {
  title: "Ready for a website that",
  titleAccent: "works for you?",
  description:
    "Tell us where you are today. We'll reply with questions, then a clear proposal for your new site, redesign or new features.",
  primaryCta: { label: "Get a Website Proposal", href: "#selector" },
  secondaryCta: { label: "Explore Our Work", href: "#work" },
  agencyNote: "An agency? Discuss white-label web development.",
};
