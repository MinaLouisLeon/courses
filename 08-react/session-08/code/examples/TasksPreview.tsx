// Shows YOUR task components while you work. Change ../tasks/ to ../solutions/ to compare.
import { LocaleProvider } from "../tasks/01-locale/LocaleContext.tsx";
import { Banner, LanguageSwitch, ProductLine } from "../tasks/01-locale/LocaleWidgets.tsx";
import { CartProvider } from "../tasks/02-cart-context/CartContext.tsx";
import { AddButton, CartBadge, CartSummary } from "../tasks/02-cart-context/CartWidgets.tsx";
import { ToastProvider, useToast } from "../assignments/homework-eight/toasts.tsx";

function ToastButton() {
  const { show } = useToast();
  return (
    <button type="button" onClick={() => show("Arc LED desk lamp added to your cart.", { label: "Undo", onClick: () => {} })}>
      Show a toast
    </button>
  );
}

export function TasksPreview() {
  return (
    <div className="cols">
      <div className="card">
        <h3>Task 01</h3>
        <LocaleProvider>
          <LanguageSwitch />
          <Banner />
          <ProductLine id="lamp" />
        </LocaleProvider>
      </div>
      <div className="card">
        <h3>Task 02</h3>
        <CartProvider>
          <p><CartBadge /></p>
          <p className="row"><AddButton id="lamp" /> <AddButton id="hub" /></p>
          <CartSummary />
        </CartProvider>
      </div>
      <div className="card">
        <h3>Homework eight</h3>
        <ToastProvider>
          <ToastButton />
        </ToastProvider>
      </div>
    </div>
  );
}
