// Task 02, part 2 solution: a nested layout and a parameter.
import { NavLink, Outlet, useParams } from "react-router";
import { formatEGP } from "../../src/data/products.ts";
import { ORDERS } from "../../src/data/api.ts";

export function AccountLayout() {
  return (
    <>
      <h1>My account</h1>
      <nav aria-label="Account">
        <NavLink to="/account/orders">Orders</NavLink> <NavLink to="/account/profile">Profile</NavLink>
      </nav>
      <Outlet />
    </>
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
    </section>
  );
}
