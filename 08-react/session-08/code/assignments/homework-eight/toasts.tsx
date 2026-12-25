// Homework eight: toast notifications for ShopLite, with a context and a reducer. See README.md.
import { createContext, type ReactNode } from "react";

export interface Toast {
  id: number;
  message: string;
  action?: { label: string; onClick: () => void };
}

export type ToastAction = { type: "shown"; toast: Toast } | { type: "dismissed"; id: number };

export const MAX_TOASTS = 3;
export const TOAST_MS = 4000;

/** Pure: newest last, never more than MAX_TOASTS (drop the oldest). */
export function toastReducer(toasts: Toast[], action: ToastAction): Toast[] {
  void action; // TODO
  return toasts;
}

export interface ToastApi {
  show: (message: string, action?: Toast["action"]) => number;
  dismiss: (id: number) => void;
}

export const ToastContext = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  return <>{children}</>; // TODO: the reducer, a stable API, and <ToastRegion> after the children
}

export function useToast(): ToastApi {
  return { show: () => 0, dismiss() {} }; // TODO
}
