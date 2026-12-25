/* oxlint-disable react/only-export-components -- a provider and its hook live together */
// A tiny "who is signed in" store, shared through context (context is Session 8; here it's just a tool).
import { createContext, useContext, useState, type ReactNode } from "react";

interface Auth {
  user: string | null;
  signIn: (name: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null);
  return <AuthContext value={{ user, signIn: setUser, signOut: () => setUser(null) }}>{children}</AuthContext>;
}

export function useAuth(): Auth {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth must be used inside <AuthProvider>");
  return auth;
}
