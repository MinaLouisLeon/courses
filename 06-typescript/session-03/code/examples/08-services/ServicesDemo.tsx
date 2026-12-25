// Loading data with a typed service and a discriminated union for the request state
import { useEffect, useState } from "react";
import { productService } from "./api.ts";
import type { Product } from "../types.ts";
import { formatEGP } from "../types.ts";

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; products: Product[] };

export function ServicesDemo() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    productService
      .list(controller.signal)
      .then((products) => setState({ status: "ready", products }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({ status: "error", message: error instanceof Error ? error.message : String(error) });
      });
    return () => controller.abort();     // cancel the request if the component goes away
  }, []);

  // Each branch can only use what that state has: products exists only when status is "ready"
  if (state.status === "loading") return <p>Loading products…</p>;
  if (state.status === "error") return <p role="alert">Couldn't load products: {state.message}</p>;
  return (
    <div className="card">
      <p>{state.products.length} products loaded from /products.json</p>
      <ul>
        {state.products.map((p) => (
          <li key={p.id}>{p.name}: {formatEGP(p.price)}</li>
        ))}
      </ul>
    </div>
  );
}
