export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4 py-20">
      <div className="flex flex-col items-center gap-4 text-center">
        <div
          className="size-10 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--accent)]"
          role="status"
          aria-label="Loading"
        />
        <p className="font-inter text-sm text-[var(--text-secondary)]">
          Loading…
        </p>
      </div>
    </div>
  );
}
