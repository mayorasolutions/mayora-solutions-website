"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Globe2,
  HardDrive,
  Lock,
  RefreshCw,
  Zap,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

interface HostingConsoleExperienceProps {
  service: ServiceItem;
}

const HEALTH_ITEMS = [
  { name: "Always Online", note: "Stays up day & night", icon: Globe2 },
  { name: "Security Padlock", note: "Safe HTTPS lock included", icon: Lock },
  { name: "Fast Loading", note: "Opens quickly on phones", icon: Zap },
  { name: "Daily Backups", note: "Copies saved safely", icon: HardDrive },
];

/**
 * HostingConsoleExperience
 * Short, single-screen dark website health panel showing uptime, security,
 * speed, and a plain one-tap publish simulation.
 */
export function HostingConsoleExperience({
  service,
}: HostingConsoleExperienceProps) {
  const [version, setVersion] = useState(4);
  const [publishing, setPublishing] = useState(false);

  const testPublish = () => {
    if (publishing) return;
    setPublishing(true);
    setTimeout(() => {
      setVersion((v) => v + 1);
      setPublishing(false);
    }, 700);
  };

  return (
    <section className="flex min-h-[calc(100dvh-3.5rem)] items-center bg-[#090B10] px-5 py-6 text-white sm:px-8">
      <div className="mx-auto w-full max-w-4xl rounded-[28px] border border-white/15 bg-[#11151F] p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/#services"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[12px] font-bold text-white/85 hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Services
            </Link>
            <h1 className="text-xl font-extrabold text-white sm:text-2xl">
              {service.title}
            </h1>
          </div>

          <Link
            href="/?service=hosting#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-[13px] font-extrabold text-[#0A0A0A] hover:bg-white/90"
          >
            Get Hosting
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <p className="mt-4 text-[14.5px] font-medium text-white/70">
          {service.tagline}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {HEALTH_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/25 p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[14.5px] font-bold text-white">
                      {item.name}
                    </p>
                    <p className="text-[12.5px] text-white/60">{item.note}</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                  Active
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3.5">
          <div className="flex items-center gap-2 text-[13px] font-bold text-emerald-400">
            <Activity className="h-4 w-4" />
            <span>
              {publishing
                ? "Updating your live site..."
                : `Version ${version} is live & protected ✓`}
            </span>
          </div>

          <button
            type="button"
            onClick={testPublish}
            disabled={publishing}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[12.5px] font-bold text-white hover:bg-white/15 disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${publishing ? "animate-spin" : ""}`}
            />
            {publishing ? "Publishing..." : "Test Publish"}
          </button>
        </div>
      </div>
    </section>
  );
}
