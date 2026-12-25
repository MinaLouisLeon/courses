// Task 03: refs, a higher-order component and a portal.   npm run task tasks/03-refs-hoc-portals
import { useEffect, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

/**
 * <CouponInput ref={couponRef} />  renders <input aria-label="Coupon code">.
 * With useImperativeHandle, the parent's ref gets an object with three methods (not the DOM node):
 *   focus()  focuses the input        clear()  empties it        value()  returns its text, trimmed and in capitals
 * The input is uncontrolled (no state): use a ref to the input inside.
 */
export function CouponInput({ ref }) {
  // TODO
  void ref; void useRef; void useImperativeHandle;
  return null;
}

/**
 * withLoading(Component) returns a new component that takes a `loading` prop:
 *   loading true → <p role="status">Loading…</p>        otherwise → <Component {...the other props} />
 * Give it the displayName "withLoading(<the wrapped component's name>)".
 */
export function withLoading(Wrapped) {
  // TODO
  return Wrapped;
}

/**
 * <Modal open title onClose>children</Modal>
 *   closed → nothing.   open → rendered with createPortal into document.body:
 *   <div role="dialog" aria-modal="true" aria-label={title}> <h2>{title}</h2> {children} <button type="button">Close</button> </div>
 *   The Close button calls onClose and gets the focus when the modal opens; Escape (keydown on document) calls onClose.
 */
export function Modal({ open, title, onClose, children }) {
  // TODO
  void open; void title; void onClose; void children; void useEffect; void createPortal;
  return null;
}
