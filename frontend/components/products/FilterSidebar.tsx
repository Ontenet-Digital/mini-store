import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FilterSidebarProps {
  categories: Category[];
  selectedCategory: string | null;
  sortBy: string;
  onCategoryChange: (slug: string | null) => void;
  onSortChange: (sort: string) => void;
  productCount: number;
}

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low → High" },
  { value: "price_desc", label: "Price: High → Low" },
];

export default function FilterSidebar({
  categories,
  selectedCategory,
  sortBy,
  onCategoryChange,
  onSortChange,
  productCount,
}: FilterSidebarProps) {
  return (
    <aside className="w-full md:w-56 shrink-0 space-y-6">
      {/* Categories */}
      <div>
        <p className="text-xs font-semibold text-[--text-muted] uppercase tracking-widest mb-3">
          Categories
        </p>
        <div className="space-y-1">
          <button
            onClick={() => onCategoryChange(null)}
            className={cn(
              "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
              selectedCategory === null
                ? "bg-[--accent] text-white font-medium"
                : "text-[--text-secondary] hover:bg-[--bg-muted] hover:text-[--text-primary]"
            )}
          >
            All Products
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.slug)}
              className={cn(
                "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                selectedCategory === cat.slug
                  ? "bg-[--accent] text-white font-medium"
                  : "text-[--text-secondary] hover:bg-[--bg-muted] hover:text-[--text-primary]"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <p className="text-xs font-semibold text-[--text-muted] uppercase tracking-widest mb-3">
          Sort By
        </p>
        <div className="space-y-1">
          {sortOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onSortChange(opt.value)}
              className={cn(
                "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                sortBy === opt.value
                  ? "text-[--text-primary] font-medium bg-[--bg-muted]"
                  : "text-[--text-secondary] hover:bg-[--bg-muted] hover:text-[--text-primary]"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <div className="pt-2 border-t border-[--border]">
        <p className="text-xs text-[--text-muted]">
          {productCount} {productCount === 1 ? "product" : "products"}
        </p>
      </div>
    </aside>
  );
}
