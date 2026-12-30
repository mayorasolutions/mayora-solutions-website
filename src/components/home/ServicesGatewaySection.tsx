import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

/**
 * ServicesGatewaySection (Section 2 of 4)
 * Displays six practical software and automation services in a compact
 * 3x2 desktop bento grid, routing inside each dedicated service page.
 */
export function ServicesGatewaySection() {
  return (
    <section
      id="services"
      className="flex min-h-[calc(100dvh-3.5rem)] snap-start snap-always items-center border-t border-black/[0.08] bg-[#F5F5F7]/75 px-5 py-8 sm:px-8 sm:py-10"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[12.5px] font-extrabold uppercase tracking-[0.12em] text-[#0A0A0A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />
              <span>What We Provide</span>
            </p>
            <h2 className="mt-1.5 text-3xl font-extrabold tracking-[-0.02em] text-[#0A0A0A] sm:text-4xl">
              Practical digital solutions built for business outcomes.
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-1 text-[14px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:text-[#66666B]"
          >
            View all capabilities
            <ArrowUpRight className="h-4 w-4 text-[#0A0A0A] transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex h-full flex-col justify-between rounded-[24px] border border-black/[0.08] bg-white p-5 shadow-[0_2px_12px_rgba(10,10,10,0.03)] transition-all duration-150 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(10,10,10,0.08)] active:scale-[0.985]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A0A0A] text-white transition-transform duration-150 group-hover:scale-105">
                    <ServiceIcon slug={service.slug} className="h-4.5 w-4.5" />
                  </div>
                  <span className="rounded-full border border-black/[0.08] bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-bold text-[#66666B]">
                    {service.scopeBadge}
                  </span>
                </div>

                <h3 className="mt-3.5 text-[18.5px] font-extrabold tracking-tight text-[#0A0A0A]">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-[14px] font-medium leading-relaxed text-[#66666B]">
                  {service.summary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-3">
                <span className="text-[12px] font-bold text-[#66666B]">
                  {service.shortTitle}
                </span>
                <span className="inline-flex items-center gap-1 text-[13px] font-extrabold text-[#0A0A0A] transition-transform duration-150 group-hover:translate-x-0.5">
                  Inside {service.shortTitle}
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#0A0A0A]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
