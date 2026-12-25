// Task 01, part 1 solution.
import { memo } from "react";
import { countRender } from "../../src/perf/renderCount.ts";
import { formatEGP, type Product } from "../../src/data/products.ts";

interface Props {
  product: Product;
  inCart: number;
  onAdd: (id: string) => void;
}

export const ProductCard = memo(function ProductCard({ product, inCart, onAdd }: Props) {
  countRender(`card:${product.id}`);
  return (
    <li>
      <h3>{product.name}</h3>
      <p>{formatEGP(product.price)}{inCart > 0 && ` · ${inCart} in cart`}</p>
      <button type="button" onClick={() => onAdd(product.id)}>Add {product.name}</button>
    </li>
  );
});
