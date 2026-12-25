// Task 02: state, events, refs and a reducer. Follow the numbered comments.
import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import type { CartLine } from "./types.ts";

// 1. CartAction: a discriminated union on "type":
//    { type: "add"; id } | { type: "remove"; id } | { type: "setQty"; id; qty } | { type: "clear" }
export type CartAction = unknown; // TODO

// 2. Type the reducer: (state: CartLine[], action: CartAction) => CartLine[].
//    The "clear" case is missing: add it (return []), and add a never check in a default branch.
export function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const line = state.find((l) => l.id === action.id);
      if (line) return state.map((l) => (l.id === action.id ? { ...l, qty: Math.min(5, l.qty + 1) } : l));
      return [...state, { id: action.id, qty: 1 }];
    }
    case "remove":
      return state.filter((l) => l.id !== action.id);
    case "setQty":
      if (action.qty <= 0) return state.filter((l) => l.id !== action.id);
      return state.map((l) => (l.id === action.id ? { ...l, qty: Math.min(5, action.qty) } : l));
  }
}

// 3. CouponForm. Type the state, the events and the ref:
//    - status: "idle" | "applied" | "invalid"
//    - handleChange: a change event on an <input>; handleSubmit: a submit event on a <form>
//    - inputRef: a ref to the <input>, used to focus it again when the code is invalid
type CouponFormProps = { onApply: (code: string) => boolean };

export function CouponForm({ onApply }: CouponFormProps) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("idle");
  const inputRef = useRef(null);

  function handleChange(event) {
    setCode(event.target.value);
    setStatus("idle");
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (onApply(code.trim().toUpperCase())) {
      setStatus("applied");
    } else {
      setStatus("invalid");
      inputRef.current.focus();
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="coupon">Coupon code</label>
      <input id="coupon" ref={inputRef} value={code} onChange={handleChange} aria-invalid={status === "invalid"} />
      <button type="submit">Apply</button>
      <p role="status">{status === "applied" ? "Coupon applied." : status === "invalid" ? "That code isn't valid." : ""}</p>
    </form>
  );
}

// 4. QtyStepper: type the props (value: number; onChange: (qty: number) => void; max?: number, default 5)
//    and the keyboard event (ArrowUp adds 1, ArrowDown takes 1 off, staying between 1 and max)
export function QtyStepper({ value, onChange, max }) {
  const set = (qty) => onChange(Math.min(max, Math.max(1, qty)));

  function handleKeyDown(event) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      set(value + 1);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      set(value - 1);
    }
  }

  return (
    <span>
      <button type="button" aria-label="One less" onClick={() => set(value - 1)}>−</button>
      <input aria-label="Quantity" value={value} readOnly onKeyDown={handleKeyDown} />
      <button type="button" aria-label="One more" onClick={() => set(value + 1)}>+</button>
    </span>
  );
}
