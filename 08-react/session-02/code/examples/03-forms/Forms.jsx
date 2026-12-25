// Forms: controlled inputs (React owns the value), uncontrolled inputs (the DOM owns it), and form actions.
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

const isPhone = (v) => /^01[0125]\d{8}$/.test(v.replace(/\s/g, ""));

// Controlled: value + onChange for every field; validation shown after a field is touched
export function ControlledForm() {
  const [values, setValues] = useState({ name: "", phone: "", city: "", gift: false });
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(null);
  const errors = {
    name: values.name.trim() ? "" : "Enter your name",
    phone: isPhone(values.phone) ? "" : "Enter an Egyptian mobile number",
    city: values.city ? "" : "Choose a city",
  };

  // One handler for every field: name attribute → key, checkboxes use checked
  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setValues({ ...values, [name]: type === "checkbox" ? checked : value });
  }
  const blur = (e) => setTouched({ ...touched, [e.target.name]: true });
  const show = (name) => touched[name] && errors[name];

  function handleSubmit(e) {
    e.preventDefault(); // no page reload
    setTouched({ name: true, phone: true, city: true });
    if (Object.values(errors).some(Boolean)) return;
    setSent(values);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="c-name">Full name</label>
        <input id="c-name" name="name" value={values.name} onChange={handleChange} onBlur={blur} aria-invalid={Boolean(show("name"))} aria-describedby="c-name-err" autoComplete="name" />
        {show("name") && <span id="c-name-err" className="field-error">{errors.name}</span>}
      </div>
      <div className="field">
        <label htmlFor="c-phone">Mobile number</label>
        <input id="c-phone" name="phone" type="tel" inputMode="tel" value={values.phone} onChange={handleChange} onBlur={blur} aria-invalid={Boolean(show("phone"))} aria-describedby="c-phone-err" autoComplete="tel-national" />
        {show("phone") && <span id="c-phone-err" className="field-error">{errors.phone}</span>}
      </div>
      <div className="field">
        <label htmlFor="c-city">City</label>
        <select id="c-city" name="city" value={values.city} onChange={handleChange} onBlur={blur} aria-invalid={Boolean(show("city"))}>
          <option value="">Choose…</option><option>Cairo</option><option>Alexandria</option><option>Giza</option>
        </select>
        {show("city") && <span className="field-error">{errors.city}</span>}
      </div>
      <label><input type="checkbox" name="gift" checked={values.gift} onChange={handleChange} /> This is a gift</label>
      <p><button type="submit" className="primary">Continue</button></p>
      <p className="hint">Live values: {JSON.stringify(values)}</p>
      {sent && <p role="status">Saved: {sent.name}, {sent.city}</p>}
    </form>
  );
}

// Uncontrolled: the DOM keeps the values; read them all at submit time with FormData
export function UncontrolledForm() {
  const [result, setResult] = useState(null);
  function handleSubmit(e) {
    e.preventDefault();
    setResult(Object.fromEntries(new FormData(e.currentTarget)));
  }
  return (
    <form onSubmit={handleSubmit}>
      <div className="field"><label htmlFor="u-email">Email for offers</label><input id="u-email" name="email" type="email" defaultValue="" required /></div>
      <label><input type="checkbox" name="weekly" defaultChecked /> Weekly email</label>
      <p><button type="submit">Subscribe</button></p>
      {result && <p role="status">{JSON.stringify(result)}</p>}
    </form>
  );
}

// React 19 form actions: <form action={fn}>, useActionState for the result, useFormStatus for the pending state
async function subscribe(previous, formData) {
  await new Promise((r) => setTimeout(r, 800)); // pretend to call a server
  const email = String(formData.get("email") ?? "");
  if (!email.includes("@")) return { ok: false, message: "That doesn't look like an email address." };
  return { ok: true, message: `Subscribed ${email}.` };
}

function SubmitButton() {
  const { pending } = useFormStatus(); // must be inside the <form>
  return <button type="submit" disabled={pending}>{pending ? "Subscribing…" : "Subscribe"}</button>;
}

export function ActionForm() {
  const [state, formAction, isPending] = useActionState(subscribe, null);
  return (
    <form action={formAction}>
      <div className="field"><label htmlFor="a-email">Email</label><input id="a-email" name="email" /></div>
      <SubmitButton />
      {state && <p role={state.ok ? "status" : "alert"} className={state.ok ? "" : "error"}>{state.message}</p>}
      {isPending && <p className="hint">The action is running…</p>}
    </form>
  );
}
