// Portals: render children into a different DOM node (here #overlays), while staying in the React tree.
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const overlayRoot = () => document.getElementById("overlays") ?? document.body;

export function Modal({ open, title, onClose, children }) {
  const closeButton = useRef(null);
  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus(); // move focus into the dialog
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(
    // Close only when the backdrop itself is clicked (not when a click inside the dialog bubbles up to it)
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title">{title}</h2>
        {children}
        <button ref={closeButton} type="button" onClick={onClose}>Close</button>
      </div>
    </div>,
    overlayRoot(),
  );
}

export function Toasts({ messages }) {
  return createPortal(
    <div className="toasts" role="status" aria-live="polite">
      {messages.map((m) => <p key={m.id} className="toast">{m.text}</p>)}
    </div>,
    overlayRoot(),
  );
}

// Events bubble through the REACT tree, not the DOM tree: clicks inside the portal reach this div's onClick
export function BubblingDemo() {
  const [clicks, setClicks] = useState(0);
  const [open, setOpen] = useState(false);
  return (
    <div onClick={() => setClicks((c) => c + 1)} style={{ padding: "0.5rem", border: "2px dashed var(--line)" }}>
      <p>Clicks that reached this box: {clicks}</p>
      <button type="button" onClick={() => setOpen(true)}>Open a modal from inside the box</button>
      <Modal open={open} title="Inside a portal" onClose={() => setOpen(false)}>
        <p>This dialog is in #overlays in the DOM, but clicks here still count in the box.</p>
        <button type="button">Click me</button>
      </Modal>
    </div>
  );
}
