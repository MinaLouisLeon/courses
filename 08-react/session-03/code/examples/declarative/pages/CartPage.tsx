import { Link, useLocation } from "react-router";

export function CartPage() {
  // Navigation state: data passed with navigate(…, { state }) — not in the URL, lost on reload
  const location = useLocation();
  const added = (location.state as { added?: string } | null)?.added;
  return (
    <>
      <h1>Your cart</h1>
      {added && <p role="status">Added {added} to your cart.</p>}
      <p>The real cart arrives with Redux in Session 4. <Link to="/products">Keep shopping</Link></p>
    </>
  );
}
