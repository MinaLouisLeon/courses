// Save for later. aria-pressed tells screen readers it's a toggle; the label names the product.
import { useAppDispatch, useAppSelector } from "../../app/hooks.ts";
import { Icon } from "../../components/Icon.tsx";
import { selectIsWished, wishlistToggled } from "./wishlistSlice.ts";
import type { Product } from "../../lib/types.ts";

export function WishlistButton({ product, className = "" }: { product: Pick<Product, "id" | "name">; className?: string }) {
  const dispatch = useAppDispatch();
  const wished = useAppSelector((state) => selectIsWished(state, product.id));
  return (
    <button
      type="button"
      className={`btn btn-sm ${wished ? "btn-danger" : "btn-outline-secondary"} ${className}`.trim()}
      aria-pressed={wished}
      aria-label={`Save ${product.name} for later`}
      title={wished ? "Saved: click to remove" : "Save for later"}
      onClick={() => dispatch(wishlistToggled(product.id))}
    >
      <Icon name={wished ? "heart-fill" : "heart"} />
    </button>
  );
}
