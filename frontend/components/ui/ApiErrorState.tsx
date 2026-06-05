import { AlertCircle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ApiErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ApiErrorState({
  title = "Unable to load data",
  message = "We couldn't reach the server. Please check your connection and try again.",
  onRetry,
  className,
}: ApiErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] px-8 py-16 text-center",
        className
      )}
    >
      <div className="mb-6 flex size-16 items-center justify-center rounded-full bg-red-50">
        <AlertCircle className="size-8 text-[var(--error)]" />
      </div>

      <h3 className="mb-2 font-playfair text-2xl font-bold text-[var(--text-primary)]">
        {title}
      </h3>

      <p className="mb-8 max-w-md font-inter text-sm leading-relaxed text-[var(--text-secondary)]">
        {message}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 font-inter text-sm font-semibold text-[var(--accent-text)] transition-all hover:bg-[var(--accent-hover)] active:scale-95"
        >
          <RefreshCw className="size-4" />
          Try again
        </button>
      )}
    </div>
  );
}
