import type { Metadata } from "next";
import { Suspense } from "react";
import { SuccessPageClient } from "./SuccessPageClient";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Thank you for your purchase.",
};

interface SuccessPageProps {
  searchParams: { session_id?: string };
}

function SuccessContent({ sessionId }: { sessionId: string | null }) {
  return <SuccessPageClient sessionId={sessionId} />;
}

export default function SuccessPage({ searchParams }: SuccessPageProps) {
  const sessionId = searchParams.session_id ?? null;

  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center">
          <div
            className="size-10 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--success)]"
            role="status"
            aria-label="Loading"
          />
        </div>
      }
    >
      <SuccessContent sessionId={sessionId} />
    </Suspense>
  );
}
