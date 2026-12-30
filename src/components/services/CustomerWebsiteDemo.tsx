"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Minus,
  MousePointerClick,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import {
  CUSTOMER_CONTENT,
  CUSTOMER_PRODUCTS,
  type CustomerCategory,
  type CustomerProduct,
} from "@/data/websiteDemos";

interface BagItem {
  product: CustomerProduct;
  swatchName: string;
  swatchHex: string;
  quantity: number;
}

interface CustomerWebsiteDemoProps {
  service: ServiceItem;
  onAction?: (message: string) => void;
}

/**
 * Clean custom vector product art so each product visually reflects
 * the active color swatch without external image dependencies.
 */
function ProductIllustration({
  kind,
  color,
}: {
  kind: CustomerProduct["visualKind"];
  color: string;
}) {
  if (kind === "earbuds") {
    return (
      <svg viewBox="0 0 120 90" className="h-24 w-28" aria-hidden="true">
        <rect x="26" y="16" width="68" height="58" rx="22" fill={color} />
        <rect x="34" y="24" width="52" height="20" rx="10" fill="#ffffff" fillOpacity="0.28" />
        <circle cx="60" cy="56" r="5" fill="#ffffff" />
      </svg>
    );
  }
  if (kind === "pack") {
    return (
      <svg viewBox="0 0 120 90" className="h-24 w-28" aria-hidden="true">
        <rect x="32" y="14" width="56" height="64" rx="18" fill={color} />
        <rect x="42" y="28" width="36" height="22" rx="8" fill="#ffffff" fillOpacity="0.28" />
        <path d="M46 14 C46 6, 74 6, 74 14" stroke={color} strokeWidth="6" fill="none" />
      </svg>
    );
  }
  if (kind === "lamp") {
    return (
      <svg viewBox="0 0 120 90" className="h-24 w-28" aria-hidden="true">
        <circle cx="60" cy="34" r="22" fill={color} />
        <circle cx="60" cy="34" r="11" fill="#ffffff" fillOpacity="0.4" />
        <rect x="56" y="54" width="8" height="18" rx="4" fill="#1E293B" />
        <rect x="40" y="70" width="40" height="7" rx="3.5" fill="#1E293B" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 90" className="h-24 w-28" aria-hidden="true">
      <rect x="22" y="22" width="76" height="46" rx="16" fill={color} />
      <circle cx="44" cy="45" r="12" fill="#ffffff" fillOpacity="0.25" />
      <circle cx="76" cy="45" r="12" fill="#ffffff" fillOpacity="0.25" />
    </svg>
  );
}

/**
 * CustomerWebsiteDemo
 * Full-page standalone consumer e-commerce website (KINETIX.)
 * showcasing vibrant product presentation, Outfit display typography,
 * interactive shopping actions, and integrated Mayora Solutions dev specs.
 */
export function CustomerWebsiteDemo({
  service,
  onAction,
}: CustomerWebsiteDemoProps) {
  const [category, setCategory] = useState<CustomerCategory>("All");
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, number>>({});
  const [wishlist, setWishlist] = useState<string[]>(["kx-pulse-buds"]);
  const [bag, setBag] = useState<BagItem[]>([
    {
      product: CUSTOMER_PRODUCTS[0],
      swatchName: CUSTOMER_PRODUCTS[0].swatches[0].name,
      swatchHex: CUSTOMER_PRODUCTS[0].swatches[0].hex,
      quantity: 1,
    },
  ]);
  const [bagOpen, setBagOpen] = useState(false);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [checkedOut, setCheckedOut] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [devTab, setDevTab] = useState<"deliverables" | "workflow">("deliverables");

  const visibleProducts =
    category === "All"
      ? CUSTOMER_PRODUCTS
      : CUSTOMER_PRODUCTS.filter((p) => p.category === category);

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const bagSubtotal = bag.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const notify = (msg: string) => {
    setHasInteracted(true);
    onAction?.(msg);
  };

  const toggleWishlist = (product: CustomerProduct) => {
    const exists = wishlist.includes(product.id);
    setWishlist((prev) =>
      exists ? prev.filter((item) => item !== product.id) : [...prev, product.id]
    );
    notify(
      exists
        ? `Removed ${product.name} from wishlist`
        : `Saved ${product.name} to wishlist ♥`
    );
  };

  const handleAddToBag = (product: CustomerProduct) => {
    const swatchIdx = selectedSwatches[product.id] ?? 0;
    const swatch = product.swatches[swatchIdx] ?? product.swatches[0];

    setCheckedOut(false);
    setBag((prev) => {
      const existing = prev.find(
        (entry) =>
          entry.product.id === product.id &&
          entry.swatchName === swatch.name
      );
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id && entry.swatchName === swatch.name
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [
        ...prev,
        {
          product,
          swatchName: swatch.name,
          swatchHex: swatch.hex,
          quantity: 1,
        },
      ];
    });

    setAddedProductId(product.id);
    notify(`Added ${product.name} (${swatch.name}) to Bag`);
    setTimeout(() => {
      setAddedProductId((current) => (current === product.id ? null : current));
    }, 1100);
  };

  const updateBagQuantity = (index: number, delta: number) => {
    setBag((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
    notify("Updated Shopping Bag quantity");
  };

  return (
    <div
      className="min-h-screen w-full bg-white pt-14 text-[#111827]"
      style={{ fontFamily: "var(--font-customer-sans), sans-serif" }}
    >
      {/* Top Promo Ribbon (desktop/tablet only for compact mobile view) */}
      <div className="hidden bg-gradient-to-r from-[#FF4D2D] via-[#E11D48] to-[#2563EB] px-4 py-2 text-center text-[12px] font-bold tracking-wide text-white sm:block">
        {CUSTOMER_CONTENT.promoRibbon}
      </div>

      {/* Standalone Storefront Navbar */}
      <header className="sticky top-0 z-30 border-b border-black/[0.06] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-14 max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-2 sm:min-h-16 sm:px-8 sm:py-3">
          <div className="flex flex-wrap items-center gap-3 sm:gap-6">
            <span className="text-[20px] font-extrabold tracking-tight text-[#111827] sm:text-[22px]">
              {CUSTOMER_CONTENT.brand}
              <span className="text-[#FF4D2D]">.</span>
            </span>

            <nav className="hidden flex-wrap items-center gap-1.5 sm:flex">
              {CUSTOMER_CONTENT.categories.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      notify(`Browsing "${cat}" collection`);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-bold transition-colors ${
                      active
                        ? "bg-[#111827] text-white"
                        : "text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-1.5 rounded-full bg-[#FFF1F2] px-3.5 py-1.5 text-[12.5px] font-bold text-[#E11D48] sm:inline-flex">
              <Heart className="h-3.5 w-3.5 fill-current" />
              {wishlist.length}
            </span>

            <button
              type="button"
              onClick={() => {
                setBagOpen((prev) => !prev);
                notify(bagOpen ? "Closed Shopping Bag" : "Opened Shopping Bag");
              }}
              className="relative inline-flex items-center gap-2 rounded-full bg-[#FF4D2D] px-4.5 py-2 text-[13px] font-bold text-white shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Bag ({bagCount})</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11.5px]">
                ${bagSubtotal}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Width Vibrant Storefront Hero */}
      <section className="bg-gradient-to-br from-[#FFF1EE] via-[#EFF6FF] to-[#ECFDF5] py-5 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:gap-8 sm:px-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11.5px] font-extrabold text-[#FF4D2D] shadow-xs sm:px-3.5 sm:text-[12px]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Storefront
            </span>
            <h1 className="mt-3 text-2xl font-extrabold leading-[1.1] tracking-tight text-[#111827] sm:mt-4 sm:text-5xl">
              {CUSTOMER_CONTENT.heroHeadline}
            </h1>
            <p className="mt-3 hidden text-[16.5px] font-medium leading-relaxed text-[#4B5563] sm:block">
              {CUSTOMER_CONTENT.heroSubhead}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 sm:mt-6">
              <a
                href="#catalog"
                className="rounded-full bg-[#111827] px-5 py-2.5 text-[13px] font-bold text-white transition-transform hover:scale-[1.03] sm:px-7 sm:py-3.5 sm:text-[14px]"
              >
                Shop All Gear
              </a>
              <span className="hidden items-center gap-1.5 text-[13px] font-bold text-[#FF4D2D] sm:inline-flex">
                <MousePointerClick className="h-4 w-4" />
                Pick a color swatch or click Add to Bag below
              </span>
            </div>
          </div>

          <div className="hidden grid-cols-2 gap-3 sm:grid sm:min-w-[300px]">
            <div className="flex flex-col items-center rounded-[22px] bg-white/90 p-4 shadow-xs">
              <ProductIllustration kind="earbuds" color="#FF4D2D" />
              <span className="mt-1 text-[12px] font-extrabold text-[#111827]">
                Pulse Buds
              </span>
            </div>
            <div className="flex flex-col items-center rounded-[22px] bg-white/90 p-4 shadow-xs">
              <ProductIllustration kind="pack" color="#059669" />
              <span className="mt-1 text-[12px] font-extrabold text-[#111827]">
                Metro Sling
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog & Bag Workspace */}
      <section id="catalog" className="mx-auto max-w-7xl px-5 py-6 sm:px-8 sm:py-10">
        {bagOpen && (
          <div className="mb-6 rounded-2xl border border-[#FF4D2D]/25 bg-[#FFF9F7] p-5">
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-extrabold text-[#111827]">
                Your Shopping Bag ({bagCount} items)
              </p>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close bag"
                className="rounded-full p-1 text-[#6B7280] hover:bg-white hover:text-[#111827]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {checkedOut ? (
              <p className="mt-3 rounded-xl bg-[#ECFDF5] px-4 py-3 text-[13.5px] font-bold text-[#059669]">
                Express checkout simulated! Your order summary is ready for fast dispatch.
              </p>
            ) : bag.length === 0 ? (
              <p className="mt-3 text-[13.5px] font-medium text-[#6B7280]">
                Your bag is empty. Add any item below to test live cart updates.
              </p>
            ) : (
              <div className="mt-3.5 space-y-2.5">
                {bag.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.swatchName}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 shadow-2xs"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3.5 w-3.5 rounded-full"
                        style={{ backgroundColor: item.swatchHex }}
                      />
                      <div>
                        <p className="text-[13.5px] font-bold text-[#111827]">
                          {item.product.name}
                        </p>
                        <p className="text-[12px] text-[#6B7280]">
                          {item.swatchName} • ${item.product.price}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateBagQuantity(idx, -1)}
                        aria-label="Decrease quantity"
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3F4F6] text-[#111827]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-[13.5px] font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateBagQuantity(idx, 1)}
                        aria-label="Increase quantity"
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3F4F6] text-[#111827]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[15px] font-extrabold text-[#111827]">
                    Subtotal: ${bagSubtotal}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setCheckedOut(true);
                      setBag([]);
                      notify("Express Checkout completed ✓");
                    }}
                    className="rounded-full bg-[#FF4D2D] px-6 py-2.5 text-[13px] font-bold text-white hover:bg-[#E63E20]"
                  >
                    Express Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product, productIdx) => {
            const swatchIdx = selectedSwatches[product.id] ?? 0;
            const activeSwatch = product.swatches[swatchIdx] ?? product.swatches[0];
            const isWishlisted = wishlist.includes(product.id);
            const isAdded = addedProductId === product.id;

            const mobileVisibilityClass =
              category === "All" && productIdx >= 2
                ? "hidden sm:flex"
                : "flex";

            return (
              <div
                key={product.id}
                className={`${mobileVisibilityClass} flex-col justify-between rounded-[22px] border border-black/[0.06] bg-white p-3.5 shadow-xs transition-shadow hover:shadow-md sm:rounded-[24px] sm:p-4.5`}
              >
                <div>
                  <div
                    className="relative flex h-28 items-center justify-center rounded-[16px] transition-colors duration-200 sm:h-40 sm:rounded-[18px]"
                    style={{ backgroundColor: activeSwatch.surfaceTint }}
                  >
                    <span
                      className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold text-white"
                      style={{ backgroundColor: activeSwatch.hex }}
                    >
                      {product.badge}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product)}
                      aria-label={`Wishlist ${product.name}`}
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#E11D48] shadow-xs transition-transform active:scale-90"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isWishlisted ? "fill-current" : "text-[#9CA3AF]"
                        }`}
                      />
                    </button>

                    <ProductIllustration
                      kind={product.visualKind}
                      color={activeSwatch.hex}
                    />
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-[16.5px] font-extrabold text-[#111827]">
                        {product.name}
                      </h2>
                      <p className="mt-1 text-[13px] font-medium leading-snug text-[#6B7280]">
                        {product.tagline}
                      </p>
                    </div>
                    <span className="text-[17px] font-extrabold text-[#111827]">
                      ${product.price}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-black/[0.05] pt-3.5">
                  <div className="flex items-center gap-1.5">
                    {product.swatches.map((swatch, idx) => {
                      const selected = idx === swatchIdx;
                      return (
                        <button
                          key={swatch.name}
                          type="button"
                          title={swatch.name}
                          aria-label={`Select ${swatch.name}`}
                          onClick={() => {
                            setSelectedSwatches((prev) => ({
                              ...prev,
                              [product.id]: idx,
                            }));
                            notify(`Switched ${product.name} to ${swatch.name}`);
                          }}
                          className={`h-5 w-5 rounded-full transition-transform ${
                            selected ? "scale-110 ring-2 ring-[#111827] ring-offset-1" : "opacity-75 hover:opacity-100"
                          }`}
                          style={{ backgroundColor: swatch.hex }}
                        />
                      );
                    })}
                    <span className="ml-1 inline-flex items-center gap-0.5 text-[11.5px] font-bold text-[#6B7280]">
                      <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
                      {product.rating}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToBag(product)}
                    className="relative rounded-full px-4 py-1.5 text-[12.5px] font-bold text-white transition-all active:scale-95"
                    style={{
                      backgroundColor: isAdded ? "#059669" : activeSwatch.hex,
                    }}
                  >
                    {!hasInteracted && productIdx === 0 && (
                      <span
                        className="absolute -right-1 -top-1 flex h-2.5 w-2.5"
                        aria-hidden="true"
                      >
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-90" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#111827]" />
                      </span>
                    )}
                    {isAdded ? "Added ✓" : "Add to Bag"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Website Trust Strip (desktop/tablet) */}
        <div className="mt-10 hidden grid-cols-1 gap-4 rounded-[24px] bg-[#F9FAFB] p-6 sm:grid sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <Truck className="h-5 w-5 text-[#FF4D2D]" />
            <div>
              <p className="text-[14px] font-extrabold text-[#111827]">
                Same-Day Dispatch
              </p>
              <p className="text-[12.5px] text-[#6B7280]">
                Fast order fulfillment cues
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-[#2563EB]" />
            <div>
              <p className="text-[14px] font-extrabold text-[#111827]">
                Interactive Color Variants
              </p>
              <p className="text-[12.5px] text-[#6B7280]">
                Instant finish & tint feedback
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5 text-[#059669]" />
            <div>
              <p className="text-[14px] font-extrabold text-[#111827]">
                Frictionless Bag Flow
              </p>
              <p className="text-[12.5px] text-[#6B7280]">
                Live quantities & checkout speed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Mayora Solutions Builds Websites */}
      <section className="border-t border-black/[0.06] bg-[#FFF8F6]">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 sm:py-14">
          <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#FF4D2D] sm:text-[12px]">
                Mayora Solutions • Website Development
              </p>
              <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#111827] sm:mt-2 sm:text-3xl">
                Designed to engage visitors and drive instant action.
              </h2>
              <p className="mt-2 hidden text-[15.5px] font-medium leading-relaxed text-[#4B5563] sm:block">
                Great websites succeed when browsing feels lively and taking action takes zero effort. We pair vibrant visual storytelling with fast modular web components.
              </p>
            </div>

            <Link
              href="/?service=website#contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-[13.5px] font-bold text-white shadow-sm transition-transform hover:scale-[1.02] sm:px-7 sm:py-3.5 sm:text-[14.5px]"
            >
              Build Your Website
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 hidden sm:block">
            <div className="inline-flex gap-1 rounded-full border border-black/[0.08] bg-white p-1">
              <button
                type="button"
                onClick={() => setDevTab("deliverables")}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-bold transition-colors ${
                  devTab === "deliverables"
                    ? "bg-[#111827] text-white"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                What We Deliver
              </button>
              <button
                type="button"
                onClick={() => setDevTab("workflow")}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-bold transition-colors ${
                  devTab === "workflow"
                    ? "bg-[#111827] text-white"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                vision to VALUE Workflow
              </button>
            </div>

            <div className="mt-4 rounded-[22px] border border-black/[0.06] bg-white p-6">
              {devTab === "deliverables" ? (
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] font-semibold text-[#111827]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D2D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  {service.process.map((step) => (
                    <div
                      key={step.step}
                      className="rounded-2xl bg-[#F9FAFB] p-4"
                    >
                      <p className="text-[14px] font-extrabold text-[#111827]">
                        <span className="mr-2 text-[#FF4D2D]">{step.step}</span>
                        {step.title}
                      </p>
                      <p className="mt-1 text-[13px] font-medium text-[#4B5563]">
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

      {/* Standalone Website Showcase Footer */}
      <footer className="border-t border-black/[0.06] bg-white px-5 py-5 sm:px-8 sm:py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 text-[13px] text-[#6B7280] sm:flex-row sm:items-center">
          <p className="font-extrabold text-[#111827]">
            {CUSTOMER_CONTENT.brand}. • Website Showcase by Mayora Solutions
          </p>
          <div className="hidden flex-wrap items-center gap-5 font-semibold sm:flex">
            <Link href="/#services" className="hover:text-[#111827]">
              All Mayora Services
            </Link>
            <Link href="/#why-us" className="hover:text-[#111827]">
              Why Choose Us
            </Link>
            <Link href="/?service=website#contact" className="font-bold text-[#FF4D2D]">
              Launch Your Website
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
