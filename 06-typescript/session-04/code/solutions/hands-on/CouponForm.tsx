import { useState } from "react";
import type { FormEvent } from "react";
import { COUPONS, isCouponCode } from "./products.ts";

type CouponFormProps = { onApply: (percent: number) => void };
type Status = { kind: "idle" } | { kind: "success"; percent: number } | { kind: "invalid" };

// Bug 5: status === "sucess" was never true. With a union type, the typo is a compile error.
export function CouponForm({ onApply }: CouponFormProps) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalised = code.trim().toUpperCase();
    if (isCouponCode(normalised)) {
      onApply(COUPONS[normalised]);
      setStatus({ kind: "success", percent: COUPONS[normalised] });
    } else {
      setStatus({ kind: "invalid" });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="coupon">Coupon code</label>{" "}
      <input id="coupon" value={code} onChange={(e) => setCode(e.target.value)} />{" "}
      <button type="submit">Apply</button>
      <p role="status">
        {status.kind === "success" ? `Coupon applied: ${status.percent}% off.` : status.kind === "invalid" ? "That code isn't valid." : ""}
      </p>
    </form>
  );
}
