// Task 02 solution.
import { useState } from "react";

export const CITIES = ["Cairo", "Alexandria", "Giza", "Other"];
const FIELDS = ["name", "phone", "city", "address"];

export function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Enter your name";
  if (!/^01[0125]\d{8}$/.test(values.phone.replace(/\s/g, ""))) errors.phone = "Enter an Egyptian mobile number, like 010 1234 5678";
  if (!values.city) errors.city = "Choose a city";
  if (values.address.trim().length < 10) errors.address = "Enter your full address";
  return errors;
}

export function DeliveryForm({ onSubmit }) {
  const [values, setValues] = useState({ name: "", phone: "", city: "", address: "", leaveAtDoor: false });
  const [touched, setTouched] = useState({});
  const [saved, setSaved] = useState(null);
  const errors = validate(values); // derived on every render, never stored

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setValues({ ...values, [name]: type === "checkbox" ? checked : value });
  }
  const handleBlur = (e) => setTouched({ ...touched, [e.target.name]: true });

  function handleSubmit(e) {
    e.preventDefault();
    setTouched(Object.fromEntries(FIELDS.map((f) => [f, true])));
    if (Object.keys(errors).length > 0) return;
    const data = { ...values, name: values.name.trim(), phone: values.phone.replace(/\s/g, ""), address: values.address.trim() };
    onSubmit(data);
    setSaved(data);
  }

  // The props every validated field shares
  const field = (name) => {
    const showError = touched[name] && errors[name];
    return {
      id: name, name, value: values[name], onChange: handleChange, onBlur: handleBlur,
      "aria-invalid": showError ? true : undefined,
      "aria-describedby": showError ? `${name}-error` : undefined,
    };
  };
  const error = (name) => touched[name] && errors[name] && <p id={`${name}-error`} className="field-error">{errors[name]}</p>;

  return (
    <form aria-label="Delivery details" noValidate onSubmit={handleSubmit}>
      <div className="field"><label htmlFor="name">Full name</label><input {...field("name")} autoComplete="name" />{error("name")}</div>
      <div className="field"><label htmlFor="phone">Mobile number</label><input {...field("phone")} type="tel" inputMode="tel" />{error("phone")}</div>
      <div className="field">
        <label htmlFor="city">City</label>
        <select {...field("city")}>
          <option value="">Choose a city</option>
          {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        {error("city")}
      </div>
      <div className="field"><label htmlFor="address">Address</label><textarea {...field("address")} rows={3} />{error("address")}</div>
      <label><input type="checkbox" name="leaveAtDoor" checked={values.leaveAtDoor} onChange={handleChange} /> Leave at the door</label>
      <p><button type="submit" className="primary">Save delivery details</button></p>
      {saved && <p role="status">Thanks, {saved.name}! We'll deliver to {saved.city}.</p>}
    </form>
  );
}
