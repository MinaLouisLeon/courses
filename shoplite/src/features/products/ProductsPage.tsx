// The product list. The filters live in the address (?q=…&category=…&sort=…&stock=1), so a filtered list can be
// bookmarked, shared and reached with Back. Below lg the filters are in a drawer (Bootstrap's offcanvas-lg styles).
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { useGetProductsQuery, toProblem } from "../../app/api.ts";
import { Breadcrumb } from "../../components/Breadcrumb.tsx";
import { Icon } from "../../components/Icon.tsx";
import { ErrorAlert, Loading } from "../../components/Status.tsx";
import { isSortOrder, queryProducts, slugify } from "../../lib/products.ts";
import { readFilters, writeFilters } from "./filters.ts";
import { ProductGrid } from "./ProductCard.tsx";
import type { ProductFilters } from "../../lib/types.ts";

export function ProductsPage() {
  const { data: products = [], isLoading, isError, error, refetch } = useGetProductsQuery();
  const [params, setParams] = useSearchParams();
  const filters = readFilters(params);
  const [drawer, setDrawer] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => [...new Set(products.map((p) => p.category))].sort().map((name) => ({ slug: slugify(name), name })), [products]);
  const { q, category, sort, stock } = filters;
  const results = useMemo(() => queryProducts(products, { q, category, sort, stock }), [products, q, category, sort, stock]);

  // Typing in the search box replaces the history entry; other changes add one, so Back undoes a filter
  const update = (change: Partial<ProductFilters>, replace = false) => setParams(writeFilters({ ...filters, ...change }), { replace });

  useEffect(() => {
    if (!drawer) return;
    drawerRef.current?.querySelector<HTMLElement>("input, select, button")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawer]);

  const heading = filters.category ? (categories.find((c) => c.slug === filters.category)?.name ?? "Products") : "All products";

  return (
    <>
      <title>{`${heading} · ShopLite`}</title>
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Products" }]} />
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <h1 className="mb-0">{heading}</h1>
        <button type="button" className="btn btn-outline-secondary d-lg-none" aria-controls="filters" aria-expanded={drawer} onClick={() => setDrawer(true)}>
          <Icon name="funnel" /> Filters
        </button>
      </div>

      <div className="row g-4">
        <div className="col-lg-3">
          <div
            ref={drawerRef}
            id="filters"
            className={`offcanvas-lg offcanvas-start ${drawer ? "show" : ""}`}
            tabIndex={-1}
            aria-labelledby="filters-title"
            {...(drawer ? { role: "dialog", "aria-modal": true } : {})}
          >
            <div className="offcanvas-header">
              <h2 id="filters-title" className="offcanvas-title h5">Filters</h2>
              <button type="button" className="btn-close d-lg-none" aria-label="Close filters" onClick={() => setDrawer(false)} />
            </div>
            <div className="offcanvas-body">
              <form className="vstack gap-3 w-100" onSubmit={(e) => e.preventDefault()} aria-label="Filter products">
                <div>
                  <label htmlFor="filter-q" className="form-label">Search</label>
                  <input id="filter-q" type="search" className="form-control" value={filters.q} onChange={(e) => update({ q: e.target.value }, true)} />
                </div>
                <div>
                  <label htmlFor="filter-category" className="form-label">Category</label>
                  <select id="filter-category" className="form-select" value={filters.category} onChange={(e) => update({ category: e.target.value })}>
                    <option value="">All categories</option>
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="filter-sort" className="form-label">Sort by</label>
                  <select id="filter-sort" className="form-select" value={filters.sort} onChange={(e) => update({ sort: isSortOrder(e.target.value) ? e.target.value : "featured" })}>
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: low to high</option>
                    <option value="price-desc">Price: high to low</option>
                    <option value="name">Name</option>
                  </select>
                </div>
                <div className="form-check">
                  <input id="filter-stock" type="checkbox" className="form-check-input" checked={filters.stock} onChange={(e) => update({ stock: e.target.checked })} />
                  <label htmlFor="filter-stock" className="form-check-label">In stock only</label>
                </div>
                <button type="button" className="btn btn-link px-0 align-self-start" onClick={() => setParams(new URLSearchParams())}>
                  Clear filters
                </button>
                <button type="button" className="btn btn-primary d-lg-none" onClick={() => setDrawer(false)}>
                  Show {results.length} {results.length === 1 ? "product" : "products"}
                </button>
              </form>
            </div>
          </div>
          {drawer && <div className="offcanvas-backdrop fade show d-lg-none" onClick={() => setDrawer(false)} />}
        </div>

        <section className="col-lg-9" aria-labelledby="results-heading">
          <h2 id="results-heading" className="visually-hidden">Results</h2>
          {isLoading && <Loading label="Loading products…" />}
          {isError && <ErrorAlert onRetry={refetch}>{toProblem(error).message}</ErrorAlert>}
          {!isLoading && !isError && (
            <>
              <p className="text-body-secondary" role="status">
                {results.length} {results.length === 1 ? "product" : "products"}
                {filters.q && <> for “{filters.q}”</>}
              </p>
              {results.length === 0 ? (
                <div className="alert alert-info">
                  No products match. Try another search, or{" "}
                  <button type="button" className="btn btn-link p-0 align-baseline" onClick={() => setParams(new URLSearchParams())}>
                    clear the filters
                  </button>
                  .
                </div>
              ) : (
                <ProductGrid products={results} />
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}
