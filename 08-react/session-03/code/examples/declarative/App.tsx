// Declarative mode: <BrowserRouter> + <Routes> + <Route>. All the routes of the app in one place.
import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { AuthProvider } from "./auth.tsx";
import { Layout } from "./Layout.tsx";
import { RequireAuth } from "./RequireAuth.tsx";
import { HomePage, NotFoundPage } from "./pages/basic.tsx";
import { ProductsPage } from "./pages/ProductsPage.tsx";
import { ProductPage } from "./pages/ProductPage.tsx";
import { CartPage } from "./pages/CartPage.tsx";
import { LoginPage } from "./pages/LoginPage.tsx";
import { AccountLayout, AccountHome, OrdersPage, OrderPage, ProfilePage } from "./pages/account.tsx";

// Code splitting: the admin page's code is downloaded only when someone opens /admin
const AdminPage = lazy(() => import("./pages/AdminPage.tsx"));

export function DeclarativeApp() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* A layout route: no path, just an element with an <Outlet> for its children */}
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="products/:productId" element={<ProductPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="login" element={<LoginPage />} />

            {/* Nested routes: /account, /account/orders, /account/orders/104512, /account/profile */}
            <Route path="account" element={<RequireAuth><AccountLayout /></RequireAuth>}>
              <Route index element={<AccountHome />} />
              <Route path="orders" element={<OrdersPage />} />
              <Route path="orders/:orderId" element={<OrderPage />} />
              <Route path="profile" element={<ProfilePage />} />
            </Route>

            <Route
              path="admin"
              element={
                <Suspense fallback={<p role="status">Loading the admin page…</p>}>
                  <AdminPage />
                </Suspense>
              }
            />

            {/* Anything else */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
