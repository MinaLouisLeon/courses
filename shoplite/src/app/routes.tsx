// Every page of ShopLite. The same routes run in the browser (createBrowserRouter in main.tsx)
// and in tests (createMemoryRouter in test/renderApp.tsx).
import type { RouteObject } from "react-router";
import { RootLayout } from "./RootLayout.tsx";
import { ErrorPage } from "./ErrorPage.tsx";
import { HomePage } from "../pages/HomePage.tsx";
import { ProductsPage } from "../features/products/ProductsPage.tsx";
import { ProductPage } from "../features/products/ProductPage.tsx";
import { CartPage } from "../features/cart/CartPage.tsx";
import { WishlistPage } from "../features/wishlist/WishlistPage.tsx";
import { OrderPage } from "../features/orders/OrderPage.tsx";
import { AboutPage } from "../pages/AboutPage.tsx";
import { ContactPage } from "../pages/ContactPage.tsx";
import { AuthPage } from "../pages/AuthPage.tsx";
import { AdminPage } from "../pages/AdminPage.tsx";
import { AccountPage } from "../features/account/AccountPage.tsx";
import { RequireAuth } from "../features/auth/RequireAuth.tsx";
import { NotFoundPage } from "../pages/NotFoundPage.tsx";
import { Loading } from "../components/Status.tsx";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: RootLayout,
    errorElement: <ErrorPage />,
    HydrateFallback: () => <Loading />,
    children: [
      { index: true, Component: HomePage },
      { path: "products", Component: ProductsPage },
      { path: "products/:id", Component: ProductPage },
      { path: "cart", Component: CartPage },
      { path: "wishlist", Component: WishlistPage },
      // Code splitting: checkout is the biggest page and only some visitors need it, so it's its own chunk
      { path: "checkout", lazy: async () => ({ Component: (await import("../features/checkout/CheckoutPage.tsx")).CheckoutPage }) },
      { path: "orders/:id", Component: OrderPage },
      { path: "about", Component: AboutPage },
      { path: "contact", Component: ContactPage },
      { path: "login", element: <AuthPage mode="login" /> },
      { path: "register", element: <AuthPage mode="register" /> },
      // Protected: guests are sent to /login?next=… and come back after signing in
      { path: "account", element: <RequireAuth><AccountPage /></RequireAuth> },
      { path: "admin", element: <RequireAuth role="admin"><AdminPage /></RequireAuth> },
      { path: "*", Component: NotFoundPage },
    ],
  },
];
