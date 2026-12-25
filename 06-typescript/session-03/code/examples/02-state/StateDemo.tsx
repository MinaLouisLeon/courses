// Typing state: useState and useReducer
import { useReducer, useState } from "react";
import { SAMPLE, formatEGP } from "../types.ts";
import type { CartLine, Product } from "../types.ts";

// useReducer with a discriminated union of actions
type CartAction =
  | { type: "add"; id: string }
  | { type: "remove"; id: string }
  | { type: "clear" };

function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case "add": {
      const line = state.find((l) => l.id === action.id);
      return line ? state.map((l) => (l.id === action.id ? { ...l, qty: l.qty + 1 } : l)) : [...state, { id: action.id, qty: 1 }];
    }
    case "remove":
      return state.filter((l) => l.id !== action.id);
    case "clear":
      return [];
    default: {
      const unhandled: never = action;      // a new action type must be handled here
      return unhandled;
    }
  }
}

export function StateDemo() {
  const [count, setCount] = useState(0);                         // inferred: number
  const [selected, setSelected] = useState<Product | null>(null); // explicit: starts as null
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");   // a union of states
  const [cart, dispatch] = useReducer(cartReducer, []);

  return (
    <div className="grid">
      <div className="card">
        <p>Clicked {count} times</p>
        <button type="button" onClick={() => setCount((c) => c + 1)}>+1</button>
        {/* setCount("1") would be an error: the state is a number */}
      </div>
      <div className="card">
        <p>Selected: {selected ? selected.name : "nothing"}</p>
        {SAMPLE.map((p) => (
          <button key={p.id} type="button" onClick={() => setSelected(p)}>{p.id}</button>
        ))}
        <button type="button" onClick={() => setSelected(null)}>clear</button>
      </div>
      <div className="card">
        <p>Status: {status}</p>
        <button type="button" onClick={() => { setStatus("saving"); setTimeout(() => setStatus("saved"), 800); }}>Save</button>
      </div>
      <div className="card">
        <p>Cart: {cart.map((l) => `${l.qty} × ${l.id}`).join(", ") || "empty"}</p>
        <button type="button" onClick={() => dispatch({ type: "add", id: "lamp" })}>Add lamp</button>
        <button type="button" onClick={() => dispatch({ type: "remove", id: "lamp" })}>Remove lamp</button>
        <button type="button" onClick={() => dispatch({ type: "clear" })}>Clear</button>
        <p>Lamp price: {formatEGP(SAMPLE[1]!.price)}</p>
        {/* dispatch({ type: "add" }) would be an error: "add" needs an id */}
      </div>
    </div>
  );
}
