// The cart. Lines come from Redux, products from RTK Query; selectCartRows joins them.
import { Link } from "react-router";
import { toProblem, useGetProductsQuery } from "../../app/api.ts";
import { useAppDispatch, useAppSelector } from "../../app/hooks.ts";
import { Breadcrumb } from "../../components/Breadcrumb.tsx";
import { Icon } from "../../components/Icon.tsx";
import { ErrorAlert, Loading } from "../../components/Status.tsx";
import { MAX_QTY } from "../../lib/cart.ts";
import { FREE_FROM, NEAR_FEE } from "../../lib/delivery.ts";
import { formatEGP } from "../../lib/money.ts";
import { itemRemoved, quantitySet, removalUndone, selectCartRows, selectLastRemoved, selectLines } from "./cartSlice.ts";
import { ProductImage } from "../../components/ProductImage.tsx";

export function CartPage() {
  const dispatch = useAppDispatch();
  const { data: products = [], isLoading, isError, error, refetch } = useGetProductsQuery();
  const lines = useAppSelector(selectLines);
  const rows = useAppSelector((state) => selectCartRows(state, products));
  const lastRemoved = useAppSelector(selectLastRemoved);
  const removedName = products.find((p) => p.id === lastRemoved?.line.id)?.name;
  const subtotal = rows.reduce((sum, row) => sum + row.total, 0);
  const missing = isLoading ? 0 : lines.length - rows.length;

  return (
    <>
      <title>Your cart · ShopLite</title>
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
      <h1>Your cart</h1>

      {/* Always in the page, so screen readers announce the message when it appears */}
      <div aria-live="polite">
        {lastRemoved && (
          <div className="alert alert-secondary d-flex flex-wrap align-items-center gap-2">
            <span className="me-auto">Removed {removedName ?? "an item"}.</span>
            <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => dispatch(removalUndone())}>
              <Icon name="arrow-counterclockwise" /> Undo
            </button>
          </div>
        )}
      </div>

      {isLoading && <Loading label="Loading your cart…" />}
      {isError && <ErrorAlert onRetry={refetch}>{toProblem(error).message}</ErrorAlert>}
      {missing > 0 && <p className="alert alert-warning">Some items in your cart aren't sold any more, so we left them out.</p>}

      {!isLoading && !isError && rows.length === 0 && (
        <div className="text-center py-5">
          <p className="lead">Your cart is empty.</p>
          <Link className="btn btn-primary" to="/products">Browse products</Link>
        </div>
      )}

      {rows.length > 0 && (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="table-responsive position-relative">{/* contains the visually hidden labels (milestone 5 lesson) */}
              <table className="table align-middle cart-table">
                <caption className="visually-hidden">Products in your cart</caption>
                <thead>
                  <tr>
                    <th scope="col">Product</th>
                    <th scope="col">Price</th>
                    <th scope="col">Quantity</th>
                    <th scope="col">Total</th>
                    <th scope="col"><span className="visually-hidden">Remove</span></th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => {
                    const max = Math.min(MAX_QTY, row.product.stock);
                    return (
                      <tr key={row.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <ProductImage product={row.product} sizes="4rem" className="rounded cart-thumb h-auto" />
                            <Link to={`/products/${row.id}`}>{row.product.name}</Link>
                          </div>
                        </td>
                        <td>{formatEGP(row.product.price)}</td>
                        <td>
                          <label htmlFor={`qty-${row.id}`} className="visually-hidden">Quantity of {row.product.name}</label>
                          {/* A select, not a number box: while someone clears a number box to retype it, the value is
                              briefly empty, which a controlled input can't show without accepting invalid quantities */}
                          <select id={`qty-${row.id}`} className="form-select" value={row.qty} onChange={(e) => dispatch(quantitySet({ id: row.id, qty: Number(e.target.value) }))}>
                            {Array.from({ length: Math.max(max, row.qty) }, (_, i) => i + 1).map((n) => (
                              <option key={n}>{n}</option>
                            ))}
                          </select>
                        </td>
                        <td>{formatEGP(row.total)}</td>
                        <td>
                          <button type="button" className="btn btn-sm btn-outline-danger" aria-label={`Remove ${row.product.name}`} onClick={() => dispatch(itemRemoved(row.id))}>
                            Remove
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <aside className="col-lg-4" aria-labelledby="cart-summary">
            <div className="card">
              <div className="card-body">
                <h2 id="cart-summary" className="h5">Summary</h2>
                <dl className="row mb-2">
                  <dt className="col-6 fw-normal">Subtotal</dt>
                  <dd className="col-6 text-end fw-bold" data-testid="subtotal">{formatEGP(subtotal)}</dd>
                  <dt className="col-6 fw-normal">Delivery</dt>
                  <dd className="col-6 text-end">{subtotal >= FREE_FROM ? "Free" : `From ${formatEGP(NEAR_FEE)}`}</dd>
                </dl>
                {subtotal < FREE_FROM && <p className="small text-body-secondary">Add {formatEGP(FREE_FROM - subtotal)} more for free delivery.</p>}
                <Link className="btn btn-primary w-100" to="/checkout">Go to checkout</Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
