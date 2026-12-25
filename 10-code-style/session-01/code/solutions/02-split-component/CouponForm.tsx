// The coupon form. What's typed is this form's own state; whether a code is valid is onApply's decision.
import { useState, type FormEvent } from "react";

interface CouponFormProps {
  applied: string | null;
  onApply: (code: string) => string | null; // the error, or null when applied
}

export function CouponForm({ applied, onApply }: CouponFormProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problem = onApply(input);
    setError(problem);
    if (problem === null) setInput("");
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="coupon">Coupon</label>{" "}
      <input
        id="coupon"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "coupon-error" : undefined}
      />{" "}
      <button type="submit">Apply</button>
      {error && (
        <p id="coupon-error" role="alert">
          {error}
        </p>
      )}
      {applied && <p>Coupon {applied} applied.</p>}
    </form>
  );
}
