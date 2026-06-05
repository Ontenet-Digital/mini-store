import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "category" | "paid" | "pending" | "failed" | "refunded";
}

const variantStyles = {
  category:
    "bg-[--badge-bg] text-[--badge-text]",
  paid:
    "bg-green-50 text-green-700 border border-green-200",
  pending:
    "bg-yellow-50 text-yellow-700 border border-yellow-200",
  failed:
    "bg-red-50 text-red-700 border border-red-200",
  refunded:
    "bg-gray-50 text-gray-600 border border-gray-200",
};

export default function Badge({
  variant = "category",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
