/**
 * Copy for /services/custom-software. Sections render whatever is in here,
 * so adding a module, layer or FAQ is a data change, not a component
 * change. Replace the [BRACKETED] placeholders with real client work
 * before launch.
 */
import type { Crumb } from "@/components/ui/breadcrumb";
import type { SectionIntro } from "./home";

export const customSoftwareHero = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Custom Software" },
  ] satisfies Crumb[],
  eyebrow: "Custom Software Development",
  title: "Software shaped around",
  titleAccent: "how your business works.",
  description:
    "Portals, dashboards and internal tools that fit your process, not the other way around. We build the system once your spreadsheets and off-the-shelf software can't keep up.",
  primaryCta: { label: "Plan Your Platform", href: "#builder" },
  secondaryCta: { label: "Explore Our Work", href: "#work" },
  agencyNote: "An agency? White-label development for custom builds.",
  visual: {
    url: "app.brightlineops.com",
    brand: "Brightline Ops",
    tagline: "Internal operations platform",
    headline: "Every job, one dashboard.",
    cta: "New work order",
    stat: { name: "Open jobs", value: "[XX]" },
    steps: ["Dashboard", "Scheduling", "Invoicing", "Reports"],
  },
};

export type Problem = { quote: string; cause: string; fix: string };

export const challenges = {
  intro: {
    eyebrow: "Common growing pains",
    title: "When your business outgrows its tools.",
    description: "These are the problems teams describe most. Each one usually points to a specific fix.",
  } satisfies SectionIntro,
  items: [
    {
      quote: "We run the business on spreadsheets.",
      cause: "A process that grew past what a spreadsheet can track safely or quickly.",
      fix: "A proper database and interface, built around how your team actually works.",
    },
    {
      quote: "Our tools don't talk to each other.",
      cause: "Separate systems for scheduling, billing and records, with data copied by hand.",
      fix: "One platform, or integrations that keep every system in sync automatically.",
    },
    {
      quote: "Our off-the-shelf software almost fits.",
      cause: "A generic tool built for everyone, bent into shape for a process it wasn't designed for.",
      fix: "Software built around your actual workflow, not a workaround for someone else's.",
    },
    {
      quote: "Nobody has visibility into what's happening.",
      cause: "Information scattered across inboxes, spreadsheets and people's heads.",
      fix: "A single dashboard that shows the real-time state of the work.",
    },
  ] satisfies Problem[],
};

export type Solution = { title: string; text: string };

export const solutions = {
  intro: {
    eyebrow: "What we build",
    title: "What we build.",
    description: "Six kinds of systems cover most custom software work. Yours may combine a few of these.",
  } satisfies SectionIntro,
  items: [
    { title: "Internal tools & dashboards", text: "Give your team one place to see and manage the work, instead of five." },
    { title: "Customer & partner portals", text: "Let customers, vendors or partners self-serve: orders, documents, status, support." },
    { title: "Workflow & operations software", text: "Model your actual process, with approvals, handoffs and statuses built in." },
    { title: "Booking & scheduling systems", text: "Manage appointments, crews, equipment or rooms without double-booking." },
    { title: "Data & reporting platforms", text: "Pull data from your systems into dashboards your team can actually read." },
    { title: "API & systems integration", text: "Connect the software you already use, so data moves without manual re-entry." },
  ] satisfies Solution[],
  crossSellNote:
    "Building an online store or a customer-facing app instead? See E-commerce Development or Mobile App Development.",
};

export type Module = { key: string; label: string; blurb: string };

export const builder = {
  intro: {
    eyebrow: "Build your platform",
    title: "Build your platform, one module at a time.",
    description: "Toggle the pieces your business needs. There's no wrong combination, and no commitment yet.",
  } satisfies SectionIntro,
  modules: [
    { key: "dashboard", label: "Dashboard & reporting", blurb: "One screen showing the real-time state of the work." },
    { key: "accounts", label: "User accounts & permissions", blurb: "Logins and role-based access for your team and anyone outside it." },
    { key: "scheduling", label: "Scheduling & booking", blurb: "Appointments, crews, equipment or rooms, without double-booking." },
    { key: "billing", label: "Billing & invoicing", blurb: "Generate, send and track invoices tied to the work itself." },
    { key: "inventory", label: "Inventory & orders", blurb: "Track stock, materials or orders as they move through the business." },
    { key: "messaging", label: "Messaging & notifications", blurb: "Automatic updates by email, SMS or in-app, to the right people." },
    { key: "documents", label: "Document management", blurb: "Store, version and share contracts, files and records securely." },
    { key: "integrations", label: "Third-party integrations", blurb: "Connect accounting, CRM or industry software you already run on." },
  ] satisfies Module[],
  summaryTitle: "Your platform so far",
  emptyState: "Toggle a module to start building.",
  countNote: (n: number) => `${n} module${n === 1 ? "" : "s"} selected`,
  averageNote: "Most custom builds combine three to six modules.",
  cta: { label: "Discuss This Platform", href: "/#audit" },
  resetLabel: "Clear selections",
};

export type Layer = { name: string; what: string; why: string };

export const architecture = {
  intro: {
    eyebrow: "How it's built",
    title: "Built in layers, so it can grow without starting over.",
    description: "Each layer has one job. That separation is what lets us change one part later without rebuilding the rest.",
  } satisfies SectionIntro,
  layers: [
    {
      name: "Interface layer",
      what: "The web or mobile screens your team and customers actually use.",
      why: "Keeping it separate means we can redesign screens or add a mobile app without touching your data or logic.",
    },
    {
      name: "Application layer",
      what: "The business logic: your rules, workflows, approvals and calculations.",
      why: "This is where your process lives in code, so the system behaves the way your business actually runs.",
    },
    {
      name: "Integration layer",
      what: "Connections to the other software and services you already use.",
      why: "New integrations plug in here without rewriting the application or interface around them.",
    },
    {
      name: "Data layer",
      what: "Structured, reliable storage for every record the system holds.",
      why: "Clean data modelling now is what keeps reporting accurate as the system grows.",
    },
    {
      name: "Infrastructure layer",
      what: "Hosting, backups, monitoring and security underneath everything else.",
      why: "A solid foundation here is what keeps the system available and your data safe.",
    },
  ] satisfies Layer[],
};

export type CompareColumn = {
  name: string;
  fit: string;
  cost: string;
  flexibility: string;
  ownership: string;
  bestFor: string;
};

export const compare = {
  intro: {
    eyebrow: "Is custom right for you?",
    title: "Custom isn't always the answer. Here's how to decide.",
    description: "Off-the-shelf and low-code tools are the right call more often than agencies like to admit.",
  } satisfies SectionIntro,
  rows: [
    { label: "Fit to your process" as const, key: "fit" as const },
    { label: "Ongoing cost" as const, key: "cost" as const },
    { label: "Flexibility" as const, key: "flexibility" as const },
    { label: "Ownership" as const, key: "ownership" as const },
    { label: "We'd recommend it when…" as const, key: "bestFor" as const },
  ],
  columns: [
    {
      name: "Off-the-shelf software",
      fit: "You adapt your process to the tool",
      cost: "Predictable subscription",
      flexibility: "Limited to what the vendor supports",
      ownership: "You rent access, not the software",
      bestFor: "Your process is fairly standard and the tool already fits it.",
    },
    {
      name: "Low-code / no-code",
      fit: "Good fit for simpler, well-defined workflows",
      cost: "Subscription plus build time",
      flexibility: "Moderate, within the platform's limits",
      ownership: "Partial, the platform still sits underneath",
      bestFor: "You need something fast and the logic is fairly simple.",
    },
    {
      name: "Custom software",
      fit: "Built around your exact process",
      cost: "Higher upfront, lower over time as needs grow",
      flexibility: "Unlimited",
      ownership: "You own the code and the data outright",
      bestFor: "Your process, scale or integrations genuinely don't fit any existing tool.",
    },
  ] satisfies CompareColumn[],
  note: "We'll tell you honestly if a $[XX]/month tool solves your problem. We only recommend a custom build when it earns its cost.",
};

export const industries = {
  intro: {
    eyebrow: "Who we build for",
    title: "Practical systems for real operations.",
    description: "Each industry has its own workflow quirks. We build around yours, not a generic template.",
  } satisfies SectionIntro,
  items: [
    { name: "Field service & trades", desc: "Scheduling, dispatch, job costing and crew tracking" },
    { name: "Healthcare & clinics", desc: "Intake, scheduling, records and patient communication" },
    { name: "Logistics & distribution", desc: "Order tracking, routing and warehouse visibility" },
    { name: "Professional services", desc: "Client portals, time tracking and project billing" },
    { name: "Property & real estate", desc: "Listings, maintenance requests and tenant portals" },
    { name: "Manufacturing", desc: "Production tracking, inventory and quality records" },
    { name: "Nonprofits & associations", desc: "Member management, donations and event tools" },
    { name: "Education & training", desc: "Enrollment, scheduling and progress tracking" },
  ],
};

export type TechCategory = { name: string; items: string[] };

export const engineering = {
  intro: {
    eyebrow: "Technology",
    title: "Modern, well-supported technology you won't be locked into.",
    description: "[Confirm the exact stack you offer.] We build on widely used, well-documented technology, so you're never dependent on one developer.",
  } satisfies SectionIntro,
  categories: [
    { name: "Frontend", items: ["React / Next.js", "TypeScript", "Responsive, accessible UI"] },
    { name: "Backend", items: ["Node.js", "REST / GraphQL APIs", "Background jobs & queues"] },
    { name: "Data", items: ["PostgreSQL", "Structured data modelling", "Backups & migrations"] },
    { name: "Infrastructure", items: ["Cloud hosting", "CI/CD pipelines", "Monitoring & alerting"] },
  ] satisfies TechCategory[],
  everyBuildLabel: "Every build includes:",
  everyBuild: ["Source code you own", "Documentation", "Staging environment", "Deployment pipeline"],
};

export const quality = {
  intro: {
    eyebrow: "Quality & review",
    title: "Every change is checked before it reaches your team.",
    description: "Business software has to be right. Every change goes through the same checks before it ships.",
  } satisfies SectionIntro,
  checklistLabel: "Release checklist",
  checklistNote: "Illustrative",
  items: [
    "Code review by a second developer",
    "Automated tests for critical workflows",
    "Staging environment sign-off before release",
    "Data migrations tested before running on real data",
    "Access and permissions verified for each role",
    "Monitoring and backups confirmed after launch",
  ],
};

export type SoftwareProject = { tag: string; meta: string; title: string; text: string };

export const work = {
  intro: {
    eyebrow: "Selected software projects",
    title: "Software we've built and are building.",
  } satisfies SectionIntro,
  viewAllCta: { label: "View All Work", href: "/" },
  featured: {
    tag: "Concept",
    meta: "Internal tool · Operations",
    title: "Brightline Ops",
    text: "A fictional field-service dashboard showing scheduling, job tracking and invoicing in one place. Concept project, no client results.",
  },
  projects: [
    {
      tag: "Client project",
      meta: "[Status: confirm]",
      title: "[Client or \"under NDA\"] portal",
      text: "[What it manages (orders, products, fulfilment), your contribution and current status.]",
    },
    {
      tag: "Client project",
      meta: "[Status: in development]",
      title: "[Client or \"under NDA\"] operations platform",
      text: "[List only features that are built today, and mark the rest as planned.]",
    },
    {
      tag: "Add real project",
      meta: "",
      title: "[Client or project name]",
      text: "Real screenshot, your role, implemented features and whether it is completed or a prototype.",
    },
  ] satisfies SoftwareProject[],
};

export const process = {
  intro: {
    eyebrow: "How we build it",
    title: "Working software early, and often.",
    description: "You see something real within weeks, not at the end of a long build.",
  } satisfies SectionIntro,
  steps: [
    { title: "Discover", text: "Your workflow, data, users and what the current tools get wrong." },
    { title: "Map the process", text: "Diagram how work actually moves, so the system matches reality." },
    { title: "Design", text: "Screens for each role, reviewed with the people who'll use them daily." },
    { title: "Build in slices", text: "Working features shipped in order of value, not all at once at the end." },
    { title: "Test with real users", text: "Your team tries each release and tells us what's missing." },
    { title: "Launch & migrate data", text: "Careful go-live, with existing records imported and checked." },
    { title: "Support & extend", text: "Ongoing fixes, monitoring and new modules as the business grows." },
  ],
};

export type PlannerOption = { value: string; label: string };
export type PlannerQuestion = {
  key: "type" | "audience" | "users" | "current" | "modules";
  label: string;
  hint?: string;
  multi?: boolean;
  options: PlannerOption[];
};

export const planner = {
  intro: {
    eyebrow: "Plan your project",
    title: "Tell us about your project.",
    description: "A few quick choices, no personal details. We'll carry them to the contact form.",
  } satisfies SectionIntro,
  questions: [
    {
      key: "type",
      label: "What kind of project?",
      options: [
        { value: "internal", label: "Internal tool" },
        { value: "portal", label: "Customer or partner portal" },
        { value: "workflow", label: "Operations platform" },
        { value: "booking", label: "Booking / scheduling system" },
        { value: "integration", label: "Systems integration" },
      ],
    },
    {
      key: "audience",
      label: "Who will use it?",
      options: [
        { value: "team", label: "Just our team" },
        { value: "customers", label: "Our team + customers" },
        { value: "partners", label: "Our team + partners / vendors" },
        { value: "public", label: "Public users" },
      ],
    },
    {
      key: "users",
      label: "Roughly how many users?",
      options: [
        { value: "under10", label: "Under 10" },
        { value: "10-50", label: "10–50" },
        { value: "50-250", label: "50–250" },
        { value: "250+", label: "250+" },
      ],
    },
    {
      key: "current",
      label: "What are you using today?",
      hint: "(choose any)",
      multi: true,
      options: [
        { value: "spreadsheets", label: "Spreadsheets" },
        { value: "email", label: "Email / chat threads" },
        { value: "outgrown", label: "An off-the-shelf tool we've outgrown" },
        { value: "paper", label: "Paper / manual process" },
        { value: "disconnected", label: "Multiple disconnected systems" },
      ],
    },
    {
      key: "modules",
      label: "Which pieces do you need?",
      hint: "(choose any)",
      multi: true,
      options: [
        { value: "dashboard", label: "Dashboard & reporting" },
        { value: "accounts", label: "User accounts & permissions" },
        { value: "scheduling", label: "Scheduling & booking" },
        { value: "billing", label: "Billing & invoicing" },
        { value: "inventory", label: "Inventory & orders" },
        { value: "messaging", label: "Messaging & notifications" },
        { value: "documents", label: "Document management" },
        { value: "integrations", label: "Third-party integrations" },
      ],
    },
  ] satisfies PlannerQuestion[],
  briefTitle: "Your project brief",
  briefLabels: {
    type: "Project",
    audience: "Audience",
    users: "Users",
    current: "Current tools",
    modules: "Modules",
  },
  advice: {
    externalAudience:
      "Since people outside your team will use this, we'll plan permissions and access levels carefully from day one.",
    disconnected:
      "Connecting your existing systems will likely be part of the build. We'll scope the integrations honestly in the proposal.",
  },
  cta: { label: "Discuss This Project", href: "/#audit" },
  resetLabel: "Clear selections",
};

export const customSoftwareFaq = {
  eyebrow: "FAQs",
  title: "Custom software questions,",
  titleAccent: "answered.",
  cta: { label: "Plan your project", href: "#planner" },
  items: [
    {
      q: "How much does custom software cost?",
      a: "It depends on scope, modules and integrations. After a short conversation, you'll get a written proposal with a clear price.",
    },
    {
      q: "How long does a build take?",
      a: "It depends on scope. Your proposal includes a timeline with milestones, and you'll see working features well before the end.",
    },
    {
      q: "Do we own the code?",
      a: "Yes. You own the source code, the data and the infrastructure it runs on, outright.",
    },
    {
      q: "What if a cheaper off-the-shelf tool would work?",
      a: "We'll tell you. We only recommend a custom build when your process, scale or integrations genuinely don't fit an existing tool.",
    },
    {
      q: "Who maintains the system after launch?",
      a: "We offer ongoing support and extension, or hand off cleanly with documentation if you'd rather bring it in-house.",
    },
    {
      q: "How do you handle security and permissions?",
      a: "Role-based access, secure authentication and data protection are planned in from the architecture stage, not added afterward.",
    },
    {
      q: "Can you integrate with the software we already use?",
      a: "Usually, yes, through existing APIs or custom integrations, so data moves automatically instead of by hand.",
    },
    {
      q: "Do you work with agencies on custom builds?",
      a: "Yes, as white-label or specialist development support for internal tools, portals and platforms.",
    },
  ],
};

export const start = {
  title: "Let's build the system",
  titleAccent: "your business runs on.",
  description:
    "Spreadsheets, disconnected tools or software you've outgrown: tell us where you are, and we'll reply with questions and a clear proposal.",
  primaryCta: { label: "Discuss Your Project", href: "#planner" },
  secondaryCta: { label: "Explore Our Work", href: "#work" },
  agencyNote: "An agency? Discuss white-label development support.",
};
