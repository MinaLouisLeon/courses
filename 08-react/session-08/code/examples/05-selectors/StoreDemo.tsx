import { useState } from "react";
import { countRender, renderCounts } from "../../src/perf/renderCount.ts";
import { createStore, ShopStoreContext, useShop, useShopStore, type ShopState } from "./createStore.ts";

function CartCount() {
  countRender("sel:cart");
  const count = useShop((s) => s.cartCount);
  return <p>Cart: {count} <span className="count">{renderCounts["sel:cart"]}</span></p>;
}

function WishlistCount() {
  countRender("sel:wish");
  const count = useShop((s) => s.wishlistCount);
  return <p>Wishlist: {count} <span className="count">{renderCounts["sel:wish"]}</span></p>;
}

function Buttons() {
  const store = useShopStore();
  return (
    <p className="row">
      <button type="button" onClick={() => store.set((s) => ({ ...s, cartCount: s.cartCount + 1 }))}>Add to cart</button>
      <button type="button" onClick={() => store.set((s) => ({ ...s, wishlistCount: s.wishlistCount + 1 }))}>Save to wishlist</button>
    </p>
  );
}

export function StoreDemo() {
  const [store] = useState(() => createStore<ShopState>({ cartCount: 0, wishlistCount: 0, user: "Layla" }));
  return (
    <ShopStoreContext value={store}>
      <div className="card">
        <Buttons />
        <CartCount />
        <WishlistCount />
        <p className="hint">Adding to the cart re-renders only the cart count; with one context value, both would re-render.</p>
      </div>
    </ShopStoreContext>
  );
}
