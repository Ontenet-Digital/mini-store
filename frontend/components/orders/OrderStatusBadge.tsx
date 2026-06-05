import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusConfig: Record<
  OrderStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  paid: {
    label: "Paid",
    dotClass: "bg-green-500",
    badgeClass:
      "border-green-200 bg-green-50 text-green-800 shadow-[0_0_0_1px_rgba(22,163,74,0.08)]",
  },
  pending: {
    label: "Pending",
    dotClass: "bg-yellow-500 animate-pulse",
    badgeClass:
      "border-yellow-200 bg-yellow-50 text-yellow-800 shadow-[0_0_0_1px_rgba(202,138,4,0.08)]",
  },
  failed: {
    label: "Failed",
    dotClass: "bg-red-500",
    badgeClass:
      "border-red-200 bg-red-50 text-red-800 shadow-[0_0_0_1px_rgba(220,38,38,0.08)]",
  },
  refunded: {
    label: "Refunded",
    dotClass: "bg-gray-400",
    badgeClass:
      "border-gray-200 bg-gray-50 text-gray-700 shadow-[0_0_0_1px_rgba(107,114,128,0.08)]",
  },
};

interface OrderStatusBadgeProps {
  status: OrderStatus;
  size?: "default" | "large";
  className?: string;
}

export function OrderStatusBadge({
  status,
  size = "default",
  className,
}: OrderStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border font-inter font-semibold uppercase tracking-wide",
        size === "large" ? "px-4 py-1.5 text-xs" : "px-3 py-1 text-[11px]",
        config.badgeClass,
        className
      )}
    >
      <span
        className={cn("size-2 shrink-0 rounded-full", config.dotClass)}
        aria-hidden
      />
      {config.label}
    </span>
  );
}
