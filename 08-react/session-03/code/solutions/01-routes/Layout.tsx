// Task 01, part 1 solution: the shared layout.
import { NavLink, Outlet } from "react-router";

export function Layout() {
  return (
    <>
      <header>
        <nav aria-label="Main">
          <NavLink to="/" end>Home</NavLink> <NavLink to="/products">Products</NavLink> <NavLink to="/cart">Cart</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
