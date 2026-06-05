"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import { ArrowLeft, CheckCircle2, Clock, Package } from "lucide-react";
import { getOrderBySession } from "@/lib/apiClient";
import type { Order } from "@/lib/types";
import { formatPrice, formatDate } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const statusVariantMap: Record<Order["status"], "paid" | "pending" | "failed" | "refunded"> = {
  paid: "paid",
  pending: "pending",
  failed: "failed",
  refunded: "refunded",
};

const steps = [
  { label: "Order Placed", icon: Clock },
  { label: "Confirmed", icon: CheckCircle2 },
  { label: "Complete", icon: Package },
];

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrderBySession(sessionId)
      .then((res) => setOrder(res.data?.data ?? null))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [sessionId]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-[--border] border-t-[--accent] animate-spin" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-content mx-auto px-4 sm:px-8 lg:px-16 py-24 text-center">
        <h2 className="font-playfair text-2xl font-bold text-[--text-primary] mb-2">
          Order not found
        </h2>
        <p className="text-sm text-[--text-secondary] mb-6">
          This order may not exist or is no longer available.
        </p>
        <Link href="/orders">
          <Button variant="secondary">
            <ArrowLeft size={14} /> Back to Orders
          </Button>
        </Link>
      </div>
    );
  }

  const activeStep = order.status === "paid" ? 2 : order.status === "pending" ? 0 : 0;

  return (
    <div className="max-w-content mx-auto px-4 sm:px-8 lg:px-16 py-10 animate-fade-in">
      <Link
        href="/orders"
        className="inline-flex items-center gap-1.5 text-sm text-[--text-muted] hover:text-[--text-primary] transition-colors mb-8"
      >
        <ArrowLeft size={14} /> Back to Orders
      </Link>

      <div className="max-w-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="font-playfair text-2xl font-bold text-[--text-primary] mb-1">
              Order Detail
            </h1>
            <p className="text-xs text-[--text-muted] font-mono">
              {sessionId}
            </p>
          </div>
          <Badge variant={statusVariantMap[order.status]}>
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </Badge>
        </div>

        {/* Status stepper */}
        <div className="flex items-center mb-10">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const done = i <= activeStep;
            return (
              <div key={i} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      done
                        ? "bg-[--accent] text-white"
                        : "bg-[--bg-muted] text-[--text-muted]"
                    }`}
                  >
                    <Icon size={14} />
                  </div>
                  <span
                    className={`text-xs font-medium whitespace-nowrap ${
                      done ? "text-[--text-primary]" : "text-[--text-muted]"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`flex-1 h-px mx-2 mb-5 transition-colors ${
                      i < activeStep ? "bg-[--accent]" : "bg-[--border]"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Summary info */}
        <div className="bg-[--bg-muted] rounded-2xl p-5 mb-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-xs text-[--text-muted] mb-0.5">Email</p>
            <p className="font-medium text-[--text-primary] truncate">
              {order.customer_email}
            </p>
          </div>
          <div>
            <p className="text-xs text-[--text-muted] mb-0.5">Date</p>
            <p className="font-medium text-[--text-primary]">
              {formatDate(order.created_at)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[--text-muted] mb-0.5">Total</p>
            <p className="font-semibold text-[--text-primary]">
              {formatPrice(order.total)}
            </p>
          </div>
        </div>

        {/* Items */}
        {order.items && order.items.length > 0 && (
          <div className="bg-white rounded-2xl border border-[--border] overflow-hidden">
            <p className="text-xs font-semibold text-[--text-muted] uppercase tracking-widest px-5 py-4 border-b border-[--border]">
              Items
            </p>
            {order.items.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 px-5 py-4 border-b border-[--border] last:border-none"
              >
                <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-[--bg-muted] shrink-0">
                  {item.product_image_url && (
                    <Image
                      src={item.product_image_url}
                      alt={item.product_name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[--text-primary] truncate">
                    {item.product_name}
                  </p>
                  <p className="text-xs text-[--text-muted]">
                    {formatPrice(item.unit_price)} × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold text-[--text-primary] shrink-0">
                  {formatPrice(item.line_total)}
                </p>
              </div>
            ))}
            <div className="px-5 py-4 flex justify-between text-sm font-semibold text-[--text-primary] bg-[--bg-muted]">
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
