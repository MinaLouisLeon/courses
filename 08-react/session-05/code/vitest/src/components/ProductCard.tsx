import { useState } from "react";
import { formatEGP, type Product } from "../data/products.ts";
import { QuantityPicker } from "./QuantityPicker.tsx";

interface Props {
  product: Product;
  onAdd: (id: string, qty: number) => void;
}

export function ProductCard({ product, onAdd }: Props) {
  const [qty, setQty] = useState(1);
  const soldOut = product.stock === 0;
  return (
    <article className="card" aria-labelledby={`p-${product.id}`}>
      <img src={`/images/products/${product.id}-400.jpg`} alt="" width={400} height={300} />
      <h3 id={`p-${product.id}`}>{product.name}</h3>
      <p className="price">
        {formatEGP(product.price)} {product.was !== null && <del>{formatEGP(product.was)}</del>}
      </p>
      {soldOut ? (
        <p className="badge badge--out">Sold out</p>
      ) : (
        <>
          <QuantityPicker value={qty} max={product.stock} label={`quantity of ${product.name}`} onChange={setQty} />{" "}
          <button type="button" className="primary" onClick={() => onAdd(product.id, qty)}>Add to cart</button>
        </>
      )}
    </article>
  );
}
