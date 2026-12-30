"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  Home,
  ListChecks,
  MapPin,
  MousePointerClick,
  Plus,
  RefreshCw,
  Sparkles,
  Wifi,
  WifiOff,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import type { ApproachPillar } from "@/data/approach";
import {
  INITIAL_MOBILE_ALERTS,
  INITIAL_MOBILE_TASKS,
  MOBILE_APP_META,
  type MobileAlertItem,
  type MobileTaskItem,
} from "@/data/mobileDemos";
import { ApplePhoneFrame } from "@/components/services/ApplePhoneFrame";
import { ServiceInfoTabs } from "@/components/services/ServiceInfoTabs";

type MobileTab = "home" | "tasks" | "alerts";

interface MobileAppShowcaseProps {
  service: ServiceItem;
  relatedApproach?: ApproachPillar;
}

/**
 * MobileAppShowcase
 * Direct-landing single-screen experience for /services/android.
 * Displays Mayora's fast-paced tabbed info on the left alongside an
 * interactive Apple-curved mobile application visible immediately above the fold.
 */
export function MobileAppShowcase({
  service,
  relatedApproach,
}: MobileAppShowcaseProps) {
  const [activeTab, setActiveTab] = useState<MobileTab>("home");
  const [tasks, setTasks] = useState<MobileTaskItem[]>(INITIAL_MOBILE_TASKS);
  const [alerts, setAlerts] = useState<MobileAlertItem[]>(INITIAL_MOBILE_ALERTS);
  const [onlineMode, setOnlineMode] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeCount = tasks.filter((t) => t.status === "Active").length;
  const doneCount = tasks.filter((t) => t.status === "Done").length;
  const unreadAlerts = alerts.filter((a) => a.unread).length;

  const notify = (message: string) => {
    setHasInteracted(true);
    setToast(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setToast(null);
    }, 2400);
  };

  const toggleTaskStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const nextStatus = task.status === "Active" ? "Done" : "Active";
        notify(
          onlineMode
            ? `${task.id} marked ${nextStatus} & synced`
            : `${task.id} queued offline (${nextStatus})`
        );
        return { ...task, status: nextStatus };
      })
    );
  };

  const addQuickTask = () => {
    const nextNum = 104 + tasks.length;
    const id = `TSK-${nextNum}`;
    const newTask: MobileTaskItem = {
      id,
      title: "On-Site App Walkthrough",
      customer: "New Business Client",
      slot: "05:30 PM",
      location: "City Center",
      status: "Active",
    };
    setTasks((prev) => [newTask, ...prev]);
    setActiveTab("tasks");
    notify(`Added ${id} inside mobile app`);
  };

  const markAlertsRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, unread: false })));
    notify("All mobile alerts marked as read");
  };

  return (
    <section className="flex min-h-[calc(100dvh-3.5rem)] items-center px-5 py-6 sm:px-8">
      <style>{`
        @keyframes appleTabIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Fast-Delivery Info & In-Place Tabs */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 py-1 text-[12.5px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#ECECF0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-full bg-[#F5F5F7] px-3 py-1 text-[12.5px] font-bold text-[#66666B] transition-colors hover:text-[#0A0A0A]"
            >
              All Services
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3 py-1 text-[11.5px] font-extrabold text-[#0A0A0A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />
              {service.scopeBadge}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-2 text-[15.5px] font-medium text-[#66666B]">
            {service.summary}
          </p>

          <ServiceInfoTabs
            service={service}
            relatedApproach={relatedApproach}
            layoutGroupId="android-info-tab"
          />

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/contact?service=android"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-[14px] font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1D1D1F]"
            >
              Start Android Project
              <ArrowRight className="h-4 w-4" />
            </Link>

            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#0A0A0A]">
              <MousePointerClick className="h-3.5 w-3.5" />
              Tap inside the phone to test live
            </span>
          </div>
        </div>

        {/* Right Apple-Curved Mobile Device Frame (Visible Immediately Above the Fold) */}
        <div className="relative lg:col-span-6">
          <ApplePhoneFrame
            bottomBar={
              <div className="grid grid-cols-3 gap-1">
                {(
                  [
                    { key: "home", label: "Home", icon: Home },
                    { key: "tasks", label: "Tasks", icon: ListChecks },
                    { key: "alerts", label: "Alerts", icon: Bell },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.key);
                        notify(`Opened ${tab.label} tab`);
                      }}
                      className={`relative flex flex-col items-center gap-0.5 rounded-2xl py-1 text-[10px] font-bold transition-all duration-150 ${
                        active
                          ? "bg-[#F5F5F7] text-[#0A0A0A]"
                          : "text-[#66666B] hover:text-[#0A0A0A]"
                      }`}
                    >
                      <div className="relative">
                        <Icon className="h-4 w-4" />
                        {tab.key === "alerts" && unreadAlerts > 0 && (
                          <span className="absolute -right-1.5 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#0A0A0A] text-[8px] font-extrabold text-white">
                            {unreadAlerts}
                          </span>
                        )}
                      </div>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            }
          >
            {activeTab === "home" && (
              <div
                key="home"
                className="animate-[appleTabIn_0.18s_ease-out] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10.5px] font-bold text-[#66666B]">
                      {MOBILE_APP_META.greeting}
                    </p>
                    <h3 className="text-[18px] font-extrabold tracking-tight text-[#0A0A0A]">
                      {MOBILE_APP_META.appName}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setOnlineMode((prev) => !prev);
                      notify(
                        onlineMode
                          ? "Switched to Offline Queue Mode"
                          : "Back Online — Auto-Sync Active"
                      );
                    }}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-bold transition-colors ${
                      onlineMode
                        ? "bg-[#EAF8EE] text-[#15803D]"
                        : "bg-[#FFF1EC] text-[#C93400]"
                    }`}
                  >
                    {onlineMode ? (
                      <Wifi className="h-3 w-3" />
                    ) : (
                      <WifiOff className="h-3 w-3" />
                    )}
                    <span>{onlineMode ? "Synced" : "Offline"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-[18px] bg-white p-3 shadow-2xs">
                    <p className="text-[10.5px] font-bold text-[#66666B]">
                      Active Tasks
                    </p>
                    <p className="mt-0.5 text-[22px] font-extrabold text-[#0A0A0A]">
                      {activeCount}
                    </p>
                  </div>
                  <div className="rounded-[18px] bg-white p-3 shadow-2xs">
                    <p className="text-[10.5px] font-bold text-[#66666B]">
                      Completed
                    </p>
                    <p className="mt-0.5 text-[22px] font-extrabold text-[#0A0A0A]">
                      {doneCount}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={addQuickTask}
                  className="flex w-full items-center justify-between rounded-[18px] bg-[#0A0A0A] px-3.5 py-3 text-left text-white transition-transform active:scale-[0.98]"
                >
                  <div>
                    <p className="text-[13px] font-extrabold">
                      Quick Add Booking
                    </p>
                    <p className="text-[10.5px] text-white/70">
                      Creates a live entry in Tasks
                    </p>
                  </div>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="rounded-[20px] bg-white p-3.5 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0A0A0A]">
                      Up Next
                    </span>
                    <span className="text-[10.5px] font-bold text-[#66666B]">
                      {tasks[0]?.slot}
                    </span>
                  </div>

                  {tasks[0] && (
                    <div className="mt-1.5">
                      <p className="text-[14px] font-extrabold text-[#0A0A0A]">
                        {tasks[0].title}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-[11.5px] font-semibold text-[#66666B]">
                        <MapPin className="h-3 w-3" />
                        {tasks[0].customer} • {tasks[0].location}
                      </p>

                      <button
                        type="button"
                        onClick={() => toggleTaskStatus(tasks[0].id)}
                        className={`relative mt-3 flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-[12px] font-bold transition-colors ${
                          tasks[0].status === "Done"
                            ? "bg-[#EAF8EE] text-[#15803D]"
                            : "bg-[#0A0A0A] text-white"
                        }`}
                      >
                        {!hasInteracted && (
                          <span
                            className="absolute -right-1 -top-1 flex h-2.5 w-2.5"
                            aria-hidden="true"
                          >
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0A0A0A] opacity-60" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#0A0A0A]" />
                          </span>
                        )}
                        <Check className="h-3.5 w-3.5" />
                        <span>
                          {tasks[0].status === "Done"
                            ? "Completed ✓"
                            : "Tap to Complete"}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "tasks" && (
              <div
                key="tasks"
                className="animate-[appleTabIn_0.18s_ease-out] space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[17px] font-extrabold text-[#0A0A0A]">
                    All Tasks ({tasks.length})
                  </h3>
                  <button
                    type="button"
                    onClick={addQuickTask}
                    className="inline-flex items-center gap-1 rounded-full bg-[#0A0A0A] px-3 py-1 text-[11px] font-bold text-white"
                  >
                    <Plus className="h-3 w-3" />
                    Add
                  </button>
                </div>

                <div className="space-y-2">
                  {tasks.map((task) => {
                    const isDone = task.status === "Done";
                    return (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => toggleTaskStatus(task.id)}
                        className="flex w-full items-center justify-between gap-2 rounded-[18px] bg-white p-3 text-left shadow-2xs transition-transform active:scale-[0.98]"
                      >
                        <div className="min-w-0">
                          <p className="text-[10px] font-extrabold text-[#66666B]">
                            {task.id} • {task.slot}
                          </p>
                          <p
                            className={`truncate text-[13.5px] font-extrabold ${
                              isDone
                                ? "text-[#66666B] line-through"
                                : "text-[#0A0A0A]"
                            }`}
                          >
                            {task.title}
                          </p>
                          <p className="truncate text-[11px] font-semibold text-[#66666B]">
                            {task.customer}
                          </p>
                        </div>

                        <span
                          className={`flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full ${
                            isDone
                              ? "bg-[#EAF8EE] text-[#15803D]"
                              : "bg-[#F5F5F7] text-[#0A0A0A]"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === "alerts" && (
              <div
                key="alerts"
                className="animate-[appleTabIn_0.18s_ease-out] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[17px] font-extrabold text-[#0A0A0A]">
                    Alerts & Sync
                  </h3>
                  {unreadAlerts > 0 && (
                    <button
                      type="button"
                      onClick={markAlertsRead}
                      className="text-[11px] font-bold text-[#0A0A0A] underline underline-offset-2"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="rounded-[18px] bg-white p-3 shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[13px] font-extrabold text-[#0A0A0A]">
                          {alert.title}
                        </p>
                        <span className="text-[10px] font-bold text-[#66666B]">
                          {alert.time}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11.5px] font-medium text-[#66666B]">
                        {alert.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-[18px] bg-white p-3.5 shadow-2xs">
                  <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#66666B]">
                    App Controls
                  </p>
                  <div className="mt-2.5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[12.5px] font-bold text-[#0A0A0A]">
                        Push Alerts
                      </span>
                      <button
                        type="button"
                        aria-label="Toggle Push Alerts"
                        onClick={() => {
                          setPushEnabled((p) => !p);
                          notify(
                            pushEnabled
                              ? "Push Alerts paused"
                              : "Push Alerts enabled"
                          );
                        }}
                        className={`flex h-5.5 w-10 items-center rounded-full p-0.5 transition-colors ${
                          pushEnabled ? "bg-[#0A0A0A]" : "bg-black/15"
                        }`}
                      >
                        <span
                          className={`h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform ${
                            pushEnabled ? "translate-x-4.5" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#0A0A0A]">
                        <RefreshCw className="h-3 w-3 text-[#0A0A0A]" />
                        Background Sync
                      </span>
                      <button
                        type="button"
                        aria-label="Toggle Background Sync"
                        onClick={() => {
                          setAutoSyncEnabled((p) => !p);
                          notify(
                            autoSyncEnabled
                              ? "Background Sync paused"
                              : "Background Sync enabled"
                          );
                        }}
                        className={`flex h-5.5 w-10 items-center rounded-full p-0.5 transition-colors ${
                          autoSyncEnabled ? "bg-[#0A0A0A]" : "bg-black/15"
                        }`}
                      >
                        <span
                          className={`h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform ${
                            autoSyncEnabled ? "translate-x-4.5" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </ApplePhoneFrame>

          {toast && (
            <div
              role="status"
              aria-live="polite"
              className="pointer-events-none absolute -bottom-3 left-1/2 flex -translate-x-1/2 animate-[appleTabIn_0.18s_ease-out] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0A0A0A] px-3.5 py-1.5 text-[12px] font-bold text-white shadow-lg"
            >
              <Sparkles className="h-3 w-3 text-white" />
              <span>{toast}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
