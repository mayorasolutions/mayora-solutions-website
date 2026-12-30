import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { APPROACH_PILLARS } from "@/data/approach";

const UPCOMING_SLOTS = ["01", "02", "03"] as const;

/**
 * WhyChooseUsSection (Section 3 of 4)
 * Combines two divisions inside one section:
 *   1. Why Choose Us — four plain-English engineering pillars linking to /approach/[slug]
 *   2. Our Works — three upcoming placeholder cards ready for future client launches
 */
export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="flex min-h-[calc(100dvh-3.55rem)] scroll-mt-14 items-center border-t border-black/[0.08] bg-white px-5 py-5 sm:px-8 sm:py-6"
    >
      <div className="mx-auto w-full max-w-6xl space-y-4 sm:space-y-5">
        {/* Division 1: Why Choose Us */}
        <div>
          <p className="inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#0A0A0A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />
            <span>Why Choose Us</span>
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
            Simple building-block software you can understand and own.
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {APPROACH_PILLARS.map((pillar) => (
              <Link
                key={pillar.slug}
                href={`/approach/${pillar.slug}`}
                className="group flex flex-col justify-between rounded-[22px] border border-black/[0.08] bg-[#F5F5F7]/75 p-4.5 transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_10px_24px_rgba(10,10,10,0.06)] active:scale-[0.985]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#0A0A0A] text-[12px] font-extrabold text-white">
                      {pillar.number}
                    </span>
                    <span className="rounded-full border border-black/[0.08] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#66666B]">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[17.5px] font-extrabold tracking-tight text-[#0A0A0A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] font-medium leading-snug text-[#66666B]">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-black/[0.06] pt-2.5">
                  <span className="text-[12px] font-bold text-[#66666B]">
                    {pillar.stackTitle}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[13px] font-extrabold text-[#0A0A0A] transition-transform duration-150 group-hover:translate-x-0.5">
                    Inside {pillar.shortTitle}
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#0A0A0A]" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Division 2: Our Works (3 Empty Upcoming Cards) */}
        <div
          id="our-works"
          className="scroll-mt-16 border-t border-black/[0.08] pt-5"
        >
          <div className="flex items-center justify-between">
            <p className="inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#0A0A0A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />
              <span>Our Works</span>
            </p>
            <span className="text-[12px] font-bold text-[#66666B]">
              Upcoming
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {UPCOMING_SLOTS.map((slot) => (
              <div
                key={slot}
                className="flex min-h-[96px] flex-col justify-between rounded-[20px] border border-dashed border-black/20 bg-[#F5F5F7]/50 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-[#66666B]">
                    {slot}
                  </span>
                  <span className="rounded-full border border-black/[0.08] bg-white px-2.5 py-0.5 text-[10.5px] font-bold text-[#0A0A0A]">
                    Upcoming
                  </span>
                </div>
                <p className="text-[13.5px] font-bold text-[#66666B]">
                  Upcoming Project
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
