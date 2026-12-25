// Task 03: context and generic components. Replace the TODOs.
import { createContext, useContext, useState } from "react";
import type { Key, ReactNode } from "react";
import type { CartLine } from "./types.ts";

// 1. CartContextValue: { lines: CartLine[]; count: number; add: (id: string) => void }
export type CartContextValue = unknown; // TODO

// 2. Create the context with null as the default value: createContext<CartContextValue | null>(null)
const CartContext = createContext(null); // TODO

// 3. CartProvider: keeps the lines in state, works out count, provides { lines, count, add }
export function CartProvider({ children }: { children: ReactNode }) {
  // TODO
}

// 4. useCart: returns the context value; throws new Error("useCart must be used inside <CartProvider>") when it's null
export function useCart(): CartContextValue {
  // TODO
}

// 5. A generic List<T>: props items (readonly T[]), getKey ((item: T) => Key), renderItem ((item: T) => ReactNode),
//    empty (optional ReactNode, default "Nothing here yet."). Renders <ul><li> or <p>{empty}</p> when there are no items
export function List(props) {
  // TODO
}

// 6. A generic Select<T extends string>: props label (string), value (T), options (readonly T[]),
//    onChange ((value: T) => void). Renders <label>{label} <select>...</select></label>
export function Select(props) {
  // TODO
}
