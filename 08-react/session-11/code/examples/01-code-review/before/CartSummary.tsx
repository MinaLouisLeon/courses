// BEFORE: a component that works, sent for review. docs/REVIEW.md has the review comments, numbered [1]–[9].
import { useEffect, useState } from "react";
import { PRODUCTS } from "../../../src/data/products.ts";

export default function CartSummary(props: any) { // [1] any
  const [total, setTotal] = useState(0);
  const [shipping, setShipping] = useState(0);
  const [lines, setLines] = useState(props.lines);

  useEffect(() => { // [2] derived state synced with effects
    let t = 0;
    for (let i = 0; i < lines.length; i++) {
      t = t + PRODUCTS.find((p) => p.id == lines[i].id)!.price * lines[i].qty; // [3] ==, non-null assertion
    }
    setTotal(t);
    if (t > 999) setShipping(0); // [4] magic numbers
    else setShipping(60);
  }, [lines]);

  return (
    <div>
      {lines.map((l: any, i: number) => ( // [5] index as key
        <div key={i}>
          {PRODUCTS.find((p) => p.id == l.id)!.name} x {l.qty}
          <span style={{ color: "red", cursor: "pointer" }} onClick={() => { // [6] a span as a button
            lines.splice(i, 1); // [7] mutating state
            setLines([...lines]);
          }}>X</span>
        </div>
      ))}
      <div>Total: {total + shipping} EGP</div> {/* [8] no number formatting; [9] shipping 60 for an empty cart */}
    </div>
  );
}
