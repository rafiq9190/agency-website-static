/**
 * Copy for /services/mvp. Sections render whatever is in here, so adding a
 * question, feature or FAQ is a data change, not a component change.
 * Replace the [BRACKETED] placeholders with real details before launch.
 */
import type { Crumb } from "@/components/ui/breadcrumb";
import type { SectionIntro } from "./home";

export const mvpHero = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "MVP Development" },
  ] satisfies Crumb[],
  eyebrow: "MVP Development",
  title: "Build the version",
  titleAccent: "that proves your idea.",
  description:
    "We help founders and businesses turn ideas into focused, well-built first products: the smallest version that real users can use, pay for and learn from, on a foundation that can grow.",
  primaryCta: { label: "Discuss Your Product Idea", href: "#planner" },
  secondaryCta: { label: "Explore Our Process", href: "#process" },
  agencyNote: "An agency? Build MVPs for your startup clients →",
  visual: {
    backlogLabel: "Idea backlog",
    backlog: [
      { text: "Create a schedule", keep: true },
      { text: "AI suggestions", keep: false },
      { text: "Invite your team", keep: true },
      { text: "Payroll export", keep: false },
      { text: "Mobile app", keep: false },
      { text: "Shift reminders", keep: true },
      { text: "Custom reports", keep: false },
      { text: "Integrations", keep: false },
    ],
    product: {
      name: "ShiftDesk",
      tag: "v1 · fictional",
      modules: ["Schedule", "Team", "Reminders"],
      usersNote: "First users testing",
    },
    roadmapLabel: "Later, if users ask",
    roadmap: ["AI suggestions", "Payroll export", "Mobile app", "Custom reports"],
    steps: ["Idea", "Prioritize", "Build v1", "Learn"],
    tag: "Illustrative · fictional product",
  },
};

export type Problem = { quote: string; whatHappens: string; whatWeDo: string };

export const challenges = {
  intro: {
    eyebrow: "Founder challenges",
    title: "Most products don't fail because of code.",
    description: "They fail because they took too long, tried to do too much, or solved a problem nobody was paying to fix.",
  } satisfies SectionIntro,
  items: [
    {
      quote: "Version one has forty features.",
      whatHappens: "Months pass before anyone uses it, and most features go unused.",
      whatWeDo: "Find the one job users need done, and build that really well first.",
    },
    {
      quote: "We built it, but nobody came.",
      whatHappens: "The idea was never tested with real users before building.",
      whatWeDo: "Validate the riskiest assumption first, often before writing code.",
    },
    {
      quote: "Our cheap MVP has to be rebuilt.",
      whatHappens: "Shortcuts in the foundation make every new feature slower.",
      whatWeDo: "A small scope on a clean, maintainable architecture.",
    },
    {
      quote: "I'm not technical. Who do I trust?",
      whatHappens: "Founders can't see progress or judge decisions.",
      whatWeDo: "Plain-language decisions, demos every sprint and full access to your code.",
    },
  ] satisfies Problem[],
};

export const what = {
  intro: {
    eyebrow: "What is an MVP?",
    title: "Small in scope. Not small in quality.",
    description:
      "A Minimum Viable Product is the smallest complete version of your product that solves one real problem well enough for people to use it, and ideally pay for it.",
  } satisfies SectionIntro,
  extra: "It isn't a half-finished app. It's a thin but complete slice: a real interface, real logic, real data and proper quality, just focused on fewer things.",
  columns: [
    { label: "Full product", layers: ["Interface", "Logic", "Data", "Quality"], state: "full" as const, note: undefined },
    { label: "MVP", layers: ["Interface", "Logic", "Data", "Quality"], state: "mvp" as const, note: "Thin, but complete" },
    { label: "Not an MVP", layers: ["Interface"], state: "bad" as const, note: "Wide, but hollow" },
  ],
};

export type ServiceSpec = { number: string; title: string; summary: string; body: string; gets: string; linkLabel?: string; linkHref?: string };

export const servicesMvp = {
  intro: {
    eyebrow: "MVP development services",
    title: "From first conversation to first customers.",
  } satisfies SectionIntro,
  items: [
    {
      number: "01",
      title: "Product discovery",
      summary: "Understand the problem before building the solution.",
      body: "Users, problems, alternatives and the riskiest assumptions, turned into a clear product brief.",
      gets: "Product brief · User journeys · Risk list",
    },
    {
      number: "02",
      title: "MVP strategy and scoping",
      summary: "Decide what goes into version one, and what waits.",
      body: "Feature prioritization, success measures and a fixed scope for the first release, plus a roadmap for what comes next.",
      gets: "V1 scope · Roadmap · Success measures",
    },
    {
      number: "03",
      title: "Product design and prototyping",
      summary: "Test the experience before writing code.",
      body: "Wireframes, UI design and clickable prototypes you can put in front of users and investors.",
      gets: "Prototype · Design system · Test findings",
    },
    {
      number: "04",
      title: "Full-stack MVP development",
      summary: "A real, working product.",
      body: "Web app, backend, database, accounts, payments and admin, built on Next.js and a maintainable architecture.",
      gets: "Live product · Admin · Documentation",
      linkLabel: "Mobile App Development",
      linkHref: "/services/mobile-apps",
    },
    {
      number: "05",
      title: "AI-powered MVP development",
      summary: "Products with AI at their core.",
      body: "Assistants, document tools and AI workflows, with cost controls, quality checks and human fallbacks.",
      gets: "AI features · Usage limits · Evaluation",
      linkLabel: "AI & Automation",
      linkHref: "/services/ai-automation",
    },
    {
      number: "06",
      title: "Post-launch product evolution",
      summary: "Learn, improve and grow after launch.",
      body: "Analytics, user feedback and an ongoing roadmap. When the product proves itself, it grows into a full platform.",
      gets: "Analytics · Iterations · Scaling plan",
      linkLabel: "Custom Software",
      linkHref: "/services/custom-software",
    },
  ] satisfies ServiceSpec[],
};

export type ScopeStatus = "v1" | "next" | "later";
export type ScopeFeature = { key: string; name: string; core?: boolean; status: ScopeStatus };
export type ScopeCategory = { key: string; name: string; brief: string; features: ScopeFeature[] };

export const scope = {
  intro: {
    eyebrow: "MVP Scope Lab",
    title: "Decide what goes into version one.",
    description: "Pick a product type, then move each feature into Version 1, Next or Later. Watch the first release take shape, and the roadmap fill up.",
  } satisfies SectionIntro,
  categories: [
    {
      key: "saas",
      name: "SaaS platform",
      brief: "A scheduling tool for small teams.",
      features: [
        { key: "schedule", name: "Create a schedule", core: true, status: "v1" },
        { key: "invite", name: "Invite your team", core: true, status: "v1" },
        { key: "reminders", name: "Shift reminders", status: "v1" },
        { key: "swaps", name: "Shift swaps", status: "next" },
        { key: "billing", name: "Subscription billing", status: "next" },
        { key: "ai", name: "AI suggestions", status: "later" },
        { key: "payroll", name: "Payroll export", status: "later" },
        { key: "mobile", name: "Mobile app", status: "later" },
        { key: "reports", name: "Custom reports", status: "later" },
        { key: "integrations", name: "Integrations", status: "later" },
      ],
    },
    {
      key: "booking",
      name: "Booking platform",
      brief: "A booking tool for an independent service business.",
      features: [
        { key: "browse", name: "Browse availability", core: true, status: "v1" },
        { key: "book", name: "Book an appointment", core: true, status: "v1" },
        { key: "confirm", name: "Email confirmation", status: "v1" },
        { key: "payment", name: "Online payment", status: "next" },
        { key: "calendar", name: "Calendar sync", status: "next" },
        { key: "reviews", name: "Reviews and ratings", status: "later" },
        { key: "loyalty", name: "Loyalty rewards", status: "later" },
        { key: "multiloc", name: "Multiple locations", status: "later" },
      ],
    },
    {
      key: "marketplace",
      name: "Marketplace",
      brief: "A two-sided marketplace, starting with one side.",
      features: [
        { key: "listings", name: "Seller listings", core: true, status: "v1" },
        { key: "search", name: "Buyer search and browse", core: true, status: "v1" },
        { key: "matching", name: "Manual order matching", status: "v1" },
        { key: "messaging", name: "Buyer-seller messaging", status: "next" },
        { key: "escrow", name: "Payments and escrow", status: "next" },
        { key: "ratings", name: "Ratings and reviews", status: "later" },
        { key: "analytics", name: "Seller analytics", status: "later" },
        { key: "disputes", name: "Dispute resolution", status: "later" },
      ],
    },
    {
      key: "ai",
      name: "AI application",
      brief: "One AI task, done reliably, with a human check.",
      features: [
        { key: "core-task", name: "Core AI task execution", core: true, status: "v1" },
        { key: "review", name: "Human review queue", core: true, status: "v1" },
        { key: "limits", name: "Usage limits", status: "v1" },
        { key: "history", name: "Result history", status: "next" },
        { key: "sharing", name: "Team sharing", status: "next" },
        { key: "training", name: "Custom AI training", status: "later" },
        { key: "advanced", name: "Advanced analytics", status: "later" },
        { key: "api", name: "API access", status: "later" },
      ],
    },
  ] satisfies ScopeCategory[],
  v1Label: "Version 1 · initial release",
  countLabel: (n: number) => `${n} in scope`,
  warnThreshold: 6,
  warnText: (n: number) => `Version one has ${n} features in scope. Most first releases work best with three to five, so people can learn it in minutes.`,
  disclaimer: "Illustrative · fictional products. Products and features are examples for planning, not quotes or commitments.",
  disc: "Feature count is not an estimate of cost, timeline or readiness. One feature can be a day of work or several weeks.",
  nextLabel: "Next",
  nextHint: "after first feedback",
  laterLabel: "Later",
  laterHint: "if users ask for it",
  emptyNext: "Nothing planned",
  emptyLater: "Nothing planned",
  resetLabel: "Reset to our suggested scope",
  cta: { label: "Discuss this scope with us", href: "#planner" },
};

export const types = {
  intro: {
    eyebrow: "Types of MVP",
    title: "Different products, different first versions.",
  } satisfies SectionIntro,
  items: [
    { title: "SaaS platforms", text: "Accounts, one core workflow and simple billing." },
    { title: "Booking platforms", text: "Availability, booking and confirmations, before loyalty and extras." },
    { title: "Marketplaces", text: "One side of the market first, often with manual matching behind the scenes." },
    { title: "AI applications", text: "One AI task done reliably, with clear limits and human review." },
    { title: "Mobile-first products", text: "Cross-platform apps or PWAs.", linkLabel: "Mobile App Development", linkHref: "/services/mobile-apps" },
    { title: "Internal tools turned products", text: "A tool you built for yourself, made ready for other businesses." },
  ],
};

export const compare = {
  intro: {
    eyebrow: "Prototype vs MVP vs full product",
    title: "Build only as much as the question needs.",
  } satisfies SectionIntro,
  columns: [
    { name: "Prototype", answers: "Do people understand and want it?", what: "Clickable designs, no real data", realUsers: "Test sessions", effort: "Lowest", chooseWhen: "The idea is untested" },
    { name: "MVP", isUs: true, answers: "Will people use it, and pay?", what: "Working product, focused scope", realUsers: "Early customers", effort: "Moderate", chooseWhen: "Demand looks real, now prove it" },
    { name: "Full product", answers: "How do we grow and scale?", what: "Complete platform", realUsers: "All customers", effort: "Highest", chooseWhen: "The product is proven" },
  ],
  rows: [
    { key: "answers" as const, label: "Answers" },
    { key: "what" as const, label: "What it is" },
    { key: "realUsers" as const, label: "Real users" },
    { key: "effort" as const, label: "Relative effort" },
    { key: "chooseWhen" as const, label: "Choose when" },
  ],
  honest: "We'll tell you if you don't need an MVP yet. If a prototype, landing page or a few customer interviews can answer your question, that's what we'll recommend first.",
};

export const validation = {
  intro: {
    eyebrow: "Validation strategy",
    title: "Test the riskiest assumption first, as cheaply as possible.",
  } satisfies SectionIntro,
  ladder: [
    { number: "01", title: "Customer interviews", text: "Is the problem real and painful?" },
    { number: "02", title: "Landing page test", text: "Will people sign up or join a waitlist?" },
    { number: "03", title: "Clickable prototype", text: "Do they understand how it works?" },
    { number: "04", title: "Manual pilot", text: "Will they use it, if we deliver it by hand?" },
    { number: "05", title: "MVP", text: "Will they use the product and pay for it?", top: true },
  ],
  cycle: ["Assumption", "Experiment", "Measure", "Decide: build, change or stop"],
};

export const prioritize = {
  intro: {
    eyebrow: "Feature prioritization",
    title: "Value first, effort second, opinions last.",
    description: "Every feature is scored on how much it matters to users and the business, and how much effort it takes. High-value, low-effort features lead version one.",
  } satisfies SectionIntro,
  checklist: [
    { title: "Must have", text: "Without it, the product doesn't solve the core problem." },
    { title: "Should have", text: "Important, but users can manage without it at first." },
    { title: "Could have", text: "Nice to have, added when data says so." },
    { title: "Won't have (yet)", text: "Written down and parked, so nothing is forgotten." },
  ],
  matrix: {
    quadrants: [
      { label: "Do first", items: ["Create shifts", "Invite team", "Reminders"] },
      { label: "Plan carefully", items: ["Billing", "Shift swaps"] },
      { label: "Quick wins later", items: ["Export to CSV"] },
      { label: "Park", items: ["AI suggestions", "Custom reports"] },
    ],
    tag: "Fictional example",
  },
};

export const architecture = {
  intro: {
    eyebrow: "Scalable, maintainable architecture",
    title: "A small product on a foundation that can grow.",
    description: "We avoid over-engineering version one, and we avoid shortcuts that force a rebuild later.",
  } satisfies SectionIntro,
  stages: [
    { label: "Version 1", items: ["Web app", "API & modules", "Database"], text: "One well-organized app. Fast to build, easy to change." },
    { label: "Growth", items: ["Web app", "Mobile app", "API & modules", "Database", "Payments · Email · Analytics"], text: "New clients and integrations on the same API." },
    { label: "Scale", items: ["Apps", "API gateway", "Core · Billing · AI jobs", "Data & queues"], text: "Heavy parts become separate services, only when needed." },
  ],
};

export const business = {
  intro: {
    eyebrow: "Business model considerations",
    title: "The product has to work as a business, too.",
    description: "We're not business advisers, but these questions shape what we build, so we ask them early.",
  } satisfies SectionIntro,
  items: [
    { title: "How will it make money?", text: "Subscriptions, commissions, usage or one-off fees each need different features." },
    { title: "Who pays, and who uses?", text: "The buyer and the user are not always the same person." },
    { title: "What does each customer cost?", text: "Hosting, AI usage and payment fees, so pricing makes sense." },
    { title: "How do people get started?", text: "Sign-up, onboarding and the first moment of value." },
    { title: "What rules apply?", text: "Data privacy, payments and industry requirements, checked early." },
    { title: "What's the success measure?", text: "One or two numbers that show whether version one works." },
  ],
};

export const engineering = {
  intro: {
    eyebrow: "Engineering and technology",
    title: "Modern tools that keep your options open.",
  } satisfies SectionIntro,
  columns: [
    { label: "Product", items: ["Next.js and React", "TypeScript", "React Native / PWA for mobile", "Design systems"] },
    { label: "Platform", items: ["Node.js APIs", "PostgreSQL", "Auth, roles and teams", "Payments and subscriptions"] },
    { label: "AI & delivery", items: ["LLM integrations with usage limits", "Automated testing", "Staging and production environments", "Analytics and error tracking"] },
  ],
  note: "[Confirm the exact stack and hosting you offer.]",
};

export const process = {
  intro: {
    eyebrow: "MVP development process",
    title: "From idea to learning, in clear stages.",
  } satisfies SectionIntro,
  steps: [
    { title: "Discover", text: "Problem, users and the riskiest assumptions." },
    { title: "Validate", text: "The cheapest test that answers the big question." },
    { title: "Scope", text: "Version 1 agreed in writing, the rest on the roadmap." },
    { title: "Design", text: "Prototype tested with real users." },
    { title: "Build", text: "Sprints with a working demo every time." },
    { title: "Launch", text: "To first users, with analytics in place." },
    { title: "Learn & evolve", text: "Feedback decides what comes next." },
  ],
};

export const method = {
  intro: {
    eyebrow: "Structured methodology",
    title: "You always know what's done, what's next, and why.",
  } satisfies SectionIntro,
  cycle: ["Plan", "Build", "Demo", "Feedback"],
  cycleLabel: "2-week sprint",
  board: [
    { column: "To do", items: ["Shift swap request", "Email reminders"] },
    { column: "In progress", items: ["Team invites"] },
    { column: "Done", items: ["Create shifts", "Sign up"] },
  ],
  boardTag: "Illustrative sprint · fictional product",
  checklist: [
    { title: "Short sprints", text: "Two-week cycles with clear goals." },
    { title: "A demo every sprint", text: "See working software, not status reports." },
    { title: "A shared backlog", text: "Every feature and decision visible to you." },
    { title: "A test environment", text: "Try new features before your users do." },
    { title: "Written decisions", text: "Why we chose each approach, in plain language." },
  ],
};

export type EngagementModel = { number: string; title: string; text: string; bestFor: string; highlight?: boolean; linkLabel?: string; linkHref?: string };

export const models = {
  intro: {
    eyebrow: "Engagement models",
    title: "Start where you are.",
  } satisfies SectionIntro,
  items: [
    { number: "01", title: "Discovery sprint", text: "Problem, users, scope and a clickable prototype, before committing to a build.", bestFor: "Best for: early ideas" },
    { number: "02", title: "MVP build", text: "Fixed scope for version one, built and launched with you.", bestFor: "Best for: a validated idea", highlight: true },
    { number: "03", title: "Product team", text: "Ongoing development after launch, sprint by sprint.", bestFor: "Best for: products with users" },
    { number: "04", title: "Agency partner", text: "MVPs for your startup clients, white-label.", bestFor: "Best for: agencies", linkLabel: "Agency Partnerships", linkHref: "/agency-partnerships" },
  ] satisfies EngagementModel[],
};

export type MvpProject = { status: string; title: string; text: string };

export const work = {
  intro: {
    eyebrow: "Selected products",
    title: "Real product decisions, clearly labeled.",
    description: "Each product shows what is built, what is in development and what is planned. No invented users, revenue or funding.",
  } satisfies SectionIntro,
  flagship: {
    status: "[Status: in development]",
    meta: "Flagship product · Home services",
    title: "Home Services Management Platform",
    text: "An operations product for on-site service businesses such as cleaning, HVAC and plumbing: booking, crew assignment, a lightweight CRM and invoicing.",
    decisionsLabel: "Product decisions in version one",
    decisions: [
      { title: "On-site only", text: "No physical locations. Jobs are matched to the customer's address." },
      { title: "Employees first", text: "The vendor network and crew app moved to version two." },
      { title: "No app for crews in v1", text: "Job status is updated through a secure link in the assignment email." },
      { title: "Native CRM and invoicing", text: "Customers don't need extra subscriptions. Only payments and SMS use external providers." },
      { title: "A human always confirms", text: "Matching suggests, the office decides." },
    ],
    roadmap: {
      v1: ["Instant & quote booking", "Crew assignment", "Lightweight CRM", "Invoices & deposits"],
      v2: ["Vendor network", "Crew mobile app", "Customer app"],
    },
    footnote: "[Confirm these decisions, which features are built today, and that you're happy to publish them.]",
  },
  items: [
    { status: "[Status: confirm]", title: "Real-time meeting platform", text: "[Key product decisions, implemented features and status.]" },
    { status: "[Status: confirm]", title: "Custom commerce platform", text: "[Scope, what was built first and why, and status.]" },
    { status: "[Status: confirm]", title: "SEO management product", text: "[Concept, prototype or in development? Core features.]" },
  ] satisfies MvpProject[],
  footnote: "No invented users, revenue or funding figures are shown until verified.",
};

export const ownership = {
  intro: {
    eyebrow: "Ownership, transparency and collaboration",
    title: "Your idea, your code, your product.",
  } satisfies SectionIntro,
  items: [
    { title: "You own everything", text: "Code, designs, data and accounts belong to you." },
    { title: "NDA on request", text: "Before you share anything sensitive." },
    { title: "Repository access from day one", text: "Watch the product being built, commit by commit." },
    { title: "Weekly updates", text: "Progress, decisions and risks in plain language." },
    { title: "No lock-in", text: "Documented, standard technology any team can continue." },
    { title: "Honest advice", text: "Including when we think you shouldn't build yet." },
  ],
};

export type PlannerOption = { value: string; label: string };
export type PlannerQuestion = { key: "stage" | "type" | "goal" | "budget"; label: string; hint?: string; options: PlannerOption[] };

export const planner = {
  intro: {
    eyebrow: "MVP project planner",
    title: "Tell us about your product idea.",
    description: "No confidential details needed. A short description is enough to start, and we're happy to sign an NDA before you share more.",
  } satisfies SectionIntro,
  questions: [
    {
      key: "stage",
      label: "Where are you now?",
      options: [
        { value: "idea", label: "Just an idea" },
        { value: "validated", label: "Validated with users" },
        { value: "prototype", label: "Have a prototype" },
        { value: "rebuild", label: "Rebuilding an existing MVP" },
      ],
    },
    {
      key: "type",
      label: "What kind of product?",
      options: [
        { value: "saas", label: "SaaS platform" },
        { value: "booking", label: "Booking platform" },
        { value: "marketplace", label: "Marketplace" },
        { value: "ai", label: "AI application" },
        { value: "mobile", label: "Mobile-first product" },
        { value: "other", label: "Something else" },
      ],
    },
    {
      key: "goal",
      label: "What's your main goal?",
      options: [
        { value: "validate", label: "Validate the idea" },
        { value: "investors", label: "Show investors something real" },
        { value: "customers", label: "Get first paying customers" },
        { value: "replace", label: "Replace a fragile prototype" },
      ],
    },
    {
      key: "budget",
      label: "Estimated budget",
      hint: "(optional)",
      options: [
        { value: "under10", label: "Under [$10k]" },
        { value: "10to25", label: "[$10k–$25k]" },
        { value: "25to50", label: "[$25k–$50k]" },
        { value: "50plus", label: "[$50k+]" },
        { value: "unsure", label: "Not sure yet" },
      ],
    },
  ] satisfies PlannerQuestion[],
  descriptionLabel: "Describe it in a sentence or two",
  descriptionPlaceholder: "For example: a booking app for independent dog groomers.",
  descriptionNote: "Please don't include confidential details here.",
  descriptionMax: 280,
  briefTitle: "Your product brief",
  briefLabels: { stage: "Stage", type: "Product", goal: "Goal", budget: "Budget", description: "Idea" },
  advice: {
    idea: "Early ideas usually start best with a short discovery sprint, not a full build.",
    rebuild: "Rebuilds go faster with an audit of what exists first, so we know what to keep.",
  },
  cta: { label: "Discuss Your Product Idea", href: "/#audit" },
  resetLabel: "Clear selections",
};

export const mvpFaq = {
  eyebrow: "FAQs",
  title: "MVP questions,",
  titleAccent: "answered.",
  cta: { label: "Plan your MVP", href: "#planner" },
  items: [
    { q: "How much does an MVP cost?", a: "It depends on the product, not the feature count. After discovery, you'll get a written proposal with a fixed scope for version one and a clear price. Sometimes the right first step is a smaller discovery sprint." },
    { q: "How long does it take?", a: "It depends on scope and validation needs. Your proposal includes milestones, and you'll see a working demo every sprint." },
    { q: "Will an MVP guarantee success or investment?", a: "No one can promise that. An MVP is the fastest honest way to learn whether people want your product, and a solid base to build on if they do." },
    { q: "Is my idea safe with you?", a: "Yes. We sign an NDA on request before you share details, and you own all the code, designs and data we create." },
    { q: "Will we have to rebuild it later?", a: "We build version one on a clean, standard architecture designed to grow, so new features extend it rather than replace it." },
    { q: "I'm not technical. Is that a problem?", a: "Not at all. We explain decisions in plain language and show working software every sprint, so you can judge progress yourself." },
    { q: "How is this different from Custom Software?", a: "MVP Development tests and launches a new product idea. Custom Software builds systems a business runs on long-term, or grows a proven product. Web Development builds websites." },
    { q: "Do you work with agencies?", a: "Yes. We build MVPs for agencies' startup clients, white-label or alongside your team." },
  ],
};

export const start = {
  title: "Let's find the smallest",
  titleAccent: "version worth building.",
  description: "Tell us about your idea in a sentence or two. We'll help you work out what to test first, what version one should do, and what can wait.",
  primaryCta: { label: "Discuss Your Product Idea", href: "#planner" },
  secondaryCta: { label: "Explore Our Process", href: "#process" },
  agencyNote: "An agency? Discuss white-label MVP development",
};
