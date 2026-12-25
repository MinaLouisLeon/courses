// Don't change this file. It fails until bundleReducer.ts exists: the bundle's rules as a pure reducer.
import type { PRODUCTS } from "./bundle.ts";

const load = (file: string) =>
  import(/* @vite-ignore */ `./${file}`) as Promise<Record<string, unknown>>;

interface BundleState {
  items: { key: string; product: (typeof PRODUCTS)[number] }[];
}
type Action = { type: "added"; productId: string } | { type: "removed"; key: string };
type Reducer = (state: BundleState, action: Action) => BundleState;

describe("bundleReducer.ts", () => {
  it("exports emptyBundle, bundleReducer and summary(state)", async () => {
    const m = await load("bundleReducer.ts");
    const reducer = m.bundleReducer as Reducer;
    const summary = m.summary as (s: BundleState) => {
      count: number;
      subtotal: number;
      discount: number;
      total: number;
      isFull: boolean;
    };
    let state = m.emptyBundle as BundleState;
    expect(state.items).toEqual([]);

    for (const id of ["mouse", "mouse", "lamp", "hub", "kb"])
      state = reducer(state, { type: "added", productId: id });
    expect(state.items.map((item) => item.product.id)).toEqual(["mouse", "mouse", "lamp", "hub"]); // at most 4
    expect(new Set(state.items.map((item) => item.key)).size).toBe(4); // every item has its own key
    expect(summary(state)).toEqual({
      count: 4,
      subtotal: 2250,
      discount: 225,
      total: 2025,
      isFull: true,
    });

    const unknown = reducer(state, { type: "added", productId: "sofa" });
    expect(unknown).toBe(state); // nothing changed: the same object

    state = reducer(state, { type: "removed", key: state.items[0]!.key });
    state = reducer(state, { type: "removed", key: state.items[0]!.key });
    expect(summary(state)).toEqual({
      count: 2,
      subtotal: 1550,
      discount: 0,
      total: 1550,
      isFull: false,
    });
  });
});
