import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"), //                     SSR on every request (live stock)
  route("products/:id", "routes/product.tsx"), //  SSG: prerendered at build time
  route("about", "routes/about.tsx"), //            SSG
  route("cart", "routes/cart.tsx"), //              SSR shell; the cart itself only exists in the browser
] satisfies RouteConfig;
