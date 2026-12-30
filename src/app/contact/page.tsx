import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { InnerFooter } from "@/components/layout/InnerFooter";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Choose a service and share your email with Mayora Solutions. We will reply shortly.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
      <div className="mx-auto w-full max-w-xl flex-1 px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
        <div>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-[#F5F5F7] px-3.5 py-1.5 text-[13px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#ECECF0]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Contact
          </Link>

          <div className="mt-5">
            <h1 className="text-3xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl">
              Get in touch.
            </h1>
            <p className="mt-2 text-[15.5px] font-medium text-[#66666B]">
              Choose a service and share your email. We will reply shortly.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <Suspense
            fallback={
              <div className="h-72 animate-pulse rounded-[26px] border border-black/[0.06] bg-[#F5F5F7]" />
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
