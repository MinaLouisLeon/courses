import { NavLink, Outlet } from "react-router";
import { useAuth } from "../features/auth/AuthContext.ts";

export function RootLayout() {
  const { user, signOut } = useAuth();
  return (
    <div className="shell">
      <nav className="sidebar" aria-label="Main">
        <span className="brand">ShopLite Admin</span>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/orders">Orders</NavLink>
        <span style={{ flex: 1 }} />
        {user && (
          <>
            <span className="hint" style={{ color: "#c9c6bf" }}>{user.name}</span>
            <button type="button" onClick={signOut}>Sign out</button>
          </>
        )}
      </nav>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
