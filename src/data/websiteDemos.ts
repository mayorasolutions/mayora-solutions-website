/**
 * Website Demos Data Module
 * Holds interactive website showcase content shown inside /services/website.
 */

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
  promoRibbon: "Fresh Drop • Same-day shipping on orders placed before 4 PM",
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
    tagline: "36-hour battery with clear sound for daily commutes and calls.",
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
    tagline: "Compact everyday carry bag with a quick-clip magnetic strap.",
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
    tagline: "Glare-free warm-to-daylight desk lamp with a simple brightness dial.",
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
    tagline: "Water-resistant portable speaker built for rich, clear sound.",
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
