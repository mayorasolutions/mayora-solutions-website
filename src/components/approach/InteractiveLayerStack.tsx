"use client";

import { useState } from "react";
import {
  ArrowRight,
  Blocks,
  CheckCircle2,
  Compass,
  FolderOpen,
  Gauge,
  KeyRound,
  Layers,
  MousePointerClick,
  Rocket,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import type {
  LayerVisualType,
  StackLayer,
  StackThemeStyle,
} from "@/data/approach";

interface InteractiveLayerStackProps {
  title: string;
  layers: StackLayer[];
  themeStyle: StackThemeStyle;
}

function LayerVisualSketch({ visualType }: { visualType: LayerVisualType }) {
  switch (visualType) {
    case "ui-buttons":
    case "clarity-view":
      return (
        <div className="flex items-center gap-2 rounded-xl border border-black/[0.08] bg-[#F5F5F7] p-2.5">
          <div className="h-7 flex-1 rounded-lg bg-white px-2.5 py-1.5 text-[10.5px] font-bold text-[#0A0A0A] shadow-2xs">
            Clear Headline
          </div>
          <span className="rounded-full bg-[#0A0A0A] px-2.5 py-1 text-[10px] font-bold text-white">
            Action →
          </span>
        </div>
      );
    case "rules-flow":
    case "step-map":
      return (
        <div className="flex items-center justify-between gap-1.5 rounded-xl border border-black/[0.08] bg-[#F5F5F7] p-2.5 text-[10px] font-bold text-[#0A0A0A]">
          <span className="rounded-md bg-white px-2 py-1 shadow-2xs">Input</span>
          <ArrowRight className="h-3 w-3 text-[#0A0A0A]" />
          <span className="rounded-md bg-white px-2 py-1 shadow-2xs">Check</span>
          <ArrowRight className="h-3 w-3 text-[#0A0A0A]" />
          <span className="rounded-md bg-[#0A0A0A] px-2 py-1 text-white">
            Result ✓
          </span>
        </div>
      );
    case "data-vault":
    case "easy-edit":
      return (
        <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-black/[0.08] bg-[#F5F5F7] p-2.5 text-center text-[10px] font-bold text-[#0A0A0A]">
          <div className="rounded-md bg-white py-1.5 shadow-2xs">Services</div>
          <div className="rounded-md bg-white py-1.5 shadow-2xs">Prices</div>
          <div className="rounded-md bg-white py-1.5 shadow-2xs">Contacts</div>
        </div>
      );
    case "cloud-shield":
    case "health-checks":
    case "step-launch":
      return (
        <div className="flex items-center justify-between rounded-xl border border-black/[0.08] bg-[#F5F5F7] px-3 py-2 text-[10.5px] font-bold text-[#0A0A0A]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0A0A0A]" />
            Verified & Protected
          </span>
          <span className="rounded-full bg-[#EAF8EE] px-2 py-0.5 text-[10px] text-[#15803D]">
            Online ✓
          </span>
        </div>
      );
    case "fast-tap":
    case "speed-engine":
      return (
        <div className="rounded-xl border border-black/[0.08] bg-[#F5F5F7] p-2.5">
          <div className="flex items-center justify-between text-[10px] font-bold text-[#0A0A0A]">
            <span>Load Speed</span>
            <span className="text-[#0A0A0A]">Instant Ready</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
            <div className="h-full w-[94%] rounded-full bg-[#0A0A0A]" />
          </div>
        </div>
      );
    case "step-listen":
    case "step-build":
      return (
        <div className="flex items-center gap-2 rounded-xl border border-black/[0.08] bg-[#F5F5F7] p-2.5 text-[10.5px] font-bold text-[#0A0A0A]">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#0A0A0A]" />
          <span>Tested block by block before moving forward</span>
        </div>
      );
    case "folder-labels":
    case "client-keys":
    case "full-handover":
    default:
      return (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.08] bg-[#F5F5F7] px-3 py-2 text-[10.5px] font-bold text-[#0A0A0A]">
          <span className="inline-flex items-center gap-1.5">
            <FolderOpen className="h-3.5 w-3.5 text-[#0A0A0A]" />
            #services • #why-us • #contact
          </span>
          <span className="text-[#0A0A0A]">100% Yours</span>
        </div>
      );
  }
}

function LayerIcon({ themeStyle, idx }: { themeStyle: StackThemeStyle; idx: number }) {
  if (themeStyle === "blocks") {
    return <Blocks className="h-4 w-4" />;
  }
  if (themeStyle === "speed") {
    return idx % 2 === 0 ? <Sparkles className="h-4 w-4" /> : <Gauge className="h-4 w-4" />;
  }
  if (themeStyle === "process") {
    return idx === 3 ? <Rocket className="h-4 w-4" /> : <Compass className="h-4 w-4" />;
  }
  return idx >= 2 ? <KeyRound className="h-4 w-4" /> : <FolderOpen className="h-4 w-4" />;
}

/**
 * InteractiveLayerStack
 * Tactile stacked-layer diagram:
 * - At rest, all 4 layers appear neatly stacked like hardware plates.
 * - Pointing at (or tapping) one layer smoothly expands it open to reveal
 *   a plain-English visual diagram and business explanation.
 * - Moving the cursor out folds the stack cleanly back together.
 */
export function InteractiveLayerStack({
  title,
  layers,
  themeStyle,
}: InteractiveLayerStackProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div
      className="rounded-[28px] border border-black/[0.08] bg-[#F5F5F7] p-5 sm:p-6"
      onMouseLeave={() => setHoveredIdx(null)}
    >
      {/* Diagram Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0A0A0A] text-white">
            <Layers className="h-3.5 w-3.5" />
          </span>
          <p className="text-[13.5px] font-extrabold text-[#0A0A0A]">{title}</p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#0A0A0A] ring-1 ring-black/[0.06]">
          <MousePointerClick className="h-3 w-3" />
          <span>Point at any layer to open</span>
        </span>
      </div>

      {/* Stacked Layers */}
      <div className="space-y-2">
        {layers.map((layer, idx) => {
          const isOpen = hoveredIdx === idx;
          const someOtherOpen = hoveredIdx !== null && hoveredIdx !== idx;

          return (
            <div
              key={layer.number}
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              onClick={() => setHoveredIdx(isOpen ? null : idx)}
              tabIndex={0}
              role="button"
              aria-expanded={isOpen}
              className={`cursor-pointer overflow-hidden rounded-[20px] border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]/30 ${
                isOpen
                  ? "border-[#0A0A0A] bg-white shadow-[0_14px_32px_rgba(10,10,10,0.1)]"
                  : someOtherOpen
                  ? "border-black/[0.05] bg-white/75 opacity-75"
                  : "border-black/[0.08] bg-white shadow-[0_2px_8px_rgba(10,10,10,0.03)] hover:border-black/20"
              }`}
            >
              {/* Compact Layer Plate Header */}
              <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0A] text-white transition-colors">
                    <LayerIcon themeStyle={themeStyle} idx={idx} />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#66666B]">
                        L{layer.number}
                      </span>
                      <h3 className="text-[15px] font-extrabold text-[#0A0A0A]">
                        {layer.label}
                      </h3>
                    </div>
                  </div>
                </div>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-colors ${
                    isOpen
                      ? "bg-[#0A0A0A] text-white"
                      : "bg-[#F5F5F7] text-[#66666B]"
                  }`}
                >
                  {layer.shortTag}
                </span>
              </div>

              {/* Expanded Visual & Plain-English Drawer */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="space-y-2.5 border-t border-black/[0.06] px-4 pb-4 pt-3">
                    <LayerVisualSketch visualType={layer.visualType} />

                    <p className="text-[13px] font-semibold leading-snug text-[#0A0A0A]">
                      {layer.whatItDoes}
                    </p>
                    <p className="flex items-start gap-1.5 text-[12px] font-bold text-[#0A0A0A]">
                      <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>Why it helps you: {layer.clientBenefit}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle Footer Hint */}
      <p className="mt-3.5 text-center text-[11.5px] font-bold text-[#66666B]">
        {hoveredIdx === null
          ? "Stacked structure — move cursor onto any layer to inspect"
          : "Move cursor outside this card to fold back into the stack"}
      </p>
    </div>
  );
}
