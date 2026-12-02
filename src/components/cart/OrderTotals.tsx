import { SHIPPING_RULES } from "@/lib/constants";
import { formatINR } from "@/lib/utils";

export default function OrderTotals({ subtotal, shipping, total }: { subtotal: number; shipping: number; total: number }) {
  return (
    <dl className="space-y-3 text-sm">
      <div className="flex justify-between gap-4"><dt>Subtotal</dt><dd className="font-medium">{formatINR(subtotal)}</dd></div>
      <div className="flex justify-between gap-4">
        <dt>Shipping estimate <span className="block text-xs text-muted">Placeholder — free above {formatINR(SHIPPING_RULES.freeAbove)}</span></dt>
        <dd className="font-medium">{shipping === 0 ? "Free" : formatINR(shipping)}</dd>
      </div>
      <div className="flex justify-between gap-4 border-t border-midnight/15 pt-4 text-base">
        <dt className="font-semibold">Estimated Total</dt><dd className="text-xl font-semibold">{formatINR(total)}</dd>
      </div>
    </dl>
  );
}
