"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import type { ApproachPillar } from "@/data/approach";

type InfoTabKey = "overview" | "deliverables" | "workflow";

const TABS: { key: InfoTabKey; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "deliverables", label: "What You Get" },
  { key: "workflow", label: "Workflow" },
];

interface ServiceInfoTabsProps {
  service: ServiceItem;
  relatedApproach?: ApproachPillar;
  layoutGroupId?: string;
}

/**
 * ServiceInfoTabs
 * Shared in-place information switcher allowing visitors to read overview,
 * deliverables, and vision to VALUE workflow inside one screen without scrolling.
 */
export function ServiceInfoTabs({
  service,
  relatedApproach,
}: ServiceInfoTabsProps) {
  const [activeTab, setActiveTab] = useState<InfoTabKey>("overview");

  return (
    <div className="mt-5">
      <style>{`
        @keyframes appleTabIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div
        role="tablist"
        aria-label={`${service.title} details`}
        className="inline-flex flex-wrap gap-1 rounded-full border border-black/[0.08] bg-[#F5F5F7] p-1"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition-all duration-150 ${
                active
                  ? "bg-[#0A0A0A] text-white shadow-xs"
                  : "text-[#66666B] hover:text-[#0A0A0A]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 min-h-[195px] rounded-[24px] border border-black/[0.08] bg-[#F5F5F7]/75 p-5">
        {activeTab === "overview" && (
          <div
            key="overview"
            className="animate-[appleTabIn_0.18s_ease-out]"
          >
            <p className="text-[15.5px] font-bold text-[#0A0A0A]">
              {service.headline}
            </p>
            <p className="mt-2 text-[14px] font-medium leading-relaxed text-[#66666B]">
              {service.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.06] pt-3">
              <span className="text-[12.5px] font-bold text-[#66666B]">
                Ideal for: {service.idealFor}
              </span>
              {relatedApproach && (
                <Link
                  href={`/approach/${relatedApproach.slug}`}
                  className="inline-flex items-center gap-1 text-[12.5px] font-extrabold text-[#0A0A0A] transition-opacity hover:opacity-75"
                >
                  <span>{relatedApproach.shortTitle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#0A0A0A]" />
                </Link>
              )}
            </div>
          </div>
        )}

        {activeTab === "deliverables" && (
          <ul
            key="deliverables"
            className="animate-[appleTabIn_0.18s_ease-out] space-y-2.5"
          >
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[13.5px] font-semibold text-[#0A0A0A]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {activeTab === "workflow" && (
          <div
            key="workflow"
            className="animate-[appleTabIn_0.18s_ease-out] space-y-2.5"
          >
            {service.process.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-black/[0.06] bg-white px-3.5 py-2.5"
              >
                <p className="text-[13.5px] font-extrabold text-[#0A0A0A]">
                  <span className="mr-2 text-[#0A0A0A]">{step.step}</span>
                  {step.title}
                </p>
                <p className="mt-0.5 text-[12.5px] font-medium text-[#66666B]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
