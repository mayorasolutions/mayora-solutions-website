import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { InnerFooter } from "@/components/layout/InnerFooter";

/**
 * Custom 404 Error Page
 * Keeps missing routes aligned with Mayora Solutions' monochrome Apple aesthetic
 * and routes visitors back into core pages.
 */
export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-black/[0.08] bg-white p-2.5 shadow-xs">
          <Image
            src="/images/mayora-mark.png"
            alt="Mayora Solutions logo"
            width={36}
            height={32}
            className="h-8 w-auto object-contain"
          />
        </div>

        <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-[#F5F5F7] px-3.5 py-1 text-[12px] font-extrabold text-[#0A0A0A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />
          <span>404 • Page Not Found</span>
        </span>

        <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-3 max-w-md text-[16px] font-medium leading-relaxed text-[#66666B]">
          The link may have moved or been typed incorrectly. Return to Mayora Solutions or jump straight to our services.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-[14.5px] font-bold text-white transition-all duration-150 hover:bg-[#1D1D1F]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-[#F5F5F7] px-6 py-3 text-[14.5px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#ECECF0]"
          >
            Start a Project
            <ArrowRight className="h-4 w-4 text-[#0A0A0A]" />
          </Link>
        </div>
      </div>
      <InnerFooter />
    </div>
  );
}
