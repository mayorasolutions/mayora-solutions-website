/**
 * Mobile App Showcase Data Module
 * Single-responsibility dataset for the live Apple-styled mobile application
 * embedded inside /services/android.
 */

export type MobileTaskStatus = "Active" | "Done";

export interface MobileTaskItem {
  id: string;
  title: string;
  customer: string;
  slot: string;
  location: string;
  status: MobileTaskStatus;
}

export interface MobileAlertItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}

export const MOBILE_APP_META = {
  appName: "Veloce Pocket",
  subtitle: "Daily Booking & Team Companion",
  greeting: "Good morning, Team",
};

export const INITIAL_MOBILE_TASKS: MobileTaskItem[] = [
  {
    id: "TSK-104",
    title: "Store Check-In",
    customer: "Apex Dental Studio",
    slot: "10:30 AM",
    location: "Sector 14",
    status: "Active",
  },
  {
    id: "TSK-105",
    title: "Client Visit",
    customer: "Kora Retail Shop",
    slot: "01:15 PM",
    location: "Main Market",
    status: "Active",
  },
  {
    id: "TSK-106",
    title: "Supply Drop-Off",
    customer: "Harbor Clinic",
    slot: "04:00 PM",
    location: "West Avenue",
    status: "Done",
  },
];

export const INITIAL_MOBILE_ALERTS: MobileAlertItem[] = [
  {
    id: "alt-1",
    title: "New Booking Added",
    detail: "Apex Dental Studio asked for an early check-in.",
    time: "2m ago",
    unread: true,
  },
  {
    id: "alt-2",
    title: "Offline Ready & Auto-Save",
    detail: "3 completed visits saved safely and updated automatically.",
    time: "18m ago",
    unread: false,
  },
];
