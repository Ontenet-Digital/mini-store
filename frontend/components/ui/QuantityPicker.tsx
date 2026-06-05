"use client";

import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuantityPickerProps {
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

export function QuantityPicker({
  value,
  onChange,
  min = 1,
  max = 99,
  className,
}: QuantityPickerProps) {
  const decrement = () => {
    if (value > min) onChange(value - 1);
  };

  const increment = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)] p-1",
        className
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={decrement}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-muted)] disabled:opacity-40"
      >
        <Minus className="size-3.5" />
      </Button>

      <span className="min-w-[2.5rem] text-center font-inter text-sm font-semibold tabular-nums text-[var(--text-primary)]">
        {value}
      </span>

      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={increment}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-muted)] disabled:opacity-40"
      >
        <Plus className="size-3.5" />
      </Button>
    </div>
  );
}
