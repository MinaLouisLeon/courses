// Who is signed in. The token is kept in sessionStorage (gone when the tab closes) and handed to the API client.
// A real app would rather use an httpOnly cookie set by the server, which JavaScript can't read (Course 09).
import { useCallback, useMemo, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { apiFetch, setAuthToken } from "../../api/client.ts";
import type { Session } from "../../api/types.ts";
import { AuthContext, type AuthValue } from "./AuthContext.ts";

const KEY = "shoplite.admin.session";

function loadSession(): Session | null {
  try {
    const session = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Session | null;
    setAuthToken(session?.token ?? null);
    return session;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(loadSession);
  const queryClient = useQueryClient();

  const signIn = useCallback(async (email: string, password: string) => {
    const next = await apiFetch<Session>("/login", { method: "POST", body: { email, password } });
    setAuthToken(next.token);
    sessionStorage.setItem(KEY, JSON.stringify(next));
    setSession(next);
  }, []);

  const signOut = useCallback(() => {
    setAuthToken(null);
    sessionStorage.removeItem(KEY);
    setSession(null);
    queryClient.clear(); // don't leave the previous user's data in the cache
  }, [queryClient]);

  const value = useMemo<AuthValue>(() => ({ user: session?.user ?? null, signIn, signOut }), [session, signIn, signOut]);
  return <AuthContext value={value}>{children}</AuthContext>;
}
