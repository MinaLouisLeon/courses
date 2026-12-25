// The checkout panel: puts the hook and the pieces together. Each piece can now be read, reused and tested alone.
import { CartLines } from "./CartLines.tsx";
import { GOVERNORATES, type CartLine, type Governorate } from "./checkout.ts";
import { CouponForm } from "./CouponForm.tsx";
import { Totals } from "./Totals.tsx";
import { useCheckout } from "./useCheckout.ts";

export function CheckoutPanel({ initialLines }: { initialLines: readonly CartLine[] }) {
  const checkout = useCheckout(initialLines);

  return (
    <section aria-labelledby="checkout-title">
      <h2 id="checkout-title">Checkout</h2>
      {checkout.lines.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <CartLines lines={checkout.lines} onChangeQty={checkout.changeQty} />
          <CouponForm applied={checkout.coupon} onApply={checkout.applyCoupon} />
          <label htmlFor="governorate">Deliver to</label>{" "}
          <select
            id="governorate"
            value={checkout.governorate}
            onChange={(e) => checkout.setGovernorate(e.target.value as Governorate | "")}
          >
            <option value="">Choose a governorate</option>
            {GOVERNORATES.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <Totals {...checkout.totals} />
        </>
      )}
    </section>
  );
}
