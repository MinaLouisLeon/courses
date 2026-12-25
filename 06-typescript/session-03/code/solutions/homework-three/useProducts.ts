// useProducts.ts: loads products and describes the request with a discriminated union
import { useCallback, useEffect, useState } from "react";
import type { ProductService, ProductsState } from "./types.ts";

export function useProducts(service: ProductService): { state: ProductsState; reload: () => void } {
  const [state, setState] = useState<ProductsState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    service
      .list(controller.signal)
      .then((products) => setState({ status: "ready", products }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({ status: "error", message: error instanceof Error ? error.message : String(error) });
      });
    return () => controller.abort();
  }, [service, attempt]);

  // Retrying: show "loading" again, then let the effect run once more
  const reload = useCallback(() => {
    setState({ status: "loading" });
    setAttempt((a) => a + 1);
  }, []);
  return { state, reload };
}
