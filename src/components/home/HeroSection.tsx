"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

/**
 * HeroSection (Section 1 of 4)
 * Clean logo lockup, two-line outcome headline, single primary CTA,
 * six capability shortcuts, and single-scroll cue.
 */
export function HeroSection() {
  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (!el) return;
    const header = document.querySelector("header");
    const navHeight = header ? header.getBoundingClientRect().height : 57;
    const targetTop = Math.max(
      0,
      Math.round(el.getBoundingClientRect().top + window.scrollY - navHeight)
    );
    window.scrollTo({
      top: targetTop,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100dvh-3.55rem)] scroll-mt-14 items-center justify-center overflow-hidden px-5 py-6 sm:px-8 sm:py-8"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <Image
          src="/images/mayora-wordmark.png"
          alt="Mayora Solutions"
          width={180}
          height={149}
          priority
          className="h-20 w-auto object-contain sm:h-24"
        />

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl lg:text-[56px]">
          Software that turns
          <br />
          vision into VALUE.
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-[16.5px] font-medium leading-relaxed text-[#66666B] sm:text-[18px]">
          Thoughtful digital systems designed to solve real problems and keep your work moving.
        </p>

        <div className="mt-7 flex items-center justify-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-7 py-3.5 text-[15px] font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1D1D1F] active:scale-[0.98]"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mx-auto mt-8 grid w-full max-w-3xl grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex items-center justify-center gap-1.5 rounded-2xl border border-black/[0.08] bg-[#F5F5F7] px-3 py-2.5 text-[12.5px] font-bold text-[#0A0A0A] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
            >
              <span className="text-[#0A0A0A]">
                <ServiceIcon slug={service.slug} className="h-3.5 w-3.5" />
              </span>
              <span>{service.shortTitle}</span>
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={scrollToServices}
          className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-[12px] font-bold text-[#66666B] transition-colors duration-150 hover:border-black/20 hover:text-[#0A0A0A]"
        >
          <span>Scroll for next section</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#0A0A0A]" />
        </button>
      </div>
    </section>
  );
}
