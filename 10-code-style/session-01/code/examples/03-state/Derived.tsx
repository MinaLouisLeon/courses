// Derived state: anything you can work out from props or other state is calculated during render, not stored.
// QuantityWithEffect copies the total into state and keeps it "in sync" with an effect: an extra render after every
// change, a moment where the screen is wrong, and a lint error (react-hooks/set-state-in-effect).
import { useEffect, useState } from "react";

const PRICE = 650;

export function QuantityWithEffect() {
  const [qty, setQty] = useState(1);
  const [total, setTotal] = useState(PRICE);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the anti-pattern, kept to measure it
    setTotal(qty * PRICE);
  }, [qty]);
  return <Quantity qty={qty} total={total} onChange={setQty} />;
}

export function QuantityDerived() {
  const [qty, setQty] = useState(1);
  const total = qty * PRICE; // nothing to keep in sync
  return <Quantity qty={qty} total={total} onChange={setQty} />;
}

function Quantity({
  qty,
  total,
  onChange,
}: {
  qty: number;
  total: number;
  onChange: (qty: number) => void;
}) {
  return (
    <p>
      <button type="button" onClick={() => onChange(qty + 1)}>
        One more
      </button>{" "}
      {qty} × {PRICE} EGP = <output aria-label="Total">{total} EGP</output>
    </p>
  );
}
