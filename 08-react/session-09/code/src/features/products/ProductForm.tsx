// One form for creating and editing a product. It checks the fields first, and shows the server's errors too.
import { useState, type FormEvent, type ReactNode } from "react";
import type { ProductInput } from "../../api/types.ts";
import { validateProduct } from "./validation.ts";
import { CATEGORIES } from "./categories.ts";

interface Props {
  initial?: ProductInput;
  submitLabel: string;
  busy: boolean;
  serverErrors?: Record<string, string>;
  onSubmit: (input: ProductInput) => void;
}

const EMPTY: ProductInput = { name: "", category: "", price: 0, was: null, stock: 0, description: "" };

export function ProductForm({ initial = EMPTY, submitLabel, busy, serverErrors = {}, onSubmit }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const shown = { ...serverErrors, ...errors };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const input: ProductInput = {
      name: String(form.get("name")).trim(),
      category: String(form.get("category")),
      price: Number(form.get("price")),
      was: initial.was,
      stock: Number(form.get("stock")),
      description: String(form.get("description")).trim(),
    };
    const found = validateProduct(input);
    setErrors(found);
    if (Object.keys(found).length === 0) onSubmit(input);
  }

  const field = (name: keyof ProductInput, label: string, control: ReactNode) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {control}
      {shown[name] && <p id={`${name}-error`} className="field-error">{shown[name]}</p>}
    </div>
  );
  const describedBy = (name: string) => (shown[name] ? `${name}-error` : undefined);

  return (
    <form onSubmit={handleSubmit} noValidate>
      {field("name", "Name", <input id="name" name="name" defaultValue={initial.name} aria-invalid={!!shown.name} aria-describedby={describedBy("name")} />)}
      {field(
        "category",
        "Category",
        <select id="category" name="category" defaultValue={initial.category} aria-invalid={!!shown.category} aria-describedby={describedBy("category")}>
          <option value="">Choose…</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>,
      )}
      {field("price", "Price (EGP)", <input id="price" name="price" type="number" min={1} step={1} defaultValue={initial.price || ""} aria-invalid={!!shown.price} aria-describedby={describedBy("price")} />)}
      {field("stock", "Stock", <input id="stock" name="stock" type="number" min={0} step={1} defaultValue={initial.stock} aria-invalid={!!shown.stock} aria-describedby={describedBy("stock")} />)}
      {field("description", "Description", <textarea id="description" name="description" rows={3} defaultValue={initial.description} />)}
      <button type="submit" className="primary" disabled={busy}>{busy ? "Saving…" : submitLabel}</button>
    </form>
  );
}
