/**
 * Copy for /business-solutions. Sections render whatever is in here, so
 * adding a solution, build tile or FAQ is a data change, not a component
 * change. Replace the [BRACKETED] placeholders with real details.
 */
import type { Crumb } from "@/components/ui/breadcrumb";
import type { SectionIntro } from "./home";

export const businessSolutionsHero = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Solutions", href: "/services" },
    { label: "For Businesses" },
  ] satisfies Crumb[],
  eyebrow: "Business Solutions",
  title: "A stronger digital presence starts with",
  titleAccent: "the right solution.",
  description:
    "Whether you're launching your first website or improving an established one, RivoraTech helps you create digital experiences that support your business goals.",
  primaryCta: { label: "Start Your Project", href: "#start" },
  secondaryCta: { label: "Explore Our Work", href: "#work" },
  jumpLabel: "Jump to:",
  jumpLinks: [
    { label: "Launch", href: "#solutions" },
    { label: "Redesign", href: "#solutions" },
    { label: "Expand", href: "#solutions" },
  ],
};

export type ChallengeSituation = { n: string; title: string; text: string; fit: string };

export const challenges = {
  intro: {
    eyebrow: "Where you are today",
    title: "Wherever your business is today, we can help you move forward.",
  } satisfies SectionIntro,
  items: [
    {
      n: "Situation 01",
      title: "Starting from scratch",
      text: "Customers look you up online, but there's nowhere for them to land. A professional website helps people trust you, understand what you offer and get in touch.",
      fit: "Usually a fit for: Launch",
    },
    {
      n: "Situation 02",
      title: "Ready for a redesign",
      text: "Your business has grown, but your website hasn't kept up. It may be hard to update, slow on phones, or no longer reflect the quality of your work. That's normal, and fixable.",
      fit: "Usually a fit for: Redesign",
    },
    {
      n: "Situation 03",
      title: "Need more from your website",
      text: "Your site looks fine, but you need it to do more: sell online, take bookings, connect to the tools you use or save your team time on repetitive tasks.",
      fit: "Usually a fit for: Expand",
    },
  ] satisfies ChallengeSituation[],
};

export type SolutionKind = "launch" | "redesign" | "expand";
export type Solution = {
  n: string;
  name: string;
  who: string;
  outcome: string;
  items: string[];
  cta: string;
  kind: SolutionKind;
};

export const solutions = {
  intro: {
    eyebrow: "Our solutions",
    title: "The right solution for your next stage.",
  } satisfies SectionIntro,
  items: [
    {
      n: "01",
      name: "Launch",
      who: "Businesses without a website yet, or relying on a social profile alone.",
      outcome: "A professional website that explains what you do, builds trust and makes it easy to get in touch.",
      items: ["Up to [X] pages, designed around your services", "Mobile-friendly, fast-loading build", "Contact form and clear calls to action", "Basic search setup so you can be found"],
      cta: "Start a Launch Project",
      kind: "launch",
    },
    {
      n: "02",
      name: "Redesign",
      who: "Businesses with an existing website that no longer fits how the business has grown.",
      outcome: "The same business, with a sharper first impression and a site that's easy for your team to update.",
      items: ["Full visual and structural redesign", "Content review, kept where it still works", "Search visibility protected during the move", "Performance and mobile improvements"],
      cta: "Start a Redesign Project",
      kind: "redesign",
    },
    {
      n: "03",
      name: "Expand",
      who: "Businesses whose site works, but needs to do more for the business day to day.",
      outcome: "Your existing site, extended with the features that save time or open a new revenue line.",
      items: ["Online store, bookings or customer accounts", "Integrations with your CRM, payments or email", "Automation for repetitive follow-ups", "Scoped around the one or two things you need most"],
      cta: "Start an Expand Project",
      kind: "expand",
    },
  ] satisfies Solution[],
  pricingNote:
    "Every project is quoted after a short conversation about your goals. We don't publish fixed prices, because scope varies from business to business.",
};

export type BuildTile = { n: string; label: string; title: string; text: string; wide?: boolean };

export const build = {
  intro: {
    eyebrow: "What we can build",
    title: "Everything your business needs to work better online.",
    description: "A focused set of things we build most often, each tied to what it does for your business.",
  } satisfies SectionIntro,
  tiles: [
    {
      n: "01",
      label: "Business websites",
      title: "Look credible and turn visitors into inquiries.",
      text: "Clear pages, strong first impressions and obvious next steps: call, book or get a quote.",
      wide: true,
    },
    {
      n: "02",
      label: "E-commerce",
      title: "Sell online, day and night.",
      text: "Stores with simple checkout, secure payments and stock you can manage.",
    },
    {
      n: "03",
      label: "Booking & lead capture",
      title: "Let customers book or ask anytime.",
      text: "Appointment booking and quote forms that send leads straight to you.",
    },
    {
      n: "04",
      label: "Custom features & integrations",
      title: "Connect your tools. Cut manual work.",
      text: "Link your site to your CRM, payments, email and more, or build the exact feature you need.",
    },
    {
      n: "05",
      label: "Performance & SEO",
      title: "Load fast. Get found.",
      text: "Speed, mobile and search improvements so more customers find you and stay.",
    },
  ] satisfies BuildTile[],
};

export type WorkProject = {
  tag: string;
  title: string;
  subtitle: string;
  challenge?: string;
  approach?: string;
  outcome?: string;
  description?: string;
  placeholder?: boolean;
};

export const work = {
  intro: {
    eyebrow: "Selected work",
    title: "Built around real business needs.",
  } satisfies SectionIntro,
  viewAllCta: { label: "View All Work", href: "/work" },
  projects: [
    {
      tag: "Concept",
      title: "Harbor & Pine",
      subtitle: "Restaurant website · Launch",
      challenge: "Guests need to find the menu and book a table quickly on their phones.",
      approach: "Mobile-first layout, online reservations and map directions up front.",
      outcome: "Concept project. No client results.",
    },
    {
      tag: "Concept",
      title: "Oakline Home Services",
      subtitle: "Home services · Redesign",
      description: "A clearer service menu and booking flow for a home-service business. Concept project.",
    },
    {
      tag: "Reserved for client work",
      title: "[Real client project]",
      subtitle: "",
      description: "Add a genuine screenshot, the type of work, the challenge and a verified outcome when available.",
      placeholder: true,
    },
  ] satisfies WorkProject[],
};

export type ProcessStep = { n: string; title: string; text: string };

export const process = {
  intro: {
    eyebrow: "How it works",
    title: "A clear process from first conversation to launch.",
  } satisfies SectionIntro,
  steps: [
    { n: "01", title: "Discover", text: "We get to know your business, your customers, your goals and what you need the website to do." },
    { n: "02", title: "Plan", text: "We agree on scope, page structure, content needs, design direction and a delivery plan before work begins." },
    { n: "03", title: "Build", text: "We design and develop your solution, with feedback checkpoints so you can review progress along the way." },
    { n: "04", title: "Deliver", text: "We test, launch and hand over the finished work. Ongoing support is available if you need it." },
  ] satisfies ProcessStep[],
};

export type Principle = { n: string; title: string; text: string };

export const why = {
  intro: {
    eyebrow: "Why RivoraTech",
    title: "A thoughtful partner for your digital growth.",
    description: "No inflated claims. These are the working principles you can expect on every project.",
  } satisfies SectionIntro,
  items: [
    { n: "01", title: "Clear communication", text: "Plain-English updates, and one point of contact who knows your project." },
    { n: "02", title: "Thoughtful UX", text: "Pages designed around what your customers need to find and do." },
    { n: "03", title: "Reliable development", text: "Clean, maintainable builds on proven platforms that are easy to update." },
    { n: "04", title: "Responsive by default", text: "Every page is built and checked for phones, tablets and desktops." },
    { n: "05", title: "Quality checks", text: "Testing across devices and browsers before anything goes live." },
    { n: "06", title: "Practical problem-solving", text: "We recommend what your business actually needs, not the most complex option." },
  ] satisfies Principle[],
};

export const businessFaq = {
  eyebrow: "FAQs",
  title: "A few things you",
  titleAccent: "may want to know.",
  cta: { label: "Ask us something else", href: "#start" },
  items: [
    { q: "What do I need before starting?", a: "Just an idea of what you want to achieve. If you have a logo, photos or existing content, great. If not, we'll tell you what's needed and help you plan it." },
    { q: "Can you redesign my existing website?", a: "Yes. We review what works today, keep what's worth keeping and improve the design, structure and performance. We also take care to protect your existing search visibility." },
    { q: "Can you add e-commerce or custom features?", a: "Yes. We can add online stores, booking, integrations with your existing tools, or custom functionality built around how your business works." },
    { q: "Will the website work on mobile?", a: "Yes. Every website we build is designed and tested for phones, tablets and desktops." },
    { q: "Can you help after launch?", a: "Yes. We can discuss ongoing support for updates, fixes, improvements and new features, depending on what your business needs." },
    { q: "How do we get a project estimate?", a: "Tell us about your project using the form below. After a short conversation to understand your goals and scope, we'll send a clear proposal. We don't quote fixed prices or timelines before we understand the project." },
  ],
};

export const start = {
  eyebrow: "Start your project",
  title: "Let's build what your business needs",
  titleAccent: "next.",
  description: "Tell us where your business is today and what you want your website or digital solution to achieve.",
  steps: [
    "Send a short inquiry. It takes about 2 minutes.",
    "We reply to arrange a short call about your goals.",
    "You receive a clear proposal with scope and next steps.",
  ],
  form: {
    title: "Tell us about your project",
    fields: [
      { name: "name", label: "Name", type: "text" as const, autoComplete: "name", required: true },
      { name: "business", label: "Business name", type: "text" as const, autoComplete: "organization", required: true },
      { name: "email", label: "Email", type: "email" as const, autoComplete: "email", required: true },
      { name: "website", label: "Website URL (optional)", type: "url" as const, placeholder: "https://" },
    ],
    needLabel: "What do you need?",
    needOptions: ["New website", "Redesign", "E-commerce", "Mobile app", "AI and automation", "Custom functionality", "New product (MVP)", "Other"],
    descLabel: "Brief project description (optional)",
    descPlaceholder: "A few sentences about your business and what you'd like to achieve.",
    submit: "Start Your Project",
    footnote: "We only use your details to reply to this inquiry.",
    successDescription: "We'll reply by email within [1 business day] to arrange a short call about your project.",
    resetLabel: "Send another inquiry",
  },
};
