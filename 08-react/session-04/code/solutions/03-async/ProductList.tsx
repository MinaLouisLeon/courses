// Task 03, part 2 solution.
import { useEffect } from "react";
import { formatEGP } from "../../src/data/products.ts";
import { fetchProducts } from "./productsSlice.ts";
import { useAppDispatch, useAppSelector } from "./store.ts";

export function ProductList() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts()); // the thunk's condition stops duplicate requests
  }, [dispatch]);

  if (status === "loading") return <p role="status">Loading products…</p>;
  if (status === "failed") {
    return (
      <>
        <p role="alert">Couldn't load products: {error}</p>
        <button type="button" onClick={() => dispatch(fetchProducts())}>Try again</button>
      </>
    );
  }
  return (
    <ul aria-label="Products">
      {items.map((p) => <li key={p.id}>{p.name} · {formatEGP(p.price)}</li>)}
    </ul>
  );
}
