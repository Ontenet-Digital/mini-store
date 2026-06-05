"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { getCheckoutSession } from "@/lib/apiClient";
import type { CheckoutSessionDetails } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";

interface SuccessPageClientProps {
  sessionId: string | null;
}

function ConfettiBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-40"
      aria-hidden
    >
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="confetti-dots"
            x="0"
            y="0"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="6" cy="10" r="2" fill="#16A34A" opacity="0.25" />
            <circle cx="28" cy="8" r="1.5" fill="#0F5E3E" opacity="0.2" />
            <circle cx="40" cy="22" r="2" fill="#CA8A04" opacity="0.18" />
            <circle cx="14" cy="34" r="1.5" fill="#635BFF" opacity="0.15" />
            <circle cx="36" cy="40" r="1" fill="#1A1A18" opacity="0.1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#confetti-dots)" />
      </svg>
    </div>
  );
}

function AnimatedCheckmark() {
  return (
    <div className="mb-8 flex size-20 items-center justify-center rounded-full bg-[var(--badge-bg)]">
      <svg
        className="size-10"
        viewBox="0 0 52 52"
        fill="none"
        aria-hidden
      >
        <circle
          cx="26"
          cy="26"
          r="25"
          stroke="var(--success)"
          strokeWidth="2"
          strokeDasharray="166"
          strokeDashoffset="166"
          className="animate-checkmark-circle"
        />
        <path
          d="M14 27l8 8 16-16"
          stroke="var(--success)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="48"
          strokeDashoffset="48"
          className="animate-checkmark-stroke"
          fill="none"
        />
      </svg>
    </div>
  );
}

export function SuccessPageClient({ sessionId }: SuccessPageClientProps) {
  const clearCart = useCartStore((state) => state.clearCart);
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );
  const [session, setSession] = useState<CheckoutSessionDetails | null>(null);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  useEffect(() => {
    if (!sessionId) {
      setStatus("error");
      return;
    }

    const id = sessionId;
    let cancelled = false;

    async function fetchSession() {
      try {
        const data = await getCheckoutSession(id);
        if (!cancelled) {
          setSession(data);
          setStatus("success");
        }
      } catch {
        if (!cancelled) {
          setStatus("error");
        }
      }
    }

    fetchSession();

    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  if (status === "loading") {
    return (
      <div className="relative flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
        <ConfettiBackground />
        <div
          className="relative mb-6 size-10 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--success)]"
          role="status"
          aria-label="Loading order details"
        />
        <p className="relative font-inter text-sm text-[var(--text-secondary)]">
          Confirming your order…
        </p>
      </div>
    );
  }

  if (status === "error" || !session) {
    return (
      <div className="relative flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
        <ConfettiBackground />
        <div className="relative mb-6 flex size-16 items-center justify-center rounded-full bg-red-50">
          <AlertCircle className="size-8 text-[var(--error)]" />
        </div>
        <h1 className="relative mb-3 font-playfair text-3xl font-bold text-[var(--text-primary)]">
          Something went wrong
        </h1>
        <p className="relative mb-8 max-w-md font-inter text-sm text-[var(--text-secondary)]">
          We couldn&apos;t load your order confirmation. Your payment may still
          have gone through — check your email for a receipt.
        </p>
        <div className="relative flex flex-col gap-3 sm:flex-row">
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-8 py-3 font-inter text-sm font-semibold text-[var(--accent-text)] transition-all hover:bg-[var(--accent-hover)] active:scale-95"
          >
            Continue Shopping
          </Link>
          <Link
            href="/orders"
            className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-8 py-3 font-inter text-sm font-medium text-[var(--text-primary)] transition-all hover:bg-[var(--bg-muted)] active:scale-95"
          >
            View Order History
          </Link>
        </div>
      </div>
    );
  }

  const { order, items } = session;

  return (
    <div className="relative flex min-h-[70vh] flex-col items-center justify-center px-4 py-16 sm:py-20">
      <ConfettiBackground />

      <div className="relative w-full max-w-2xl">
        <div className="mb-10 text-center">
          <AnimatedCheckmark />

          <p className="mb-2 font-inter text-xs font-medium uppercase tracking-widest text-[var(--success)]">
            Order confirmed
          </p>

          <h1 className="font-playfair text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Thank you, {order.customer_email}!
          </h1>

          <p className="mt-3 font-inter text-sm text-[var(--text-secondary)]">
            Your order has been placed successfully.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 shadow-card sm:p-8">
          <div className="mb-6 flex flex-col gap-1 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-inter text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
                Order reference
              </p>
              <p className="mt-1 font-inter text-lg font-semibold text-[var(--text-primary)]">
                #{order.id}
              </p>
            </div>
            {sessionId && (
              <p className="font-mono text-xs text-[var(--text-muted)]">
                {sessionId.slice(0, 20)}…
              </p>
            )}
          </div>

          <h2 className="mb-4 font-inter text-sm font-semibold text-[var(--text-primary)]">
            Order Summary
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[320px] text-left">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="pb-3 font-inter text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
                    Item
                  </th>
                  <th className="pb-3 text-center font-inter text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
                    Qty
                  </th>
                  <th className="pb-3 text-right font-inter text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {items.map((item) => (
                  <tr key={`${item.product_name}-${item.quantity}`}>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-[var(--bg-muted)]">
                          <Image
                            src={item.product_image_url}
                            alt={item.product_name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div>
                          <p className="font-inter text-sm font-medium text-[var(--text-primary)]">
                            {item.product_name}
                          </p>
                          <p className="font-inter text-xs text-[var(--text-muted)]">
                            {formatPrice(item.unit_price)} each
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-center font-inter text-sm tabular-nums text-[var(--text-secondary)]">
                      {item.quantity}
                    </td>
                    <td className="py-4 text-right font-inter text-sm font-medium tabular-nums text-[var(--text-primary)]">
                      {formatPrice(item.line_total)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-[var(--border)]">
                  <td
                    colSpan={2}
                    className="pt-4 font-inter text-base font-semibold text-[var(--text-primary)]"
                  >
                    Total
                  </td>
                  <td className="pt-4 text-right font-inter text-xl font-semibold tabular-nums text-[var(--price)]">
                    {formatPrice(order.total)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-8 py-3 font-inter text-sm font-semibold text-[var(--accent-text)] transition-all hover:bg-[var(--accent-hover)] active:scale-95"
          >
            Continue Shopping
          </Link>
          <Link
            href="/orders"
            className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-8 py-3 font-inter text-sm font-medium text-[var(--text-primary)] transition-all hover:bg-[var(--bg-muted)] active:scale-95"
          >
            View Order History
          </Link>
        </div>
      </div>
    </div>
  );
}
