// Given: pages that need no changes.
import { Link } from "react-router";
import { PRODUCTS } from "../../src/data/products.ts";
import { ORDERS } from "../../src/data/api.ts";

export function ProductsPage() {
  return (
    <>
      <h1>All products</h1>
      <ul>
        {PRODUCTS.map((p) => <li key={p.id}><Link to={`/products/${p.id}`}>{p.name}</Link></li>)}
      </ul>
    </>
  );
}

export function AccountHome() {
  return <p>Choose a section above.</p>;
}

export function OrdersPage() {
  return (
    <ul aria-label="Orders">
      {ORDERS.map((o) => <li key={o.id}><Link to={`/account/orders/${o.id}`}>Order #{o.id}</Link></li>)}
    </ul>
  );
}

export function ProfilePage() {
  return <p>Name: Layla Hassan</p>;
}
