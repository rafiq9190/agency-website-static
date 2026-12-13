/**
 * Copy for the /services page. Sections render whatever is in here, so adding
 * or editing a service is a data change, not a component change.
 * Replace the [BRACKETED] placeholders with real numbers before launch.
 */
import type { IconName } from "@/components/ui/icons";
import type { SectionIntro } from "./home";

export const servicesHero = {
  breadcrumb: [{ label: "Home", href: "/" }, { label: "Services" }],
  title: "Five services.",
  titleAccent: "One team",
  titleEnd: "for local growth.",
  description:
    "Web design, mobile apps, local SEO, paid ads and social media, all handled by one team that reports back in plain English every month.",
  secondaryCta: { label: "Start with your problem", href: "#pick" },
};

export const pick = {
  intro: {
    eyebrow: "Not sure where to start?",
    title: "Start with the problem.",
    titleAccent: "We'll match the service.",
  } satisfies SectionIntro,
  items: [
    { problem: "Customers search “near me” and find my competitors first.", href: "#seo", label: "Local SEO + Google Maps" },
    { problem: "My website looks fine, but the phone doesn't ring.", href: "#web", label: "Website development" },
    { problem: "I want leads now, not in six months.", href: "#ads", label: "Google & Meta ads" },
    { problem: "I post online, but nothing seems to happen.", href: "#social", label: "Social media marketing" },
    { problem: "My customers want to book without calling.", href: "#apps", label: "Mobile app development" },
  ],
  catchAll: { problem: "All of the above, or I'm not sure.", href: "#audit", label: "Book a free audit" },
};

export type ServiceDetail = {
  id: string;
  icon: IconName;
  tag: string;
  /** Short name + line used in the hero's hub diagram. */
  nodeTitle: string;
  nodeLabel: string;
  headline: string;
  description: string;
  features: string[];
  goodFit: string[];
  price: string;
};

export const serviceDetails: ServiceDetail[] = [
  {
    id: "seo",
    icon: "pin",
    nodeTitle: "Local SEO",
    nodeLabel: "Get found",
    tag: "Local SEO + Google Maps",
    headline: "Show up first when neighbors search.",
    description:
      "Most calls go to whichever business shows up in Google's map top 3. We get you there, keep you there, and keep the reviews coming in behind you.",
    features: [
      "Google Business Profile setup, optimization and weekly posts",
      "Review requests after every job, plus reply management",
      "Service-area pages for every town you cover",
      "Citations cleaned up on Yelp, Apple Maps, Bing and more",
      "Local keyword tracking against your top 3 competitors",
    ],
    goodFit: [
      "You serve a set town or service area",
      "Customers find you with “near me” searches",
      "Competitors outrank you on Google Maps",
    ],
    price: "From [YOUR PRICE]/mo",
  },
  {
    id: "web",
    icon: "monitor",
    nodeTitle: "Websites",
    nodeLabel: "Turn visits into calls",
    tag: "Website development",
    headline: "A website that turns visitors into calls.",
    description:
      "Most small-business sites load slowly and bury the phone number. We build mobile-first sites that get found, load fast and make it obvious how to book.",
    features: [
      "Mobile-first design that loads in under 2.5 seconds",
      "Tap-to-call, quote forms and online booking built in",
      "On-page SEO structured from day one, not bolted on later",
      "Hosting, SSL, backups and updates handled for you",
      "Built on modern, well-supported tech, no page-builder lock-in",
    ],
    goodFit: [
      "Your site is old or slow on phones",
      "Visitors leave without calling",
      "You can't update it yourself",
    ],
    price: "From [YOUR PRICE]",
  },
  {
    id: "ads",
    icon: "target",
    nodeTitle: "Google & Meta ads",
    nodeLabel: "Leads this month",
    tag: "PPC · Google & Meta ads",
    headline: "Pay for leads, not just clicks.",
    description:
      "Ads without tracking just burn budget. We run Google Search, Local Services and Meta ads with call tracking on everything, so you know exactly which dollar brought which customer.",
    features: [
      "Google Search, Local Services and Meta ads, managed weekly",
      "Targeting by ZIP code and the service area you actually cover",
      "Call tracking and recordings on every ad and landing page",
      "Negative keywords and bid tuning to cut wasted spend",
      "A dedicated landing page for every campaign",
    ],
    goodFit: [
      "You want leads this month",
      "You ran ads before without clear results",
      "You have a set monthly budget",
    ],
    price: "From [YOUR PRICE]/mo + ad spend",
  },
  {
    id: "social",
    icon: "chat",
    nodeTitle: "Social media",
    nodeLabel: "Stay top of mind",
    tag: "Social media marketing",
    headline: "Stay top of mind in your town.",
    description:
      "Consistent posting builds the trust that turns a follower into a customer. We plan, write and post content built around your actual work, not generic stock photos.",
    features: [
      "Monthly content calendar you approve before it goes live",
      "Facebook, Instagram and Google Business posts",
      "Before-and-after, team and review-spotlight content",
      "Comment and message monitoring so nothing goes unanswered",
      "Boosted posts to reach people in your service area",
    ],
    goodFit: [
      "Your pages haven't been updated in months",
      "You do great work but have no time to post",
      "Word of mouth matters in your trade",
    ],
    price: "From [YOUR PRICE]/mo",
  },
  {
    id: "apps",
    icon: "phone",
    nodeTitle: "Mobile apps",
    nodeLabel: "Bring them back",
    tag: "Mobile app development",
    headline: "Your own app, in your customers' pockets.",
    description:
      "When bookings, reorders or loyalty start to matter, a website isn't enough. We build apps that give your regulars a reason to keep coming back.",
    features: [
      "iOS and Android apps from one codebase",
      "Bookings, reorders and loyalty rewards built in",
      "Push notifications for offers, reminders and order updates",
      "App Store and Google Play submission handled for you",
      "Tied into the same system as your website and ads",
    ],
    goodFit: [
      "Customers come back often",
      "You run a loyalty or punch-card program",
      "You want to rely less on third-party apps",
    ],
    price: "Quoted per project",
  },
];

export const together = {
  intro: {
    eyebrow: "Better together",
    title: "One team, one plan,",
    titleAccent: "one monthly report.",
    description:
      "Most clients start with one service and add more once it's working. Because one team runs everything, nothing falls between agencies.",
  } satisfies SectionIntro,
  steps: [
    {
      title: "Get found",
      text: "Local SEO and a fast website put you in front of people already searching.",
    },
    {
      title: "Get chosen",
      text: "Reviews and social posts give them a reason to pick you over the next result.",
    },
    {
      title: "Get called",
      text: "Ads fill the gaps, and call tracking shows which work brought each customer.",
    },
  ],
};
