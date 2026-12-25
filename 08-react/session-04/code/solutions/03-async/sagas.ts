// Task 03, part 3 solution: a debounced, cancellable search.
import type { PayloadAction } from "@reduxjs/toolkit";
import type { SagaIterator } from "redux-saga";
import { call, delay, put, takeLatest } from "redux-saga/effects";
import { searchProducts } from "../../src/data/api.ts";
import type { Product } from "../../src/data/products.ts";
import { searchChanged, searchFailed, searchSucceeded } from "./searchSlice.ts";

export function* runSearch(action: PayloadAction<string>): SagaIterator {
  const query = action.payload;
  if (!query.trim()) return;
  yield delay(300);
  try {
    const results: Product[] = yield call(searchProducts, query);
    yield put(searchSucceeded(results));
  } catch (error) {
    yield put(searchFailed((error as Error).message));
  }
}

export function* watchSearch(): SagaIterator {
  yield takeLatest(searchChanged.type, runSearch);
}
