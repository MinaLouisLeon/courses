// Shows YOUR task components while you work. Change ../tasks/ to ../solutions/ to compare.
import { PRODUCTS } from "../src/data/products.ts";
import { ProductFilters } from "../tasks/01-refactor/ProductFilters.tsx";
import { ProductCard } from "../tasks/02-a11y/ProductCard.tsx";
import { Reviews } from "../assignments/homework-eleven/Reviews.tsx";

export function TasksPreview() {
  return (
    <div className="cols">
      <div className="card">
        <h3>Task 01</h3>
        <ProductFilters />
      </div>
      <div>
        <h3>Task 02</h3>
        <ProductCard product={PRODUCTS.find((p) => p.id === "headphones")!} onNotify={(email) => alert(`We'll email ${email}`)} />
      </div>
      <div className="card">
        <h3>Homework eleven</h3>
        <Reviews initial={[{ id: "r1", author: "Nour", rating: 5, text: "Perfect light for late study nights." }]} />
      </div>
    </div>
  );
}
