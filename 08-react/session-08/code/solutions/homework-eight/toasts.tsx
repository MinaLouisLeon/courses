// Homework eight solution.
import { createContext, useContext, useEffect, useMemo, useReducer, useRef, type Dispatch, type ReactNode } from "react";

export interface Toast {
  id: number;
  message: string;
  action?: { label: string; onClick: () => void };
}

export type ToastAction = { type: "shown"; toast: Toast } | { type: "dismissed"; id: number };

export const MAX_TOASTS = 3;
export const TOAST_MS = 4000;

export function toastReducer(toasts: Toast[], action: ToastAction): Toast[] {
  switch (action.type) {
    case "shown":
      return [...toasts, action.toast].slice(-MAX_TOASTS);
    case "dismissed":
      return toasts.filter((t) => t.id !== action.id);
  }
}

export interface ToastApi {
  show: (message: string, action?: Toast["action"]) => number;
  dismiss: (id: number) => void;
}

export const ToastContext = createContext<ToastApi | null>(null);

function ToastItem({ toast, dispatch }: { toast: Toast; dispatch: Dispatch<ToastAction> }) {
  useEffect(() => {
    const timer = setTimeout(() => dispatch({ type: "dismissed", id: toast.id }), TOAST_MS); // one timer per toast
    return () => clearTimeout(timer);
  }, [toast.id, dispatch]);
  return (
    <li>
      {toast.message}
      {toast.action && (
        <button
          type="button"
          onClick={() => {
            toast.action!.onClick();
            dispatch({ type: "dismissed", id: toast.id });
          }}
        >
          {toast.action.label}
        </button>
      )}
      <button type="button" aria-label="Dismiss" onClick={() => dispatch({ type: "dismissed", id: toast.id })}>×</button>
    </li>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, dispatch] = useReducer(toastReducer, []);
  const nextId = useRef(1);
  // The API never changes, so components that only call show() never re-render when toasts come and go
  const api = useMemo<ToastApi>(
    () => ({
      show(message, action) {
        const id = nextId.current++;
        dispatch({ type: "shown", toast: { id, message, action } });
        return id;
      },
      dismiss: (id) => dispatch({ type: "dismissed", id }),
    }),
    [],
  );
  return (
    <ToastContext value={api}>
      {children}
      <ul className="toasts" role="status" aria-label="Notifications">
        {toasts.map((t) => <ToastItem key={t.id} toast={t} dispatch={dispatch} />)}
      </ul>
    </ToastContext>
  );
}

export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error("useToast must be used inside <ToastProvider>");
  return api;
}
