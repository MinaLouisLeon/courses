// Given: a store with both slices, the thunk middleware (included by default) and the saga middleware.
import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import { useDispatch, useSelector } from "react-redux";
import { productsSlice } from "./productsSlice.ts";
import { searchSlice } from "./searchSlice.ts";
import { watchSearch } from "./sagas.ts";

export function makeStore() {
  const sagaMiddleware = createSagaMiddleware();
  const store = configureStore({
    reducer: { products: productsSlice.reducer, search: searchSlice.reducer },
    middleware: (getDefault) => getDefault().concat(sagaMiddleware),
  });
  sagaMiddleware.run(watchSearch);
  return store;
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
