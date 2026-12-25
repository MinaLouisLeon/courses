import { Link } from "react-router";

/** The 404 page (path "*"), also shown for a product id that doesn't exist. */
export function NotFoundPage({ what = "page" }: { what?: "page" | "product" | "order" }) {
  return (
    <div className="py-4">
      <title>Not found · ShopLite</title>
      <meta name="robots" content="noindex" />
      <h1>We can't find that {what}</h1>
      <p>It may have moved, or the address may have a typo.</p>
      <div className="d-flex flex-wrap gap-2">
        <Link className="btn btn-primary" to="/products">Browse all products</Link>
        <Link className="btn btn-outline-secondary" to="/">Home page</Link>
      </div>
    </div>
  );
}
