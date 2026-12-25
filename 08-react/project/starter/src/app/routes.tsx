// Every page of ShopLite (checkpoint A). The same routes run in the browser (main.tsx) and in tests (test/renderApp.tsx).
// TODO: products, products/:id, cart, wishlist, checkout (lazy), orders/:id, about, contact, login, register, admin, "*"
import type { RouteObject } from "react-router";
import { RootLayout } from "./RootLayout.tsx";
import { HomePage } from "../pages/HomePage.tsx";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: RootLayout,
    children: [{ index: true, Component: HomePage }],
  },
];
