// Task 03 solution.
import { useEffect, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

export function CouponInput({ ref }) {
  const input = useRef(null);
  useImperativeHandle(ref, () => ({
    focus: () => input.current.focus(),
    clear: () => {
      input.current.value = "";
    },
    value: () => input.current.value.trim().toUpperCase(),
  }), []);
  return <input ref={input} aria-label="Coupon code" />;
}

export function withLoading(Wrapped) {
  function WithLoading({ loading, ...props }) {
    return loading ? <p role="status">Loading…</p> : <Wrapped {...props} />;
  }
  WithLoading.displayName = `withLoading(${Wrapped.displayName || Wrapped.name || "Component"})`;
  return WithLoading;
}

export function Modal({ open, title, onClose, children }) {
  const close = useRef(null);
  useEffect(() => {
    if (!open) return;
    close.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={title} className="dialog">
      <h2>{title}</h2>
      {children}
      <button ref={close} type="button" onClick={onClose}>Close</button>
    </div>,
    document.body,
  );
}
