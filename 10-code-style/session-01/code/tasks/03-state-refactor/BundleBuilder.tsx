// "Build a bundle": pick up to 4 items, get 10% off from 3. It looks fine, but its state is copied around with
// an effect, and three of its tests fail. ESLint knows why.
import { useEffect, useState } from "react";
import { DISCOUNT_FROM, DISCOUNT_RATE, MAX_ITEMS, PRODUCTS, type Product } from "./bundle.ts";

export function BundleBuilder() {
  const [items, setItems] = useState<Product[]>([]);
  const [count, setCount] = useState(0);
  const [subtotal, setSubtotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [isFull, setIsFull] = useState(false);

  useEffect(() => {
    const newSubtotal = items.reduce((sum, item) => sum + item.price, 0);
    setCount(items.length);
    setSubtotal(newSubtotal);
    setDiscount(count >= DISCOUNT_FROM ? Math.round(newSubtotal * DISCOUNT_RATE) : 0);
    setIsFull(items.length >= MAX_ITEMS);
  }, [items]);

  function add(product: Product) {
    if (items.length >= MAX_ITEMS) return;
    setItems([...items, product]);
  }

  function addTwo(product: Product) {
    add(product);
    add(product);
  }

  function remove(index: number) {
    setItems(items.filter((_, i) => i !== index));
  }

  return (
    <section aria-labelledby="bundle-title">
      <h2 id="bundle-title">Build a bundle</h2>
      <ul aria-label="Products">
        {PRODUCTS.map((product) => (
          <li key={product.id}>
            {product.name}{" "}
            <button type="button" disabled={isFull} onClick={() => add(product)}>
              Add {product.name}
            </button>{" "}
            <button type="button" disabled={isFull} onClick={() => addTwo(product)}>
              Add two {product.name}
            </button>
          </li>
        ))}
      </ul>
      <ol aria-label="Your bundle">
        {items.map((item, index) => (
          <li key={index}>
            {item.name}{" "}
            <button type="button" onClick={() => remove(index)}>
              Remove {item.name} {index + 1}
            </button>
          </li>
        ))}
      </ol>
      <p role="status">
        {count} of {MAX_ITEMS} items · {subtotal} EGP
        {discount > 0 && ` · −${discount} EGP bundle discount`} · total {subtotal - discount} EGP
      </p>
    </section>
  );
}
