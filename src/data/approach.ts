/**
 * Engineering Approach & Why Choose Us Data Module
 * Explains how Mayora Solutions builds software in plain, visual language
 * that any business owner understands immediately—with 4 interactive stack
 * layers tailored to each card.
 */

export type StackThemeStyle = "blocks" | "speed" | "process" | "ownership";

export type LayerVisualType =
  | "ui-buttons"
  | "rules-flow"
  | "data-vault"
  | "cloud-shield"
  | "clarity-view"
  | "fast-tap"
  | "easy-edit"
  | "speed-engine"
  | "step-listen"
  | "step-map"
  | "step-build"
  | "step-launch"
  | "folder-labels"
  | "health-checks"
  | "client-keys"
  | "full-handover";

export interface StackLayer {
  number: string;
  label: string;
  shortTag: string;
  whatItDoes: string;
  clientBenefit: string;
  visualType: LayerVisualType;
}

export interface ApproachPillar {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  badge: string;
  summary: string;
  headline: string;
  whyItMatters: string;
  howWeApplyIt: string[];
  stackTheme: StackThemeStyle;
  stackTitle: string;
  stackLayers: StackLayer[];
}

export interface DeliveryStage {
  step: string;
  title: string;
  summary: string;
}

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    slug: "modular-architecture",
    number: "01",
    title: "Independent Building Blocks",
    shortTitle: "Building Blocks",
    badge: "Change Safely",
    summary:
      "Your website or app is built in separate blocks—just like rooms in a house—so updating one part never breaks another.",
    headline: "Each piece has one clear job, so nothing breaks together.",
    whyItMatters:
      "When everything is mixed into one big file, fixing a small issue can break your contact form or checkout. By keeping screens, business rules, and saved data in separate blocks, updates stay safe and affordable.",
    howWeApplyIt: [
      "Keep design screens separate from your pricing and business rules",
      "Give every button, form, and page its own dedicated, tidy home",
      "Add or upgrade new features later without rebuilding from scratch",
    ],
    stackTheme: "blocks",
    stackTitle: "4-Block Software Stack",
    stackLayers: [
      {
        number: "01",
        label: "Screens & Buttons",
        shortTag: "What Customers See",
        whatItDoes:
          "Holds your layout, headlines, colors, and buttons cleanly in one place.",
        clientBenefit:
          "You can refresh your look anytime without touching how orders or forms work.",
        visualType: "ui-buttons",
      },
      {
        number: "02",
        label: "Business Rules",
        shortTag: "How Actions Work",
        whatItDoes:
          "Handles form checks, pricing totals, and step-by-step approval logic.",
        clientBenefit:
          "Rules stay consistent everywhere—so customers never see wrong totals or errors.",
        visualType: "rules-flow",
      },
      {
        number: "03",
        label: "Saved Records",
        shortTag: "Your Organized Info",
        whatItDoes:
          "Keeps product details, services, and client inquiries neatly structured.",
        clientBenefit:
          "Update a price or service once and it updates across the entire site automatically.",
        visualType: "data-vault",
      },
      {
        number: "04",
        label: "Live Hosting",
        shortTag: "Always Online",
        whatItDoes:
          "Delivers fast pages, HTTPS lock security, and reliable backups.",
        clientBenefit:
          "Visitors load your site quickly from anywhere without crashes.",
        visualType: "cloud-shield",
      },
    ],
  },
  {
    slug: "readable-standards",
    number: "02",
    title: "Simple Outside, Fast Inside",
    shortTitle: "Simple & Fast",
    badge: "Effortless Use",
    summary:
      "Visitors understand your product at first glance, your team manages it effortlessly, and every tap responds in an instant.",
    headline: "Friendly and effortless for people—fast and powerful behind the scenes.",
    whyItMatters:
      "Customers leave websites that feel confusing or sluggish. We pair clean, obvious screens with a lightweight engine underneath so browsing feels instant and updating content stays stress-free.",
    howWeApplyIt: [
      "Clear headings and obvious buttons so customers never have to guess",
      "Clean, organized text blocks that take seconds for your team to update",
      "Fast-loading pages built without heavy clutter that slows down phones",
    ],
    stackTheme: "speed",
    stackTitle: "4-Layer Experience & Speed Stack",
    stackLayers: [
      {
        number: "01",
        label: "First-Glance Clarity",
        shortTag: "Zero Confusion",
        whatItDoes:
          "Shows what you offer and where to click in the very first few seconds.",
        clientBenefit:
          "More visitors stay on your site and actually reach out.",
        visualType: "clarity-view",
      },
      {
        number: "02",
        label: "Instant Tap Response",
        shortTag: "Smooth Actions",
        whatItDoes:
          "Every button, filter, and switch responds cleanly without page reloads.",
        clientBenefit:
          "Customers feel confidence because your brand feels modern and polished.",
        visualType: "fast-tap",
      },
      {
        number: "03",
        label: "Easy Content Edits",
        shortTag: "Simple Management",
        whatItDoes:
          "Service names, descriptions, and contacts live in clean plain-text lists.",
        clientBenefit:
          "You never need to hunt through messy code to change a sentence.",
        visualType: "easy-edit",
      },
      {
        number: "04",
        label: "Lightweight Engine",
        shortTag: "High Performance",
        whatItDoes:
          "Pages are pre-built for speed so phones open them almost immediately.",
        clientBenefit:
          "Faster mobile speed keeps customers engaged and helps Google rankings.",
        visualType: "speed-engine",
      },
    ],
  },
  {
    slug: "problem-first-process",
    number: "03",
    title: "Step-by-Step Problem Solving",
    shortTitle: "Clear Process",
    badge: "Clear Steps",
    summary:
      "We fix the real bottleneck first—mapping your workflow into clear steps before writing code so nothing gets wasted.",
    headline: "From your daily business headache to a working product in 4 clear steps.",
    whyItMatters:
      "Many projects fail because builders rush blindly or spend months in vague meetings. We pinpoint what slows your business down, draw a clear block map, build one block at a time, and launch cleanly.",
    howWeApplyIt: [
      "Start with your real business bottleneck instead of fancy buzzwords",
      "Break big ideas into small, visible blocks you can check early",
      "Test every step on desktop and mobile before going live",
    ],
    stackTheme: "process",
    stackTitle: "4-Step Delivery Stack",
    stackLayers: [
      {
        number: "01",
        label: "Listen & Spot the Problem",
        shortTag: "Step 1 • Clarity",
        whatItDoes:
          "We identify what customers struggle with or what manual work wastes your time.",
        clientBenefit:
          "You only pay to build features your business truly needs.",
        visualType: "step-listen",
      },
      {
        number: "02",
        label: "Draw the Block Map",
        shortTag: "Step 2 • Structure",
        whatItDoes:
          "We outline each screen, folder, and button cleanly before building.",
        clientBenefit:
          "You see the full picture clearly with zero surprises halfway through.",
        visualType: "step-map",
      },
      {
        number: "03",
        label: "Build & Check Block by Block",
        shortTag: "Step 3 • Execution",
        whatItDoes:
          "Each feature is built and tested separately so every piece works smoothly.",
        clientBenefit:
          "Fewer bugs and steady, visible progress you can click through.",
        visualType: "step-build",
      },
      {
        number: "04",
        label: "Launch & Hand Over",
        shortTag: "Step 4 • Live Value",
        whatItDoes:
          "We publish safely with search setup, speed checks, and clear instructions.",
        clientBenefit:
          "Your team starts getting real inquiries from day one.",
        visualType: "step-launch",
      },
    ],
  },
  {
    slug: "ownership-reliability",
    number: "04",
    title: "Clear Labels & Full Ownership",
    shortTitle: "Full Ownership",
    badge: "100% Yours",
    summary:
      "Every folder and file is named in plain language so any future developer understands it immediately—and you own 100% of it.",
    headline: "Readable like a tidy filing cabinet, and completely owned by your business.",
    whyItMatters:
      "You should never feel trapped with one freelancer because nobody else can read your code. We label everything clearly, run automated quality checks, and hand over all accounts directly to you.",
    howWeApplyIt: [
      "Folder and file names match the exact feature—no cryptic codes",
      "Automated checks catch broken links or typos before launch",
      "Domain, hosting, and source files stay registered under your name",
    ],
    stackTheme: "ownership",
    stackTitle: "4-Layer Ownership Stack",
    stackLayers: [
      {
        number: "01",
        label: "Plain Folder Labels",
        shortTag: "Easy to Read",
        whatItDoes:
          "Folders like /services, /contact, and /about tell anyone exactly where things live.",
        clientBenefit:
          "Any developer you hire later can understand the project in minutes.",
        visualType: "folder-labels",
      },
      {
        number: "02",
        label: "Automatic Safety Checks",
        shortTag: "Checked Before Launch",
        whatItDoes:
          "Built-in checks catch broken links, missing pages, or layout errors automatically.",
        clientBenefit:
          "Your live site stays reliable without sudden surprises.",
        visualType: "health-checks",
      },
      {
        number: "03",
        label: "Your Own Accounts",
        shortTag: "Domain & Hosting",
        whatItDoes:
          "Your website domain, cloud host, and email sit in accounts controlled by you.",
        clientBenefit:
          "You never lose access or get locked out by a middleman.",
        visualType: "client-keys",
      },
      {
        number: "04",
        label: "Complete Code Handover",
        shortTag: "Zero Lock-In",
        whatItDoes:
          "Full source code and clean setup notes belong completely to your business.",
        clientBenefit:
          "Total freedom to grow, host, or customize however you wish.",
        visualType: "full-handover",
      },
    ],
  },
];

export const DELIVERY_STAGES: DeliveryStage[] = [
  {
    step: "01",
    title: "Spot the Real Problem",
    summary:
      "We clarify what your customers need and what slows your business down before touching code.",
  },
  {
    step: "02",
    title: "Split Into Simple Blocks",
    summary:
      "Every page, button, and rule lives in its own tidy block so changes stay safe and easy.",
  },
  {
    step: "03",
    title: "Keep It Easy & Fast",
    summary:
      "Friendly screens on the outside paired with clean, fast-loading code underneath.",
  },
  {
    step: "04",
    title: "Hand Over 100% Ownership",
    summary:
      "Tested thoroughly, clearly labeled, and delivered completely under your accounts.",
  },
];

/**
 * Look up a single Why Choose Us pillar by URL slug.
 */
export function getApproachBySlug(slug: string): ApproachPillar | undefined {
  return APPROACH_PILLARS.find((item) => item.slug === slug);
}
