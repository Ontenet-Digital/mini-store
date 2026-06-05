"use client";
import { useState, useEffect, useMemo } from "react";
import { getProducts, getCategories } from "@/lib/apiClient";
import type { Product, Category } from "@/lib/types";
import ProductGrid from "@/components/products/ProductGrid";
import FilterSidebar from "@/components/products/FilterSidebar";
import { SlidersHorizontal } from "lucide-react";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("newest");
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    Promise.all([getProducts(), getCategories()])
      .then(([productsRes, categoriesRes]) => {
        setProducts(productsRes.data?.data ?? []);
        setCategories(categoriesRes.data?.data ?? []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (selectedCategory) {
      result = result.filter((p) => p.category.slug === selectedCategory);
    }
    if (sortBy === "price_asc") {
      result.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else if (sortBy === "price_desc") {
      result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    }
    return result;
  }, [products, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <div className="relative bg-[--accent] overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #ffffff 0%, transparent 50%), radial-gradient(circle at 80% 20%, #ffffff 0%, transparent 40%)",
          }}
        />
        <div className="max-w-content mx-auto px-4 sm:px-8 lg:px-16 py-16 sm:py-24 relative">
          <p className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-3">
            Our Collection
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Crafted with
            <br />
            intention.
          </h1>
          <p className="mt-4 text-sm text-white/60 max-w-sm leading-relaxed">
            Discover a curated selection of premium products — built with care,
            priced with honesty.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-content mx-auto px-4 sm:px-8 lg:px-16 py-10">
        {/* Mobile filter button */}
        <div className="md:hidden mb-5">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 text-sm font-medium text-[--text-secondary] border border-[--border] rounded-xl px-4 py-2.5 hover:bg-[--bg-muted] transition-colors"
          >
            <SlidersHorizontal size={15} />
            Filters {selectedCategory ? "· 1" : ""}
          </button>
        </div>

        {/* Mobile Filter drawer */}
        {filterOpen && (
          <div className="md:hidden mb-6 bg-white rounded-2xl border border-[--border] p-5 animate-slide-up">
            <FilterSidebar
              categories={categories}
              selectedCategory={selectedCategory}
              sortBy={sortBy}
              onCategoryChange={(slug) => {
                setSelectedCategory(slug);
                setFilterOpen(false);
              }}
              onSortChange={setSortBy}
              productCount={filteredProducts.length}
            />
          </div>
        )}

        <div className="flex gap-10">
          {/* Desktop Sidebar */}
          <div className="hidden md:block">
            <FilterSidebar
              categories={categories}
              selectedCategory={selectedCategory}
              sortBy={sortBy}
              onCategoryChange={setSelectedCategory}
              onSortChange={setSortBy}
              productCount={filteredProducts.length}
            />
          </div>

          {/* Grid */}
          <div className="flex-1 min-w-0">
            <ProductGrid products={filteredProducts} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}
