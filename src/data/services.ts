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
    tagline: "Fast business websites built to turn visitors into clients.",
    summary:
      "Company websites, landing pages, and client portals built for clear reading and fast mobile loading.",
    headline: "Websites designed so clients understand your offer in seconds.",
    description:
      "We organize every page, menu, and contact form into clean, separate parts—skipping bulky templates so your site loads quickly, reads clearly, and guides visitors to contact you.",
    scopeBadge: "Clean Structure",
    idealFor: "Growing businesses, service firms, local brands, and product launches",
    deliverables: [
      "Mobile-friendly pages that look great on phones, tablets, and desktops",
      "Cleanly organized site files that are easy to update later",
      "Simple inquiry and contact forms that check entries right away",
      "Fast-loading pages built to show up clearly in search results",
    ],
    process: [
      {
        step: "01",
        title: "Plan Pages & Content",
        detail:
          "Agree on the exact pages, business message, and visitor path before building begins.",
      },
      {
        step: "02",
        title: "Build Section by Section",
        detail:
          "Create the layout, navigation, content, and contact forms in neat, separate pieces.",
      },
      {
        step: "03",
        title: "Test & Launch Smoothly",
        detail:
          "Check mobile display, page speed, and every button before handing everything over.",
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
      "Each screen, data store, and business rule is kept in its own neat part. The result is a smooth Android app that is easy to use and simple to update as your business grows.",
    scopeBadge: "Focused Parts",
    idealFor: "Service providers, retail storefronts, field teams, and clinics",
    deliverables: [
      "Easy-to-use Android screens designed for quick one-handed use",
      "Separate data and saving steps so the app still works when offline",
      "Ready-to-publish Android app files prepared for Google Play",
      "Clean, clearly written project files ready for future updates",
    ],
    process: [
      {
        step: "01",
        title: "Plan Everyday Screens",
        detail:
          "Map out the main user screens and keep each business task simple and separate.",
      },
      {
        step: "02",
        title: "Share Early Test Versions",
        detail:
          "Send working test versions early so you can try real screens on an Android phone.",
      },
      {
        step: "03",
        title: "Test & Prepare for Release",
        detail:
          "Check across popular phone sizes and package everything cleanly for launch.",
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
      "Smart helpers, inquiry routing, automatic alerts, and spreadsheet connections that save hours every week.",
    headline: "Automate routine tasks so your team focuses on real work.",
    description:
      "From instant inquiry alerts and daily summaries to connecting forms and spreadsheets, we build lightweight helpers that run quietly and reliably.",
    scopeBadge: "Process Efficiency",
    idealFor: "Teams wasting time on manual copy-paste, follow-ups, and reporting",
    deliverables: [
      "Automatic lead routing straight to email, spreadsheets, or WhatsApp",
      "Scheduled daily summaries, alerts, and smooth spreadsheet updates",
      "Clear error alerts with simple settings you can easily adjust",
      "Lightweight, reliable helpers with no costly monthly software fees",
    ],
    process: [
      {
        step: "01",
        title: "Spot Repetitive Tasks",
        detail:
          "Find manual copy-paste work and recurring handoffs slowing down your team.",
      },
      {
        step: "02",
        title: "Connect Your Daily Tools",
        detail:
          "Link your forms, spreadsheets, and notifications in clear, reliable steps.",
      },
      {
        step: "03",
        title: "Test & Hand Over",
        detail:
          "Check real-world reliability and leave you with simple controls to pause or adjust.",
      },
    ],
    relatedApproachSlug: "problem-first-process",
  },
  {
    slug: "hosting",
    title: "Hosting & Deployment",
    shortTitle: "Hosting",
    tagline: "Reliable website hosting, security locks, and smooth updates.",
    summary:
      "Managed online hosting, custom web addresses, security certificates, fast global delivery, and smooth site updates.",
    headline: "Reliable hosting you never have to worry about.",
    description:
      "We organize your web address settings, fast page delivery, security certificates, and publishing steps cleanly so updates go live without downtime or manual uploads.",
    scopeBadge: "Managed & Documented",
    idealFor: "Companies upgrading from slow shared hosting or launching new domains",
    deliverables: [
      "Custom web address setup with automatic security protection (HTTPS)",
      "Fast worldwide page delivery so visitors load your site quickly anywhere",
      "Smooth, automatic publishing whenever your website is updated",
      "Clear account access details and simple backup recovery steps",
    ],
    process: [
      {
        step: "01",
        title: "Review Address & Hosting",
        detail:
          "Check your current web address, security setup, and speed without interrupting your live site.",
      },
      {
        step: "02",
        title: "Set Up Fast Hosting",
        detail:
          "Prepare automatic publishing, private preview links, and clean live settings.",
      },
      {
        step: "03",
        title: "Switch Over & Verify",
        detail:
          "Connect your web address smoothly and confirm security, uptime, and full owner access.",
      },
    ],
    relatedApproachSlug: "problem-first-process",
  },
  {
    slug: "seo",
    title: "SEO Optimization",
    shortTitle: "SEO",
    tagline: "Clear search readiness built right into your website.",
    summary:
      "Page speed tuning, clear page headings, structured business details for Google, site maps, and search-friendly wording.",
    headline: "Search visibility built from the ground up.",
    description:
      "Search engines reward fast, clearly organized websites. We improve your page headings, loading speed, page summaries, and business info tags so customers find you naturally.",
    scopeBadge: "Search Ready",
    idealFor: "Businesses invisible on Google or losing leads to slow pages",
    deliverables: [
      "Faster page loading and smoother visual display on phones and desktops",
      "Clear business, service, and FAQ details formatted for Google search",
      "Clean site maps and search engine instructions so every right page gets listed",
      "Clear page titles and headings matched to what customers actually search for",
    ],
    process: [
      {
        step: "01",
        title: "Check Search Health",
        detail:
          "Find slow-loading pages, missing page titles, messy headings, and anything blocking Google.",
      },
      {
        step: "02",
        title: "Improve Speed & Structure",
        detail:
          "Clean up page headings, shrink heavy images, and add clear business details for search engines.",
      },
      {
        step: "03",
        title: "Confirm Search Readiness",
        detail:
          "Submit updated site maps and double-check overall speed and search health.",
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
      "Low-to-moderate fixes, outdated design cleanups, speed improvements, and steady updates for active business sites.",
    headline: "Modernize what you already have without rebuilding from scratch.",
    description:
      "Already have a website or tool that feels slow or outdated? We step in to clean up layouts, fix broken buttons or forms, improve mobile display, and keep your online presence sharp.",
    scopeBadge: "Care & Modernization",
    idealFor: "Businesses needing reliable fixes, design polish, or regular content updates",
    deliverables: [
      "Cleaner layouts and better mobile display for older websites",
      "Bug fixes, broken form repairs, and routine software updates",
      "Image and page cleanup for noticeably faster loading speeds",
      "Simple monthly or on-demand support without unnecessary extras",
    ],
    process: [
      {
        step: "01",
        title: "Review Current Site",
        detail:
          "Check your live pages, broken links, and layout issues to spot the quickest improvements.",
      },
      {
        step: "02",
        title: "Fix & Refresh",
        detail:
          "Apply targeted repairs, cleaner visuals, and speed upgrades without interrupting visitors.",
      },
      {
        step: "03",
        title: "Keep Everything Healthy",
        detail:
          "Leave your site tested, backed up, and easy to update going forward.",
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
