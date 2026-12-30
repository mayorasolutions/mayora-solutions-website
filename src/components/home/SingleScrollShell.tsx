"use client";

import { useEffect, useState, type ReactNode } from "react";

const SECTION_META = [
  { id: "hero", label: "Overview" },
  { id: "services", label: "Services" },
  { id: "why-us", label: "Why Us" },
  { id: "contact", label: "Contact" },
];

const FALLBACK_NAVBAR_HEIGHT = 57;
const WHEEL_LOCK_MS = 520;

function getNavbarHeight(): number {
  const header = document.querySelector("header");
  return header ? header.getBoundingClientRect().height : FALLBACK_NAVBAR_HEIGHT;
}

function getSectionTargetTop(el: HTMLElement, index: number): number {
  if (index === 0) return 0;
  const navHeight = getNavbarHeight();
  const docTop = el.getBoundingClientRect().top + window.scrollY;
  return Math.max(0, Math.round(docTop - navHeight));
}

/**
 * SingleScrollShell
 * Enables clean desktop single-scroll section stepping using true viewport
 * coordinates below the sticky navbar, plus full hash sync (/ #services,
 * / #why-us, / #contact) without cutting off bottom footer content.
 */
export function SingleScrollShell({ children }: { children: ReactNode }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let locked = false;
    let lockTimer: ReturnType<typeof setTimeout> | null = null;

    const getSections = (): HTMLElement[] =>
      SECTION_META.map((item) => document.getElementById(item.id)).filter(
        (el): el is HTMLElement => el !== null
      );

    const getCurrentSectionIndex = (sections: HTMLElement[]): number => {
      const navHeight = getNavbarHeight();
      const markerY = window.scrollY + navHeight + 60;
      let current = 0;
      for (let i = 0; i < sections.length; i++) {
        const secDocTop =
          sections[i].getBoundingClientRect().top + window.scrollY;
        if (secDocTop <= markerY) {
          current = i;
        }
      }
      return current;
    };

    const scrollToSection = (index: number, instant = false) => {
      const sections = getSections();
      const target = sections[index];
      if (!target) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const top = getSectionTargetTop(target, index);
      window.scrollTo({
        top,
        behavior: instant || prefersReduced ? "auto" : "smooth",
      });
      setActiveIndex(index);
    };

    const handleScroll = () => {
      const sections = getSections();
      setActiveIndex(getCurrentSectionIndex(sections));
    };

    const syncToHash = () => {
      const rawHash = window.location.hash.replace(/^#/, "");
      if (!rawHash) {
        handleScroll();
        return;
      }
      const targetEl = document.getElementById(rawHash);
      if (!targetEl) {
        handleScroll();
        return;
      }
      const sectionIdx = SECTION_META.findIndex((item) => item.id === rawHash);
      const resolvedIdx =
        sectionIdx !== -1 ? sectionIdx : rawHash === "our-works" ? 2 : 0;

      if (sectionIdx !== -1) {
        scrollToSection(sectionIdx, true);
        return;
      }
      const navHeight = getNavbarHeight();
      const docTop = targetEl.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, Math.round(docTop - navHeight - 8)),
        behavior: "auto",
      });
      setActiveIndex(resolvedIdx);
    };

    syncToHash();
    window.addEventListener("hashchange", syncToHash);

    const handleWheel = (event: WheelEvent) => {
      if (window.innerWidth < 768) return;
      if (Math.abs(event.deltaY) < 4) return;

      const sections = getSections();
      if (sections.length === 0) return;

      const currentIdx = getCurrentSectionIndex(sections);
      const currentEl = sections[currentIdx];
      const rect = currentEl.getBoundingClientRect();

      // Let tall sections scroll down to their bottom before stepping to the next section
      if (event.deltaY > 0 && rect.bottom > window.innerHeight + 10) {
        return;
      }

      event.preventDefault();
      if (locked) return;

      const nextIdx =
        event.deltaY > 0
          ? Math.min(sections.length - 1, currentIdx + 1)
          : Math.max(0, currentIdx - 1);

      if (nextIdx === currentIdx) return;

      locked = true;
      scrollToSection(nextIdx);
      if (lockTimer) clearTimeout(lockTimer);
      lockTimer = setTimeout(() => {
        locked = false;
      }, WHEEL_LOCK_MS);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (window.innerWidth < 768) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        const sections = getSections();
        const currentIdx = getCurrentSectionIndex(sections);
        scrollToSection(Math.min(sections.length - 1, currentIdx + 1));
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        const sections = getSections();
        const currentIdx = getCurrentSectionIndex(sections);
        scrollToSection(Math.max(0, currentIdx - 1));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (lockTimer) clearTimeout(lockTimer);
      window.removeEventListener("hashchange", syncToHash);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const jumpTo = (id: string, index: number) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({
      top: getSectionTargetTop(el, index),
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <div className="relative">
      {children}

      {/* Minimal right-edge section indicator for desktop single-scroll clarity */}
      <aside
        aria-label="Section navigation"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:flex"
      >
        {SECTION_META.map((sec, idx) => {
          const active = activeIndex === idx;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.id, idx)}
              aria-label={`Jump to ${sec.label}`}
              className="group flex items-center gap-2 focus:outline-none"
            >
              <span
                className={`rounded-full bg-[#0A0A0A] px-2.5 py-0.5 text-[11px] font-bold text-white transition-all duration-150 ${
                  active
                    ? "opacity-100 translate-x-0"
                    : "pointer-events-none translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-150 ${
                  active
                    ? "h-6 w-2 bg-[#0A0A0A]"
                    : "h-2 w-2 bg-[#0A0A0A]/25 group-hover:bg-[#0A0A0A]/60"
                }`}
              />
            </button>
          );
        })}
      </aside>
    </div>
  );
}
