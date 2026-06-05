export function OrderDetailSkeleton() {
  return (
    <div className="px-4 py-12 sm:px-8 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 h-5 w-36 animate-pulse rounded-lg bg-[var(--bg-muted)]" />

        <header className="mb-10 space-y-4 sm:mb-12">
          <div className="h-4 w-28 animate-pulse rounded bg-[var(--bg-muted)]" />
          <div className="h-12 w-64 animate-pulse rounded-lg bg-[var(--bg-muted)]" />
          <div className="h-4 w-80 animate-pulse rounded bg-[var(--bg-muted)]" />
        </header>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-8">
            <div className="mb-6 h-6 w-40 animate-pulse rounded bg-[var(--bg-muted)]" />
            <div className="space-y-6">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="flex gap-4">
                  <div className="size-[72px] animate-pulse rounded-xl bg-[var(--bg-muted)]" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-48 animate-pulse rounded bg-[var(--bg-muted)]" />
                    <div className="h-3 w-32 animate-pulse rounded bg-[var(--bg-muted)]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="h-32 animate-pulse rounded-2xl bg-[var(--bg-muted)]" />
            <div className="h-48 animate-pulse rounded-2xl bg-[var(--bg-muted)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
