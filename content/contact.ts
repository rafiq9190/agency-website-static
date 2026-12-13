/**
 * Copy for /contact. The guided inquiry wizard pulls its copy from here, so
 * adding an audience, service or question is a data change, not a component
 * change. Replace the [BRACKETED] placeholders with real details.
 */
import type { SectionIntro } from "./home";

export const contactHero = {
  eyebrow: "Contact",
  title: "Let's talk about",
  titleAccent: "what you're building.",
  description:
    "Tell us a little about your project. It takes a few minutes, every question beyond your contact details is optional, and you never need to share confidential details at this stage.",
  nextLabel: "What happens next",
  nextSteps: [
    "We read your inquiry, personally.",
    "We reply by email with questions or a time to talk.",
    "A short discovery call, if it makes sense.",
    "A written proposal, with scope and price.",
  ],
  altLabel: "Prefer another way?",
  simpleToggleLabel: "Send a simple message instead",
  guidedToggleLabel: "Use the guided inquiry instead",
};

export type Audience = { id: string; name: string; desc: string; icon: string };

export const audiences: Audience[] = [
  { id: "business", name: "Business owner", desc: "A website, store, app or system for your own business", icon: "◼" },
  { id: "agency", name: "Agency partner", desc: "White-label or specialist support for your clients", icon: "⇄" },
  { id: "founder", name: "Startup founder", desc: "A new product, MVP or platform", icon: "↗" },
];

export type ServiceOption = { id: string; name: string; desc: string };
export type ServiceGroup = { name: string; items: ServiceOption[] };

export const serviceGroups: ServiceGroup[] = [
  {
    name: "Web & Commerce",
    items: [
      { id: "web", name: "Web Development", desc: "Websites that bring in inquiries" },
      { id: "ecom", name: "E-commerce", desc: "Online stores and platforms" },
    ],
  },
  {
    name: "Software & Products",
    items: [
      { id: "software", name: "Custom Software", desc: "Systems and SaaS products" },
      { id: "mobile", name: "Mobile App Development", desc: "iOS, Android and PWAs" },
      { id: "mvp", name: "MVP Development", desc: "A first version of a new product" },
    ],
  },
  {
    name: "Intelligence & Architecture",
    items: [
      { id: "ai", name: "AI & Automation", desc: "Less repetitive work" },
      { id: "cms", name: "Headless CMS", desc: "Content for every channel" },
    ],
  },
  {
    name: "Digital Growth",
    items: [{ id: "seo", name: "SEO & Digital Growth", desc: "Get found, measure, improve" }],
  },
];

export const unsureOption = { name: "Not sure yet", desc: "Tell us the goal and we'll suggest the right service." };

export type ChoiceOption = { value: string; label: string };
export type Choice = { label: string; options: ChoiceOption[] };

export const stageQuestions: Record<string, Choice> = {
  business: {
    label: "Where is the project now?",
    options: [
      { value: "new", label: "New project" },
      { value: "improve", label: "Improve something existing" },
      { value: "replace", label: "Replace an old system" },
      { value: "unsure", label: "Not sure" },
    ],
  },
  agency: {
    label: "What kind of work is it?",
    options: [
      { value: "single", label: "One client project" },
      { value: "ongoing", label: "Ongoing partnership" },
      { value: "overflow", label: "Overflow capacity" },
      { value: "unsure", label: "Not sure" },
    ],
  },
  founder: {
    label: "What stage is the product at?",
    options: [
      { value: "idea", label: "Just an idea" },
      { value: "tested", label: "Tested with users" },
      { value: "prototype", label: "Prototype ready" },
      { value: "live", label: "Live product" },
    ],
  },
};

export const serviceQuestions: Record<string, Choice> = {
  web: { label: "How many pages, roughly?", options: [{ value: "1-5", label: "1–5" }, { value: "6-20", label: "6–20" }, { value: "20+", label: "20+" }, { value: "unsure", label: "Not sure" }] },
  ecom: { label: "Which platform?", options: [{ value: "shopify", label: "Shopify" }, { value: "woo", label: "WooCommerce" }, { value: "headless", label: "Headless" }, { value: "unsure", label: "Not sure" }] },
  software: { label: "Who will use it?", options: [{ value: "team", label: "Our team" }, { value: "customers", label: "Customers" }, { value: "partners", label: "Partners" }, { value: "all", label: "All of these" }] },
  mobile: { label: "Which platforms?", options: [{ value: "ios", label: "iOS" }, { value: "android", label: "Android" }, { value: "both", label: "Both" }, { value: "pwa", label: "PWA / not sure" }] },
  mvp: { label: "What kind of product?", options: [{ value: "saas", label: "SaaS" }, { value: "booking", label: "Booking" }, { value: "marketplace", label: "Marketplace" }, { value: "ai", label: "AI app" }] },
  ai: { label: "What should be automated first?", options: [{ value: "leads", label: "Lead handling" }, { value: "support", label: "Customer questions" }, { value: "entry", label: "Data entry" }, { value: "scheduling", label: "Scheduling" }] },
  cms: { label: "Current CMS?", options: [{ value: "wp", label: "WordPress" }, { value: "other", label: "Another CMS" }, { value: "none", label: "None yet" }, { value: "unsure", label: "Not sure" }] },
  seo: { label: "Main goal?", options: [{ value: "local", label: "More local customers" }, { value: "sales", label: "More online sales" }, { value: "technical", label: "Fix technical issues" }, { value: "migration", label: "Redesign or migration" }] },
};

export const descriptionField = {
  label: "Briefly describe the project",
  optionalNote: "(optional)",
  placeholder: "A sentence or two is plenty.",
  hint: "Please don't include confidential details. We're happy to sign an NDA before you share more.",
  max: 500,
};

export const budgetQuestion: Choice = {
  label: "What's the rough budget range?",
  options: [
    { value: "under10k", label: "Under $10k" },
    { value: "10-25k", label: "$10k–$25k" },
    { value: "25-50k", label: "$25k–$50k" },
    { value: "50k+", label: "$50k+" },
    { value: "nosay", label: "Prefer not to say" },
  ],
};

export const startQuestion: Choice = {
  label: "When would you like to start?",
  options: [
    { value: "asap", label: "As soon as possible" },
    { value: "1m", label: "Within a month" },
    { value: "1-3m", label: "1–3 months" },
    { value: "exploring", label: "Just exploring" },
  ],
};

export const detailsStep = {
  title: "Your details and summary",
  fields: [
    { name: "name", label: "Your name", required: true, autoComplete: "name" },
    { name: "email", label: "Business email", required: true, autoComplete: "email" },
    { name: "org", label: "Company / organization", required: false, autoComplete: "organization" },
    { name: "website", label: "Website", required: false, autoComplete: "url" },
  ],
  summaryLabel: "Your inquiry summary",
  summaryNote: "Check it, and edit anything in an earlier step.",
  consentLabel: "I agree that RivoraTech may contact me about this inquiry. See our [privacy policy].",
  submit: "Send Inquiry",
};

export const simpleForm = {
  title: "Just say hello",
  description: "Name, email and a message. That's all.",
  fields: [
    { name: "name", label: "Name", required: true, autoComplete: "name" },
    { name: "email", label: "Business email", required: true, autoComplete: "email" },
  ],
  messageLabel: "Message",
  messagePlaceholder: "What can we help with?",
  submit: "Send Message",
};

export const doneState = {
  textTemplate: "Your inquiry has been sent. We'll reply by email within [1 business day] to arrange next steps.",
  restartLabel: "Start again",
};

export type WizardStep = { n: string; name: string };

export const wizardSteps: WizardStep[] = [
  { n: "1", name: "You" },
  { n: "2", name: "Services" },
  { n: "3", name: "Details" },
  { n: "4", name: "Budget" },
  { n: "5", name: "Contact" },
];

export type AlternativeItem = { icon: string; title: string; text: string; value: string; href?: string };

export const alternatives = {
  intro: {
    eyebrow: "Other ways to reach us",
    title: "Whatever's easiest for you.",
  } satisfies SectionIntro,
  items: [
    { icon: "◷", title: "Book a discovery call", text: "A short video call to talk through your project.", value: "[Scheduling link]" },
    {
      icon: "✉",
      title: "Email us",
      text: "For anything that doesn't fit the form.",
      value: "sales@rivorasolutions.net",
      href: "mailto:sales@rivorasolutions.net",
    },
    { icon: "⇄", title: "Agency partnerships", text: "White-label, overflow and specialist support.", value: "[partners@rivoratech.example]", href: "/agency-partnerships" },
    { icon: "in", title: "LinkedIn", text: "Follow our work and get in touch there.", value: "[LinkedIn company page]" },
  ] satisfies AlternativeItem[],
  note: "Contact details and scheduling are placeholders until confirmed. We'll only list a phone number or office address once they exist.",
};

export type AfterStep = { n: string; title: string; text: string };

export const after = {
  intro: {
    eyebrow: "After you submit",
    title: "What happens next.",
  } satisfies SectionIntro,
  steps: [
    { n: "01", title: "We review your inquiry", text: "A real person reads it, along with any context from the pages you came from." },
    { n: "02", title: "We reply by email", text: "With follow-up questions, or a suggested time to talk. [Reply time to confirm before launch.]" },
    { n: "03", title: "Discovery call", text: "If it's a fit, a short call about goals, constraints and options. NDA available first." },
    { n: "04", title: "Written proposal", text: "Scope, approach, timeline and a clear price. You decide, with no pressure." },
  ] satisfies AfterStep[],
};

export const contactFaq = {
  eyebrow: "FAQs",
  title: "Before you",
  titleAccent: "get in touch.",
  items: [
    { q: "Do I need a detailed brief?", a: "No. A rough idea is enough. We'll ask the right questions afterwards." },
    { q: "Is it free to get in touch?", a: "Yes. Sending an inquiry and the first conversation don't commit you to anything. Paid work only starts after you've agreed to a written proposal." },
    { q: "Will you sign an NDA?", a: "Yes, before you share confidential details. Please don't include them in this form." },
    { q: "Why do you ask about budget?", a: "It helps us suggest a sensible starting point, such as a discovery sprint or a full build. It's optional and isn't a quote or a commitment." },
    { q: "I'm an agency. Is this the right form?", a: "Yes. Choose \"Agency partner\" in the first step and the questions adapt. You can also email [partners@rivoratech.example]." },
    { q: "What happens to my information?", a: "It's used only to respond to your inquiry, and stored securely. [Link to privacy policy.]" },
  ],
};
