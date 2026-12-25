import { Link } from "react-router";

const CATEGORIES = [
  ["keyboards-and-mice", "Keyboards and mice"],
  ["audio", "Audio"],
  ["accessories", "Accessories"],
  ["bags", "Bags"],
] as const;

export function Footer() {
  return (
    <footer className="bg-body-tertiary border-top mt-5 py-5">
      <div className="container">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
          <section aria-labelledby="footer-shop">
            <h2 id="footer-shop" className="h6 text-uppercase">Shop</h2>
            <ul className="list-unstyled mb-0">
              {CATEGORIES.map(([slug, label]) => (
                <li key={slug}>
                  <Link to={`/products?category=${slug}`}>{label}</Link>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="footer-help">
            <h2 id="footer-help" className="h6 text-uppercase">Help</h2>
            <ul className="list-unstyled mb-0">
              <li><Link to="/contact">Contact us</Link></li>
              <li><Link to="/about#delivery">Delivery and returns</Link></li>
              <li><Link to="/admin">Store admin</Link></li>
            </ul>
          </section>
          <section aria-labelledby="footer-visit" className="col-lg-6 flex-lg-grow-1">
            <h2 id="footer-visit" className="h6 text-uppercase">Visit us</h2>
            <address className="mb-0">
              ShopLite, 12 Fouad Street, Alexandria, Egypt
              <br />
              <a href="mailto:hello@shoplite.example">hello@shoplite.example</a> · Call <a href="tel:+20312345678">+20&nbsp;3&nbsp;1234&nbsp;5678</a>
            </address>
          </section>
        </div>
        <p className="small text-body-secondary border-top pt-3 mt-4 mb-0">© 2026 ShopLite. Prices include VAT. A training project for the React Track.</p>
      </div>
    </footer>
  );
}
