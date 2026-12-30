import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Mail } from "lucide-react";
import { COMPANY_INFO, CORPORATE_COMMITMENTS } from "@/data/corporate";
import { InquiryForm } from "@/components/contact/InquiryForm";

/**
 * ActionFooterSection (Section 4 of 4)
 * Combines a 2-column Contact section (Left: mini About Us + direct email,
 * Right: inline 3-field inquiry form) with the corporate footer.
 */
export function ActionFooterSection() {
  const highlights = CORPORATE_COMMITMENTS.slice(0, 2);

  return (
    <section
      id="contact"
      className="flex min-h-[calc(100dvh-3.55rem)] scroll-mt-14 flex-col justify-between border-t border-black/[0.08] bg-[#F5F5F7] px-5 py-6 sm:px-8 sm:py-8"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between gap-6">
        <div className="my-auto">
          <div className="grid grid-cols-1 gap-6 rounded-[28px] border border-black/[0.08] bg-white p-6 shadow-[0_6px_28px_rgba(10,10,10,0.04)] sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* Left Side: Mini About Us + Direct Email */}
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-[#F5F5F7] px-3 py-1 text-[11.5px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />
                  <span>About Us</span>
                </span>
                <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[11.5px] font-bold text-[#66666B]">
                  vision to VALUE
                </span>
              </div>

              <h2 className="mt-3.5 text-2xl font-extrabold tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
                Clean modular software built for real outcomes.
              </h2>

              <p className="mt-2.5 text-[14.5px] font-medium leading-relaxed text-[#66666B]">
                {COMPANY_INFO.positioning}
              </p>

              <ul className="mt-4 space-y-2">
                {highlights.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-2 text-[13.5px] font-semibold text-[#0A0A0A]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]" />
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="mt-5 inline-flex max-w-full items-center gap-2 break-all rounded-full border border-black/[0.08] bg-[#F5F5F7] px-4 py-2 text-[13px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#ECECF0]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#0A0A0A]" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>

            {/* Right Side: Direct Contact Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-64 animate-pulse rounded-[26px] border border-black/[0.06] bg-[#F5F5F7]" />
                }
              >
                <InquiryForm />
              </Suspense>
            </div>
          </div>
        </div>

        <footer className="grid grid-cols-2 gap-5 border-t border-black/[0.08] pt-5 text-[13.5px] sm:grid-cols-4">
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
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="mt-1.5 inline-flex items-center gap-1.5 break-all text-[12.5px] font-semibold text-[#66666B] hover:text-[#0A0A0A]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A]" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <p className="mt-1.5 text-[12.5px] font-medium text-[#66666B]">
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
                <Link href="/services/hosting" className="hover:text-[#0A0A0A]">
                  Hosting
                </Link>
              </li>
              <li>
                <Link href="/services/seo" className="hover:text-[#0A0A0A]">
                  SEO Optimization
                </Link>
              </li>
              <li>
                <Link href="/services/maintenance" className="hover:text-[#0A0A0A]">
                  Support & UI Refresh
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
                <Link href="/#our-works" className="hover:text-[#0A0A0A]">
                  Our Works
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-[#0A0A0A]">
                  Contact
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
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
}
