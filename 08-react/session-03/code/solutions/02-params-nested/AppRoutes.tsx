// Task 02, part 3 solution: a parameter and nested routes.
import { Route, Routes } from "react-router";
import { AccountHome, OrdersPage, ProductsPage, ProfilePage } from "./pages.tsx";
import { ProductPage } from "./ProductPage.tsx";
import { AccountLayout, OrderPage } from "./account.tsx";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="products" element={<ProductsPage />} />
      <Route path="products/:productId" element={<ProductPage />} />
      <Route path="account" element={<AccountLayout />}>
        <Route index element={<AccountHome />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="orders/:orderId" element={<OrderPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}
