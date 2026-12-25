// Given: the layout and the home page. Don't change this file.
import { Link, NavLink, Outlet, useNavigation } from "react-router";

export function Layout() {
  const navigation = useNavigation();
  return (
    <>
      <header>
        <Link to="/">ShopLite</Link>
        <nav aria-label="Main">
          <NavLink to="/products">Products</NavLink> <NavLink to="/admin">Admin</NavLink>
        </nav>
        {navigation.state === "loading" && <p role="status">Loading…</p>}
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export function HomePage() {
  return <h1>ShopLite</h1>;
}
