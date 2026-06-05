"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuantityPicker } from "@/components/ui/QuantityPicker";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success("Added to cart", {
      description: `${quantity}× ${product.name} added to your cart.`,
    });
  };

  return (
    <>
      <div className="px-4 py-8 sm:px-8 sm:py-12 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-[1200px]">
          <Link
            href="/products"
            className="mb-8 inline-flex items-center gap-2 font-inter text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="size-4" />
            Back to Shop
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[55%_1fr] lg:gap-16">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-muted)] lg:aspect-auto lg:min-h-[480px]">
              <Image
                src={product.image_url}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col justify-center pb-24 lg:pb-0">
              <span className="mb-4 inline-flex w-fit items-center rounded-full bg-[var(--badge-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--badge-text)]">
                {product.category.name}
              </span>

              <h1 className="font-playfair text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                {product.name}
              </h1>

              <p className="mt-4 font-inter text-3xl font-semibold text-price sm:text-4xl">
                {formatPrice(product.price)}
              </p>

              <p className="mt-8 font-inter text-sm leading-relaxed text-[var(--text-secondary)]">
                {product.description}
              </p>

              <div className="mt-10 flex items-center gap-4">
                <QuantityPicker
                  value={quantity}
                  onChange={setQuantity}
                  max={Math.min(product.stock, 99)}
                />
                <Button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={product.stock <= 0}
                  className="hidden h-12 flex-1 rounded-xl bg-[var(--accent)] font-inter text-sm font-semibold text-[var(--accent-text)] hover:bg-[var(--accent-hover)] active:scale-95 disabled:opacity-50 sm:inline-flex"
                >
                  <ShoppingCart className="mr-2 size-4" />
                  Add to Cart
                </Button>
              </div>

              {product.stock <= 0 && (
                <p className="mt-4 font-inter text-sm text-[var(--error)]">
                  Currently out of stock
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--bg-surface)]/95 p-4 backdrop-blur-md sm:hidden">
        <div className="mx-auto flex max-w-[1200px] items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="truncate font-inter text-sm font-medium text-[var(--text-primary)]">
              {product.name}
            </p>
            <p className="font-inter text-lg font-semibold text-price">
              {formatPrice(product.price)}
            </p>
          </div>
          <Button
            type="button"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="h-11 shrink-0 rounded-xl bg-[var(--accent)] px-6 font-inter text-sm font-semibold text-[var(--accent-text)] hover:bg-[var(--accent-hover)] active:scale-95 disabled:opacity-50"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </>
  );
}
