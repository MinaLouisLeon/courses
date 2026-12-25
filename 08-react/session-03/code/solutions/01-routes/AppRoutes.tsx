// Task 01, part 2 solution: the routes.
import { Route, Routes } from "react-router";
import { Layout } from "./Layout.tsx";
import { CartPage, HomePage, NotFoundPage, ProductsPage } from "./pages.tsx";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
