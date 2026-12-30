"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/#services", id: "services", label: "Services" },
  { href: "/#why-us", id: "why-us", label: "Why Us" },
  { href: "/#our-works", id: "our-works", label: "Our Works" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

/**
 * Sticky frosted-glass corporate navigation bar featuring the Mayora Solutions
 * brand mark, vision to VALUE tagline, and direct section navigation.
 */
export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // /services/website renders full-viewport standalone websites without nested chrome
  if (pathname === "/services/website") {
    return null;
  }

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string,
    href: string
  ) => {
    setMobileOpen(false);
    if (pathname !== "/") return;

    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    const header = document.querySelector("header");
    const navHeight = header ? header.getBoundingClientRect().height : 57;
    const docTop = target.getBoundingClientRect().top + window.scrollY;
    const extraOffset = id === "our-works" ? 8 : 0;

    window.scrollTo({
      top: Math.max(0, Math.round(docTop - navHeight - extraOffset)),
      behavior: "smooth",
    });
    window.history.replaceState(null, "", href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.08] apple-glass">
      <div className="mx-auto flex min-h-14 max-w-6xl items-center justify-between gap-2 px-4 py-2 sm:px-8">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 focus:outline-none sm:gap-2.5"
          onClick={(e) => {
            setMobileOpen(false);
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              window.history.replaceState(null, "", "/");
            }
          }}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-black/[0.08] bg-white p-1 shadow-xs transition-transform duration-150 ease-out group-hover:scale-105 active:scale-95">
            <Image
              src="/images/mayora-mark.png"
              alt="Mayora Solutions logo"
              width={24}
              height={22}
              priority
              className="h-5 w-auto object-contain"
            />
          </span>
          <div className="flex min-w-0 items-baseline gap-2">
            <span className="truncate text-[15px] font-extrabold tracking-tight text-[#0A0A0A] sm:text-[16px]">
              Mayora Solutions
            </span>
            <span className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#66666B] sm:inline-block">
              vision to VALUE
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => handleSectionClick(e, item.id, item.href)}
              className="rounded-full px-3.5 py-1.5 text-[14px] font-semibold text-[#66666B] transition-colors duration-150 hover:bg-[#F5F5F7] hover:text-[#0A0A0A]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={(e) => handleSectionClick(e, "contact", "/#contact")}
            className="ml-2 inline-flex items-center gap-1 rounded-full bg-[#0A0A0A] px-4 py-1.5 text-[13.5px] font-bold text-white shadow-sm transition-all duration-150 hover:bg-[#1D1D1F] active:scale-[0.97]"
          >
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F5F7] text-[#0A0A0A] transition-transform duration-150 active:scale-95 md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <div
        className={`grid transition-all duration-150 ease-out md:hidden ${
          mobileOpen
            ? "grid-rows-[1fr] border-t border-black/[0.08] bg-white/95 opacity-100"
            : "pointer-events-none invisible grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-1.5 px-4 pb-5 pt-3 sm:px-5">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-2 pb-2.5">
              <span className="text-[13px] font-extrabold tracking-tight text-[#0A0A0A]">
                Mayora Solutions
              </span>
              <span className="inline-flex shrink-0 items-center rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#66666B]">
                vision to VALUE
              </span>
            </div>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleSectionClick(e, item.id, item.href)}
                className="rounded-2xl px-4 py-2.5 text-[15px] font-bold text-[#66666B] transition-colors duration-150 hover:bg-[#F5F5F7]/70 hover:text-[#0A0A0A]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={(e) => handleSectionClick(e, "contact", "/#contact")}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-[14px] font-bold text-white transition-colors duration-150 hover:bg-[#1D1D1F]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
