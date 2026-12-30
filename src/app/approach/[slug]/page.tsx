import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { APPROACH_PILLARS, getApproachBySlug } from "@/data/approach";
import { InteractiveLayerStack } from "@/components/approach/InteractiveLayerStack";
import { SurfaceVsEngineDiagram } from "@/components/approach/SurfaceVsEngineDiagram";
import { StepTimelineDiagram } from "@/components/approach/StepTimelineDiagram";
import { OwnershipCabinetDiagram } from "@/components/approach/OwnershipCabinetDiagram";
import { InnerFooter } from "@/components/layout/InnerFooter";

export async function generateStaticParams() {
  return APPROACH_PILLARS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pillar = getApproachBySlug(slug);
  if (!pillar) {
    return { title: "Principle Not Found" };
  }
  return {
    title: pillar.title,
    description: pillar.summary,
  };
}

export default async function ApproachDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = APPROACH_PILLARS.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const pillar = APPROACH_PILLARS[index];
  const nextPillar = APPROACH_PILLARS[(index + 1) % APPROACH_PILLARS.length];

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
      <div className="flex flex-1 items-center px-5 py-7 sm:px-8">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Column: Plain-English Value & Actions */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 py-1 text-[12.5px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#ECECF0]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Home
              </Link>
              <Link
                href="/#why-us"
                className="inline-flex items-center rounded-full bg-[#F5F5F7] px-3 py-1 text-[12.5px] font-bold text-[#66666B] transition-colors duration-150 hover:text-[#0A0A0A]"
              >
                Why Choose Us
              </Link>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3 py-1 text-[11.5px] font-extrabold text-[#0A0A0A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />
                {pillar.number} • {pillar.badge}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
              {pillar.title}
            </h1>
            <p className="mt-2.5 text-[18px] font-bold text-[#0A0A0A]/85">
              {pillar.headline}
            </p>
            <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-[#66666B]">
              {pillar.whyItMatters}
            </p>

            <div className="mt-5 rounded-[22px] border border-black/[0.08] bg-[#F5F5F7]/75 p-5">
              <p className="text-[12px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
                How This Helps Your Business
              </p>
              <ul className="mt-3 space-y-2.5">
                {pillar.howWeApplyIt.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] font-semibold text-[#0A0A0A]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-[14px] font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1D1D1F]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href={`/approach/${nextPillar.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 py-2.5 text-[13px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#F5F5F7]"
              >
                <span>
                  Next ({nextPillar.number}): {nextPillar.shortTitle}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#0A0A0A]" />
              </Link>
            </div>
          </div>

          {/* Right Column: Card-Specific Visual Diagram */}
          <div className="lg:col-span-6">
            {pillar.slug === "modular-architecture" && (
              <InteractiveLayerStack
                title={pillar.stackTitle}
                layers={pillar.stackLayers}
                themeStyle={pillar.stackTheme}
              />
            )}
            {pillar.slug === "readable-standards" && <SurfaceVsEngineDiagram />}
            {pillar.slug === "problem-first-process" && <StepTimelineDiagram />}
            {pillar.slug === "ownership-reliability" && (
              <OwnershipCabinetDiagram />
            )}
          </div>
        </div>
      </div>
      <InnerFooter />
    </div>
  );
}
