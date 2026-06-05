import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { OrderStatusBadge } from "@/components/orders/OrderStatusBadge";
import type { OrderSummary } from "@/lib/types";
import { formatOrderDate, formatPrice, truncateSessionId } from "@/lib/utils";

interface OrderCardProps {
  order: OrderSummary;
}

export function OrderCard({ order }: OrderCardProps) {
  const itemLabel =
    order.items_count === 1 ? "1 item" : `${order.items_count} items`;

  return (
    <article className="group rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 transition-colors duration-200 hover:border-[var(--accent)] sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <time
              dateTime={order.created_at}
              className="font-inter text-sm font-medium text-[var(--text-primary)]"
            >
              {formatOrderDate(order.created_at)}
            </time>
            <span className="hidden h-1 w-1 rounded-full bg-[var(--border)] sm:inline-block" />
            <p className="font-mono text-xs text-[var(--text-muted)]">
              Ref. {truncateSessionId(order.stripe_session_id)}
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
            <div>
              <p className="font-inter text-xs uppercase tracking-wide text-[var(--text-muted)]">
                Total
              </p>
              <p className="font-inter text-2xl font-semibold tabular-nums text-[var(--price)]">
                {formatPrice(order.total)}
              </p>
            </div>
            <p className="pb-0.5 font-inter text-sm text-[var(--text-secondary)]">
              {itemLabel}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-4 sm:items-end">
          <OrderStatusBadge status={order.status} size="large" />

          <Link
            href={`/orders/${order.stripe_session_id}`}
            className="inline-flex items-center gap-1 font-inter text-sm font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]"
          >
            View Details
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
