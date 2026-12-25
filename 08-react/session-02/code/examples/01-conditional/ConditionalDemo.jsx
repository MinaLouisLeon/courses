// Conditional rendering: if/return, the ternary, &&, null, and a lookup object.
import { useState } from "react";
import { formatEGP, PRODUCTS } from "../../src/data/products.js";

// 1. if + early return
function CartMessage({ count }) {
  if (count === 0) return <p>Your cart is empty.</p>;
  return <p>You have {count} {count === 1 ? "item" : "items"} in your cart.</p>; // 2. the ternary inline
}

// 3. && for "show or nothing" (careful with numbers: {0 && …} renders 0)
function SaleTag({ product }) {
  return (
    <p className="price">
      {formatEGP(product.price)} {product.was !== null && <del>{formatEGP(product.was)}</del>}
    </p>
  );
}

function ZeroGotcha({ count }) {
  return (
    <>
      <p>Wrong: {count && <strong>{count} reviews</strong>}</p>
      <p>Right: {count > 0 && <strong>{count} reviews</strong>}</p>
    </>
  );
}

// 4. A lookup object instead of a chain of ifs
const STATUS = {
  idle: <p>Choose a delivery slot.</p>,
  loading: <p role="status">Checking availability…</p>,
  ok: <p>Tomorrow, 10:00–14:00 is free.</p>,
  error: <p className="error">We couldn't check right now.</p>,
};

// 5. Returning null renders nothing (but the component still runs)
function AdminBar({ isAdmin }) {
  if (!isAdmin) return null;
  return <p className="badge">Admin tools</p>;
}

export function ConditionalDemo() {
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState("idle");
  const [admin, setAdmin] = useState(false);
  return (
    <div className="cols">
      <div className="card">
        <h3>if and the ternary</h3>
        <CartMessage count={count} />
        <p className="row"><button type="button" onClick={() => setCount(count + 1)}>Add</button><button type="button" onClick={() => setCount(0)}>Empty</button></p>
      </div>
      <div className="card">
        <h3>&&, and the 0 gotcha</h3>
        {PRODUCTS.slice(0, 2).map((p) => <SaleTag key={p.id} product={p} />)}
        <ZeroGotcha count={0} />
      </div>
      <div className="card">
        <h3>A lookup object</h3>
        {STATUS[status]}
        <p className="row">{Object.keys(STATUS).map((s) => <button key={s} type="button" onClick={() => setStatus(s)}>{s}</button>)}</p>
      </div>
      <div className="card">
        <h3>null</h3>
        <AdminBar isAdmin={admin} />
        <label><input type="checkbox" checked={admin} onChange={(e) => setAdmin(e.target.checked)} /> Signed in as admin</label>
      </div>
    </div>
  );
}
