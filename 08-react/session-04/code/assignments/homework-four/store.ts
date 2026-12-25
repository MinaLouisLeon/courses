// Given: the store with the API's reducer and middleware. Don't change this file.
import { configureStore } from "@reduxjs/toolkit";
import { shopApi } from "./shopApi.ts";

export const makeStore = () =>
  configureStore({
    reducer: { [shopApi.reducerPath]: shopApi.reducer },
    middleware: (getDefault) => getDefault().concat(shopApi.middleware),
  });
