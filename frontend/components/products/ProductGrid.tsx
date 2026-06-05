import { Package } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductCardSkeleton } from "@/components/products/ProductCardSkeleton";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  className?: string;
}

export function ProductGrid({ products, loading, className }: ProductGridProps) {
  if (loading) {
    return (
      <div
        className={cn(
          "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
          className
        )}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--bg-surface)] px-8 py-20 text-center">
        <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-[var(--bg-muted)]">
          <Package className="size-7 text-[var(--text-muted)]" />
        </div>
        <h3 className="font-inter text-lg font-semibold text-[var(--text-primary)]">
          No products found
        </h3>
        <p className="mt-2 max-w-sm font-inter text-sm text-[var(--text-secondary)]">
          Try adjusting your filters or browse our full collection.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] px-6 py-3 font-inter text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)] active:scale-95"
        >
          View all products
        </Link>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
