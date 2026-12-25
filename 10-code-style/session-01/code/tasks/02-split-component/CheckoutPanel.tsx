// One component that does everything: the cart lines, the coupon form, the delivery choice and the totals.
// It works (the tests pass), but it's too long to review, and none of its parts can be reused or tested alone.
import { useState, type FormEvent } from "react";
import {
  COUPONS,
  GOVERNORATES,
  MAX_QTY,
  deliveryFee,
  formatEGP,
  type CartLine,
  type Governorate,
} from "./checkout.ts";

export function CheckoutPanel({ initialLines }: { initialLines: readonly CartLine[] }) {
  const [lines, setLines] = useState<CartLine[]>([...initialLines]);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [governorate, setGovernorate] = useState<Governorate | "">("");

  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const discount = coupon ? Math.round(subtotal * (COUPONS[coupon] ?? 0)) : 0;
  const delivery = deliveryFee(governorate, subtotal - discount);
  const total = subtotal - discount + (delivery ?? 0);

  function changeQty(id: string, qty: number) {
    if (qty <= 0) {
      setLines((current) => current.filter((line) => line.id !== id));
      return;
    }
    setLines((current) =>
      current.map((line) => (line.id === id ? { ...line, qty: Math.min(MAX_QTY, qty) } : line)),
    );
  }

  function applyCoupon(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (code === "") {
      setCouponError("Enter a coupon code");
      return;
    }
    if (!(code in COUPONS)) {
      setCouponError(`"${code}" isn't a valid coupon`);
      return;
    }
    setCoupon(code);
    setCouponError(null);
    setCouponInput("");
  }

  if (lines.length === 0) {
    return (
      <section aria-labelledby="checkout-title">
        <h2 id="checkout-title">Checkout</h2>
        <p>Your cart is empty.</p>
      </section>
    );
  }

  return (
    <section aria-labelledby="checkout-title">
      <h2 id="checkout-title">Checkout</h2>
      <ul aria-label="Cart">
        {lines.map((line) => (
          <li key={line.id}>
            <span>{line.name}</span>{" "}
            <button
              type="button"
              aria-label={`One fewer ${line.name}`}
              onClick={() => changeQty(line.id, line.qty - 1)}
            >
              −
            </button>{" "}
            <output aria-label={`Quantity of ${line.name}`}>{line.qty}</output>{" "}
            <button
              type="button"
              aria-label={`One more ${line.name}`}
              disabled={line.qty >= MAX_QTY}
              onClick={() => changeQty(line.id, line.qty + 1)}
            >
              +
            </button>{" "}
            <span>{formatEGP(line.price * line.qty)}</span>{" "}
            <button type="button" onClick={() => changeQty(line.id, 0)}>
              Remove {line.name}
            </button>
          </li>
        ))}
      </ul>
      <form onSubmit={applyCoupon} noValidate>
        <label htmlFor="coupon">Coupon</label>{" "}
        <input
          id="coupon"
          value={couponInput}
          onChange={(e) => setCouponInput(e.target.value)}
          aria-invalid={couponError ? true : undefined}
          aria-describedby={couponError ? "coupon-error" : undefined}
        />{" "}
        <button type="submit">Apply</button>
        {couponError && (
          <p id="coupon-error" role="alert">
            {couponError}
          </p>
        )}
        {coupon && <p>Coupon {coupon} applied.</p>}
      </form>
      <label htmlFor="governorate">Deliver to</label>{" "}
      <select
        id="governorate"
        value={governorate}
        onChange={(e) => setGovernorate(e.target.value as Governorate | "")}
      >
        <option value="">Choose a governorate</option>
        {GOVERNORATES.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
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
        <dd>
          {delivery === null
            ? "Choose a governorate"
            : delivery === 0
              ? "Free"
              : formatEGP(delivery)}
        </dd>
        <dt>Total</dt>
        <dd>{formatEGP(total)}</dd>
      </dl>
    </section>
  );
}
