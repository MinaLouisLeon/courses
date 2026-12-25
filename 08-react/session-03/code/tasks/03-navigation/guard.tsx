// Task 03, part 1: a route guard and a login page that sends you back where you were going.
import { useState, type FormEvent, type ReactNode } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { useAuth } from "./auth.tsx";

/**
 * <RequireAuth> <AccountPage /> </RequireAuth>
 * Signed in (useAuth().user): render the children.
 * Signed out: <Navigate> to "/login", REPLACING the current entry, with state { from: pathname + search }
 * (so /checkout?step=2 is remembered with its ?step=2).
 */
export function RequireAuth({ children }: { children: ReactNode }) {
  // TODO
  void Navigate; void useLocation; void useAuth;
  return children;
}

/**
 * <form aria-label="Sign in"> <h1>Sign in</h1>
 *   <label for="name">Your name</label> <input id="name">  <button type="submit">Sign in</button>
 * </form>
 * On submit (no reload): signIn(name), then navigate to state.from, or "/account" if there's none,
 * replacing the login page in the history.
 */
export function LoginPage() {
  // TODO
  void useState; void useNavigate;
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => event.preventDefault();
  void handleSubmit;
  return null;
}
