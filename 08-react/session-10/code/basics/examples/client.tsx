// The browser half: attach React to the HTML the server sent, instead of re-creating it.
import { hydrateRoot } from "react-dom/client";
import { ProductPage, type PageData } from "./ProductPage.tsx";

declare global {
  interface Window {
    __DATA__: PageData;
  }
}

// The SAME data the server used, or React's first render would differ from the HTML (a hydration mismatch)
hydrateRoot(document.getElementById("root")!, <ProductPage {...window.__DATA__} />);
