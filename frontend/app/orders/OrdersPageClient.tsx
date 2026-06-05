"use client";

import { FormEvent, useState } from "react";
import axios from "axios";
import { AlertCircle, Loader2, Package, Search } from "lucide-react";
import { OrderCard } from "@/components/orders/OrderCard";
import { getOrders } from "@/lib/apiClient";
import type { OrderSummary } from "@/lib/types";

export function OrdersPageClient() {
  const [email, setEmail] = useState("");
  const [orders, setOrders] = useState<OrderSummary[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchedEmail, setSearchedEmail] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter the email address used at checkout.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await getOrders(trimmedEmail);
      setOrders(data);
      setSearchedEmail(trimmedEmail);
    } catch (err) {
      setOrders(null);
      setSearchedEmail(null);

      if (axios.isAxiosError(err)) {
        if (!err.response) {
          setError(
            "Unable to reach the server. Please check your connection and ensure the API is running."
          );
        } else {
          const message =
            (err.response.data as { message?: string })?.message ??
            "We couldn't look up your orders. Please try again.";
          setError(message);
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <p className="mb-2 font-inter text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
          Order lookup
        </p>
        <h2 className="mb-3 font-playfair text-2xl font-bold text-[var(--text-primary)]">
          Find your purchases
        </h2>
        <p className="mb-6 max-w-xl font-inter text-sm leading-relaxed text-[var(--text-secondary)]">
          Enter the email you used at checkout and we&apos;ll show every order
          linked to that address — no account required.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              disabled={loading}
              className="w-full rounded-xl border border-[var(--border)] bg-white py-3 pl-11 pr-4 font-inter text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[var(--accent)] disabled:opacity-60"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-8 font-inter text-sm font-semibold text-[var(--accent-text)] transition-all hover:bg-[var(--accent-hover)] active:scale-95 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Searching…
              </>
            ) : (
              "Find Orders"
            )}
          </button>
        </form>

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-[var(--error)]" />
            <p className="font-inter text-sm text-red-800">{error}</p>
          </div>
        )}
      </section>

      {loading && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Loader2 className="mb-4 size-8 animate-spin text-[var(--text-muted)]" />
          <p className="font-inter text-sm text-[var(--text-secondary)]">
            Looking up orders for {email.trim()}…
          </p>
        </div>
      )}

      {!loading && orders !== null && orders.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--bg-surface)] px-6 py-16 text-center">
          <div className="mb-6 flex size-20 items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--bg-muted)]">
            <Package className="size-9 text-[var(--text-muted)]" strokeWidth={1.5} />
          </div>
          <h3 className="mb-2 font-playfair text-2xl font-bold text-[var(--text-primary)]">
            No orders found
          </h3>
          <p className="max-w-md font-inter text-sm leading-relaxed text-[var(--text-secondary)]">
            We couldn&apos;t find any orders for{" "}
            <span className="font-medium text-[var(--text-primary)]">
              {searchedEmail}
            </span>
            . Double-check the email or try another address used at checkout.
          </p>
        </div>
      )}

      {!loading && orders !== null && orders.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-inter text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
                Results
              </p>
              <h3 className="font-inter text-lg font-semibold text-[var(--text-primary)]">
                {orders.length} {orders.length === 1 ? "order" : "orders"} for{" "}
                {searchedEmail}
              </h3>
            </div>
          </div>

          <div className="space-y-4">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
