import type { Metadata } from "next";
import { CartPageClient } from "./CartPageClient";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your cart and proceed to secure checkout.",
};

export default function CartPage() {
  return (
    <div className="px-4 py-12 sm:px-8 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-10 sm:mb-12">
          <h1 className="font-playfair text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Shopping Cart
          </h1>
          <p className="mt-3 max-w-lg font-inter text-sm leading-relaxed text-[var(--text-secondary)]">
            Review your items before proceeding to our secure Stripe checkout.
          </p>
        </header>

        <CartPageClient />
      </div>
    </div>
  );
}
