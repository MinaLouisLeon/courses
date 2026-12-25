// The thank-you page: /orders/:id. Right after checkout the order is already in RTK Query's cache (upsertQueryData).
// Later, the API shows an order only to its owner or staff (milestone 7): guests are asked to sign in.
import { Link, useParams } from "react-router";
import { isNotFound, isUnauthorized, toProblem, useGetOrderQuery, useGetProductsQuery } from "../../app/api.ts";
import { ErrorAlert, Loading } from "../../components/Status.tsx";
import { deliveryDays } from "../../lib/delivery.ts";
import { formatEGP } from "../../lib/money.ts";
import { NotFoundPage } from "../../pages/NotFoundPage.tsx";

export function OrderPage() {
  const { id = "" } = useParams();
  const { data: order, isLoading, error, refetch } = useGetOrderQuery(id);
  const { data: products = [] } = useGetProductsQuery();
  if (isLoading) return <Loading label="Loading your order…" />;
  if (isNotFound(error)) return <NotFoundPage what="order" />;
  if (isUnauthorized(error)) {
    return (
      <div className="mx-auto" style={{ maxWidth: "36rem" }}>
        <title>{`Order ${id} · ShopLite`}</title>
        <h1 className="h2">Sign in to see order {id}</h1>
        <p>Orders are private. Sign in with the account you ordered with to see this one.</p>
        <Link className="btn btn-primary" to={`/login?next=${encodeURIComponent(`/orders/${id}`)}`}>Sign in</Link>
      </div>
    );
  }
  if (!order) return <ErrorAlert onRetry={refetch}>{toProblem(error).message}</ErrorAlert>;

  const name = (pid: string) => products.find((p) => p.id === pid)?.name ?? pid;
  return (
    <div className="mx-auto" style={{ maxWidth: "40rem" }}>
      <title>{`Order ${order.id} · ShopLite`}</title>
      <meta name="robots" content="noindex" />
      <h1>Thank you, {order.customer.fullName.split(" ")[0]}!</h1>
      <p className="lead">
        Your order <strong>{order.id}</strong> is placed. It arrives in {deliveryDays(order.address.governorate)} days.
      </p>
      <div className="card mb-4">
        <div className="card-body">
          <h2 className="h5">What you ordered</h2>
          <ul>
            {order.lines.map((line) => (
              <li key={line.id}>{line.qty} × {name(line.id)}</li>
            ))}
          </ul>
          <p className="mb-1">Delivery to {order.address.street}, {order.address.city}, {order.address.governorate}</p>
          <p className="mb-1">Paying {order.payment === "cod" ? "cash on delivery" : "by card on delivery"}{order.coupon && `, with ${order.coupon}`}</p>
          <p className="fw-bold mb-0">Total {formatEGP(order.summary.total)}</p>
        </div>
      </div>
      <Link className="btn btn-primary" to="/products">Keep shopping</Link>
    </div>
  );
}
