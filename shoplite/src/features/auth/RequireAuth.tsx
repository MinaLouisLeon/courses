// Protected routes: guests are sent to sign in (and come back afterwards); signed-in users without the role see why.
// This only shapes the screens: the API checks every request itself, so hiding a page is never the protection.
import type { ReactNode } from "react";
import { Link, Navigate, useLocation } from "react-router";
import { useAppSelector } from "../../app/hooks.ts";
import { selectUser, type Role } from "./authSlice.ts";

export function RequireAuth({ role, children }: { role?: Role; children: ReactNode }) {
  const user = useAppSelector(selectUser);
  const location = useLocation();
  if (!user) {
    const next = location.pathname + location.search;
    return <Navigate to={`/login?next=${encodeURIComponent(next)}`} replace />;
  }
  if (role && user.role !== role) {
    return (
      <div className="mx-auto" style={{ maxWidth: "36rem" }}>
        <title>No access · ShopLite</title>
        <h1 className="h2">This page is for store staff</h1>
        <p>You're signed in as {user.email}, which isn't a staff account.</p>
        <Link className="btn btn-primary" to="/account">Go to your account</Link>
      </div>
    );
  }
  return children;
}

