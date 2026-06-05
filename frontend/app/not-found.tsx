import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
      <div className="mb-8 flex size-20 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] shadow-card">
        <Package className="size-9 text-[var(--text-muted)]" strokeWidth={1.5} />
      </div>

      <p className="mb-2 font-inter text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
        404
      </p>

      <h1 className="mb-4 font-playfair text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
        Page not found
      </h1>

      <p className="mb-10 max-w-md font-inter text-sm leading-relaxed text-[var(--text-secondary)]">
        The page you&apos;re looking for doesn&apos;t exist or may have been
        moved. Let&apos;s get you back to the collection.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/products"
          className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-6 py-3 font-inter text-sm font-semibold text-[var(--accent-text)] transition-all hover:bg-[var(--accent-hover)] active:scale-95"
        >
          Browse Shop
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-6 py-3 font-inter text-sm font-medium text-[var(--text-primary)] transition-all hover:bg-[var(--bg-muted)] active:scale-95"
        >
          <ArrowLeft className="size-4" />
          Go Home
        </Link>
      </div>
    </div>
  );
}
