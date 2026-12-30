"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Copy, Mail, Send } from "lucide-react";
import { SERVICES, type ServiceSlug } from "@/data/services";
import { COMPANY_INFO } from "@/data/corporate";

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

/**
 * InquiryForm
 * Fast 3-field contact form (Service dropdown, Name, Email) with
 * Web3Forms automatic delivery and mailto/copy fallback.
 */
export function InquiryForm() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("service");
  const initialService: ServiceSlug = isValidService(initialParam)
    ? initialParam
    : "website";

  const [serviceOverride, setServiceOverride] = useState<{
    param: string | null;
    slug: ServiceSlug;
  } | null>(null);
  const selectedService: ServiceSlug =
    serviceOverride && serviceOverride.param === initialParam
      ? serviceOverride.slug
      : initialService;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<"delivered" | "ready">(
    "ready"
  );
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [botCheck, setBotCheck] = useState(false);

  const serviceTitle =
    SERVICES.find((s) => s.slug === selectedService)?.title ?? "Website Development";

  const summaryText = `Mayora Solutions — Contact Request
Service: ${serviceTitle}
Name: ${name}
Email: ${email}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (botCheck) return;

    if (!name.trim() || !email.trim()) {
      setError("Please enter your name and email address.");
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
          subject: `Mayora Solutions Request: ${serviceTitle} (${name.trim()})`,
          from_name: "Mayora Solutions Website",
          name: name.trim(),
          email: email.trim(),
          service: serviceTitle,
          message: `Requested service: ${serviceTitle}`,
          botcheck: false,
        }),
      });
      const result = (await response.json()) as { success?: boolean };
      if (response.ok && result.success) {
        setDeliveryMode("delivered");
      } else {
        setDeliveryMode("ready");
      }
      setSubmitted(true);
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
    `${serviceTitle} — ${name}`
  )}&body=${encodeURIComponent(summaryText)}`;

  if (submitted) {
    return (
      <div className="rounded-[26px] border border-black/[0.08] bg-[#F5F5F7]/85 p-6 sm:p-8">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0A0A0A] text-white">
          <Check className="h-5 w-5" />
        </div>

        <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0A0A0A]">
          {deliveryMode === "delivered"
            ? "Message sent!"
            : "Ready to send."}
        </h2>
        <p className="mt-1.5 text-[14.5px] font-medium text-[#66666B]">
          {deliveryMode === "delivered"
            ? `Sent to ${COMPANY_INFO.email}. We will reply soon.`
            : "Tap below to send via your email app or copy."}
        </p>

        <div className="mt-4 rounded-2xl border border-black/[0.08] bg-white p-4 text-[13.5px] font-semibold leading-relaxed text-[#0A0A0A]">
          <p>Service: {serviceTitle}</p>
          <p>Name: {name}</p>
          <p>Email: {email}</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {deliveryMode !== "delivered" && (
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#1D1D1F]"
            >
              <Mail className="h-4 w-4" />
              Send Email
            </a>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-2.5 text-[13.5px] font-bold text-[#0A0A0A] hover:bg-[#ECECF0]"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-full px-3 py-2.5 text-[13.5px] font-bold text-[#66666B] hover:text-[#0A0A0A]"
          >
            Edit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[26px] border border-black/[0.08] bg-[#F5F5F7]/85 p-6 sm:p-8"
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

      <div className="space-y-4">
        <div>
          <label
            htmlFor="inquiry-service"
            className="block text-[13px] font-bold text-[#0A0A0A]"
          >
            Service
          </label>
          <select
            id="inquiry-service"
            value={selectedService}
            onChange={(e) =>
              setServiceOverride({
                param: initialParam,
                slug: e.target.value as ServiceSlug,
              })
            }
            className="mt-1.5 w-full rounded-2xl border border-black/[0.08] bg-white px-4 py-3 text-[15px] font-semibold text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/15"
          >
            {SERVICES.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="inquiry-name"
            className="block text-[13px] font-bold text-[#0A0A0A]"
          >
            Name *
          </label>
          <input
            id="inquiry-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-2xl border border-black/[0.08] bg-white px-4 py-3 text-[15px] font-semibold text-[#0A0A0A] placeholder:text-[#66666B]/60 focus:border-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/15"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-email"
            className="block text-[13px] font-bold text-[#0A0A0A]"
          >
            Email *
          </label>
          <input
            id="inquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="mt-1.5 w-full rounded-2xl border border-black/[0.08] bg-white px-4 py-3 text-[15px] font-semibold text-[#0A0A0A] placeholder:text-[#66666B]/60 focus:border-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/15"
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-black/[0.12] bg-white px-4 py-2 text-[13px] font-bold text-[#0A0A0A]"
        >
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13.5px] font-semibold text-[#66666B]">
          We&apos;ll reach out shortly.
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-[14.5px] font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1D1D1F] active:scale-[0.98] disabled:opacity-60"
        >
          {isSubmitting ? "Sending..." : "Send Request"}
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
