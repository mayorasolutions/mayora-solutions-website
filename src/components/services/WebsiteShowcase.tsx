"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { IBM_Plex_Mono, IBM_Plex_Sans, Outfit } from "next/font/google";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { EnterpriseWebsiteDemo } from "@/components/services/EnterpriseWebsiteDemo";
import { CustomerWebsiteDemo } from "@/components/services/CustomerWebsiteDemo";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-enterprise-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-enterprise-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-customer-sans",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

type DemoMode = "enterprise" | "customer";

interface WebsiteShowcaseProps {
  service: ServiceItem;
}

/**
 * WebsiteShowcase
 * Renders standalone full-viewport websites directly at pixel 0 with zero
 * nested outer chrome. A single floating top pill lets visitors slide
 * between Enterprise and Customer websites or return to Mayora Solutions.
 */
export function WebsiteShowcase({ service }: WebsiteShowcaseProps) {
  const [mode, setMode] = useState<DemoMode>("enterprise");
  const [direction, setDirection] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const switchMode = (nextMode: DemoMode) => {
    if (nextMode === mode) return;
    setDirection(nextMode === "customer" ? 1 : -1);
    setMode(nextMode);
    window.scrollTo({ top: 0, behavior: "smooth" });
    triggerToast(
      nextMode === "customer"
        ? "Switched to Customer E-Commerce Website"
        : "Switched to Enterprise B2B Website"
    );
  };

  return (
    <div
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} ${outfit.variable} relative min-h-screen w-full overflow-x-hidden bg-white`}
    >
      <style>{`
        @keyframes appleSlideLeft {
          from { opacity: 0; transform: translateX(3%); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes appleSlideRight {
          from { opacity: 0; transform: translateX(-3%); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes appleToastIn {
          from { opacity: 0; transform: translateY(10px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      {/* Full-Viewport Standalone Website (Slides Horizontally) */}
      <div
        key={mode}
        className={
          direction > 0
            ? "w-full animate-[appleSlideLeft_0.22s_ease-out]"
            : "w-full animate-[appleSlideRight_0.22s_ease-out]"
        }
      >
        {mode === "enterprise" ? (
          <EnterpriseWebsiteDemo service={service} onAction={triggerToast} />
        ) : (
          <CustomerWebsiteDemo service={service} onAction={triggerToast} />
        )}
      </div>

      {/* Live Action Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 animate-[appleToastIn_0.18s_ease-out] items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-[#0A0A0A] px-4 py-2 text-[12.5px] font-bold text-white shadow-xl"
        >
          <Sparkles className="h-3.5 w-3.5 text-white" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top-Visible Floating Switcher Pill */}
      <div className="fixed top-3 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-black/15 bg-white/92 p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl">
        <Link
          href="/services"
          className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[12.5px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#F5F5F7]"
          title="Back to Mayora Solutions Services"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Mayora</span>
        </Link>

        {/* Single Sliding Toggle: Enterprise <-> Customer */}
        <div
          role="tablist"
          aria-label="Switch website type"
          className="inline-grid grid-cols-2 rounded-full bg-[#F5F5F7] p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "enterprise"}
            onClick={() => switchMode("enterprise")}
            className={`relative flex items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition-all duration-150 sm:px-4 ${
              mode === "enterprise"
                ? "bg-[#0A0A0A] text-white shadow-xs"
                : "text-[#66666B] hover:text-[#0A0A0A]"
            }`}
          >
            <Building2 className="h-3.5 w-3.5" />
            <span>Enterprise</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === "customer"}
            onClick={() => switchMode("customer")}
            className={`relative flex items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition-all duration-150 sm:px-4 ${
              mode === "customer"
                ? "bg-[#0A0A0A] text-white shadow-xs"
                : "text-[#66666B] hover:text-[#0A0A0A]"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Customer</span>
          </button>
        </div>

        <Link
          href="/contact?service=website"
          className="inline-flex items-center gap-1 rounded-full bg-[#0A0A0A] px-3.5 py-1.5 text-[12.5px] font-bold text-white transition-colors hover:bg-[#1D1D1F]"
        >
          <span className="hidden sm:inline">Build Yours</span>
          <span className="sm:hidden">Start</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
