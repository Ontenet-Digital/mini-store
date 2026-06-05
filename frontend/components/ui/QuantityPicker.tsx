"use client";
import { Minus, Plus } from "lucide-react";

interface QuantityPickerProps {
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
}

export default function QuantityPicker({
  value,
  onChange,
  min = 1,
  max = 99,
}: QuantityPickerProps) {
  return (
    <div className="inline-flex items-center gap-0 border border-[--border] rounded-xl overflow-hidden bg-white">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="w-10 h-10 flex items-center justify-center text-[--text-secondary] hover:bg-[--bg-muted] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        <Minus size={14} />
      </button>
      <span className="w-10 h-10 flex items-center justify-center text-sm font-semibold text-[--text-primary] select-none">
        {value}
      </span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="w-10 h-10 flex items-center justify-center text-[--text-secondary] hover:bg-[--bg-muted] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
