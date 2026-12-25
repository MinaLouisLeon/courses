// Task 02, part 3 solution: connected components.
import { formatEGP, PRODUCTS } from "../../src/data/products.ts";
import { cartCleared, itemAdded, itemRemoved, quantityChanged } from "./cartSlice.ts";
import { selectCount, selectLines, selectSubtotal } from "./selectors.ts";
import { useAppDispatch, useAppSelector } from "./store.ts";

export function AddToCartButton({ productId }: { productId: string }) {
  const dispatch = useAppDispatch();
  const soldOut = (PRODUCTS.find((p) => p.id === productId)?.stock ?? 0) === 0;
  return (
    <button type="button" disabled={soldOut} onClick={() => dispatch(itemAdded(productId))}>
      {soldOut ? "Sold out" : "Add to cart"}
    </button>
  );
}

export function CartSummary() {
  const dispatch = useAppDispatch();
  const count = useAppSelector(selectCount);
  const lines = useAppSelector(selectLines);
  const subtotal = useAppSelector(selectSubtotal);

  return (
    <section aria-label="Cart">
      <h2>Cart: {count} {count === 1 ? "item" : "items"} · {formatEGP(subtotal)}</h2>
      {lines.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {lines.map(({ product, qty, lineTotal }) => (
              <li key={product.id}>
                {product.name}{" "}
                <input
                  type="number"
                  min={0}
                  aria-label={`Quantity for ${product.name}`}
                  value={qty}
                  onChange={(e) => dispatch(quantityChanged({ id: product.id, qty: Number(e.target.value) }))}
                />{" "}
                {formatEGP(lineTotal)}{" "}
                <button type="button" onClick={() => dispatch(itemRemoved(product.id))}>Remove {product.name}</button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => dispatch(cartCleared())}>Clear cart</button>
        </>
      )}
    </section>
  );
}
