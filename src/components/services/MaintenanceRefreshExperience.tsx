"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

interface RepairComparison {
  id: string;
  label: string;
  beforeBadge: string;
  beforeTitle: string;
  beforeDetail: string;
  beforeAction: string;
  afterTitle: string;
  afterDetail: string;
  afterAction: string;
}

const REPAIR_COMPARISONS: RepairComparison[] = [
  {
    id: "mobile",
    label: "Phone Friendly",
    beforeBadge: "Cramped Layout",
    beforeTitle: "Text overflows and buttons shrink on small screens.",
    beforeDetail: "Visitors have to pinch and zoom to read basic info.",
    beforeAction: "Hard to tap link",
    afterTitle: "Clean layout that fits every phone screen.",
    afterDetail: "Clear headings, simple spacing, and comfortable tap buttons.",
    afterAction: "Works on any screen ->",
  },
  {
    id: "speed",
    label: "Faster Photos",
    beforeBadge: "Slow Loading",
    beforeTitle: "Heavy images delay the whole page from opening.",
    beforeDetail: "Visitors wait several seconds staring at blank boxes.",
    beforeAction: "Slow media load",
    afterTitle: "Lightweight images that open right away.",
    afterDetail: "Crisp photos sized cleanly for fast loading on mobile data.",
    afterAction: "Instant page speed ->",
  },
  {
    id: "clean",
    label: "Cleaner Look",
    beforeBadge: "Cluttered Design",
    beforeTitle: "Crowded boxes and mismatched fonts confuse visitors.",
    beforeDetail: "Important service details get buried in messy text.",
    beforeAction: "Outdated layout",
    afterTitle: "Modern spacing, clear words, and sharp contrast.",
    afterDetail: "Every section guides customers straight to what matters.",
    afterAction: "Clean reading flow ->",
  },
  {
    id: "contact",
    label: "Working Contact",
    beforeBadge: "Broken Form",
    beforeTitle: "Inquiries fail silently or go to an unchecked inbox.",
    beforeDetail: "Potential clients leave because they cannot reach you.",
    beforeAction: "Broken submit button",
    afterTitle: "Reliable email delivery on every form submission.",
    afterDetail: "Simple 3-field contact form routed straight to your inbox.",
    afterAction: "Working Contact Button ->",
  },
];

interface MaintenanceRefreshExperienceProps {
  service: ServiceItem;
}

/**
 * MaintenanceRefreshExperience
 * Responsive Before / After comparison showcasing Support & UI Refresh.
 * Uses a clean toggle on mobile viewports so text never clips or overlaps,
 * and a full 0%-100% slider on desktop/tablet screens.
 */
export function MaintenanceRefreshExperience({
  service,
}: MaintenanceRefreshExperienceProps) {
  const [splitPercent, setSplitPercent] = useState(50);
  const [mobileView, setMobileView] = useState<"after" | "before">("after");
  const [activeId, setActiveId] = useState(REPAIR_COMPARISONS[0].id);

  const active =
    REPAIR_COMPARISONS.find((item) => item.id === activeId) ??
    REPAIR_COMPARISONS[0];

  const selectFix = (id: string) => {
    setActiveId(id);
    setSplitPercent(50);
  };

  return (
    <section className="bg-[#F5F5F7]/70 px-4 py-6 sm:flex sm:min-h-[calc(100dvh-3.5rem)] sm:items-center sm:px-8 sm:py-8">
      <div className="mx-auto w-full max-w-4xl rounded-[24px] border border-black/[0.08] bg-white p-4.5 shadow-xs sm:rounded-[28px] sm:p-8">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/#services"
              className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] px-3 py-1 text-[12px] font-bold text-[#0A0A0A] hover:bg-[#ECECF0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Services
            </Link>
            <h1 className="text-[19px] font-extrabold tracking-tight text-[#0A0A0A] sm:text-2xl">
              {service.title}
            </h1>
          </div>

          <Link
            href="/?service=maintenance#contact"
            className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4.5 py-2 text-[12.5px] font-bold text-white hover:bg-[#1D1D1F] sm:px-5 sm:text-[13px]"
          >
            Refresh Your Site
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <p className="mt-2.5 text-[13.5px] font-medium leading-snug text-[#66666B] sm:mt-3 sm:text-[14.5px]">
          Compare an outdated site issue with a clean Mayora Solutions refresh.
        </p>

        {/* Mobile View (< 640px): Clean Before / After Switcher (Zero Overlap) */}
        <div className="mt-4 sm:hidden">
          <div className="inline-grid w-full grid-cols-2 rounded-full bg-[#F5F5F7] p-1">
            <button
              type="button"
              onClick={() => setMobileView("before")}
              className={`rounded-full py-1.5 text-[12.5px] font-bold transition-colors ${
                mobileView === "before"
                  ? "bg-[#0A0A0A] text-white"
                  : "text-[#66666B]"
              }`}
            >
              Before
            </button>
            <button
              type="button"
              onClick={() => setMobileView("after")}
              className={`rounded-full py-1.5 text-[12.5px] font-bold transition-colors ${
                mobileView === "after"
                  ? "bg-[#0A0A0A] text-white"
                  : "text-[#66666B]"
              }`}
            >
              After • Refreshed
            </button>
          </div>

          {mobileView === "before" ? (
            <div
              className="mt-3 rounded-2xl border border-black/[0.08] bg-[#EAE7DF] p-4 text-[#3F3F3F]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              <span className="inline-flex items-center gap-1.5 rounded bg-[#FEE2E2] px-2.5 py-1 font-sans text-[11px] font-bold text-[#991B1B]">
                <AlertTriangle className="h-3 w-3" />
                Before • {active.beforeBadge}
              </span>
              <div className="mt-3 border-2 border-dashed border-[#A8A29E] bg-[#F5F5F4] p-3">
                <p className="text-[16px] font-bold leading-snug">
                  {active.beforeTitle}
                </p>
                <p className="mt-1.5 text-[13px] leading-snug">
                  {active.beforeDetail}
                </p>
              </div>
              <p className="mt-3 font-sans text-[11.5px] font-semibold text-[#78716C]">
                Status: {active.beforeAction}
              </p>
            </div>
          ) : (
            <div className="mt-3 rounded-2xl border border-black/[0.08] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[11px] font-extrabold text-[#0A0A0A]">
                  <Sparkles className="h-3 w-3" />
                  After • {active.label}
                </span>
                <span className="rounded-full bg-[#EAF8EE] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
                  Fixed ✓
                </span>
              </div>
              <p className="mt-3 text-[17.5px] font-extrabold leading-snug tracking-tight text-[#0A0A0A]">
                {active.afterTitle}
              </p>
              <p className="mt-1.5 text-[13px] font-medium leading-snug text-[#66666B]">
                {active.afterDetail}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-3.5 py-1.5 text-[12px] font-bold text-white">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {active.afterAction}
              </span>
            </div>
          )}
        </div>

        {/* Desktop & Tablet View (>= 640px): Full 0%-100% Before / After Slider */}
        <div className="hidden sm:block">
          <div className="relative mt-4 min-h-[260px] w-full overflow-hidden rounded-2xl border border-black/[0.08]">
            {/* AFTER Layer */}
            <div className="flex h-full min-h-[260px] w-full flex-col justify-between bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 py-1 text-[11px] font-extrabold text-[#0A0A0A]">
                  <Sparkles className="h-3 w-3 text-[#0A0A0A]" />
                  After • {active.label}
                </span>
                <span className="rounded-full bg-[#EAF8EE] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
                  Fast & Simple ✓
                </span>
              </div>

              <div className="my-4 max-w-2xl">
                <p className="text-[22px] font-extrabold leading-snug tracking-tight text-[#0A0A0A]">
                  {active.afterTitle}
                </p>
                <p className="mt-1.5 text-[14px] font-medium text-[#66666B]">
                  {active.afterDetail}
                </p>
              </div>

              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-[12px] font-bold text-white">
                {active.afterAction}
              </span>
            </div>

            {/* BEFORE Layer (0% to 100% full sweep) */}
            <div
              className="absolute inset-0 bg-[#EAE7DF]"
              style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            >
              <div
                className="flex h-full w-full flex-col justify-between p-6 text-[#3F3F3F]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#FEE2E2] px-2.5 py-1 font-sans text-[11px] font-bold text-[#991B1B]">
                    <AlertTriangle className="h-3 w-3" />
                    Before • {active.beforeBadge}
                  </span>
                </div>

                <div className="my-4 max-w-2xl border-2 border-dashed border-[#A8A29E] bg-[#F5F5F4] p-4">
                  <p className="text-[19px] font-bold leading-snug">
                    {active.beforeTitle}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-snug">
                    {active.beforeDetail}
                  </p>
                </div>

                <p className="font-sans text-[11.5px] font-semibold text-[#78716C]">
                  Needs Cleanup • {active.beforeAction}
                </p>
              </div>
            </div>

            {splitPercent > 0 && splitPercent < 100 && (
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#0A0A0A]"
                style={{ left: `${splitPercent}%` }}
                aria-hidden="true"
              />
            )}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#0A0A0A]" />
            <input
              type="range"
              min={0}
              max={100}
              value={splitPercent}
              aria-label="Slide between before and after view"
              onChange={(e) => setSplitPercent(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-[#0A0A0A]"
            />
          </div>
        </div>

        {/* Shared Fix Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {REPAIR_COMPARISONS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => selectFix(chip.id)}
              className={`rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-colors sm:py-1 ${
                chip.id === activeId
                  ? "bg-[#0A0A0A] text-white"
                  : "bg-[#F5F5F7] text-[#66666B] hover:text-[#0A0A0A]"
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
