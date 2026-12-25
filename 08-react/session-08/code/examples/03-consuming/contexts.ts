import { createContext, useContext } from "react";

export interface User {
  name: string;
}
export const UserContext = createContext<User | null>(null);
export const CurrencyContext = createContext<"EGP" | "USD">("EGP");

/** A hook that refuses to run outside its provider: a missing provider is a bug, not "no user". */
export function useUser(): User {
  const user = useContext(UserContext);
  if (!user) throw new Error("useUser must be used inside a signed-in <UserContext> provider");
  return user;
}
