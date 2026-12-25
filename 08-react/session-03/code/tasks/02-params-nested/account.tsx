// Task 02, part 2: the account section's shared layout, and one order's page.
import { NavLink, Outlet, useParams } from "react-router";
import { formatEGP } from "../../src/data/products.ts";
import { ORDERS } from "../../src/data/api.ts";

/**
 * <h1>My account</h1>
 * <nav aria-label="Account">  NavLinks "Orders" → /account/orders, "Profile" → /account/profile  </nav>
 * the child route's page (an Outlet)
 */
export function AccountLayout() {
  // TODO
  void NavLink; void Outlet;
  return null;
}

/**
 * /account/orders/:orderId
 * Found:     <section aria-label="Order 104512"> <h2>Order #104512</h2> <p>Delivered · 1,800 EGP</p> </section>
 * Not found: <p>No order #999.</p>
 */
export function OrderPage() {
  // TODO
  void useParams; void formatEGP; void ORDERS;
  return null;
}
