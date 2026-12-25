// Short messages ("toasts") any part of the app can show: dispatch(notified({ text })).
import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export interface Toast {
  id: string;
  text: string;
  /** Optional link, for example to the cart. */
  link?: { to: string; label: string };
}

export const uiSlice = createSlice({
  name: "ui",
  initialState: { toasts: [] as Toast[] },
  reducers: {
    notified: {
      reducer(state, action: PayloadAction<Toast>) {
        state.toasts = [...state.toasts.slice(-2), action.payload]; // at most three at a time
      },
      // prepare: the id is made here, so the reducer stays pure
      prepare: (toast: Omit<Toast, "id">) => ({ payload: { ...toast, id: nanoid() } }),
    },
    dismissed(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
  },
  selectors: { selectToasts: (state) => state.toasts },
});

export const { notified, dismissed } = uiSlice.actions;
export const { selectToasts } = uiSlice.selectors;
