import Image from "next/image";
import Link from "next/link";
import { COMPANY_INFO } from "@/data/corporate";

/**
 * Corporate footer shared across inner pages with logo mark,
 * company quote, core page links, and legal compliance links.
 */
export function InnerFooter() {
  return (
    <footer className="border-t border-black/[0.08] bg-[#F5F5F7] px-5 py-10 sm:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2.5 hover:opacity-80">
            <Image
              src="/images/mayora-mark.png"
              alt="Mayora Solutions logo"
              width={22}
              height={20}
              className="h-5 w-auto object-contain"
            />
            <span className="text-[15px] font-extrabold text-[#0A0A0A]">
              {COMPANY_INFO.name}
            </span>
          </Link>
          <p className="mt-2.5 text-[13px] font-bold text-[#0A0A0A]">
            {COMPANY_INFO.quote}
          </p>
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="mt-1.5 block break-all text-[13px] font-semibold text-[#66666B] hover:text-[#0A0A0A]"
          >
            {COMPANY_INFO.email}
          </a>
          <p className="mt-1.5 text-[13px] font-medium text-[#66666B]">
            Modular Websites, Android Apps, Hosting & Technical SEO.
          </p>
        </div>

        <div>
          <p className="text-[12px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
            Services
          </p>
          <ul className="mt-3 space-y-2 text-[13.5px] font-semibold text-[#66666B]">
            <li>
              <Link href="/services/website" className="hover:text-[#0A0A0A]">
                Website Development
              </Link>
            </li>
            <li>
              <Link href="/services/android" className="hover:text-[#0A0A0A]">
                Android Application
              </Link>
            </li>
            <li>
              <Link href="/services/automation" className="hover:text-[#0A0A0A]">
                Workflow Automation
              </Link>
            </li>
            <li>
              <Link href="/services/hosting" className="hover:text-[#0A0A0A]">
                Hosting & Deployment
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
          <p className="text-[12px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
            Company
          </p>
          <ul className="mt-3 space-y-2 text-[13.5px] font-semibold text-[#66666B]">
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
          <p className="text-[12px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
            Legal
          </p>
          <ul className="mt-3 space-y-2 text-[13.5px] font-semibold text-[#66666B]">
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
          <p className="mt-4 text-[12.5px] font-semibold text-[#66666B]">
            © {COMPANY_INFO.foundedYear} {COMPANY_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
