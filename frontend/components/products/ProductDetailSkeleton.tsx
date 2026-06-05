export function ProductDetailSkeleton() {
  return (
    <div className="px-4 py-8 sm:px-8 sm:py-12 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 h-5 w-32 animate-pulse rounded-lg bg-[var(--bg-muted)]" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[55%_1fr] lg:gap-16">
          <div className="aspect-[4/3] animate-pulse rounded-2xl bg-[var(--bg-muted)] lg:min-h-[480px]" />

          <div className="flex flex-col justify-center space-y-4">
            <div className="h-6 w-24 animate-pulse rounded-full bg-[var(--bg-muted)]" />
            <div className="h-10 w-3/4 animate-pulse rounded-lg bg-[var(--bg-muted)]" />
            <div className="h-8 w-32 animate-pulse rounded-lg bg-[var(--bg-muted)]" />
            <div className="space-y-2 pt-4">
              <div className="h-4 w-full animate-pulse rounded bg-[var(--bg-muted)]" />
              <div className="h-4 w-full animate-pulse rounded bg-[var(--bg-muted)]" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-[var(--bg-muted)]" />
            </div>
            <div className="mt-6 flex gap-4">
              <div className="h-10 w-32 animate-pulse rounded-full bg-[var(--bg-muted)]" />
              <div className="h-12 flex-1 animate-pulse rounded-xl bg-[var(--bg-muted)]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
