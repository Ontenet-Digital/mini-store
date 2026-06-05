import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";
import { Package } from "lucide-react";

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
}

export default function ProductGrid({ products, loading }: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-[--bg-muted] flex items-center justify-center mb-4">
          <Package size={28} className="text-[--text-muted]" />
        </div>
        <h3 className="font-inter text-base font-medium text-[--text-primary] mb-1">
          No products found
        </h3>
        <p className="text-sm text-[--text-muted]">
          Try adjusting your filters.
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-xs text-[--text-muted] uppercase tracking-wide mb-5">
        {products.length} {products.length === 1 ? "product" : "products"}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
