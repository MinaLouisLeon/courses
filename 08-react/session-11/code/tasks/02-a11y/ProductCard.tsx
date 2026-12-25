// Task 02: this product card and its "notify me" dialog work with a mouse, but not for keyboard or screen-reader
// users. Fix every problem listed in README.md, keeping the same look.
import { useState } from "react";
import { formatEGP, type Product } from "../../src/data/products.ts";

export function ProductCard({ product, onNotify }: { product: Product; onNotify: (email: string) => void }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function submit() {
    if (!email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    onNotify(email);
    setOpen(false);
  }

  return (
    <div className="card">
      <img src={`/images/products/${product.id}-400.jpg`} width={400} height={300} />
      <div style={{ fontSize: 20, fontWeight: 700 }}>{product.name}</div>
      <div>{formatEGP(product.price)}</div>
      {product.stock === 0 && (
        <div className="button" onClick={() => setOpen(true)}>Notify me</div>
      )}
      {open && (
        <div className="card">
          <div style={{ fontWeight: 700 }}>Get an email when it's back</div>
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {error && <div style={{ color: "red" }}>{error}</div>}
          <div className="button" onClick={submit}>Send</div>
          <div className="button" onClick={() => setOpen(false)}>×</div>
        </div>
      )}
    </div>
  );
}
