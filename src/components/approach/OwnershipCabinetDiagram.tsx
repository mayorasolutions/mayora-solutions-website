"use client";

import { useState } from "react";
import { FolderOpen, KeyRound, MousePointerClick, ShieldCheck } from "lucide-react";

const CABINET_ITEMS = [
  {
    folder: "/services",
    title: "Service Pages",
    inside: "Plain-text descriptions, deliverables & interactive previews.",
    owner: "100% Client Owned",
  },
  {
    folder: "/contact",
    title: "Inquiry & WhatsApp Flow",
    inside: "Clean form validation + direct email and WhatsApp handoff.",
    owner: "100% Client Owned",
  },
  {
    folder: "Domain & Cloud",
    title: "Hosting & SSL Keys",
    inside: "Registered under your own business email & cloud account.",
    owner: "Zero Lock-In",
  },
  {
    folder: "Source Repo",
    title: "Full Project Code",
    inside: "Readable files any new developer can understand in minutes.",
    owner: "Complete Handover",
  },
];

/**
 * OwnershipCabinetDiagram
 * Interactive tidy filing cabinet for Card 04 (Clear Labels & Full Ownership).
 * Pointing at any folder reveals what lives inside and confirms 100% ownership.
 */
export function OwnershipCabinetDiagram() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  return (
    <div className="rounded-[28px] border border-black/[0.08] bg-[#F5F5F7] p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <p className="inline-flex items-center gap-2 text-[13.5px] font-extrabold text-[#0A0A0A]">
          <KeyRound className="h-4 w-4 text-[#0A0A0A]" />
          <span>Tidy Filing Cabinet</span>
        </p>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0A0A0A]">
          <MousePointerClick className="h-3 w-3" />
          Point at a folder
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {CABINET_ITEMS.map((item, idx) => {
          const active = selectedIdx === idx;
          return (
            <button
              key={item.folder}
              type="button"
              onMouseEnter={() => setSelectedIdx(idx)}
              onClick={() => setSelectedIdx(idx)}
              className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                active
                  ? "border-[#0A0A0A] bg-[#0A0A0A] text-white shadow-sm"
                  : "border-black/[0.08] bg-white text-[#0A0A0A] hover:border-black/20"
              }`}
            >
              <span className="flex items-center gap-2 font-mono text-[12.5px] font-bold">
                <FolderOpen
                  className={`h-4 w-4 ${active ? "text-white/90" : "text-[#0A0A0A]"}`}
                />
                {item.folder}
              </span>
              <span
                className={`text-[10.5px] font-bold ${
                  active ? "text-white/80" : "text-[#66666B]"
                }`}
              >
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-[22px] border border-black/[0.08] bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[13px] font-bold text-[#0A0A0A]">
            {CABINET_ITEMS[selectedIdx].folder}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF8EE] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
            <ShieldCheck className="h-3 w-3" />
            {CABINET_ITEMS[selectedIdx].owner}
          </span>
        </div>
        <p className="mt-2 text-[14px] font-medium leading-relaxed text-[#66666B]">
          {CABINET_ITEMS[selectedIdx].inside}
        </p>
      </div>
    </div>
  );
}
