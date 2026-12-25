// Solution: Task 02
import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import type { CartLine } from "./types.ts";

export type CartAction =
  | { type: "add"; id: string }
  | { type: "remove"; id: string }
  | { type: "setQty"; id: string; qty: number }
  | { type: "clear" };

export function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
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
    case "clear":
      return [];
    default: {
      const unhandled: never = action;
      return unhandled;
    }
  }
}

type CouponFormProps = { onApply: (code: string) => boolean };

export function CouponForm({ onApply }: CouponFormProps) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "applied" | "invalid">("idle");
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setCode(event.target.value);
    setStatus("idle");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (onApply(code.trim().toUpperCase())) {
      setStatus("applied");
    } else {
      setStatus("invalid");
      inputRef.current?.focus();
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

type QtyStepperProps = { value: number; onChange: (qty: number) => void; max?: number };

export function QtyStepper({ value, onChange, max = 5 }: QtyStepperProps) {
  const set = (qty: number) => onChange(Math.min(max, Math.max(1, qty)));

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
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
