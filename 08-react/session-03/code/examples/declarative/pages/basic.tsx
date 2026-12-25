import { Link, useLocation } from "react-router";

export function HomePage() {
  return (
    <>
      <h1>ShopLite</h1>
      <p>Desk upgrades, delivered across Egypt.</p>
      <p><Link to="/products">Shop all products</Link> · <Link to="/products?category=Audio&sort=price-asc">Audio, cheapest first</Link></p>
    </>
  );
}

export function NotFoundPage() {
  const location = useLocation();
  return (
    <>
      <h1>Page not found</h1>
      <p>There's no page at <code>{location.pathname}</code>.</p>
      <p><Link to="/">Go to the home page</Link></p>
    </>
  );
}
