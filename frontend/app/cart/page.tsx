"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useToast } from "@/components/ui/Toast";
import CartItemRow from "@/components/cart/CartItemRow";
import OrderSummaryPanel from "@/components/cart/OrderSummaryPanel";
import Button from "@/components/ui/Button";
import { useState } from "react";
import { createCheckoutSession } from "@/lib/apiClient";

export default function CartPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal());
  const clearCart = useCartStore((s) => s.clearCart);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);
    try {
      const res = await createCheckoutSession({
        items: items.map((item) => ({
          product_id: item.productId,
          quantity: item.quantity,
        })),
        success_url: `${window.location.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${window.location.origin}/cart`,
      });
      clearCart();
      router.push(res.data.checkout_url);
    } catch (err) {
      showToast("Checkout failed. Please try again.", "error");
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-content mx-auto px-4 sm:px-8 lg:px-16 py-24 text-center animate-fade-in">
        <div className="w-20 h-20 rounded-2xl bg-[--bg-muted] flex items-center justify-center mx-auto mb-6">
          <ShoppingCart size={32} className="text-[--text-muted]" />
        </div>
        <h2 className="font-playfair text-2xl font-bold text-[--text-primary] mb-2">
          Your cart is empty
        </h2>
        <p className="text-[--text-secondary] mb-8 max-w-xs mx-auto">
          Looks like you haven't added anything yet. Browse our collection to get started.
        </p>
        <Button variant="primary" size="lg" onClick={() => router.push("/products")}>
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-content mx-auto px-4 sm:px-8 lg:px-16 py-10 animate-fade-in">
      <h1 className="font-playfair text-3xl font-bold text-[--text-primary] mb-8">
        Your Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10">
        {/* Cart Items */}
        <div>
          {items.map((item) => (
            <CartItemRow key={item.productId} item={item} />
          ))}
          <div className="mt-6">
            <Link
              href="/products"
              className="text-sm text-[--text-muted] hover:text-[--text-primary] transition-colors underline underline-offset-2"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Summary */}
        <div>
          <OrderSummaryPanel
            subtotal={subtotal}
            onCheckout={handleCheckout}
            loading={loading}
            disabled={items.length === 0}
          />
        </div>
      </div>
    </div>
  );
}
