import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO, CORPORATE_COMMITMENTS } from "@/data/corporate";
import { CorporateFaqAccordion } from "@/components/corporate/CorporateFaqAccordion";
import { InnerFooter } from "@/components/layout/InnerFooter";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Mayora Solutions — vision to VALUE. Honest corporate positioning, modular software standards, and client ownership.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
      <div className="mx-auto w-full max-w-5xl flex-1 px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-[13px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#ECECF0]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-[32px] border border-black/[0.08] bg-[#F5F5F7] p-7 sm:p-11 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-extrabold uppercase tracking-[0.12em] text-[#0A0A0A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />
                <span>About Mayora Solutions</span>
              </p>
              <h1 className="mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
                vision to VALUE.
              </h1>
              <p className="mt-4 text-[16.5px] font-medium leading-relaxed text-[#66666B]">
                {COMPANY_INFO.positioning}
              </p>
            </div>

            <div className="flex items-center justify-center rounded-[24px] border border-black/[0.08] bg-white p-6 md:col-span-4">
              <Image
                src="/images/mayora-wordmark.png"
                alt="Mayora Solutions official mark"
                width={180}
                height={149}
                className="h-28 w-auto object-contain"
              />
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-[22px] font-extrabold text-[#0A0A0A]">
            Our Corporate Commitments
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CORPORATE_COMMITMENTS.map((item) => (
              <div
                key={item.title}
                className="rounded-[26px] border border-black/[0.08] bg-white p-6 shadow-[0_2px_12px_rgba(10,10,10,0.03)]"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#0A0A0A]" />
                  <h3 className="text-[17px] font-extrabold text-[#0A0A0A]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-[14.5px] font-medium leading-relaxed text-[#66666B]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-[22px] font-extrabold text-[#0A0A0A]">
            Frequently Asked Questions
          </h2>
          <div className="mt-5">
            <CorporateFaqAccordion />
          </div>
        </div>

        <div className="mt-10">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[28px] border border-black/[0.08] bg-[#0A0A0A] p-7 text-white sm:flex-row sm:items-center sm:p-9">
            <div>
              <h3 className="text-[22px] font-extrabold">
                Have a project scope in mind?
              </h3>
              <p className="mt-1 text-[14.5px] font-medium text-white/75">
                Start with a concise brief and get a clear modular execution plan.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-[14.5px] font-bold text-[#0A0A0A] transition-transform duration-150 hover:scale-[1.02]"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
      <InnerFooter />
    </div>
  );
}
