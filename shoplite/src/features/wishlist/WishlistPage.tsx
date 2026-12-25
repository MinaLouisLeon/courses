import { Link } from "react-router";
import { useGetProductsQuery } from "../../app/api.ts";
import { useAppDispatch, useAppSelector } from "../../app/hooks.ts";
import { Breadcrumb } from "../../components/Breadcrumb.tsx";
import { Price } from "../../components/Price.tsx";
import { ProductImage } from "../../components/ProductImage.tsx";
import { Loading } from "../../components/Status.tsx";
import { itemAdded } from "../cart/cartSlice.ts";
import { notified } from "../ui/uiSlice.ts";
import { selectWishlist, wishlistRemoved } from "./wishlistSlice.ts";

export function WishlistPage() {
  const dispatch = useAppDispatch();
  const ids = useAppSelector(selectWishlist);
  const { data: products = [], isLoading } = useGetProductsQuery();
  const saved = ids.map((id) => products.find((p) => p.id === id)).filter((p) => p !== undefined);

  return (
    <>
      <title>Saved for later · ShopLite</title>
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Saved for later" }]} />
      <h1>Saved for later</h1>
      {isLoading && <Loading />}
      {!isLoading && saved.length === 0 && (
        <p>
          Nothing saved yet. Use the heart on any product to keep it here. <Link to="/products">Browse products</Link>
        </p>
      )}
      <ul className="list-group">
        {saved.map((p) => (
          <li key={p.id} className="list-group-item d-flex flex-wrap align-items-center gap-3">
            <ProductImage product={p} sizes="5rem" className="rounded cart-thumb h-auto" />
            <div className="me-auto">
              <Link to={`/products/${p.id}`} className="fw-semibold">{p.name}</Link>
              <Price product={p} />
            </div>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              disabled={p.stock === 0}
              onClick={() => {
                dispatch(itemAdded({ id: p.id }));
                dispatch(wishlistRemoved(p.id));
                dispatch(notified({ text: `Moved ${p.name} to your cart.`, link: { to: "/cart", label: "View cart" } }));
              }}
            >
              {p.stock === 0 ? "Out of stock" : "Move to cart"}
            </button>
            <button type="button" className="btn btn-sm btn-outline-secondary" aria-label={`Remove ${p.name} from saved`} onClick={() => dispatch(wishlistRemoved(p.id))}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
