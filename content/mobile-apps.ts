/**
 * Copy for /services/mobile-apps. Sections render whatever is in here, so
 * adding a question, step or FAQ is a data change, not a component change.
 * Replace the [BRACKETED] placeholders with real details before launch.
 */
import type { Crumb } from "@/components/ui/breadcrumb";
import type { SectionIntro } from "./home";

export const mobileAppsHero = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Mobile App Development" },
  ] satisfies Crumb[],
  eyebrow: "Mobile App Development",
  title: "From app idea",
  titleAccent: "to the app your customers keep.",
  description:
    "We design and build iOS and Android apps, progressive web apps and mobile extensions of the software you already use, connected to a reliable backend from day one.",
  primaryCta: { label: "Discuss Your App Idea", href: "#planner" },
  secondaryCta: { label: "Explore Our Capabilities", href: "#services-mob" },
  agencyNote: "An agency? Add apps to your client offering →",
  visual: {
    note: "“Customers should book a cleaner in three taps.”",
    screen: {
      greeting: "Hi, Maya 👋",
      question: "What needs cleaning?",
      options: ["🏠 Home", "🏢 Office", "🪟 Windows", "🧽 Deep clean"],
      next: "Thu 10:30 · Deep clean",
      cta: "Book a clean",
    },
    steps: ["Idea", "Wireframe", "Designed app", "Connected"],
    flow: [
      { label: "API", text: "POST /bookings" },
      { label: "Database", text: "Booking saved" },
      { label: "Admin", text: "New job on the board" },
    ],
    tag: "Illustrative · fictional app",
  },
};

export type Problem = { quote: string; because: string; whatWeDo: string };

export const challenges = {
  intro: {
    eyebrow: "Business challenges",
    title: "Why so many apps get deleted, or never launched.",
    description: "An app is only worth building if people use it, it works with your business, and you can keep it running.",
  } satisfies SectionIntro,
  items: [
    {
      quote: "We're not sure an app is worth it.",
      because: "Nobody has defined what the app does better than the website.",
      whatWeDo: "Start with the jobs customers repeat often, and check whether an app, a PWA or a better website fits.",
    },
    {
      quote: "Building iOS and Android twice is too expensive.",
      because: "Two separate apps mean two codebases and two teams.",
      whatWeDo: "Cross-platform development with one shared codebase for both stores.",
    },
    {
      quote: "Our app doesn't talk to our systems.",
      because: "The app was built in isolation, with no proper backend.",
      whatWeDo: "Design the API and backend first, so bookings, payments and accounts stay in sync.",
    },
    {
      quote: "Our old app is slow and nobody can update it.",
      because: "Outdated frameworks and no documentation.",
      whatWeDo: "Audit it, then rebuild or modernize step by step.",
    },
  ] satisfies Problem[],
};

export type ServiceSpec = { number: string; title: string; summary: string; body: string; gets: string; linkLabel?: string; linkHref?: string };

export const servicesMob = {
  intro: {
    eyebrow: "Mobile development services",
    title: "What we build for mobile.",
  } satisfies SectionIntro,
  items: [
    {
      number: "01",
      title: "Cross-platform development",
      summary: "One codebase, iOS and Android.",
      body: "React Native and Expo apps that feel native on both platforms, with faster releases and lower maintenance than two separate apps.",
      gets: "Most business and customer apps",
    },
    {
      number: "02",
      title: "Native development",
      summary: "Platform-specific apps, when they are truly needed.",
      body: "Swift and Kotlin for apps that need deep hardware access or platform-specific performance. [Offered subject to confirmed capability.]",
      gets: "Heavy graphics, specialist hardware, advanced platform features",
    },
    {
      number: "03",
      title: "Progressive Web Apps",
      summary: "App-like experiences from the browser.",
      body: "Installable web apps with offline support and notifications, no app store required. Often the fastest way to test demand.",
      gets: "Internal tools, simple customer apps, early versions",
    },
    {
      number: "04",
      title: "Business mobile applications",
      summary: "Apps for your team in the field.",
      body: "Job lists, checklists, photos, signatures and time tracking, connected to your office systems.",
      gets: "Field service, logistics, inspections",
      linkLabel: "Custom Software",
      linkHref: "/services/custom-software",
    },
    {
      number: "05",
      title: "Mobile backend and integrations",
      summary: "The part users never see.",
      body: "APIs, accounts, payments, notifications and admin dashboards, plus connections to your CRM, store or headless CMS.",
      gets: "Every app that handles real customers or data",
      linkLabel: "Headless CMS",
      linkHref: "/services/headless-cms",
    },
    {
      number: "06",
      title: "Application modernization",
      summary: "Rescue, update or rebuild an existing app.",
      body: "Code audits, framework upgrades, performance fixes and rebuilds, without losing your users or their data.",
      gets: "Outdated, unstable or abandoned apps",
    },
  ] satisfies ServiceSpec[],
};

export type LabScreen = {
  key: string;
  name: string;
  app: string;
  api: string;
  logic: string;
  db: string;
  admin: string;
};

export const lab = {
  intro: {
    eyebrow: "Mobile Experience Lab",
    title: "Tap through an app. See what happens behind it.",
    description:
      "A fictional home services app. Use it like a customer would, and watch each tap reach the API, the business logic, the database and the admin dashboard.",
  } satisfies SectionIntro,
  screens: [
    {
      key: "home",
      name: "Home",
      app: "Customer opens the app and taps a service tile.",
      api: "GET /services",
      logic: "Load available services for this customer's area.",
      db: "Read: services, next booking",
      admin: "No change yet.",
    },
    {
      key: "services",
      name: "Services",
      app: "Customer picks “Deep clean” from the service list.",
      api: "GET /services/deep-clean",
      logic: "Load pricing and duration for the chosen service.",
      db: "Read: service details",
      admin: "No change yet.",
    },
    {
      key: "detail",
      name: "Service detail",
      app: "Customer reviews the service and taps “Choose a time”.",
      api: "GET /availability?service=deep-clean",
      logic: "Check which slots are still open this week.",
      db: "Read: bookings, staff schedule",
      admin: "No change yet.",
    },
    {
      key: "time",
      name: "Pick a time",
      app: "Customer confirms Thursday 10:30.",
      api: "POST /bookings",
      logic: "Validate the slot is free, then reserve it.",
      db: "Write: new booking row",
      admin: "New job appears on the board.",
    },
    {
      key: "confirm",
      name: "Confirmation",
      app: "Customer sees “You're booked!” with a reference number.",
      api: "POST /notifications",
      logic: "Queue a confirmation message and a reminder.",
      db: "Write: notification log",
      admin: "Job marked as confirmed.",
    },
    {
      key: "activity",
      name: "Activity",
      app: "Customer checks progress on “My bookings”.",
      api: "GET /bookings/BL-2048",
      logic: "Return the booking's current status timeline.",
      db: "Read: booking, assigned staff",
      admin: "Dashboard shows job “On the way”.",
    },
    {
      key: "account",
      name: "Account",
      app: "Customer opens their account to check saved details.",
      api: "GET /account",
      logic: "Load saved addresses, payment method and history.",
      db: "Read: customer profile",
      admin: "No change yet.",
    },
  ] satisfies LabScreen[],
  disclaimer: "Illustrative simulation · fictional data",
};

export type CompareColumn = { name: string; isUs?: boolean; what: string; stores: string; cost: string; features: string; bestFor: string; withUs: string };

export const compare = {
  intro: {
    eyebrow: "Native vs cross-platform vs PWA",
    title: "Three ways to build an app. The right one depends on your app.",
  } satisfies SectionIntro,
  rows: [
    { label: "What it is", values: ["One codebase for iOS and Android (React Native, Expo)", "Separate apps per platform (Swift, Kotlin)", "A website that installs and works like an app"] },
    { label: "App stores", values: ["Yes, both", "Yes, both", "Not required"] },
    { label: "Cost and speed", values: ["One team, one codebase", "Highest: two codebases", "Lowest, fastest to launch"] },
    { label: "Device features", values: ["Most features, incl. camera, location, push", "Everything the platform offers", "Limited, varies by browser"] },
    { label: "Best for", values: ["Most customer and business apps", "Specialist performance or hardware needs", "Testing demand, internal tools, simple apps"] },
    { label: "With RivoraTech", values: ["Our main approach", "[Subject to confirmed capability]", "Offered"] },
  ],
  columns: ["Cross-platform", "Native", "Progressive Web App"],
  note: "We recommend by need, not habit. If a responsive website or a PWA does the job, we'll say so before you spend money on app store builds.",
};

export const types = {
  intro: {
    eyebrow: "Mobile app types",
    title: "Apps that earn a place on the home screen.",
  } satisfies SectionIntro,
  items: [
    { title: "Booking and service apps", text: "Book, reschedule, pay and track appointments." },
    { title: "Field team apps", text: "Jobs, checklists, photos and signatures on site." },
    { title: "Shopping and loyalty apps", text: "Reorders, rewards and offers, alongside your store.", linkLabel: "your store", linkHref: "/services/ecommerce" },
    { title: "SaaS companion apps", text: "The mobile side of your web platform." },
    { title: "Customer portal apps", text: "Accounts, documents, invoices and support." },
    { title: "Community and content apps", text: "Content, events and messaging, powered by a CMS." },
  ],
};

export const architecture = {
  intro: {
    eyebrow: "Connected mobile architecture",
    title: "The app is the front door. The backend runs the house.",
  } satisfies SectionIntro,
  columns: [
    { label: "Apps", items: ["iOS app", "Android app", "Web app / PWA"] },
    { label: "One backend", items: ["API", "Accounts · Bookings · Payments", "Push notifications", "Database"], highlight: "API" },
    { label: "Your business", items: ["Admin dashboard", "CRM & accounting", "Automations"] },
  ],
  footnote: "Automate the steps after a booking with AI & Automation, or manage in-app content with a headless CMS.",
};

export const features = {
  intro: {
    eyebrow: "Advanced mobile functionality",
    title: "The features that make an app worth installing.",
  } satisfies SectionIntro,
  items: [
    { title: "Push notifications", text: "Reminders, updates and offers, sent at the right moment." },
    { title: "Payments", text: "Cards and mobile wallets through certified payment providers." },
    { title: "Location and maps", text: "Service areas, live tracking and directions." },
    { title: "Offline mode", text: "Field apps that keep working without signal, then sync." },
    { title: "Camera and uploads", text: "Photos, documents and signatures, straight to your system." },
    { title: "Secure sign-in", text: "Email, social login and biometric unlock." },
    { title: "In-app messaging", text: "Chat between customers and your team." },
    { title: "Analytics", text: "See which features people use, and where they drop off." },
  ],
};

export const design = {
  intro: {
    eyebrow: "Mobile UI/UX design",
    title: "Designed for thumbs, not just screens.",
  } satisfies SectionIntro,
  items: [
    { title: "Journeys before screens", text: "We map the few tasks people repeat most, and make them effortless." },
    { title: "Clickable prototypes", text: "Test the flow on a real phone before any code is written." },
    { title: "Platform conventions", text: "Familiar patterns for iOS and Android users." },
    { title: "Accessible by default", text: "Readable text, large touch targets and screen reader support." },
    { title: "A design system", text: "Reusable components, so new features stay consistent." },
  ],
  visual: {
    wireframeLabel: "Wireframe",
    designLabel: "Design",
    screen: { title: "Pick a time", date: "Thu 10", slots: ["10:30", "13:00"], cta: "Confirm" },
    tokens: { colors: ["#157575", "#FFFFFF", "#0B4650"], type: "Aa · 16 / 20 / 28", button: "Button · 48px" },
  },
};

export const engineering = {
  intro: {
    eyebrow: "Engineering and technology",
    title: "A practical, proven mobile stack.",
    description: "Chosen to keep your app fast to build, easy to maintain and simple to hand over.",
  } satisfies SectionIntro,
  columns: [
    { label: "App", items: ["React Native", "Expo and over-the-air updates", "TypeScript", "Progressive Web Apps"] },
    { label: "Backend", items: ["Node.js APIs", "REST and GraphQL", "Authentication and roles", "Push notification services"] },
    { label: "Delivery", items: ["Automated builds", "Test releases for your team", "App Store and Google Play submission", "Crash reporting"] },
  ],
  note: "Native (Swift, Kotlin), Flutter and other specialist technologies are listed only after delivery capability is confirmed.",
};

export const extend = {
  intro: {
    eyebrow: "Software to mobile",
    title: "Already have software? Give it a mobile app.",
    description:
      "Your platform, portal or store already holds the data and the rules. A mobile app can put the most-used parts in your users' pockets, without rebuilding the system.",
  } satisfies SectionIntro,
  steps: [
    { number: "01", title: "Pick the jobs", text: "Which tasks people need on the go.", tag: "Focus" },
    { number: "02", title: "Open the API", text: "Secure endpoints for just those tasks.", tag: "Security" },
    { number: "03", title: "Design mobile-first", text: "Not a squeezed desktop screen.", tag: "Usability" },
    { number: "04", title: "Release in stages", text: "Test with a group of users first.", tag: "Stability" },
  ],
};

export const quality = {
  intro: {
    eyebrow: "Quality and reliability",
    title: "Tested on real devices before your users see it.",
  } satisfies SectionIntro,
  items: [
    { title: "Real-device testing", text: "Different screen sizes, OS versions and network conditions." },
    { title: "Test releases", text: "Your team tries every version before it goes to the stores." },
    { title: "Crash and error reporting", text: "Problems are reported to us with the details needed to fix them." },
    { title: "Store guidelines", text: "Built and submitted with App Store and Google Play rules in mind." },
    { title: "Privacy and permissions", text: "Only the permissions the app needs, explained to users." },
    { title: "Updates after launch", text: "OS updates, fixes and improvements on a support plan." },
  ],
};

export type MobileProject = { status: string; title: string; text: string };

export const work = {
  intro: {
    eyebrow: "Selected mobile projects",
    title: "Mobile work, labelled honestly.",
    description: "Each project shows its status (completed, in development or prototype) and only the features that exist.",
  } satisfies SectionIntro,
  items: [
    { status: "[Status: confirm]", title: "Home Services Professional App", text: "[For technicians: assigned jobs, status updates, notes and photos. List only implemented features.]" },
    { status: "[Status: confirm]", title: "Customer Booking Application", text: "[Booking, rescheduling and notifications. Confirm what is built.]" },
    { status: "[Status: confirm]", title: "Real-time Meeting Application", text: "[Your role, real-time features implemented, platforms.]" },
    { status: "[Status: confirm]", title: "Commerce Management App", text: "[Orders, products or inventory on mobile. Confirm scope and status.]" },
  ] satisfies MobileProject[],
  footnote: "No download numbers, ratings or client names are shown until verified.",
};

export const process = {
  intro: {
    eyebrow: "Our process",
    title: "From first sketch to the app stores.",
  } satisfies SectionIntro,
  steps: [
    { title: "Discover", text: "Users, key tasks, platforms and existing systems." },
    { title: "Choose the approach", text: "Cross-platform, PWA or native, with reasons." },
    { title: "Design & prototype", text: "Clickable prototype tested on a phone." },
    { title: "Build backend", text: "API, accounts and admin first." },
    { title: "Build the app", text: "Sprints with test releases you can install." },
    { title: "Test & submit", text: "Real devices, then store submission." },
    { title: "Improve", text: "Analytics, fixes and new features." },
  ],
};

export type PlannerOption = { value: string; label: string };
export type PlannerQuestion = { key: "type" | "platforms" | "backend" | "features"; label: string; hint?: string; multi?: boolean; options: PlannerOption[] };

export const planner = {
  intro: {
    eyebrow: "Mobile project planner",
    title: "Tell us about your app.",
    description: "Four quick questions, all optional. Your answers carry over to the contact form.",
  } satisfies SectionIntro,
  questions: [
    {
      key: "type",
      label: "What kind of project?",
      options: [
        { value: "customer", label: "Customer app" },
        { value: "field", label: "Field team app" },
        { value: "companion", label: "SaaS companion app" },
        { value: "rebuild", label: "Rebuild an existing app" },
      ],
    },
    {
      key: "platforms",
      label: "Which platforms?",
      hint: "(choose any)",
      multi: true,
      options: [
        { value: "ios", label: "iOS" },
        { value: "android", label: "Android" },
        { value: "web", label: "Web / PWA" },
        { value: "unsure", label: "Not sure yet" },
      ],
    },
    {
      key: "backend",
      label: "What about the backend?",
      options: [
        { value: "existing", label: "We already have one" },
        { value: "new", label: "We need a new one" },
        { value: "simple", label: "Simple, no backend yet" },
        { value: "unsure", label: "Not sure yet" },
      ],
    },
    {
      key: "features",
      label: "Features you need",
      hint: "(choose any)",
      multi: true,
      options: [
        { value: "push", label: "Push notifications" },
        { value: "payments", label: "Payments" },
        { value: "location", label: "Location and maps" },
        { value: "offline", label: "Offline mode" },
        { value: "camera", label: "Camera and uploads" },
        { value: "signin", label: "Secure sign-in" },
        { value: "messaging", label: "In-app messaging" },
        { value: "analytics", label: "Analytics" },
        { value: "other", label: "Something else" },
      ],
    },
  ] satisfies PlannerQuestion[],
  briefTitle: "Your app brief",
  briefLabels: { type: "Project", platforms: "Platforms", backend: "Backend", features: "Features" },
  advice: {
    newBackend: "Most app timelines are set by the backend, not the screens. We'll design the API and data model early.",
    rebuild: "Rebuilds go faster with an audit first, so we know what to keep and what to replace.",
  },
  cta: { label: "Discuss Your App Idea", href: "/#audit" },
  resetLabel: "Clear selections",
};

export const startups = {
  eyebrow: "For startups",
  title: "Have an app idea? Prove it before you build all of it.",
  description:
    "Most successful apps start small. We help founders choose the smallest version worth launching, often a cross-platform app or a PWA, get it in front of real users, and grow from what they learn.",
  primaryCta: { label: "Explore MVP Development", href: "/services/mvp" },
  secondaryCta: { label: "Discuss Your App Idea", href: "#planner" },
  cards: [
    { tag: "MVP Development", title: "Is this idea worth building?", text: "A focused first version to test demand fast.", href: "/services/mvp" },
    { tag: "Mobile App Development", title: "Build the app people will use.", text: "Polished iOS, Android or PWA apps, connected to a real backend.", highlight: true },
    { tag: "Custom Software", title: "Run the business behind it.", text: "Admin platforms, portals and operations systems.", href: "/services/custom-software" },
  ],
};

export const mobileFaq = {
  eyebrow: "FAQs",
  title: "Mobile app questions,",
  titleAccent: "answered.",
  cta: { label: "Plan your app", href: "#planner" },
  items: [
    { q: "Do I need an app, or is a website enough?", a: "If customers use you occasionally, a fast mobile website is often enough. Apps make sense for repeated tasks, notifications, offline use or device features. We'll tell you honestly." },
    { q: "iOS, Android or both?", a: "Usually both, from one cross-platform codebase. If your users are mostly on one platform, we can start there." },
    { q: "How much does an app cost?", a: "It depends on screens, features, backend and integrations. After discovery, you get a written proposal with a clear price. There are also ongoing costs such as hosting and developer accounts." },
    { q: "How long does it take?", a: "It depends on scope. Your proposal includes milestones and test releases you can install along the way." },
    { q: "Will you publish it to the App Store and Google Play?", a: "Yes, we prepare and submit the builds and store listings under your developer accounts, so you own the app." },
    { q: "Can you add an app to our existing software?", a: "Yes. If your system has an API, or we can add one, the app can use the same data and rules." },
    { q: "What's the difference from MVP Development?", a: "MVP Development tests whether an idea works. Mobile App Development builds a polished, production-ready app for users who already need it." },
    { q: "Do you work with agencies?", a: "Yes. We can build apps for your clients, white-label, alongside the websites your agency delivers." },
  ],
};

export const start = {
  title: "Let's put your business",
  titleAccent: "in your customers' pockets.",
  description: "Tell us what the app should do and who it's for. We'll suggest the right approach, and whether an app is the right move at all.",
  primaryCta: { label: "Discuss Your App Idea", href: "#planner" },
  secondaryCta: { label: "Explore Our Capabilities", href: "#services-mob" },
  agencyNote: "An agency? Discuss white-label app development",
};
