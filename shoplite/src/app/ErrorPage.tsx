// Shown by the router when a page throws while rendering (errorElement). The navbar may be what broke, so keep it simple.
import { Link, isRouteErrorResponse, useRouteError } from "react-router";

export function ErrorPage() {
  const error = useRouteError();
  const text = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : error instanceof Error ? error.message : "Unknown error";
  return (
    <main id="main" className="container py-5">
      <title>Something went wrong · ShopLite</title>
      <h1>Something went wrong</h1>
      <p>Sorry, this page stopped working. Your cart is safe.</p>
      <p className="small text-body-secondary">Details: {text}</p>
      <Link className="btn btn-primary" to="/" reloadDocument>
        Back to the home page
      </Link>
    </main>
  );
}
