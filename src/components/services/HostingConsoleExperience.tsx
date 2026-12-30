"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Lock,
  RefreshCw,
  Server,
  Terminal,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import type { ApproachPillar } from "@/data/approach";

interface HostingConsoleExperienceProps {
  service: ServiceItem;
  relatedApproach?: ApproachPillar;
}

const EDGE_NODES = [
  { name: "HTTPS / TLS 1.3", status: "Auto-Renewed", region: "Edge Global" },
  { name: "DNS & Routing", status: "Zero-Downtime", region: "Anycast" },
  { name: "Static CDN Cache", status: "99.9% Hit Rate", region: "280+ PoPs" },
  { name: "Git CI/CD Hook", status: "Instant Rollback", region: "Main Branch" },
];

/**
 * HostingConsoleExperience
 * Dark Obsidian infrastructure mission-control layout tailored for
 * Hosting & Deployment: features a live CI/CD release terminal,
 * global edge matrix, and inline dark-mode deliverables/workflow tabs.
 */
export function HostingConsoleExperience({
  service,
  relatedApproach,
}: HostingConsoleExperienceProps) {
  const [releaseNum, setReleaseNum] = useState(14);
  const [deploying, setDeploying] = useState(false);
  const [deployStage, setDeployStage] = useState(4);
  const [infoTab, setInfoTab] = useState<"deliverables" | "workflow">(
    "deliverables"
  );

  const logs = [
    "$ git push origin main",
    "→ Verifying TypeScript & static route output...",
    "→ Issuing TLS 1.3 edge certificate & DNS check...",
    `✓ Release v1.${releaseNum} live globally (0ms downtime)`,
  ];

  const triggerDeploy = () => {
    if (deploying) return;
    setDeploying(true);
    setDeployStage(1);
    setTimeout(() => setDeployStage(2), 260);
    setTimeout(() => setDeployStage(3), 560);
    setTimeout(() => {
      setReleaseNum((n) => n + 1);
      setDeployStage(4);
      setDeploying(false);
    }, 900);
  };

  return (
    <section className="flex min-h-[calc(100dvh-3.5rem)] items-center bg-[#090B10] px-5 py-7 text-white sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        {/* Top Mission Control Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/services"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[12px] font-bold text-white/85 hover:bg-white/10"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Services
              </Link>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11.5px] font-bold text-emerald-400">
                <Activity className="h-3 w-3" />
                Production Edge • v1.{releaseNum}
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {service.title}
            </h1>
            <p className="mt-1 max-w-2xl text-[14.5px] font-medium text-white/65">
              {service.headline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={triggerDeploy}
              disabled={deploying}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-white/15 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${deploying ? "animate-spin" : ""}`}
              />
              {deploying ? "Deploying..." : "Trigger Deploy"}
            </button>

            <Link
              href="/contact?service=hosting"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-[13.5px] font-extrabold text-[#0A0A0A] transition-transform hover:scale-[1.02]"
            >
              Deploy With Mayora
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Asymmetric Infrastructure Console Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Rail: Live CI/CD Release Terminal */}
          <div className="rounded-[24px] border border-white/10 bg-[#11151F] p-5 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-[12px] font-bold text-white/80">
                <Terminal className="h-4 w-4 text-[#3B82F6]" />
                deploy-pipeline.log
              </span>
              <span className="font-mono text-[11px] text-emerald-400">
                {deploying ? "RUNNING" : "IDLE • HEALTHY"}
              </span>
            </div>

            <div className="mt-4 space-y-2.5 font-mono text-[12.5px]">
              {logs.slice(0, deployStage).map((line, idx) => (
                <p
                  key={idx}
                  className={
                    line.startsWith("✓")
                      ? "font-bold text-emerald-400"
                      : line.startsWith("$")
                      ? "text-white"
                      : "text-white/70"
                  }
                >
                  {line}
                </p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
              <p className="flex items-center gap-2 text-[12px] font-bold text-white/90">
                <Lock className="h-3.5 w-3.5 text-emerald-400" />
                Client-Owned Cloud Accounts
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-white/60">
                {service.description}
              </p>
            </div>
          </div>

          {/* Right Panel: Edge Nodes + Dark-Mode Tabs */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {EDGE_NODES.map((node) => (
                <div
                  key={node.name}
                  className="rounded-[20px] border border-white/10 bg-[#11151F] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-white">
                      <Server className="h-4 w-4 text-[#3B82F6]" />
                      {node.name}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-emerald-400">
                      {node.status}
                    </span>
                    <span className="inline-flex items-center gap-1 text-white/55">
                      <Globe2 className="h-3 w-3" />
                      {node.region}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-[22px] border border-white/10 bg-[#11151F] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-full border border-white/10 bg-black/30 p-1">
                  <button
                    type="button"
                    onClick={() => setInfoTab("deliverables")}
                    className={`rounded-full px-3.5 py-1 text-[12px] font-bold transition-colors ${
                      infoTab === "deliverables"
                        ? "bg-white text-[#0A0A0A]"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    What You Get
                  </button>
                  <button
                    type="button"
                    onClick={() => setInfoTab("workflow")}
                    className={`rounded-full px-3.5 py-1 text-[12px] font-bold transition-colors ${
                      infoTab === "workflow"
                        ? "bg-white text-[#0A0A0A]"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    Deployment Flow
                  </button>
                </div>

                {relatedApproach && (
                  <Link
                    href={`/approach/${relatedApproach.slug}`}
                    className="text-[12px] font-bold text-[#60A5FA] hover:underline"
                  >
                    {relatedApproach.shortTitle} →
                  </Link>
                )}
              </div>

              {infoTab === "deliverables" ? (
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13px] font-medium text-white/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {service.process.map((step) => (
                    <div
                      key={step.step}
                      className="rounded-xl border border-white/10 bg-black/25 p-3"
                    >
                      <p className="text-[12.5px] font-bold text-white">
                        <span className="mr-1.5 font-mono text-[#60A5FA]">
                          {step.step}
                        </span>
                        {step.title}
                      </p>
                      <p className="mt-1 text-[11.5px] text-white/65">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
