// Shows YOUR task components while you work. Change ../tasks/ to ../solutions/ to compare.
import { Stopwatch } from "../tasks/01-state-effects/Stopwatch.tsx";
import { QuantityPicker } from "../tasks/01-state-effects/QuantityPicker.tsx";
import { CartProvider } from "../tasks/02-context-reducer/CartContext.tsx";
import { AddToCartButton, CartBadge, CartLines } from "../tasks/02-context-reducer/CartWidgets.tsx";
import { WishlistButton, WishlistLink, WishlistPage, WishlistProvider } from "../assignments/homework-six/wishlist.tsx";

export function TasksPreview() {
  return (
    <div className="cols">
      <div className="card">
        <h3>Task 01</h3>
        <Stopwatch />
        <QuantityPicker productName="Arc LED desk lamp" max={8} />
      </div>
      <div className="card">
        <h3>Task 02</h3>
        <CartProvider>
          <p><CartBadge /></p>
          <p className="row"><AddToCartButton id="lamp" /> <AddToCartButton id="hub" /></p>
          <CartLines />
        </CartProvider>
      </div>
      <div className="card">
        <h3>Homework six</h3>
        <WishlistProvider>
          <p className="row"><WishlistLink /> <WishlistButton productId="lamp" /> <WishlistButton productId="mouse" /></p>
          <WishlistPage />
        </WishlistProvider>
      </div>
    </div>
  );
}
