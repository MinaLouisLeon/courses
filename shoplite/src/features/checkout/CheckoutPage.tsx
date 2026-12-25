// Checkout: a controlled form, the live order summary, and the place-order mutation.
// This route is lazy (router.tsx): its code downloads only when someone goes to checkout.
import { useRef, useState, type ChangeEvent, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Link, useNavigate } from "react-router";
import { toProblem, useGetProductsQuery, useLazyGetCouponQuery, usePlaceOrderMutation } from "../../app/api.ts";
import { useAppDispatch, useAppSelector } from "../../app/hooks.ts";
import { Breadcrumb } from "../../components/Breadcrumb.tsx";
import { ErrorAlert, Loading } from "../../components/Status.tsx";
import { checkoutSummary, describeCoupon, normalizeCode } from "../../lib/checkout.ts";
import { deliveryDays, GOVERNORATES, isGovernorate } from "../../lib/delivery.ts";
import { formatEGP } from "../../lib/money.ts";
import type { Coupon } from "../../lib/types.ts";
import { cartCleared, selectCartRows, selectLines } from "../cart/cartSlice.ts";
import { emptyForm, FIELD_ORDER, toOrderRequest, validateCheckout, type CheckoutErrors, type CheckoutForm } from "./validation.ts";

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="form-label">{label}</label>
      {children}
      {hint && !error && <div id={`${id}-hint`} className="form-text">{hint}</div>}
      {error && <div id={`${id}-error`} className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}

/** "WELCOME10 applied: 10% off." and, below the coupon's minimum, how much more to spend (coupons.md, UC-1 4a). */
function couponHint(coupon: Coupon, subtotal: number): string {
  const text = `${coupon.code} applied: ${describeCoupon(coupon)}.`;
  return subtotal < coupon.minSubtotal ? `${text} Add ${formatEGP(coupon.minSubtotal - subtotal)} more to use it.` : text;
}

export function CheckoutPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { data: products = [], isLoading } = useGetProductsQuery();
  const lines = useAppSelector(selectLines);
  const rows = useAppSelector((state) => selectCartRows(state, products));
  const [placeOrder, { isLoading: placing, error: placeError, reset }] = usePlaceOrderMutation();
  const [form, setForm] = useState<CheckoutForm>(emptyForm);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  // The coupon the API confirmed (capstone, coupons.md): the summary uses it; typing a new code forgets it
  const [applied, setApplied] = useState<Coupon | null>(null);
  const [lookUpCoupon, { isFetching: checkingCoupon }] = useLazyGetCouponQuery();
  const formRef = useRef<HTMLFormElement>(null);

  const subtotal = rows.reduce((sum, row) => sum + row.total, 0);
  const summary = checkoutSummary({ subtotal, governorate: isGovernorate(form.governorate) ? form.governorate : null, coupon: applied });

  // After a failed submit, move focus to the first field with a problem (milestone 3's UX audit fix).
  // flushSync renders the messages first, so the field's aria-describedby already points at its message.
  // (Not an effect on [errors]: errors also change while the customer types, and focus would jump away.)
  function showErrors(found: CheckoutErrors) {
    flushSync(() => setErrors(found));
    const first = FIELD_ORDER.find((name) => found[name]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  const change = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const name = e.target.name as keyof CheckoutForm;
    const value = e.target instanceof HTMLInputElement && e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [name]: value }));
    if (name === "coupon") setApplied(null);
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined })); // clear as they fix it
    if (placeError) reset();
  };

  async function applyCoupon() {
    const code = normalizeCode(form.coupon);
    if (code === "") return;
    try {
      setApplied(await lookUpCoupon(code).unwrap());
      setErrors((current) => ({ ...current, coupon: undefined }));
    } catch (error) {
      setApplied(null);
      setErrors((current) => ({ ...current, coupon: toProblem(error as Parameters<typeof toProblem>[0]).message }));
    }
  }

  // Enter in the coupon field applies the coupon, instead of placing the order
  const applyOnEnter = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    void applyCoupon();
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateCheckout(form, summary.cashOnDelivery, applied);
    showErrors(found);
    if (Object.keys(found).length > 0) return;
    try {
      const order = await placeOrder(toOrderRequest(form, lines)).unwrap();
      dispatch(cartCleared());
      navigate(`/orders/${order.id}`, { replace: true }); // Back shouldn't return to a checkout that's done
    } catch (error) {
      const { fields } = toProblem(error as Parameters<typeof toProblem>[0]);
      if (fields.coupon) setApplied(null); // used up or switched off since it was applied
      if (Object.keys(fields).length > 0) showErrors(fields as CheckoutErrors);
    }
  }

  if (isLoading) return <Loading />;
  if (rows.length === 0)
    return (
      <>
        <title>Checkout · ShopLite</title>
        <h1>Checkout</h1>
        <p>Your cart is empty. <Link to="/products">Browse products</Link></p>
      </>
    );

  type TextField = Exclude<keyof CheckoutForm, "terms">;
  const invalid = (name: TextField) => ({
    name,
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    value: form[name],
    onChange: change,
  });
  const cls = (name: keyof CheckoutForm, base = "form-control") => `${base}${errors[name] ? " is-invalid" : ""}`;
  const problem = placeError ? toProblem(placeError) : null;
  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <>
      <title>Checkout · ShopLite</title>
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
      <h1>Checkout</h1>
      <div className="row g-4 flex-lg-row-reverse">
        <aside className="col-lg-5" aria-labelledby="summary-title">
          <div className="card order-summary sticky-lg-top">
            <div className="card-body">
              <h2 id="summary-title" className="h5">Order summary</h2>
              <ul className="list-unstyled small">
                {rows.map((row) => (
                  <li key={row.id} className="d-flex justify-content-between gap-2">
                    <span>{row.qty} × {row.product.name}</span>
                    <span>{formatEGP(row.total)}</span>
                  </li>
                ))}
              </ul>
              <dl className="row mb-0" aria-live="polite">
                <dt className="col-7 fw-normal">Subtotal</dt>
                <dd className="col-5 text-end">{formatEGP(summary.subtotal)}</dd>
                {summary.discount > 0 && (
                  <>
                    <dt className="col-7 fw-normal">Discount</dt>
                    <dd className="col-5 text-end">−{formatEGP(summary.discount)}</dd>
                  </>
                )}
                <dt className="col-7 fw-normal">Delivery</dt>
                <dd className="col-5 text-end">
                  {isGovernorate(form.governorate) ? (summary.delivery === 0 ? "Free" : formatEGP(summary.delivery)) : "Choose a governorate"}
                </dd>
                <dt className="col-7">Total</dt>
                <dd className="col-5 text-end fw-bold" data-testid="total">{formatEGP(summary.total)}</dd>
              </dl>
              {isGovernorate(form.governorate) && <p className="small text-body-secondary mt-2 mb-0">Arrives in {deliveryDays(form.governorate)} days.</p>}
            </div>
          </div>
        </aside>

        <div className="col-lg-7">
          <div aria-live="assertive">
            {errorCount > 0 && <div className="alert alert-danger">Please fix {errorCount === 1 ? "1 problem" : `${errorCount} problems`} below.</div>}
            {problem && errorCount === 0 && <ErrorAlert>{problem.message}</ErrorAlert>}
          </div>
          <form ref={formRef} noValidate onSubmit={submit} aria-label="Delivery and payment">
            <fieldset className="mb-4">
              <legend className="h5">Contact</legend>
              <div className="row g-3">
                <div className="col-12">
                  <Field id="fullName" label="Full name" error={errors.fullName}>
                    <input {...invalid("fullName")} className={cls("fullName")} autoComplete="name" />
                  </Field>
                </div>
                <div className="col-sm-6">
                  <Field id="mobile" label="Mobile number" error={errors.mobile} hint="For example 010 1234 5678 or +20 10 1234 5678.">
                    <input {...invalid("mobile")} aria-describedby={errors.mobile ? "mobile-error" : "mobile-hint"} className={cls("mobile")} type="tel" autoComplete="tel" inputMode="tel" />
                  </Field>
                </div>
                <div className="col-sm-6">
                  <Field id="email" label="Email (optional)" error={errors.email}>
                    <input {...invalid("email")} className={cls("email")} type="email" autoComplete="email" />
                  </Field>
                </div>
              </div>
            </fieldset>
            <fieldset className="mb-4">
              <legend className="h5">Delivery address</legend>
              <div className="row g-3">
                <div className="col-sm-6">
                  <Field id="governorate" label="Governorate" error={errors.governorate}>
                    <select {...invalid("governorate")} className={cls("governorate", "form-select")} autoComplete="address-level1">
                      <option value="">Choose…</option>
                      {GOVERNORATES.map((g) => (
                        <option key={g}>{g}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <div className="col-sm-6">
                  <Field id="city" label="City or area" error={errors.city}>
                    <input {...invalid("city")} className={cls("city")} autoComplete="address-level2" />
                  </Field>
                </div>
                <div className="col-12">
                  <Field id="street" label="Street and building" error={errors.street}>
                    <input {...invalid("street")} className={cls("street")} autoComplete="street-address" />
                  </Field>
                </div>
              </div>
            </fieldset>
            <fieldset className="mb-4" aria-describedby={errors.payment ? "payment-error" : undefined}>
              <legend className="h5">Payment method</legend>
              {(["cod", "card"] as const).map((method) => (
                <div className="form-check" key={method}>
                  <input
                    className={`form-check-input${errors.payment ? " is-invalid" : ""}`}
                    type="radio"
                    name="payment"
                    id={`payment-${method}`}
                    value={method}
                    checked={form.payment === method}
                    onChange={change}
                    disabled={method === "cod" && !summary.cashOnDelivery}
                  />
                  <label className="form-check-label" htmlFor={`payment-${method}`}>
                    {method === "card" ? "Card or mobile wallet (you'll pay on a secure page)" : "Cash on delivery (orders up to 5,000 EGP)"}
                  </label>
                </div>
              ))}
              {errors.payment && <div id="payment-error" className="invalid-feedback d-block">{errors.payment}</div>}
            </fieldset>
            <div className="mb-4 col-sm-6">
              <Field id="coupon" label="Coupon (optional)" error={errors.coupon} hint={applied ? couponHint(applied, subtotal) : undefined}>
                <div className="input-group has-validation">
                  <input
                    {...invalid("coupon")}
                    aria-describedby={errors.coupon ? "coupon-error" : applied ? "coupon-hint" : undefined}
                    className={cls("coupon")}
                    autoComplete="off"
                    onKeyDown={applyOnEnter}
                  />
                  <button type="button" className="btn btn-outline-secondary" onClick={() => void applyCoupon()} disabled={checkingCoupon || form.coupon.trim() === ""}>
                    {checkingCoupon ? "Checking…" : "Apply"}
                  </button>
                </div>
              </Field>
            </div>
            <div className="form-check mb-4">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                className={`form-check-input${errors.terms ? " is-invalid" : ""}`}
                checked={form.terms}
                onChange={change}
                aria-invalid={errors.terms ? true : undefined}
                aria-describedby={errors.terms ? "terms-error" : undefined}
              />
              <label htmlFor="terms" className="form-check-label">
                I agree to the <Link to="/about#delivery">delivery and returns policy</Link>
              </label>
              {errors.terms && <div id="terms-error" className="invalid-feedback d-block">{errors.terms}</div>}
            </div>
            <button type="submit" className="btn btn-primary btn-lg" disabled={placing}>
              {placing ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" /> Placing your order…
                </>
              ) : (
                `Place order · ${formatEGP(summary.total)}`
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
