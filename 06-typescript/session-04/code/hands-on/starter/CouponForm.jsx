import { useState } from "react";
import { COUPONS } from "./products.js";

export function CouponForm({ onApply }) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("idle");

  function handleSubmit(event) {
    event.preventDefault();
    const percent = COUPONS[code.trim().toUpperCase()];
    if (percent) {
      onApply(percent);
      setStatus("success");
    } else {
      setStatus("invalid");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="coupon">Coupon code</label>{" "}
      <input id="coupon" value={code} onChange={(e) => setCode(e.target.value)} />{" "}
      <button type="submit">Apply</button>
      <p role="status">
        {status === "sucess" ? `Coupon applied: ${COUPONS[code.trim().toUpperCase()]}% off.` : status === "invalid" ? "That code isn't valid." : ""}
      </p>
    </form>
  );
}
