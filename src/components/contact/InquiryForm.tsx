"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Copy, Mail, Send } from "lucide-react";
import { SERVICES, type ServiceSlug } from "@/data/services";
import { COMPANY_INFO } from "@/data/corporate";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

const TIMELINES = ["Priority Start", "Standard Rollout", "Flexible"];

function isValidService(value: string | null): value is ServiceSlug {
  return (
    value === "website" ||
    value === "android" ||
    value === "automation" ||
    value === "hosting" ||
    value === "seo" ||
    value === "maintenance"
  );
}

export function InquiryForm() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("service");
  const initialService: ServiceSlug = isValidService(initialParam)
    ? initialParam
    : "website";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [selectedServices, setSelectedServices] = useState<ServiceSlug[]>([
    initialService,
  ]);
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [brief, setBrief] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<"delivered" | "ready">("ready");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [botCheck, setBotCheck] = useState(false);

  const toggleService = (slug: ServiceSlug) => {
    setSelectedServices((prev) => {
      if (prev.includes(slug)) {
        return prev.length > 1 ? prev.filter((item) => item !== slug) : prev;
      }
      return [...prev, slug];
    });
  };

  const serviceLabels = selectedServices
    .map((slug) => SERVICES.find((s) => s.slug === slug)?.title ?? slug)
    .join(", ");

  const summaryText = `Mayora Solutions — Project Inquiry
Name: ${name}
Email: ${email}
Business: ${business || "Not specified"}
Services: ${serviceLabels}
Target Timeline: ${timeline}

Project Brief:
${brief}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (botCheck) return;

    if (!name.trim() || !email.trim() || !brief.trim()) {
      setError("Please fill in your name, email address, and a short project brief.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");

    if (!COMPANY_INFO.web3FormsKey) {
      setDeliveryMode("ready");
      setSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: COMPANY_INFO.web3FormsKey,
          subject: `Mayora Solutions Inquiry: ${serviceLabels} (${name.trim()})`,
          from_name: "Mayora Solutions Website",
          name: name.trim(),
          email: email.trim(),
          business: business.trim() || "Not specified",
          services: serviceLabels,
          timeline,
          message: brief.trim(),
          botcheck: false,
        }),
      });
      const result = (await response.json()) as { success?: boolean; message?: string };
      if (response.ok && result.success) {
        setDeliveryMode("delivered");
        setSubmitted(true);
      } else {
        setDeliveryMode("ready");
        setSubmitted(true);
      }
    } catch {
      setDeliveryMode("ready");
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${serviceLabels} (${name})`
  )}&body=${encodeURIComponent(summaryText)}`;

  return submitted ? (
    <div
      key="submitted"
      className="animate-[appleTabIn_0.2s_ease-out] rounded-[30px] border border-black/[0.08] bg-[#F5F5F7]/85 p-7 sm:p-10"
    >
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0A0A0A] text-white">
        <Check className="h-6 w-6" />
      </div>

      <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-3xl">
        {deliveryMode === "delivered"
          ? "Inquiry sent to Mayora Solutions."
          : "Brief ready for Mayora Solutions."}
      </h2>
      <p className="mt-2 text-[15.5px] font-medium text-[#66666B]">
        {deliveryMode === "delivered"
          ? `Your inquiry has been delivered directly to ${COMPANY_INFO.email}. We will respond shortly.`
          : "Send it straight through your email app or copy the structured brief below."}
      </p>

      <pre className="mt-6 whitespace-pre-wrap rounded-2xl border border-black/[0.08] bg-white p-5 font-sans text-[14px] font-semibold leading-relaxed text-[#0A0A0A]">
        {summaryText}
      </pre>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {deliveryMode !== "delivered" && (
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-[14.5px] font-bold text-white shadow-sm transition-all duration-150 hover:bg-[#1D1D1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]/40 focus-visible:ring-offset-2 active:scale-[0.98]"
          >
            <Mail className="h-4 w-4" />
            Open in Email App
          </a>
        )}
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-5 py-3 text-[14.5px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#ECECF0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]/40"
        >
          {copied ? <Check className="h-4 w-4 text-[#0A0A0A]" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied Brief" : "Copy Brief"}
        </button>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="rounded-full px-4 py-3 text-[14px] font-bold text-[#66666B] transition-colors hover:text-[#0A0A0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]/40"
        >
          Edit Details
        </button>
      </div>
    </div>
  ) : (
    <form
      key="form"
      onSubmit={handleSubmit}
      noValidate
      className="animate-[appleTabIn_0.2s_ease-out] rounded-[30px] border border-black/[0.08] bg-[#F5F5F7]/85 p-7 sm:p-10"
    >
      <input
        type="checkbox"
        checked={botCheck}
        onChange={(e) => setBotCheck(e.target.checked)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div>
        <label className="text-[13px] font-extrabold uppercase tracking-wider text-[#66666B]">
          1. What do you want to build?
        </label>
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {SERVICES.map((service) => {
            const active = selectedServices.includes(service.slug);
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => toggleService(service.slug)}
                className={`flex items-center gap-2 rounded-2xl border px-3.5 py-3 text-left text-[13.5px] font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]/40 active:scale-[0.98] ${
                  active
                    ? "border-[#0A0A0A] bg-[#0A0A0A] text-white shadow-sm"
                    : "border-black/[0.08] bg-white text-[#66666B] hover:border-black/20 hover:text-[#0A0A0A]"
                }`}
              >
                <span className={active ? "text-white" : "text-[#0A0A0A]"}>
                  <ServiceIcon slug={service.slug} className="h-4 w-4" />
                </span>
                <span className="truncate">{service.shortTitle}</span>
                {active && (
                  <span
                    className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-white"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-7">
        <label className="text-[13px] font-extrabold uppercase tracking-wider text-[#66666B]">
          2. Target Timeline
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          {TIMELINES.map((item) => {
            const active = timeline === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTimeline(item)}
                className={`rounded-full px-4 py-2 text-[13.5px] font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]/40 ${
                  active
                    ? "bg-[#0A0A0A] text-white"
                    : "border border-black/[0.08] bg-white text-[#66666B] hover:text-[#0A0A0A]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-name"
            className="block text-[13px] font-bold text-[#0A0A0A]"
          >
            Your Name *
          </label>
          <input
            id="inquiry-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Arjun Mehta"
            className="mt-1.5 w-full rounded-2xl border border-black/[0.08] bg-white px-4 py-3 text-[15px] font-semibold text-[#0A0A0A] placeholder:text-[#66666B]/60 transition-shadow focus:border-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/20"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-email"
            className="block text-[13px] font-bold text-[#0A0A0A]"
          >
            Email Address *
          </label>
          <input
            id="inquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-2xl border border-black/[0.08] bg-white px-4 py-3 text-[15px] font-semibold text-[#0A0A0A] placeholder:text-[#66666B]/60 transition-shadow focus:border-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/20"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="inquiry-business"
          className="block text-[13px] font-bold text-[#0A0A0A]"
        >
          Business / Brand Name (optional)
        </label>
        <input
          id="inquiry-business"
          type="text"
          value={business}
          onChange={(e) => setBusiness(e.target.value)}
          placeholder="Your company or store name"
          className="mt-1.5 w-full rounded-2xl border border-black/[0.08] bg-white px-4 py-3 text-[15px] font-semibold text-[#0A0A0A] placeholder:text-[#66666B]/60 transition-shadow focus:border-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/20"
        />
      </div>

      <div className="mt-4">
        <label
          htmlFor="inquiry-brief"
          className="block text-[13px] font-bold text-[#0A0A0A]"
        >
          What should we build for you? *
        </label>
        <textarea
          id="inquiry-brief"
          rows={4}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Briefly describe your goals—e.g. a 4-page business website with fast mobile loading, an Android booking app, or SEO & hosting cleanup."
          className="mt-1.5 w-full rounded-2xl border border-black/[0.08] bg-white px-4 py-3 text-[15px] font-semibold text-[#0A0A0A] placeholder:text-[#66666B]/60 transition-shadow focus:border-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/20"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 flex items-center gap-2 rounded-xl border border-black/[0.12] bg-white px-4 py-2.5 text-[13.5px] font-bold text-[#0A0A0A]"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A0A0A]" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <a
          href={`mailto:${COMPANY_INFO.email}`}
          className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#0A0A0A] transition-colors hover:text-[#66666B]"
        >
          <Mail className="h-4 w-4 text-[#0A0A0A]" />
          <span>{COMPANY_INFO.email}</span>
        </a>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-7 py-3.5 text-[15px] font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1D1D1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]/40 focus-visible:ring-offset-2 active:scale-[0.98] disabled:opacity-60"
        >
          {isSubmitting ? "Sending..." : "Send Inquiry"}
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
