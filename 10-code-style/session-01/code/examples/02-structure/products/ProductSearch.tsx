// The feature's entry point: it connects the hook (logic) to the inputs and the list (markup).
import { ProductList } from "./ProductList.tsx";
import { PRODUCTS } from "./products.ts";
import { useProductSearch, type SortOrder } from "./useProductSearch.ts";

export function ProductSearch() {
  const { query, setQuery, sort, setSort, results } = useProductSearch(PRODUCTS);
  return (
    <section aria-labelledby="search-title">
      <h2 id="search-title">Products</h2>
      <label>
        Search <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>{" "}
      <label>
        Sort{" "}
        <select value={sort} onChange={(e) => setSort(e.target.value as SortOrder)}>
          <option value="name">Name</option>
          <option value="price-asc">Price, low to high</option>
          <option value="price-desc">Price, high to low</option>
        </select>
      </label>
      <ProductList products={results} />
    </section>
  );
}
