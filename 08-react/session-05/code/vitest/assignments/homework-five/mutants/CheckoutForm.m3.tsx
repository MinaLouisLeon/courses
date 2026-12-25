// Mutant: the server's message is replaced by a generic one. Don't fix this file: your tests must FAIL with it.
// The checkout form (homework five writes its tests).
import { useState, type FormEvent } from "react";
import { placeOrder } from "../../../src/api/client.ts";
import { ApiError } from "../../../src/api/errors.ts";
import { isEgyptianMobile } from "../../../src/lib/cart.ts";

interface Props {
  items: { id: string; qty: number }[];
  onPlaced: (orderId: string) => void;
}

export function CheckoutForm({ items, onPlaced }: Props) {
  const [values, setValues] = useState({ name: "", phone: "", city: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof values, string>>>({});
  const [placing, setPlacing] = useState(false);
  const [serverError, setServerError] = useState("");
  const [orderId, setOrderId] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found: typeof errors = {};
    if (!values.name.trim()) found.name = "Enter your name";
    if (!isEgyptianMobile(values.phone)) found.phone = "Enter an Egyptian mobile number";
    if (!values.city) found.city = "Choose a city";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setPlacing(true);
    setServerError("");
    try {
      const { orderId } = await placeOrder({ name: values.name.trim(), phone: values.phone.replace(/\s/g, ""), city: values.city, items });
      setOrderId(orderId);
      onPlaced(orderId);
    } catch (error) {
      setServerError(error instanceof TypeError ? error.message : "Something went wrong. Try again.");
    } finally {
      setPlacing(false);
    }
  }

  if (orderId) return <p role="status">Order {orderId} placed. We'll call you to confirm.</p>;

  const set = (name: keyof typeof values) => (e: { target: { value: string } }) => setValues({ ...values, [name]: e.target.value });
  return (
    <form aria-label="Checkout" noValidate onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="co-name">Full name</label>
        <input id="co-name" value={values.name} onChange={set("name")} aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "co-name-error" : undefined} />
        {errors.name && <p id="co-name-error" className="field-error">{errors.name}</p>}
      </div>
      <div className="field">
        <label htmlFor="co-phone">Mobile number</label>
        <input id="co-phone" type="tel" value={values.phone} onChange={set("phone")} aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? "co-phone-error" : undefined} />
        {errors.phone && <p id="co-phone-error" className="field-error">{errors.phone}</p>}
      </div>
      <div className="field">
        <label htmlFor="co-city">City</label>
        <select id="co-city" value={values.city} onChange={set("city")} aria-invalid={errors.city ? true : undefined}>
          <option value="">Choose a city</option>
          <option>Cairo</option><option>Alexandria</option><option>Giza</option>
        </select>
        {errors.city && <p className="field-error">{errors.city}</p>}
      </div>
      {serverError && <p role="alert">{serverError}</p>}
      <button type="submit" className="primary" disabled={placing || items.length === 0}>{placing ? "Placing order…" : "Place order"}</button>
    </form>
  );
}
