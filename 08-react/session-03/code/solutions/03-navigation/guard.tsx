// Task 03, part 1 solution: a guard and a login page.
import { useState, type FormEvent, type ReactNode } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { useAuth } from "./auth.tsx";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  return children;
}

export function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const from = (location.state as { from?: string } | null)?.from ?? "/account";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    signIn(name);
    navigate(from, { replace: true });
  }

  return (
    <form aria-label="Sign in" onSubmit={handleSubmit}>
      <h1>Sign in</h1>
      <label htmlFor="name">Your name</label> <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Sign in</button>
    </form>
  );
}
