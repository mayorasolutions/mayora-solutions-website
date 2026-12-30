/**
 * Corporate Identity, Commitments & FAQ Data Module
 * Centralizes company details, corporate trust guarantees, and FAQs.
 */

export interface CorporateFaqItem {
  question: string;
  answer: string;
}

export interface CorporateCommitment {
  title: string;
  detail: string;
}

export const COMPANY_INFO = {
  name: "Mayora Solutions",
  quote: "vision to VALUE",
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact.mayorasolutions@gmail.com",
  web3FormsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
  domain: "https://mayorasolutions.vercel.app",
  foundedYear: "2026",
  positioning:
    "An engineering-first freelance software studio turning business ideas into modular, fast, and maintainable digital products.",
};

export const CORPORATE_COMMITMENTS: CorporateCommitment[] = [
  {
    title: "Honest Positioning",
    detail:
      "We never invent fake client logos or inflated numbers. You work directly with the builders who architect and write your software.",
  },
  {
    title: "Modular By Default",
    detail:
      "Every feature is isolated into clean folders, files, and single-responsibility functions—easy to inspect, test, and grow.",
  },
  {
    title: "100% Client Ownership",
    detail:
      "Your business keeps full ownership of source repositories, domains, SSL certificates, and cloud hosting accounts.",
  },
  {
    title: "Speed Without Bloat",
    detail:
      "Static-first rendering, optimized assets, and clean typography deliver instant page loads for your customers.",
  },
];

export const CORPORATE_FAQS: CorporateFaqItem[] = [
  {
    question: "How do you start a project if we only have a rough idea?",
    answer:
      "We begin by isolating the core problem your business wants solved, map it into clear modules (pages, workflows, hosting, and SEO), and share a concrete scope and timeline before writing code.",
  },
  {
    question: "Why does modular code matter for a business owner?",
    answer:
      "Modular code lowers long-term maintenance costs. Because every feature lives in its own clean folder and single-purpose function, future updates take hours instead of risky rewrites—and any developer can read it immediately.",
  },
  {
    question: "Who owns the website, Android app code, and hosting?",
    answer:
      "You do. Everything is delivered with full source code, deployment setup under your accounts, and zero proprietary lock-in.",
  },
  {
    question: "What services can we combine in one engagement?",
    answer:
      "You can start with a single focus—such as Website Development, Android Application, Hosting Setup, or Technical SEO—or combine all four for a unified launch.",
  },
];
