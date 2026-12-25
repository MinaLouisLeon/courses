// Redux-Saga: side effects written as generator functions that react to actions.
import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import createSagaMiddleware, { type SagaIterator } from "redux-saga";
import { call, delay, put, takeLatest } from "redux-saga/effects";
import { useDispatch, useSelector } from "react-redux";
import { searchProducts } from "../../src/data/api.ts";
import type { Product } from "../../src/data/products.ts";

const searchSlice = createSlice({
  name: "search",
  initialState: { query: "", results: [] as Product[], status: "idle" as "idle" | "loading" | "succeeded" | "failed" },
  reducers: {
    searchChanged(state, action: PayloadAction<string>) {
      state.query = action.payload;
      state.status = action.payload.trim() ? "loading" : "idle";
      if (!action.payload.trim()) state.results = [];
    },
    searchSucceeded(state, action: PayloadAction<Product[]>) {
      state.results = action.payload;
      state.status = "succeeded";
    },
    searchFailed(state) {
      state.status = "failed";
    },
  },
});
export const { searchChanged, searchSucceeded, searchFailed } = searchSlice.actions;

// A worker saga: runs for one action. Effects (delay, call, put) are plain objects the middleware executes.
function* runSearch(action: PayloadAction<string>): SagaIterator {
  if (!action.payload.trim()) return;
  yield delay(300); // debounce: wait for the user to stop typing
  try {
    const results: Product[] = yield call(searchProducts, action.payload);
    yield put(searchSucceeded(results));
  } catch {
    yield put(searchFailed());
  }
}

// A watcher saga: takeLatest cancels the previous worker when a new searchChanged arrives
function* rootSaga(): SagaIterator {
  yield takeLatest(searchChanged.type, runSearch);
}

export function makeStore() {
  const sagaMiddleware = createSagaMiddleware();
  const store = configureStore({
    reducer: { search: searchSlice.reducer },
    middleware: (getDefault) => getDefault().concat(sagaMiddleware),
  });
  sagaMiddleware.run(rootSaga);
  return store;
}
type Store = ReturnType<typeof makeStore>;
export const useAppDispatch = useDispatch.withTypes<Store["dispatch"]>();
export const useAppSelector = useSelector.withTypes<ReturnType<Store["getState"]>>();
