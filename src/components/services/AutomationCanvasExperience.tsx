"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Play,
  RotateCcw,
  Zap,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import type { ApproachPillar } from "@/data/approach";

interface ScenarioPreset {
  id: string;
  label: string;
  nodes: { step: string; title: string; role: string }[];
  samplePayload: string;
}

const SCENARIOS: ScenarioPreset[] = [
  {
    id: "lead-routing",
    label: "Lead-to-WhatsApp",
    nodes: [
      { step: "01", title: "Form Trigger", role: "Captures website inquiry" },
      { step: "02", title: "Clean & Validate", role: "Formats phone & email" },
      { step: "03", title: "Route Priority", role: "Tags service category" },
      { step: "04", title: "Instant Alert", role: "Sends WhatsApp & email" },
    ],
    samplePayload: `{ "event": "inquiry.created", "service": "website", "dispatch": "WhatsApp + Email ✓" }`,
  },
  {
    id: "invoice-alert",
    label: "Invoice Reminder",
    nodes: [
      { step: "01", title: "Schedule Cron", role: "Daily 9:00 AM check" },
      { step: "02", title: "Filter Unpaid", role: "Reads overdue entries" },
      { step: "03", title: "Format Notice", role: "Generates summary text" },
      { step: "04", title: "Client Ping", role: "Sends polite reminder" },
    ],
    samplePayload: `{ "job": "daily.billing", "matched": 3, "remindersSent": 3, "status": "ok" }`,
  },
  {
    id: "sheet-sync",
    label: "Sheet-to-CRM Sync",
    nodes: [
      { step: "01", title: "Row Updated", role: "Watches intake sheet" },
      { step: "02", title: "Deduplicate", role: "Prevents duplicate leads" },
      { step: "03", title: "Map Fields", role: "Aligns API schema" },
      { step: "04", title: "Update Record", role: "Commits to destination" },
    ],
    samplePayload: `{ "sync": "sheet->crm", "recordsProcessed": 18, "duplicatesSkipped": 2 }`,
  },
];

interface AutomationCanvasExperienceProps {
  service: ServiceItem;
  relatedApproach?: ApproachPillar;
}

/**
 * AutomationCanvasExperience
 * Dot-grid engineering blueprint layout specifically designed for Workflow Automation:
 * features scenario switching, connected visual pipeline nodes, live flow execution,
 * and a compact bottom deliverables/workflow toggle.
 */
export function AutomationCanvasExperience({
  service,
  relatedApproach,
}: AutomationCanvasExperienceProps) {
  const [scenarioId, setScenarioId] = useState<string>(SCENARIOS[0].id);
  const [activeNode, setActiveNode] = useState<number>(4);
  const [running, setRunning] = useState<boolean>(false);
  const [bottomTab, setBottomTab] = useState<"payload" | "deliverables" | "workflow">(
    "payload"
  );

  const scenario =
    SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0];

  const runPipeline = () => {
    if (running) return;
    setRunning(true);
    setActiveNode(0);
    setTimeout(() => setActiveNode(1), 260);
    setTimeout(() => setActiveNode(2), 540);
    setTimeout(() => setActiveNode(3), 820);
    setTimeout(() => {
      setActiveNode(4);
      setRunning(false);
    }, 1100);
  };

  const selectScenario = (id: string) => {
    if (running) return;
    setScenarioId(id);
    setActiveNode(4);
  };

  return (
    <section
      className="flex min-h-[calc(100dvh-3.5rem)] flex-col justify-between px-5 py-6 sm:px-8"
      style={{
        backgroundColor: "#FAFAFA",
        backgroundImage:
          "radial-gradient(rgba(10, 10, 10, 0.14) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Top Blueprint Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/[0.08] bg-white px-4 py-3 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] px-3 py-1 text-[12px] font-bold text-[#0A0A0A] hover:bg-[#ECECF0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Services
            </Link>
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-[#0A0A0A]" />
              <h1 className="text-[17px] font-extrabold text-[#0A0A0A] sm:text-[19px]">
                {service.title}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={runPipeline}
              disabled={running}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-[12.5px] font-bold text-white shadow-xs transition-transform hover:scale-[1.02] disabled:opacity-60"
            >
              {running ? (
                <RotateCcw className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
              <span>{running ? "Running Pipeline..." : "Run Live Pipeline"}</span>
            </button>

            <Link
              href="/contact?service=automation"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-[12.5px] font-bold text-white hover:bg-[#1D1D1F]"
            >
              <span>Automate Yours</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Scenario Switcher Pills */}
        <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-[14.5px] font-bold text-[#0A0A0A]">
            {service.headline}
          </p>

          <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-black/[0.08] bg-white p-1">
            {SCENARIOS.map((item) => {
              const active = item.id === scenario.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectScenario(item.id)}
                  className={`rounded-full px-3.5 py-1 text-[12px] font-bold transition-colors ${
                    active
                      ? "bg-[#0A0A0A] text-white"
                      : "text-[#66666B] hover:text-[#0A0A0A]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Node-Graph Flow Canvas */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {scenario.nodes.map((node, idx) => {
            const done = activeNode > idx;
            const current = activeNode === idx;
            return (
              <div key={node.step} className="relative flex items-stretch">
                <div
                  className={`flex w-full flex-col justify-between rounded-[22px] border bg-white p-5 transition-all duration-200 ${
                    current
                      ? "border-[#0A0A0A] shadow-[0_8px_24px_rgba(10,10,10,0.12)]"
                      : done
                      ? "border-black/15 shadow-xs"
                      : "border-black/[0.08]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                        current
                          ? "bg-[#0A0A0A] text-white"
                          : done
                          ? "bg-[#0A0A0A] text-white"
                          : "bg-[#F5F5F7] text-[#66666B]"
                      }`}
                    >
                      <Zap className="h-3 w-3" />
                      Node {node.step}
                    </span>

                    <span className="text-[11px] font-bold text-[#66666B]">
                      {current ? "Running" : done ? "Passed ✓" : "Queued"}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h2 className="text-[17px] font-extrabold text-[#0A0A0A]">
                      {node.title}
                    </h2>
                    <p className="mt-1 text-[13px] font-medium text-[#66666B]">
                      {node.role}
                    </p>
                  </div>
                </div>

                {idx < scenario.nodes.length - 1 && (
                  <div
                    className="hidden items-center pl-2 lg:flex"
                    aria-hidden="true"
                  >
                    <ArrowRight
                      className={`h-4 w-4 transition-colors ${
                        done ? "text-[#0A0A0A]" : "text-black/20"
                      }`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Compact Inspector & Deliverables Strip */}
      <div className="mx-auto mt-6 w-full max-w-6xl rounded-[24px] border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-3">
          <div className="inline-flex gap-1.5 rounded-full bg-[#F5F5F7] p-1">
            {(
              [
                { key: "payload", label: "Live Output Payload" },
                { key: "deliverables", label: "What You Get" },
                { key: "workflow", label: "vision to VALUE Flow" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setBottomTab(tab.key)}
                className={`rounded-full px-3.5 py-1 text-[12px] font-bold transition-colors ${
                  bottomTab === tab.key
                    ? "bg-[#0A0A0A] text-white"
                    : "text-[#66666B] hover:text-[#0A0A0A]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {relatedApproach && (
            <Link
              href={`/approach/${relatedApproach.slug}`}
              className="text-[12.5px] font-bold text-[#0A0A0A] hover:underline"
            >
              Standard: {relatedApproach.shortTitle} →
            </Link>
          )}
        </div>

        <div className="mt-3.5">
          {bottomTab === "payload" && (
            <div className="flex flex-col justify-between gap-3 rounded-xl bg-[#F5F5F7] px-4 py-3 sm:flex-row sm:items-center">
              <code className="font-mono text-[12.5px] font-semibold text-[#0A0A0A]">
                {scenario.samplePayload}
              </code>
              <span className="shrink-0 text-[11.5px] font-bold text-[#66666B]">
                {running ? "Executing..." : "Ready for production webhooks"}
              </span>
            </div>
          )}

          {bottomTab === "deliverables" && (
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[13.5px] font-semibold text-[#0A0A0A]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {bottomTab === "workflow" && (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {service.process.map((step) => (
                <div key={step.step} className="rounded-xl bg-[#F5F5F7] p-3">
                  <p className="text-[13px] font-extrabold text-[#0A0A0A]">
                    <span className="mr-1.5 text-[#0A0A0A]">{step.step}</span>
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-[12px] font-medium text-[#66666B]">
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
