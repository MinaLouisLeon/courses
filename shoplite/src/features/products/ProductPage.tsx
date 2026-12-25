// One product: /products/:id. The data comes from RTK Query (often already cached by the card's prefetch).
import { useState } from "react";
import { Link, useParams } from "react-router";
import { isNotFound, toProblem, useGetProductQuery, useGetProductsQuery } from "../../app/api.ts";
import { useAppDispatch, useAppSelector } from "../../app/hooks.ts";
import { Accordion } from "../../components/Accordion.tsx";
import { Reviews } from "../reviews/Reviews.tsx";
import { Breadcrumb } from "../../components/Breadcrumb.tsx";
import { Icon } from "../../components/Icon.tsx";
import { Modal } from "../../components/Modal.tsx";
import { Price, StockBadge } from "../../components/Price.tsx";
import { ProductImage } from "../../components/ProductImage.tsx";
import { ErrorAlert, Loading } from "../../components/Status.tsx";
import { MAX_QTY } from "../../lib/cart.ts";
import { deliveryDays, deliveryFee, FAR_FEE, FREE_FROM, GOVERNORATES, isGovernorate, NEAR_FEE } from "../../lib/delivery.ts";
import { formatEGP } from "../../lib/money.ts";
import { slugify } from "../../lib/products.ts";
import { itemAdded, selectLines } from "../cart/cartSlice.ts";
import { notified } from "../ui/uiSlice.ts";
import { WishlistButton } from "../wishlist/WishlistButton.tsx";
import { NotFoundPage } from "../../pages/NotFoundPage.tsx";
import { ProductGrid } from "./ProductCard.tsx";
import type { Governorate, Product } from "../../lib/types.ts";

export function DeliveryPolicy() {
  return (
    <>
      <p>
        <strong>Delivery:</strong> 1–2 working days to Cairo, Alexandria and Giza ({formatEGP(NEAR_FEE)}), 3–5 days to other governorates (
        {formatEGP(FAR_FEE)}). Free on orders of {formatEGP(FREE_FROM)} or more.
      </p>
      <p className="mb-0">
        <strong>Returns:</strong> you have 14 days to return any product in its original box. We collect it for free.
      </p>
    </>
  );
}

function BuyBox({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const inCart = useAppSelector(selectLines).find((l) => l.id === product.id)?.qty ?? 0;
  const max = Math.min(MAX_QTY - inCart, product.stock - inCart);
  const [qty, setQty] = useState(1);
  const [governorate, setGovernorate] = useState<Governorate | "">("");
  const [policy, setPolicy] = useState(false);

  function add() {
    dispatch(itemAdded({ id: product.id, qty }));
    dispatch(notified({ text: `Added ${qty} × ${product.name} to your cart.`, link: { to: "/cart", label: "View cart" } }));
    setQty(1);
  }

  return (
    <div className="card product-buy sticky-md-top">
      <div className="card-body vstack gap-3">
        <div className="d-flex align-items-center gap-2">
          <Price product={product} className="fs-3" />
          <StockBadge stock={product.stock} />
        </div>
        <p className="mb-0">{product.description}</p>
        {product.stock === 0 ? (
          <p className="alert alert-secondary mb-0">Out of stock. Save it for later and check back soon.</p>
        ) : max <= 0 ? (
          <p className="alert alert-info mb-0">
            You have {inCart} in your <Link to="/cart">cart</Link>, the most you can order.
          </p>
        ) : (
          <div className="d-flex flex-wrap align-items-end gap-2">
            <div>
              <label htmlFor="qty" className="form-label">Quantity</label>
              <select id="qty" className="form-select qty-input" value={Math.min(qty, max)} onChange={(e) => setQty(Number(e.target.value))}>
                {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </div>
            <button type="button" className="btn btn-primary" onClick={add}>
              <Icon name="cart3" /> Add to cart
            </button>
            <WishlistButton product={product} className="btn-lg-sm" />
          </div>
        )}
        <div>
          <label htmlFor="estimate" className="form-label">Delivery estimate</label>
          <select id="estimate" className="form-select" value={governorate} onChange={(e) => setGovernorate(isGovernorate(e.target.value) ? e.target.value : "")} aria-describedby="estimate-result">
            <option value="">Choose your governorate</option>
            {GOVERNORATES.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          <p id="estimate-result" className="form-text mb-0" aria-live="polite">
            {governorate === ""
              ? "Delivery in 1–5 days, depending on where you live."
              : `${deliveryDays(governorate)} days to ${governorate}, ${deliveryFee(governorate, product.price * qty) === 0 ? "free delivery" : formatEGP(deliveryFee(governorate, product.price * qty))}.`}
          </p>
        </div>
        <button type="button" className="btn btn-link px-0 align-self-start" onClick={() => setPolicy(true)}>
          <Icon name="truck" /> Delivery and returns
        </button>
        <Modal open={policy} onClose={() => setPolicy(false)} title="Delivery and returns">
          <DeliveryPolicy />
        </Modal>
      </div>
    </div>
  );
}

export function ProductPage() {
  const { id = "" } = useParams();
  const { data: product, isLoading, isError, error, refetch } = useGetProductQuery(id);
  const { data: all = [] } = useGetProductsQuery();

  if (isLoading) return <Loading label="Loading the product…" />;
  if (isNotFound(error)) return <NotFoundPage what="product" />;
  if (isError || !product) return <ErrorAlert onRetry={refetch}>{toProblem(error).message}</ErrorAlert>;

  const related = [...all.filter((p) => p.id !== product.id && p.category === product.category), ...all.filter((p) => p.category !== product.category)].slice(0, 3);
  const specs = Object.entries(product.specs);

  return (
    <>
      <title>{`${product.name} · ShopLite`}</title>
      <meta name="description" content={product.short} />
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Products", to: "/products" }, { label: product.category, to: `/products?category=${slugify(product.category)}` }, { label: product.name }]} />
      <div className="row g-4 align-items-start">
        <div className="col-md-6">
          <ProductImage product={product} size={800} sizes="(min-width: 768px) 50vw, 100vw" priority className="img-fluid rounded-3 bg-body-tertiary" />
        </div>
        <div className="col-md-6">
          <p className="text-body-secondary mb-1">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="lead">{product.short}</p>
          <BuyBox key={product.id} product={product} />
        </div>
      </div>

      <section className="mt-5" aria-labelledby="details">
        <h2 id="details">Details</h2>
        <Accordion
          items={[
            {
              title: "Specifications",
              content: (
                <table className="table table-sm mb-0">
                  <caption className="visually-hidden">{product.name} specifications</caption>
                  <tbody>
                    {specs.map(([name, value]) => (
                      <tr key={name}>
                        <th scope="row">{name}</th>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ),
            },
            { title: "How long does delivery take?", content: <DeliveryPolicy /> },
            { title: "Can I pay cash on delivery?", content: <p className="mb-0">Yes, for orders up to 5,000 EGP. Larger orders are paid by card.</p> },
          ]}
        />
      </section>

      <Reviews product={product} />

      {related.length > 0 && (
        <section className="mt-5" aria-labelledby="related">
          <h2 id="related">You may also like</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </>
  );
}
