// The store admin (staff only, behind RequireAuth role="admin"): edit prices and stock, manage coupons, and move orders along.
// Every change is a PATCH the API checks again (requireRole("admin")); this page only makes it convenient.
import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { toProblem, useGetOrdersQuery, useGetProductsQuery, useUpdateOrderStatusMutation, useUpdateProductMutation } from "../app/api.ts";
import { ErrorAlert, Loading } from "../components/Status.tsx";
import { StockBadge } from "../components/Price.tsx";
import { formatEGP } from "../lib/money.ts";
import type { OrderStatus, Product } from "../lib/types.ts";
import { ORDER_STATUSES, statusLabel } from "../features/orders/status.ts";
import { CouponsAdmin } from "../features/admin/CouponsAdmin.tsx";

export function AdminPage() {
  return (
    <>
      <title>Store admin · ShopLite</title>
      <meta name="robots" content="noindex" />
      <h1 className="h2">Store admin</h1>
      <ProductsTable />
      <CouponsAdmin />
      <OrdersTable />
    </>
  );
}

function ProductsTable() {
  const { data: products = [], isLoading, error, refetch } = useGetProductsQuery();
  return (
    <section aria-labelledby="stock-title" className="mb-5">
      <h2 id="stock-title" className="h4">Products and stock</h2>
      {isLoading && <Loading />}
      {error && <ErrorAlert onRetry={refetch}>{toProblem(error).message}</ErrorAlert>}
      {products.length > 0 && (
        <div className="table-responsive">
          <table className="table align-middle">
            <caption className="visually-hidden">Products: change a price or the stock, then Save</caption>
            <thead>
              <tr><th scope="col">Product</th><th scope="col">Price (EGP)</th><th scope="col">Stock</th><th scope="col"><span className="visually-hidden">Save</span></th></tr>
            </thead>
            <tbody>
              {products.map((p) => <ProductRow key={`${p.id}-${p.price}-${p.stock}`} product={p} />)}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

/** One editable row. Its key includes the saved values, so it starts fresh whenever the API's data changes. */
function ProductRow({ product }: { product: Product }) {
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));
  const [update, { isLoading, error }] = useUpdateProductMutation();
  const problem = error ? toProblem(error) : null;
  const changed = price !== String(product.price) || stock !== String(product.stock);

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void update({ id: product.id, changes: { price: Number(price), stock: Number(stock) } });
  }
  const formId = `edit-${product.id}`;
  return (
    <tr>
      <th scope="row">
        <Link to={`/products/${product.id}`}>{product.name}</Link> <StockBadge stock={product.stock} />
        {problem && <div className="text-danger small fw-normal" role="alert">{Object.values(problem.fields)[0] ?? problem.message}</div>}
      </th>
      <td>
        <input form={formId} className="form-control" style={{ maxWidth: "8rem" }} type="number" min={1} step={1} required
          aria-label={`Price of ${product.name}`} value={price} onChange={(e) => setPrice(e.target.value)} />
      </td>
      <td>
        <input form={formId} className="form-control" style={{ maxWidth: "6rem" }} type="number" min={0} step={1} required
          aria-label={`Stock of ${product.name}`} value={stock} onChange={(e) => setStock(e.target.value)} />
      </td>
      <td>
        <form id={formId} onSubmit={save}>
          <button type="submit" className="btn btn-sm btn-primary" disabled={!changed || isLoading} aria-label={`Save ${product.name}`}>
            {isLoading ? "Saving…" : "Save"}
          </button>
        </form>
      </td>
    </tr>
  );
}

function OrdersTable() {
  const [status, setStatus] = useState<OrderStatus | "">("");
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching, error, refetch } = useGetOrdersQuery({ status, page });
  const [updateStatus] = useUpdateOrderStatusMutation();
  const orders = data?.orders ?? [];
  const pages = Math.max(1, Math.ceil((data?.total ?? 0) / 20));

  return (
    <section aria-labelledby="orders-title">
      <div className="d-flex flex-wrap align-items-end gap-3 mb-2">
        <h2 id="orders-title" className="h4 me-auto mb-0">Orders</h2>
        <div>
          <label htmlFor="o-status" className="form-label small mb-1">Show</label>
          <select id="o-status" className="form-select form-select-sm" value={status} onChange={(e) => { setStatus(e.target.value as OrderStatus | ""); setPage(1); }}>
            <option value="">All orders</option>
            {ORDER_STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
          </select>
        </div>
      </div>
      {isLoading && <Loading label="Loading orders…" />}
      {error && <ErrorAlert onRetry={refetch}>{toProblem(error).message}</ErrorAlert>}
      {data && orders.length === 0 && <p>No orders{status && ` with the status "${statusLabel(status)}"`}.</p>}
      {orders.length > 0 && (
        <div className="table-responsive" aria-busy={isFetching}>
          <table className="table align-middle">
            <caption className="visually-hidden">Orders, newest first</caption>
            <thead>
              <tr><th scope="col">Order</th><th scope="col">Customer</th><th scope="col">Governorate</th><th scope="col" className="text-end">Total</th><th scope="col">Status</th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <th scope="row"><Link to={`/orders/${o.id}`}>{o.id}</Link></th>
                  <td>{o.customer.fullName}</td>
                  <td>{o.address.governorate}</td>
                  <td className="text-end">{formatEGP(o.summary.total)}</td>
                  <td>
                    <select className="form-select form-select-sm" aria-label={`Status of ${o.id}`} value={o.status}
                      onChange={(e) => void updateStatus({ id: o.id, status: e.target.value as OrderStatus })}>
                      {ORDER_STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pages > 1 && (
        <nav aria-label="Order pages" className="d-flex align-items-center gap-2">
          <button type="button" className="btn btn-sm btn-outline-secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button type="button" className="btn btn-sm btn-outline-secondary" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
        </nav>
      )}
    </section>
  );
}
