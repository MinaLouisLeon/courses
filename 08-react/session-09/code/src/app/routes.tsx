// Every URL of the app, in one place. Pages that aren't needed at first are split into their own chunks with lazy.
import type { RouteObject } from "react-router";
import { Navigate } from "react-router";
import { LoginPage } from "../features/auth/LoginPage.tsx";
import { RequireAuth } from "../features/auth/RequireAuth.tsx";
import { ProductEditPage } from "../features/products/ProductEditPage.tsx";
import { ProductsPage } from "../features/products/ProductsPage.tsx";
import { ErrorPage } from "./ErrorPage.tsx";
import { RootLayout } from "./RootLayout.tsx";

export const routes: RouteObject[] = [
  { path: "/login", element: <LoginPage /> },
  {
    element: <RequireAuth />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <RootLayout />,
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <Navigate to="/products" replace /> },
          { path: "products", element: <ProductsPage /> },
          { path: "products/new", lazy: async () => ({ Component: (await import("../features/products/ProductCreatePage.tsx")).ProductCreatePage }) },
          { path: "products/:id", element: <ProductEditPage /> },
          { path: "orders", lazy: async () => ({ Component: (await import("../features/orders/OrdersPage.tsx")).default }) },
        ],
      },
    ],
  },
];
