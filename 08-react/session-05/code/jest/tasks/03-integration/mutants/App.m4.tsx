// Mutant: the search is case-sensitive. Don't fix this file: your tests must FAIL with it.
// The small ShopLite the integration tests drive: routes, a store, the API and the components together.
import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, Outlet, Route, Routes } from "react-router";
import { formatEGP } from "../../../src/data/products.ts";
import { applyCoupon, shippingFor, subtotal } from "../../../src/lib/cart.ts";
import { ProductCard } from "../../../src/components/ProductCard.tsx";
import { SearchBox } from "../../../src/components/SearchBox.tsx";
import { CouponForm } from "../../../src/components/CouponForm.tsx";
import { CheckoutForm } from "../../../src/components/CheckoutForm.tsx";
import { itemAdded, itemRemoved } from "../../../src/store/cartSlice.ts";
import { loadProducts } from "../../../src/store/productsSlice.ts";
import { selectCount, useAppDispatch, useAppSelector } from "../../../src/store/store.ts";

function Layout() {
  const count = useAppSelector(selectCount);
  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand">ShopLite</Link>
        <nav aria-label="Main">
          <NavLink to="/" end>Shop</NavLink> <NavLink to="/cart">Cart ({count})</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
    </>
  );
}

function ShopPage() {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((s) => s.products);
  const [query, setQuery] = useState("");
  const [added, setAdded] = useState("");
  const search = useCallback((q: string) => setQuery(q), []);
  useEffect(() => {
    dispatch(loadProducts());
  }, [dispatch]);

  if (status === "loading" || status === "idle") return <p role="status">Loading products…</p>;
  if (status === "failed") {
    return (
      <>
        <p role="alert">We couldn't load the products.</p>
        <button type="button" onClick={() => dispatch(loadProducts())}>Try again</button>
      </>
    );
  }
  const visible = items.filter((p) => p.name.includes(query));
  return (
    <>
      <h1>Shop</h1>
      <SearchBox onSearch={search} />
      {added && <p role="status">{added}</p>}
      {visible.length === 0 ? <p>No products match “{query}”.</p> : (
        <div className="grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={(id, qty) => {
              dispatch(itemAdded({ id, qty }));
              setAdded(`Added ${qty} × ${p.name} to your cart.`);
            }} />
          ))}
        </div>
      )}
    </>
  );
}

function CartPage() {
  const dispatch = useAppDispatch();
  const lines = useAppSelector((s) => s.cart.lines);
  const products = useAppSelector((s) => s.products.items);
  const [percent, setPercent] = useState(0);
  if (lines.length === 0) return <><h1>Your cart</h1><p>Your cart is empty. <Link to="/">Go shopping</Link></p></>;
  const sub = subtotal(lines, products);
  const discount = percent ? applyCoupon(sub, percent === 10 ? "SAVE10" : "EID20").discount : 0;
  const shipping = shippingFor(sub - discount);
  return (
    <>
      <h1>Your cart</h1>
      <ul aria-label="Cart">
        {lines.map((l) => {
          const p = products.find((x) => x.id === l.id)!;
          return (
            <li key={l.id}>
              {p.name} × {l.qty} · {formatEGP(p.price * l.qty)}{" "}
              <button type="button" onClick={() => dispatch(itemRemoved(l.id))}>Remove {p.name}</button>
            </li>
          );
        })}
      </ul>
      <CouponForm onApply={(pct) => setPercent(pct)} />
      <dl aria-label="Totals">
        <dt>Subtotal</dt><dd>{formatEGP(sub)}</dd>
        {discount > 0 && <><dt>Discount</dt><dd>−{formatEGP(discount)}</dd></>}
        <dt>Shipping</dt><dd>{shipping === 0 ? "Free" : formatEGP(shipping)}</dd>
        <dt>Total</dt><dd>{formatEGP(sub - discount + shipping)}</dd>
      </dl>
      <Link to="/checkout">Checkout</Link>
    </>
  );
}

function CheckoutPage() {
  const lines = useAppSelector((s) => s.cart.lines);
  return <><h1>Checkout</h1><CheckoutForm items={lines} onPlaced={() => {}} /></>;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<ShopPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
      </Route>
    </Routes>
  );
}
