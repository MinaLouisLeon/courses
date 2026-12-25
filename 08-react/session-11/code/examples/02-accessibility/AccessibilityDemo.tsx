import { useState } from "react";
import { PRODUCTS, formatEGP } from "../../src/data/products.ts";
import { ConfirmDialog } from "./ConfirmDialog.tsx";
import { Tabs } from "./Tabs.tsx";

const lamp = PRODUCTS.find((p) => p.id === "lamp")!;

export function AccessibilityDemo() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <div className="cols">
      <div className="card">
        <h2 className="h6">Tabs: try ← → Home End</h2>
        <Tabs
          label="Product details"
          tabs={[
            { title: "Description", content: <p>{lamp.description}</p> },
            { title: "Delivery", content: <p>60 EGP, free from 1,000 EGP.</p> },
            { title: "Reviews", content: <p>★★★★★ “Perfect light for late study nights.”</p> },
          ]}
        />
      </div>
      <div className="card">
        <h2 className="h6">A dialog, and a live region</h2>
        <button type="button" onClick={() => setOpen(true)}>Empty the cart…</button>
        <ConfirmDialog
          open={open}
          title="Empty your cart?"
          confirmLabel="Empty the cart"
          onClose={() => setOpen(false)}
          onConfirm={() => {
            setOpen(false);
            setMessage("Your cart is empty."); // announced by screen readers without moving focus
          }}
        >
          <p>This removes the {lamp.name} ({formatEGP(lamp.price)}) and 2 other items.</p>
        </ConfirmDialog>
        <p role="status">{message}</p>
      </div>
    </div>
  );
}
