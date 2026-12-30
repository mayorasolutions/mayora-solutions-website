"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Globe, Search } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import type { ApproachPillar } from "@/data/approach";

interface SerpPreset {
  id: string;
  label: string;
  domain: string;
  title: string;
  description: string;
  schemaType: string;
}

const SERP_PRESETS: SerpPreset[] = [
  {
    id: "clinic",
    label: "Dental Clinic",
    domain: "https://harborcaredental.example › appointments",
    title: "Harbor Care Dental — Family & Cosmetic Dentistry",
    description:
      "Same-week dental checkups, cleanings, and transparent care plans. Book online in under a minute.",
    schemaType: "Dentist / LocalBusiness",
  },
  {
    id: "retail",
    label: "Home & Retail",
    domain: "https://koragoods.example › catalog",
    title: "Kora Home Goods — Minimal Living & Workspace Essentials",
    description:
      "Browse clean modular furniture, lighting, and everyday accessories with direct store pickup.",
    schemaType: "Store / Product",
  },
  {
    id: "b2b",
    label: "B2B Software",
    domain: "https://mayorasolution.com › services",
    title: "Mayora Solutions — Modular Websites, Apps & Technical SEO",
    description:
      "Engineering-first software studio turning business vision into fast, maintainable digital products.",
    schemaType: "ProfessionalService",
  },
];

const VITALS = [
  { label: "Performance", score: 99 },
  { label: "SEO Structure", score: 100 },
  { label: "Accessibility", score: 98 },
  { label: "Best Practices", score: 100 },
];

function ScoreRing({ label, score }: { label: string; score: number }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center rounded-2xl border border-black/[0.08] bg-white p-3.5 text-center">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="#ECECF0"
            strokeWidth="5"
          />
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <span className="absolute text-[14px] font-extrabold text-[#0A0A0A]">
          {score}
        </span>
      </div>
      <p className="mt-1.5 text-[11.5px] font-bold text-[#66666B]">{label}</p>
    </div>
  );
}

interface SeoWorkbenchExperienceProps {
  service: ServiceItem;
  relatedApproach?: ApproachPillar;
}

/**
 * SeoWorkbenchExperience
 * Editorial search & speed lab tailored for SEO Optimization:
 * features an interactive Google Search Result (SERP) snippet previewer,
 * circular Core Web Vitals rings, and compact technical deliverables tabs.
 */
export function SeoWorkbenchExperience({
  service,
  relatedApproach,
}: SeoWorkbenchExperienceProps) {
  const [presetId, setPresetId] = useState<string>(SERP_PRESETS[0].id);
  const [titleInput, setTitleInput] = useState<string>(SERP_PRESETS[0].title);
  const [descInput, setDescInput] = useState<string>(
    SERP_PRESETS[0].description
  );
  const [infoTab, setInfoTab] = useState<"deliverables" | "workflow">(
    "deliverables"
  );

  const activePreset =
    SERP_PRESETS.find((item) => item.id === presetId) ?? SERP_PRESETS[0];

  const handleSelectPreset = (preset: SerpPreset) => {
    setPresetId(preset.id);
    setTitleInput(preset.title);
    setDescInput(preset.description);
  };

  return (
    <section className="flex min-h-[calc(100dvh-3.5rem)] items-center bg-white px-5 py-6 sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        {/* Top Editorial Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] px-3 py-1 text-[12px] font-bold text-[#0A0A0A] hover:bg-[#ECECF0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Services
            </Link>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-3xl">
              {service.title}
            </h1>
            <span className="hidden rounded-full bg-[#F5F5F7] px-3 py-1 text-[11.5px] font-bold text-[#66666B] sm:inline-block">
              Search Readiness Lab
            </span>
          </div>

          <Link
            href="/contact?service=seo"
            className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-[13.5px] font-bold text-white hover:bg-[#1D1D1F]"
          >
            Optimize Your Site
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Main Search Preview + Gauges Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Live Google SERP Preview & Editor */}
          <div className="rounded-[28px] border border-black/[0.08] bg-[#F5F5F7]/75 p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
                <Search className="h-3.5 w-3.5 text-[#0A0A0A]" />
                Live Google Search Preview
              </p>

              <div className="flex flex-wrap gap-1.5">
                {SERP_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`rounded-full px-3 py-1 text-[11.5px] font-bold transition-colors ${
                      preset.id === presetId
                        ? "bg-[#0A0A0A] text-white"
                        : "bg-white text-[#66666B] ring-1 ring-black/[0.08] hover:text-[#0A0A0A]"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Authentic Search Snippet Card */}
            <div className="mt-4 rounded-2xl border border-black/[0.08] bg-white p-5 shadow-2xs">
              <div className="flex items-center gap-2 text-[12px] text-[#4D5156]">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F5F5F7]">
                  <Globe className="h-3.5 w-3.5 text-[#0A0A0A]" />
                </span>
                <span className="truncate font-medium">
                  {activePreset.domain}
                </span>
              </div>
              <p className="mt-1.5 text-[19px] font-semibold leading-snug text-[#1A0DAB]">
                {titleInput || "Enter a page title..."}
              </p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#4D5156]">
                {descInput || "Enter a clear search description..."}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 border-t border-black/[0.05] pt-2.5 text-[11px] font-bold text-[#66666B]">
                <span>Schema: {activePreset.schemaType}</span>
                <span>•</span>
                <span>sitemap.xml indexed</span>
              </div>
            </div>

            {/* Live Title & Description Editors */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between text-[11.5px] font-bold text-[#66666B]">
                  <label htmlFor="seo-title-input">Meta Title</label>
                  <span>{titleInput.length}/60 chars</span>
                </div>
                <input
                  id="seo-title-input"
                  type="text"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-black/[0.08] bg-white px-3 py-2 text-[13px] font-semibold text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[11.5px] font-bold text-[#66666B]">
                  <label htmlFor="seo-desc-input">Meta Description</label>
                  <span>{descInput.length}/160 chars</span>
                </div>
                <input
                  id="seo-desc-input"
                  type="text"
                  value={descInput}
                  onChange={(e) => setDescInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-black/[0.08] bg-white px-3 py-2 text-[13px] font-semibold text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Right: Circular Lighthouse Gauges + Info Tabs */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {VITALS.map((v) => (
                <ScoreRing key={v.label} label={v.label} score={v.score} />
              ))}
            </div>

            <div className="rounded-[24px] border border-black/[0.08] bg-[#F5F5F7]/75 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex rounded-full border border-black/[0.08] bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setInfoTab("deliverables")}
                    className={`rounded-full px-3 py-1 text-[11.5px] font-bold ${
                      infoTab === "deliverables"
                        ? "bg-[#0A0A0A] text-white"
                        : "text-[#66666B]"
                    }`}
                  >
                    What You Get
                  </button>
                  <button
                    type="button"
                    onClick={() => setInfoTab("workflow")}
                    className={`rounded-full px-3 py-1 text-[11.5px] font-bold ${
                      infoTab === "workflow"
                        ? "bg-[#0A0A0A] text-white"
                        : "text-[#66666B]"
                    }`}
                  >
                    Workflow
                  </button>
                </div>

                {relatedApproach && (
                  <Link
                    href={`/approach/${relatedApproach.slug}`}
                    className="text-[11.5px] font-bold text-[#0A0A0A] hover:underline"
                  >
                    {relatedApproach.shortTitle} →
                  </Link>
                )}
              </div>

              {infoTab === "deliverables" ? (
                <ul className="mt-3.5 space-y-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13px] font-semibold text-[#0A0A0A]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0A0A0A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-3.5 space-y-2">
                  {service.process.map((step) => (
                    <div
                      key={step.step}
                      className="rounded-xl border border-black/[0.06] bg-white px-3 py-2"
                    >
                      <p className="text-[12.5px] font-extrabold text-[#0A0A0A]">
                        <span className="mr-1.5 text-[#0A0A0A]">{step.step}</span>
                        {step.title}
                      </p>
                      <p className="text-[11.5px] text-[#66666B]">{step.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
