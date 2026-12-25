// Shows YOUR task components while you work. Change ../tasks/ to ../solutions/ to compare.
import { useRef, useState } from "react";
import { PRODUCTS } from "../src/data/products.js";
import { ProductGroups, ProductList } from "../tasks/01-conditional-lists/lists.jsx";
import { DeliveryForm } from "../tasks/02-forms/DeliveryForm.jsx";
import { CouponInput, Modal } from "../tasks/03-refs-hoc-portals/advanced.jsx";
import { ProductBrowser } from "../assignments/homework-two/ProductBrowser.jsx";

export function TasksPreview() {
  const coupon = useRef(null);
  const [open, setOpen] = useState(false);
  return (
    <div className="cols">
      <div className="card"><h3>Task 01</h3><ProductList products={PRODUCTS} /><ProductGroups products={PRODUCTS} /></div>
      <div className="card"><h3>Task 02</h3><DeliveryForm onSubmit={(data) => console.log(data)} /></div>
      <div className="card">
        <h3>Task 03</h3>
        <CouponInput ref={coupon} /> <button type="button" onClick={() => coupon.current?.focus()}>Focus coupon</button>
        <p><button type="button" onClick={() => setOpen(true)}>Open modal</button></p>
        <Modal open={open} title="Delivery" onClose={() => setOpen(false)}><p>Free from 1,000 EGP.</p></Modal>
      </div>
      <div className="card"><h3>Homework two</h3><ProductBrowser products={PRODUCTS} /></div>
    </div>
  );
}
