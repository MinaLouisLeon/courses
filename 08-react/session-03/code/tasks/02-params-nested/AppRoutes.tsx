// Task 02, part 3: the routes, with a parameter and nested routes.
import { Route, Routes } from "react-router";
import { AccountHome, OrdersPage, ProductsPage, ProfilePage } from "./pages.tsx";
import { ProductPage } from "./ProductPage.tsx";
import { AccountLayout, OrderPage } from "./account.tsx";

/**
 *   /products                    → ProductsPage
 *   /products/:productId         → ProductPage
 *   /account                     → AccountLayout, with nested routes:
 *       (index)                  → AccountHome
 *       orders                   → OrdersPage
 *       orders/:orderId          → OrderPage
 *       profile                  → ProfilePage
 */
export function AppRoutes() {
  // TODO
  void Route; void Routes; void AccountHome; void OrdersPage; void ProductsPage; void ProfilePage;
  void ProductPage; void AccountLayout; void OrderPage;
  return null;
}
