// The order summary on the admin page: the lines (which can be hidden), then the totals.
import { useState } from "react";
import {
  deliveryFee,
  discountFor,
  formatEGP,
  subtotalOf,
  type CouponCode,
  type OrderLine,
} from "./pricing.ts";

interface OrderSummaryProps {
  lines: readonly OrderLine[];
  coupon?: CouponCode;
  governorate: string;
}

export function OrderSummary({ lines, coupon, governorate }: OrderSummaryProps) {
  const [showItems, setShowItems] = useState(true);

  const subtotal = subtotalOf(lines);
  const discount = discountFor(coupon, subtotal);
  const delivery = deliveryFee(governorate, subtotal - discount);
  const total = subtotal - discount + delivery;

  return (
    <div>
      <h2>Order summary</h2>
      <button
        type="button"
        aria-expanded={showItems}
        onClick={() => setShowItems((shown) => !shown)}
      >
        {showItems ? "Hide items" : "Show items"}
      </button>
      {showItems && (
        <ul>
          {lines.map((line) => (
            <li key={line.id}>
              {line.name} × {line.qty}: {formatEGP(line.price * line.qty)}
            </li>
          ))}
        </ul>
      )}
      <dl>
        <dt>Subtotal</dt>
        <dd>{formatEGP(subtotal)}</dd>
        {discount > 0 && (
          <>
            <dt>Discount</dt>
            <dd>−{formatEGP(discount)}</dd>
          </>
        )}
        <dt>Delivery</dt>
        <dd>{delivery === 0 ? "Free" : formatEGP(delivery)}</dd>
        <dt>Total</dt>
        <dd>{formatEGP(total)}</dd>
      </dl>
    </div>
  );
}
