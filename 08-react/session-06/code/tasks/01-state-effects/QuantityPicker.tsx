// Task 01, part 2: a quantity picker with "+1", "+5" and "Max" buttons.
// "+5" must call addOne() five times (keep that loop) and still add exactly 5. Never go above `max`.
// While this component is on the page, the tab title is "<productName> × <qty> · ShopLite";
// when it unmounts, the title goes back to what it was before.
import { useState } from "react";

interface Props {
  productName: string;
  max: number;
}

export function QuantityPicker({ productName, max }: Props) {
  const [qty, setQty] = useState(1);

  function addOne() {
    setQty(qty + 1); // TODO: a functional update that also respects max
  }
  function addFive() {
    for (let i = 0; i < 5; i++) addOne();
  }

  // TODO: an effect for document.title, with a cleanup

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
