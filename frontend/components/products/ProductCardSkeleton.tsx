export default function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-[--border] overflow-hidden">
      <div className="aspect-[4/3] skeleton-shimmer" />
      <div className="p-4 space-y-2">
        <div className="h-3 w-16 skeleton-shimmer rounded-md" />
        <div className="h-4 w-4/5 skeleton-shimmer rounded-md" />
        <div className="h-4 w-3/5 skeleton-shimmer rounded-md" />
        <div className="h-5 w-20 skeleton-shimmer rounded-md mt-1" />
      </div>
    </div>
  );
}
