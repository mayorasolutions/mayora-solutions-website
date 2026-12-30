import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { InnerFooter } from "@/components/layout/InnerFooter";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Mayora Solutions services: Website Development, Android Applications, Workflow Automation, Cloud Hosting, SEO Optimization, and Support.",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
      <div className="mx-auto w-full max-w-6xl flex-1 px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-[#F5F5F7] px-3.5 py-1.5 text-[13px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#ECECF0]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>

          <div className="mt-6 max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#0A0A0A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" aria-hidden="true" />
              <span>Services • vision to VALUE</span>
            </p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
              Practical digital solutions built for business delivery.
            </h1>
            <p className="mt-4 text-[17px] font-medium leading-relaxed text-[#66666B]">
              Every engagement starts with clean modular scope, clear ownership, and zero agency overhead.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SERVICES.map((service) => (
            <div
              key={service.slug}
              className="flex h-full flex-col justify-between rounded-[28px] border border-black/[0.08] bg-[#F5F5F7]/75 p-7 transition-all duration-150 hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_34px_rgba(0,0,0,0.06)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0A0A0A] text-white">
                    <ServiceIcon slug={service.slug} className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-black/[0.08] bg-white px-3 py-1 text-[12px] font-bold text-[#0A0A0A]">
                    {service.scopeBadge}
                  </span>
                </div>

                <h2 className="mt-6 text-[24px] font-extrabold tracking-tight text-[#0A0A0A]">
                  {service.title}
                </h2>
                <p className="mt-2 text-[15.5px] font-medium leading-relaxed text-[#66666B]">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14.5px] font-semibold text-[#1D1D1F]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] pt-5">
                <Link
                  href={`/services/${service.slug}`}
                  className="group/link inline-flex items-center gap-1.5 text-[14.5px] font-extrabold text-[#0A0A0A] transition-colors duration-150 hover:text-[#66666B]"
                >
                  Open Service Details
                  <ArrowUpRight className="h-4 w-4 text-[#0A0A0A] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </Link>
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-[13px] font-bold text-white transition-all duration-150 hover:scale-[1.02] hover:bg-[#1D1D1F] active:scale-[0.98]"
                >
                  Request This
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <InnerFooter />
    </div>
  );
}
