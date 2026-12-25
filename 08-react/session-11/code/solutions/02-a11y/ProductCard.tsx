// Task 02 solution.
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { formatEGP, type Product } from "../../src/data/products.ts";

export function ProductCard({ product, onNotify }: { product: Product; onNotify: (email: string) => void }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const emailField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // The dialog is only rendered while open: show it as a modal (focus moves in, the page behind is inert)
    const d = dialog.current;
    if (open && d && !d.open) {
      if (typeof d.showModal === "function") d.showModal();
      else d.setAttribute("open", "");
      emailField.current?.focus(); // start where the user will type
    }
  }, [open]);

  function close() {
    setOpen(false);
    setError("");
    opener.current?.focus(); // focus goes back where it came from
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    onNotify(email);
    close();
  }

  return (
    <article className="card" aria-labelledby={`${id}-name`}>
      <img src={`/images/products/${product.id}-400.jpg`} width={400} height={300} alt={product.name} />
      <h3 id={`${id}-name`} style={{ fontSize: 20, fontWeight: 700 }}>{product.name}</h3>
      <p>{formatEGP(product.price)}</p>
      {product.stock === 0 && (
        <button ref={opener} type="button" className="button" onClick={() => setOpen(true)}>
          Notify me <span className="visually-hidden">when {product.name} is back</span>
        </button>
      )}
      {open && (
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-dialog-title`}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") close(); // the native cancel event, for browsers (and jsdom) that don't send it
        }}
      >
          <form onSubmit={submit} noValidate>
            <h2 id={`${id}-dialog-title`} style={{ fontWeight: 700 }}>Get an email when it's back</h2>
            <div className="field">
              <label htmlFor={`${id}-email`}>Email</label>
              <input
                id={`${id}-email`}
                type="email"
                ref={emailField}
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
              />
              {error && <p id={`${id}-error`} className="field-error" role="alert">{error}</p>}
            </div>
            <div className="row">
              <button type="submit" className="button primary">Send</button>
              <button type="button" className="button" onClick={close} aria-label="Close">×</button>
            </div>
          </form>
      </dialog>
      )}
    </article>
  );
}
