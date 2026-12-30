"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Play, RotateCcw, Zap } from "lucide-react";
import type { ServiceItem } from "@/data/services";

interface ScenarioPreset {
  id: string;
  label: string;
  steps: { title: string; note: string }[];
  resultText: string;
}

const PRESETS: ScenarioPreset[] = [
  {
    id: "form",
    label: "Form to Email",
    steps: [
      { title: "1. Form Sent", note: "Visitor enters name & email" },
      { title: "2. Saved Safely", note: "Stored without duplicates" },
      { title: "3. Email Alert", note: "Arrives in your inbox" },
    ],
    resultText: "Inquiry saved & email alert delivered automatically ✓",
  },
  {
    id: "reminder",
    label: "Payment Reminder",
    steps: [
      { title: "1. Check Due Dates", note: "Finds pending bills daily" },
      { title: "2. Write Message", note: "Prepares polite reminder" },
      { title: "3. Send Notice", note: "Client gets instant alert" },
    ],
    resultText: "Pending reminders sent on schedule with zero manual work ✓",
  },
  {
    id: "orders",
    label: "Order Updates",
    steps: [
      { title: "1. Order Approved", note: "Staff taps Approve once" },
      { title: "2. Update Sheet", note: "Stock list updates live" },
      { title: "3. Notify Buyer", note: "Buyer gets status email" },
    ],
    resultText: "Order list updated & buyer notified in one tap ✓",
  },
];

interface AutomationCanvasExperienceProps {
  service: ServiceItem;
}

/**
 * AutomationCanvasExperience
 * Short, single-screen interactive workflow example showing how manual tasks
 * run automatically in 3 plain steps.
 */
export function AutomationCanvasExperience({
  service,
}: AutomationCanvasExperienceProps) {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [stepProgress, setStepProgress] = useState(3);
  const [running, setRunning] = useState(false);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const runFlow = () => {
    if (running) return;
    setRunning(true);
    setStepProgress(0);
    setTimeout(() => setStepProgress(1), 240);
    setTimeout(() => setStepProgress(2), 520);
    setTimeout(() => {
      setStepProgress(3);
      setRunning(false);
    }, 820);
  };

  return (
    <section
      className="flex min-h-[calc(100dvh-3.5rem)] items-center px-5 py-6 sm:px-8"
      style={{
        backgroundColor: "#FAFAFA",
        backgroundImage:
          "radial-gradient(rgba(10, 10, 10, 0.12) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="mx-auto w-full max-w-4xl rounded-[28px] border border-black/[0.08] bg-white p-5 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Link
              href="/#services"
              className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] px-3 py-1 text-[12px] font-bold text-[#0A0A0A] hover:bg-[#ECECF0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Services
            </Link>
            <h1 className="text-xl font-extrabold text-[#0A0A0A] sm:text-2xl">
              {service.title}
            </h1>
          </div>

          <Link
            href="/?service=automation#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-5 py-2 text-[13px] font-bold text-white hover:bg-[#1D1D1F]"
          >
            Get Automation
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <p className="mt-3 text-[14.5px] font-medium text-[#66666B]">
          {service.tagline}
        </p>

        {/* Scenario Pills + Try Button */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-[#F5F5F7] p-1">
            {PRESETS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (!running) {
                    setPresetId(item.id);
                    setStepProgress(3);
                  }
                }}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors ${
                  item.id === preset.id
                    ? "bg-[#0A0A0A] text-white"
                    : "text-[#66666B] hover:text-[#0A0A0A]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={runFlow}
            disabled={running}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-[12.5px] font-bold text-white disabled:opacity-60"
          >
            {running ? (
              <RotateCcw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
            <span>{running ? "Running..." : "Try Flow"}</span>
          </button>
        </div>

        {/* 3 Simple Steps */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {preset.steps.map((step, idx) => {
            const done = stepProgress > idx;
            const active = stepProgress === idx;
            return (
              <div
                key={step.title}
                className={`rounded-2xl border p-4 transition-all ${
                  active
                    ? "border-[#0A0A0A] bg-[#F5F5F7] shadow-xs"
                    : "border-black/[0.08] bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <Zap className="h-4 w-4 text-[#0A0A0A]" />
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                      done
                        ? "bg-[#0A0A0A] text-white"
                        : "bg-[#F5F5F7] text-[#66666B]"
                    }`}
                  >
                    {done ? <Check className="h-3 w-3" /> : idx + 1}
                  </span>
                </div>
                <p className="mt-3 text-[15px] font-extrabold text-[#0A0A0A]">
                  {step.title}
                </p>
                <p className="mt-1 text-[13px] font-medium text-[#66666B]">
                  {step.note}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-2xl bg-[#F5F5F7] px-4 py-3 text-[13.5px] font-bold text-[#0A0A0A]">
          {running ? "Running steps..." : preset.resultText}
        </div>
      </div>
    </section>
  );
}
