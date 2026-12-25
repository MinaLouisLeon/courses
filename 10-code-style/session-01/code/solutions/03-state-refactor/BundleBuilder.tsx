// "Build a bundle": pick up to 4 items, get 10% off from 3. One reducer holds the items; everything else is
// derived during render, and dispatch always works on the latest state (so "Add two" adds two).
import { useReducer } from "react";
import { MAX_ITEMS, PRODUCTS } from "./bundle.ts";
import { bundleReducer, emptyBundle, summary } from "./bundleReducer.ts";

export function BundleBuilder() {
  const [bundle, dispatch] = useReducer(bundleReducer, emptyBundle);
  const { count, subtotal, discount, total, isFull } = summary(bundle);

  return (
    <section aria-labelledby="bundle-title">
      <h2 id="bundle-title">Build a bundle</h2>
      <ul aria-label="Products">
        {PRODUCTS.map((product) => (
          <li key={product.id}>
            {product.name}{" "}
            <button
              type="button"
              disabled={isFull}
              onClick={() => dispatch({ type: "added", productId: product.id })}
            >
              Add {product.name}
            </button>{" "}
            <button
              type="button"
              disabled={isFull}
              onClick={() => {
                dispatch({ type: "added", productId: product.id });
                dispatch({ type: "added", productId: product.id });
              }}
            >
              Add two {product.name}
            </button>
          </li>
        ))}
      </ul>
      <ol aria-label="Your bundle">
        {bundle.items.map((item, index) => (
          <li key={item.key}>
            {item.product.name}{" "}
            <button type="button" onClick={() => dispatch({ type: "removed", key: item.key })}>
              Remove {item.product.name} {index + 1}
            </button>
          </li>
        ))}
      </ol>
      <p role="status">
        {count} of {MAX_ITEMS} items · {subtotal} EGP
        {discount > 0 && ` · −${discount} EGP bundle discount`} · total {total} EGP
      </p>
    </section>
  );
}
