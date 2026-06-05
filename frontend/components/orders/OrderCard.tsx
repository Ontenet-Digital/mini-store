import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Order } from "@/lib/types";
import { formatPrice, formatDate, truncateSessionId } from "@/lib/utils";
import Badge from "@/components/ui/Badge";

interface OrderCardProps {
  order: Order;
}

const statusVariantMap: Record<Order["status"], "paid" | "pending" | "failed" | "refunded"> = {
  paid: "paid",
  pending: "pending",
  failed: "failed",
  refunded: "refunded",
};

export default function OrderCard({ order }: OrderCardProps) {
  return (
    <Link
      href={`/orders/${order.stripe_session_id}`}
      className="block bg-white rounded-xl border border-[--border] p-5 hover:border-[--accent] transition-colors duration-200 group"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant={statusVariantMap[order.status]}>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </Badge>
            <span className="text-xs text-[--text-muted] font-mono">
              #{truncateSessionId(order.stripe_session_id)}
            </span>
          </div>
          <p className="text-sm font-medium text-[--text-primary]">
            {formatPrice(order.total)}
          </p>
          <p className="text-xs text-[--text-muted]">
            {formatDate(order.created_at)}
          </p>
        </div>
        <ChevronRight
          size={16}
          className="text-[--text-muted] group-hover:text-[--text-primary] transition-colors shrink-0 mt-1"
        />
      </div>
    </Link>
  );
}
