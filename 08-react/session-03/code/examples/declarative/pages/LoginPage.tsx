// Programmatic navigation: after signing in, go where the user was heading.
import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../auth.tsx";

export function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/account";
  const [name, setName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    signIn(name.trim() || "Layla");
    navigate(from, { replace: true }); // replace: Back won't return to the login page
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Sign in">
      <h1>Sign in</h1>
      {from !== "/account" && <p>Sign in to continue to <code>{from}</code>.</p>}
      <p>
        <label htmlFor="login-name">Your name</label>{" "}
        <input id="login-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </p>
      <button type="submit" className="primary">Sign in</button>
    </form>
  );
}
