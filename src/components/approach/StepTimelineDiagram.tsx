"use client";

import { useState } from "react";
import { CheckCircle2, MousePointerClick } from "lucide-react";
import { DELIVERY_STAGES } from "@/data/approach";

const STAGE_OUTPUTS = [
  "Clear 1-page problem summary & priority list",
  "Simple block map showing every screen & button",
  "Working clickable blocks tested on desktop & mobile",
  "Live domain, speed checks & full handover notes",
];

/**
 * StepTimelineDiagram
 * Interactive 4-step journey timeline for Card 03 (Step-by-Step Problem Solving).
 * Hovering or tapping any step highlights that milestone and shows what the client gets.
 */
export function StepTimelineDiagram() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <div className="rounded-[28px] border border-black/[0.08] bg-[#F5F5F7] p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <p className="text-[13.5px] font-extrabold text-[#0A0A0A]">
          4-Step Journey Map
        </p>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0A0A0A]">
          <MousePointerClick className="h-3 w-3" />
          Hover or tap a step
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {DELIVERY_STAGES.map((stage, idx) => {
          const active = activeStep === idx;
          return (
            <button
              key={stage.step}
              type="button"
              onMouseEnter={() => setActiveStep(idx)}
              onClick={() => setActiveStep(idx)}
              className={`rounded-2xl border p-3 text-left transition-all ${
                active
                  ? "border-[#0A0A0A] bg-[#0A0A0A] text-white shadow-sm"
                  : "border-black/[0.08] bg-white text-[#0A0A0A] hover:border-black/20"
              }`}
            >
              <span
                className={`font-mono text-[11px] font-bold ${
                  active ? "text-white/90" : "text-[#0A0A0A]"
                }`}
              >
                {stage.step}
              </span>
              <p className="mt-1 text-[12.5px] font-extrabold leading-snug">
                {stage.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Milestone Detail Card */}
      <div className="mt-4 rounded-[22px] border border-black/[0.08] bg-white p-5">
        <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
          Step {DELIVERY_STAGES[activeStep].step} • What Happens Here
        </p>
        <h3 className="mt-1 text-[18px] font-extrabold text-[#0A0A0A]">
          {DELIVERY_STAGES[activeStep].title}
        </h3>
        <p className="mt-1.5 text-[14px] font-medium leading-relaxed text-[#66666B]">
          {DELIVERY_STAGES[activeStep].summary}
        </p>
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-[12.5px] font-bold text-[#0A0A0A]">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0A0A0A]" />
          <span>You receive: {STAGE_OUTPUTS[activeStep]}</span>
        </div>
      </div>
    </div>
  );
}
