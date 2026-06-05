import { Check, X } from "lucide-react";
import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

type StepState = "complete" | "active" | "pending" | "failed";

const STEPS = ["Placed", "Confirmed", "Complete"] as const;

function getStepStates(status: OrderStatus): StepState[] {
  switch (status) {
    case "pending":
      return ["complete", "active", "pending"];
    case "paid":
      return ["complete", "complete", "complete"];
    case "failed":
      return ["complete", "failed", "pending"];
    case "refunded":
      return ["complete", "complete", "complete"];
  }
}

interface OrderStatusStepperProps {
  status: OrderStatus;
}

export function OrderStatusStepper({ status }: OrderStatusStepperProps) {
  const stepStates = getStepStates(status);

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8">
      <p className="mb-6 font-inter text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
        Order progress
      </p>

      <div className="flex items-start">
        {STEPS.map((label, index) => {
          const state = stepStates[index];
          const isLast = index === STEPS.length - 1;

          return (
            <div
              key={label}
              className={cn("flex items-start", !isLast && "flex-1")}
            >
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full border-2 transition-colors",
                    state === "complete" &&
                      "border-[var(--success)] bg-green-50 text-[var(--success)]",
                    state === "active" &&
                      "border-[var(--warning)] bg-yellow-50 text-[var(--warning)]",
                    state === "pending" &&
                      "border-[var(--border)] bg-[var(--bg-muted)] text-[var(--text-muted)]",
                    state === "failed" &&
                      "border-[var(--error)] bg-red-50 text-[var(--error)]"
                  )}
                >
                  {state === "complete" && <Check className="size-5" strokeWidth={2.5} />}
                  {state === "active" && (
                    <span className="size-2.5 rounded-full bg-[var(--warning)]" />
                  )}
                  {state === "pending" && (
                    <span className="size-2.5 rounded-full bg-[var(--text-muted)]" />
                  )}
                  {state === "failed" && <X className="size-5" strokeWidth={2.5} />}
                </div>

                <p
                  className={cn(
                    "mt-3 text-center font-inter text-xs font-medium sm:text-sm",
                    state === "complete" && "text-[var(--text-primary)]",
                    state === "active" && "text-[var(--warning)]",
                    state === "pending" && "text-[var(--text-muted)]",
                    state === "failed" && "text-[var(--error)]"
                  )}
                >
                  {label}
                </p>
              </div>

              {!isLast && (
                <div
                  className={cn(
                    "mx-2 mt-5 h-0.5 flex-1 sm:mx-4",
                    stepStates[index + 1] === "pending" ||
                      stepStates[index] === "failed"
                      ? "bg-[var(--border)]"
                      : "bg-[var(--success)]"
                  )}
                  aria-hidden
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
