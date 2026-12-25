import { act, renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { requests } from "../../src/mocks/db.ts";
import { productKeys, useProduct, useProducts, useUpdateProduct } from "./queries.ts";
import { setAuthToken } from "../../src/api/client.ts";

function setup() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 30_000 } } });
  const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
  return { client, wrapper };
}

const lamp = { name: "Arc LED desk lamp", category: "Accessories", price: 600, was: 750, stock: 8, description: "Warm to cool light." };

describe("useProducts", () => {
  it("loads the products for a search, under productKeys.list(q)", async () => {
    const { client, wrapper } = setup();
    const { result } = renderHook(() => useProducts("usb"), { wrapper });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.map((p) => p.id)).toEqual(["hub"]);
    expect(client.getQueryData(productKeys.list("usb"))).toEqual(result.current.data);
  });

  it("serves a repeated search from the cache", async () => {
    const { wrapper } = setup();
    const first = renderHook(() => useProducts("lamp"), { wrapper });
    await waitFor(() => expect(first.result.current.isSuccess).toBe(true));
    const second = renderHook(() => useProducts("lamp"), { wrapper });
    expect(second.result.current.data?.[0].id).toBe("lamp");
    expect(requests["GET /products"]).toBe(1);
  });

  it("keeps showing the previous results while a new search loads", async () => {
    const { wrapper } = setup();
    const { result, rerender } = renderHook(({ q }) => useProducts(q), { wrapper, initialProps: { q: "lamp" } });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    rerender({ q: "hub" });
    expect(result.current.data?.[0].id).toBe("lamp");
    expect(result.current.isPlaceholderData).toBe(true);
    await waitFor(() => expect(result.current.data?.[0].id).toBe("hub"));
  });
});

describe("useProduct", () => {
  it("loads one product under productKeys.detail(id), and reports a 404", async () => {
    const { client, wrapper } = setup();
    const ok = renderHook(() => useProduct("lamp"), { wrapper });
    await waitFor(() => expect(ok.result.current.data?.name).toBe("Arc LED desk lamp"));
    expect(client.getQueryData(productKeys.detail("lamp"))).toMatchObject({ id: "lamp" });
    const missing = renderHook(() => useProduct("sofa"), { wrapper });
    await waitFor(() => expect(missing.result.current.error).toMatchObject({ status: 404 }));
  });
});

describe("useUpdateProduct", () => {
  it("saves, updates the detail cache, and refetches the lists", async () => {
    setAuthToken("mock-admin-token");
    const { client, wrapper } = setup();
    // One component that shows the list and can save a product, like the real pages
    const { result } = renderHook(() => ({ list: useProducts(""), update: useUpdateProduct("lamp") }), { wrapper });
    await waitFor(() => expect(result.current.list.isSuccess).toBe(true));
    await act(() => result.current.update.mutateAsync(lamp));
    expect(client.getQueryData(productKeys.detail("lamp"))).toMatchObject({ id: "lamp", price: 600 });
    await waitFor(() => expect(result.current.list.data?.find((p) => p.id === "lamp")?.price).toBe(600));
    expect(requests["GET /products"]).toBe(2);
    expect(requests["GET /products/:id"]).toBeUndefined();
  });
});
