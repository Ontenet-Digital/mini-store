"use client";

import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import type { ProductsParams } from "@/lib/apiClient";
import type { Category } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";

export const PRICE_MIN = 0;
export const PRICE_MAX = 500;

interface FilterSidebarProps {
  categories: Category[];
  selectedCategory: string | null;
  priceRange: [number, number];
  selectedSort: ProductsParams["sort"];
  onCategoryChange: (slug: string | null) => void;
  onPriceChange: (range: [number, number]) => void;
  onSortChange: (sort: ProductsParams["sort"]) => void;
}

const sortOptions: { value: ProductsParams["sort"]; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low–High" },
  { value: "price_desc", label: "Price: High–Low" },
];

function FilterContent({
  categories,
  selectedCategory,
  priceRange,
  selectedSort,
  onCategoryChange,
  onPriceChange,
  onSortChange,
}: FilterSidebarProps) {
  return (
    <div className="space-y-8">
      <section>
        <h3 className="mb-4 font-inter text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
          Categories
        </h3>
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => onCategoryChange(null)}
            className={cn(
              "rounded-xl px-3 py-2.5 text-left font-inter text-sm font-medium transition-colors",
              selectedCategory === null
                ? "bg-[var(--accent)] text-[var(--accent-text)]"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
            )}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onCategoryChange(category.slug)}
              className={cn(
                "rounded-xl px-3 py-2.5 text-left font-inter text-sm font-medium transition-colors",
                selectedCategory === category.slug
                  ? "bg-[var(--accent)] text-[var(--accent-text)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              )}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3 className="mb-4 font-inter text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
          Price Range
        </h3>
        <Slider
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={5}
          value={priceRange}
          onValueChange={(value) => onPriceChange([value[0], value[1]])}
          className="mb-3"
        />
        <p className="font-inter text-sm text-[var(--text-secondary)]">
          {formatPrice(priceRange[0])} – {formatPrice(priceRange[1])}
        </p>
      </section>

      <section>
        <h3 className="mb-4 font-inter text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
          Sort
        </h3>
        <select
          value={selectedSort ?? "newest"}
          onChange={(e) =>
            onSortChange(e.target.value as ProductsParams["sort"])
          }
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3 font-inter text-sm text-[var(--text-primary)] transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </section>
    </div>
  );
}

export function FilterSidebar(props: FilterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <aside className="hidden w-60 shrink-0 md:block">
        <div className="sticky top-24 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6">
          <h2 className="mb-6 font-inter text-sm font-semibold text-[var(--text-primary)]">
            Filters
          </h2>
          <FilterContent {...props} />
        </div>
      </aside>

      <div className="mb-4 md:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] font-inter text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)]">
            <SlidersHorizontal className="mr-2 size-4" />
            Filters
          </SheetTrigger>
          <SheetContent
            side="bottom"
            className="max-h-[85vh] overflow-y-auto rounded-t-2xl border-[var(--border)] bg-[var(--bg-surface)] px-6 pb-8 pt-6"
          >
            <SheetHeader className="mb-6 text-left">
              <SheetTitle className="font-playfair text-xl font-bold text-[var(--text-primary)]">
                Filters
              </SheetTitle>
            </SheetHeader>
            <FilterContent
              {...props}
              onCategoryChange={(slug) => {
                props.onCategoryChange(slug);
              }}
              onPriceChange={(range) => {
                props.onPriceChange(range);
              }}
              onSortChange={(sort) => {
                props.onSortChange(sort);
              }}
            />
            <Button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="mt-8 h-11 w-full rounded-xl bg-[var(--accent)] font-inter text-sm font-semibold text-[var(--accent-text)] hover:bg-[var(--accent-hover)]"
            >
              Apply Filters
            </Button>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
