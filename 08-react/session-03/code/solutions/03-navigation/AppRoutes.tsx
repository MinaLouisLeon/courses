// Given: the routes for task 03 (no changes needed), plus a LocationDisplay the tests use to read the URL.
import { Route, Routes, useLocation } from "react-router";
import { useAuth } from "./auth.tsx";
import { LoginPage, RequireAuth } from "./guard.tsx";
import { BackButton, ProductsPage } from "./products.tsx";

function AccountPage() {
  const { user } = useAuth();
  return <><h1>My account</h1><p>Hello, {user}.</p></>;
}

function CheckoutPage() {
  return <h1>Checkout</h1>;
}

function ProductPage() {
  return <><BackButton /><h1>Arc LED desk lamp</h1></>;
}

export function LocationDisplay() {
  const location = useLocation();
  return <output aria-label="Current URL">{location.pathname + location.search}</output>;
}

export function AppRoutes() {
  return (
    <>
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route path="account" element={<RequireAuth><AccountPage /></RequireAuth>} />
        <Route path="checkout" element={<RequireAuth><CheckoutPage /></RequireAuth>} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/lamp" element={<ProductPage />} />
      </Routes>
      <LocationDisplay />
    </>
  );
}
