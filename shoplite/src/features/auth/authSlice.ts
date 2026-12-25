// Who's signed in: the API's token and the user it belongs to. Saved in localStorage (store.ts) so a reload keeps you
// signed in; dropped on sign-out, when it expires, or when the API answers 401 to it (api.ts).
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { isRecord } from "../../lib/validate.ts";

export type Role = "customer" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface AuthState {
  token: string | null;
  user: User | null;
}

export const initialAuthState: AuthState = { token: null, user: null };

export const authSlice = createSlice({
  name: "auth",
  initialState: initialAuthState,
  reducers: {
    signedIn: (_state, action: PayloadAction<{ token: string; user: User }>) => action.payload,
    signedOut: () => initialAuthState,
    userUpdated: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
  },
  selectors: {
    selectToken: (state) => state.token,
    selectUser: (state) => state.user,
    selectIsAdmin: (state) => state.user?.role === "admin",
  },
});

export const { signedIn, signedOut, userUpdated } = authSlice.actions;
export const { selectToken, selectUser, selectIsAdmin } = authSlice.selectors;

/** Seconds since 1970 when the token stops working, read from its payload (readable by anyone; checked by the API). */
export function tokenExpiry(token: string): number | null {
  try {
    const payload: unknown = JSON.parse(atob(token.split(".")[1]!.replace(/-/g, "+").replace(/_/g, "/")));
    return isRecord(payload) && typeof payload.exp === "number" ? payload.exp : null;
  } catch {
    return null;
  }
}

const isUser = (value: unknown): value is User =>
  isRecord(value) && typeof value.id === "string" && typeof value.name === "string" && typeof value.email === "string" &&
  (value.role === "customer" || value.role === "admin");

/** What localStorage holds, if it's a session that hasn't expired. Never throws. */
export function loadSession(text: string | null, now = Date.now()): AuthState {
  try {
    const data: unknown = text ? JSON.parse(text) : null;
    if (!isRecord(data) || typeof data.token !== "string" || !isUser(data.user)) return initialAuthState;
    const exp = tokenExpiry(data.token);
    if (exp !== null && exp * 1000 <= now) return initialAuthState; // expired: sign in again
    return { token: data.token, user: { id: data.user.id, name: data.user.name, email: data.user.email, role: data.user.role } };
  } catch {
    return initialAuthState;
  }
}

/** Where to go after signing in: ?next= if it's a path on this site, otherwise the account page. */
export function nextPath(search: string): string {
  const next = new URLSearchParams(search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/account"; // never an open redirect
}
