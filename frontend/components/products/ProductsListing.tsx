"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import {
  FilterSidebar,
  PRICE_MAX,
  PRICE_MIN,
} from "@/components/products/FilterSidebar";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ApiErrorState } from "@/components/ui/ApiErrorState";
import { getCategories, getProducts, type ProductsParams } from "@/lib/apiClient";
import { cn } from "@/lib/utils";

export function ProductsListing() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([
    PRICE_MIN,
    PRICE_MAX,
  ]);
  const [sort, setSort] = useState<ProductsParams["sort"]>("newest");

  const {
    data: categories = [],
    isError: categoriesError,
    refetch: refetchCategories,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const queryParams = useMemo<ProductsParams>(() => {
    const params: ProductsParams = { sort };

    if (selectedCategory) {
      params.category = selectedCategory;
    }

    if (priceRange[0] > PRICE_MIN) {
      params.min_price = priceRange[0];
    }

    if (priceRange[1] < PRICE_MAX) {
      params.max_price = priceRange[1];
    }

    return params;
  }, [selectedCategory, priceRange, sort]);

  const {
    data: products = [],
    isLoading,
    isFetching,
    isError: productsError,
    refetch: refetchProducts,
  } = useQuery({
    queryKey: ["products", queryParams],
    queryFn: () => getProducts(queryParams),
  });

  const hasApiError = categoriesError || productsError;

  const productCountLabel =
    products.length === 1 ? "1 product" : `${products.length} products`;

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--accent)] px-4 py-16 sm:px-8 sm:py-20 lg:px-16">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          aria-hidden
        >
          <div className="hero-shimmer absolute -left-1/4 top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-[1200px] text-center">
          <h1 className="font-playfair text-4xl font-bold text-[var(--accent-text)] sm:text-5xl">
            Our Collection
          </h1>
          <p className="mt-4 font-inter text-base text-white/70 sm:text-lg">
            Curated essentials for modern living
          </p>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-8 sm:py-16 lg:px-16">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 md:flex-row md:gap-10">
          <FilterSidebar
            categories={categories}
            selectedCategory={selectedCategory}
            priceRange={priceRange}
            selectedSort={sort}
            onCategoryChange={setSelectedCategory}
            onPriceChange={setPriceRange}
            onSortChange={setSort}
          />

          <div className="min-w-0 flex-1">
            <p className="mb-6 font-inter text-sm text-[var(--text-secondary)]">
              {isLoading
                ? "Loading products…"
                : hasApiError
                  ? "Unable to load products"
                  : productCountLabel}
            </p>

            {hasApiError ? (
              <ApiErrorState
                title="Shop unavailable"
                message="We couldn't load products from the server. Make sure the API is running and try again."
                onRetry={() => {
                  if (categoriesError) void refetchCategories();
                  if (productsError) void refetchProducts();
                }}
              />
            ) : (
              <div
                className={cn(
                  "transition-opacity duration-100",
                  isFetching && !isLoading && "opacity-50"
                )}
              >
                <ProductGrid products={products} loading={isLoading} />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
