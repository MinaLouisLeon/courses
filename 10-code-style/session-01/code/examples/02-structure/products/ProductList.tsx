// Presentational: given products, show them. No state, no fetching: the same list works on any page and in tests.
import type { Product } from "./products.ts";

const egp = new Intl.NumberFormat("en-EG", {
  style: "currency",
  currency: "EGP",
  maximumFractionDigits: 0,
});

export function ProductList({ products }: { products: readonly Product[] }) {
  if (products.length === 0) return <p>No products match.</p>;
  return (
    <ul aria-label="Products">
      {products.map((product) => (
        <li key={product.id}>
          {product.name} <span>{egp.format(product.price)}</span>
        </li>
      ))}
    </ul>
  );
}
