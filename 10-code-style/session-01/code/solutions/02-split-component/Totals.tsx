// The totals, exactly as given.
import { formatEGP } from "./checkout.ts";

interface TotalsProps {
  subtotal: number;
  discount: number;
  delivery: number | null; // null: no governorate chosen yet
  total: number;
}

function deliveryText(delivery: number | null): string {
  if (delivery === null) return "Choose a governorate";
  return delivery === 0 ? "Free" : formatEGP(delivery);
}

export function Totals({ subtotal, discount, delivery, total }: TotalsProps) {
  return (
    <dl aria-label="Totals">
      <dt>Subtotal</dt>
      <dd>{formatEGP(subtotal)}</dd>
      {discount > 0 && (
        <>
          <dt>Discount</dt>
          <dd>−{formatEGP(discount)}</dd>
        </>
      )}
      <dt>Delivery</dt>
      <dd>{deliveryText(delivery)}</dd>
      <dt>Total</dt>
      <dd>{formatEGP(total)}</dd>
    </dl>
  );
}
