// Task 01 solution.
import { formatEGP } from "../../src/data/products.js";

export function Price({ price, was = null }) {
  const onSale = was !== null && was > price;
  return (
    <p className="price">
      {formatEGP(price)}
      {onSale && (
        <>
          {" "}<del>{formatEGP(was)}</del>{" "}
          <span className="badge badge--sale">Save {Math.round(((was - price) / was) * 100)}%</span>
        </>
      )}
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
      <h3>{product.name}</h3>
      <Price price={product.price} was={product.was} />
      <StockBadge stock={product.stock} />
      <p>{product.description}</p>
      <button type="button" disabled={product.stock === 0}>Add to cart</button>
    </article>
  );
}
