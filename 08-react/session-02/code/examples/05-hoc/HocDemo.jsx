// Create HOC-wrapped components once, at the top level (never inside a render).
import { formatEGP, PRODUCTS } from "../../src/data/products.js";
import { useToggle, withAuth, withLoading } from "./hocs.jsx";

function ProductTable({ products }) {
  return <ul>{products.map((p) => <li key={p.id}>{p.name} · {formatEGP(p.price)}</li>)}</ul>;
}
function OrdersPanel({ user }) {
  return <p>{user}'s orders: #104512, #104513</p>;
}

const ProductTableWithLoading = withLoading(ProductTable);
const ProtectedOrders = withAuth(OrdersPanel);
const ProtectedTable = withAuth(withLoading(ProductTable)); // HOCs compose

export function HocDemo() {
  const [loading, toggleLoading] = useToggle(true);
  const [signedIn, toggleSignedIn] = useToggle(false);
  const user = signedIn ? "Layla" : null;
  return (
    <div className="cols">
      <div className="card">
        <h3>withLoading</h3>
        <button type="button" onClick={toggleLoading}>{loading ? "Finish loading" : "Start loading"}</button>
        <ProductTableWithLoading loading={loading} products={PRODUCTS.slice(0, 3)} />
      </div>
      <div className="card">
        <h3>withAuth</h3>
        <button type="button" onClick={toggleSignedIn}>{signedIn ? "Sign out" : "Sign in as Layla"}</button>
        <ProtectedOrders user={user} />
        <h3>Composed</h3>
        <ProtectedTable user={user} loading={loading} products={PRODUCTS.slice(3)} />
      </div>
    </div>
  );
}
