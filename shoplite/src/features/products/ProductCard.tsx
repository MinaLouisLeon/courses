// A product in a grid. The whole card is a link (.stretched-link); the wishlist button sits above it (z-2).
import { Link } from "react-router";
import { usePrefetch } from "../../app/api.ts";
import { Price, StockBadge } from "../../components/Price.tsx";
import { ProductImage } from "../../components/ProductImage.tsx";
import { WishlistButton } from "../wishlist/WishlistButton.tsx";
import type { Product } from "../../lib/types.ts";

export function ProductCard({ product, heading: Heading = "h3" }: { product: Product; heading?: "h2" | "h3" }) {
  // Start loading the product page's data when the pointer or focus arrives: it's usually ready before the click
  const prefetch = usePrefetch("getProduct");
  const warm = () => prefetch(product.id, { ifOlderThan: 60 });
  return (
    <article className="card h-100 product-card">
      <ProductImage product={product} className="card-img-top h-auto" />
      <div className="card-body">
        <Heading className="h6 card-title">
          <Link to={`/products/${product.id}`} className="stretched-link text-body text-decoration-none" onPointerEnter={warm} onFocus={warm}>
            {product.name}
          </Link>
        </Heading>
        <p className="card-text small text-body-secondary">{product.short}</p>
      </div>
      <div className="card-footer bg-transparent border-0 pt-0 d-flex flex-wrap gap-2 justify-content-between align-items-center">
        <Price product={product} />
        <StockBadge stock={product.stock} />
        <WishlistButton product={product} className="position-relative z-2 ms-auto" />
      </div>
    </article>
  );
}

/** 1, 2 and 3 columns (4 on wide screens with four=true). */
export function ProductGrid({ products, four = false, heading }: { products: readonly Product[]; four?: boolean; heading?: "h2" | "h3" }) {
  return (
    <ul className={`list-unstyled row row-cols-1 row-cols-sm-2 row-cols-lg-3 ${four ? "row-cols-xl-4" : ""} g-4`}>
      {products.map((p) => (
        <li key={p.id} className="col">
          <ProductCard product={p} heading={heading} />
        </li>
      ))}
    </ul>
  );
}
