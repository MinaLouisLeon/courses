/* oxlint-disable react/only-export-components -- loaders and route objects live with their pages */
// Homework three solution: data mode with loaders, an error element and a lazy route.
import { data, isRouteErrorResponse, Link, useLoaderData, useRouteError, type LoaderFunctionArgs, type RouteObject } from "react-router";
import { getProduct, getProducts } from "../../src/data/api.ts";
import { formatEGP } from "../../src/data/products.ts";
import { HomePage, Layout } from "./Layout.tsx";

export async function productsLoader() {
  return { products: await getProducts() };
}

export async function productLoader({ params }: LoaderFunctionArgs) {
  const product = await getProduct(params.productId ?? "");
  if (!product) throw data(`We don't sell “${params.productId}”.`, { status: 404 });
  return { product };
}

export function ProductsPage() {
  const { products } = useLoaderData<typeof productsLoader>();
  return (
    <>
      <h1>All products</h1>
      <ul aria-label="Products">
        {products.map((p) => (
          <li key={p.id}><Link to={`/products/${p.id}`}>{p.name}</Link> · {formatEGP(p.price)}</li>
        ))}
      </ul>
    </>
  );
}

export function ProductPage() {
  const { product } = useLoaderData<typeof productLoader>();
  return (
    <>
      <h1>{product.name}</h1>
      <p className="price">{formatEGP(product.price)}</p>
      <p>{product.description}</p>
    </>
  );
}

export function ErrorPage() {
  const error = useRouteError();
  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return (
        <>
          <h1>Not found</h1>
          <p>{String(error.data)}</p>
          <Link to="/">Home</Link>
        </>
      );
    }
    return <h1>Error {error.status}</h1>;
  }
  return <h1>Something went wrong</h1>;
}

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p>Loading…</p>,
    children: [
      { index: true, element: <HomePage /> },
      { path: "products", loader: productsLoader, element: <ProductsPage /> },
      { path: "products/:productId", loader: productLoader, element: <ProductPage /> },
      { path: "admin", lazy: async () => ({ Component: (await import("./AdminPage.tsx")).AdminPage }) },
    ],
  },
];
