import type { Route } from "./+types/about";

export function meta(): Route.MetaDescriptors {
  return [{ title: "About · ShopLite" }];
}

export default function About() {
  return (
    <main>
      <h1>About ShopLite</h1>
      <p>A small store for desk gear, delivering to all 27 governorates. Free delivery from 1,000 EGP.</p>
    </main>
  );
}
