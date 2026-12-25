// Task 01, part 1: skip re-rendering a card whose props haven't changed.
import { countRender } from "../../src/perf/renderCount.ts";
import { formatEGP, type Product } from "../../src/data/products.ts";

interface Props {
  product: Product;
  inCart: number;
  onAdd: (id: string) => void;
}

// TODO: wrap the component with memo
export function ProductCard({ product, inCart, onAdd }: Props) {
  countRender(`card:${product.id}`); // keep this line: the tests count renders with it
  return (
    <li>
      <h3>{product.name}</h3>
      <p>{formatEGP(product.price)}{inCart > 0 && ` · ${inCart} in cart`}</p>
      <button type="button" onClick={() => onAdd(product.id)}>Add {product.name}</button>
    </li>
  );
}
