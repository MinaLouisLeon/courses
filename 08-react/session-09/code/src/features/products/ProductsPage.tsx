import { Link, useSearchParams } from "react-router";
import { formatEGP } from "../../components/format.ts";
import { ErrorMessage, Loading } from "../../components/Status.tsx";
import { useProducts } from "./queries.ts";

export function ProductsPage() {
  const [params, setParams] = useSearchParams(); // the search lives in the URL: shareable, survives a refresh
  const q = params.get("q") ?? "";
  const { data: products, isPending, isError, error, refetch, isPlaceholderData } = useProducts(q);

  return (
    <>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h1>Products</h1>
        <Link to="/products/new" className="button primary">New product</Link>
      </div>
      <search>
        <label>
          Search{" "}
          <input
            type="search"
            value={q}
            onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
          />
        </label>
      </search>
      {isPending ? (
        <Loading label="Loading products…" />
      ) : isError ? (
        <ErrorMessage error={error} onRetry={() => void refetch()} />
      ) : products.length === 0 ? (
        <p>No products match “{q}”.</p>
      ) : (
        <table style={{ opacity: isPlaceholderData ? 0.6 : 1 }}>
          <caption className="hint" style={{ textAlign: "start" }}>{products.length} products</caption>
          <thead>
            <tr><th scope="col">Name</th><th scope="col">Category</th><th scope="col">Price</th><th scope="col">Stock</th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td><Link to={`/products/${p.id}`}>{p.name}</Link></td>
                <td>{p.category}</td>
                <td>{formatEGP(p.price)}</td>
                <td>{p.stock === 0 ? <span className="badge badge--out">Sold out</span> : p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
