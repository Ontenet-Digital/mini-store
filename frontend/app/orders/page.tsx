"use client";
import { useState } from "react";
import { Mail, Package } from "lucide-react";
import { getOrders } from "@/lib/apiClient";
import type { Order } from "@/lib/types";
import OrderCard from "@/components/orders/OrderCard";
import Button from "@/components/ui/Button";

export default function OrdersPage() {
  const [email, setEmail] = useState("");
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await getOrders(email.trim());
      setOrders(res.data?.data ?? []);
      setSearched(true);
    } catch {
      setError("Could not fetch orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-content mx-auto px-4 sm:px-8 lg:px-16 py-10 animate-fade-in">
      <div className="max-w-xl mx-auto">
        <h1 className="font-playfair text-3xl font-bold text-[--text-primary] mb-2">
          Order History
        </h1>
        <p className="text-sm text-[--text-secondary] mb-8">
          Enter the email address you used at checkout to look up your orders.
        </p>

        {/* Email form */}
        <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
          <div className="relative flex-1">
            <Mail
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[--text-muted]"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="w-full pl-9 pr-4 py-3 text-sm border border-[--border] rounded-xl bg-white placeholder:text-[--text-muted] focus:outline-none focus:ring-2 focus:ring-[--accent] focus:border-transparent transition-all"
            />
          </div>
          <Button
            type="submit"
            variant="primary"
            disabled={loading || !email.trim()}
          >
            {loading ? "Searching…" : "Look Up"}
          </Button>
        </form>

        {/* Error */}
        {error && (
          <p className="text-sm text-[--error] mb-4">{error}</p>
        )}

        {/* Results */}
        {searched && orders !== null && (
          <div className="animate-fade-in">
            {orders.length === 0 ? (
              <div className="flex flex-col items-center py-16 text-center">
                <div className="w-14 h-14 rounded-2xl bg-[--bg-muted] flex items-center justify-center mb-4">
                  <Package size={24} className="text-[--text-muted]" />
                </div>
                <p className="text-sm font-medium text-[--text-primary] mb-1">
                  No orders found
                </p>
                <p className="text-xs text-[--text-muted]">
                  No orders are associated with <strong>{email}</strong>.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-[--text-muted] uppercase tracking-wide mb-4">
                  {orders.length} {orders.length === 1 ? "order" : "orders"} found
                </p>
                {orders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
