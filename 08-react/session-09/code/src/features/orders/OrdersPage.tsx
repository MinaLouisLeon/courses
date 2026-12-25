import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../../api/client.ts";
import type { Order } from "../../api/types.ts";
import { formatEGP } from "../../components/format.ts";
import { ErrorMessage, Loading } from "../../components/Status.tsx";

const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Cairo" });

export default function OrdersPage() {
  const { data: orders, isPending, isError, error, refetch } = useQuery({
    queryKey: ["orders"],
    queryFn: ({ signal }) => apiFetch<Order[]>("/orders", { signal }),
  });
  if (isPending) return <Loading label="Loading orders…" />;
  if (isError) return <ErrorMessage error={error} onRetry={() => void refetch()} />;
  return (
    <>
      <h1>Orders</h1>
      <table>
        <thead>
          <tr><th scope="col">Order</th><th scope="col">Customer</th><th scope="col">Governorate</th><th scope="col">Total</th><th scope="col">Status</th><th scope="col">Placed</th></tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td><td>{o.customer}</td><td>{o.governorate}</td><td>{formatEGP(o.total)}</td>
              <td><span className="badge">{o.status}</span></td><td>{date.format(new Date(o.placedAt))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
