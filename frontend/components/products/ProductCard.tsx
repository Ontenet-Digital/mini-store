"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast.success("Added to cart", {
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleCardClick = () => {
    router.push(`/products/${product.slug}`);
  };

  return (
    <article
      role="link"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleCardClick();
        }
      }}
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] shadow-card",
        "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-muted)]">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 inline-flex items-center rounded-full bg-[var(--badge-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--badge-text)]">
          {product.category.name}
        </span>
      </div>

      <div className="relative p-5 pb-16 sm:pb-5 sm:group-hover:pb-16">
        <Link
          href={`/products/${product.slug}`}
          onClick={(e) => e.stopPropagation()}
          className="font-inter text-base font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--text-secondary)]"
        >
          {product.name}
        </Link>
        <p className="mt-1 font-inter text-xl font-semibold text-price">
          {formatPrice(product.price)}
        </p>

        <div className="absolute inset-x-5 bottom-5 translate-y-0 opacity-100 transition-all duration-300 sm:translate-y-full sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <Button
            type="button"
            onClick={handleAddToCart}
            className="h-10 w-full rounded-xl bg-[var(--accent)] font-inter text-sm font-semibold text-[var(--accent-text)] hover:bg-[var(--accent-hover)] active:scale-95"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </article>
  );
}
