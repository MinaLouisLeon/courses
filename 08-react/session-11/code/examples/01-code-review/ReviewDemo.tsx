import { useState } from "react";
import Before from "./before/CartSummary.tsx";
import { CartSummary } from "./after/CartSummary.tsx";
import type { CartLine } from "./after/cart.ts";

const START: CartLine[] = [{ id: "lamp", qty: 1 }, { id: "mouse", qty: 2 }];

export function ReviewDemo() {
  const [lines, setLines] = useState(START);
  return (
    <div className="cols">
      <div className="card">
        <h2 className="h6">Before</h2>
        <Before lines={START} />
        <p className="hint">Try it with a keyboard: the “X” can't be reached. Remove everything: shipping is still 60.</p>
      </div>
      <div className="card">
        <h2 className="h6">After</h2>
        <CartSummary lines={lines} onRemove={(id) => setLines((all) => all.filter((l) => l.id !== id))} />
        <button type="button" onClick={() => setLines(START)}>Reset</button>
      </div>
    </div>
  );
}
