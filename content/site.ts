/**
 * Site-wide settings. Replace the [BRACKETED] placeholders with real details.
 */
export const site = {
  name: "Rivora",
  /** Full brand name, as written in the logo. */
  fullName: "Rivora Solutions",
  seo: {
    title: "Rivora | Digital growth for US local businesses",
    description:
      "Websites, mobile apps, local SEO, Google & Meta ads and social media for US local businesses. One team, one plain-English report, no lock-in.",
  },
  contact: {
    phone: "[PHONE]",
    email: "sales@rivorasolutions.net",
    hours: "Mon–Fri · 9am to 5pm ET",
  },
  primaryCta: { label: "Free local audit", href: "/contact" },
  nav: [
    { label: "Services", href: "/services" },
    // { label: "Industries", href: "/#industries" },
    // { label: "Our Work", href: "/#portfolio" },
    // { label: "Process", href: "/#how" },
    { label: "Contact", href: "/contact" },
    // { label: "Pricing", href: "/#pricing" },
    // { label: "FAQ", href: "/#faq" },
  ],
  copyrightYear: 2026,
} as const;

export type NavLink = { label: string; href: string };

/** Services mega menu shown under the "Services" nav trigger (desktop) and as a grouped list on mobile. */
export const servicesMenu = {
  groups: [
    {
      heading: "Web & Commerce",
      items: [
        {
          label: "Web Development",
          href: "/services/web-development",
          description: "Fast, clear websites that turn visitors into inquiries.",
        },
        {
          label: "E-commerce",
          href: "/services/ecommerce",
          description: "Online stores that are easy to shop and easy to run.",
        },
      ],
    },
    {
      heading: "Software & Products",
      items: [
        {
          label: "Custom Software",
          href: "/services/custom-software",
          description: "Portals, dashboards and internal tools that fit how you work.",
        },
        {
          label: "Mobile App Development",
          href: "/services/mobile-apps",
          description: "iOS and Android apps for your customers and your team.",
        },
        {
          label: "MVP Development",
          href: "/services/mvp",
          description: "Turn a product idea into a working first version.",
        },
      ],
    },
    {
      heading: "Intelligence & Architecture",
      items: [
        {
          label: "AI & Automation",
          href: "/services/ai-automation",
          description: "Less repetitive work, with your tools connected.",
        },
        {
          label: "Headless CMS",
          href: "/services/headless-cms",
          description: "Edit content once and publish it to your site and apps.",
        },
      ],
    },
    {
      heading: "Digital Growth",
      items: [
        {
          label: "SEO & Digital Growth",
          href: "/services/seo",
          description: "Get found, measure what works, keep improving.",
        },
      ],
    },
  ],
  viewAllLabel: "View all eight services",
  viewAllHref: "/services",
} as const;

export type ServiceMenuItem = (typeof servicesMenu.groups)[number]["items"][number];

/** "Solutions" links shown in the mobile menu, pointing at the two non-service offer pages. */
export const solutionsMenu = {
  heading: "Solutions",
  items: [
    {
      label: "Business Solutions",
      href: "/business-solutions",
      description: "The right digital solution for your next stage of growth.",
    },
    {
      label: "Agency Partnerships",
      href: "/agency-partnerships",
      description: "White-label and overflow development for agencies.",
    },
  ],
} as const;
