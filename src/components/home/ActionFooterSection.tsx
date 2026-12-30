import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/corporate";

/**
 * ActionFooterSection (Section 4 of 4)
 * Combines the problem-solving contact banner and the corporate footer
 * inside the fourth section so `/` stays strictly 4 sections.
 */
export function ActionFooterSection() {
  return (
    <section
      id="contact"
      className="flex min-h-[calc(100dvh-3.5rem)] snap-start snap-always flex-col justify-between border-t border-black/[0.08] bg-[#F5F5F7] px-5 pb-8 pt-10 sm:px-8 sm:pt-12"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between gap-8">
        <div className="my-auto">
          <div className="rounded-[30px] border border-black/[0.08] bg-white p-7 shadow-[0_6px_28px_rgba(10,10,10,0.04)] sm:p-11">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-[#F5F5F7] px-3.5 py-1 text-[12px] font-extrabold text-[#0A0A0A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />
                  <span>vision to VALUE</span>
                </span>
                <h2 className="mt-3.5 text-3xl font-extrabold tracking-[-0.02em] text-[#0A0A0A] sm:text-4xl">
                  Have a query or business bottleneck? We have the solution.
                </h2>
                <p className="mt-2.5 text-[15.5px] font-medium leading-relaxed text-[#66666B]">
                  Share what is slowing your workflow or what you want to launch—we map out clean modules and build a practical fix.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-7 py-3.5 text-[15px] font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1D1D1F] active:scale-[0.98]"
                >
                  Share Your Query
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center rounded-full border border-black/[0.08] bg-[#F5F5F7] px-6 py-3.5 text-[15px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#ECECF0]"
                >
                  About Us
                </Link>
              </div>
            </div>
          </div>
        </div>

        <footer className="grid grid-cols-2 gap-6 border-t border-black/[0.08] pt-6 text-[13.5px] sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/mayora-mark.png"
                alt="Mayora Solutions logo"
                width={22}
                height={20}
                className="h-5 w-auto object-contain"
              />
              <span className="font-extrabold text-[#0A0A0A]">
                Mayora Solutions
              </span>
            </div>
            <p className="mt-2 text-[12.5px] font-bold text-[#0A0A0A]">
              vision to VALUE
            </p>
            <p className="mt-1 text-[12.5px] font-medium text-[#66666B]">
              © {COMPANY_INFO.foundedYear} Mayora Solutions
            </p>
          </div>

          <div>
            <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
              Services
            </p>
            <ul className="mt-2.5 space-y-1.5 font-semibold text-[#66666B]">
              <li>
                <Link href="/services/website" className="hover:text-[#0A0A0A]">
                  Websites
                </Link>
              </li>
              <li>
                <Link href="/services/android" className="hover:text-[#0A0A0A]">
                  Android Apps
                </Link>
              </li>
              <li>
                <Link href="/services/automation" className="hover:text-[#0A0A0A]">
                  Automation
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#0A0A0A]">
                  Hosting, SEO & Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
              Company
            </p>
            <ul className="mt-2.5 space-y-1.5 font-semibold text-[#66666B]">
              <li>
                <Link href="/#why-us" className="hover:text-[#0A0A0A]">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#0A0A0A]">
                  About Mayora
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#0A0A0A]">
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
              Corporate & Legal
            </p>
            <ul className="mt-2.5 space-y-1.5 font-semibold text-[#66666B]">
              <li>
                <Link href="/privacy" className="hover:text-[#0A0A0A]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#0A0A0A]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-[#0A0A0A]"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
}
