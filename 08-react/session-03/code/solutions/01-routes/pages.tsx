// Given: the pages. Don't change this file.
import { useLocation } from "react-router";

export function HomePage() {
  return <h1>ShopLite</h1>;
}

export function ProductsPage() {
  return <h1>All products</h1>;
}

export function CartPage() {
  return <h1>Your cart</h1>;
}

export function NotFoundPage() {
  const { pathname } = useLocation();
  return (
    <>
      <h1>Page not found</h1>
      <p>Nothing at {pathname}.</p>
    </>
  );
}
