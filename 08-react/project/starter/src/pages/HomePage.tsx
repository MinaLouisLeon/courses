// A first page that already uses RTK Query and a shared component. Rebuild milestone 5's home page from here.
import { useGetProductsQuery } from "../app/api.ts";
import { Price } from "../components/Price.tsx";

export function HomePage() {
  const { data: products = [], isLoading } = useGetProductsQuery();
  return (
    <>
      <title>ShopLite · Desk upgrades, delivered across Egypt</title>
      <h1>Desk upgrades, delivered across Egypt</h1>
      {isLoading ? (
        <p role="status">Loading products…</p>
      ) : (
        <ul>
          {products.map((p) => (
            <li key={p.id}>
              {p.name} <Price product={p} className="d-inline" />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
