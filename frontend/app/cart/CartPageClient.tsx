"use client";

import Link from "next/link";
import { Package } from "lucide-react";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { OrderSummaryPanel } from "@/components/cart/OrderSummaryPanel";
import { useCartStore } from "@/store/cartStore";

export function CartPageClient() {
  const items = useCartStore((state) => state.items);

  if (items.length === 0) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center py-16 text-center">
        <div className="mb-8 flex size-24 items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--bg-surface)] shadow-card">
          <Package
            className="size-11 text-[var(--text-muted)]"
            strokeWidth={1.5}
          />
        </div>

        <p className="mb-2 font-inter text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
          Your cart
        </p>

        <h2 className="mb-4 font-playfair text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Nothing here yet
        </h2>

        <p className="mb-10 max-w-sm font-inter text-sm leading-relaxed text-[var(--text-secondary)]">
          Your cart is empty. Explore our curated collection and find something
          you&apos;ll love.
        </p>

        <Link
          href="/products"
          className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-8 py-3 font-inter text-sm font-semibold text-[var(--accent-text)] transition-all hover:bg-[var(--accent-hover)] active:scale-95"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-12 lg:items-start">
      <div>
        <p className="mb-1 font-inter text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
          {items.length} {items.length === 1 ? "item" : "items"}
        </p>
        <h2 className="mb-2 font-playfair text-2xl font-bold text-[var(--text-primary)]">
          Your selections
        </h2>

        <div className="divide-y divide-[var(--border)]">
          {items.map((item) => (
            <CartItemRow key={item.productId} item={item} />
          ))}
        </div>
      </div>

      <div className="lg:sticky lg:top-24">
        <OrderSummaryPanel />
      </div>
    </div>
  );
}
