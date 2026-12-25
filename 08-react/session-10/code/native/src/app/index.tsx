// The "/" route: every file in src/app is a screen (Expo Router: file-based routing, like Next.js).
import { router } from "expo-router";
import { ProductList } from "../components/ProductList";
import { PRODUCTS } from "../data/products";

export default function Home() {
  return <ProductList products={PRODUCTS} onSelect={(id) => router.push(`/product/${id}`)} />;
}
