// Function components: small pieces composed into bigger ones.
import { formatEGP } from "../../src/data/products.js";

export function Price({ price, was = null }) {
  return (
    <p className="price">
      {formatEGP(price)}
      {was !== null && was > price && <del>{formatEGP(was)}</del>}
    </p>
  );
}

export function StockBadge({ stock }) {
  if (stock === 0) return <span className="badge badge--out">Sold out</span>;
  if (stock <= 10) return <span className="badge badge--low">Only {stock} left</span>;
  return <span className="badge">In stock</span>;
}

export function ProductCard({ product }) {
  return (
    <article className="card">
      <img src={`/images/products/${product.id}-400.jpg`} alt="" width={400} height={300} />
      <h3 className="h6">{product.name}</h3>
      <Price price={product.price} was={product.was} />
      <StockBadge stock={product.stock} />
    </article>
  );
}
