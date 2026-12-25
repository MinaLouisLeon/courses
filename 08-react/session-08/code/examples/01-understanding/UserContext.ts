import { createContext } from "react";

export interface User {
  name: string;
  role: "customer" | "admin";
}

export const UserContext = createContext<User | null>(null);
