// Server-side rendered: the loader runs on the server for every request, and its data is in the HTML.
import { Link } from "react-router";
import type { Route } from "./+types/home";
import { formatEGP, PRODUCTS } from "../data/products.ts";
import { liveStock } from "../data/stock.server.ts";

export function meta(): Route.MetaDescriptors {
  return [
    { title: "ShopLite · Desk gear delivered across Egypt" },
    { name: "description", content: "Keyboards, mice, lamps and bags. Free delivery from 1,000 EGP." },
  ];
}

export async function loader() {
  return { stock: await liveStock(), renderedAt: new Date().toISOString() };
}

// Cache at the CDN for 60 s, then serve the old page while a new one is rendered (stale-while-revalidate)
export function headers(): HeadersInit {
  return { "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300" };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <main>
      <h1>Products</h1>
      <p className="hint">Rendered on the server at {new Date(loaderData.renderedAt).toLocaleTimeString("en-GB", { timeZone: "Africa/Cairo" })} (Cairo).</p>
      <ul className="grid">
        {PRODUCTS.map((p) => (
          <li key={p.id} className="card">
            <img src={`/images/products/${p.id}-400.jpg`} width={400} height={300} alt="" />
            <h2><Link to={`/products/${p.id}`}>{p.name}</Link></h2>
            <p>{formatEGP(p.price)} · {loaderData.stock[p.id] === 0 ? "Sold out" : `${loaderData.stock[p.id]} in stock`}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
