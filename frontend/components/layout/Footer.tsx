import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--bg-base)]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-8 lg:px-16">
        <p className="font-inter text-sm text-[var(--text-muted)]">
          © {year} Mini Store. All rights reserved.
        </p>
        <nav className="flex items-center gap-6">
          <Link
            href="/products"
            className="font-inter text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Shop
          </Link>
          <Link
            href="/orders"
            className="font-inter text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Orders
          </Link>
        </nav>
      </div>
    </footer>
  );
}
