// Statically generated: react-router.config.ts prerenders every product at build time.
import { data, Link } from "react-router";
import type { Route } from "./+types/product";
import { formatEGP, PRODUCTS } from "../data/products.ts";

export async function loader({ params }: Route.LoaderArgs) {
  const product = PRODUCTS.find((p) => p.id === params.id);
  if (!product) throw data("Product not found", { status: 404 }); // the ErrorBoundary in root.tsx shows it
  return { product };
}

export function meta({ loaderData }: Route.MetaArgs): Route.MetaDescriptors {
  if (!loaderData) return [{ title: "Not found · ShopLite" }];
  const { product } = loaderData;
  return [
    { title: `${product.name} · ShopLite` },
    { name: "description", content: product.description },
    { property: "og:title", content: product.name }, // shared links show a title and a picture
    { property: "og:image", content: `/images/products/${product.id}-800.jpg` },
  ];
}

export default function Product({ loaderData }: Route.ComponentProps) {
  const { product } = loaderData;
  return (
    <main>
      <p><Link to="/">← Products</Link></p>
      <h1>{product.name}</h1>
      <img src={`/images/products/${product.id}-800.jpg`} width={800} height={600} alt={product.name} style={{ maxWidth: "100%", height: "auto" }} />
      <p><strong>{formatEGP(product.price)}</strong>{product.was && <del> {formatEGP(product.was)}</del>}</p>
      <p>{product.description}</p>
      <p className="hint">This page is a file built at deploy time: it loads instantly from a CDN and is easy for search engines.</p>
    </main>
  );
}
