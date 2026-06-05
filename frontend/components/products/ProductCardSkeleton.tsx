import { Skeleton } from "@/components/ui/skeleton";

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] shadow-card">
      <Skeleton className="aspect-[4/3] w-full rounded-none bg-[var(--bg-muted)]" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-4 w-3/4 bg-[var(--bg-muted)]" />
        <Skeleton className="h-6 w-1/3 bg-[var(--bg-muted)]" />
      </div>
    </div>
  );
}
