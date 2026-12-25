import type { Product } from "./types.ts";

// Props are typed, so <ProductCard product={...} /> must receive a real Product
type ProductCardProps = {
  product: Product;
  onAdd: (id: string) => void;
};

const formatEGP = (amount: number) => `${amount.toLocaleString("en-US")} EGP`;

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const soldOut = product.stock === 0;
  return (
    <article className="card">
      <h2>{product.name}</h2>
      <p>
        {formatEGP(product.price)} {product.was !== null && <del>{formatEGP(product.was)}</del>}
      </p>
      <button type="button" disabled={soldOut} onClick={() => onAdd(product.id)}>
        {soldOut ? "Sold out" : "Add to cart"}
      </button>
    </article>
  );
}
