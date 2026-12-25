// Contact: the form sends JSON to POST /api/messages (the pretend API now, Express in milestone 7).
// The browser's own validation messages are switched off (noValidate); the page shows its own, like checkout.
import { useState, type FormEvent } from "react";
import { toProblem, useSendMessageMutation, type ContactMessage } from "../app/api.ts";
import { ErrorAlert } from "../components/Status.tsx";
import { validateMessage, type MessageErrors } from "./contactValidation.ts";

type Errors = MessageErrors;

const empty: ContactMessage = { name: "", email: "", topic: "other", order: "", message: "" };

export function ContactPage() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [send, { isLoading, isSuccess, error, reset }] = useSendMessageMutation();
  const set = (name: keyof ContactMessage) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [name]: e.target.value }));
  const field = (name: keyof ContactMessage) => ({
    id: `c-${name}`,
    name,
    value: form[name],
    onChange: set(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `c-${name}-error` : undefined,
    className: `form-control${errors[name] ? " is-invalid" : ""}`,
  });
  const message = (name: keyof ContactMessage) =>
    errors[name] && <div id={`c-${name}-error`} className="invalid-feedback">{errors[name]}</div>;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateMessage(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`c-${first}`)?.focus();
      return;
    }
    try {
      await send({ ...form, name: form.name.trim(), email: form.email.trim(), message: form.message.trim() }).unwrap();
      setForm(empty);
    } catch (err) {
      setErrors(toProblem(err as Parameters<typeof toProblem>[0]).fields as Errors);
    }
  }

  return (
    <>
      <title>Contact us · ShopLite</title>
      <h1 className="h2 mb-4">Contact us</h1>
      <div className="row gx-lg-5 gy-5">
        <section aria-labelledby="visit-title" className="col-lg-5">
          <h2 id="visit-title" className="h4">Visit or call</h2>
          <address>
            ShopLite Alexandria, 12 Fouad Street, Alexandria
            <br />
            Call <a href="tel:+20312345678">+20&nbsp;3&nbsp;1234&nbsp;5678</a> (Saturday to Thursday, 10:00–22:00)
          </address>
          <div className="ratio ratio-4x3 rounded-3 overflow-hidden border">
            <iframe
              title="Map showing the ShopLite Alexandria store"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=29.9087,31.1951,29.9287,31.2051&layer=mapnik&marker=31.2001,29.9187"
            />
          </div>
          <p className="mt-2">
            <a href="https://www.openstreetmap.org/?mlat=31.2001&mlon=29.9187#map=17/31.2001/29.9187">Open the larger map</a>
          </p>
        </section>

        <section aria-labelledby="message-title" className="col-lg-7">
          <h2 id="message-title" className="h4">Send us a message</h2>
          <div aria-live="polite">
            {isSuccess && (
              <div className="alert alert-success d-flex flex-wrap align-items-center gap-2">
                <span className="me-auto">Thanks! We'll reply within one working day.</span>
                <button type="button" className="btn btn-sm btn-outline-success" onClick={reset}>Send another</button>
              </div>
            )}
          </div>
          {error && !Object.keys(errors).length && <ErrorAlert>{toProblem(error).message}</ErrorAlert>}
          {!isSuccess && (
            <form className="row g-3" noValidate onSubmit={submit}>
              <div className="col-md-6">
                <label htmlFor="c-name" className="form-label">Name</label>
                <input {...field("name")} autoComplete="name" />
                {message("name")}
              </div>
              <div className="col-md-6">
                <label htmlFor="c-email" className="form-label">Email</label>
                <input {...field("email")} type="email" autoComplete="email" />
                {message("email")}
              </div>
              <div className="col-md-6">
                <label htmlFor="c-topic" className="form-label">Topic</label>
                <select {...field("topic")} className="form-select">
                  <option value="order">An order I placed</option>
                  <option value="product">A product question</option>
                  <option value="return">Returns and warranty</option>
                  <option value="other">Something else</option>
                </select>
              </div>
              <div className="col-md-6">
                <label htmlFor="c-order" className="form-label">Order number (if you have one)</label>
                <input {...field("order")} placeholder="SL-1001" />
                {message("order")}
              </div>
              <div className="col-12">
                <label htmlFor="c-message" className="form-label">Message</label>
                <textarea {...field("message")} rows={6} maxLength={1000} />
                {message("message")}
              </div>
              <div className="col-12 d-grid d-md-block">
                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                  {isLoading ? "Sending…" : "Send message"}
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </>
  );
}
