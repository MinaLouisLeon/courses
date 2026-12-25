import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { useGetProductsQuery } from "../app/api.ts";
import { Icon, type IconName } from "../components/Icon.tsx";
import { Loading } from "../components/Status.tsx";
import { ProductGrid } from "../features/products/ProductCard.tsx";

const FEATURED = ["keyboard", "headphones", "lamp"];
const WHY: readonly [IconName, string, string][] = [
  ["truck", "Fast delivery", "1–2 days in Cairo, Alexandria and Giza, 3–5 days everywhere else."],
  ["arrow-counterclockwise", "14-day returns", "Changed your mind? Send it back for free."],
  ["shield-check", "Real warranty", "Every product has at least a one-year local warranty."],
  ["wallet2", "Pay your way", "Card, mobile wallet or cash on delivery."],
];

function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "invalid" | "done">("idle");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState(/^\S+@\S+\.\S+$/.test(email.trim()) ? "done" : "invalid");
  }
  return (
    <section className="bg-body-tertiary rounded-3 p-4 mt-5" aria-labelledby="newsletter">
      <h2 id="newsletter" className="h4">Get our weekly deals</h2>
      {state === "done" ? (
        <p className="mb-0" role="status">Thanks! Look out for our first email.</p>
      ) : (
        <form className="row g-2 align-items-start" noValidate onSubmit={submit}>
          <div className="col-sm-8 col-lg-6">
            <label htmlFor="news-email" className="visually-hidden">Email address</label>
            <input
              id="news-email"
              type="email"
              autoComplete="email"
              placeholder="Email address"
              className={`form-control${state === "invalid" ? " is-invalid" : ""}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={state === "invalid" || undefined}
              aria-describedby="news-help"
            />
            <div id="news-help" className={state === "invalid" ? "invalid-feedback d-block" : "form-text"}>
              {state === "invalid" ? "Enter a valid email address." : "One email a week. Unsubscribe any time."}
            </div>
          </div>
          <div className="col-sm-4 col-lg-2 d-grid">
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </div>
        </form>
      )}
    </section>
  );
}

export function HomePage() {
  const { data: products = [], isLoading } = useGetProductsQuery();
  const featured = FEATURED.map((id) => products.find((p) => p.id === id)).filter((p) => p !== undefined);
  return (
    <>
      <title>ShopLite · Desk upgrades, delivered across Egypt</title>
      <meta name="description" content="Keyboards, mice, headphones and desk accessories, delivered to every governorate in Egypt." />
      <section aria-labelledby="hero-title" className="hero mb-5">
        <picture>
          <source media="(min-width: 768px)" type="image/webp" srcSet="/images/hero-1600.webp" />
          <source media="(min-width: 768px)" srcSet="/images/hero-1600.jpg" />
          <source type="image/webp" srcSet="/images/hero-800.webp" />
          <img src="/images/hero-800.jpg" className="img-fluid w-100 rounded-4" alt="" width="800" height="320" fetchPriority="high" />
        </picture>
        <div className="text-center text-md-start py-4 col-lg-8">
          <h1 id="hero-title" className="display-5 fw-bold">Desk upgrades, delivered across Egypt</h1>
          <p className="lead">Keyboards, mice, headphones and everything in between. Free delivery on orders of 1,000 EGP or more.</p>
          <Link className="btn btn-primary btn-lg" to="/products">Shop all products</Link>
        </div>
      </section>

      <section aria-labelledby="featured">
        <div className="d-flex justify-content-between align-items-baseline">
          <h2 id="featured">Featured products</h2>
          <Link to="/products">See all products</Link>
        </div>
        {isLoading ? <Loading label="Loading products…" /> : <ProductGrid products={featured} />}
      </section>

      <section className="mt-5" aria-labelledby="why">
        <h2 id="why">Why shop with ShopLite?</h2>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
          {WHY.map(([icon, title, text]) => (
            <div className="col" key={title}>
              <Icon name={icon} className="fs-2 text-primary-emphasis mb-2" />
              <h3 className="h5">{title}</h3>
              <p className="mb-0">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <Newsletter />
    </>
  );
}
