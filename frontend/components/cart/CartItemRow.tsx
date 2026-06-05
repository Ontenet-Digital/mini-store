"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { toast } from "sonner";
import { QuantityPicker } from "@/components/ui/QuantityPicker";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cartStore";
import type { CartItem } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const [confirming, setConfirming] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const confirmTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lineTotal = item.price * item.quantity;

  useEffect(() => {
    return () => {
      if (confirmTimerRef.current) clearTimeout(confirmTimerRef.current);
    };
  }, []);

  const handleRemoveClick = () => {
    if (isRemoving) return;

    if (!confirming) {
      setConfirming(true);
      confirmTimerRef.current = setTimeout(() => setConfirming(false), 2500);
      return;
    }

    if (confirmTimerRef.current) clearTimeout(confirmTimerRef.current);
    setConfirming(false);
    setIsRemoving(true);

    setTimeout(() => {
      removeItem(item.productId);
      toast.success("Removed from cart", {
        description: item.name,
      });
    }, 300);
  };

  return (
    <div
      className={cn(
        "overflow-hidden transition-all duration-300",
        isRemoving && "animate-cart-item-exit"
      )}
    >
      <div
        className={cn(
          "flex gap-4 py-6 sm:gap-5",
          confirming && !isRemoving && "animate-cart-remove-shake"
        )}
      >
        <Link
          href={`/products/${item.slug}`}
          className="shrink-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-muted)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.imageUrl}
            alt={item.name}
            width={60}
            height={60}
            className="size-[60px] object-cover"
          />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1">
            <Link
              href={`/products/${item.slug}`}
              className="block truncate font-inter text-base font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--text-secondary)]"
            >
              {item.name}
            </Link>
            {item.categoryName && (
              <p className="mt-0.5 font-inter text-xs text-[var(--text-muted)]">
                {item.categoryName}
              </p>
            )}
            <p className="mt-1 font-inter text-sm text-[var(--text-secondary)]">
              {formatCurrency(item.price)} each
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <QuantityPicker
              value={item.quantity}
              onChange={(val) => {
                if (val <= 0) {
                  setIsRemoving(true);
                  setTimeout(() => {
                    removeItem(item.productId);
                    toast.success("Removed from cart", {
                      description: item.name,
                    });
                  }, 300);
                  return;
                }
                updateQuantity(item.productId, val);
              }}
            />

            <div className="flex items-center gap-3">
              <p className="min-w-[5rem] text-right font-inter text-base font-semibold tabular-nums text-[var(--text-primary)]">
                {formatCurrency(lineTotal)}
              </p>

              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={handleRemoveClick}
                disabled={isRemoving}
                aria-label={
                  confirming ? "Confirm remove item" : "Remove item from cart"
                }
                className={cn(
                  "rounded-lg transition-all duration-150",
                  confirming
                    ? "bg-red-50 text-[var(--error)] hover:bg-red-100"
                    : "text-[var(--text-muted)] hover:bg-red-50 hover:text-[var(--error)]"
                )}
              >
                <X className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
