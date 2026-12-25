/* oxlint-disable react/only-export-components -- loaders and route objects live with their pages */
// Homework three: ShopLite's routes in DATA mode: loaders, an error element and a lazy route.
// npm run task assignments/homework-three
import { data, isRouteErrorResponse, Link, useLoaderData, useRouteError, type LoaderFunctionArgs, type RouteObject } from "react-router";
import { getProduct, getProducts } from "../../src/data/api.ts";
import { formatEGP } from "../../src/data/products.ts";
import { HomePage, Layout } from "./Layout.tsx";

/** Loads every product: returns { products }. */
export async function productsLoader() {
  // TODO
  return { products: [] as Awaited<ReturnType<typeof getProducts>> };
}

/**
 * Loads one product from params.productId: returns { product }.
 * When there's no such product, THROW data("We don't sell “sofa”.", { status: 404 }).
 */
export async function productLoader({ params }: LoaderFunctionArgs) {
  // TODO
  void params; void getProduct; void data;
  return { product: (await getProducts())[0]! };
}

/** <h1>All products</h1> <ul aria-label="Products"> <li><Link to="/products/{id}">{name}</Link> · {price}</li> … </ul> (from the loader) */
export function ProductsPage() {
  // TODO: useLoaderData<typeof productsLoader>()
  void useLoaderData; void Link; void formatEGP;
  return null;
}

/** <h1>{name}</h1> <p class="price">{price}</p> <p>{description}</p> (from the loader) */
export function ProductPage() {
  // TODO
  return null;
}

/**
 * The error element. With useRouteError():
 *   a 404 route error response → <h1>Not found</h1> <p>{error.data}</p> <Link to="/">Home</Link>
 *   any other route error response → <h1>Error {status}</h1>
 *   anything else → <h1>Something went wrong</h1>
 */
export function ErrorPage() {
  // TODO
  void useRouteError; void isRouteErrorResponse;
  return null;
}

/**
 * The route objects:
 *   "/"  element <Layout />, errorElement <ErrorPage />, hydrateFallbackElement <p>Loading…</p>, children:
 *        index                 → element <HomePage />
 *        "products"            → loader productsLoader, element <ProductsPage />
 *        "products/:productId" → loader productLoader, element <ProductPage />
 *        "admin"               → lazy: import("./AdminPage.tsx") and return { Component: AdminPage }
 */
export const routes: RouteObject[] = [
  // TODO
];
void HomePage;
void Layout;
