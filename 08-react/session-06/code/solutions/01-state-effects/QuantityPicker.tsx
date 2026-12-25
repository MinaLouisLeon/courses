// Task 01, part 2 solution.
import { useEffect, useState } from "react";

interface Props {
  productName: string;
  max: number;
}

export function QuantityPicker({ productName, max }: Props) {
  const [qty, setQty] = useState(1);

  function addOne() {
    setQty((q) => Math.min(q + 1, max)); // each call starts from the result of the one before
  }
  function addFive() {
    for (let i = 0; i < 5; i++) addOne();
  }

  useEffect(() => {
    const previous = document.title;
    document.title = `${productName} × ${qty} · ShopLite`;
    return () => {
      document.title = previous;
    };
  }, [productName, qty]);

  return (
    <div>
      <p>
        {productName}: <output aria-label="Quantity">{qty}</output>
      </p>
      <button type="button" onClick={addOne}>+1</button>
      <button type="button" onClick={addFive}>+5</button>
      <button type="button" onClick={() => setQty(max)}>Max</button>
    </div>
  );
}
