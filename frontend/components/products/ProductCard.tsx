"use client";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useToast } from "@/components/ui/Toast";
import Badge from "@/components/ui/Badge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [adding, setAdding] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const { showToast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    addItem(product, 1);
    showToast(`${product.name} added to cart`, "success");
    setTimeout(() => setAdding(false), 600);
  };

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="bg-white rounded-2xl border border-[--border] shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden hover:-translate-y-0.5">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[--bg-muted]">
          {!imageLoaded && (
            <div className="absolute inset-0 skeleton-shimmer" />
          )}
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className={cn(
              "object-cover transition-transform duration-500 group-hover:scale-105",
              imageLoaded ? "opacity-100" : "opacity-0"
            )}
            onLoad={() => setImageLoaded(true)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {/* Category badge */}
          <div className="absolute top-3 right-3">
            <Badge variant="category">{product.category.name}</Badge>
          </div>
          {/* Out of stock overlay */}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <span className="text-xs font-semibold text-[--text-muted] uppercase tracking-wider">
                Out of Stock
              </span>
            </div>
          )}
          {/* Add to cart hover button */}
          {product.stock > 0 && (
            <div className="absolute bottom-3 inset-x-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
              <button
                onClick={handleAddToCart}
                disabled={adding}
                className="w-full flex items-center justify-center gap-2 bg-[--accent] text-white text-xs font-semibold py-2.5 px-4 rounded-xl hover:bg-[--accent-hover] active:scale-95 transition-all duration-150 shadow-md disabled:opacity-70"
              >
                <ShoppingCart size={13} />
                {adding ? "Added!" : "Add to Cart"}
              </button>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-[--text-muted] uppercase tracking-wide mb-1">
            {product.category.name}
          </p>
          <h3 className="font-inter text-sm font-medium text-[--text-primary] leading-snug line-clamp-2 mb-2">
            {product.name}
          </h3>
          <p className="font-inter text-base font-semibold text-price">
            {formatPrice(product.price)}
          </p>
        </div>
      </div>
    </Link>
  );
}

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ");
}
