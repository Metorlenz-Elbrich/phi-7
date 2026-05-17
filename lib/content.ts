/**
 * Single source of truth for all site copy.
 * Tone evolved from the original PhiBrain site: smart, warm, startup-modern,
 * human, confident — never enterprise-cold, never AI jargon.
 */

import type { LucideIcon } from "lucide-react";
import {
  Globe,
  AppWindow,
  Smartphone,
  Palette,
  PenTool,
  ShieldCheck,
  Rocket,
} from "lucide-react";

export const brand = {
  name: "PhiBrain",
  tagline: "Technology & digital solutions studio",
  // Verbatim heritage line from the original site, elevated.
  promise:
    "We turn ideas into digital products people love — websites, apps and brands built with intelligence and craft.",
  email: "phibraininc@gmail.com",
  phones: ["+237 696 415 759", "+237 657 235 596"],
  socials: {
    facebook: "https://web.facebook.com/PhiBrainInc/",
    twitter: "https://twitter.com/PhibrainInc",
  },
  founded: 2021,
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Security", href: "#security" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "PhiBrain — premium digital studio",
  title: ["Ideas, engineered", "into experiences"],
  subtitle:
    "A technology & digital solutions studio specialising in web, mobile, brand and security. Half craft, half engineering — all PhiBrain.",
  primaryCta: { label: "Start a project", href: "#contact" },
  secondaryCta: { label: "See our work", href: "#work" },
  stats: [
    { value: 20, suffix: "+", label: "Projects shipped" },
    { value: 13, suffix: "", label: "Apps built" },
    { value: 7, suffix: "", label: "Core services" },
    { value: 2021, suffix: "", label: "Crafting since" },
  ],
};

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
}

export const services: Service[] = [
  {
    icon: Globe,
    title: "Websites",
    description:
      "Fast, beautiful sites that give small teams the visibility of a big brand.",
    points: ["Marketing & landing", "Headless CMS", "SEO & performance"],
  },
  {
    icon: AppWindow,
    title: "Web Apps",
    description:
      "Web platforms that automate the work and scale with your business.",
    points: ["Dashboards & SaaS", "Realtime data", "APIs & integrations"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Native-grade Android & iOS products built with Flutter and Kotlin.",
    points: ["Cross-platform", "Offline-first", "App Store delivery"],
  },
  {
    icon: Palette,
    title: "Branding",
    description:
      "Visual identities that make young start-ups look unmistakably theirs.",
    points: ["Logo & identity", "Brand systems", "Print & social"],
  },
  {
    icon: PenTool,
    title: "UI / UX Design",
    description:
      "Interfaces designed around real people — clear, warm and effortless.",
    points: ["Product design", "Design systems", "Prototyping"],
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description:
      "Practical protection so your product — and your users — stay safe.",
    points: ["Security reviews", "Hardening", "Monitoring"],
  },
  {
    icon: Rocket,
    title: "Digital Transformation",
    description:
      "We modernise how you work, from paper-and-spreadsheet to product.",
    points: ["Process audit", "Roadmapping", "Build & migrate"],
  },
];

export const workflow = {
  eyebrow: "How we work",
  title: "From a spark of an idea to a product in people's hands",
  steps: [
    {
      n: "01",
      title: "Listen & frame",
      copy: "We start human — understanding your goals, your users and what success really looks like.",
    },
    {
      n: "02",
      title: "Design the experience",
      copy: "Identity, flows and interface come together into something that feels like you, only sharper.",
    },
    {
      n: "03",
      title: "Engineer it well",
      copy: "Clean, typed, scalable code. Web, mobile and APIs built to last and easy to grow.",
    },
    {
      n: "04",
      title: "Ship & grow",
      copy: "We launch, measure and keep improving — your product gets better every release.",
    },
  ],
};

export interface Project {
  title: string;
  category: "App" | "Web" | "Design";
  blurb: string;
  href?: string;
  accent: string;
}

export const projects: Project[] = [
  {
    title: "StockShop",
    category: "App",
    blurb: "Inventory & stock management for growing retailers.",
    href: "https://github.com/darkcode932/StockShopApp",
    accent: "from-cyan/30 to-indigo/20",
  },
  {
    title: "TheKeeper",
    category: "Web",
    blurb: "Landing & web hosting platform launch page.",
    href: "https://thekeepperwebhosting.web.app/",
    accent: "from-indigo/30 to-cyan/20",
  },
  {
    title: "Brewery Trace",
    category: "App",
    blurb: "Track brewery products from line to warehouse.",
    accent: "from-cyan/25 to-warm/20",
  },
  {
    title: "USSD Pay",
    category: "App",
    blurb: "Multi-operator mobile transaction app.",
    href: "https://github.com/fermat28/UssdApp",
    accent: "from-warm/25 to-indigo/20",
  },
  {
    title: "School Manager",
    category: "App",
    blurb: "End-to-end school administration platform.",
    href: "https://github.com/fermat28/School_Manager",
    accent: "from-indigo/30 to-cyan/25",
  },
  {
    title: "Digital Library",
    category: "App",
    blurb: "A mobile library that fits in a pocket.",
    accent: "from-cyan/30 to-indigo/25",
  },
];

export const security = {
  eyebrow: "Security, the warm way",
  title: "Serious protection, explained like a human",
  copy: "Security shouldn't feel like a locked door you can't open. We build it in from day one and explain every choice in plain language — so you stay safe and still understand your own product.",
  pillars: [
    {
      title: "Secure by design",
      copy: "Auth, data and access modelled before the first line of feature code.",
    },
    {
      title: "Hardened delivery",
      copy: "Dependencies, headers and pipelines reviewed and locked down.",
    },
    {
      title: "Eyes on, always",
      copy: "Monitoring and clear playbooks so surprises stay small.",
    },
  ],
};

export const finalCta = {
  title: "Ready to multiply what your business can do?",
  copy: "That energy from day one of PhiBrain is still here. Tell us about your idea — we'll help you ship it.",
  cta: { label: "Let's talk", href: "mailto:phibraininc@gmail.com" },
};

export const footer = {
  blurb:
    "PhiBrain — a technology & digital solutions studio. Ideas, engineered into experiences.",
  columns: [
    {
      title: "Studio",
      links: nav,
    },
    {
      title: "Connect",
      links: [
        { label: "Email", href: `mailto:${brand.email}` },
        { label: "Facebook", href: brand.socials.facebook },
        { label: "Twitter / X", href: brand.socials.twitter },
      ],
    },
  ],
};
