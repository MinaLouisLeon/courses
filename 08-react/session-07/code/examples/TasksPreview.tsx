// Shows YOUR task components while you work. Change ../tasks/ to ../solutions/ to compare.
import { makeCatalogue } from "../src/data/catalogue.ts";
import { ProductBrowser } from "../tasks/01-memo/ProductBrowser.tsx";
import { ProductPage } from "../tasks/02-splitting/ProductPage.tsx";
import { LazyImage } from "../tasks/02-splitting/LazyImage.tsx";
import { VirtualList } from "../assignments/homework-seven/VirtualList.tsx";

const ITEMS = makeCatalogue(2000);

export function TasksPreview() {
  return (
    <div className="cols">
      <div className="card">
        <h3>Task 01</h3>
        <ProductBrowser />
      </div>
      <div className="card">
        <h3>Task 02</h3>
        <ProductPage />
        <div style={{ height: "60vh" }} />
        <LazyImage src="/images/products/lamp-400.jpg" alt="Arc LED desk lamp" width={400} height={300} />
      </div>
      <div className="card">
        <h3>Homework seven</h3>
        <VirtualList items={ITEMS} rowHeight={40} height={400} label="Catalogue" getKey={(p) => p.id} renderRow={(p) => p.name} />
      </div>
    </div>
  );
}
