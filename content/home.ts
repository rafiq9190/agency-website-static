/**
 * All copy for the home page. Sections render whatever is in here, so adding a
 * service, FAQ or plan is a data change, not a component change.
 * Replace the [BRACKETED] placeholders with real numbers before launch.
 */
import type { IconName } from "@/components/ui/icons";

export type Link = { label: string; href: string };

export type SectionIntro = {
  eyebrow: string;
  title: string;
  /** Rendered after `title` in the italic serif accent style. */
  titleAccent?: string;
  /** Rendered after the accent, back in the normal heading style. */
  titleEnd?: string;
  description?: string;
};

export const announcement = {
  lead: "Free local audit:",
  text: "see how you rank on Google Maps vs. your top 3 competitors.",
};

/** A hero trust badge: "rating" shows stars, "check" shows a tick. */
export type TrustItem = { kind: "rating" | "check"; strong: string; text: string };

export const hero = {
  badge: "Digital growth for US local businesses",
  headline: "We help local businesses get found, get calls and get booked,",
  headlineAccent: "without the agency runaround.",
  description:
    "Websites, mobile apps, Google Maps, paid ads and social media, all handled by one team. Every month you get one plain-English report showing the calls, bookings and leads we brought in, and what we'll do next.",
  chips: ["Web design", "Mobile apps", "Local SEO", "Google & Meta ads", "Social media"],
  primaryCta: { label: "Get my free local audit", href: "#audit" },
  secondaryCta: { label: "See how it works", href: "/our-work" },
  reassurance: "Free 15-minute call. Month-to-month. You own everything.",
  trust: [
    { kind: "check", strong: "Trusted", text: "On upwork marketplace" },
    { kind: "check", strong: "No long contracts.", text: "Cancel any month." },
    { kind: "check", strong: "You own it all:", text: "site, ads and data." },
    { kind: "check", strong: "US-hours support", text: "from one contact." },
  ] as TrustItem[],
};

export const industriesMarquee = [
  "Plumbers",
  "HVAC",
  "Roofers",
  "Dentists",
  "Med spas",
  "Salons",
  "Restaurants",
  "Auto repair",
  "Landscapers",
  "Law firms",
];

export const pain = {
  eyebrow: "Sound familiar?",
  title: "You're great at your work.",
  titleAccent: "Getting found online shouldn't be your second job.",
  points: [
    "You paid an agency last year and still don’t know what you got.",
    "Customers search “near me” and find your competitors first.",
    "You post on Facebook, but the phone isn’t ringing.",
    "Your website looks fine, but it doesn’t turn visitors into calls.",
  ],
  costsTitle: "What it's quietly costing you",
  costs: [
    {
      title: "Missed “near me” searches",
      text: "If you're not in Google's top 3 map results, most searchers call someone who is.",
    },
    {
      title: "Visitors who never call",
      text: "A slow site with no clear phone button loses people on their phones within seconds.",
    },
    {
      title: "Ad money with no tracking",
      text: "Without call tracking, you can't tell which ads bring customers and which just burn budget.",
    },
    {
      title: "Reviews left unanswered",
      text: "Few recent reviews and no replies make new customers pick the shop down the street.",
    },
  ],
};

export type Service = {
  icon: IconName;
  tag: string;
  title: string;
  points: string[];
  price: string;
  href: string;
};

export const services: { intro: SectionIntro; items: Service[] } = {
  intro: {
    eyebrow: "What we do",
    title: "Five services.",
    titleAccent: "One goal:",
    titleEnd: "more customers through your door.",
    description:
      "Use one service or combine them. Each one is built to bring in calls and bookings, not just traffic.",
  },
  items: [
    {
      icon: "pin",
      tag: "Local SEO + Google Maps",
      title: "Show up first when neighbors search.",
      points: [
        "Google Business Profile setup and weekly posts",
        "Review requests and reply management",
        "Service-area pages for every town you cover",
        "Citations on Yelp, Apple Maps, Bing and more",
      ],
      price: "In just 300$/mo",
      href: "/services/seo",
    },
    {
      icon: "monitor",
      tag: "Website development",
      title: "A website that turns visitors into calls.",
      points: [
        "Mobile-first design that loads in under 2.5s",
        "Tap-to-call, quote forms and online booking",
        "On-page SEO built in from day one",
        "Hosting, security and updates handled",
      ],
      price: "In just 100$/mo",
      href: "/services/web-development",
    },
    {
      icon: "target",
      tag: "PPC · Google & Meta ads",
      title: "Pay for leads, not just clicks.",
      points: [
        "Google Search, Local Services and Meta ads",
        "Targeting by ZIP code and service area",
        "Call tracking on every ad and landing page",
        "Weekly bid and budget tuning",
      ],
      price: "In just 500$/mo + ad spend",
      href: "/services/seo",
    },
    {
      icon: "chat",
      tag: "Social media marketing",
      title: "Stay top of mind in your town.",
      points: [
        "Monthly content calendar you approve",
        "Facebook, Instagram and Google posts",
        "Before-and-after, team and review spotlights",
        "Comment and message monitoring",
      ],
      price: "In just 300$/mo",
      href: "/services/seo",
    },
    {
      icon: "phone",
      tag: "Mobile app development",
      title: "Your own app, in your customers' pockets.",
      points: [
        "iOS and Android from one codebase",
        "Bookings, reorders and loyalty rewards",
        "Push notifications for offers and reminders",
        "App Store and Google Play launch handled",
      ],
      price: "Quoted per project",
      href: "/services/mobile-apps",
    },
  ],
};

/** Labels shown under the particle showcase, in the same order as its shapes. */
export const serviceShowcaseLabels = [
  "Local SEO + Google Maps",
  "Website development",
  "PPC ads",
  "Social media",
  "Mobile apps",
];

export const comparison = {
  intro: { eyebrow: "Why owners switch to us", title: "Compare your options", titleAccent: "honestly." },
  columns: ["Rivora", "Typical agency", "Doing it yourself"],
  /** Index of the column to highlight. */
  highlight: 0,
  rows: [
    { label: "Contract", values: ["Month-to-month", "6–12 month lock-in", "None"] },
    { label: "Who owns the website and ad accounts", values: ["You do", "Often the agency", "You do"] },
    {
      label: "Web, apps, SEO, ads and social in one place",
      values: ["Yes, one team", "Usually split across vendors", "All on you"],
    },
    { label: "Calls and leads tracked", values: ["Every call and form", "Clicks and impressions", "Rarely"] },
    { label: "Monthly report", values: ["Plain English, plus a call", "Long PDF of jargon", "None"] },
    { label: "Your time each month", values: ["About 30 minutes", "Varies", "10+ hours"] },
  ],
} satisfies { intro: SectionIntro; columns: string[]; highlight: number; rows: { label: string; values: string[] }[] };

export const howItWorks = {
  intro: {
    eyebrow: "How it works",
    title: "Three steps.",
    titleAccent: "You run your business,",
    titleEnd: "we handle the rest.",
  },
  steps: [
    {
      when: "Day 1 · 15 minutes",
      title: "Free local audit",
      text: "We look at your Google listing, website, reviews and ads, and show you exactly where customers are slipping away.",
      points: ["Map ranking vs. your top 3 competitors", "Website speed and mobile check", "Your 3 quickest wins"],
    },
    {
      when: "Weeks 1–4",
      title: "30-day launch plan",
      text: "We fix the basics first, then launch what will bring calls fastest. You approve every step before it goes live.",
      points: ["Profile, site and tracking set up", "Ads or content launched", "A weekly 5-minute update by email"],
    },
    {
      when: "Every month",
      title: "Report, call, improve",
      text: "A plain-English report and a short call: what worked, what didn't, and next month's plan.",
      points: ["Calls, leads and rankings", "Cost per lead for every channel", "Next month's priorities"],
    },
  ],
} satisfies { intro: SectionIntro; steps: { when: string; title: string; text: string; points: string[] }[] };

export const report = {
  eyebrow: "Full transparency",
  title: "You'll always know exactly what you're paying for.",
  description: "Every client gets a live dashboard and a monthly report. It covers:",
  covers: [
    "Phone calls, with recordings",
    "Form leads and bookings",
    "Google Maps ranking by area",
    "Ad spend and cost per lead",
    "New reviews and rating",
    "Work completed this month",
  ],
  sample: {
    title: "Monthly report · [MONTH]",
    badge: "Sample",
    kpis: [
      { label: "Phone calls", value: "[X]" },
      { label: "Form leads", value: "[X]" },
      { label: "Cost per lead", value: "$[X]" },
    ],
    /** Bar heights in percent; the tone sets the colour. */
    bars: [
      { height: 28, tone: "low" },
      { height: 36, tone: "low" },
      { height: 33, tone: "low" },
      { height: 48, tone: "mid" },
      { height: 57, tone: "mid" },
      { height: 70, tone: "high" },
      { height: 84, tone: "high" },
      { height: 96, tone: "high" },
    ] satisfies { height: number; tone: "low" | "mid" | "high" }[],
    rows: [
      { label: "Top lead source", value: "[Google Maps]" },
      { label: "Average Map Pack position", value: "#[X]" },
      { label: "New Google reviews", value: "[X]" },
    ],
    note: "Illustrative layout. Real numbers come from your call tracking, Google Business Profile and ad accounts.",
  },
};

export const industries = {
  intro: {
    eyebrow: "Who we help",
    title: "Built for businesses",
    titleAccent: "that serve their neighborhood.",
    description: "Every industry wins customers differently. Here's what we focus on for each.",
  },
  items: [
    {
      tag: "Home services",
      title: "Plumbers, HVAC, roofers, electricians",
      points: ["Emergency “near me” searches", "Google Local Services Ads", "Service-area pages for each town"],
    },
    {
      tag: "Restaurants & cafés",
      title: "Dine-in, takeout and catering",
      points: ["Menus that rank and convert", "Online ordering and reservations", "Instagram and TikTok content"],
    },
    {
      tag: "Salons, spas & med spas",
      title: "Hair, nails, aesthetics, wellness",
      points: ["Online booking front and center", "Before-and-after social content", "Rebooking reminders through your app"],
    },
    {
      tag: "Dental & medical",
      title: "Dentists, chiropractors, clinics",
      points: ["New-patient landing pages", "Review generation after visits", "Insurance and service pages for SEO"],
    },
    {
      tag: "Auto & repair shops",
      title: "Mechanics, tire shops, detailers",
      points: ["“Open now” Maps visibility", "Quote request forms that get used", "Seasonal promos on Google and Meta"],
    },
    {
      tag: "Legal & professional",
      title: "Law firms, accountants, real estate",
      points: ["Practice-area pages that build trust", "Consultation booking flows", "Search ads on high-intent keywords"],
    },
  ],
  linkLabel: "See the plan",
  href: "#audit",
} satisfies {
  intro: SectionIntro;
  items: { tag: string; title: string; points: string[] }[];
  linkLabel: string;
  href: string;
};

export type PortfolioItem = {
  title: string;
  /** Short label above the title, e.g. the platform. */
  tag: string;
  /** True only for work done for a paying client (shown as "Client project"). */
  client?: boolean;
  text: string;
  stack: string[];
  /** Screenshot in /public. */
  image: string;
  imageAlt: string;
  /** Live site, when there is one. */
  href?: string;
};

export type Review = {
  project: string;
  date: string;
  rating: number;
  /** The client's written review, word for word. Leave out when they only left a rating. */
  quote?: string;
  /** Shown when there's no written review. */
  summary?: string;
  author?: string;
};

/**
 * Real work and reviews, taken from the Upwork profile (Dec 2026).
 * Update the numbers here when the profile changes.
 */
export const results = {
  intro: { eyebrow: "Client results", title: "Real businesses.", titleAccent: "Real phones ringing." },
  upwork: {
    profileUrl: "https://www.upwork.com/freelancers/~013c40061828ffba29",
    linkLabel: "See my Upwork profile",
    stats: [
      { value: "100%", label: "Job Success on Upwork" },
      { value: "4.5/5", label: "Average client rating (4 reviews)" },
      { value: "7", label: "Upwork jobs completed" },
      { value: "93", label: "Hours billed on Upwork" },
    ],
  },
  work: [
    {
      title: "Hicksville Barbershop",
      tag: "WordPress website",
      client: true,
      text: "Turned the client's PSD design into a responsive WordPress site, built component by component, so it looks right on every phone and screen.",
      stack: ["WordPress", "Elementor", "Responsive design"],
      image: "/portfolio/hicksville-barbershop.webp",
      imageAlt: "Hicksville Barbershop website showing the services price list",
      href: "https://hicksvillebarbershop.com/",
    },
    {
      title: "Varona Fashion",
      tag: "Shopify store",
      text: "A fast-loading, SEO-friendly Shopify store for a fashion brand, with women's and men's collections.",
      stack: ["Shopify", "Speed optimisation", "SEO"],
      image: "/portfolio/shopify-fashion-store.webp",
      imageAlt: "Varona Fashion Shopify store home page",
    },
    {
      title: "Aurelia",
      tag: "Headless e-commerce",
      text: "A fine-jewelry store with categories, collections, product pages and editorial content, built on Next.js with a headless CMS.",
      stack: ["Next.js", "Headless CMS", "Tailwind CSS"],
      image: "/portfolio/headless-jewelry-store.webp",
      imageAlt: "Aurelia jewelry store showing the shop by category section",
      href: "https://gregarious-hummingbird-42cc17.netlify.app/",
    },
    {
      title: "Petal & Verse",
      tag: "Headless e-commerce",
      text: "A flower shop with product listings, collections and editorial content, managed in Sanity CMS.",
      stack: ["React", "Sanity CMS", "E-commerce"],
      image: "/portfolio/headless-flower-store.webp",
      imageAlt: "Petal & Verse flower shop home page",
      href: "https://luminous-kleicha-949da0.netlify.app/",
    },
  ] satisfies PortfolioItem[],
  promo: {
    eyebrow: "Your business here",
    title: "The next success story could be yours.",
    text: "Book a free audit and see exactly how many customers you're missing every month.",
    cta: { label: "Get my free audit", href: "#audit" },
  },
  reviewsTitle: "What clients said on Upwork",
  reviews: [
    {
      project: "WordPress posting assistance",
      date: "Jan 2021",
      rating: 5,
      quote:
        "It has been a pleasure working with Muhammad Rafiq. His work has been of the highest quality and he always delivered on time. He has kept his commitments and showed great work ethics and courtesy. I strongly recommend him for IT related and other Upwork projects",
      author: "Shahid A.",
    },
    {
      project: "Web page",
      date: "May 2025",
      rating: 5,
      summary: "Built a minimal holding page for the client's website.",
    },
    {
      project: "Website",
      date: "Dec 2024",
      rating: 4.4,
      summary: "Designed and built a website for the client's business.",
    },
    {
      project: "Instagram influencer research",
      date: "Feb 2019",
      rating: 5,
      quote: "Thank you",
    },
  ] satisfies Review[],
};

export type Plan = {
  name: string;
  summary: string;
  price: string;
  period: string;
  features: string[];
  cta: Link;
  featured?: boolean;
  badge?: string;
};

export const pricing = {
  intro: { eyebrow: "Simple packages", title: "Clear prices.", titleAccent: "No long contracts." },
  plans: [
    {
      name: "Get Found",
      summary: "For businesses that need to show up on Google Maps.",
      price: "[YOUR PRICE]",
      period: "/mo",
      features: [
        "Google Business Profile management",
        "Review requests and replies",
        "Up to [X] service-area pages",
        "Citation cleanup",
        "Monthly report and call",
      ],
      cta: { label: "Start with an audit", href: "#audit" },
    },
    {
      name: "Get Calls",
      summary: "For businesses ready to grow lead flow fast.",
      price: "[YOUR PRICE]",
      period: "/mo",
      features: [
        "Everything in Get Found",
        "Website rebuild or refresh",
        "Google Search or Local Services Ads",
        "Call tracking and recordings",
        "Live lead dashboard",
      ],
      cta: { label: "Start with an audit", href: "#audit" },
      featured: true,
      badge: "Most popular",
    },
    {
      name: "Grow",
      summary: "For multi-location or fast-growing businesses.",
      price: "[YOUR PRICE]",
      period: "/mo",
      features: [
        "Everything in Get Calls",
        "Social media management",
        "Meta (Facebook and Instagram) ads",
        "Landing pages for every campaign",
        "Priority support and a quarterly strategy session",
      ],
      cta: { label: "Start with an audit", href: "#audit" },
    },
  ] satisfies Plan[],
  note: "Ad spend is paid directly to Google or Meta and is separate from these fees. Setup fee: [YOUR PRICE]. Custom websites and mobile apps are quoted per project.",
};

export const faq = {
  eyebrow: "Questions",
  title: "What's the catch?",
  subtitle: "There isn't one. Here are honest answers.",
  items: [
    {
      q: "Do I have to sign a long contract?",
      a: "No. Every plan is month-to-month, and you keep your website, accounts and data if you leave.",
    },
    {
      q: "How fast will I see results?",
      a: "Ads can bring calls within a few weeks. Google Maps and SEO build over a few months. We tell you what to expect in your audit, before you pay anything.",
    },
    {
      q: "How much should I spend on ads?",
      a: "It depends on your area and industry. We suggest a starting budget in your audit and only raise it once the cost per lead makes sense.",
    },
    {
      q: "I already have a website. Do I need a new one?",
      a: "Not always. If yours is fast and gets calls, we'll improve it. If it's slowing you down, we'll show you why before suggesting a rebuild.",
    },
    {
      q: "Do you build mobile apps for small businesses?",
      a: "Yes, when an app makes sense: bookings, reorders, loyalty or memberships. If a website would do the job better, we'll tell you.",
    },
    {
      q: "Who will I talk to?",
      a: "One dedicated contact who knows your business, reachable during US business hours by phone, email or text.",
    },
    {
      q: "Where is your team based?",
      a: "We're a remote team that works with US businesses, with set hours that overlap your workday. [EDIT TO MATCH YOUR HOURS]",
    },
    {
      q: "What do you need from me?",
      a: "About an hour to get started (logins, photos, your services), then roughly 30 minutes a month for the report call.",
    },
  ],
};

export const audit = {
  title: "Find out where you're",
  titleAccent: "losing customers.",
  description: "A free 15-minute audit of your Google listing, website and ads. No pitch if it's not a fit.",
  includesTitle: "In your free audit you'll get:",
  includes: [
    "Your Google Maps rank vs. your top 3 competitors",
    "A speed and mobile check of your website",
    "A review of your ads and tracking, if you run any",
    "3 fixes you can make this week, even if you never hire us",
  ],
  form: {
    title: "Book my free audit",
    fields: [
      { name: "name", label: "Your name", type: "text", autoComplete: "name", required: true },
      { name: "business", label: "Business name", type: "text", autoComplete: "organization", required: true },
      { name: "website", label: "Website (if you have one)", type: "url", placeholder: "https://" },
      { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: true },
    ],
    need: {
      name: "need",
      label: "What do you need most?",
      options: [
        "More calls from Google Maps",
        "A new website",
        "Google or Meta ads",
        "Social media",
        "A mobile app",
        "Not sure yet",
      ],
    },
    submit: "Book my free audit",
    footnote: "We reply within 1 business day. No spam, ever.",
    success: "Thanks! We'll be in touch within 1 business day.",
  },
};

export const footer = {
  tagline:
    "Websites, mobile apps, local SEO, ads and social media for US local businesses. One team, one report, no lock-in.",
  columns: [
    {
      title: "Services",
      links: [
        { label: "Website development", href: "/#services" },
        { label: "Mobile apps", href: "/#services" },
        { label: "Local SEO", href: "/#services" },
        { label: "Google & Meta ads", href: "/#services" },
        { label: "Social media", href: "/#services" },
      ],
    },
    {
      title: "Industries",
      links: [
        { label: "Home services", href: "/#industries" },
        { label: "Restaurants", href: "/#industries" },
        { label: "Salons & spas", href: "/#industries" },
        { label: "Dental & medical", href: "/#industries" },
        { label: "Auto shops", href: "/#industries" },
      ],
    },
  ],
  contactNote: "Serving clients across the US",
  legal: [
    { label: "Privacy policy", href: "/" },
    { label: "Terms", href: "/" },
  ],
};
