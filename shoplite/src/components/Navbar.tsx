// The navbar on every page. NavLink adds .active and aria-current="page" to the current page's link.
// Below lg the links collapse behind the menu button (React state instead of Bootstrap's collapse script).
import { useState, type FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router";
import { useAppSelector } from "../app/hooks.ts";
import { selectCartCount } from "../features/cart/cartSlice.ts";
import { selectWishlistCount } from "../features/wishlist/wishlistSlice.ts";
import { selectUser } from "../features/auth/authSlice.ts";
import { ThemeMenu } from "../features/theme/ThemeMenu.tsx";
import { Icon } from "./Icon.tsx";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/products", label: "Products", end: false },
  { to: "/about", label: "About", end: false },
  { to: "/contact", label: "Contact", end: false },
];

const navClass = ({ isActive }: { isActive: boolean }) => `nav-link${isActive ? " active" : ""}`;

// The navbar passes key={the search in the address}: when the address changes, React starts a fresh form
// with the new text, instead of an effect copying the address into state
function SearchForm({ current }: { current: string }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { pathname } = useLocation();
  const [q, setQ] = useState(current);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = new URLSearchParams(pathname === "/products" ? params : undefined);
    if (q.trim()) next.set("q", q.trim());
    else next.delete("q");
    navigate({ pathname: "/products", search: next.toString() ? `?${next}` : "" });
  }

  return (
    <form role="search" className="my-2 my-lg-0 me-lg-3" onSubmit={onSubmit}>
      <div className="input-group">
        <label htmlFor="site-search" className="visually-hidden">
          Search products
        </label>
        <input id="site-search" type="search" className="form-control" placeholder="Search products" value={q} onChange={(e) => setQ(e.target.value)} />
        <button type="submit" className="btn btn-outline-light" aria-label="Search">
          <Icon name="search" />
        </button>
      </div>
    </form>
  );
}

export function Navbar() {
  const count = useAppSelector(selectCartCount);
  const wished = useAppSelector(selectWishlistCount);
  const user = useAppSelector(selectUser);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [params] = useSearchParams();
  const current = location.pathname === "/products" ? (params.get("q") ?? "") : "";
  // Close the menu after navigating: adjust state while rendering when the location changes (no effect needed)
  const [seen, setSeen] = useState(location.key);
  if (seen !== location.key) {
    setSeen(location.key);
    setOpen(false);
  }

  const items = `${count} ${count === 1 ? "item" : "items"}`;
  return (
    <header>
      <nav className="navbar navbar-expand-lg bg-dark sticky-top" data-bs-theme="dark" aria-label="Main">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img src="/images/logo.svg" alt="ShopLite home" width="140" height="34" />
          </Link>
          <NavLink className="btn btn-primary btn-sm d-lg-none ms-auto me-2" to="/cart" aria-label={`Cart, ${items}`}>
            <Icon name="cart3" /> {count}
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="site-nav"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className={`collapse navbar-collapse ${open ? "show" : ""}`} id="site-nav">
            <ul className="navbar-nav me-auto">
              {LINKS.map((link) => (
                <li key={link.to} className="nav-item">
                  <NavLink className={navClass} to={link.to} end={link.end}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <SearchForm key={current} current={current} />
            <ul className="navbar-nav align-items-lg-center">
              <ThemeMenu />
              <li className="nav-item">
                <NavLink className={(state) => `${navClass(state)} text-nowrap`} to="/wishlist" aria-label={`Saved for later, ${wished}`}>
                  <Icon name="heart" /> <span className="d-lg-none d-xl-inline">Saved </span>
                  <span className="badge text-bg-secondary">{wished}</span>
                </NavLink>
              </li>
              <li className="nav-item">
                {user ? (
                  <NavLink className={(state) => `${navClass(state)} text-nowrap`} to="/account" aria-label={`Your account, ${user.name}`}>
                    <Icon name="person" /> {user.name.split(" ")[0]}
                  </NavLink>
                ) : (
                  <NavLink className={(state) => `${navClass(state)} text-nowrap`} to="/login">
                    <Icon name="person" /> Sign in
                  </NavLink>
                )}
              </li>
              <li className="nav-item d-none d-lg-block ms-lg-2">
                <NavLink className="btn btn-primary text-nowrap" to="/cart" aria-label={`Cart, ${items}`}>
                  <Icon name="cart3" /> Cart <span className="badge text-bg-dark">{count}</span>
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
