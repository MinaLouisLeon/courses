// The shared layout: header, navigation and footer stay; <Outlet /> shows the current child route.
import { Link, NavLink, Outlet } from "react-router";
import { useAuth } from "./auth.tsx";

export function Layout() {
  const { user, signOut } = useAuth();
  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand">ShopLite</Link>
        <nav aria-label="Main" className="row">
          {/* NavLink adds class="active" and aria-current="page" when its route matches. end: only an exact match */}
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/cart">Cart</NavLink>
          <NavLink to="/account">Account</NavLink>
          <NavLink to="/admin">Admin</NavLink>
        </nav>
        {user ? (
          <button type="button" onClick={signOut}>Sign out {user}</button>
        ) : (
          <Link to="/login">Sign in</Link>
        )}
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        Declarative mode. The same shop in data mode: <a href="/data">/data</a>
      </footer>
    </>
  );
}
