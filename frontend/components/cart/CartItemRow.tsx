"use client";
import Image from "next/image";
import { X } from "lucide-react";
import type { CartItem } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import QuantityPicker from "@/components/ui/QuantityPicker";

interface CartItemRowProps {
  item: CartItem;
}

export default function CartItemRow({ item }: CartItemRowProps) {
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);

  return (
    <div className="flex items-center gap-4 py-5 border-b border-[--border] last:border-none animate-fade-in">
      {/* Thumbnail */}
      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[--bg-muted] shrink-0">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className="object-cover"
          sizes="64px"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[--text-primary] truncate">
          {item.name}
        </p>
        <p className="text-xs text-[--text-muted] mt-0.5">
          {formatPrice(item.price)} each
        </p>
      </div>

      {/* Quantity + line total */}
      <div className="flex items-center gap-4 shrink-0">
        <QuantityPicker
          value={item.quantity}
          onChange={(qty) => updateQuantity(item.productId, qty)}
          min={1}
          max={99}
        />
        <p className="w-20 text-right text-sm font-semibold text-[--text-primary]">
          {formatPrice(item.price * item.quantity)}
        </p>
        <button
          onClick={() => removeItem(item.productId)}
          aria-label="Remove item"
          className="p-1.5 rounded-lg text-[--text-muted] hover:text-[--error] hover:bg-red-50 transition-colors"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
