// Mutant: the header counts lines, not items. Don't fix this file: your tests must FAIL with it.
import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { cartSlice } from "../../../src/store/cartSlice.ts";
import { productsSlice } from "../../../src/store/productsSlice.ts";

export const makeStore = () => configureStore({ reducer: { cart: cartSlice.reducer, products: productsSlice.reducer } });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export const useAppDispatch = useDispatch.withTypes<AppStore["dispatch"]>();
export const useAppSelector = useSelector.withTypes<RootState>();
export const selectCount = (state: RootState) => state.cart.lines.length;
