// Task 01 solution.
import { Fragment } from "react";
import { formatEGP } from "../../src/data/products.js";

export function StockNote({ stock }) {
  if (stock > 10) return null;
  if (stock === 0) return <p className="note note--out">Sold out</p>;
  return <p className="note">Hurry, only {stock} left</p>;
}

export function ProductList({ products, emptyText = "No products match." }) {
  if (products.length === 0) return <p>{emptyText}</p>;
  return (
    <ul aria-label="Products">
      {products.map((p) => (
        <li key={p.id}>
          <strong>{p.name}</strong> {formatEGP(p.price)}
          <StockNote stock={p.stock} />
        </li>
      ))}
    </ul>
  );
}

export function ProductGroups({ products }) {
  const groups = Object.groupBy(products, (p) => p.category); // keeps first-appearance order
  return (
    <dl aria-label="By category">
      {Object.entries(groups).map(([category, items]) => (
        <Fragment key={category}>
          <dt>{category}</dt>
          {items.map((p) => <dd key={p.id}>{p.name}</dd>)}
        </Fragment>
      ))}
    </dl>
  );
}
