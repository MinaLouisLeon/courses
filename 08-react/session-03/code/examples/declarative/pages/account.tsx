// Nested routes: AccountLayout renders the shared part and an <Outlet /> for orders, profile…
import { Link, NavLink, Outlet, useParams } from "react-router";
import { ORDERS } from "../../../src/data/api.ts";
import { formatEGP } from "../../../src/data/products.ts";
import { useAuth } from "../auth.tsx";

export function AccountLayout() {
  const { user } = useAuth();
  return (
    <>
      <h1>My account</h1>
      <p>Hello, {user}.</p>
      <nav aria-label="Account" className="sub-nav">
        {/* Relative links: "orders" means /account/orders here */}
        <NavLink to="orders">Orders</NavLink>
        <NavLink to="profile">Profile</NavLink>
      </nav>
      <Outlet />
    </>
  );
}

export function AccountHome() {
  return <p>Choose a section above.</p>;
}

export function OrdersPage() {
  return (
    <ul>
      {ORDERS.map((o) => (
        <li key={o.id}>
          <Link to={o.id}>Order #{o.id}</Link> · {o.date} · {formatEGP(o.total)} · {o.status}
        </li>
      ))}
    </ul>
  );
}

export function OrderPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const order = ORDERS.find((o) => o.id === orderId);
  if (!order) return <p>No order #{orderId}.</p>;
  return (
    <section aria-label={`Order ${order.id}`}>
      <h2>Order #{order.id}</h2>
      <p>{order.status} · {formatEGP(order.total)}</p>
      <Link to="..">Back to orders</Link>
    </section>
  );
}

export function ProfilePage() {
  const { user } = useAuth();
  return <p>Name: {user}</p>;
}
