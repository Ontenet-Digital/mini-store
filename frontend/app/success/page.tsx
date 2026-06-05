"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { getCheckoutSession } from "@/lib/apiClient";
import type { Order } from "@/lib/types";
import { formatPrice, formatDate } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionId = searchParams.get("session_id");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sessionId) {
      router.replace("/products");
      return;
    }
    getCheckoutSession(sessionId)
      .then((res) => setOrder(res.data?.data ?? null))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [sessionId, router]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-[--border] border-t-[--accent] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-16 animate-fade-in">
      {/* Animated checkmark */}
      <div className="relative mb-6">
        <svg
          viewBox="0 0 80 80"
          className="w-20 h-20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="40"
            cy="40"
            r="36"
            stroke="#16A34A"
            strokeWidth="3"
            strokeDasharray="226"
            strokeDashoffset="226"
            className="animate-draw-circle"
            strokeLinecap="round"
          />
          <path
            d="M24 40l12 12 20-24"
            stroke="#16A34A"
            strokeWidth="3"
            strokeDasharray="100"
            strokeDashoffset="100"
            className="animate-draw-check"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h1 className="font-playfair text-3xl font-bold text-[--text-primary] text-center mb-2">
        Order confirmed!
      </h1>
      {order && (
        <p className="text-sm text-[--text-secondary] text-center mb-8">
          Thank you, <span className="font-medium">{order.customer_email}</span>. Your order is on its way.
        </p>
      )}

      {/* Order detail card */}
      {order && (
        <div className="w-full max-w-md bg-white rounded-2xl border border-[--border] p-6 mb-8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[--text-muted] uppercase tracking-wide">
                Order Total
              </p>
              <p className="text-xl font-semibold text-[--text-primary]">
                {formatPrice(order.total)}
              </p>
            </div>
            <Badge variant="paid">Paid</Badge>
          </div>

          <div className="pt-3 border-t border-[--border] text-xs text-[--text-muted] space-y-1">
            <p>Placed on {formatDate(order.created_at)}</p>
          </div>

          {order.items && order.items.length > 0 && (
            <div className="pt-3 border-t border-[--border] space-y-2">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-[--text-secondary]">
                    {item.product_name}{" "}
                    <span className="text-[--text-muted]">× {item.quantity}</span>
                  </span>
                  <span className="font-medium text-[--text-primary]">
                    {formatPrice(item.line_total)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/products">
          <Button variant="primary" size="lg">
            <ShoppingBag size={16} />
            Continue Shopping
          </Button>
        </Link>
        <Link href="/orders">
          <Button variant="secondary" size="lg">
            View Order History
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  );
}
