// The cart lives in the browser (localStorage), so the server renders a shell and the browser fills it in.
import { useEffect, useState } from "react";
import type { Route } from "./+types/cart";

export function meta(): Route.MetaDescriptors {
  return [{ title: "Cart · ShopLite" }, { name: "robots", content: "noindex" }];
}

export default function Cart() {
  // localStorage doesn't exist on the server: read it in an effect, which only runs in the browser
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    setCount(Number(localStorage.getItem("shoplite.cartCount") ?? 0));
  }, []);
  return (
    <main>
      <h1>Your cart</h1>
      {count === null ? <p>Loading your cart…</p> : <p>{count} items.</p>}
      <button type="button" onClick={() => {
        const next = (count ?? 0) + 1;
        localStorage.setItem("shoplite.cartCount", String(next));
        setCount(next);
      }}>Add a test item</button>
    </main>
  );
}
