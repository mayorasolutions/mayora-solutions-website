/**
 * Services Data Module
 * Single source of truth for Mayora Solutions' business offerings.
 */

export type ServiceSlug =
  | "website"
  | "android"
  | "automation"
  | "hosting"
  | "seo"
  | "maintenance";

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  headline: string;
  description: string;
  scopeBadge: string;
  idealFor: string;
  deliverables: string[];
  process: ServiceProcessStep[];
  relatedApproachSlug: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "website",
    title: "Website Development",
    shortTitle: "Websites",
    tagline: "Fast business websites built to convert visitors into clients.",
    summary:
      "Corporate websites, landing pages, and web portals structured around clear content delivery and mobile speed.",
    headline: "Websites engineered so clients understand your offer in seconds.",
    description:
      "We split every web project into focused UI, content, and routing modules—eliminating bloated templates so your site loads instantly, reads clearly, and guides visitors to reach out.",
    scopeBadge: "Modular Architecture",
    idealFor: "Growing businesses, service firms, local brands, and product launches",
    deliverables: [
      "Responsive mobile-first pages with clean Apple-inspired curves",
      "Modular codebase organized clearly by folder, file, and function",
      "Pre-qualified inquiry & lead capture flows with instant validation",
      "Static-first rendering for fast loading and clean SEO structure",
    ],
    process: [
      {
        step: "01",
        title: "Map Core Content & Modules",
        detail:
          "Define the exact pages, business message, and conversion path before writing a line of code.",
      },
      {
        step: "02",
        title: "Build Module by Module",
        detail:
          "Develop layout, navigation, data, and interactive forms as independent, easy-to-read modules.",
      },
      {
        step: "03",
        title: "Validate & Launch Cleanly",
        detail:
          "Verify mobile responsiveness, type safety, and edge speed before full source handover.",
      },
    ],
    relatedApproachSlug: "modular-architecture",
  },
  {
    slug: "android",
    title: "Android Application",
    shortTitle: "Android Apps",
    tagline: "Dependable Android applications designed for everyday speed.",
    summary:
      "Focused mobile applications for customer bookings, service workflows, and reliable day-to-day operations.",
    headline: "Practical Android apps without unnecessary complexity.",
    description:
      "Each screen, state handler, and API connector is isolated into its own clean module. The result is a responsive Android app that is effortless to operate and maintain as your business grows.",
    scopeBadge: "Focused Modules",
    idealFor: "Service providers, retail storefronts, field teams, and clinics",
    deliverables: [
      "Intuitive Android interface tuned for one-handed speed",
      "Isolated data, caching, and API modules for offline resilience",
      "Signed APK / AAB release builds prepared for Google Play",
      "Clean, documented source code ready for future expansion",
    ],
    process: [
      {
        step: "01",
        title: "Isolate Core Workflows",
        detail:
          "Break the app into clear user screens and single-purpose business logic modules.",
      },
      {
        step: "02",
        title: "Build Runnable Early Builds",
        detail:
          "Deliver testable APK builds early so you experience real flows on an actual Android device.",
      },
      {
        step: "03",
        title: "Verify & Package for Release",
        detail:
          "Test across common screen sizes and prepare clean release artifacts for deployment.",
      },
    ],
    relatedApproachSlug: "readable-standards",
  },
  {
    slug: "automation",
    title: "Workflow Automation",
    shortTitle: "Automation",
    tagline: "Eliminate repetitive manual tasks across your daily tools.",
    summary:
      "Smart scripts, lead routing, automated alerts, and spreadsheet-to-API bridges that save hours every week.",
    headline: "Automate routine operations so your team focuses on real work.",
    description:
      "From instant inquiry notifications and scheduled reports to connecting forms, sheets, and webhooks, we build lightweight automation modules that run quietly and reliably.",
    scopeBadge: "Process Efficiency",
    idealFor: "Teams wasting time on manual copy-paste, follow-ups, and reporting",
    deliverables: [
      "Automated lead capture routing to email, sheets, or WhatsApp",
      "Scheduled data syncs, summaries, and webhook integrations",
      "Clear error handling with simple configuration files",
      "Modular scripts with zero heavy enterprise licensing",
    ],
    process: [
      {
        step: "01",
        title: "Spot Repetitive Bottlenecks",
        detail:
          "Identify manual handoffs and recurring tasks slowing your daily workflow.",
      },
      {
        step: "02",
        title: "Build Clean Automation Hooks",
        detail:
          "Connect APIs, triggers, and notifications in isolated, testable modules.",
      },
      {
        step: "03",
        title: "Monitor & Hand Over",
        detail:
          "Verify reliability across edge cases and provide simple controls to pause or adjust.",
      },
    ],
    relatedApproachSlug: "problem-first-process",
  },
  {
    slug: "hosting",
    title: "Hosting & Deployment",
    shortTitle: "Hosting",
    tagline: "Zero-downtime edge hosting, SSL security, and clean releases.",
    summary:
      "Managed cloud setup, custom domains, HTTPS certificates, global CDN caching, and automated Git deployments.",
    headline: "Reliable infrastructure you never have to worry about.",
    description:
      "We separate DNS, edge caching, SSL automation, and deployment pipelines into clear, repeatable configurations so updates go live smoothly without downtime or manual uploads.",
    scopeBadge: "Managed & Documented",
    idealFor: "Companies upgrading from slow shared hosting or launching new domains",
    deliverables: [
      "Custom domain DNS configuration with automatic HTTPS / SSL",
      "Global CDN edge caching and asset compression",
      "Automated Git-to-production deployment workflow",
      "Clear access credentials and backup recovery documentation",
    ],
    process: [
      {
        step: "01",
        title: "Audit Domain & Traffic Needs",
        detail:
          "Review existing DNS records, SSL setup, and performance bottlenecks without touching live traffic.",
      },
      {
        step: "02",
        title: "Configure Edge & CI Pipeline",
        detail:
          "Provision automated builds, preview URLs, and clean environment separation.",
      },
      {
        step: "03",
        title: "Cutover & Handover",
        detail:
          "Switch DNS smoothly and verify SSL, uptime checks, and owner permissions.",
      },
    ],
    relatedApproachSlug: "problem-first-process",
  },
  {
    slug: "seo",
    title: "SEO Optimization",
    shortTitle: "SEO",
    tagline: "Technical search readiness built cleanly into the architecture.",
    summary:
      "Core Web Vitals tuning, semantic HTML, structured JSON-LD schema, XML sitemaps, and search-focused page clarity.",
    headline: "Search visibility engineered from the code up.",
    description:
      "Search engines favor fast, clearly structured websites. We refine semantic headings, page speed, metadata modules, and schema markup so buyers find your business organically.",
    scopeBadge: "Technical & Structural",
    idealFor: "Businesses invisible on Google or losing leads to slow pages",
    deliverables: [
      "Core Web Vitals speed and render optimization",
      "Structured JSON-LD Organization, Service & FAQ schema",
      "Clean XML sitemap, robots directives, and canonical links",
      "Semantic heading hierarchy aligned to customer search intent",
    ],
    process: [
      {
        step: "01",
        title: "Technical Crawl Audit",
        detail:
          "Pinpoint render delays, missing metadata, broken headings, and indexing blockers.",
      },
      {
        step: "02",
        title: "Fix Structure & Speed",
        detail:
          "Implement clean semantic markup, optimized assets, and structured schema modules.",
      },
      {
        step: "03",
        title: "Verify Index Readiness",
        detail:
          "Submit clean sitemaps and validate Lighthouse and crawl health metrics.",
      },
    ],
    relatedApproachSlug: "ownership-reliability",
  },
  {
    slug: "maintenance",
    title: "Support & UI Refresh",
    shortTitle: "Maintenance",
    tagline: "Keep existing websites fast, modern, and trouble-free.",
    summary:
      "Low-to-moderate fixes, outdated UI cleanups, speed improvements, and steady updates for active business sites.",
    headline: "Modernize what you already have without rebuilding from scratch.",
    description:
      "Already have a website or tool that feels sluggish or dated? We step in to clean up layouts, fix broken flows, tighten mobile responsiveness, and keep your digital presence sharp.",
    scopeBadge: "Care & Modernization",
    idealFor: "Businesses needing reliable fixes, UI polish, or regular content updates",
    deliverables: [
      "Layout & mobile responsiveness cleanup for older sites",
      "Bug fixes, broken form repair, and dependency updates",
      "Image/script trimming for snappier page load speeds",
      "Clear monthly or on-demand support without bloat",
    ],
    process: [
      {
        step: "01",
        title: "Inspect Current Setup",
        detail:
          "Review your live pages, error logs, and layout issues to prioritize quick wins.",
      },
      {
        step: "02",
        title: "Clean & Modernize",
        detail:
          "Apply focused fixes, UI refinements, and speed upgrades without disrupting live users.",
      },
      {
        step: "03",
        title: "Document & Maintain",
        detail:
          "Keep everything tested, backed up, and straightforward for future updates.",
      },
    ],
    relatedApproachSlug: "readable-standards",
  },
];

/**
 * Look up a single service definition by its URL slug.
 */
export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
