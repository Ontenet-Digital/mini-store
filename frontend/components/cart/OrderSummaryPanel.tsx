import { ShieldCheck, CreditCard } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";

interface OrderSummaryPanelProps {
  subtotal: number;
  onCheckout: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export default function OrderSummaryPanel({
  subtotal,
  onCheckout,
  loading,
  disabled,
}: OrderSummaryPanelProps) {
  return (
    <div className="bg-[--bg-muted] rounded-2xl p-6 space-y-4 sticky top-24">
      <h2 className="font-inter text-base font-semibold text-[--text-primary]">
        Order Summary
      </h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-[--text-secondary]">
          <span>Subtotal</span>
          <span className="font-medium text-[--text-primary]">
            {formatPrice(subtotal)}
          </span>
        </div>
        <div className="flex justify-between text-[--text-secondary]">
          <span>Shipping</span>
          <span className="text-green-600 font-medium">Free</span>
        </div>
        <div className="flex justify-between text-[--text-secondary]">
          <span>Tax</span>
          <span>Calculated at checkout</span>
        </div>
        <div className="pt-3 border-t border-[--border] flex justify-between font-semibold text-[--text-primary]">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
      </div>

      <Button
        variant="primary"
        size="lg"
        onClick={onCheckout}
        disabled={disabled || loading}
        className="w-full gap-2"
      >
        <CreditCard size={16} />
        {loading ? "Preparing checkout…" : "Secure Checkout →"}
      </Button>

      <div className="flex items-center justify-center gap-1.5 text-xs text-[--text-muted]">
        <ShieldCheck size={12} className="text-[--stripe-blue]" />
        <span>Secured by Stripe</span>
      </div>
    </div>
  );
}
