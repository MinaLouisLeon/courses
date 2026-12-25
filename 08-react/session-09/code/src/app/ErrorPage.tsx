// The router's error boundary: unknown URLs (404) and errors thrown while rendering a route.
import { isRouteErrorResponse, Link, useRouteError } from "react-router";

export function ErrorPage() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className="content">
      <h1>{notFound ? "Page not found" : "Something went wrong"}</h1>
      <p>{notFound ? "There's no page at this address." : "Please reload the page. If it keeps happening, tell the team."}</p>
      <Link to="/products">Back to products</Link>
    </main>
  );
}
