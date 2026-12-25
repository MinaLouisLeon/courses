// Shows the toasts from the ui slice. role="status" announces each one politely; each closes after 6 seconds
// or with its Close button. Rendered once, in the layout.
import { useEffect } from "react";
import { Link } from "react-router";
import { useAppDispatch, useAppSelector } from "../../app/hooks.ts";
import { Icon } from "../../components/Icon.tsx";
import { dismissed, selectToasts, type Toast } from "./uiSlice.ts";

export const TOAST_MS = 6000;

function ToastItem({ toast }: { toast: Toast }) {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const timer = setTimeout(() => dispatch(dismissed(toast.id)), TOAST_MS);
    return () => clearTimeout(timer);
  }, [dispatch, toast.id]);
  return (
    <div className="toast show" role="status" aria-live="polite" aria-atomic="true">
      <div className="toast-header">
        <Icon name="check-circle-fill" className="text-success me-2" />
        <strong className="me-auto">ShopLite</strong>
        <button type="button" className="btn-close" aria-label="Close" onClick={() => dispatch(dismissed(toast.id))} />
      </div>
      <div className="toast-body">
        {toast.text}
        {toast.link && (
          <>
            {" "}
            <Link to={toast.link.to} onClick={() => dispatch(dismissed(toast.id))}>
              {toast.link.label}
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export function Toaster() {
  const toasts = useAppSelector(selectToasts);
  return (
    <div className="toast-container position-fixed bottom-0 end-0 p-3">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} />
      ))}
    </div>
  );
}
