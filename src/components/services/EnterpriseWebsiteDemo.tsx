"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  MousePointerClick,
  Plus,
  Search,
  ShieldCheck,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import {
  ENTERPRISE_CONTENT,
  INITIAL_REQUISITIONS,
  type EnterpriseRequisition,
  type RequisitionStatus,
} from "@/data/websiteDemos";

type StatusFilter = "All" | RequisitionStatus;
const STATUS_FILTERS: StatusFilter[] = [
  "All",
  "Needs Approval",
  "In Transit",
  "Cleared",
];

interface EnterpriseWebsiteDemoProps {
  service: ServiceItem;
  onAction?: (message: string) => void;
}

/**
 * EnterpriseWebsiteDemo
 * Full-page standalone commercial B2B website (Vanguard Supply)
 * showcasing requirement-focused layout, IBM Plex typography,
 * live procurement actions, and integrated Mayora Solutions engineering details.
 */
export function EnterpriseWebsiteDemo({
  service,
  onAction,
}: EnterpriseWebsiteDemoProps) {
  const [requisitions, setRequisitions] =
    useState<EnterpriseRequisition[]>(INITIAL_REQUISITIONS);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [branchFilter, setBranchFilter] = useState<string>("All Branches");
  const [query, setQuery] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [devTab, setDevTab] = useState<"deliverables" | "workflow">("deliverables");

  const [newItem, setNewItem] = useState("");
  const [newSupplier, setNewSupplier] = useState("");
  const [newQty, setNewQty] = useState("15");

  const pendingCount = requisitions.filter(
    (r) => r.status === "Needs Approval"
  ).length;
  const transitCount = requisitions.filter(
    (r) => r.status === "In Transit"
  ).length;
  const clearedCount = requisitions.filter((r) => r.status === "Cleared").length;

  const filtered = requisitions.filter((row) => {
    const matchesStatus =
      statusFilter === "All" || row.status === statusFilter;
    const matchesBranch =
      branchFilter === "All Branches" || row.branch === branchFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      row.id.toLowerCase().includes(q) ||
      row.item.toLowerCase().includes(q) ||
      row.supplier.toLowerCase().includes(q);
    return matchesStatus && matchesBranch && matchesQuery;
  });

  const notify = (msg: string) => {
    setHasInteracted(true);
    onAction?.(msg);
  };

  const updateStatus = (id: string, nextStatus: RequisitionStatus) => {
    setRequisitions((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: nextStatus } : row))
    );
    notify(`${id} updated → ${nextStatus}`);
  };

  const handleCreateRequisition = (e: FormEvent) => {
    e.preventDefault();
    if (!newItem.trim() || !newSupplier.trim()) return;
    const qtyNum = Math.max(1, Number.parseInt(newQty, 10) || 10);
    const nextNumber = 4824 + requisitions.length;
    const id = `PO-${nextNumber}`;
    const entry: EnterpriseRequisition = {
      id,
      item: newItem.trim(),
      supplier: newSupplier.trim(),
      branch:
        branchFilter === "All Branches"
          ? "North Hub"
          : (branchFilter as EnterpriseRequisition["branch"]),
      quantity: qtyNum,
      amount: `$${(qtyNum * 145).toLocaleString()}`,
      priority: "Standard",
      status: "Needs Approval",
    };
    setRequisitions((prev) => [entry, ...prev]);
    setNewItem("");
    setNewSupplier("");
    setNewQty("15");
    setShowCreateForm(false);
    setStatusFilter("All");
    notify(`Created ${id} (${entry.item}) in procurement queue`);
  };

  return (
    <div
      className="min-h-screen w-full bg-white text-[#0F172A]"
      style={{ fontFamily: "var(--font-enterprise-sans), sans-serif" }}
    >
      {/* Top clearance for floating switcher pill + Standalone Enterprise Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 pt-14 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-7">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0F172A] text-white">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[15px] font-bold leading-none text-[#0F172A]">
                  {ENTERPRISE_CONTENT.brand}
                </p>
                <p className="mt-0.5 text-[10.5px] font-medium text-[#64748B]">
                  Commercial Operations
                </p>
              </div>
            </div>

            <nav className="hidden items-center gap-5 text-[13px] font-semibold text-[#475569] md:flex">
              <a href="#queue" className="text-[#0F172A]">
                Procurement Queue
              </a>
              <a href="#enterprise-architecture" className="hover:text-[#0F172A]">
                Development Specs
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <select
              aria-label="Filter by branch"
              value={branchFilter}
              onChange={(e) => {
                setBranchFilter(e.target.value);
                notify(`Filtered to ${e.target.value}`);
              }}
              className="rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
            >
              {ENTERPRISE_CONTENT.branches.map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowCreateForm((prev) => !prev)}
              className="relative inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-3.5 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#1E293B]"
            >
              {!hasInteracted && (
                <span
                  className="absolute -right-1 -top-1 flex h-2.5 w-2.5"
                  aria-hidden="true"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3B82F6] opacity-80" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
                </span>
              )}
              <Plus className="h-3.5 w-3.5" />
              New Request
            </button>
          </div>
        </div>
      </header>

      {/* Enterprise Workspace Hero & KPIs */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1E40AF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
                <span>Enterprise B2B Interface • Built for Speed</span>
              </div>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                {ENTERPRISE_CONTENT.workspaceTitle}
              </h1>
              <p className="mt-2 max-w-2xl text-[15px] font-normal leading-relaxed text-[#475569]">
                {ENTERPRISE_CONTENT.workspaceSubtitle}
              </p>

              <p className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1D4ED8]">
                <MousePointerClick className="h-3.5 w-3.5" />
                <span>
                  Interactive Workspace: click Approve, switch branch filters, or add a New Request below.
                </span>
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:min-w-[380px]">
              <div className="rounded-md border border-[#E2E8F0] bg-white px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Pending
                </p>
                <p
                  className="mt-1 text-[24px] font-bold text-[#1D4ED8]"
                  style={{ fontFamily: "var(--font-enterprise-mono), monospace" }}
                >
                  {pendingCount}
                </p>
              </div>
              <div className="rounded-md border border-[#E2E8F0] bg-white px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  In Transit
                </p>
                <p
                  className="mt-1 text-[24px] font-bold text-[#0F172A]"
                  style={{ fontFamily: "var(--font-enterprise-mono), monospace" }}
                >
                  {transitCount}
                </p>
              </div>
              <div className="rounded-md border border-[#E2E8F0] bg-white px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Cleared
                </p>
                <p
                  className="mt-1 text-[24px] font-bold text-[#0F766E]"
                  style={{ fontFamily: "var(--font-enterprise-mono), monospace" }}
                >
                  {clearedCount}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Operational Ledger */}
      <section id="queue" className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {showCreateForm && (
          <form
            onSubmit={handleCreateRequisition}
            className="mb-5 grid grid-cols-1 gap-3 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-4 sm:grid-cols-12"
          >
            <input
              type="text"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              placeholder="Item or specification (e.g. Thermal Labels)"
              className="rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2 text-[13.5px] text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none sm:col-span-5"
              required
            />
            <input
              type="text"
              value={newSupplier}
              onChange={(e) => setNewSupplier(e.target.value)}
              placeholder="Approved vendor"
              className="rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2 text-[13.5px] text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none sm:col-span-3"
              required
            />
            <input
              type="number"
              min={1}
              value={newQty}
              onChange={(e) => setNewQty(e.target.value)}
              placeholder="Qty"
              className="rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2 text-[13.5px] text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none sm:col-span-2"
            />
            <button
              type="submit"
              className="rounded-md bg-[#1D4ED8] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1E40AF] sm:col-span-2"
            >
              Add Row
            </button>
          </form>
        )}

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {STATUS_FILTERS.map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setStatusFilter(status);
                    notify(`Viewing "${status}" requisitions`);
                  }}
                  className={`rounded-md px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                    active
                      ? "bg-[#0F172A] text-white"
                      : "border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search PO, item, vendor..."
              className="w-full rounded-md border border-[#CBD5E1] bg-white py-2 pl-8.5 pr-3 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 overflow-x-auto rounded-md border border-[#E2E8F0]">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11.5px] font-semibold uppercase tracking-wider text-[#64748B]">
                <th className="px-4 py-3">PO ID</th>
                <th className="px-4 py-3">Requirement & Vendor</th>
                <th className="px-4 py-3">Branch</th>
                <th className="px-4 py-3">Qty / Value</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-[13.5px]">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-[13.5px] font-medium text-[#64748B]"
                  >
                    No requisitions match the selected filters.
                  </td>
                </tr>
              ) : (
                filtered.map((row, idx) => (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-[#F8FAFC]"
                  >
                    <td
                      className="px-4 py-3.5 font-semibold text-[#0F172A]"
                      style={{
                        fontFamily: "var(--font-enterprise-mono), monospace",
                      }}
                    >
                      {row.id}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#0F172A]">{row.item}</p>
                      <p className="text-[12px] text-[#64748B]">
                        {row.supplier}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-[13px] font-medium text-[#475569]">
                      {row.branch}
                    </td>
                    <td
                      className="px-4 py-3.5 text-[13px] text-[#0F172A]"
                      style={{
                        fontFamily: "var(--font-enterprise-mono), monospace",
                      }}
                    >
                      {row.quantity} u • {row.amount}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded px-2.5 py-0.5 text-[11.5px] font-semibold ${
                          row.status === "Needs Approval"
                            ? "bg-[#DBEAFE] text-[#1E40AF]"
                            : row.status === "In Transit"
                            ? "bg-[#E2E8F0] text-[#0F172A]"
                            : "bg-[#CCFBF1] text-[#0F766E]"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      {row.status === "Needs Approval" ? (
                        <button
                          type="button"
                          onClick={() => updateStatus(row.id, "In Transit")}
                          className="relative inline-flex items-center gap-1 rounded bg-[#1D4ED8] px-3 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                        >
                          {!hasInteracted && idx === 0 && (
                            <span
                              className="absolute -left-1 -top-1 flex h-2.5 w-2.5"
                              aria-hidden="true"
                            >
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#60A5FA] opacity-80" />
                              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#93C5FD]" />
                            </span>
                          )}
                          <Check className="h-3 w-3" />
                          Approve
                        </button>
                      ) : row.status === "In Transit" ? (
                        <button
                          type="button"
                          onClick={() => updateStatus(row.id, "Cleared")}
                          className="rounded border border-[#CBD5E1] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0F172A] hover:bg-[#F1F5F9]"
                        >
                          Mark Cleared
                        </button>
                      ) : (
                        <span className="text-[12px] font-medium text-[#64748B]">
                          Archived
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* How Mayora Solutions Builds Commercial Enterprise Websites */}
      <section
        id="enterprise-architecture"
        className="border-t border-[#E2E8F0] bg-[#F8FAFC]"
      >
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#0A0A0A]">
                Mayora Solutions • Enterprise Website Development
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Built strictly around commercial workflow requirements.
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
                Enterprise buyers and internal teams do not visit a website to be entertained—they need instant status visibility, predictable controls, and rock-solid performance. Every view is structured in clean, independent modules.
              </p>
            </div>

            <Link
              href="/contact?service=website"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#0F172A] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E293B]"
            >
              Build an Enterprise Site
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6">
            <div className="inline-flex gap-1 rounded-md border border-[#E2E8F0] bg-white p-1">
              <button
                type="button"
                onClick={() => setDevTab("deliverables")}
                className={`rounded px-3.5 py-1.5 text-[12.5px] font-bold transition-colors ${
                  devTab === "deliverables"
                    ? "bg-[#0F172A] text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                What We Deliver
              </button>
              <button
                type="button"
                onClick={() => setDevTab("workflow")}
                className={`rounded px-3.5 py-1.5 text-[12.5px] font-bold transition-colors ${
                  devTab === "workflow"
                    ? "bg-[#0F172A] text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                vision to VALUE Workflow
              </button>
            </div>

            <div className="mt-4 rounded-md border border-[#E2E8F0] bg-white p-6">
              {devTab === "deliverables" ? (
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] font-medium text-[#334155]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  {service.process.map((step) => (
                    <div
                      key={step.step}
                      className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                    >
                      <p className="text-[13.5px] font-bold text-[#0F172A]">
                        <span
                          className="mr-2 text-[#0A0A0A]"
                          style={{
                            fontFamily: "var(--font-enterprise-mono), monospace",
                          }}
                        >
                          {step.step}
                        </span>
                        {step.title}
                      </p>
                      <p className="mt-1 text-[13px] text-[#475569]">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Standalone Enterprise Site Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 text-[13px] text-[#64748B] sm:flex-row sm:items-center">
          <p className="font-semibold text-[#0F172A]">
            {ENTERPRISE_CONTENT.brand} • Commercial Portal Showcase by Mayora Solutions
          </p>
          <div className="flex flex-wrap items-center gap-5 font-medium">
            <Link href="/services" className="hover:text-[#0F172A]">
              All Mayora Services
            </Link>
            <Link href="/approach" className="hover:text-[#0F172A]">
              Engineering Approach
            </Link>
            <Link href="/contact?service=website" className="font-semibold text-[#0A0A0A]">
              Request This Architecture
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
