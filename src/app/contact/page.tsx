import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { InnerFooter } from "@/components/layout/InnerFooter";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Have a query or business challenge? Share your goals with Mayora Solutions for Websites, Android Apps, Automation, Hosting, or SEO.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
      <div className="mx-auto w-full max-w-4xl flex-1 px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-[#F5F5F7] px-3.5 py-1.5 text-[13px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#ECECF0]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>

          <div className="mt-6">
            <p className="inline-flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#0A0A0A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" aria-hidden="true" />
              <span>Start a Project</span>
            </p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
              Have a query or challenge? We have the solution.
            </h1>
            <p className="mt-3 max-w-2xl text-[17px] font-medium leading-relaxed text-[#66666B]">
              Select the capabilities you need, describe your problem, and send us a clear brief in seconds.
            </p>
          </div>
        </div>

        <div className="mt-9">
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-[30px] border border-black/[0.06] bg-[#F5F5F7]" />
            }
          >
            <InquiryForm />
          </Suspense>
        </div>
      </div>
      <InnerFooter />
    </div>
  );
}
