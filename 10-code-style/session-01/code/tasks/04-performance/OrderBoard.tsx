// The warehouse's order board: a note for the courier, the orders (oldest first, or newest first), a checkbox to
// select orders for printing, and "Mark packed". It's correct, but slow with many orders, and one feature is broken.
import { useState } from "react";
import type { Order } from "./orders.ts";
import { useRenderCount } from "./renderLog.ts";

interface OrderRowProps {
  order: Order;
  onPack: (id: string) => void;
  style: { opacity: number };
}

function OrderRow({ order, onPack, style }: OrderRowProps) {
  useRenderCount("OrderRow");
  return (
    <li style={style}>
      <label>
        <input type="checkbox" /> Select {order.id}
      </label>{" "}
      {order.customer}, {order.total} EGP{" "}
      <button type="button" disabled={order.packed} onClick={() => onPack(order.id)}>
        {order.packed ? `${order.id} packed` : `Mark ${order.id} packed`}
      </button>
    </li>
  );
}

export function OrderBoard({ initialOrders }: { initialOrders: readonly Order[] }) {
  const [orders, setOrders] = useState<Order[]>([...initialOrders]);
  const [newestFirst, setNewestFirst] = useState(false);
  const [courierNote, setCourierNote] = useState("");

  const shown = newestFirst ? [...orders].reverse() : orders;
  const packedCount = orders.filter((o) => o.packed).length;

  return (
    <section aria-labelledby="board-title">
      <h2 id="board-title">Orders to pack</h2>
      <label>
        Note for the courier{" "}
        <input value={courierNote} onChange={(e) => setCourierNote(e.target.value)} />
      </label>
      <p>
        <button
          type="button"
          aria-pressed={newestFirst}
          onClick={() => setNewestFirst(!newestFirst)}
        >
          Newest first
        </button>{" "}
        {packedCount} of {orders.length} packed
      </p>
      <ul aria-label="Orders">
        {shown.map((order, index) => (
          <OrderRow
            key={index}
            order={order}
            style={{ opacity: order.packed ? 0.5 : 1 }}
            onPack={(id) =>
              setOrders(orders.map((o) => (o.id === id ? { ...o, packed: true } : o)))
            }
          />
        ))}
      </ul>
    </section>
  );
}
