import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { COMPANY_INFO } from "@/data/corporate";
import { InnerFooter } from "@/components/layout/InnerFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${COMPANY_INFO.name}.`,
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
      <div className="mx-auto w-full max-w-3xl flex-1 px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#ECECF0]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-[14px] font-bold text-[#66666B]">
          Last updated: {COMPANY_INFO.foundedYear}
        </p>

        <div className="mt-8 space-y-6 text-[15.5px] font-medium leading-relaxed text-[#0A0A0A]/85">
          <section>
            <h2 className="text-[18px] font-extrabold text-[#0A0A0A]">
              1. Information We Collect
            </h2>
            <p className="mt-2 text-[#66666B]">
              {COMPANY_INFO.name} only receives information you voluntarily provide when preparing a project brief or contacting us via email (such as your name, email address, business name, and project requirements).
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-extrabold text-[#0A0A0A]">
              2. How We Use Information
            </h2>
            <p className="mt-2 text-[#66666B]">
              Submitted details are used solely to review your software scope, communicate project timelines, and deliver requested services. We never sell, rent, or trade client contact information with third parties.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-extrabold text-[#0A0A0A]">
              3. Client Confidentiality & Code Security
            </h2>
            <p className="mt-2 text-[#66666B]">
              All business requirements, credentials, and source code shared during an engagement are treated as confidential business materials.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-extrabold text-[#0A0A0A]">
              4. Contact
            </h2>
            <p className="mt-2 text-[#66666B]">
              For privacy questions or data removal requests, write to{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-bold text-[#0A0A0A] underline"
              >
                {COMPANY_INFO.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
      <InnerFooter />
    </div>
  );
}
