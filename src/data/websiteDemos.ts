/**
 * Website Demos Data Module
 * Holds distinct, domain-authentic content for the two interactive website
 * capability demos shown inside /services/website:
 *   1. Enterprise ("Vanguard Supply Portal") — operational B2B procurement
 *   2. Customer ("Kinetix Gear") — colorful consumer DTC e-commerce
 */

export type RequisitionStatus = "Needs Approval" | "In Transit" | "Cleared";

export interface EnterpriseRequisition {
  id: string;
  item: string;
  supplier: string;
  branch: "North Hub" | "West Depot" | "Central Yard";
  quantity: number;
  amount: string;
  priority: "Standard" | "Urgent";
  status: RequisitionStatus;
}

export const ENTERPRISE_CONTENT = {
  brand: "Vanguard Supply",
  domain: "portal.vanguardsupply.example",
  workspaceTitle: "Commercial Procurement & Dispatch Queue",
  workspaceSubtitle:
    "Verify branch requisitions, confirm supplier pricing, and release stock orders without leaving one clean workspace.",
  branches: ["All Branches", "North Hub", "West Depot", "Central Yard"] as const,
};

export const INITIAL_REQUISITIONS: EnterpriseRequisition[] = [
  {
    id: "PO-4812",
    item: "Industrial Thermal Barcode Scanners",
    supplier: "ZebraTech Distribution",
    branch: "North Hub",
    quantity: 24,
    amount: "$4,320",
    priority: "Urgent",
    status: "Needs Approval",
  },
  {
    id: "PO-4815",
    item: "Reinforced Pallet Wrap (48-Roll Case)",
    supplier: "PackLine Commercial",
    branch: "West Depot",
    quantity: 60,
    amount: "$1,980",
    priority: "Standard",
    status: "Needs Approval",
  },
  {
    id: "PO-4819",
    item: "Cold-Chain Telemetry Sensors",
    supplier: "SensoryGrid Corp",
    branch: "Central Yard",
    quantity: 40,
    amount: "$6,400",
    priority: "Urgent",
    status: "In Transit",
  },
  {
    id: "PO-4823",
    item: "Warehouse Safety Vest Kit (Class 2)",
    supplier: "Apex Industrial Gear",
    branch: "North Hub",
    quantity: 120,
    amount: "$2,160",
    priority: "Standard",
    status: "Cleared",
  },
];

export type CustomerCategory = "All" | "Audio" | "Carry" | "Desk";

export interface ProductSwatch {
  name: string;
  hex: string;
  surfaceTint: string;
}

export interface CustomerProduct {
  id: string;
  name: string;
  category: Exclude<CustomerCategory, "All">;
  tagline: string;
  price: number;
  badge: string;
  rating: string;
  visualKind: "earbuds" | "pack" | "lamp" | "speaker";
  swatches: ProductSwatch[];
}

export const CUSTOMER_CONTENT = {
  brand: "KINETIX",
  domain: "shop.kinetixgear.example",
  promoRibbon: "Fresh Drop • Express dispatch on orders placed before 4 PM",
  heroHeadline: "Everyday gear built for color and motion.",
  heroSubhead:
    "Explore bold finishes, compare essentials at a glance, and add favorites straight to your bag.",
  categories: ["All", "Audio", "Carry", "Desk"] as const,
};

export const CUSTOMER_PRODUCTS: CustomerProduct[] = [
  {
    id: "kx-pulse-buds",
    name: "Pulse Air Studio Buds",
    category: "Audio",
    tagline: "36-hour battery with crisp spatial clarity for commutes and calls.",
    price: 129,
    badge: "Best Seller",
    rating: "4.9",
    visualKind: "earbuds",
    swatches: [
      { name: "Electric Coral", hex: "#FF4D2D", surfaceTint: "#FFF1EE" },
      { name: "Cobalt Blue", hex: "#2563EB", surfaceTint: "#EEF4FF" },
      { name: "Graphite", hex: "#1E293B", surfaceTint: "#F1F5F9" },
    ],
  },
  {
    id: "kx-metro-sling",
    name: "Metro Weatherproof Sling",
    category: "Carry",
    tagline: "Compact 6L everyday carry with magnetic quick-release strap.",
    price: 84,
    badge: "New Drop",
    rating: "4.8",
    visualKind: "pack",
    swatches: [
      { name: "Emerald Pine", hex: "#059669", surfaceTint: "#ECFDF5" },
      { name: "Sunburst Amber", hex: "#D97706", surfaceTint: "#FFFBEB" },
      { name: "Midnight", hex: "#0F172A", surfaceTint: "#F1F5F9" },
    ],
  },
  {
    id: "kx-halo-bar",
    name: "Halo Desk Glow Light",
    category: "Desk",
    tagline: "Glare-free warm-to-daylight illumination with rotary dimmer.",
    price: 96,
    badge: "Trending",
    rating: "4.9",
    visualKind: "lamp",
    swatches: [
      { name: "Solar Amber", hex: "#EA580C", surfaceTint: "#FFF7ED" },
      { name: "Violet Mist", hex: "#7C3AED", surfaceTint: "#F5F3FF" },
      { name: "Arctic Silver", hex: "#475569", surfaceTint: "#F8FAFC" },
    ],
  },
  {
    id: "kx-wave-mini",
    name: "Wave Pocket Speaker",
    category: "Audio",
    tagline: "Water-resistant portable speaker engineered for punchy bass.",
    price: 68,
    badge: "Popular",
    rating: "4.7",
    visualKind: "speaker",
    swatches: [
      { name: "Royal Cobalt", hex: "#2563EB", surfaceTint: "#EFF6FF" },
      { name: "Crimson Pop", hex: "#E11D48", surfaceTint: "#FFF1F2" },
      { name: "Forest Teal", hex: "#0D9488", surfaceTint: "#F0FDFA" },
    ],
  },
];
