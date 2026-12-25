// Loaded on demand with React.lazy: a separate JavaScript file in the build (check dist/assets after npm run build).
import { formatEGP, PRODUCTS } from "../../../src/data/products.ts";

export default function AdminPage() {
  return (
    <>
      <h1>Store admin</h1>
      <table>
        <caption>Stock</caption>
        <thead><tr><th scope="col">Product</th><th scope="col">Price</th><th scope="col">Stock</th></tr></thead>
        <tbody>
          {PRODUCTS.map((p) => (
            <tr key={p.id}><th scope="row">{p.name}</th><td>{formatEGP(p.price)}</td><td>{p.stock}</td></tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
