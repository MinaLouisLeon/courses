/* oxlint-disable react/only-export-components -- this file holds the router; fast refresh reloads it fully */
// The same shop in data mode: loaders fetch before rendering, errorElement catches errors, lazy splits code.
import { createBrowserRouter, data, isRouteErrorResponse, Link, NavLink, Outlet, useLoaderData, useNavigation, useRouteError, type LoaderFunctionArgs } from "react-router";
import { getProduct, getProducts } from "../../src/data/api.ts";
import { formatEGP } from "../../src/data/products.ts";

function DataLayout() {
  const navigation = useNavigation(); // "idle" | "loading" | "submitting"
  return (
    <>
      {navigation.state === "loading" && <div className="pending" role="progressbar" aria-label="Loading" />}
      <header className="site-header">
        <Link to="/" className="brand">ShopLite · data mode</Link>
        <nav aria-label="Main" className="row">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/admin">Admin</NavLink>
          <NavLink to="/products/sofa">A missing product</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer><a href="/">Back to the declarative app</a></footer>
    </>
  );
}

// 1. A loader runs BEFORE the route renders; the component reads its result with useLoaderData
async function productsLoader() {
  return { products: await getProducts() };
}

function ProductsPage() {
  const { products } = useLoaderData<typeof productsLoader>();
  return (
    <>
      <h1>All products</h1>
      <ul>
        {products.map((p) => <li key={p.id}><Link to={p.id}>{p.name}</Link> · {formatEGP(p.price)}</li>)}
      </ul>
    </>
  );
}

// 2. Loaders receive the params; throwing a 404 response shows the errorElement instead
async function productLoader({ params }: LoaderFunctionArgs) {
  const product = await getProduct(params.productId ?? "");
  if (!product) throw data(`We don't sell “${params.productId}”.`, { status: 404 });
  return { product };
}

function ProductPage() {
  const { product } = useLoaderData<typeof productLoader>();
  return (
    <article>
      <h1>{product.name}</h1>
      <p className="price">{formatEGP(product.price)}</p>
      <p>{product.description}</p>
      <Link to="/products">All products</Link>
    </article>
  );
}

// 3. The error element: thrown responses (404) and unexpected errors
function ErrorPage() {
  const error = useRouteError();
  if (isRouteErrorResponse(error)) {
    return (
      <section>
        <h1>{error.status === 404 ? "Not found" : `Error ${error.status}`}</h1>
        <p>{String(error.data)}</p>
        <Link to="/">Home</Link>
      </section>
    );
  }
  return <section><h1>Something went wrong</h1><p>{error instanceof Error ? error.message : "Unknown error"}</p></section>;
}

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <DataLayout />,
      errorElement: <main><ErrorPage /></main>, // the root's error element replaces the whole layout
      hydrateFallbackElement: <p role="status">Loading ShopLite…</p>, // shown while the first loaders run
      children: [
        { index: true, element: <><h1>ShopLite</h1><p>Every page here loads its data before it renders.</p></> },
        { path: "products", loader: productsLoader, element: <ProductsPage /> },
        { path: "products/:productId", loader: productLoader, element: <ProductPage />, errorElement: <ErrorPage /> }, // shown inside the layout
        // 4. lazy: the route's module (component, loader…) is downloaded the first time the route is visited
        { path: "admin", lazy: async () => ({ Component: (await import("./AdminRoute.tsx")).AdminRoute }) },
      ],
    },
  ],
  { basename: "/data" }, // this app lives under /data in the examples
);
