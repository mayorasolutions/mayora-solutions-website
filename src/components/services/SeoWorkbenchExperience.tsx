"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Globe, Search } from "lucide-react";
import type { ServiceItem } from "@/data/services";

const PRESETS = [
  {
    id: "clinic",
    label: "Clinic",
    url: "harborcaredental.com",
    title: "Harbor Care Dental — Family Checkups & Care",
    summary:
      "Same-week dental checkups and transparent care plans. Book your visit online in seconds.",
  },
  {
    id: "shop",
    label: "Shop",
    url: "koragoods.com",
    title: "Kora Home Goods — Everyday Living & Desk Gear",
    summary:
      "Browse furniture, lighting, and daily accessories with fast local delivery.",
  },
  {
    id: "office",
    label: "Business",
    url: "mayorasolutions.com",
    title: "Mayora Solutions — Websites, Apps & Google SEO",
    summary:
      "Simple, fast websites and mobile apps built to help local businesses grow.",
  },
];

function ScoreRing({ label, score }: { label: string; score: number }) {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-black/[0.08] bg-[#F5F5F7]/75 px-4 py-3">
      <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
        <svg className="h-14 w-14 -rotate-90" viewBox="0 0 60 60">
          <circle
            cx="30"
            cy="30"
            r={radius}
            fill="none"
            stroke="#E5E5EA"
            strokeWidth="5"
          />
          <circle
            cx="30"
            cy="30"
            r={radius}
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <span className="absolute text-[13px] font-extrabold text-[#0A0A0A]">
          {score}
        </span>
      </div>
      <p className="text-[13.5px] font-extrabold text-[#0A0A0A]">{label}</p>
    </div>
  );
}

interface SeoWorkbenchExperienceProps {
  service: ServiceItem;
}

/**
 * SeoWorkbenchExperience
 * Short, single-screen Google Search preview showing how businesses appear
 * clearly on Google with high load speed and readiness scores.
 */
export function SeoWorkbenchExperience({
  service,
}: SeoWorkbenchExperienceProps) {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const active = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  return (
    <section className="flex min-h-[calc(100dvh-3.5rem)] items-center bg-white px-5 py-6 sm:px-8">
      <div className="mx-auto w-full max-w-4xl rounded-[28px] border border-black/[0.08] bg-[#F5F5F7]/70 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Link
              href="/#services"
              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[12px] font-bold text-[#0A0A0A] ring-1 ring-black/[0.08] hover:bg-[#ECECF0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Services
            </Link>
            <h1 className="text-xl font-extrabold text-[#0A0A0A] sm:text-2xl">
              {service.title}
            </h1>
          </div>

          <Link
            href="/?service=seo#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-5 py-2 text-[13px] font-bold text-white hover:bg-[#1D1D1F]"
          >
            Get SEO
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <p className="mt-3 text-[14.5px] font-medium text-[#66666B]">
          See how your business shows up cleanly on Google search.
        </p>

        {/* Simple Business Preset Pills */}
        <div className="mt-4 inline-flex flex-wrap gap-1.5 rounded-full border border-black/[0.08] bg-white p-1">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setPresetId(preset.id)}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-bold transition-colors ${
                preset.id === active.id
                  ? "bg-[#0A0A0A] text-white"
                  : "text-[#66666B] hover:text-[#0A0A0A]"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Live Google Search Result Card */}
        <div className="mt-4 rounded-2xl border border-black/[0.08] bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 text-[12px] text-[#4D5156]">
            <Search className="h-3.5 w-3.5 text-[#0A0A0A]" />
            <Globe className="h-3.5 w-3.5 text-[#66666B]" />
            <span className="font-medium">{active.url}</span>
          </div>
          <p className="mt-2 text-[18px] font-semibold leading-snug text-[#1A0DAB]">
            {active.title}
          </p>
          <p className="mt-1 text-[13.5px] leading-relaxed text-[#4D5156]">
            {active.summary}
          </p>
          <p className="mt-3 border-t border-black/[0.05] pt-2.5 text-[11.5px] font-bold text-[#0A0A0A]">
            Ready for Google Search ✓ • Easy to Read on Phones ✓
          </p>
        </div>

        {/* 2 Simple Score Rings */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ScoreRing label="Load Speed" score={99} />
          <ScoreRing label="Google Ready" score={100} />
        </div>
      </div>
    </section>
  );
}
