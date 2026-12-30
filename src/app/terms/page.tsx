import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { COMPANY_INFO } from "@/data/corporate";
import { InnerFooter } from "@/components/layout/InnerFooter";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${COMPANY_INFO.name}.`,
};

export default function TermsPage() {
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
          Terms of Service
        </h1>
        <p className="mt-2 text-[14px] font-bold text-[#66666B]">
          Last updated: {COMPANY_INFO.foundedYear}
        </p>

        <div className="mt-8 space-y-6 text-[15.5px] font-medium leading-relaxed text-[#0A0A0A]/85">
          <section>
            <h2 className="text-[18px] font-extrabold text-[#0A0A0A]">
              1. Scope & Deliverables
            </h2>
            <p className="mt-2 text-[#66666B]">
              Every project with {COMPANY_INFO.name} begins with an agreed written scope covering modules, deliverables, timeline, and acceptance criteria before production work proceeds.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-extrabold text-[#0A0A0A]">
              2. Intellectual Property & Ownership
            </h2>
            <p className="mt-2 text-[#66666B]">
              Upon final delivery and agreed settlement, clients receive full ownership of the custom project source code, configuration files, and documentation produced for their engagement.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-extrabold text-[#0A0A0A]">
              3. Third-Party Services & Hosting
            </h2>
            <p className="mt-2 text-[#66666B]">
              Domain registrars, cloud hosting platforms, and app store accounts remain under the client&apos;s own credentials and respective provider terms.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-extrabold text-[#0A0A0A]">
              4. Contact
            </h2>
            <p className="mt-2 text-[#66666B]">
              Questions regarding these terms may be sent to{" "}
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
