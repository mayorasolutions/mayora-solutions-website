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
import type { ApproachPillar } from "@/data/approach";

interface MaintenanceRefreshExperienceProps {
  service: ServiceItem;
  relatedApproach?: ApproachPillar;
}

const REPAIR_CHIPS = [
  {
    id: "mobile",
    label: "Fix Mobile Layout",
    note: "Clean responsive grid alignment",
  },
  {
    id: "speed",
    label: "Compress Heavy Assets",
    note: "Instant static page load",
  },
  {
    id: "type",
    label: "Modernize Typography",
    note: "Readable Nunito hierarchy",
  },
  {
    id: "forms",
    label: "Repair Broken Forms",
    note: "Validated inquiry & WhatsApp CTA",
  },
];

/**
 * MaintenanceRefreshExperience
 * Interactive Before / After visual comparison studio tailored for
 * Support & UI Refresh: lets visitors slide between an outdated cluttered
 * legacy layout and a crisp modernized Mayora UI.
 */
export function MaintenanceRefreshExperience({
  service,
  relatedApproach,
}: MaintenanceRefreshExperienceProps) {
  const [splitPercent, setSplitPercent] = useState<number>(52);
  const [activeChip, setActiveChip] = useState<string>(REPAIR_CHIPS[0].id);
  const [bottomTab, setBottomTab] = useState<"deliverables" | "workflow">(
    "deliverables"
  );

  const selectedFix =
    REPAIR_CHIPS.find((c) => c.id === activeChip) ?? REPAIR_CHIPS[0];

  return (
    <section className="flex min-h-[calc(100dvh-3.5rem)] items-center bg-[#F5F5F7]/70 px-5 py-6 sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        {/* Top Transformation Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-white px-3 py-1 text-[12px] font-bold text-[#0A0A0A] hover:bg-[#ECECF0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Services
            </Link>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-3xl">
              {service.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="hidden items-center gap-1 rounded-full border border-black/[0.08] bg-white p-1 sm:inline-flex">
              {[
                { label: "Legacy", val: 85 },
                { label: "50 / 50", val: 50 },
                { label: "Refreshed", val: 15 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setSplitPercent(preset.val)}
                  className="rounded-full px-3 py-1 text-[11.5px] font-bold text-[#66666B] hover:bg-[#F5F5F7] hover:text-[#0A0A0A]"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <Link
              href="/contact?service=maintenance"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-[13.5px] font-bold text-white hover:bg-[#1D1D1F]"
            >
              Refresh Your Site
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Interactive Before / After Comparison Frame */}
        <div className="mt-5 overflow-hidden rounded-[28px] border border-black/[0.1] bg-white p-4 shadow-sm sm:p-5">
          <div className="relative h-[265px] w-full overflow-hidden rounded-2xl border border-black/[0.08]">
            {/* AFTER Layer (Full Background — Clean Modernized Mayora UI) */}
            <div className="flex h-full w-full flex-col justify-between bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 py-1 text-[11.5px] font-extrabold text-[#0A0A0A]">
                  <Sparkles className="h-3.5 w-3.5 text-[#0A0A0A]" />
                  After • Clean Mayora Solutions Refresh
                </span>
                <span className="rounded-full bg-[#EAF8EE] px-3 py-1 text-[11.5px] font-bold text-[#15803D]">
                  Fast Static Render ✓
                </span>
              </div>

              <div className="my-auto grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-8">
                  <p className="text-[22px] font-extrabold tracking-tight text-[#0A0A0A] sm:text-[26px]">
                    Clear headline, crisp spacing & instant action.
                  </p>
                  <p className="mt-1.5 text-[13.5px] font-medium text-[#66666B]">
                    Active highlight: {selectedFix.label} — {selectedFix.note}.
                  </p>
                </div>
                <div className="sm:col-span-4 sm:text-right">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-[13px] font-bold text-white">
                    Contact Ready
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11.5px] font-bold text-[#66666B]">
                <span>0 Layout Shifts</span>
                <span>•</span>
                <span>Mobile Responsive</span>
                <span>•</span>
                <span>Validated Forms</span>
              </div>
            </div>

            {/* BEFORE Layer (Clipped by Slider — Cluttered Legacy Site) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-[#0A0A0A] bg-[#EAE7DF]"
              style={{ width: `${splitPercent}%` }}
            >
              <div
                className="flex h-full min-w-[680px] flex-col justify-between p-6 text-[#3F3F3F]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#FEE2E2] px-2.5 py-1 font-sans text-[11px] font-bold text-[#991B1B]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Before • Outdated Legacy Site
                  </span>
                  <span className="font-mono text-[11px] text-[#991B1B]">
                    Slow 4.2s Assets
                  </span>
                </div>

                <div className="my-auto space-y-2 border-2 border-dashed border-[#A8A29E] bg-[#F5F5F4] p-4">
                  <p className="text-[19px] font-bold leading-tight">
                    Welcome To Our Official Company Website Portal Page...
                  </p>
                  <p className="text-[13px]">
                    Cramped text blocks, unoptimized PNGs, broken mobile tables, and outdated contact links that drive customers away.
                  </p>
                  <div className="flex gap-2 pt-1 font-sans text-[11px]">
                    <span className="border border-black/30 bg-gray-200 px-2 py-0.5">
                      Click_Here_Old.html
                    </span>
                    <span className="border border-black/30 bg-gray-200 px-2 py-0.5">
                      Form Error 500
                    </span>
                  </div>
                </div>

                <p className="font-sans text-[11px] font-semibold text-[#78716C]">
                  Legacy Viewport Overflow • Missing Mobile Breakpoints
                </p>
              </div>
            </div>
          </div>

          {/* Drag Range Control + Repair Chips */}
          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-3">
              <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#0A0A0A]" />
              <input
                type="range"
                min={5}
                max={95}
                value={splitPercent}
                aria-label="Slide between before and after view"
                onChange={(e) => setSplitPercent(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-[#0A0A0A]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {REPAIR_CHIPS.map((chip) => {
                const active = chip.id === activeChip;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => {
                      setActiveChip(chip.id);
                      setSplitPercent(25);
                    }}
                    className={`rounded-full px-3 py-1 text-[11.5px] font-bold transition-colors ${
                      active
                        ? "bg-[#0A0A0A] text-white"
                        : "bg-[#F5F5F7] text-[#66666B] hover:text-[#0A0A0A]"
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Compact Deliverables / Workflow Bar */}
        <div className="mt-4 rounded-[22px] border border-black/[0.08] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-full bg-[#F5F5F7] p-1">
              <button
                type="button"
                onClick={() => setBottomTab("deliverables")}
                className={`rounded-full px-3.5 py-1 text-[12px] font-bold ${
                  bottomTab === "deliverables"
                    ? "bg-[#0A0A0A] text-white"
                    : "text-[#66666B]"
                }`}
              >
                What You Get
              </button>
              <button
                type="button"
                onClick={() => setBottomTab("workflow")}
                className={`rounded-full px-3.5 py-1 text-[12px] font-bold ${
                  bottomTab === "workflow"
                    ? "bg-[#0A0A0A] text-white"
                    : "text-[#66666B]"
                }`}
              >
                Refresh Workflow
              </button>
            </div>

            {relatedApproach && (
              <Link
                href={`/approach/${relatedApproach.slug}`}
                className="text-[12px] font-bold text-[#0A0A0A] hover:underline"
              >
                Standard: {relatedApproach.shortTitle} →
              </Link>
            )}
          </div>

          {bottomTab === "deliverables" ? (
            <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[13px] font-semibold text-[#0A0A0A]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-3">
              {service.process.map((step) => (
                <div key={step.step} className="rounded-xl bg-[#F5F5F7] p-3">
                  <p className="text-[13px] font-extrabold text-[#0A0A0A]">
                    <span className="mr-1.5 text-[#0A0A0A]">{step.step}</span>
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#66666B]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
