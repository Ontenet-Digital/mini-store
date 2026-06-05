"use client";

import Link from "next/link";
import { AlertCircle } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
      <div className="mb-8 flex size-20 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] shadow-card">
        <AlertCircle className="size-9 text-[var(--error)]" strokeWidth={1.5} />
      </div>

      <p className="mb-2 font-inter text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
        Something went wrong
      </p>

      <h1 className="mb-4 font-playfair text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
        We hit a snag
      </h1>

      <p className="mb-10 max-w-md font-inter text-sm leading-relaxed text-[var(--text-secondary)]">
        The server may be unavailable or something unexpected happened. Please
        try again in a moment.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-6 py-3 font-inter text-sm font-semibold text-[var(--accent-text)] transition-all hover:bg-[var(--accent-hover)] active:scale-95"
        >
          Try again
        </button>
        <Link
          href="/products"
          className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-6 py-3 font-inter text-sm font-medium text-[var(--text-primary)] transition-all hover:bg-[var(--bg-muted)] active:scale-95"
        >
          Back to Shop
        </Link>
      </div>
    </div>
  );
}
