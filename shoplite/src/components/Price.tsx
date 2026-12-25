import { formatEGP } from "../lib/money.ts";
import type { Product } from "../lib/types.ts";

/** The price, with the old price struck through when the product is on sale. */
export function Price({ product, className = "" }: { product: Pick<Product, "price" | "was">; className?: string }) {
  return (
    <p className={`price fw-bold mb-0 ${className}`.trim()}>
      {product.was === null ? (
        formatEGP(product.price)
      ) : (
        <>
          <ins>{formatEGP(product.price)}</ins>{" "}
          <del>
            <span className="visually-hidden">Was </span>
            {formatEGP(product.was)}
          </del>
        </>
      )}
    </p>
  );
}

/** "Out of stock" or "Only 8 left"; nothing when there's plenty. */
export function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) return <span className="badge text-bg-secondary">Out of stock</span>;
  if (stock < 10) return <span className="badge text-bg-warning">Only {stock} left</span>;
  return null;
}
