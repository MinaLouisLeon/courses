// The warehouse's order board, fast with hundreds of orders:
// 1. rows keyed by order id, so each row's state (the checkbox) stays with its order;
// 2. the courier note owns its state, so typing never touches the list;
// 3. memoized rows with stable props, so packing one order re-renders one row.
import { memo, useCallback, useState } from "react";
import type { Order } from "./orders.ts";
import { useRenderCount } from "./renderLog.ts";

interface OrderRowProps {
  order: Order;
  onPack: (id: string) => void;
}

const OrderRow = memo(function OrderRow({ order, onPack }: OrderRowProps) {
  useRenderCount("OrderRow");
  return (
    <li style={{ opacity: order.packed ? 0.5 : 1 }}>
      <label>
        <input type="checkbox" /> Select {order.id}
      </label>{" "}
      {order.customer}, {order.total} EGP{" "}
      <button type="button" disabled={order.packed} onClick={() => onPack(order.id)}>
        {order.packed ? `${order.id} packed` : `Mark ${order.id} packed`}
      </button>
    </li>
  );
});

function CourierNote() {
  const [note, setNote] = useState("");
  return (
    <label>
      Note for the courier <input value={note} onChange={(e) => setNote(e.target.value)} />
    </label>
  );
}

export function OrderBoard({ initialOrders }: { initialOrders: readonly Order[] }) {
  const [orders, setOrders] = useState<readonly Order[]>(initialOrders);
  const [newestFirst, setNewestFirst] = useState(false);

  // One function for every row, for the board's whole life: the updater reads the latest orders itself
  const pack = useCallback((id: string) => {
    setOrders((current) => current.map((o) => (o.id === id ? { ...o, packed: true } : o)));
  }, []);

  const shown = newestFirst ? orders.toReversed() : orders;
  const packedCount = orders.filter((o) => o.packed).length;

  return (
    <section aria-labelledby="board-title">
      <h2 id="board-title">Orders to pack</h2>
      <CourierNote />
      <p>
        <button
          type="button"
          aria-pressed={newestFirst}
          onClick={() => setNewestFirst((current) => !current)}
        >
          Newest first
        </button>{" "}
        {packedCount} of {orders.length} packed
      </p>
      <ul aria-label="Orders">
        {shown.map((order) => (
          <OrderRow key={order.id} order={order} onPack={pack} />
        ))}
      </ul>
    </section>
  );
}
