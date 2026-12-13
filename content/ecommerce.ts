/**
 * Copy for /services/ecommerce. Sections render whatever is in here, so
 * adding a platform row, journey step or FAQ is a data change, not a
 * component change. Replace the [BRACKETED] placeholders with real client
 * work before launch.
 */
import type { Crumb } from "@/components/ui/breadcrumb";
import type { SectionIntro } from "./home";

export const ecommerceHero = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "E-commerce" },
  ] satisfies Crumb[],
  eyebrow: "E-commerce Development",
  title: "Online stores where every click connects",
  titleAccent: "to your business.",
  description:
    "From the first product view to the order landing in your dashboard, we build stores that are easy to shop and easy to run. Launch a new store, fix the one you have, migrate platforms or add advanced features.",
  primaryCta: { label: "Discuss Your Store", href: "#selector" },
  secondaryCta: { label: "Explore Our Work", href: "#work" },
  agencyNote: "An agency? Specialist Shopify and WooCommerce support.",
  visual: {
    url: "ridgeandroot.co",
    brand: "Ridge & Root",
    tagline: "Outdoor apparel",
    headline: "Made for the outdoors.",
    cta: "Shop new arrivals",
    product: { name: "Field Jacket", price: "$[XX]" },
    steps: ["Browse", "Product", "Cart", "Order in admin"],
  },
};

export type Problem = { quote: string; cause: string; fix: string };

export const challenges = {
  intro: {
    eyebrow: "Common store problems",
    title: "Is your store holding your business back?",
    description: "These are the problems store owners describe most. Each one usually has a fixable cause.",
  } satisfies SectionIntro,
  items: [
    {
      quote: "It's slow on phones.",
      cause: "Heavy images, too many apps and scripts, a theme not built for mobile.",
      fix: "Optimize media, remove what isn't needed and tune the theme for speed.",
    },
    {
      quote: "People add to cart, then leave.",
      cause: "Surprise costs, long forms, few payment options, poor mobile checkout.",
      fix: "Simplify checkout, show costs early and add the payment methods customers expect.",
    },
    {
      quote: "We update stock by hand.",
      cause: "The store isn't connected to inventory, accounting or other sales channels.",
      fix: "Integrate inventory, accounting and fulfillment so orders sync automatically.",
    },
    {
      quote: "Our platform can't do what we need.",
      cause: "Outgrown plugins, or a platform that doesn't fit the way you sell.",
      fix: "Extend what you have, or migrate carefully, keeping products, customers and SEO.",
    },
  ] satisfies Problem[],
};

export type Stage = { number: string; label: string; title: string; who: string; items: string[]; cta: string };

export const stages = {
  intro: {
    eyebrow: "Solutions for every stage",
    title: "Launch, optimize, scale.",
    description: "Wherever your store is today, there's a clear next step.",
  } satisfies SectionIntro,
  items: [
    {
      number: "01",
      label: "Launch",
      title: "Start selling online",
      who: "For businesses opening their first online store.",
      items: ["Store setup on the right platform", "Product catalog and collections", "Payments, shipping and taxes", "Mobile-first theme"],
      cta: "Plan my store",
    },
    {
      number: "02",
      label: "Optimize",
      title: "Improve the store you have",
      who: "For stores that feel slow, dated or hard to buy from.",
      items: ["Speed and mobile improvements", "Product page and checkout UX", "Tracking you can trust", "Theme redesign"],
      cta: "Improve my store",
    },
    {
      number: "03",
      label: "Scale",
      title: "Grow beyond the basics",
      who: "For brands that need more channels, markets or custom features.",
      items: [
        "Platform migration",
        "Integrations with ERP, accounting and warehouses",
        "International and B2B selling",
        "Headless or custom builds, when justified",
      ],
      cta: "Scale my store",
    },
  ] satisfies Stage[],
};

export type PlatformColumn = {
  name: string;
  bestFor: string;
  management: string;
  flexibility: string;
  costs: string;
  recommend: string;
};

export const platforms = {
  intro: {
    eyebrow: "Platforms",
    title: "Choosing the right platform, in plain English.",
  } satisfies SectionIntro,
  advice: {
    label: "Our default",
    text: "Most stores do best on Shopify or WooCommerce. We only recommend headless or custom commerce when a standard platform genuinely can't do what your business needs. We'll explain why, either way.",
  },
  rows: [
    { label: "Best for" as const, key: "bestFor" as const },
    { label: "Day-to-day management" as const, key: "management" as const },
    { label: "Flexibility" as const, key: "flexibility" as const },
    { label: "Ongoing costs" as const, key: "costs" as const },
    { label: "We'd recommend it when…" as const, key: "recommend" as const },
  ],
  columns: [
    {
      name: "Shopify",
      bestFor: "Most product brands that want reliability and simplicity",
      management: "Easy",
      flexibility: "Good, with apps",
      costs: "Monthly plan and apps",
      recommend: "You want to focus on selling, not software.",
    },
    {
      name: "WooCommerce",
      bestFor: "Businesses already on WordPress, or wanting full ownership",
      management: "Moderate",
      flexibility: "High",
      costs: "Hosting, plugins, maintenance",
      recommend: "Content and commerce live together on WordPress.",
    },
    {
      name: "Headless commerce",
      bestFor: "Brands needing unique experiences or speed at scale",
      management: "Moderate",
      flexibility: "Very high",
      costs: "Platform, hosting and front-end upkeep",
      recommend: "Speed, design freedom or multiple storefronts justify the extra cost.",
    },
    {
      name: "Custom commerce",
      bestFor: "Unusual business models no platform supports",
      management: "Needs a developer",
      flexibility: "Unlimited",
      costs: "Hosting and ongoing development",
      recommend: "Your requirements truly can't be met any other way.",
    },
  ] satisfies PlatformColumn[],
};

export type JourneyStep = {
  name: string;
  url: string;
  head: string;
  customer: string;
  build: string;
  ops: string;
};

export const journey = {
  intro: {
    eyebrow: "The shopping experience",
    title: "Follow one order, from first click to fulfilment.",
  } satisfies SectionIntro,
  steps: [
    {
      name: "Storefront",
      url: "ridgeandroot.co",
      head: "A first impression that sells the brand.",
      customer: "Lands on a fast homepage that shows what the brand is about and where to start.",
      build: "A mobile-first theme with editable banners, collections and featured products.",
      ops: "Your team updates campaigns and collections without a developer.",
    },
    {
      name: "Discovery",
      url: "ridgeandroot.co/search?q=rain+jacket",
      head: "Finding the right product, fast.",
      customer: "Searches, filters by size and colour, and sees relevant results.",
      build: "Search, filters and collection logic tuned to your catalog.",
      ops: "Product tags and variants keep results accurate as the catalog grows.",
    },
    {
      name: "Product",
      url: "ridgeandroot.co/products/field-jacket",
      head: "Product pages that answer every question.",
      customer: "Sees large images, picks colour and size, and reads details, care and returns.",
      build: "Variant pickers, image galleries, size guides and structured product data.",
      ops: "Stock levels per variant, so customers can't buy what you don't have.",
    },
    {
      name: "Cart",
      url: "ridgeandroot.co/cart",
      head: "A cart that keeps momentum.",
      customer: "Reviews items, adjusts quantities and sees a relevant add-on.",
      build: "Clear totals, upsells and early shipping information, without surprises.",
      ops: "Cart events are tracked, so you know where shoppers hesitate.",
    },
    {
      name: "Checkout",
      url: "ridgeandroot.co/checkout",
      head: "A checkout with as few steps as possible.",
      customer: "Pays with an express option or a card, in a few steps.",
      build: "Payment providers, express wallets, taxes, shipping and discount rules.",
      ops: "Payments are handled by certified providers. Card data never touches your site.",
    },
    {
      name: "Order management",
      url: "admin · orders / #[1042]",
      head: "The order arrives, and your systems update.",
      customer: "Gets an instant confirmation email, then shipping updates.",
      build: "An admin your team can work in, plus integrations with inventory and accounting.",
      ops: "Stock is reduced, the invoice is created and fulfilment is queued automatically.",
    },
  ] satisfies JourneyStep[],
  note: "Ridge & Root is a fictional brand. All interfaces on this page are illustrative concepts.",
};

export type FunctionalityRow = { title: string; text: string; tags: string[] };

export const functionality = {
  intro: {
    eyebrow: "Advanced functionality",
    title: "When your store needs to do more.",
  } satisfies SectionIntro,
  rows: [
    {
      title: "Selling",
      text: "New ways to sell to more customers.",
      tags: ["Subscriptions", "Bundles & kits", "Wholesale / B2B pricing", "Product configurators", "Pre-orders"],
    },
    {
      title: "Checkout & payments",
      text: "Fewer reasons to leave at the last step.",
      tags: ["Express payment options", "Local delivery & pickup", "Gift cards", "Buy now, pay later"],
    },
    {
      title: "Operations",
      text: "Less manual work behind every order.",
      tags: ["Inventory sync", "Accounting integration", "ERP connections", "Fulfilment & shipping apps"],
    },
    {
      title: "Growth",
      text: "Know what works and bring customers back.",
      tags: ["Server-side tracking", "Email & SMS automation", "Reviews", "Loyalty programs"],
    },
    {
      title: "International",
      text: "Sell across borders with confidence.",
      tags: ["Multi-currency", "Multi-language", "Taxes & duties", "Regional storefronts"],
    },
  ] satisfies FunctionalityRow[],
};

export type EcosystemTarget = { name: string; text: string };

export const ecosystem = {
  intro: {
    eyebrow: "Connected commerce",
    title: "One order. Every system updated.",
    description: "When a customer checks out, your store can update the rest of your business automatically.",
  } satisfies SectionIntro,
  source: { label: "Event", title: "Order placed", meta: "#[1042] · Ridge & Root" },
  targets: [
    { name: "Payments", text: "Payment captured" },
    { name: "Inventory", text: "Stock reduced, low-stock alert" },
    { name: "Accounting", text: "Invoice created (e.g. QuickBooks, Xero)" },
    { name: "Shipping", text: "Label ready to print" },
    { name: "Email & CRM", text: "Confirmation and follow-up" },
    { name: "Analytics", text: "Purchase recorded accurately" },
  ] satisfies EcosystemTarget[],
};

export const types = {
  intro: {
    eyebrow: "Who we build for",
    title: "Stores for every kind of product.",
    description: "Each type of store has different needs. We plan around yours.",
  } satisfies SectionIntro,
  items: [
    { name: "Fashion & apparel", desc: "Size guides, variants, lookbooks, easy returns" },
    { name: "Beauty & skincare", desc: "Ingredients, routines, subscriptions, sampling" },
    { name: "Food & beverage", desc: "Local delivery, scheduling, bundles" },
    { name: "Home & lifestyle", desc: "Rich imagery, collections, product configurators" },
    { name: "B2B & wholesale", desc: "Customer-specific pricing, bulk ordering, invoicing" },
    { name: "Subscription brands", desc: "Recurring orders, skip and pause, customer portals" },
    { name: "Local retailers going online", desc: "In-store pickup, inventory sync with your shop" },
    { name: "Digital products", desc: "Instant delivery, licensing, downloads" },
  ],
};

export const quality = {
  intro: {
    eyebrow: "Quality & performance",
    title: "Tested before a single customer checks out.",
    description: "A store has to work every time. Before launch, we test every path that touches money, stock and customer data.",
  } satisfies SectionIntro,
  checklistLabel: "Pre-launch checklist",
  checklistNote: "Illustrative",
  items: [
    "Checkout tested on real phones and browsers",
    "Test payments and refunds in sandbox mode",
    "Taxes, shipping rates and discount codes verified",
    "Page speed and Core Web Vitals checked",
    "Purchase tracking matches real orders",
    "Accessibility: keyboard, contrast, labels",
    "Redirects and SEO checked for migrations",
    "Payment security handled by certified providers",
  ],
};

export type EcommerceProject = { tag: string; meta: string; title: string; text: string };

export const work = {
  intro: {
    eyebrow: "Selected e-commerce projects",
    title: "Commerce work, honestly labeled.",
  } satisfies SectionIntro,
  viewAllCta: { label: "View All Work", href: "/" },
  featured: {
    tag: "Concept",
    meta: "Shopify · Launch",
    title: "Ridge & Root",
    text: "A fictional outdoor apparel store showing our approach to product discovery, product pages and checkout. Concept project, no client results.",
  },
  projects: [
    {
      tag: "Client project",
      meta: "Headless Shopify · Tracking",
      title: "Headless storefront + server-side tracking",
      text: '[Client or "under NDA"]. [Challenge, approach and a verified result.]',
    },
    {
      tag: "Add real project",
      meta: "",
      title: "[Client store]",
      text: "Real screenshot, platform, challenge and a verified outcome.",
    },
  ] satisfies EcommerceProject[],
};

export const process = {
  intro: {
    eyebrow: "How we build your store",
    title: "A careful path from plan to first order.",
  } satisfies SectionIntro,
  steps: [
    { title: "Discover", text: "Your products, customers, channels and what isn't working today." },
    { title: "Plan & platform", text: "The right platform, apps and integrations, in a fixed-scope proposal." },
    { title: "Design", text: "Storefront, product, cart and checkout experiences, reviewed with you." },
    { title: "Build & integrate", text: "Theme or storefront, catalog import and connections to your systems." },
    { title: "Test", text: "Sandbox payments, taxes, shipping, tracking and devices." },
    { title: "Launch & migrate", text: "Careful go-live, redirects and data checks for migrations." },
    { title: "Optimize", text: "Ongoing improvements based on real customer behavior." },
  ],
};

export type SelectorOption = { value: string; label: string };
export type SelectorQuestion = {
  key: "type" | "platform" | "size" | "features";
  label: string;
  hint?: string;
  multi?: boolean;
  options: SelectorOption[];
};

export const selector = {
  intro: {
    eyebrow: "Plan your store",
    title: "Tell us about your store.",
    description: "A few quick choices, no personal details. We'll carry them to the contact form.",
  } satisfies SectionIntro,
  questions: [
    {
      key: "type",
      label: "What kind of project?",
      options: [
        { value: "new", label: "New store" },
        { value: "improve", label: "Improve my store" },
        { value: "migrate", label: "Migrate platforms" },
        { value: "features", label: "Add functionality" },
      ],
    },
    {
      key: "platform",
      label: "Preferred platform",
      options: [
        { value: "shopify", label: "Shopify" },
        { value: "woo", label: "WooCommerce" },
        { value: "unsure", label: "Not sure, help me choose" },
        { value: "headless", label: "Headless" },
        { value: "custom", label: "Custom" },
      ],
    },
    {
      key: "size",
      label: "How many products?",
      options: [
        { value: "1-50", label: "1–50" },
        { value: "51-500", label: "51–500" },
        { value: "500+", label: "500+" },
        { value: "unsure", label: "Not sure" },
      ],
    },
    {
      key: "features",
      label: "Functionality needed",
      hint: "(choose any)",
      multi: true,
      options: [
        { value: "subs", label: "Subscriptions" },
        { value: "b2b", label: "B2B / wholesale" },
        { value: "intl", label: "Multi-currency" },
        { value: "inventory", label: "Inventory sync" },
        { value: "accounting", label: "Accounting / ERP" },
        { value: "config", label: "Product configurator" },
        { value: "local", label: "Local delivery / pickup" },
        { value: "tracking", label: "Tracking fixes" },
      ],
    },
  ] satisfies SelectorQuestion[],
  briefTitle: "Your store brief",
  briefLabels: {
    type: "Project",
    platform: "Platform",
    size: "Catalog",
    features: "Features",
  },
  advice: {
    headlessOrCustomAdvanced:
      "Your features may justify a more flexible setup. We'll compare it honestly with Shopify or WooCommerce before recommending anything.",
    headlessOrCustomSimple:
      "Based on your answers, Shopify or WooCommerce may already do everything you need, at lower cost. We'll confirm in the proposal.",
    unsurePlatform: "We'll recommend Shopify or WooCommerce unless your requirements genuinely need more, and explain why in plain language.",
    migrate: "For a migration, we'll plan how products, customers, order history and URLs move, so nothing important gets lost.",
  },
  advancedFeatures: ["b2b", "intl", "config", "accounting"],
  cta: { label: "Discuss Your Store", href: "/#audit" },
  resetLabel: "Clear selections",
};

export const ecommerceFaq = {
  eyebrow: "FAQs",
  title: "E-commerce questions,",
  titleAccent: "answered.",
  cta: { label: "Plan your store", href: "#selector" },
  items: [
    {
      q: "Which platform is right for my store?",
      a: "For most stores, Shopify or WooCommerce. We'll recommend one based on your products, team and plans, and explain the trade-offs in plain language.",
    },
    {
      q: "Can you migrate my store without losing products, customers or SEO?",
      a: "We plan migrations to move products, customers and order history where the platforms allow, and set up redirects to protect search visibility. We check everything before switching over.",
    },
    {
      q: "How much does an online store cost?",
      a: "It depends on platform, catalog size, design and integrations. After a short conversation, you'll get a written proposal with a clear price.",
    },
    {
      q: "How long does it take?",
      a: "It depends on scope. Your proposal includes a timeline with milestones. We don't promise dates before we understand the project.",
    },
    {
      q: "Will I be able to manage products and orders myself?",
      a: "Yes. We set up your admin so your team can add products, run promotions and process orders, and we walk you through it.",
    },
    {
      q: "Do you set up payments and shipping?",
      a: "Yes. Payment providers, shipping rates, taxes and discount rules, all tested before launch.",
    },
    {
      q: "Can my store connect to accounting or inventory software?",
      a: "Usually, yes, through existing apps or custom integrations, so orders, stock and invoices stay in sync.",
    },
    {
      q: "Do you work with agencies on e-commerce projects?",
      a: "Yes, as white-label or specialist support for Shopify, WooCommerce, headless and integrations.",
    },
  ],
};

export const start = {
  title: "Let's build a store",
  titleAccent: "that runs smoothly.",
  description:
    "New store, better store or a bigger one: tell us where you are, and we'll reply with questions and a clear proposal.",
  primaryCta: { label: "Discuss Your Store", href: "#selector" },
  secondaryCta: { label: "Explore Our Work", href: "#work" },
  agencyNote: "An agency? Discuss specialist e-commerce support.",
};
