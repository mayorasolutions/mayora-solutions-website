"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CORPORATE_FAQS } from "@/data/corporate";

/**
 * CorporateFaqAccordion
 * Interactive FAQ list answering common client questions on workflow,
 * modular maintainability, and source code ownership.
 */
export function CorporateFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {CORPORATE_FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-[22px] border border-black/[0.08] bg-white"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-[15.5px] font-extrabold text-[#0A0A0A] transition-colors hover:bg-[#F5F5F7]/60"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`h-4.5 w-4.5 shrink-0 text-[#0A0A0A] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="border-t border-black/[0.06] px-6 py-4 text-[14.5px] font-medium leading-relaxed text-[#66666B]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
