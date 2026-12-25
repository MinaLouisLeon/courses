// Every line marked ✘ is a real bug or a trap that ESLint reports (this file is excluded from npm run lint so the
// project stays clean). See them:  npx eslint --no-ignore examples/01-style/lint-findings.tsx
import { useEffect, useState } from "react";

export function OrderBadge({ orderId, isAdmin }: { orderId: string; isAdmin: boolean }) {
  if (!isAdmin) return null;
  const [status, setStatus] = useState("…"); // ✘ a Hook after an early return: rules-of-hooks

  useEffect(() => {
    fetch(`/api/orders/${orderId}`) // ✘ a promise nobody handles: no-floating-promises
      .then((r) => r.json())
      .then((order: { status: string }) => setStatus(order.status));
  }, []); // ✘ orderId is missing: exhaustive-deps (the badge keeps showing the first order)

  const unused = 42; // ✘ no-unused-vars
  if (status == "shipped") return <b>On its way</b>; // ✘ eqeqeq
  return <span>{status}</span>;
}

export function TotalLabel({ prices }: { prices: number[] }) {
  const [total, setTotal] = useState(0);
  useEffect(() => {
    setTotal(prices.reduce((a, b) => a + b, 0)); // ✘ state copied from props in an effect: set-state-in-effect
  }, [prices]);
  return <span>{total} EGP</span>;
}
