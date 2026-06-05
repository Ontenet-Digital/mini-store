"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { createCheckoutSession } from "@/lib/apiClient";
import { useToast } from "@/components/ui/Toast";

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const { showToast } = useToast();

  useEffect(() => {
    if (items.length === 0) {
      router.replace("/cart");
      return;
    }

    createCheckoutSession({
      items: items.map((item) => ({
        product_id: item.productId,
        quantity: item.quantity,
      })),
      success_url: `${window.location.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${window.location.origin}/cart`,
    })
      .then((res) => {
        clearCart();
        window.location.href = res.data.checkout_url;
      })
      .catch(() => {
        showToast("Checkout failed. Please try again.", "error");
        router.replace("/cart");
      });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 animate-fade-in">
      <Loader2 size={32} className="text-[--text-muted] animate-spin" />
      <p className="text-sm font-medium text-[--text-secondary]">
        Preparing your order…
      </p>
      <p className="text-xs text-[--text-muted]">
        You'll be redirected to Stripe shortly.
      </p>
    </div>
  );
}
