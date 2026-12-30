"use client";

import { useEffect, useState, type ReactNode } from "react";

const SECTION_META = [
  { id: "hero", label: "Overview" },
  { id: "services", label: "Services" },
  { id: "why-us", label: "Why Us" },
  { id: "contact", label: "Contact" },
];

const NAVBAR_OFFSET = 56;
const WHEEL_LOCK_MS = 520;

/**
 * SingleScrollShell
 * Enables clean single-scroll section stepping on desktop viewports (>= 768px)
 * so one scroll input moves cleanly to the next or previous section, accompanied
 * by a minimal floating section indicator.
 */
export function SingleScrollShell({ children }: { children: ReactNode }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("home-snap-mode");

    let locked = false;
    let lockTimer: ReturnType<typeof setTimeout> | null = null;

    const getSections = (): HTMLElement[] =>
      SECTION_META.map((item) => document.getElementById(item.id)).filter(
        (el): el is HTMLElement => el !== null
      );

    const getCurrentSectionIndex = (sections: HTMLElement[]): number => {
      const scrollTop = window.scrollY + NAVBAR_OFFSET + 40;
      let current = 0;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= scrollTop) {
          current = i;
        }
      }
      return current;
    };

    const scrollToSection = (index: number) => {
      const sections = getSections();
      const target = sections[index];
      if (!target) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const top = Math.max(0, target.offsetTop - NAVBAR_OFFSET);
      window.scrollTo({
        top,
        behavior: prefersReduced ? "auto" : "smooth",
      });
      setActiveIndex(index);
    };

    const handleScroll = () => {
      const sections = getSections();
      setActiveIndex(getCurrentSectionIndex(sections));
    };

    const handleWheel = (event: WheelEvent) => {
      if (window.innerWidth < 768) return;
      if (Math.abs(event.deltaY) < 12) return;

      const sections = getSections();
      if (sections.length === 0) return;

      const currentIdx = getCurrentSectionIndex(sections);
      const currentEl = sections[currentIdx];

      // Allow normal internal scrolling if a short viewport overflows a section slightly
      const sectionBottom = currentEl.offsetTop + currentEl.offsetHeight;
      const viewportBottom = window.scrollY + window.innerHeight;
      const sectionTop = currentEl.offsetTop - NAVBAR_OFFSET;

      if (event.deltaY > 0 && viewportBottom + 16 < sectionBottom) {
        return;
      }
      if (event.deltaY < 0 && window.scrollY - 16 > sectionTop) {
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
      root.classList.remove("home-snap-mode");
      if (lockTimer) clearTimeout(lockTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const jumpTo = (id: string, index: number) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({
      top: Math.max(0, el.offsetTop - NAVBAR_OFFSET),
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
              className="group flex items-center gap-2 rounded-full py-0.5 pl-2 pr-1 text-right focus:outline-none"
            >
              <span
                className={`text-[11px] font-bold transition-all duration-200 ${
                  active
                    ? "opacity-100 text-[#0A0A0A]"
                    : "opacity-0 text-[#66666B] group-hover:opacity-100"
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-200 ${
                  active
                    ? "h-5 w-2 bg-[#0A0A0A] ring-2 ring-[#0066FF]/30"
                    : "h-2 w-2 bg-black/20 group-hover:bg-black/50"
                }`}
              />
            </button>
          );
        })}
      </aside>
    </div>
  );
}
