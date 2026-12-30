"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Outfit } from "next/font/google";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { CustomerWebsiteDemo } from "@/components/services/CustomerWebsiteDemo";

const outfit = Outfit({
  variable: "--font-customer-sans",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

interface WebsiteShowcaseProps {
  service: ServiceItem;
}

/**
 * WebsiteShowcase
 * Renders the live interactive website showcase directly with a compact
 * top bar returning directly to Services (/#services) or starting a project.
 */
export function WebsiteShowcase({ service }: WebsiteShowcaseProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  return (
    <div
      className={`${outfit.variable} relative min-h-screen w-full overflow-x-hidden bg-white`}
    >
      <style>{`
        @keyframes appleToastIn {
          from { opacity: 0; transform: translateY(10px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      {/* Full-Viewport Standalone Website */}
      <CustomerWebsiteDemo service={service} onAction={triggerToast} />

      {/* Live Action Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 animate-[appleToastIn_0.18s_ease-out] items-center gap-2 rounded-full border border-white/15 bg-[#0A0A0A] px-4 py-2 text-center text-[12.5px] font-bold text-white shadow-xl"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-white" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Floating Bar */}
      <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3">
        <div className="pointer-events-auto inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full border border-black/15 bg-white/95 p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:gap-2">
          <Link
            href="/#services"
            className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[12.5px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#F5F5F7]"
            title="Back to Services"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Services</span>
          </Link>

          <span className="rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-[12.5px] font-extrabold text-[#0A0A0A]">
            Website
          </span>

          <Link
            href="/?service=website#contact"
            className="inline-flex items-center gap-1 rounded-full bg-[#0A0A0A] px-3.5 py-1.5 text-[12.5px] font-bold text-white transition-colors hover:bg-[#1D1D1F]"
          >
            <span className="hidden sm:inline">Build Yours</span>
            <span className="sm:hidden">Start</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
