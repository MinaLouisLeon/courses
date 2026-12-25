// A route guard: signed out → redirect to /login, remembering where the user wanted to go.
import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "./auth.tsx";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    // replace: /account doesn't stay in the history, so Back doesn't bounce the user to /login again
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  }
  return children;
}
