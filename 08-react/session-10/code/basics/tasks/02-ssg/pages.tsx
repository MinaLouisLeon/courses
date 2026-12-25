// Given: the site's pages. Don't change this file.
import { formatEGP, type Product } from "../../src/data/products.ts";

export function HomePage({ products }: { products: Product[] }) {
  return (
    <main>
      <h1>ShopLite</h1>
      <ul>{products.map((p) => <li key={p.id}><a href={`/products/${p.id}/`}>{p.name}</a></li>)}</ul>
    </main>
  );
}

export function ProductPage({ product }: { product: Product }) {
  return (
    <main>
      <h1>{product.name}</h1>
      <p>{formatEGP(product.price)}{product.stock === 0 ? " · Sold out" : ""}</p>
      <p>{product.description}</p>
      <a href="/">All products</a>
    </main>
  );
}
