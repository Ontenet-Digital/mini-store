"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { cn, formatCurrency } from "@/lib/utils";

interface OrderSummaryPanelProps {
  className?: string;
}

export function OrderSummaryPanel({ className }: OrderSummaryPanelProps) {
  const subtotal = useCartStore((state) => state.subtotal());
  const totalItems = useCartStore((state) => state.totalItems());
  const isEmpty = totalItems === 0;

  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--border)] bg-[var(--bg-muted)] p-6 sm:p-8",
        className
      )}
    >
      <h2 className="mb-6 font-inter text-lg font-semibold text-[var(--text-primary)]">
        Order Summary
      </h2>

      <dl className="space-y-4">
        <div className="flex items-center justify-between">
          <dt className="font-inter text-sm text-[var(--text-secondary)]">
            Subtotal
          </dt>
          <dd className="font-inter text-sm font-medium tabular-nums text-[var(--text-primary)]">
            {formatCurrency(subtotal)}
          </dd>
        </div>

        <div className="flex items-center justify-between">
          <dt className="font-inter text-sm text-[var(--text-secondary)]">
            Shipping
          </dt>
          <dd className="font-inter text-sm font-medium text-[var(--success)]">
            Free
          </dd>
        </div>

        <div className="flex items-center justify-between">
          <dt className="font-inter text-sm text-[var(--text-secondary)]">
            Tax
          </dt>
          <dd className="font-inter text-sm text-[var(--text-muted)]">
            Calculated at checkout
          </dd>
        </div>

        <div className="border-t border-[var(--border)] pt-4">
          <div className="flex items-center justify-between">
            <dt className="font-inter text-base font-semibold text-[var(--text-primary)]">
              Total
            </dt>
            <dd className="font-inter text-xl font-semibold tabular-nums text-[var(--text-primary)]">
              {formatCurrency(subtotal)}
            </dd>
          </div>
        </div>
      </dl>

      <div className="mt-8 space-y-4">
        {isEmpty ? (
          <button
            type="button"
            disabled
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] font-inter text-sm font-semibold text-[var(--accent-text)] opacity-50"
          >
            Proceed to Checkout
            <ArrowRight className="size-4" />
          </button>
        ) : (
          <Link
            href="/checkout"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] font-inter text-sm font-semibold text-[var(--accent-text)] transition-all hover:bg-[var(--accent-hover)] active:scale-[0.98]"
          >
            Secure Checkout
            <ArrowRight className="size-4" />
          </Link>
        )}

        <div className="flex flex-col items-center gap-2 pt-1">
          <div className="flex items-center gap-1.5 font-inter text-xs text-[var(--text-muted)]">
            <ShieldCheck className="size-3.5 text-[var(--success)]" />
            <span>Secure checkout powered by</span>
            <span
              className="font-semibold text-[var(--stripe-blue)]"
              aria-label="Stripe"
            >
              Stripe
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
