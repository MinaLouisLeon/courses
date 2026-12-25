// configureStore: combines the reducers, adds the thunk middleware and DevTools, and checks for mistakes in development.
import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { cartSlice } from "./cartSlice.ts";

export const makeStore = () => configureStore({ reducer: { cart: cartSlice.reducer } });

// Types inferred from the store itself: no hand-written state type to keep in sync
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

// Typed hooks: use these everywhere instead of the plain ones
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
