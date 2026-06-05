"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createCheckoutSession } from "@/lib/apiClient";
import { useCartStore } from "@/store/cartStore";

export function CheckoutPageClient() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    async function initiateCheckout() {
      if (items.length === 0) {
        toast.error("Your cart is empty", {
          description: "Add items before checking out.",
        });
        router.replace("/cart");
        return;
      }

      try {
        const { checkout_url } = await createCheckoutSession({
          items: items.map((item) => ({
            product_id: item.productId,
            quantity: item.quantity,
          })),
        });

        window.location.href = checkout_url;
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Unable to start checkout. Please try again.";

        toast.error("Checkout failed", { description: message });
        router.replace("/cart");
      }
    }

    initiateCheckout();
  }, [items, router]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <div
        className="mb-8 size-12 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--accent)]"
        role="status"
        aria-label="Loading"
      />

      <p className="mb-2 font-inter text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
        Checkout
      </p>

      <h1 className="font-playfair text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
        Preparing your order…
      </h1>

      <p className="mt-3 max-w-sm font-inter text-sm text-[var(--text-secondary)]">
        You&apos;ll be redirected to our secure Stripe checkout in a moment.
      </p>
    </div>
  );
}
