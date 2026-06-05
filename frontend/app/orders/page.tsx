import type { Metadata } from "next";
import { OrdersPageClient } from "./OrdersPageClient";

export const metadata: Metadata = {
  title: "Order History",
  description:
    "Look up your past orders by email. View order status, totals, and full purchase details.",
};

export default function OrdersPage() {
  return (
    <div className="px-4 py-12 sm:px-8 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-10 sm:mb-12">
          <p className="mb-2 font-inter text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
            Your account
          </p>
          <h1 className="font-playfair text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Order History
          </h1>
          <p className="mt-3 max-w-xl font-inter text-sm leading-relaxed text-[var(--text-secondary)]">
            Track every purchase in one place. Status badges make it easy to see
            what&apos;s paid, pending, or needs attention.
          </p>
        </header>

        <OrdersPageClient />
      </div>
    </div>
  );
}
