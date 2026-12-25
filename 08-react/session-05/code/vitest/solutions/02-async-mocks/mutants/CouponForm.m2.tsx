// Mutant: the button stays enabled while checking. Don't fix this file: your tests must FAIL with it.
// Checks a coupon with the server. Unit-tested with the API module mocked.
import { useState, type FormEvent } from "react";
import { checkCoupon } from "../../../src/api/client.ts";
import { ApiError } from "../../../src/api/errors.ts";

export function CouponForm({ onApply }: { onApply: (percent: number, code: string) => void }) {
  const [code, setCode] = useState("");
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = code.trim().toUpperCase();
    if (!clean) {
      setMessage({ ok: false, text: "Enter a coupon code." });
      return;
    }
    setChecking(true);
    setMessage(null);
    try {
      const coupon = await checkCoupon(clean);
      setMessage({ ok: true, text: `${coupon.code} applied: ${coupon.percent}% off.` });
      onApply(coupon.percent, coupon.code);
    } catch (error) {
      const notFound = error instanceof ApiError && error.status === 404;
      setMessage({ ok: false, text: notFound ? `“${clean}” isn't a valid coupon.` : "Couldn't check the coupon. Try again." });
    } finally {
      setChecking(false);
    }
  }

  return (
    <form aria-label="Coupon" onSubmit={handleSubmit} className="row">
      <label>Coupon code <input value={code} onChange={(e) => setCode(e.target.value)} /></label>
      <button type="submit" disabled={false}>{checking ? "Checking…" : "Apply"}</button>
      {message && <p role={message.ok ? "status" : "alert"}>{message.text}</p>}
    </form>
  );
}
