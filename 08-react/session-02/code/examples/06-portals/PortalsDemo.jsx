import { useCallback, useState } from "react";
import { BubblingDemo, Modal, Toasts } from "./Portals.jsx";

export function PortalsDemo() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const close = useCallback(() => setOpen(false), []);
  function toast() {
    const id = Date.now();
    setMessages((m) => [...m, { id, text: "Added Arc LED desk lamp to your cart" }]);
    setTimeout(() => setMessages((m) => m.filter((x) => x.id !== id)), 3000);
  }
  return (
    <div className="cols">
      <div className="card">
        <h3>A modal</h3>
        <button type="button" onClick={() => setOpen(true)}>Delivery details</button>
        <Modal open={open} title="Delivery" onClose={close}>
          <p>60 EGP in Cairo, Alexandria and Giza (1–2 days). Free from 1,000 EGP.</p>
        </Modal>
        <p className="hint">Open the Elements panel: the dialog is inside #overlays, not #root. Escape closes it.</p>
      </div>
      <div className="card"><h3>Toasts</h3><button type="button" onClick={toast}>Add to cart</button><Toasts messages={messages} /></div>
      <div className="card"><h3>Events bubble through React</h3><BubblingDemo /></div>
    </div>
  );
}
