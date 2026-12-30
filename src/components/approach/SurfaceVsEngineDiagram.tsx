"use client";

import { useState } from "react";
import { Eye, Gauge, MousePointerClick, Zap } from "lucide-react";

/**
 * SurfaceVsEngineDiagram
 * Interactive "Surface vs. Engine" X-Ray toggle for Card 02 (Simple Outside, Fast Inside).
 * Lets visitors flip between what customers see on screen and the fast engine underneath.
 */
export function SurfaceVsEngineDiagram() {
  const [view, setView] = useState<"surface" | "engine">("surface");

  return (
    <div className="rounded-[28px] border border-black/[0.08] bg-[#F5F5F7] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-full border border-black/[0.08] bg-white p-1">
          <button
            type="button"
            onClick={() => setView("surface")}
            className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-all duration-150 ${
              view === "surface"
                ? "bg-[#0A0A0A] text-white shadow-sm"
                : "text-[#66666B] hover:text-[#0A0A0A]"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>What Customers See</span>
          </button>

          <button
            type="button"
            onClick={() => setView("engine")}
            className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-all duration-150 ${
              view === "engine"
                ? "bg-[#0A0A0A] text-white shadow-sm"
                : "text-[#66666B] hover:text-[#0A0A0A]"
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            <span>Fast Engine Inside</span>
          </button>
        </div>

        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0A0A0A]">
          <MousePointerClick className="h-3 w-3" />
          Flip X-Ray view
        </span>
      </div>

      <div className="mt-4 min-h-[220px] rounded-[22px] border border-black/[0.08] bg-white p-5">
        {view === "surface" ? (
          <div key="surface" className="animate-[appleTabIn_0.18s_ease-out] space-y-3">
            <p className="text-[12px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
              Clean Surface Experience
            </p>
            <div className="rounded-2xl bg-[#F5F5F7] p-4">
              <p className="text-[16px] font-extrabold text-[#0A0A0A]">
                Clear headline, obvious button, zero clutter.
              </p>
              <p className="mt-1 text-[13px] font-medium text-[#66666B]">
                Visitors understand your offer in 3 seconds without hunting for menus.
              </p>
              <div className="mt-3 flex gap-2">
                <span className="rounded-full bg-[#0A0A0A] px-3.5 py-1 text-[11.5px] font-bold text-white">
                  Start Project →
                </span>
                <span className="rounded-full bg-white px-3.5 py-1 text-[11.5px] font-bold text-[#66666B]">
                  Easy to Read
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div key="engine" className="animate-[appleTabIn_0.18s_ease-out] space-y-3">
            <p className="text-[12px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
              Lightweight Speed Engine
            </p>
            <div className="space-y-2.5 rounded-2xl bg-[#F5F5F7] p-4">
              <div>
                <div className="flex items-center justify-between text-[12px] font-bold text-[#0A0A0A]">
                  <span className="inline-flex items-center gap-1.5">
                    <Gauge className="h-3.5 w-3.5 text-[#0A0A0A]" />
                    Mayora Static Build
                  </span>
                  <span className="text-[#0A0A0A]">Instant Ready</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-black/10">
                  <div className="h-full w-[96%] rounded-full bg-[#0A0A0A]" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[12px] font-bold text-[#66666B]">
                  <span>Typical Heavy Template</span>
                  <span>Slow Load</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-black/10">
                  <div className="h-full w-[42%] rounded-full bg-black/25" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
