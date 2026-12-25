// A layout route: signed-out users go to /login, and come back to where they were after signing in.
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "./AuthContext.ts";

export function RequireAuth() {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  return <Outlet />;
}
