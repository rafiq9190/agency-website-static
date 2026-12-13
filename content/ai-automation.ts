/**
 * Copy for /services/ai-automation. Sections render whatever is in here, so
 * adding a solution, scenario or FAQ is a data change, not a component
 * change. Replace the [BRACKETED] placeholders with real client work and
 * confirmed details before launch.
 */
import type { Crumb } from "@/components/ui/breadcrumb";
import type { SectionIntro } from "./home";

export const aiAutomationHero = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "AI & Automation" },
  ] satisfies Crumb[],
  eyebrow: "AI & Automation",
  title: "Less busywork. Faster responses.",
  titleAccent: "People in control.",
  description:
    "We connect your tools and automate the repetitive steps between them: capturing inquiries, sorting requests, updating systems and following up. AI is used where it adds judgement, with clear rules and human approval where it matters.",
  primaryCta: { label: "Discuss Your Automation", href: "#calculator" },
  secondaryCta: { label: "Explore AI Solutions", href: "#solutions" },
  agencyNote: "An agency? Add automation to your client projects.",
  visual: {
    message: {
      from: "[Alex Rivera], Northwind Dental (fictional)",
      time: "09:41",
      text: "We need a new site with online booking for our two locations.",
    },
    pipeline: [
      { label: "Validate", note: "Checks passed" },
      { label: "Classify", note: "AI · 0.91", ai: true },
      { label: "CRM", note: "Contact created" },
      { label: "Assign", note: "Sales · Jordan" },
      { label: "Notify", note: "Team chat" },
      { label: "Follow up", note: "Email sent" },
    ],
    outputs: [
      { tag: "CRM · Deal", title: "Website + booking", note: "Stage: New lead · Source: Website" },
      { tag: "Task", title: "Reply within 1 business hour", note: "Owner: Jordan (fictional)" },
      { tag: "#new-leads", title: "New lead: Northwind Dental", note: "Website + booking · assigned to Jordan" },
      { tag: "Email · auto-reply", title: "“Thanks Alex, we'll reply shortly.”", note: "Reminder set if no reply in 2 days" },
    ],
  },
};

export type Problem = { quote: string; cause: string; fix: string };

export const challenges = {
  intro: {
    eyebrow: "Business challenges",
    title: "Where your team's time quietly disappears.",
    description:
      "Most businesses don't need “AI” first. They need the same small tasks to stop being done by hand, every day, by the people who should be doing something else.",
  } satisfies SectionIntro,
  items: [
    {
      quote: "Slow replies",
      cause: "Inquiries wait in an inbox while the team is busy, and some go to faster competitors.",
      fix: "An automated first response and routing, so nothing waits on someone being free.",
    },
    {
      quote: "Small errors, big costs",
      cause: "Re-typed data drifts between systems: wrong prices, missed orders, duplicate contacts.",
      fix: "Systems kept in sync automatically, so the same record is entered once.",
    },
    {
      quote: "Work that doesn't scale",
      cause: "More customers means more manual steps, so growth needs more hires instead of better systems.",
      fix: "Automate the repetitive steps first, so headcount scales with judgement, not typing.",
    },
    {
      quote: "No clear picture",
      cause: "Information is split across tools, so nobody sees the full status without asking around.",
      fix: "One automation layer feeding every system, so status is visible without asking around.",
    },
  ] satisfies Problem[],
};

export type SolutionItem = {
  name: string;
  line: string;
  what: string;
  for: string;
  ex: string;
  simple: string;
};

export const solutions = {
  intro: {
    eyebrow: "What we build",
    title: "Five ways to take work off your team's plate.",
    description: "From a simple automated hand-off to custom AI. We start with the simplest option that solves the problem.",
  } satisfies SectionIntro,
  items: [
    {
      name: "AI assistants",
      line: "Answer questions and capture requests, around the clock.",
      what: "A chat or email assistant that uses your own content, such as services, policies and FAQs. It answers common questions, collects details and hands over to a person when needed.",
      for: "Busy inboxes, after-hours inquiries and repeat questions.",
      ex: "A website assistant that answers service questions and books quote requests.",
      simple: "If most questions are the same handful, a clear FAQ page and a smarter contact form may be enough.",
    },
    {
      name: "Workflow automation",
      line: "Repetitive steps run themselves, the same way every time.",
      what: "Clear rules that move work between steps automatically: when something happens, check the conditions, then take the actions.",
      for: "Hand-offs, notifications, reminders and routing.",
      ex: "Every new booking creates a job, notifies the team and sends a confirmation.",
      simple: "This usually is the simpler option, and it is often where we start.",
    },
    {
      name: "System integration",
      line: "Your tools share data, so nothing is typed twice.",
      what: "Connections between your CRM, accounting, e-commerce, calendar and other tools, so updates flow between them automatically and errors are reported.",
      for: "Duplicate data entry and records that don't match.",
      ex: "When a deal is won in the CRM, a customer and invoice are created in accounting.",
      simple: "Many tools have built-in integrations. We use those first when they do the job.",
    },
    {
      name: "AI agents",
      line: "Multi-step tasks prepared for you, with your approval.",
      what: "AI that works through a task in several steps using your tools and data, then stops for a person to review before anything important happens.",
      for: "Research, preparation and drafting that follows a pattern.",
      ex: "Preparing weekly supplier reorders from stock and sales data, ready to approve.",
      simple: "If the steps never change, a standard workflow is more predictable and cheaper to run.",
    },
    {
      name: "Custom AI development",
      line: "AI built around your documents, data and process.",
      what: "Custom features such as reading documents, searching your knowledge base or sorting requests into your own categories, built into your systems.",
      for: "Document-heavy work and specialist knowledge.",
      ex: "Reading supplier invoices and drafting entries, with uncertain fields flagged for checking.",
      simple: "If an existing tool already does this well, we'll recommend it instead of building.",
    },
  ] satisfies SolutionItem[],
};

export type SimRow = { k: string; v: string; ok?: boolean };
export type SimStep = {
  sys: string;
  title: string;
  rows: SimRow[];
  log: string;
  note: string;
  ai?: boolean;
  rule?: boolean;
  conf?: number;
};
export type Scenario = { name: string; steps: SimStep[] };

export const simulator = {
  intro: {
    eyebrow: "Workflow simulator",
    title: "Watch one request become a finished process.",
    description:
      "Pick a scenario and run it, or step through it yourself. Each step shows what happens, which system does it, and where AI is, or isn't, involved.",
  } satisfies SectionIntro,
  stepNames: ["Input", "Validate", "Classify", "Update systems", "Assign", "Notify", "Follow up"],
  confidenceNote: "Review threshold 0.80. Anything below it goes to a person instead of continuing automatically.",
  scenarios: [
    {
      name: "Lead management",
      steps: [
        {
          sys: "Website form",
          title: "A new inquiry arrives",
          rows: [
            { k: "From", v: "[Alex Rivera], Northwind Dental" },
            { k: "Message", v: "New site with online booking for two locations" },
            { k: "Received", v: "Thu 09:41" },
          ],
          log: "Inquiry received from website form",
          note: "Captured from the form you already have. Nothing changes for the visitor.",
        },
        {
          sys: "Validation",
          title: "Checked before anything else happens",
          rows: [
            { k: "Email format", v: "Valid", ok: true },
            { k: "Duplicate contact", v: "None found", ok: true },
            { k: "Spam check", v: "Passed", ok: true },
          ],
          log: "Validation passed (3 checks)",
          note: "Simple checks stop spam and duplicates reaching your team.",
        },
        {
          sys: "AI classifier",
          title: "Understood and categorised",
          rows: [
            { k: "Intent", v: "New project inquiry" },
            { k: "Service", v: "Web development + booking" },
            { k: "Urgency", v: "Normal" },
          ],
          log: "Classified: web project, 0.91",
          note: "Why: the message mentions “new site” and “online booking”.",
          ai: true,
          conf: 0.91,
        },
        {
          sys: "CRM",
          title: "Contact and deal created",
          rows: [
            { k: "Contact", v: "[Alex Rivera]", ok: true },
            { k: "Deal", v: "Website + booking", ok: true },
            { k: "Stage", v: "New lead" },
            { k: "Source", v: "Website form" },
          ],
          log: "CRM contact and deal created",
          note: "Entered once, with the full message attached to the deal.",
        },
        {
          sys: "Assignment rules",
          title: "Sent to the right person",
          rows: [
            { k: "Owner", v: "Jordan (Sales)" },
            { k: "Rule", v: "Web projects → Jordan" },
            { k: "Task", v: "Reply within 1 business hour" },
          ],
          log: "Assigned to Jordan",
          note: "Your rules decide who gets what. Change them any time.",
        },
        {
          sys: "Team chat",
          title: "The team is told",
          rows: [
            { k: "Channel", v: "#new-leads" },
            { k: "Message", v: "New lead: Northwind Dental · website + booking · Jordan" },
          ],
          log: "Posted to #new-leads",
          note: "A short summary with a link to the CRM record.",
        },
        {
          sys: "Email",
          title: "The customer hears back right away",
          rows: [
            { k: "Auto-reply", v: "Sent to Alex", ok: true },
            { k: "Reminder", v: "Nudge Jordan if no reply in 2 days" },
          ],
          log: "Auto-reply sent; reminder scheduled",
          note: "The customer gets a reply straight away, and nothing falls through the cracks.",
        },
      ],
    },
    {
      name: "Customer support",
      steps: [
        {
          sys: "Support inbox",
          title: "A customer emails support",
          rows: [
            { k: "From", v: "[Maria Chen]" },
            { k: "Message", v: "My order arrived damaged, order #[4821]" },
            { k: "Received", v: "Mon 14:05" },
          ],
          log: "Support email received",
          note: "Works with your existing support address.",
        },
        {
          sys: "Validation",
          title: "Customer and order found",
          rows: [
            { k: "Customer", v: "Found", ok: true },
            { k: "Order #[4821]", v: "Delivered Friday", ok: true },
            { k: "Return window", v: "Within policy", ok: true },
          ],
          log: "Customer and order matched",
          note: "Looked up automatically, so the agent doesn't have to search.",
        },
        {
          sys: "AI classifier",
          title: "Topic and priority detected",
          rows: [
            { k: "Topic", v: "Damaged item" },
            { k: "Sentiment", v: "Frustrated" },
            { k: "Priority", v: "High" },
          ],
          log: "Classified: damaged item, 0.88",
          note: "High priority because of the damage report and the tone of the message.",
          ai: true,
          conf: 0.88,
        },
        {
          sys: "Helpdesk",
          title: "Ticket created with a suggested reply",
          rows: [
            { k: "Ticket", v: "#[T-3307]", ok: true },
            { k: "Order linked", v: "Yes", ok: true },
            { k: "Draft reply", v: "Written by AI, waiting for review" },
          ],
          log: "Ticket created; reply drafted",
          note: "AI drafts the reply. A person reviews it before it is sent.",
        },
        {
          sys: "Assignment rules",
          title: "Sent to the priority queue",
          rows: [
            { k: "Queue", v: "Priority support" },
            { k: "Agent", v: "Sam (fictional)" },
            { k: "Target", v: "First reply within 2 hours" },
          ],
          log: "Assigned to Sam (priority)",
          note: "Urgent cases skip the general queue.",
        },
        {
          sys: "Customer email",
          title: "The customer knows it is being handled",
          rows: [
            { k: "Acknowledgement", v: "Sent", ok: true },
            { k: "Team chat", v: "Alert in #support-urgent", ok: true },
          ],
          log: "Customer acknowledged; team alerted",
          note: "An honest, immediate acknowledgement, not a promise the team can't keep.",
        },
        {
          sys: "Follow-up",
          title: "Closed properly",
          rows: [
            { k: "After resolution", v: "Satisfaction check" },
            { k: "If unsolved in 24h", v: "Escalate to team lead" },
          ],
          log: "Follow-up and escalation scheduled",
          note: "Escalation rules make sure nothing sits unanswered.",
        },
      ],
    },
    {
      name: "Order processing",
      steps: [
        {
          sys: "Online store",
          title: "A new order is placed",
          rows: [
            { k: "Order", v: "#[1042] · 3 items" },
            { k: "Customer", v: "[Priya Shah]" },
            { k: "Payment", v: "Card" },
          ],
          log: "Order #[1042] received",
          note: "Triggered the moment the order is paid.",
        },
        {
          sys: "Validation",
          title: "Ready to fulfil",
          rows: [
            { k: "Payment", v: "Captured", ok: true },
            { k: "Address", v: "Verified", ok: true },
            { k: "Stock", v: "All items available", ok: true },
          ],
          log: "Payment, address and stock checked",
          note: "Problems are flagged before anything ships.",
        },
        {
          sys: "Routing rules",
          title: "Routed by simple rules",
          rows: [
            { k: "Shipping", v: "Standard" },
            { k: "Warehouse", v: "Warehouse A" },
            { k: "Gift note", v: "None" },
          ],
          log: "Routed: standard, warehouse A",
          note: "No AI needed here. Rules are faster, cheaper and fully predictable.",
          rule: true,
        },
        {
          sys: "Inventory & accounting",
          title: "Every system updated",
          rows: [
            { k: "Inventory", v: "Stock reduced", ok: true },
            { k: "Accounting", v: "Invoice created", ok: true },
            { k: "Shipping", v: "Label requested", ok: true },
          ],
          log: "Stock, invoice and label updated",
          note: "Nothing re-typed between the store, stock and accounts.",
        },
        {
          sys: "Warehouse app",
          title: "Packing task created",
          rows: [
            { k: "Team", v: "Warehouse A" },
            { k: "Task", v: "Pick & pack #[1042]" },
            { k: "Priority", v: "Normal" },
          ],
          log: "Packing task created",
          note: "Shows up in the tool your team already uses.",
        },
        {
          sys: "Notifications",
          title: "Customer and team informed",
          rows: [
            { k: "Customer", v: "Order confirmation sent", ok: true },
            { k: "Alert", v: "Low stock: Wool Beanie (fictional)" },
          ],
          log: "Confirmation sent; low-stock alert",
          note: "Low-stock alerts are raised before you run out.",
        },
        {
          sys: "Follow-up",
          title: "After delivery",
          rows: [
            { k: "Delivered", v: "Tracking update emailed" },
            { k: "+7 days", v: "Review request" },
          ],
          log: "Delivery and review emails scheduled",
          note: "Timed follow-ups, without anyone remembering to send them.",
        },
      ],
    },
    {
      name: "Service booking",
      steps: [
        {
          sys: "Chat assistant",
          title: "A customer asks to book",
          rows: [
            { k: "Customer", v: "[Dan Okafor]" },
            { k: "Message", v: "Can someone fix a leaking tap on Thursday?" },
            { k: "Channel", v: "Website chat" },
          ],
          log: "Booking request via chat",
          note: "The assistant collects address and time in the conversation.",
        },
        {
          sys: "Validation",
          title: "Can we do it?",
          rows: [
            { k: "Service area", v: "Postcode covered", ok: true },
            { k: "Thursday", v: "10:30 available", ok: true },
            { k: "Existing customer", v: "No, new record", ok: true },
          ],
          log: "Area and slot confirmed",
          note: "Checked against your real calendar and service area.",
        },
        {
          sys: "AI classifier",
          title: "Job understood",
          rows: [
            { k: "Service", v: "Plumbing repair" },
            { k: "Job size", v: "Small" },
            { k: "Parts", v: "Possibly a tap washer" },
          ],
          log: "Classified: plumbing repair, 0.86",
          note: "If the request is unclear, the assistant asks a question instead of guessing.",
          ai: true,
          conf: 0.86,
        },
        {
          sys: "Calendar & CRM",
          title: "Booking created",
          rows: [
            { k: "Booking", v: "Thu 10:30", ok: true },
            { k: "Customer record", v: "Created", ok: true },
            { k: "Job sheet", v: "Prepared", ok: true },
          ],
          log: "Booking and customer record created",
          note: "One booking, visible to the office and the technician.",
        },
        {
          sys: "Dispatch rules",
          title: "Technician assigned",
          rows: [
            { k: "Technician", v: "Chris (fictional)" },
            { k: "Rule", v: "Nearest qualified, available" },
            { k: "Van stock", v: "Tap washers in stock" },
          ],
          log: "Assigned to Chris",
          note: "You can override any assignment.",
        },
        {
          sys: "SMS & team app",
          title: "Everyone has the details",
          rows: [
            { k: "Customer SMS", v: "Booking confirmed", ok: true },
            { k: "Team app", v: "Job card added", ok: true },
          ],
          log: "Confirmation SMS; job card sent",
          note: "The technician has the address and notes before leaving.",
        },
        {
          sys: "Follow-up",
          title: "Before and after the visit",
          rows: [
            { k: "Wed 18:00", v: "Reminder SMS" },
            { k: "After the job", v: "Feedback request" },
          ],
          log: "Reminder and feedback scheduled",
          note: "Fewer missed appointments, more reviews.",
        },
      ],
    },
  ] as Scenario[],
};

export type CompareColumn = {
  name: string;
  label: string;
  example: string;
  points: string[];
};

export const compare = {
  intro: {
    eyebrow: "AI vs traditional automation",
    title: "Rules where you need certainty. AI where you need judgement.",
    description: "They solve different problems. Most reliable systems use both, with a person approving anything important.",
  } satisfies SectionIntro,
  columns: [
    {
      name: "Traditional automation",
      label: "Rules",
      example: "IF service = \"Repairs\"\nTHEN assign → Repairs team",
      points: ["Same input, same result, every time", "Best for structured data: orders, invoices, syncing", "Cheap to run and easy to audit"],
    },
    {
      name: "AI-assisted automation",
      label: "Judgement",
      example: "“water all over the floor under the sink!!”\n→ Plumbing · Urgent · 0.94",
      points: ["Understands messy text, emails and documents", "Best for sorting, summarising and drafting", "Needs confidence checks and review steps"],
    },
    {
      name: "What we usually build",
      label: "Both, with people in the loop",
      example: "AI reads → Rules decide → People approve",
      points: ["AI only where a rule can't do the job", "Clear fallbacks when AI is unsure", "Every action logged"],
    },
  ] satisfies CompareColumn[],
  note: "Our rule of thumb: if a simple rule solves it, we use the rule. We'll tell you when AI isn't needed.",
};

export const ecosystem = {
  intro: {
    eyebrow: "Connected business ecosystem",
    title: "Your tools, finally talking to each other.",
    description: "An automation layer sits between where work comes in and where it needs to go, so information is entered once and reaches every system that needs it.",
  } satisfies SectionIntro,
  inputs: ["Website forms", "Email inbox", "Chat assistant", "Phone & call notes"],
  layerParts: ["Triggers", "Rules", "AI", "Approvals", "Logs"],
  outputs: ["CRM", "Calendar", "Accounting", "Helpdesk", "Team chat", "Reports"],
  note: "We work with the tools you already use where they offer integrations or APIs. [Confirm the platforms you support before launch.]",
};

export type UseCase = { team: string; before: string; after: string };

export const usecases = {
  intro: {
    eyebrow: "Practical use cases",
    title: "What changes, team by team.",
  } satisfies SectionIntro,
  items: [
    { team: "Sales", before: "Leads copied from forms and emails into the CRM by hand.", after: "Leads arrive in the CRM already sorted, assigned and acknowledged." },
    { team: "Support", before: "The same questions answered one email at a time.", after: "An assistant answers common questions from your content and hands off the rest." },
    { team: "Operations", before: "Bookings, jobs and schedules juggled across calendars and spreadsheets.", after: "Bookings create jobs, assign the right person and send reminders automatically." },
    { team: "Finance", before: "Orders and supplier invoices re-typed into accounting.", after: "Invoices are read, matched and drafted for approval, with nothing re-typed." },
    { team: "Marketing", before: "Follow-ups forgotten when the team gets busy.", after: "Follow-ups and review requests go out at the right moment, every time." },
    { team: "Management", before: "Weekly reports assembled by hand from several tools.", after: "A live dashboard and a short weekly summary, generated from your real data." },
  ] satisfies UseCase[],
};

export type TechLayer = { number: string; name: string; text: string; tags: string[]; ai?: boolean };

export const tech = {
  intro: {
    eyebrow: "Technology capabilities",
    title: "Built in layers you can understand.",
    description: "Every automation has the same parts. We choose proven tools for each layer, based on your systems, volume and budget.",
    note: "[Confirm the exact tools and platforms you offer.]",
  },
  layers: [
    { number: "05", name: "Interfaces", text: "Where people use it: chat assistants, dashboards, approval screens.", tags: ["Website chat", "Admin dashboards", "Team chat apps"] },
    { number: "04", name: "Orchestration", text: "The workflow itself: triggers, steps, retries and schedules.", tags: ["Workflow platforms", "Custom Node.js services", "Queues & schedules"] },
    { number: "03", name: "Intelligence", text: "Where AI is used: understanding text, classifying, extracting, drafting.", tags: ["Large language models", "Document extraction", "Search over your content"], ai: true },
    { number: "02", name: "Integrations", text: "How systems connect, securely and reliably.", tags: ["REST & GraphQL APIs", "Webhooks", "Secure credentials"] },
    { number: "01", name: "Data & logs", text: "What's stored, for how long, and who can see it.", tags: ["Databases", "Audit logs", "Access controls"] },
  ] satisfies TechLayer[],
};

export type Principle = { title: string; text: string };

export const controls = {
  intro: {
    eyebrow: "Responsible AI and operational controls",
    title: "Automation you can trust, check and switch off.",
    description: "You decide what runs automatically, what needs approval and what AI is never allowed to do.",
  } satisfies SectionIntro,
  principles: [
    { title: "People approve what matters", text: "Refunds, discounts, payments and anything customer-sensitive wait for a person." },
    { title: "Confidence thresholds", text: "When AI isn't sure, the task goes to a person instead of guessing." },
    { title: "Every action logged", text: "See what happened, when and why, for every run." },
    { title: "Only the data it needs", text: "Limited access, personal data redacted from logs, and AI providers chosen for their data policies." },
    { title: "Tested on real examples", text: "We test with your past requests before anything goes live." },
    { title: "An off switch", text: "Pause any automation instantly, and fall back to the manual process." },
  ] satisfies Principle[],
  panel: {
    title: "Automation settings · Lead routing",
    toggles: [
      { label: "Approval needed for refunds", on: true },
      { label: "Approval needed for discounts", on: true },
      { label: "Auto-reply to new leads", on: true },
      { label: "Redact personal data in logs", on: true },
    ],
    confidenceLabel: "AI confidence threshold",
    confidenceValue: "0.80",
    queueItem: { label: "Refund · order #[1042] · [amount]" },
    audit: [
      { time: "09:41:02", text: "Lead classified · Web project · 0.91" },
      { time: "09:41:03", text: "Assigned to Jordan (rule: web projects)" },
      { time: "09:52:17", text: "Low confidence 0.62 → sent to review" },
    ],
  },
};

export const process = {
  intro: {
    eyebrow: "How we work",
    title: "Start small, prove it works, then expand.",
  } satisfies SectionIntro,
  steps: [
    { title: "Map", text: "We walk through how work moves today, and where it gets stuck." },
    { title: "Prioritise", text: "Pick the opportunity with the most value and the least risk." },
    { title: "Design", text: "Steps, rules, AI prompts, approvals and fallbacks, agreed in writing." },
    { title: "Build", text: "Connect your systems and build the workflow and any interfaces." },
    { title: "Test", text: "Run it on real past examples, and measure accuracy before launch." },
    { title: "Launch", text: "Go live with monitoring, alerts and a manual fallback." },
    { title: "Improve", text: "Review logs together, tune the rules and automate the next process." },
  ],
};

export type CalcOption = { value: string; label: string };

export const calculator = {
  intro: {
    eyebrow: "Automation opportunity calculator",
    title: "How much time could you get back?",
    description: "A rough estimate from your own numbers. No personal details. Your answers carry over to the contact form.",
  } satisfies SectionIntro,
  procs: [
    { value: "leads", label: "Lead handling" },
    { value: "support", label: "Customer questions" },
    { value: "entry", label: "Data entry between tools" },
    { value: "booking", label: "Scheduling & bookings" },
    { value: "invoices", label: "Invoices & payments" },
    { value: "orders", label: "Order processing" },
    { value: "reports", label: "Reports" },
    { value: "docs", label: "Documents & forms" },
  ] satisfies CalcOption[],
  ideaMap: {
    leads: "Route web leads to your CRM and reply automatically",
    support: "An assistant for your most common questions",
    entry: "Sync records between your main tools",
    booking: "Bookings that create jobs and send reminders",
    invoices: "Invoice reminders and payment matching",
    orders: "Orders that update stock and accounting",
    reports: "A weekly summary built from live data",
    docs: "Pull data from documents into your systems",
  } as Record<string, string>,
  shares: [
    { value: "low", label: "Conservative (30%)", share: 0.3 },
    { value: "mod", label: "Moderate (50%)", share: 0.5 },
    { value: "high", label: "Ambitious (70%)", share: 0.7 },
  ],
  defaults: { team: 3, hours: 6, share: "mod" },
  workingWeeksPerYear: 46,
  fteHoursPerWeek: 40,
  cta: { label: "Discuss Your Automation", href: "/#audit" },
  resetLabel: "Reset",
  note: "An estimate from your inputs and the share you choose, not a guarantee. We'll check it against your real workflow.",
};

export type AutomationProject = { tag: string; meta?: string; title: string; text: string };

export const work = {
  intro: {
    eyebrow: "Selected projects",
    title: "Automation work, honestly labeled.",
    description: "Concepts show how we approach a problem. Client projects are added only with permission and verified results.",
  } satisfies SectionIntro,
  featured: {
    tag: "Concept project",
    meta: "Workflow automation · AI classification · Booking",
    title: "Inbox-to-booking for a home services company",
    text: "A shared inbox where urgent jobs got buried. Concept: classify each message, book urgent jobs, route quotes to the estimator and let an assistant answer routine questions, with low-confidence messages left for a person.",
    before: ["Re: leak under sink??", "Quote for boiler service", "Do you work Saturdays?", "Fwd: invoice", "URGENT no hot water"],
    after: [
      { label: "Urgent job", text: "No hot water · booked today" },
      { label: "Booking", text: "Leak repair · Thu 10:30" },
      { label: "Quote", text: "Boiler service · sent to estimator" },
      { label: "Answered", text: "Saturday hours · by assistant" },
      { label: "Finance", text: "Invoice · sent to accounting" },
    ],
  },
  projects: [
    { tag: "Client project", title: "[Client automation project]", text: "[Challenge, systems connected and a verified outcome, added with permission.]" },
    { tag: "Reserved", title: "Reserved", text: "Space for a future AI assistant or integration project." },
  ] satisfies AutomationProject[],
};

export const aiAutomationFaq = {
  eyebrow: "FAQs",
  title: "AI and automation questions,",
  titleAccent: "answered.",
  cta: { label: "Estimate your time savings", href: "#calculator" },
  items: [
    {
      q: "Will AI replace my team?",
      a: "That's not the goal. We automate repetitive steps so your people spend more time on customers and decisions. People stay in control of anything important.",
    },
    {
      q: "Do I need AI, or just automation?",
      a: "Often just automation. If simple rules solve the problem, we use them. AI is added only where it handles something rules can't, such as reading messy emails or documents.",
    },
    {
      q: "What happens when AI gets something wrong?",
      a: "We design for it. Confidence thresholds send uncertain cases to a person, sensitive actions need approval, and every action is logged so issues can be found and fixed.",
    },
    {
      q: "Is my business data safe?",
      a: "Automations only get access to the data they need. We choose AI providers and settings based on their data policies, redact personal data in logs where possible and agree retention rules with you.",
    },
    {
      q: "Do we have to change the tools we use?",
      a: "Usually not. We connect the tools you already use, as long as they offer integrations or an API. If something is missing, we'll explain the options.",
    },
    {
      q: "How much does it cost, and what does it cost to run?",
      a: "It depends on the workflow, the systems involved and volume. Your proposal includes the build price and an estimate of ongoing running costs, such as platform and AI usage.",
    },
    {
      q: "How long does a first automation take?",
      a: "It depends on scope. We usually recommend starting with one focused workflow, and your proposal includes a timeline with milestones.",
    },
    {
      q: "Do you work with agencies?",
      a: "Yes. We can add chat assistants, integrations and workflow automation to your client projects, as white-label or specialist support.",
    },
  ],
};

export const start = {
  title: "Let's find the work",
  titleAccent: "your team shouldn't be doing.",
  description: "Tell us which tasks slow you down. We'll map the workflow with you, suggest the simplest way to automate it and show you how it stays under your control.",
  primaryCta: { label: "Discuss Your Automation", href: "#calculator" },
  secondaryCta: { label: "Explore AI Solutions", href: "#solutions" },
  agencyNote: "An agency? Discuss specialist automation support.",
};
