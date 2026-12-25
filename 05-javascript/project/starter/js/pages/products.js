// The product list: fetch the catalogue, render cards from <template id="card-template">, live filters.
// 1. const products = await loadProducts();  (try/catch: keep the HTML cards if it fails)
// 2. Read the form (FormData) → queryProducts → replaceChildren with cards
// 3. "Showing 3 of 6 products." in #result-count; an empty state with a "Clear filters" button
// 4. Listen for "input" on the form; read and write the filters in the address bar (URLSearchParams, history.replaceState)
