// Given: who is signed in, shared through context (Session 8 explains context). Don't change this file.
import { createContext, useContext, useState, type ReactNode } from "react";

interface Auth {
  user: string | null;
  signIn: (name: string) => void;
}

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children, initialUser = null }: { children: ReactNode; initialUser?: string | null }) {
  const [user, setUser] = useState<string | null>(initialUser);
  return <AuthContext value={{ user, signIn: setUser }}>{children}</AuthContext>;
}

export function useAuth(): Auth {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth must be used inside <AuthProvider>");
  return auth;
}
